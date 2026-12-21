import React from 'react';

const TICKER_ITEMS = [
  'API KEY LEAK SHIELD',
  'ZERO-TRUST AUTH',
  'SQL INJECTION GUARD',
  'RATE LIMITING',
  'ENV SANITIZER',
  'CLEAN REFACTORS',
];

const TickerTrack: React.FC<{ reverse?: boolean }> = ({ reverse = false }) => {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className={reverse ? 'animate-marquee-reverse' : 'animate-marquee'}>
      {repeated.map((item, idx) => (
        <div
          key={`${item}-${idx}`}
          className="flex items-center whitespace-nowrap"
        >
          <span className="font-display text-xs sm:text-sm font-extrabold uppercase tracking-[0.1em] px-4 sm:px-6">
            {item}
          </span>
          <span className="text-xs font-bold opacity-60" aria-hidden="true">
            |
          </span>
        </div>
      ))}
    </div>
  );
};

export const MarqueeTicker: React.FC = () => {
  return (
    <div className="relative z-30 w-full overflow-hidden -mt-4 sm:-mt-6 pt-3 sm:pt-4 pb-6 sm:pb-8">
      {/* Split flat background so top half matches Hero blue with zero white gap */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[#2132D9]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[#F8F9FA]"
        aria-hidden="true"
      />

      {/* Secondary slightly tilted band underneath for editorial depth */}
      <div className="relative -rotate-[1.8deg] scale-[1.03] bg-[#111111] text-[#D4FA33] border-y border-[#111111] py-2.5 sm:py-3">
        <TickerTrack reverse />
      </div>

      {/* Primary foreground lime band */}
      <div className="relative -mt-6 sm:-mt-7 rotate-[1.2deg] scale-[1.03] bg-[#D4FA33] text-[#111111] border-y border-[#111111] py-3 sm:py-3.5">
        <TickerTrack />
      </div>
    </div>
  );
};
