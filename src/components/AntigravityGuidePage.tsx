import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  Monitor,
  ShieldCheck,
  Smartphone,
  Terminal,
} from 'lucide-react';
import type { PageRoute } from './LegalAndInfoPages';

interface AntigravityGuidePageProps {
  onNavigate: (path: PageRoute) => void;
}

const MOBILE_CONTROL_PROMPT = `ROLE: Antigravity Remote-Control Desktop Agent (Mobile Companion Mode).

CONTEXT:
The user is supervising this desktop workspace remotely from the Google Antigravity Mobile App (iOS / Android / iPadOS) over an encrypted WebRTC tunnel.

MOBILE-FIRST EXECUTION RULES:
1. COMPACT STATUS UPDATES:
   - Keep progress updates concise (2-4 bullet points max) so diffs, file paths, and action buttons are effortless to read on a 6-inch phone screen.
2. APPROVAL-SAFE TERMINAL & FILE OPS:
   - Before running any destructive shell command, dependency install, or production deployment, summarize the exact command and expected impact in 1-2 lines for one-handed mobile approval.
   - Never modify \`.env*\` secrets or print environment variables to terminal output.
3. LOCALHOST & BROWSER TAKEOVER:
   - When starting a local dev server for mobile preview, state the exact \`localhost:<PORT>\` URL clearly so the user can view or take over the forwarded browser stream from their phone.
4. DETERMINISTIC HANDOFF:
   - Group related edits together, run build/typecheck verification before reporting done, and list modified files with clickable paths.`;

const SETUP_STEPS = [
  {
    step: '01',
    title: 'ENABLE REMOTE CONTROL ON DESKTOP',
    body: 'Open the Antigravity Desktop App or IDE, press Cmd + , (macOS) or Ctrl + , (Windows/Linux) to open Settings, navigate to System > Environments, and toggle Enable Remote Control on. Optionally set a recognizable Device name.',
  },
  {
    step: '02',
    title: 'PAIR VIA MOBILE QR & BIOMETRICS',
    body: 'Install Google Antigravity from Google Play or the Apple App Store, sign in with the same Google account, and scan the desktop pairing QR code. Connections are encrypted via WebRTC tunnels and protected by Face ID, Touch ID, or Android biometrics.',
  },
  {
    step: '03',
    title: 'SUPERVISE AGENTS & APPROVE COMMANDS',
    body: 'Use the Mission Control Dashboard on your phone to switch between active, waiting, pinned, and completed threads. Review syntax-highlighted code diffs and approve or deny terminal commands (run_command) with one hand.',
  },
  {
    step: '04',
    title: 'LIVE BROWSER STREAM & TAKEOVER',
    body: 'Watch browser subagents and forwarded localhost apps live on mobile. Tap to take over control temporarily when you need to log in or click through UI states, then hand execution back to the agent.',
  },
];

export const AntigravityGuidePage: React.FC<AntigravityGuidePageProps> = ({
  onNavigate,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(MOBILE_CONTROL_PROMPT);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = MOBILE_CONTROL_PROMPT;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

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
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4FA33] border border-[#111111] px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#111111]">
            <Smartphone className="h-3 w-3" strokeWidth={2} />
            ANTIGRAVITY REMOTE CONTROL GUIDE
          </span>

          <h1 className="mt-4 font-display text-2xl sm:text-4xl lg:text-5xl font-black uppercase leading-[1.02] tracking-[-0.03em]">
            CONTROL YOUR DESKTOP WITH ANTIGRAVITY AGENTS FROM MOBILE
          </h1>

          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-white/90">
            Complete field guide and ready-to-use system prompt for pairing the{' '}
            <strong>Google Antigravity Mobile App</strong> (Android, iOS,
            iPadOS) with your desktop Antigravity App, IDE, or{' '}
            <code>agy</code> CLI over encrypted WebRTC tunnels.
          </p>
        </div>

        {/* 4-Step Setup Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
          {SETUP_STEPS.map((item) => (
            <article
              key={item.step}
              className="rounded-2xl bg-white border border-[#E2E5EB] p-6"
            >
              <span className="inline-block rounded-full bg-[#D4FA33] border border-[#111111] px-3 py-0.5 font-display text-[11px] font-black text-[#111111]">
                STEP {item.step}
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

        {/* Key Capabilities & Cloud Alternative */}
        <div className="mt-8 rounded-2xl bg-white border border-[#E2E5EB] p-6 sm:p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8F9FA] border border-[#E2E5EB] text-[#2132D9]">
                <Monitor className="h-4 w-4" strokeWidth={2} />
              </div>
              <h2 className="mt-3 font-display text-base font-extrabold uppercase text-[#111111]">
                LOCAL WORKSTATION VS. REMOTE AGENTS
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5A6072]">
                <strong>Remote Control</strong> connects directly to your
                running laptop or workstation, preserving local files, servers,
                and <code>localhost</code> ports. If you do not want to leave
                your computer powered on, you can also spin up Google-managed{' '}
                <strong>Remote Agents</strong> from the mobile app to execute
                tasks in isolated cloud environments.
              </p>
            </div>

            <div>
              <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#F8F9FA] border border-[#E2E5EB] text-[#2132D9]">
                <ShieldCheck className="h-4 w-4" strokeWidth={2} />
              </div>
              <h2 className="mt-3 font-display text-base font-extrabold uppercase text-[#111111]">
                SECURITY & APPROVAL GUARDRAILS
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5A6072]">
                Every mobile session is locked behind your phone&apos;s native
                biometrics or screen lock, and traffic travels over encrypted
                WebRTC tunnels. Combine Remote Control with Bepro.ai&apos;s{' '}
                <strong>Mobile Companion Prompt</strong> below so desktop
                agents format diffs cleanly for small screens and pause before
                sensitive operations.
              </p>
            </div>
          </div>
        </div>

        {/* Copyable Mobile Companion System Prompt */}
        <div className="mt-8 rounded-2xl bg-[#111111] border border-[#111111] p-6 sm:p-8 text-white">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-white/15">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4FA33] px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#111111]">
                <Terminal className="h-3 w-3" strokeWidth={2} />
                FREE SYSTEM PROMPT
              </span>
              <h2 className="mt-2.5 font-display text-xl font-black uppercase tracking-[-0.02em]">
                ANTIGRAVITY MOBILE-TO-DESKTOP COMPANION PROMPT
              </h2>
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D4FA33] border border-[#111111] px-5 py-2.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-white cursor-pointer shrink-0"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4" strokeWidth={2} />
                  <span>COPIED</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" strokeWidth={2} />
                  <span>COPY GUIDE PROMPT</span>
                </>
              )}
            </button>
          </div>

          <pre className="mt-5 font-mono text-xs leading-relaxed text-[#E2E5EB] whitespace-pre-wrap break-words">
            {MOBILE_CONTROL_PROMPT}
          </pre>
        </div>
      </div>
    </section>
  );
};
