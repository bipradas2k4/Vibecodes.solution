import 'dotenv/config';
import crypto from 'node:crypto';
import express from 'express';
import Razorpay from 'razorpay';
import { ALL_PRO_IDS, PRO_PROMPTS } from './proPrompts.mjs';

const app = express();
const PORT = Number(process.env.PORT) || 3001;

const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID?.trim() || '';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET?.trim() || '';
const RAZORPAY_WEBHOOK_SECRET = process.env.RAZORPAY_WEBHOOK_SECRET?.trim() || '';
const RAZORPAY_CURRENCY = (process.env.RAZORPAY_CURRENCY?.trim() || 'INR').toUpperCase();
const FULL_VAULT_AMOUNT = Number(process.env.RAZORPAY_FULL_VAULT_AMOUNT) || 99900; // ₹999.00 in paise
const SINGLE_PROMPT_AMOUNT = Number(process.env.RAZORPAY_SINGLE_AMOUNT) || 2900; // ₹29.00 in paise
const ENTITLEMENT_SECRET =
  process.env.ENTITLEMENT_SECRET?.trim() ||
  RAZORPAY_KEY_SECRET ||
  crypto.randomBytes(32).toString('hex');

const COOKIE_NAME = 'vc_entitlement';

// Server-side order registry & idempotent webhook event tracking
const pendingOrders = new Map();
const processedWebhookEvents = new Set();

function getRazorpayClient() {
  if (!RAZORPAY_KEY_ID || !RAZORPAY_KEY_SECRET) {
    return null;
  }
  return new Razorpay({
    key_id: RAZORPAY_KEY_ID,
    key_secret: RAZORPAY_KEY_SECRET,
  });
}

function parseCookies(cookieHeader = '') {
  const cookies = {};
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx === -1) continue;
    const key = part.slice(0, idx).trim();
    const val = decodeURIComponent(part.slice(idx + 1).trim());
    cookies[key] = val;
  }
  return cookies;
}

function timingSafeHexEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  const bufA = Buffer.from(a, 'utf8');
  const bufB = Buffer.from(b, 'utf8');
  if (bufA.length === 0 || bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signEntitlementToken(unlockedIds, consumedIds = []) {
  const payload = Buffer.from(
    JSON.stringify({
      ids: [...new Set(unlockedIds)],
      consumed: [...new Set(consumedIds)],
      iat: Date.now(),
    })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', ENTITLEMENT_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyEntitlementToken(token) {
  if (!token || !token.includes('.')) return { ids: [], consumed: [] };
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return { ids: [], consumed: [] };
  const expectedSig = crypto
    .createHmac('sha256', ENTITLEMENT_SECRET)
    .update(payload)
    .digest('base64url');

  if (!timingSafeHexEqual(sig, expectedSig)) return { ids: [], consumed: [] };

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    const ids = Array.isArray(parsed.ids)
      ? parsed.ids.filter((id) => typeof id === 'string' && id in PRO_PROMPTS)
      : [];
    const consumed = Array.isArray(parsed.consumed)
      ? parsed.consumed.filter((id) => typeof id === 'string' && id in PRO_PROMPTS)
      : [];
    return { ids, consumed };
  } catch {
    return { ids: [], consumed: [] };
  }
}

function buildUnlockedPayload(unlockedIds, consumedIds = []) {
  const validConsumed = new Set(
    [...new Set(consumedIds)].filter((id) => id in PRO_PROMPTS)
  );
  const validIds = [...new Set(unlockedIds)].filter(
    (id) => id in PRO_PROMPTS && !validConsumed.has(id)
  );
  const unlockedPrompts = {};
  for (const id of validIds) {
    unlockedPrompts[id] = PRO_PROMPTS[id].fullPrompt;
  }
  return {
    unlockedIds: validIds,
    consumedIds: [...validConsumed],
    unlockedPrompts,
  };
}

function setEntitlementCookie(res, unlockedIds, consumedIds = []) {
  const token = signEntitlementToken(unlockedIds, consumedIds);
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 1000 * 60 * 60 * 24 * 365,
  });
}

// Raw-body Razorpay webhook route (MUST be registered before express.json)
const handleWebhook = (req, res) => {
  if (!RAZORPAY_WEBHOOK_SECRET) {
    return res.status(503).json({ error: 'Webhook secret not configured.' });
  }

  const sig = req.headers['x-razorpay-signature'];
  if (typeof sig !== 'string' || !sig || !Buffer.isBuffer(req.body)) {
    return res.status(400).json({ error: 'Missing webhook signature or body.' });
  }

  const expected = crypto
    .createHmac('sha256', RAZORPAY_WEBHOOK_SECRET)
    .update(req.body)
    .digest('hex');

  if (!timingSafeHexEqual(sig, expected)) {
    return res.status(400).json({ error: 'Invalid webhook signature.' });
  }

  let event;
  try {
    event = JSON.parse(req.body.toString('utf8'));
  } catch {
    return res.status(400).json({ error: 'Malformed webhook payload.' });
  }

  const eventName = event?.event;
  const paymentEntity = event?.payload?.payment?.entity;
  const orderEntity = event?.payload?.order?.entity;
  const eventId =
    (typeof req.headers['x-razorpay-event-id'] === 'string' &&
      req.headers['x-razorpay-event-id']) ||
    paymentEntity?.id ||
    orderEntity?.id;

  // Idempotency & replay protection
  if (eventId && processedWebhookEvents.has(eventId)) {
    return res.status(200).json({ received: true, duplicate: true });
  }

  if (eventName === 'payment.captured' || eventName === 'order.paid') {
    const orderId = paymentEntity?.order_id || orderEntity?.id;
    const paidAmount = Number(paymentEntity?.amount ?? orderEntity?.amount_paid ?? 0);
    const existingOrder = orderId ? pendingOrders.get(orderId) : null;

    if (existingOrder) {
      if (paidAmount !== existingOrder.amount) {
        return res.status(400).json({ error: 'Order amount mismatch.' });
      }
      existingOrder.status = 'paid';
      pendingOrders.set(orderId, existingOrder);
    } else if (
      paidAmount !== FULL_VAULT_AMOUNT &&
      paidAmount !== SINGLE_PROMPT_AMOUNT
    ) {
      return res.status(400).json({ error: 'Unexpected payment amount.' });
    }
  }

  if (eventId) {
    processedWebhookEvents.add(eventId);
  }

  return res.status(200).json({ received: true });
};

app.post(
  '/api/razorpay-webhook',
  express.raw({ type: 'application/json' }),
  handleWebhook
);
app.post(
  '/api/razorpay/webhook',
  express.raw({ type: 'application/json' }),
  handleWebhook
);

app.use(express.json({ limit: '64kb' }));

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    razorpayConfigured: Boolean(RAZORPAY_KEY_ID && RAZORPAY_KEY_SECRET),
    currency: RAZORPAY_CURRENCY,
  });
});

app.get('/api/entitlement', (req, res) => {
  const cookies = parseCookies(req.headers.cookie);
  const { ids, consumed } = verifyEntitlementToken(cookies[COOKIE_NAME]);
  res.json(buildUnlockedPayload(ids, consumed));
});

app.post('/api/consume-prompt', (req, res) => {
  const { promptId } = req.body ?? {};
  if (typeof promptId !== 'string' || !(promptId in PRO_PROMPTS)) {
    return res.status(400).json({ error: 'Invalid promptId.' });
  }
  const cookies = parseCookies(req.headers.cookie);
  const { ids, consumed } = verifyEntitlementToken(cookies[COOKIE_NAME]);
  if (!ids.includes(promptId)) {
    return res.status(403).json({ error: 'Prompt not unlocked.' });
  }
  const nextConsumed = [...new Set([...consumed, promptId])];
  setEntitlementCookie(res, ids, nextConsumed);
  return res.json(buildUnlockedPayload(ids, nextConsumed));
});

const handleCreateOrder = async (req, res) => {
  const razorpay = getRazorpayClient();
  if (!razorpay) {
    return res.status(503).json({
      error: 'Razorpay is not configured on the server.',
    });
  }

  const { itemType, planId, promptId } = req.body ?? {};
  const resolvedType = itemType || (planId === 'full_vault' ? 'full_vault' : 'single');

  if (resolvedType !== 'full_vault' && resolvedType !== 'single') {
    return res.status(400).json({ error: 'Invalid itemType.' });
  }

  if (resolvedType === 'single') {
    if (typeof promptId !== 'string' || !(promptId in PRO_PROMPTS)) {
      return res.status(400).json({ error: 'Invalid promptId.' });
    }
  }

  const amount =
    resolvedType === 'full_vault' ? FULL_VAULT_AMOUNT : SINGLE_PROMPT_AMOUNT;
  if (!Number.isInteger(amount) || amount < 100) {
    return res.status(400).json({ error: 'Order amount must be at least 100 paise.' });
  }

  const receipt = `bp_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;

  try {
    const order = await razorpay.orders.create({
      amount,
      currency: RAZORPAY_CURRENCY,
      receipt,
      notes: {
        itemType: resolvedType,
        promptId: resolvedType === 'single' ? promptId : 'ALL_PRO',
      },
    });

    pendingOrders.set(order.id, {
      orderId: order.id,
      itemType: resolvedType,
      promptId: resolvedType === 'single' ? promptId : null,
      amount: order.amount,
      currency: order.currency,
      status: 'created',
      createdAt: Date.now(),
    });

    // Return only orderId, amount, and currency (never secrets)
    return res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
    });
  } catch (err) {
    const status = err?.statusCode === 401 ? 401 : 500;
    return res.status(status).json({
      error:
        err?.error?.description ||
        'Failed to create Razorpay order.',
    });
  }
};

app.post('/api/create-order', handleCreateOrder);
app.post('/api/razorpay/create-order', handleCreateOrder);

const handleVerifyPayment = async (req, res) => {
  const razorpay = getRazorpayClient();
  if (!razorpay) {
    return res.status(503).json({
      error: 'Razorpay is not configured on the server.',
    });
  }

  const {
    razorpay_order_id: clientOrderId,
    razorpay_payment_id: paymentId,
    razorpay_signature: signature,
  } = req.body ?? {};

  if (
    typeof clientOrderId !== 'string' ||
    typeof paymentId !== 'string' ||
    typeof signature !== 'string' ||
    !clientOrderId ||
    !paymentId ||
    !signature
  ) {
    return res.status(400).json({
      verified: false,
      error: 'Missing Razorpay payment verification fields.',
    });
  }

  // Retrieve authoritative server-side order record (or fetch from Razorpay on cold-start)
  let orderMeta = pendingOrders.get(clientOrderId);
  if (!orderMeta) {
    try {
      const fetchedOrder = await razorpay.orders.fetch(clientOrderId);
      orderMeta = {
        orderId: fetchedOrder.id,
        itemType:
          fetchedOrder.notes?.itemType === 'single' ? 'single' : 'full_vault',
        promptId: fetchedOrder.notes?.promptId || null,
        amount: fetchedOrder.amount,
        currency: fetchedOrder.currency,
      };
    } catch {
      return res.status(400).json({
        verified: false,
        error: 'Unable to verify server order.',
      });
    }
  }

  const serverOrderId = orderMeta.orderId;
  const expectedSignature = crypto
    .createHmac('sha256', RAZORPAY_KEY_SECRET)
    .update(`${serverOrderId}|${paymentId}`)
    .digest('hex');

  if (!timingSafeHexEqual(signature, expectedSignature)) {
    console.error('Razorpay signature mismatch for order:', serverOrderId);
    return res.status(400).json({
      verified: false,
      error: 'Payment signature verification failed.',
    });
  }

  const cookies = parseCookies(req.headers.cookie);
  const { ids: existingIds, consumed: existingConsumed } = verifyEntitlementToken(
    cookies[COOKIE_NAME]
  );
  const newlyUnlocked =
    orderMeta.itemType === 'full_vault'
      ? ALL_PRO_IDS
      : orderMeta.promptId && orderMeta.promptId in PRO_PROMPTS
        ? [orderMeta.promptId]
        : [];

  if (newlyUnlocked.length === 0) {
    return res.status(400).json({
      verified: false,
      error: 'No valid prompt entitlement associated with this order.',
    });
  }

  const combinedIds = [...new Set([...existingIds, ...newlyUnlocked])];
  // Re-purchasing allows fresh copy access for the newly purchased items
  const remainingConsumed = existingConsumed.filter(
    (id) => !newlyUnlocked.includes(id)
  );
  pendingOrders.set(serverOrderId, { ...orderMeta, status: 'paid' });
  setEntitlementCookie(res, combinedIds, remainingConsumed);

  return res.json({
    verified: true,
    ...buildUnlockedPayload(combinedIds, remainingConsumed),
  });
};

app.post('/api/verify-payment', handleVerifyPayment);
app.post('/api/razorpay/verify-payment', handleVerifyPayment);

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Bepro.ai Razorpay API running on http://localhost:${PORT}`);
  });
}

export default app;
