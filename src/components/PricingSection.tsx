import React from 'react';
import { ArrowRight, Check, ShieldCheck } from 'lucide-react';

interface PricingSectionProps {
  onSelectStarter: () => void;
  onOpenFullVault: () => void;
  isFullVaultUnlocked: boolean;
}

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectStarter,
  onOpenFullVault,
  isFullVaultUnlocked,
}) => {
  return (
    <section
      id="pricing"
      className="w-full bg-white border-t border-[#E2E5EB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1160px] px-5 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="inline-block rounded-full bg-[#2132D9] px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
            SIMPLE ACCESS
          </span>
          <h2 className="mt-4 font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-[1.02] tracking-[-0.03em] text-[#111111]">
            ONE-TIME VAULT ACCESS
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5A6072]">
            Start with the 2 core security prompts for free, unlock any single
            prompt for ₹29, or grab the ₹999 Lifetime Vault for all present and
            future prompts.
          </p>
        </div>

        {/* Two-Column Comparison */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
          {/* Starter (Free) */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#F8F9FA] border border-[#E2E5EB] p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#5A6072]">
                  STARTER
                </span>
                <span className="rounded-full bg-white border border-[#E2E5EB] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#111111]">
                  FREE FOREVER
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-display text-4xl sm:text-5xl font-black text-[#111111]">
                  ₹0
                </span>
                <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-wider text-[#5A6072]">
                  / NO ACCOUNT NEEDED
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#5A6072]">
                Essential guardrails to stop exposed .env files and raw SQL
                string injection before shipping.
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#E2E5EB] pt-6 text-sm text-[#111111]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#2132D9] shrink-0" strokeWidth={2} />
                  <span>2 core security prompts unlocked</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#2132D9] shrink-0" strokeWidth={2} />
                  <span>Instant one-click copy to clipboard</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#2132D9] shrink-0" strokeWidth={2} />
                  <span>Works in Cursor, Antigravity & Windsurf</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={onSelectStarter}
              className="mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#111111] bg-white px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
            >
              <span>USE FREE PROMPTS</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} />
            </button>
          </div>

          {/* Full Vault (One-Time Payment) */}
          <div className="flex flex-col justify-between rounded-2xl bg-[#D4FA33] border-[1.5px] border-[#111111] p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#111111]">
                  FULL VAULT
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#D4FA33]">
                  <ShieldCheck className="h-3 w-3 shrink-0" strokeWidth={2} />
                  LIFETIME ACCESS
                </span>
              </div>

              <div className="mt-6 flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="font-display text-4xl sm:text-5xl font-black text-[#111111]">
                  ₹999
                </span>
                <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#111111]/80">
                  / LIFETIME (PRESENT + FUTURE)
                </span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#111111]/85">
                Every present and future security, auth, refactoring, and Viral
                AI Reels prompt — or unlock individual prompts for ₹29 each.
              </p>

              <ul className="mt-6 space-y-3 border-t border-[#111111]/20 pt-6 text-sm font-medium text-[#111111]">
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#111111] shrink-0" strokeWidth={2.5} />
                  <span>Unlocks all 7 Pro prompts (API Key Guard & more)</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#111111] shrink-0" strokeWidth={2.5} />
                  <span>Includes upcoming Viral AI Reels prompt packs</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#111111] shrink-0" strokeWidth={2.5} />
                  <span>Export as .cursorrules & .antigravityrules .md</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#111111] shrink-0" strokeWidth={2.5} />
                  <span>Lifetime updates for new CVEs & AI patterns</span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check className="h-4 w-4 text-[#111111] shrink-0" strokeWidth={2.5} />
                  <span>Commercial license for unlimited client apps</span>
                </li>
              </ul>
            </div>

            <button
              type="button"
              onClick={onOpenFullVault}
              disabled={isFullVaultUnlocked}
              className={`mt-8 w-full inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.1em] transition-colors ${
                isFullVaultUnlocked
                  ? 'bg-[#2132D9] text-white cursor-default'
                  : 'bg-[#111111] text-white hover:bg-[#2132D9] cursor-pointer'
              }`}
            >
              <span>
                {isFullVaultUnlocked
                  ? 'LIFETIME VAULT UNLOCKED'
                  : 'GET LIFETIME VAULT — ₹999'}
              </span>
              {!isFullVaultUnlocked && (
                <ArrowRight className="h-4 w-4" strokeWidth={2} />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
