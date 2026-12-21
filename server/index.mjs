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

// In-memory order registry mapping Razorpay orderId -> purchased item metadata
const pendingOrders = new Map();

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

function signEntitlementToken(unlockedIds) {
  const payload = Buffer.from(
    JSON.stringify({
      ids: [...new Set(unlockedIds)],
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
  if (!token || !token.includes('.')) return [];
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return [];
  const expectedSig = crypto
    .createHmac('sha256', ENTITLEMENT_SECRET)
    .update(payload)
    .digest('base64url');

  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return [];
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return [];

  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!Array.isArray(parsed.ids)) return [];
    return parsed.ids.filter((id) => typeof id === 'string' && id in PRO_PROMPTS);
  } catch {
    return [];
  }
}

function buildUnlockedPayload(unlockedIds) {
  const validIds = [...new Set(unlockedIds)].filter((id) => id in PRO_PROMPTS);
  const unlockedPrompts = {};
  for (const id of validIds) {
    unlockedPrompts[id] = PRO_PROMPTS[id].fullPrompt;
  }
  return { unlockedIds: validIds, unlockedPrompts };
}

function setEntitlementCookie(res, unlockedIds) {
  const token = signEntitlementToken(unlockedIds);
  res.cookie(COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 1000 * 60 * 60 * 24 * 365, // 1 year
  });
}

// Raw-body Razorpay webhook route (must be registered before express.json)
app.post(
  '/api/razorpay/webhook',
  express.raw({ type: 'application/json' }),
  (req, res) => {
    if (!RAZORPAY_WEBHOOK_SECRET) {
      return res.status(503).json({ error: 'Webhook secret not configured' });
    }
    const sig = req.headers['x-razorpay-signature'];
    if (typeof sig !== 'string' || !sig) {
      return res.status(400).json({ error: 'Missing signature header' });
    }

    const expected = crypto
      .createHmac('sha256', RAZORPAY_WEBHOOK_SECRET)
      .update(req.body)
      .digest('hex');

    const sigBuf = Buffer.from(sig, 'utf8');
    const expBuf = Buffer.from(expected, 'utf8');
    if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
      return res.status(400).json({ error: 'Invalid webhook signature' });
    }

    return res.status(200).json({ received: true });
  }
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
  const existingIds = verifyEntitlementToken(cookies[COOKIE_NAME]);
  res.json(buildUnlockedPayload(existingIds));
});

app.post('/api/razorpay/create-order', async (req, res) => {
  const razorpay = getRazorpayClient();
  if (!razorpay) {
    return res.status(503).json({
      error:
        'Razorpay is not configured on the server. Add RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET to your .env file.',
    });
  }

  const { itemType, promptId } = req.body ?? {};
  if (itemType !== 'full_vault' && itemType !== 'single') {
    return res.status(400).json({ error: 'Invalid itemType' });
  }

  if (itemType === 'single') {
    if (typeof promptId !== 'string' || !(promptId in PRO_PROMPTS)) {
      return res.status(400).json({ error: 'Invalid promptId' });
    }
  }

  const amount =
    itemType === 'full_vault' ? FULL_VAULT_AMOUNT : SINGLE_PROMPT_AMOUNT;
  if (!Number.isInteger(amount) || amount < 100) {
    return res.status(400).json({ error: 'Order amount must be at least 100 paise.' });
  }
  const receipt = `vc_${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;

  try {
    const order = await razorpay.orders.create({
      amount,
      currency: RAZORPAY_CURRENCY,
      receipt,
      notes: {
        itemType,
        promptId: itemType === 'single' ? promptId : 'ALL_PRO',
      },
    });

    pendingOrders.set(order.id, {
      itemType,
      promptId: itemType === 'single' ? promptId : null,
      amount: order.amount,
      currency: order.currency,
      createdAt: Date.now(),
    });

    return res.json({
      orderId: order.id,
      amount: order.amount,
      currency: order.currency,
      keyId: RAZORPAY_KEY_ID,
      itemType,
      promptId: itemType === 'single' ? promptId : null,
    });
  } catch (err) {
    console.error('Razorpay order creation failed:', err);
    const status = err?.statusCode === 401 ? 401 : 500;
    return res.status(status).json({
      error:
        err?.error?.description ||
        'Failed to create Razorpay order. Check your Razorpay API keys.',
    });
  }
});

app.post('/api/razorpay/verify-payment', async (req, res) => {
  const razorpay = getRazorpayClient();
  if (!razorpay) {
    return res.status(503).json({
      error: 'Razorpay is not configured on the server.',
    });
  }

  const {
    razorpay_order_id: orderId,
    razorpay_payment_id: paymentId,
    razorpay_signature: signature,
  } = req.body ?? {};

  if (
    typeof orderId !== 'string' ||
    typeof paymentId !== 'string' ||
    typeof signature !== 'string' ||
    !orderId ||
    !paymentId ||
    !signature
  ) {
    return res.status(400).json({
      verified: false,
      error: 'Missing Razorpay payment verification fields.',
    });
  }

  // 1. Cryptographic HMAC-SHA256 verification
  const expectedSignature = crypto
    .createHmac('sha256', RAZORPAY_KEY_SECRET)
    .update(`${orderId}|${paymentId}`)
    .digest('hex');

  const sigBuf = Buffer.from(signature, 'utf8');
  const expBuf = Buffer.from(expectedSignature, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return res.status(400).json({
      verified: false,
      error: 'Payment signature verification failed.',
    });
  }

  // 2. Determine purchased entitlement from server-side order record (or Razorpay order notes)
  let orderMeta = pendingOrders.get(orderId);
  if (!orderMeta) {
    try {
      const fetchedOrder = await razorpay.orders.fetch(orderId);
      if (fetchedOrder.status !== 'paid' && Number(fetchedOrder.amount_paid) <= 0) {
        return res.status(400).json({
          verified: false,
          error: 'Order has not been paid.',
        });
      }
      orderMeta = {
        itemType: fetchedOrder.notes?.itemType === 'single' ? 'single' : 'full_vault',
        promptId: fetchedOrder.notes?.promptId || null,
      };
    } catch {
      return res.status(400).json({
        verified: false,
        error: 'Unable to verify order details.',
      });
    }
  }

  const cookies = parseCookies(req.headers.cookie);
  const existingIds = verifyEntitlementToken(cookies[COOKIE_NAME]);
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
  pendingOrders.delete(orderId);
  setEntitlementCookie(res, combinedIds);

  return res.json({
    verified: true,
    ...buildUnlockedPayload(combinedIds),
  });
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Vibecodes Razorpay API running on http://localhost:${PORT}`);
  });
}

export default app;
