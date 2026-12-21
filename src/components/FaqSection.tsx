import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'HOW DO I USE THESE PROMPTS IN CURSOR, ANTIGRAVITY, OR WINDSURF?',
    a: 'Copy any unlocked prompt or export it as a .md file, then paste it into your .cursorrules, .antigravityrules, or system prompt instructions. The rules automatically constrain the AI model whenever it generates backend routes, auth flows, or database queries.',
  },
  {
    q: 'WHY NOT JUST ASK THE AI TO "MAKE IT SECURE"?',
    a: 'Generic instructions like "make it secure" still allow AI coders to leak VITE_/NEXT_PUBLIC_ env vars, skip raw-body webhook checks, or write N+1 loops. Each Vibecodes prompt enforces explicit, deterministic engineering invariants and verification checklists.',
  },
  {
    q: 'IS THIS A SUBSCRIPTION OR A ONE-TIME PAYMENT?',
    a: 'One-time payment. Unlock any individual Pro prompt for ₹29, or pay ₹999 once for the Lifetime Vault to unlock every present and future prompt (including the upcoming Viral AI Reels packs).',
  },
  {
    q: 'HOW ARE PRO PROMPTS UNLOCKED AFTER PAYMENT?',
    a: 'Checkout is powered by Razorpay. Once your payment succeeds, our server verifies the cryptographic HMAC-SHA256 Razorpay signature and immediately unlocks the Pro prompts with an HttpOnly entitlement session.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full bg-[#F8F9FA] border-t border-[#E2E5EB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[920px] px-5 lg:px-10">
        <div className="text-center">
          <span className="inline-block rounded-full bg-white border border-[#E2E5EB] px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#111111]">
            QUESTIONS
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black uppercase tracking-[-0.03em] text-[#111111]">
            FREQUENTLY ASKED
          </h2>
        </div>

        <div className="mt-10 divide-y divide-[#E2E5EB] border-y border-[#E2E5EB] bg-white rounded-2xl px-6">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.02em] text-[#111111]">
                    {item.q}
                  </span>
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E2E5EB] text-[#111111]">
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" strokeWidth={2} />
                    ) : (
                      <Plus className="h-3.5 w-3.5" strokeWidth={2} />
                    )}
                  </span>
                </button>
                {isOpen && (
                  <p className="mt-3 pr-10 text-sm leading-relaxed text-[#5A6072]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
