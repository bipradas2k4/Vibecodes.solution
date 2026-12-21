import React from 'react';
import { Check, ShieldAlert, ShieldCheck, X } from 'lucide-react';

interface ComparisonItem {
  id: string;
  tag: string;
  title: string;
  beforeLabel: string;
  beforeCode: string;
  afterLabel: string;
  afterCode: string;
}

const COMPARISONS: ComparisonItem[] = [
  {
    id: 'secret-leak',
    tag: 'API KEY LEAK SHIELD',
    title: 'Client-Side Secret Exposure -> Server-Only Boundary',
    beforeLabel: 'VULNERABLE AI OUTPUT',
    beforeCode: `// src/components/Checkout.tsx
const stripe = new Stripe(import.meta.env.VITE_STRIPE_SECRET_KEY);
// Exposed in public JS bundle on build`,
    afterLabel: 'AFTER VIBECODES PROMPT',
    afterCode: `// src/server/stripe.ts
import 'server-only';
import { env } from '@/lib/env'; // Zod-validated
export const stripe = new Stripe(env.STRIPE_SECRET_KEY);`,
  },
  {
    id: 'sqli-guard',
    tag: 'SQL INJECTION GUARD',
    title: 'Raw String Interpolation -> Parameterized Schema Query',
    beforeLabel: 'VULNERABLE AI OUTPUT',
    beforeCode: `// app/api/user/route.ts
const { id } = await req.json();
const res = await db.execute(\`SELECT * FROM users WHERE id = '\${id}'\`);`,
    afterLabel: 'AFTER VIBECODES PROMPT',
    afterCode: `// app/api/user/route.ts
const { id } = UserIdSchema.strict().parse(await req.json());
const res = await db.select({ id: users.id, role: users.role })
  .from(users).where(eq(users.id, id));`,
  },
  {
    id: 'webhook-sig',
    tag: 'STRIPE WEBHOOK VERIFIER',
    title: 'Unverified JSON Webhook -> Raw-Body HMAC + Idempotency',
    beforeLabel: 'VULNERABLE AI OUTPUT',
    beforeCode: `// Accepts forged POST requests without signature check
const event = await req.json();
await grantProAccess(event.data.object.customer_email);`,
    afterLabel: 'AFTER VIBECODES PROMPT',
    afterCode: `const raw = await req.text();
const event = stripe.webhooks.constructEvent(raw, sig, env.WEBHOOK_SECRET);
await db.transaction(async (tx) => {
  await tx.insert(processedEvents).values({ id: event.id });
  await fulfillOrder(tx, event);
});`,
  },
  {
    id: 'rate-limit',
    tag: 'RATE-LIMITING SHIELD',
    title: 'Unbounded AI Route -> Sliding-Window Quota + Timeout',
    beforeLabel: 'VULNERABLE AI OUTPUT',
    beforeCode: `// Unlimited calls drain OpenAI/Anthropic balance in minutes
export async function POST(req: Request) {
  return streamText({ model, prompt: (await req.json()).prompt });
}`,
    afterLabel: 'AFTER VIBECODES PROMPT',
    afterCode: `const { success, reset } = await ratelimit.limit(\`ai:\${user.id}\`);
if (!success) return Response.json({ error: 'Rate limit' }, {
  status: 429, headers: { 'Retry-After': String(reset) }
});
const { prompt } = PromptBodySchema.parse(await req.json());`,
  },
];

export const BeforeAfterShowcase: React.FC = () => {
  return (
    <section id="what-gets-fixed" className="w-full bg-[#F8F9FA] py-16 sm:py-24">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-[#E2E5EB]">
          <div>
            <span className="inline-block rounded-full bg-[#D4FA33] border border-[#111111] px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#111111]">
              BEFORE VS AFTER
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-[1.02] tracking-[-0.03em] text-[#111111]">
              WHAT GETS <span className="text-[#2132D9]">FIXED</span>
            </h2>
          </div>
          <p className="max-w-[380px] text-sm leading-relaxed text-[#5A6072]">
            Real diffs showing how Vibecodes system prompts transform default AI
            output into hardened, audit-ready code.
          </p>
        </div>

        {/* 2-Column Bento Grid */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
          {COMPARISONS.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-white border border-[#E2E5EB] p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#2132D9]">
                  {item.tag}
                </span>
                <h3 className="mt-2 font-display text-base sm:text-lg font-extrabold uppercase tracking-[-0.02em] text-[#111111]">
                  {item.title}
                </h3>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-3.5">
                {/* Before Card */}
                <div className="rounded-xl bg-[#F8F9FA] border border-[#E2E5EB] p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#5A6072]">
                      <ShieldAlert className="h-3.5 w-3.5 text-[#111111]" strokeWidth={2} />
                      {item.beforeLabel}
                    </span>
                    <X className="h-3.5 w-3.5 text-[#5A6072]" strokeWidth={2} />
                  </div>
                  <pre className="font-mono text-[11px] leading-relaxed text-[#5A6072] whitespace-pre-wrap break-words">
                    {item.beforeCode}
                  </pre>
                </div>

                {/* After Card */}
                <div className="rounded-xl bg-[#111111] border border-[#111111] p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#D4FA33]">
                      <ShieldCheck className="h-3.5 w-3.5 text-[#D4FA33]" strokeWidth={2} />
                      {item.afterLabel}
                    </span>
                    <Check className="h-3.5 w-3.5 text-[#D4FA33]" strokeWidth={2} />
                  </div>
                  <pre className="font-mono text-[11px] leading-relaxed text-[#F8F9FA] whitespace-pre-wrap break-words">
                    {item.afterCode}
                  </pre>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
