import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import type { JourneyCard } from '../data/journeyCards';
import { BILI_FINALE_COMPANION } from '../data/journeyCards';

interface BiliCompanionProps {
  cards: JourneyCard[];
  currentIndex: number;
  isSwiping?: boolean;
}

interface BiliPlacement {
  desktopCoordClass: string;
  side: 'left' | 'right';
  bubblePlacement: 'above' | 'below';
}

const BILI_PLACEMENTS: BiliPlacement[] = [
  // Card 1: Bottom-Left (thought above Bili)
  {
    desktopCoordClass: 'md:left-[calc(0%-58px)] lg:left-[calc(0%-96px)] md:top-[82%]',
    side: 'left',
    bubblePlacement: 'above',
  },
  // Card 2: Top-Right (thought under Bili to clear header)
  {
    desktopCoordClass: 'md:left-[calc(100%+58px)] lg:left-[calc(100%+96px)] md:top-[28%]',
    side: 'right',
    bubblePlacement: 'below',
  },
  // Card 3: Top-Left flying Bili (thought under Bili to clear header)
  {
    desktopCoordClass: 'md:left-[calc(0%-58px)] lg:left-[calc(0%-96px)] md:top-[28%]',
    side: 'left',
    bubblePlacement: 'below',
  },
  // Card 4: Bottom-Right (thought above Bili)
  {
    desktopCoordClass: 'md:left-[calc(100%+58px)] lg:left-[calc(100%+96px)] md:top-[82%]',
    side: 'right',
    bubblePlacement: 'above',
  },
  // Card 5: Mid-Left (thought above Bili, comfortably below header)
  {
    desktopCoordClass: 'md:left-[calc(0%-64px)] lg:left-[calc(0%-104px)] md:top-[56%]',
    side: 'left',
    bubblePlacement: 'above',
  },
  // Finale: Mid-Right (thought above Bili, comfortably below header)
  {
    desktopCoordClass: 'md:left-[calc(100%+64px)] lg:left-[calc(100%+104px)] md:top-[56%]',
    side: 'right',
    bubblePlacement: 'above',
  },
];

export function BiliCompanion({
  cards,
  currentIndex,
  isSwiping = false,
}: BiliCompanionProps) {
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  const clampedIndex = Math.max(0, Math.min(currentIndex, cards.length));
  const isCompleted = clampedIndex >= cards.length;
  const activeCard = isCompleted ? null : cards[clampedIndex];

  const caption = isCompleted
    ? BILI_FINALE_COMPANION.caption
    : activeCard!.biliCaption;

  const placement = BILI_PLACEMENTS[clampedIndex] ?? BILI_PLACEMENTS[0];
  const isRight = placement.side === 'right';
  const isBubbleBelow = placement.bubblePlacement === 'below';

  const allPoses = [
    ...cards.map((c) => ({ url: c.biliImageUrl, alt: c.biliImageAlt })),
    { url: BILI_FINALE_COMPANION.imageUrl, alt: BILI_FINALE_COMPANION.imageAlt },
  ];

  return (
    <div
      aria-label="Bili Assistant"
      className={`mb-3 md:mb-0 md:absolute md:-translate-x-1/2 md:-translate-y-1/2 z-30 pointer-events-none select-none flex items-end gap-2 md:gap-0 md:transition-[left,top,transform] md:duration-[360ms] md:ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isRight ? 'flex-row justify-end' : 'flex-row-reverse justify-end'
      } ${
        isBubbleBelow
          ? isRight
            ? 'md:flex-col-reverse md:items-end'
            : 'md:flex-col-reverse md:items-start'
          : isRight
          ? 'md:flex-col md:items-end'
          : 'md:flex-col md:items-start'
      } ${placement.desktopCoordClass}`}
    >
      {/* Comic-style thought bubble + thought trail (placed above or under Bili) */}
      <div
        key={`bili-bubble-${clampedIndex}`}
        className={`animate-bili-swap mb-5 flex items-end gap-1.5 md:gap-1 ${
          isRight ? 'flex-row-reverse' : 'flex-row'
        } ${
          isBubbleBelow
            ? `md:mt-1 md:mb-0 ${isRight ? 'md:flex-col-reverse md:items-end' : 'md:flex-col-reverse md:items-start'}`
            : `md:mb-1 ${isRight ? 'md:flex-col md:items-end' : 'md:flex-col md:items-start'}`
        }`}
      >
        <div className="relative max-w-[215px] sm:max-w-[240px] md:max-w-[215px] bg-white border-2 border-amber-300 rounded-[28px] px-4 py-3 shadow-[0_10px_26px_rgba(12,26,56,0.4)]">
          <p className="font-display text-xs sm:text-[13px] font-semibold text-slate-900 leading-snug">
            {caption}
          </p>
        </div>

        <div
          aria-hidden="true"
          className={`flex items-center gap-1.5 md:gap-1 mb-1 md:mb-0 ${
            isRight ? 'flex-row-reverse md:mr-10' : 'flex-row md:ml-10'
          } ${
            isBubbleBelow
              ? isRight
                ? 'md:flex-col-reverse md:items-end'
                : 'md:flex-col-reverse md:items-start'
              : isRight
              ? 'md:flex-col md:items-end'
              : 'md:flex-col md:items-start'
          }`}
        >
          <span className="block w-4 h-4 rounded-full bg-white border-2 border-amber-300 shadow-sm" />
          <span
            className={`block w-2.5 h-2.5 rounded-full bg-white border-2 border-amber-300 shadow-sm ${
              isRight ? 'md:mr-2.5' : 'md:ml-2.5'
            }`}
          />
          <span
            className={`block w-1.5 h-1.5 rounded-full bg-white border-[1.5px] border-amber-300 ${
              isRight ? 'md:mr-4' : 'md:ml-4'
            }`}
          />
        </div>
      </div>

      {/* Continuous GIF-like floating mascot with pre-decoded morphing pose layers */}
      <div
        className={`animate-bili-gif relative w-28 h-32 md:w-44 md:h-48 lg:w-48 lg:h-52 shrink-0 transition-transform duration-300 ease-out ${
          isSwiping ? 'scale-110 -translate-y-2' : 'scale-100 translate-y-0'
        }`}
      >
        {allPoses.map((pose, idx) => {
          const isActive = idx === clampedIndex;
          const failed = Boolean(failedUrls[pose.url]);
          return (
            <div
              key={`${pose.url}-${idx}`}
              aria-hidden={!isActive}
              className={`absolute inset-0 flex items-end justify-center transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isActive
                  ? 'opacity-100 scale-100 rotate-0'
                  : 'opacity-0 scale-90 -rotate-6'
              }`}
            >
              {!failed ? (
                <img
                  src={pose.url}
                  alt={isActive ? pose.alt : ''}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  onError={() =>
                    setFailedUrls((prev) => ({ ...prev, [pose.url]: true }))
                  }
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_12px_20px_rgba(15,23,42,0.42)]"
                />
              ) : (
                isActive && (
                  <div className="w-24 h-24 rounded-full bg-slate-200/80 flex items-center justify-center">
                    <Sparkles className="w-8 h-8 text-red-500" aria-hidden="true" />
                  </div>
                )
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
