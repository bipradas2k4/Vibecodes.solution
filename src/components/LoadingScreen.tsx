import React from 'react';

interface LoadingScreenProps {
  isVisible: boolean;
  label?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  isVisible,
  label = 'INITIALIZING SECURITY VAULT',
}) => {
  return (
    <div
      aria-hidden={!isVisible}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#2132D9] px-6 transition-all duration-300 ease-out ${
        isVisible
          ? 'opacity-100 pointer-events-auto'
          : 'opacity-0 pointer-events-none -translate-y-2'
      }`}
    >
      {/* Crisp flat editorial card */}
      <div className="flex flex-col items-center text-center">
        <img
          src="/logo.webp"
          alt="Bepro.ai"
          width={280}
          height={83}
          className="h-10 sm:h-12 w-auto object-contain"
        />

        {/* Flat Lime Progress Bar (no glow, crisp 1px border) */}
        <div className="mt-6 h-3 w-56 sm:w-64 overflow-hidden rounded-full bg-[#111111] border border-[#111111] p-0.5">
          <div className="h-full rounded-full bg-[#D4FA33] animate-loader-bar" />
        </div>

        {/* Status Pill */}
        <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#D4FA33] border border-[#111111] px-4 py-1">
          <span className="h-2 w-2 rounded-full bg-[#111111] animate-pulse" />
          <span className="font-display text-[10px] font-black uppercase tracking-[0.12em] text-[#111111]">
            {label}
          </span>
        </div>
      </div>
    </div>
  );
};
