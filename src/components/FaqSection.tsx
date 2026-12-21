import React, { useState } from 'react';
import { Minus, Plus } from 'lucide-react';

interface FaqItem {
  q: string;
  a: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    q: 'HOW DO I STOP CURSOR OR ANTIGRAVITY FROM LEAKING API KEYS?',
    a: 'Drop our Environment Variable & Gitignore Hardener and API Key Leak Prevention Guard prompts into your .cursorrules, .antigravityrules, or system instructions. They force the AI agent to keep secrets in server-only modules, ban NEXT_PUBLIC_ or VITE_ prefixes on private keys, and validate env schemas at boot.',
  },
  {
    q: 'WHAT IS VIBECODES.SOLUTION?',
    a: 'Vibecodes.solution is a curated marketplace of battle-tested engineering system prompts designed to stop AI coding tools from shipping broken authentication, SQL injection bugs, exposed secrets, rate-limiting gaps, and messy refactors.',
  },
  {
    q: 'ARE THE FREE SECURITY PROMPTS FREE TO USE IN COMMERCIAL PROJECTS?',
    a: 'Yes. Both free security prompts (Environment Variable & Gitignore Hardener and Input Validation & SQLi Blocker) are completely free to copy and use in personal and commercial projects with no account required.',
  },
  {
    q: 'WHICH AI CODING TOOLS DO THESE PROMPTS SUPPORT?',
    a: 'All prompts are framework-agnostic Markdown rulesets tested across Cursor, Antigravity, Windsurf, Claude Code, GitHub Copilot, and Bolt.',
  },
  {
    q: 'HOW DOES THE ONE-TIME FULL VAULT UNLOCK WORK?',
    a: 'You can unlock any single Pro prompt for ₹29 or pay ₹999 once for the Lifetime Vault via Razorpay. Once our server verifies the cryptographic Razorpay HMAC-SHA256 signature, all Pro prompts (plus future drops like the Viral AI Reels packs) unlock immediately with .md export support.',
  },
];

export const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="w-full bg-[#F8F9FA] border-t border-[#E2E5EB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[920px] px-5 lg:px-10">
        <div className="text-center">
          <span className="inline-block rounded-full bg-white border border-[#E2E5EB] px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#111111]">
            QUESTIONS
          </span>
          <h2
            id="faq-heading"
            className="mt-4 font-display text-3xl sm:text-4xl font-black uppercase tracking-[-0.03em] text-[#111111]"
          >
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
                  aria-label={`Toggle FAQ: ${item.q}`}
                  className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.02em] text-[#111111]">
                    {item.q}
                  </span>
                  <span
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E2E5EB] text-[#111111]"
                    aria-hidden="true"
                  >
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
