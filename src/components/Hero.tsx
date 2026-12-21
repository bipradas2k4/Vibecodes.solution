import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <section className="relative w-full overflow-hidden bg-[#2132D9] pt-8 sm:pt-12 lg:pt-14">
      <div className="relative mx-auto flex min-h-[600px] sm:min-h-[660px] lg:min-h-[730px] max-w-[1360px] flex-col justify-between px-5 lg:px-10">
        {/* Giant Overlapping Display Typography */}
        <div className="relative z-10 w-full select-none pt-2 sm:pt-4 animate-hero-enter">
          <h1 className="font-display text-[13vw] sm:text-[11.5vw] lg:text-[112px] xl:text-[128px] font-black uppercase leading-[0.92] tracking-[-0.04em] text-white text-center">
            <span className="block">SHIP SAFE</span>
            <span className="block">VIBE CODES</span>
          </h1>
        </div>

        {/* Lower Stage: Supporting Block + Cutout Portrait anchored flush to bottom */}
        <div className="relative mt-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-8 pt-6 lg:pt-0">
          {/* Bottom-Left Supporting Block */}
          <div className="relative z-30 max-w-[390px] pb-2 lg:pb-16 animate-hero-enter-delay-1">
            <p className="text-sm sm:text-[15px] leading-relaxed text-white/90 font-normal">
              Battle-tested system prompts that stop AI coders from leaking API
              keys, shipping broken auth, and writing vulnerable code.
            </p>
            <div className="mt-6">
              <a
                href="#vault"
                aria-label="Explore security and refactoring prompts"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#D4FA33] border border-[#111111] px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-white"
              >
                <span>EXPLORE PROMPTS</span>
                <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Overlapping Cutout Portrait anchored flush to bottom edge */}
          <div className="relative z-20 mx-auto pt-8 sm:pt-0 lg:mx-0 lg:absolute lg:bottom-0 lg:left-[56%] lg:-translate-x-1/2 flex items-end justify-center animate-hero-enter-delay-2">
            {/* Floating Pill Badge (Top Right of Subject, clear of face on mobile) */}
            <div className="animate-hero-badge absolute -right-8 top-0 sm:-right-6 sm:top-10 lg:-right-10 z-30 -rotate-3 rounded-full bg-[#D4FA33] border border-[#111111] px-3.5 py-1.5 sm:px-5 sm:py-2.5">
              <span className="font-display text-[10px] sm:text-xs font-black uppercase tracking-[0.08em] text-[#111111] whitespace-nowrap">
                SECURITY FIRST
              </span>
            </div>

            <img
              src="/hero-portrait.png"
              alt="Founder of Vibecodes.solution"
              width={536}
              height={1200}
              loading="eager"
              fetchPriority="high"
              className="block h-[440px] sm:h-[520px] lg:h-[610px] xl:h-[640px] w-auto object-contain object-bottom select-none pointer-events-none"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
