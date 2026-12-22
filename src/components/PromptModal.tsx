import React from 'react';
import {
  AlertCircle,
  AlertTriangle,
  Check,
  Copy,
  CreditCard,
  Download,
  FileText,
  Loader2,
  Lock,
  ShieldCheck,
  X,
} from 'lucide-react';
import type { PromptItem } from '../data/prompts';
import { downloadGuideAsPdf } from '../lib/pdfGuide';

interface PromptModalProps {
  prompt: PromptItem | null;
  isFullVaultMode: boolean;
  isUnlocked: boolean;
  isConsumed: boolean;
  isCopied: boolean;
  isProcessingPayment: boolean;
  paymentError: string | null;
  onClose: () => void;
  onCopyPrompt: (prompt: PromptItem) => void;
  onConsumeExport: (prompt: PromptItem) => void;
  onPaySingle: (prompt: PromptItem) => void;
  onPayFullVault: () => void;
}

export const PromptModal: React.FC<PromptModalProps> = ({
  prompt,
  isFullVaultMode,
  isUnlocked,
  isConsumed,
  isCopied,
  isProcessingPayment,
  paymentError,
  onClose,
  onCopyPrompt,
  onConsumeExport,
  onPaySingle,
  onPayFullVault,
}) => {
  if (!prompt && !isFullVaultMode) return null;

  const handleDownloadRules = (item: PromptItem) => {
    if (!item.isFree && isConsumed) return;
    const blob = new Blob(
      [`# ${item.title}\n# Category: ${item.category}\n\n${item.fullPrompt}\n`],
      { type: 'text/markdown;charset=utf-8' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${item.id}.cursorrules.md`;
    a.click();
    URL.revokeObjectURL(url);
    if (!item.isFree) {
      onConsumeExport(item);
    }
  };

  const handleDownloadPdf = (item: PromptItem) => {
    if (!item.isFree && isConsumed) return;
    downloadGuideAsPdf({
      id: item.id,
      title: item.title,
      category: item.category,
      content: item.fullPrompt,
    });
    if (!item.isFree) {
      onConsumeExport(item);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/75 p-4"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-white border border-[#111111] p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#E2E5EB] text-[#111111] hover:border-[#111111] cursor-pointer"
        >
          <X className="h-4 w-4" strokeWidth={2} />
        </button>

        {/* Full Vault Checkout View */}
        {isFullVaultMode ? (
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2132D9] px-3.5 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white">
              <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
              FULL VAULT ACCESS
            </span>

            <h3 className="mt-4 font-display text-2xl sm:text-3xl font-black uppercase leading-tight tracking-[-0.02em] text-[#111111]">
              UNLOCK ALL SECURITY & REFACTOR PROMPTS
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#5A6072]">
              One-time payment of{' '}
              <strong className="text-[#111111]">₹999</strong> via Razorpay
              unlocks every locked prompt in the vault, all future prompts
              (including Viral AI Reels prompts), and `.cursorrules` /
              `.antigravityrules` exports.
            </p>

            <div className="mt-6 rounded-xl bg-[#F8F9FA] border border-[#E2E5EB] p-5">
              <div className="flex items-center justify-between border-b border-[#E2E5EB] pb-3.5">
                <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#111111]">
                  Vibecodes Full Vault (Lifetime)
                </span>
                <span className="font-display text-xl font-black text-[#111111]">
                  ₹999
                </span>
              </div>
              <ul className="mt-4 space-y-2 text-xs text-[#5A6072]">
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#2132D9]" strokeWidth={2} />
                  <span>All 7 Pro Security, Auth & Refactoring Prompts</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#2132D9]" strokeWidth={2} />
                  <span>All future prompts including Viral AI Reels pack</span>
                </li>
                <li className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-[#2132D9]" strokeWidth={2} />
                  <span>
                    Verified server-side via Razorpay HMAC signature check
                  </span>
                </li>
              </ul>
            </div>

            {paymentError && (
              <div
                role="alert"
                className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#111111] bg-[#F8F9FA] p-3.5 text-xs text-[#111111]"
              >
                <AlertCircle
                  className="h-4 w-4 shrink-0 text-[#2132D9] mt-0.5"
                  strokeWidth={2}
                />
                <span>{paymentError}</span>
              </div>
            )}

            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                disabled={isProcessingPayment}
                onClick={onPayFullVault}
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D4FA33] border border-[#111111] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors disabled:opacity-60 cursor-pointer"
              >
                {isProcessingPayment ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" strokeWidth={2} />
                    <span>PROCESSING RAZORPAY...</span>
                  </>
                ) : (
                  <>
                    <CreditCard className="h-4 w-4" strokeWidth={2} />
                    <span>PAY ₹999 WITH RAZORPAY</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center justify-center rounded-full border border-[#E2E5EB] px-6 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#5A6072] hover:border-[#111111] hover:text-[#111111] cursor-pointer"
              >
                CANCEL
              </button>
            </div>
          </div>
        ) : prompt ? (
          <div>
            {/* Category & Status */}
            <div className="flex items-center gap-2.5 pr-10">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#5A6072]">
                {prompt.category}
              </span>
              {isUnlocked ? (
                <span className="rounded-full bg-[#D4FA33] border border-[#111111] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#111111]">
                  {prompt.isFree ? 'FREE' : 'UNLOCKED'}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-white">
                  <Lock className="h-3 w-3" strokeWidth={2} />
                  PRO · ₹{prompt.price}
                </span>
              )}
            </div>

            <h3 className="mt-3 font-display text-2xl font-black uppercase leading-tight tracking-[-0.02em] text-[#111111]">
              {prompt.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-[#5A6072]">
              {prompt.description}
            </p>

            {/* Prompt Body (Full when unlocked & unconsumed, locked/blurred otherwise) */}
            {isUnlocked && !isConsumed ? (
              <>
                {!prompt.isFree && (
                  <div
                    role="alert"
                    className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#D4FA33] border border-[#111111] p-4 text-xs text-[#111111]"
                  >
                    <AlertTriangle
                      className="h-4 w-4 shrink-0 text-[#111111] mt-0.5"
                      strokeWidth={2}
                    />
                    <div>
                      <p className="font-display text-[11px] font-black uppercase tracking-[0.06em]">
                        ONE-TIME COPY WARNING — COPY NOW OR IT WILL BE LOST
                      </p>
                      <p className="mt-1 leading-relaxed text-[#111111]/85">
                        You can copy or export this paid prompt{' '}
                        <strong>only once</strong>. Immediately after copying,
                        it will lock permanently so it cannot be shared or
                        re-copied.
                      </p>
                    </div>
                  </div>
                )}

                <div className="mt-4 rounded-xl bg-[#111111] p-5 border border-[#111111]">
                  <div className="flex items-center justify-between mb-3 pb-2.5 border-b border-white/10">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-[#D4FA33]">
                      SYSTEM PROMPT
                    </span>
                    <span className="font-mono text-[11px] text-white/50">
                      {prompt.id}.md
                    </span>
                  </div>
                  <pre className="font-mono text-xs leading-relaxed text-[#F8F9FA] whitespace-pre-wrap break-words select-none">
                    {prompt.fullPrompt}
                  </pre>
                </div>

                <div className="mt-6 flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onCopyPrompt(prompt)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#2132D9] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-white hover:bg-[#111111] transition-colors cursor-pointer"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4" strokeWidth={2} />
                        <span>COPIED TO CLIPBOARD</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" strokeWidth={2} />
                        <span>
                          {prompt.isFree
                            ? 'COPY FULL PROMPT'
                            : 'COPY ONCE (1 LEFT)'}
                        </span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadPdf(prompt)}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4FA33] border border-[#111111] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-[#111111] hover:bg-white transition-colors cursor-pointer"
                  >
                    <FileText className="h-4 w-4" strokeWidth={2} />
                    <span>
                      {prompt.isFree ? 'DOWNLOAD PDF' : 'PDF GUIDE (1 LEFT)'}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadRules(prompt)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#111111] bg-white px-5 py-3 text-xs font-bold uppercase tracking-[0.1em] text-[#111111] hover:bg-[#F8F9FA] transition-colors cursor-pointer"
                  >
                    <Download className="h-4 w-4" strokeWidth={2} />
                    <span>
                      {prompt.isFree ? 'EXPORT .MD' : 'EXPORT .MD (1 LEFT)'}
                    </span>
                  </button>
                </div>
              </>
            ) : isConsumed && !prompt.isFree ? (
              <>
                <div className="relative mt-5 overflow-hidden rounded-xl bg-[#111111] p-5 border border-[#111111] min-h-[170px]">
                  <pre className="font-mono text-xs leading-relaxed text-[#F8F9FA] whitespace-pre-wrap blur-[6px] select-none pointer-events-none opacity-45">
                    {`${prompt.previewSnippet}\n\nONE-TIME ACCESS CONSUMED.\nPrompt body cleared after single copy.`}
                  </pre>
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#111111]/75 p-4 text-center">
                    <Lock className="h-6 w-6 text-[#D4FA33]" strokeWidth={2} />
                    <p className="mt-2 font-display text-sm font-extrabold uppercase text-white">
                      ONE-TIME COPY USED — PROMPT LOCKED
                    </p>
                    <p className="mt-1 text-xs text-white/75 max-w-xs">
                      This prompt was already copied once and permanently locked
                      to prevent unauthorized sharing.
                    </p>
                  </div>
                </div>

                <div className="mt-6">
                  <button
                    type="button"
                    disabled
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#E2E5EB] bg-[#F8F9FA] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-[#5A6072] cursor-not-allowed"
                  >
                    <Lock className="h-4 w-4" strokeWidth={2} />
                    <span>COPY USED (LOCKED)</span>
                  </button>
                </div>
              </>
            ) : (
              <>
                <div className="relative mt-5 overflow-hidden rounded-xl bg-[#111111] p-5 border border-[#111111] min-h-[170px]">
                  <pre className="font-mono text-xs leading-relaxed text-[#F8F9FA] whitespace-pre-wrap blur-[6px] select-none pointer-events-none opacity-60">
                    {`${prompt.previewSnippet}\n\nROLE: Principal Security Engineer.\n1. Enforce strict server-side verification.\n2. Reject unauthenticated or tampered payloads.`}
                  </pre>
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#111111]/65 p-4 text-center">
                    <Lock className="h-6 w-6 text-[#D4FA33]" strokeWidth={2} />
                    <p className="mt-2 font-display text-sm font-extrabold uppercase text-white">
                      LOCKED SYSTEM PROMPT
                    </p>
                    <p className="mt-1 text-xs text-white/75 max-w-xs">
                      Complete Razorpay checkout to unlock this prompt (₹
                      {prompt.price}) or unlock the Lifetime Vault for all
                      present & future prompts (₹999).
                    </p>
                  </div>
                </div>

                {paymentError && (
                  <div
                    role="alert"
                    className="mt-4 flex items-start gap-2.5 rounded-xl border border-[#111111] bg-[#F8F9FA] p-3.5 text-xs text-[#111111]"
                  >
                    <AlertCircle
                      className="h-4 w-4 shrink-0 text-[#2132D9] mt-0.5"
                      strokeWidth={2}
                    />
                    <span>{paymentError}</span>
                  </div>
                )}

                <div className="mt-6 rounded-xl bg-[#F8F9FA] border border-[#E2E5EB] p-4">
                  <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-[#5A6072]">
                    Razorpay Verified Checkout
                  </p>
                  <div className="mt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                    <button
                      type="button"
                      disabled={isProcessingPayment}
                      onClick={() => onPaySingle(prompt)}
                      className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#D4FA33] border border-[#111111] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-[#111111] hover:bg-[#111111] hover:text-white transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      {isProcessingPayment ? (
                        <>
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            strokeWidth={2}
                          />
                          <span>PROCESSING...</span>
                        </>
                      ) : (
                        <>
                          <CreditCard className="h-4 w-4" strokeWidth={2} />
                          <span>PAY ₹{prompt.price} VIA RAZORPAY</span>
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      disabled={isProcessingPayment}
                      onClick={onPayFullVault}
                      className="inline-flex items-center justify-center rounded-full bg-[#2132D9] px-5 py-3 text-xs font-extrabold uppercase tracking-[0.1em] text-white hover:bg-[#111111] transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      UNLOCK LIFETIME VAULT (₹999)
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
};
