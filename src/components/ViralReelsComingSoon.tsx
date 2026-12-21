import React from 'react';
import { Clock, Film, Sparkles, Video } from 'lucide-react';

interface UpcomingReelPack {
  id: string;
  tag: string;
  title: string;
  description: string;
  icon: 'film' | 'video' | 'sparkles';
}

const UPCOMING_REEL_PACKS: UpcomingReelPack[] = [
  {
    id: 'viral-hook-engine',
    tag: 'SCRIPTING & RETENTION',
    title: '3-Second Scroll-Stopper Hook Architect',
    description:
      'Generates high-retention 9:16 opening hooks, pattern-interrupt beats, and curiosity-gap pacing tuned for Instagram Reels and YouTube Shorts.',
    icon: 'video',
  },
  {
    id: 'ai-cinema-storyboard',
    tag: 'KLING / RUNWAY / SORA',
    title: 'Cinematic AI Reel Storyboard & Camera Prompt',
    description:
      'Outputs frame-by-frame shot lists with consistent character tokens, lighting continuity, lens motion cues, and seamless loop transitions.',
    icon: 'film',
  },
  {
    id: 'audio-caption-sync',
    tag: 'EDITING & VIRALITY',
    title: 'Kinetic Caption & SFX Pacing Blueprint',
    description:
      'Structures 1.5-second visual cut rhythms, kinetic typography timing, and sound-design markers to maximize watch-through and shares.',
    icon: 'sparkles',
  },
];

interface ViralReelsComingSoonProps {
  onOpenFullVault: () => void;
}

export const ViralReelsComingSoon: React.FC<ViralReelsComingSoonProps> = ({
  onOpenFullVault,
}) => {
  return (
    <section
      id="coming-soon-reels"
      className="w-full bg-white border-t border-[#E2E5EB] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-5 lg:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-10 border-b border-[#E2E5EB]">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D4FA33] border border-[#111111] px-4 py-1 text-[10px] font-extrabold uppercase tracking-[0.14em] text-[#111111]">
              <Clock className="h-3 w-3" strokeWidth={2} />
              COMING SOON
            </span>
            <h2 className="mt-4 font-display text-3xl sm:text-4xl font-black uppercase leading-[1.04] tracking-[-0.03em] text-[#111111]">
              VIRAL AI <span className="text-[#2132D9]">REELS</span> PROMPTS
            </h2>
          </div>

          <div className="max-w-[420px]">
            <p className="text-sm leading-relaxed text-[#5A6072]">
              Next drop in the vault: battle-tested prompt systems for creating
              high-retention AI Reels and Shorts. Included automatically at{' '}
              <strong className="text-[#111111]">₹0 extra</strong> for{' '}
              <strong className="text-[#111111]">₹999 Lifetime Vault</strong>{' '}
              members.
            </p>
            <button
              type="button"
              onClick={onOpenFullVault}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#111111] bg-[#F8F9FA] px-5 py-2 text-[11px] font-extrabold uppercase tracking-[0.1em] text-[#111111] transition-colors hover:bg-[#D4FA33] cursor-pointer"
            >
              LOCK IN LIFETIME ACCESS — ₹999
            </button>
          </div>
        </div>

        {/* 3-Column Coming Soon Grid */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          {UPCOMING_REEL_PACKS.map((pack) => (
            <div
              key={pack.id}
              className="flex flex-col justify-between rounded-2xl bg-[#F8F9FA] border border-dashed border-[#111111]/35 p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#2132D9]">
                    {pack.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#111111] px-3 py-1 text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#D4FA33]">
                    COMING SOON
                  </span>
                </div>

                <div className="mt-5 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#E2E5EB] text-[#111111]">
                  {pack.icon === 'video' && (
                    <Video className="h-5 w-5" strokeWidth={2} />
                  )}
                  {pack.icon === 'film' && (
                    <Film className="h-5 w-5" strokeWidth={2} />
                  )}
                  {pack.icon === 'sparkles' && (
                    <Sparkles className="h-5 w-5" strokeWidth={2} />
                  )}
                </div>

                <h3 className="mt-4 font-display text-lg font-extrabold uppercase leading-snug tracking-[-0.02em] text-[#111111]">
                  {pack.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-[#5A6072]">
                  {pack.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#E2E5EB] flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.1em] text-[#5A6072]">
                <span>INCLUDED IN LIFETIME VAULT</span>
                <span className="text-[#111111]">₹999 PLAN</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
