export interface RazorpayVerifiedResult {
  verified: boolean;
  unlockedIds: string[];
  consumedIds?: string[];
  unlockedPrompts: Record<string, string>;
}

interface RazorpayHandlerResponse {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
}

interface RazorpayInstance {
  open: () => void;
  on: (
    event: string,
    cb: (resp: { error?: { description?: string } }) => void
  ) => void;
}

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => RazorpayInstance;
  }
}

let razorpayScriptPromise: Promise<void> | null = null;

export function loadRazorpayCheckout(): Promise<void> {
  if (typeof window !== 'undefined' && window.Razorpay) {
    return Promise.resolve();
  }
  if (razorpayScriptPromise) return razorpayScriptPromise;

  razorpayScriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      razorpayScriptPromise = null;
      reject(new Error('Failed to load Razorpay Checkout SDK.'));
    };
    document.head.appendChild(script);
  });

  return razorpayScriptPromise;
}

export async function fetchExistingEntitlement(): Promise<{
  unlockedIds: string[];
  consumedIds: string[];
  unlockedPrompts: Record<string, string>;
}> {
  const res = await fetch('/api/entitlement', {
    credentials: 'include',
  });
  if (!res.ok) {
    return { unlockedIds: [], consumedIds: [], unlockedPrompts: {} };
  }
  const data = await res.json();
  return {
    unlockedIds: data.unlockedIds || [],
    consumedIds: data.consumedIds || [],
    unlockedPrompts: data.unlockedPrompts || {},
  };
}

export async function markPromptConsumedOnServer(
  promptId: string
): Promise<void> {
  try {
    await fetch('/api/consume-prompt', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ promptId }),
    });
  } catch {
    // Client state & localStorage still enforce one-time copy
  }
}

export async function startRazorpayCheckout(params: {
  itemType: 'single' | 'full_vault';
  promptId?: string;
  title: string;
}): Promise<RazorpayVerifiedResult> {
  const publicKeyId = import.meta.env.VITE_RAZORPAY_KEY_ID?.trim();
  if (!publicKeyId) {
    throw new Error(
      'Razorpay public key (VITE_RAZORPAY_KEY_ID) is not configured.'
    );
  }

  await loadRazorpayCheckout();

  if (!window.Razorpay) {
    throw new Error('Razorpay Checkout is unavailable in this browser.');
  }

  const orderRes = await fetch('/api/create-order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({
      itemType: params.itemType,
      promptId: params.promptId,
    }),
  });

  const orderData = await orderRes.json();
  if (!orderRes.ok) {
    throw new Error(orderData.error || 'Could not initialize Razorpay order.');
  }

  return new Promise<RazorpayVerifiedResult>((resolve, reject) => {
    const rzp = new window.Razorpay!({
      key: publicKeyId,
      amount: orderData.amount,
      currency: orderData.currency,
      name: 'BEPRO.AI',
      description: params.title,
      order_id: orderData.orderId,
      theme: {
        color: '#2132D9',
      },
      modal: {
        ondismiss: () => {
          reject(new Error('Payment cancelled. Prompts remain locked.'));
        },
      },
      handler: async (response: RazorpayHandlerResponse) => {
        try {
          const verifyRes = await fetch('/api/verify-payment', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            }),
          });
          const verifyData = await verifyRes.json();
          if (!verifyRes.ok || !verifyData.verified) {
            reject(
              new Error(
                verifyData.error ||
                  'Payment verification failed. Prompts remain locked.'
              )
            );
            return;
          }
          resolve(verifyData);
        } catch (err) {
          reject(
            err instanceof Error
              ? err
              : new Error('Network error verifying Razorpay payment.')
          );
        }
      },
    });

    rzp.on('payment.failed', (resp) => {
      reject(
        new Error(
          resp?.error?.description || 'Payment failed. Prompts remain locked.'
        )
      );
    });

    rzp.open();
  });
}
