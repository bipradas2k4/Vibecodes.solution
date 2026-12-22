import React from 'react';
import type { PageRoute } from './LegalAndInfoPages';

interface FooterProps {
  onNavigate: (path: PageRoute) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleRouteClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    path: PageRoute
  ) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="w-full bg-[#111111] text-white border-t border-[#111111]">
      <div className="mx-auto max-w-[1360px] px-5 py-12 lg:px-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 pb-8 border-b border-white/15">
          <div>
            <a
              href="/"
              onClick={(e) => handleRouteClick(e, '/')}
              aria-label="Bepro.ai Home"
              className="inline-block focus:outline-none"
            >
              <img
                src="/logo.webp"
                alt="Bepro.ai"
                width={280}
                height={83}
                loading="lazy"
                className="h-9 w-auto object-contain"
              />
            </a>
            <p className="mt-2 text-xs text-white/60 max-w-sm">
              Curated engineering system prompts for shipping secure,
              production-ready AI-assisted software.
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-3"
          >
            <a
              href="/#vault"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
                window.setTimeout(() => {
                  document
                    .getElementById('vault')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }, 50);
              }}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#D4FA33]"
            >
              PROMPT VAULT
            </a>
            <a
              href="/#pricing"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('/');
                window.setTimeout(() => {
                  document
                    .getElementById('pricing')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }, 50);
              }}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#D4FA33]"
            >
              PRICING
            </a>
            <a
              href="/antigravity-remote-guide"
              onClick={(e) => handleRouteClick(e, '/antigravity-remote-guide')}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#D4FA33] hover:text-white"
            >
              ANTIGRAVITY GUIDE
            </a>
            <a
              href="/about"
              onClick={(e) => handleRouteClick(e, '/about')}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#D4FA33]"
            >
              ABOUT US
            </a>
            <a
              href="/contact"
              onClick={(e) => handleRouteClick(e, '/contact')}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#D4FA33]"
            >
              CONTACT US
            </a>
            <a
              href="/privacy-policy"
              onClick={(e) => handleRouteClick(e, '/privacy-policy')}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#D4FA33]"
            >
              PRIVACY POLICY
            </a>
            <a
              href="/terms"
              onClick={(e) => handleRouteClick(e, '/terms')}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#D4FA33]"
            >
              TERMS & CONDITIONS
            </a>
            <a
              href="/refund-policy"
              onClick={(e) => handleRouteClick(e, '/refund-policy')}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#D4FA33]"
            >
              REFUND POLICY
            </a>
            <a
              href="/shipping-delivery"
              onClick={(e) => handleRouteClick(e, '/shipping-delivery')}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80 hover:text-[#D4FA33]"
            >
              DIGITAL DELIVERY
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] uppercase tracking-[0.12em] text-white/50">
          <span>© 2026 BEPRO.AI. ALL RIGHTS RESERVED.</span>
          <span>BEPRO318@GMAIL.COM · +91 7001008912 · WEST BENGAL, INDIA</span>
        </div>
      </div>
    </footer>
  );
};
