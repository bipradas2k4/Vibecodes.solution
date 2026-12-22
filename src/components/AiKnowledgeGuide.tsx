import React from 'react';
import { ArrowRight, BookOpen, Shield, Terminal } from 'lucide-react';
import type { PageRoute } from './LegalAndInfoPages';

interface GuideArticle {
  id: string;
  tag: string;
  title: string;
  summary: string;
  takeaway: string;
  icon: 'shield' | 'terminal' | 'book';
}

const GUIDE_ARTICLES: GuideArticle[] = [
  {
    id: 'prevent-api-key-leaks-ai-ide',
    tag: 'SECRET MANAGEMENT',
    title: 'How to Stop Cursor & Antigravity from Leaking API Keys',
    summary:
      'AI coding assistants frequently place Stripe, OpenAI, or Supabase service_role keys inside NEXT_PUBLIC_ or VITE_ environment variables, bundling private credentials directly into public browser JavaScript.',
    takeaway:
      'Enforce a strict server-only module boundary, ban fallback secret strings, and validate all environment variables at boot with Zod.',
    icon: 'shield',
  },
  {
    id: 'secure-webhooks-razorpay-stripe',
    tag: 'PAYMENTS & AUTH',
    title: 'Why AI-Generated Payment Webhooks Fail Security Audits',
    summary:
      'Default LLM outputs often parse webhook payloads with express.json() before verifying cryptographic signatures, or unlock paid features via client-side URL parameters instead of server-side HMAC verification.',
    takeaway:
      'Read raw unparsed request bytes, verify HMAC-SHA256 signatures with crypto.timingSafeEqual, and enforce idempotency keys per event ID.',
    icon: 'terminal',
  },
  {
    id: 'eliminate-sqli-and-n-plus-one',
    tag: 'DATABASE & PERFORMANCE',
    title: 'Fixing SQL Injection & N+1 Loops in Vibe-Coded Backends',
    summary:
      'Rapid AI prototyping often produces string-interpolated SQL queries, unvalidated req.body mass-assignment bugs, and await-inside-map database loops that spike latency under real traffic.',
    takeaway:
      'Use parameterized queries with Zod .strict() input parsing and batch relational lookups into single IN(...) queries.',
    icon: 'book',
  },
];

interface AiKnowledgeGuideProps {
  onNavigate: (path: PageRoute) => void;
}

export const AiKnowledgeGuide: React.FC<AiKnowledgeGuideProps> = ({
  onNavigate,
}) => {
  return (
    <section
      id="ai-security-guide"
      aria-labelledby="guide-heading"
      className="w-full bg-white border-t border-[#E2E5EB] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E2E5EB]">
          <div>
            <span className="inline-block rounded-full bg-[#2132D9] px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-white">
              ENGINEERING FIELD GUIDE
            </span>
            <h2
              id="guide-heading"
              className="mt-4 font-display text-3xl sm:text-4xl font-black uppercase leading-[1.04] tracking-[-0.03em] text-[#111111]"
            >
              WHY AI CODERS SHIP <span className="text-[#2132D9]">BUGS</span>
            </h2>
          </div>
          <div className="max-w-[440px]">
            <p className="text-sm leading-relaxed text-[#5A6072]">
              Bepro.ai (<strong className="text-[#111111]">beproai.vercel.app</strong>)
              publishes deterministic system-prompt rulesets engineered to prevent
              the most common security and reliability failures in AI-assisted
              software development.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('/antigravity-remote-guide')}
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#D4FA33] border border-[#111111] px-5 py-2 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-[#111111] hover:text-white cursor-pointer"
            >
              <span>ANTIGRAVITY MOBILE-TO-DESKTOP GUIDE</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} />
            </button>
          </div>
        </div>

        {/* 3-Column Editorial Guide Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {GUIDE_ARTICLES.map((article) => (
            <article
              key={article.id}
              className="flex flex-col justify-between rounded-2xl bg-[#F8F9FA] border border-[#E2E5EB] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#2132D9]">
                    {article.tag}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-white border border-[#E2E5EB] text-[#111111]">
                    {article.icon === 'shield' && (
                      <Shield className="h-4 w-4" strokeWidth={2} />
                    )}
                    {article.icon === 'terminal' && (
                      <Terminal className="h-4 w-4" strokeWidth={2} />
                    )}
                    {article.icon === 'book' && (
                      <BookOpen className="h-4 w-4" strokeWidth={2} />
                    )}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-base sm:text-lg font-extrabold uppercase leading-snug tracking-[-0.02em] text-[#111111]">
                  {article.title}
                </h3>
                <p className="mt-3 text-[13px] leading-relaxed text-[#5A6072]">
                  {article.summary}
                </p>
              </div>

              <div className="mt-6 rounded-xl bg-white border border-[#E2E5EB] p-4">
                <span className="block text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#111111]">
                  RECOMMENDED FIX
                </span>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5A6072]">
                  {article.takeaway}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
