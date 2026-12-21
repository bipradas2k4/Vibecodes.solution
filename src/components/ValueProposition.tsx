import React from 'react';
import { Asterisk } from 'lucide-react';

const AI_TOOL_WORDMARKS = [
  'CURSOR',
  'ANTIGRAVITY',
  'WINDSURF',
  'CLAUDE CODE',
  'COPILOT',
  'BOLT',
];

export const ValueProposition: React.FC = () => {
  return (
    <section className="w-full bg-[#2132D9] py-16 sm:py-24 text-white">
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        {/* Top Strip */}
        <div className="flex flex-col items-center text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-white/75">
            BUILT FOR DEVELOPERS USING
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12">
            {AI_TOOL_WORDMARKS.map((tool) => (
              <span
                key={tool}
                className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.14em] text-white/90"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 sm:my-14 h-px w-full bg-white/15" />

        {/* Large Centered Statement */}
        <div className="mx-auto max-w-[1040px] text-center">
          <h2 className="font-display text-2xl sm:text-4xl lg:text-[52px] font-black uppercase leading-[1.06] tracking-[-0.03em] text-white">
            <span className="block">OUR BATTLE-TESTED PROMPTS</span>
            <span className="block mt-1">TURN FRAGILE AI CODE INTO</span>
            <span className="mt-1 inline-flex flex-wrap items-center justify-center gap-3">
              <span
                className="inline-flex h-9 w-9 sm:h-12 sm:w-12 items-center justify-center rounded-full bg-[#D4FA33] border border-[#111111] text-[#111111] align-middle"
                aria-hidden="true"
              >
                <Asterisk className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2.5} />
              </span>
              <span>SECURE, PRODUCTION</span>
            </span>
            <span className="block mt-1">READY SOFTWARE.</span>
          </h2>
        </div>
      </div>
    </section>
  );
};
