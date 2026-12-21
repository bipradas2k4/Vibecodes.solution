import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from './LegalAndInfoPages';

interface NavbarProps {
  onOpenFullVault: () => void;
  onFilterFree: () => void;
  onNavigateHome: (hash?: string) => void;
  currentRoute?: PageRoute;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenFullVault,
  onFilterFree,
  onNavigateHome,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'FREE PROMPTS', href: '#vault', onClick: onFilterFree },
    { label: 'SECURITY VAULT', href: '#vault' },
    { label: 'HOW IT WORKS', href: '#what-gets-fixed' },
    { label: 'PRICING', href: '#pricing' },
    { label: 'FAQ', href: '#faq' },
  ];

  return (
    <header className="relative z-40 w-full bg-[#2132D9] border-b border-white/15">
      <div className="mx-auto flex max-w-[1360px] items-center justify-between px-5 py-4 lg:px-10 lg:py-5">
        {/* Left: Minimal geometric logo mark + wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onNavigateHome();
          }}
          className="flex items-center gap-2.5 text-white focus:outline-none"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 28 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect
              x="1.5"
              y="1.5"
              width="25"
              height="25"
              rx="6"
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <path
              d="M8.5 10L14 19.5L19.5 10"
              stroke="#D4FA33"
              strokeWidth="2.5"
              strokeLinecap="square"
              strokeLinejoin="miter"
            />
          </svg>
          <span className="font-display text-[11px] sm:text-sm font-extrabold uppercase tracking-[0.05em] sm:tracking-[0.06em] text-white">
            VIBECODES.SOLUTION
          </span>
        </a>

        {/* Center Links */}
        <nav
          aria-label="Main Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                if (link.onClick) link.onClick();
                onNavigateHome(link.href);
              }}
              className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/90 transition-colors hover:text-[#D4FA33]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenFullVault}
            aria-label="Get full access to all Vibecodes security prompts"
            className="hidden sm:inline-flex items-center justify-center rounded-full border border-white px-5 py-2 text-[11px] font-bold uppercase tracking-[0.12em] text-white transition-colors hover:bg-[#D4FA33] hover:border-[#D4FA33] hover:text-[#111111] cursor-pointer"
          >
            GET FULL ACCESS
          </button>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex lg:hidden items-center justify-center rounded-full border border-white/40 p-2 text-white hover:border-white cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" strokeWidth={2} />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={2} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/15 bg-[#2132D9] px-5 py-5">
          <nav className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  if (link.onClick) link.onClick();
                  setMobileMenuOpen(false);
                  onNavigateHome(link.href);
                }}
                className="text-xs font-semibold uppercase tracking-[0.14em] text-white hover:text-[#D4FA33]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenFullVault();
              }}
              className="mt-2 inline-flex w-full items-center justify-center rounded-full border border-white px-5 py-2.5 text-xs font-bold uppercase tracking-[0.12em] text-white hover:bg-[#D4FA33] hover:border-[#D4FA33] hover:text-[#111111] cursor-pointer"
            >
              GET FULL ACCESS
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};
