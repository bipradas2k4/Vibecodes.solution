import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#111111] text-white border-t border-[#111111]">
      <div className="mx-auto max-w-[1360px] px-5 py-12 lg:px-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div>
            <span className="font-display text-base font-black uppercase tracking-[0.06em] text-white">
              VIBECODES.SOLUTION
            </span>
            <p className="mt-2 text-xs text-white/60 max-w-sm">
              Curated engineering system prompts for shipping secure,
              production-ready AI-assisted software.
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-6">
            <a
              href="#vault"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#D4FA33]"
            >
              PROMPT VAULT
            </a>
            <a
              href="#what-gets-fixed"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#D4FA33]"
            >
              HOW IT WORKS
            </a>
            <a
              href="#pricing"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#D4FA33]"
            >
              PRICING
            </a>
            <a
              href="#faq"
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#D4FA33]"
            >
              FAQ
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.12em] text-white/50">
          <span>© 2026 VIBECODES.SOLUTION. ALL RIGHTS RESERVED.</span>
          <span>BUILT FOR SAFE SHIPPING.</span>
        </div>
      </div>
    </footer>
  );
};
