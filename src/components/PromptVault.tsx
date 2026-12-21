import React from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  Eye,
  Lock,
  ShieldCheck,
} from 'lucide-react';
import type { PromptCategory, PromptItem } from '../data/prompts';

export type FilterTab = 'ALL' | 'FREE (2)' | PromptCategory;

const FILTER_TABS: FilterTab[] = [
  'ALL',
  'FREE (2)',
  'SECURITY',
  'AUTH & API',
  'REFACTORING',
];

interface PromptVaultProps {
  prompts: PromptItem[];
  activeFilter: FilterTab;
  onFilterChange: (tab: FilterTab) => void;
  unlockedIds: Set<string>;
  consumedIds: Set<string>;
  copiedId: string | null;
  onCopyPrompt: (prompt: PromptItem) => void;
  onOpenModal: (prompt: PromptItem) => void;
  onOpenFullVault: () => void;
}

export const PromptVault: React.FC<PromptVaultProps> = ({
  prompts,
  activeFilter,
  onFilterChange,
  unlockedIds,
  consumedIds,
  copiedId,
  onCopyPrompt,
  onOpenModal,
  onOpenFullVault,
}) => {
  const filteredPrompts = prompts.filter((p) => {
    if (activeFilter === 'ALL') return true;
    if (activeFilter === 'FREE (2)') return p.isFree;
    return p.category === activeFilter;
  });

  return (
    <section
      id="vault"
      aria-labelledby="vault-heading"
      className="relative w-full bg-[#F8F9FA] py-16 sm:py-24"
    >
      <span id="security-vault" className="sr-only" aria-hidden="true" />
      <span id="free-prompts" className="sr-only" aria-hidden="true" />
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#E2E5EB]">
          <div>
            <h2
              id="vault-heading"
              className="font-display text-3xl sm:text-4xl lg:text-5xl font-black uppercase leading-[1.02] tracking-[-0.03em] text-[#111111]"
            >
              <span className="inline-flex flex-wrap items-center gap-3">
                <span>PROMPT</span>
                <span className="inline-block rounded-full bg-[#2132D9] px-5 py-1.5 text-white text-2xl sm:text-3xl lg:text-4xl">
                  SOLUTIONS
                </span>
              </span>
              <span className="block mt-2">JUST FOR YOU</span>
            </h2>
          </div>

          <div className="max-w-[380px]">
            <p className="text-sm leading-relaxed text-[#5A6072]">
              Drop-in engineering rulesets built to harden Cursor, Antigravity,
              Windsurf, and Claude Code before vulnerable code ever reaches
              production.
            </p>
            <button
              type="button"
              onClick={onOpenFullVault}
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#D4FA33] border border-[#111111] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
            >
              <span>UNLOCK ALL</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {FILTER_TABS.map((tab) => {
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={isActive}
                aria-label={`Filter prompts by ${tab}`}
                onClick={() => onFilterChange(tab)}
                className={`rounded-full px-4 py-2 text-[11px] font-bold uppercase tracking-[0.12em] transition-colors cursor-pointer border ${
                  isActive
                    ? 'bg-[#111111] text-white border-[#111111]'
                    : 'bg-white text-[#5A6072] border-[#E2E5EB] hover:border-[#111111] hover:text-[#111111]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* 3-Column Prompt Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPrompts.map((prompt) => {
            const isConsumed = !prompt.isFree && consumedIds.has(prompt.id);
            const isUnlocked =
              prompt.isFree || (unlockedIds.has(prompt.id) && !isConsumed);
            const isCopied = copiedId === prompt.id;
            const isLime = prompt.isFeaturedLime;

            return (
              <article
                key={prompt.id}
                className={`flex flex-col justify-between rounded-2xl p-6 transition-colors ${
                  isLime
                    ? 'bg-[#D4FA33] border border-[#111111] text-[#111111]'
                    : 'bg-white border border-[#E2E5EB] text-[#111111]'
                }`}
              >
                <div>
                  {/* Top Badge Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[10px] font-bold uppercase tracking-[0.14em] ${
                        isLime ? 'text-[#111111]/80' : 'text-[#5A6072]'
                      }`}
                    >
                      {prompt.category}
                    </span>

                    {prompt.isFree ? (
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] ${
                          isLime
                            ? 'bg-[#111111] text-[#D4FA33]'
                            : 'bg-[#D4FA33] text-[#111111] border border-[#111111]'
                        }`}
                      >
                        FREE
                      </span>
                    ) : isConsumed ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#D4FA33]">
                        <Lock className="h-3 w-3" strokeWidth={2} />
                        COPY USED
                      </span>
                    ) : isUnlocked ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#2132D9] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white">
                        <ShieldCheck className="h-3 w-3" strokeWidth={2} />
                        UNLOCKED · 1 COPY
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F8F9FA] border border-[#E2E5EB] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#111111]">
                        <Lock className="h-3 w-3" strokeWidth={2} />
                        PRO · ₹{prompt.price}
                      </span>
                    )}
                  </div>

                  {/* Title & Problem Statement */}
                  <h3 className="mt-4 font-display text-lg font-extrabold uppercase leading-snug tracking-[-0.02em]">
                    {prompt.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-[13px] leading-relaxed ${
                      isLime ? 'text-[#111111]/85' : 'text-[#5A6072]'
                    }`}
                  >
                    {prompt.description}
                  </p>
                </div>

                {/* Code Snippet Preview + Paywall Blur */}
                <div className="mt-5">
                  <div className="relative overflow-hidden rounded-xl bg-[#111111] border border-[#111111] p-4 min-h-[136px] flex flex-col justify-between">
                    {/* Window dots */}
                    <div className="flex items-center justify-between mb-2.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-white/25" />
                        <span className="h-2 w-2 rounded-full bg-white/25" />
                        <span className="h-2 w-2 rounded-full bg-white/25" />
                      </div>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                        system-prompt.md
                      </span>
                    </div>

                    {/* Code Preview */}
                    <pre
                      className={`font-mono text-[11px] leading-relaxed text-[#E2E5EB] whitespace-pre-wrap break-words transition-all duration-500 ${
                        isUnlocked
                          ? 'blur-none select-text opacity-100'
                          : 'blur-[6px] select-none pointer-events-none opacity-65'
                      }`}
                    >
                      {prompt.previewSnippet}
                    </pre>

                    {/* Centered Lock Overlay for Paid Locked or Consumed Prompts */}
                    {!isUnlocked && (
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#111111]/65 p-4 text-center">
                        <div className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#111111] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#111111]">
                          <Lock className="h-3 w-3" strokeWidth={2} />
                          <span>
                            {isConsumed
                              ? 'ONE-TIME COPY USED'
                              : `PRO VAULT · ₹${prompt.price}`}
                          </span>
                        </div>
                        {!isConsumed && (
                          <button
                            type="button"
                            onClick={() => onOpenModal(prompt)}
                            className="mt-2.5 rounded-full bg-[#D4FA33] border border-[#111111] px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-white cursor-pointer"
                          >
                            UNLOCK PROMPT
                          </button>
                        )}
                      </div>
                    )}
                  </div>

                  {/* One-time copy warning on unlocked paid card */}
                  {!prompt.isFree && isUnlocked && !isConsumed && (
                    <p className="mt-2.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[#2132D9]">
                      Warning: Copy once now — locks permanently after copy.
                    </p>
                  )}

                  {/* Card Action Bar */}
                  <div className="mt-4 flex items-center gap-2.5">
                    {isUnlocked ? (
                      <>
                        <button
                          type="button"
                          onClick={() => onCopyPrompt(prompt)}
                          aria-label={`Copy ${prompt.title} prompt to clipboard`}
                          className={`flex-1 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.1em] transition-colors cursor-pointer ${
                            isLime
                              ? 'bg-[#111111] text-white hover:bg-[#2132D9]'
                              : 'bg-[#2132D9] text-white hover:bg-[#111111]'
                          }`}
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3.5 w-3.5" strokeWidth={2} />
                              <span>COPIED</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" strokeWidth={2} />
                              <span>
                                {prompt.isFree ? 'COPY PROMPT' : 'COPY ONCE'}
                              </span>
                            </>
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenModal(prompt)}
                          aria-label={`Preview ${prompt.title}`}
                          className={`inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.1em] border transition-colors cursor-pointer ${
                            isLime
                              ? 'border-[#111111] text-[#111111] hover:bg-white'
                              : 'border-[#E2E5EB] text-[#111111] hover:border-[#111111]'
                          }`}
                        >
                          <Eye className="h-3.5 w-3.5" strokeWidth={2} />
                          <span>PREVIEW</span>
                        </button>
                      </>
                    ) : isConsumed ? (
                      <button
                        type="button"
                        disabled
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#E2E5EB] bg-[#F8F9FA] px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#5A6072] cursor-not-allowed"
                      >
                        <Lock className="h-3.5 w-3.5" strokeWidth={2} />
                        <span>COPY USED (LOCKED)</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenModal(prompt)}
                        aria-label={`Unlock ${prompt.title} for ₹${prompt.price}`}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#111111] bg-white px-4 py-2.5 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
                      >
                        <Lock className="h-3.5 w-3.5" strokeWidth={2} />
                        <span>UNLOCK PROMPT (₹{prompt.price})</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
