import React from 'react';
import {
  ArrowLeft,
  FileText,
  Lock,
  Monitor,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import type { PageRoute } from './LegalAndInfoPages';

interface AntigravityGuidePageProps {
  onNavigate: (path: PageRoute) => void;
  onUnlockGuide: () => void;
}

const PREVIEW_MODULES = [
  {
    step: '01',
    title: 'DESKTOP REMOTE CONTROL SETUP',
    body: 'Step-by-step configuration inside Antigravity Settings (System > Environments) to enable encrypted WebRTC pairing with your custom workstation device name.',
  },
  {
    step: '02',
    title: 'MOBILE QR & BIOMETRIC PAIRING',
    body: 'How to link the official Google Antigravity iOS/Android app securely using QR pairing protected by Face ID, Touch ID, or Android biometrics.',
  },
  {
    step: '03',
    title: 'ONE-HANDED DIFF & TERMINAL APPROVALS',
    body: 'Workflows for using the Mission Control Dashboard to inspect syntax-highlighted diffs, approve or deny run_command calls, and manage multiple agent threads.',
  },
  {
    step: '04',
    title: 'LIVE BROWSER STREAM & COMPANION PROMPT',
    body: 'Includes the full Mobile-to-Desktop Companion System Prompt + live localhost browser takeover checklist and cloud Remote Agents comparison.',
  },
];

export const AntigravityGuidePage: React.FC<AntigravityGuidePageProps> = ({
  onNavigate,
  onUnlockGuide,
}) => {
  return (
    <section className="w-full bg-[#F8F9FA] py-12 sm:py-20">
      <div className="mx-auto max-w-[980px] px-5 lg:px-10">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 rounded-full border border-[#111111] bg-white px-4 py-2 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-[#D4FA33] cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={2} />
          <span>BACK TO HOME</span>
        </button>

        {/* Header Card */}
        <div className="mt-8 rounded-2xl bg-[#2132D9] border border-[#111111] p-6 sm:p-10 text-white">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4FA33] border border-[#111111] px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#111111]">
              <Smartphone className="h-3 w-3" strokeWidth={2} />
              PRO PDF GUIDE · ₹29
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/40 px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-white">
              INCLUDED IN ₹999 LIFETIME VAULT
            </span>
          </div>

          <h1 className="mt-4 font-display text-2xl sm:text-4xl lg:text-5xl font-black uppercase leading-[1.02] tracking-[-0.03em]">
            CONTROL YOUR DESKTOP WITH ANTIGRAVITY AGENTS FROM MOBILE
          </h1>

          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-white/90">
            Full downloadable <strong>PDF Guide + Companion System Prompt</strong>{' '}
            for pairing the Google Antigravity Mobile App (Android, iOS,
            iPadOS) with your desktop Antigravity App, IDE, or <code>agy</code>{' '}
            CLI.
          </p>

          <div className="mt-6">
            <button
              type="button"
              onClick={onUnlockGuide}
              className="inline-flex items-center gap-2.5 rounded-full bg-[#D4FA33] border border-[#111111] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-white cursor-pointer"
            >
              <FileText className="h-4 w-4" strokeWidth={2} />
              <span>UNLOCK PDF GUIDE — ₹29</span>
            </button>
          </div>
        </div>

        {/* What's Inside Overview */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {PREVIEW_MODULES.map((item) => (
            <article
              key={item.step}
              className="rounded-2xl bg-white border border-[#E2E5EB] p-6"
            >
              <span className="inline-block rounded-full bg-[#D4FA33] border border-[#111111] px-3 py-0.5 font-display text-[11px] font-black text-[#111111]">
                MODULE {item.step}
              </span>
              <h2 className="mt-4 font-display text-base sm:text-lg font-extrabold uppercase tracking-[-0.02em] text-[#111111]">
                {item.title}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5A6072]">
                {item.body}
              </p>
            </article>
          ))}
        </div>

        {/* Locked PDF Preview */}
        <div className="mt-8 rounded-2xl bg-[#111111] border border-[#111111] p-6 sm:p-8 text-white">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4FA33] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#111111]">
                <Lock className="h-3 w-3" strokeWidth={2} />
                RAZORPAY VERIFIED PDF + PROMPT
              </span>
              <h2 className="mt-3 font-display text-xl font-black uppercase tracking-[-0.02em]">
                GET THE FULL PDF & COMPANION PROMPT
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-white/75">
                Unlock for ₹29 (or ₹999 Lifetime Vault) to download the
                formatted PDF guide and copy the Mobile-to-Desktop Companion
                System Prompt once immediately after payment.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3">
              <button
                type="button"
                onClick={onUnlockGuide}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4FA33] border border-[#111111] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#111111] hover:bg-white transition-colors cursor-pointer"
              >
                <FileText className="h-4 w-4" strokeWidth={2} />
                <span>UNLOCK PDF GUIDE — ₹29</span>
              </button>
              <div className="flex items-center justify-center gap-4 text-[11px] uppercase tracking-wider text-white/60">
                <span className="inline-flex items-center gap-1">
                  <Monitor className="h-3.5 w-3.5" strokeWidth={2} />
                  Desktop + CLI
                </span>
                <span className="inline-flex items-center gap-1">
                  <ShieldCheck className="h-3.5 w-3.5" strokeWidth={2} />
                  WebRTC + Biometrics
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
