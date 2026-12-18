import React, {
  useState,
  useRef,
  useEffect,
  useCallback,
  useImperativeHandle,
} from 'react';
import { ArrowLeft, ArrowRight, Sparkles, Layers, Globe, ExternalLink } from 'lucide-react';
import type { JourneyCard } from '../data/journeyCards';
import { CelebrationCanvas } from './CelebrationCanvas';
import { BiliCompanion } from './BiliCompanion';
import { BiLineQrCode } from './BiLineQrCode';

export interface SwipeCardDeckHandle {
  swipeForward: () => void;
}

interface SwipeCardDeckProps {
  cards: JourneyCard[];
  currentIndex: number;
  onIndexChange: (nextIndex: number) => void;
  ref?: React.Ref<SwipeCardDeckHandle>;
}

export function SwipeCardDeck({
  cards,
  currentIndex,
  onIndexChange,
  ref,
}: SwipeCardDeckProps) {
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [swipeDirection, setSwipeDirection] = useState<'left' | 'right' | null>(null);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const [burstKey, setBurstKey] = useState(0);

  const pointerStartX = useRef<number | null>(null);
  const pointerStartY = useRef<number | null>(null);
  const swipeTimerRef = useRef<number | null>(null);
  const isAnimating = swipeDirection !== null;

  const isCompleted = currentIndex >= cards.length;
  const totalCards = cards.length;

  useEffect(() => {
    return () => {
      if (swipeTimerRef.current !== null) {
        window.clearTimeout(swipeTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (isCompleted) {
      setBurstKey((prev) => prev + 1);
    }
  }, [isCompleted]);

  const triggerSwipeForward = useCallback(
    (direction: 'left' | 'right' = 'left') => {
      if (isAnimating || currentIndex >= totalCards) return;

      setSwipeDirection(direction);
      setDragOffset(0);
      setIsDragging(false);

      swipeTimerRef.current = window.setTimeout(() => {
        setSwipeDirection(null);
        onIndexChange(currentIndex + 1);
      }, 280);
    },
    [currentIndex, isAnimating, onIndexChange, totalCards]
  );

  useImperativeHandle(
    ref,
    () => ({
      swipeForward: () => triggerSwipeForward('left'),
    }),
    [triggerSwipeForward]
  );

  const handlePrevious = useCallback(() => {
    if (isAnimating || currentIndex <= 0) return;
    onIndexChange(currentIndex - 1);
  }, [currentIndex, isAnimating, onIndexChange]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
      return;
    }
    if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
      if (!isCompleted) {
        e.preventDefault();
        triggerSwipeForward('left');
      }
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrevious();
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isAnimating || isCompleted) return;
    if ((e.target as HTMLElement).closest('button, a, input')) return;

    pointerStartX.current = e.clientX;
    pointerStartY.current = e.clientY;
    setIsDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || pointerStartX.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    setDragOffset(deltaX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || pointerStartX.current === null) return;
    const deltaX = e.clientX - pointerStartX.current;
    const deltaY =
      pointerStartY.current !== null ? Math.abs(e.clientY - pointerStartY.current) : 0;

    pointerStartX.current = null;
    pointerStartY.current = null;
    setIsDragging(false);

    if (Math.abs(deltaX) > 72) {
      triggerSwipeForward(deltaX > 0 ? 'right' : 'left');
      return;
    }

    if (Math.abs(deltaX) < 10 && deltaY < 10) {
      triggerSwipeForward('left');
      return;
    }

    setDragOffset(0);
  };

  const handlePointerCancel = () => {
    pointerStartX.current = null;
    pointerStartY.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const visibleCards = cards.slice(currentIndex, currentIndex + 3);
  const finaleBackdropUrl = '/src/assets/images/card_theme_hospitality_finance_1797498053771.jpg';
  const finaleImageFailed = Boolean(failedUrls[finaleBackdropUrl]);
  const isDragPastHalfway = isDragging && Math.abs(dragOffset) > 60;
  const biliIndex =
    isAnimating || isDragPastHalfway
      ? Math.min(currentIndex + 1, cards.length)
      : currentIndex;
  const isBiliInMotion = isAnimating || (isDragging && Math.abs(dragOffset) > 25);

  return (
    <>
      <CelebrationCanvas active={isCompleted} burstKey={burstKey} />

      <div
        id="deck"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        aria-label="New Year 2027 Interactive Card Deck"
        className="flex flex-col gap-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-2xl"
      >
        {/* Stacked Card Stage with Bili gliding in parallel on swipe */}
        <div className="relative w-full select-none">
          <BiliCompanion
            cards={cards}
            currentIndex={biliIndex}
            isSwiping={isBiliInMotion}
          />

          <div className="relative h-[450px] sm:h-[470px] w-full">
            {!isCompleted ? (
              visibleCards
                .slice()
                .reverse()
                .map((card, reverseIdx) => {
                  const stackDepth = visibleCards.length - 1 - reverseIdx;
                  const isTop = stackDepth === 0;

                  let transformStyle = `translateY(${stackDepth * 12}px) scale(${
                    1 - stackDepth * 0.035
                  })`;
                  let opacityValue = stackDepth === 0 ? 1 : stackDepth === 1 ? 0.9 : 0.7;

                  if (isTop) {
                    if (swipeDirection === 'left') {
                      transformStyle = 'translateX(-125%) rotate(-8deg)';
                      opacityValue = 0;
                    } else if (swipeDirection === 'right') {
                      transformStyle = 'translateX(125%) rotate(8deg)';
                      opacityValue = 0;
                    } else if (dragOffset !== 0) {
                      const rotation = Math.max(-10, Math.min(10, dragOffset * 0.04));
                      transformStyle = `translateX(${dragOffset}px) rotate(${rotation}deg)`;
                      opacityValue = Math.max(0.55, 1 - Math.abs(dragOffset) / 420);
                    } else {
                      transformStyle = 'translateX(0px) translateY(0px) scale(1)';
                    }
                  }

                  const gridClass =
                    card.images.length >= 4
                      ? 'grid grid-cols-2 grid-rows-2 gap-1 bg-[#0e1a30]'
                      : card.images.length === 2
                      ? 'grid grid-cols-2 gap-1 bg-[#0e1a30]'
                      : 'block';

                  return (
                    <article
                      key={card.id}
                      onPointerDown={isTop ? handlePointerDown : undefined}
                      onPointerMove={isTop ? handlePointerMove : undefined}
                      onPointerUp={isTop ? handlePointerUp : undefined}
                      onPointerCancel={isTop ? handlePointerCancel : undefined}
                      style={{
                        transform: transformStyle,
                        opacity: opacityValue,
                        zIndex: 20 - stackDepth,
                        transition:
                          isDragging && isTop
                            ? 'none'
                            : 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1), opacity 260ms cubic-bezier(0.22, 1, 0.36, 1)',
                      }}
                      className={`absolute inset-0 rounded-2xl overflow-hidden flex flex-col border ${
                        isTop
                          ? 'bg-gradient-to-b from-[#2b4f8f]/95 to-[#1f3d73]/95 backdrop-blur-md border-amber-200/60 ring-1 ring-inset ring-white/25 shadow-[0_22px_50px_-10px_rgba(16,38,78,0.55)] cursor-grab active:cursor-grabbing hover:border-amber-200/85'
                          : 'bg-[#355fa3]/90 border-amber-200/40 pointer-events-none'
                      }`}
                    >
                      {/* Thematic Card Visuals (1, 2, or 4 images) */}
                      <div
                        className={`relative h-[185px] sm:h-[200px] w-full bg-[#224178] shrink-0 overflow-hidden border-b border-amber-200/30 ${gridClass}`}
                      >
                        {card.images.map((imgItem, imgIdx) => {
                          const failed = Boolean(failedUrls[imgItem.url]);
                          return !failed ? (
                            <div
                              key={`${card.id}-img-${imgIdx}`}
                              className="w-full h-full overflow-hidden bg-[#0e1a30]"
                            >
                              <img
                                src={imgItem.url}
                                alt={imgItem.alt}
                                referrerPolicy="no-referrer"
                                draggable={false}
                                onError={() =>
                                  setFailedUrls((prev) => ({ ...prev, [imgItem.url]: true }))
                                }
                                className="w-full h-full object-cover object-center"
                              />
                            </div>
                          ) : (
                            <div
                              key={`${card.id}-fallback-${imgIdx}`}
                              className="w-full h-full bg-gradient-to-br from-[#162746] to-[#0e1a30] flex flex-col items-center justify-center p-4 text-center"
                            >
                              <Layers className="w-6 h-6 text-amber-300 mb-1" aria-hidden="true" />
                              <p className="font-display text-xs font-semibold text-slate-200">
                                {card.stage}
                              </p>
                            </div>
                          );
                        })}

                        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#274884] via-[#274884]/40 to-transparent pointer-events-none" />

                        {/* Subtle New Year 4-point star motif in top-right */}
                        <svg
                          viewBox="0 0 36 36"
                          fill="none"
                          aria-hidden="true"
                          className="absolute top-3 right-3 w-7 h-7 pointer-events-none drop-shadow-sm"
                        >
                          <path
                            d="M18 3 L20.4 13.6 L31 16 L20.4 18.4 L18 29 L15.6 18.4 L5 16 L15.6 13.6 Z"
                            fill="#FDE68A"
                            fillOpacity="0.9"
                          />
                          <circle cx="29" cy="7" r="1.6" fill="#FDE68A" fillOpacity="0.75" />
                        </svg>

                        <div className="absolute bottom-3 left-5 text-xs font-medium text-amber-200 tracking-wide drop-shadow-sm pointer-events-none">
                          <span className="tabular-nums font-semibold">{card.stepNumber}</span>
                          <span className="mx-1.5" aria-hidden="true">·</span>
                          <span>{card.stage}</span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="relative p-6 sm:p-7 md:px-12 flex flex-col justify-center flex-1">
                        {/* Subtle golden festive corner star watermark in bottom-right */}
                        <svg
                          viewBox="0 0 64 64"
                          fill="none"
                          aria-hidden="true"
                          className="absolute bottom-4 right-4 w-14 h-14 text-amber-300/10 pointer-events-none"
                        >
                          <path
                            d="M32 6 L36 26 L56 30 L36 34 L32 54 L28 34 L8 30 L28 26 Z"
                            fill="currentColor"
                          />
                        </svg>

                        <div className="relative z-10">
                          <h2 className="font-display text-lg sm:text-xl font-bold tracking-tight text-white leading-snug">
                            {card.title}
                          </h2>
                          <p className="mt-3 text-sm leading-relaxed text-slate-200">
                            {card.description}
                          </p>
                        </div>
                      </div>
                    </article>
                  );
                })
            ) : (
              /* Animated New Year 2027 Finale Card */
              <div className="animate-celebration-enter absolute inset-0 bg-gradient-to-b from-[#2e5599] to-[#204078] text-white border border-amber-300/70 ring-1 ring-inset ring-white/25 rounded-2xl shadow-[0_24px_50px_-10px_rgba(16,38,78,0.6)] overflow-hidden flex flex-col justify-between">
                <div className="relative h-[145px] sm:h-[160px] w-full shrink-0 overflow-hidden border-b border-amber-200/35 bg-[#224178]">
                  {!finaleImageFailed ? (
                    <img
                      src={finaleBackdropUrl}
                      alt="Festive illuminated building welcoming New Year 2027"
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedUrls((prev) => ({ ...prev, [finaleBackdropUrl]: true }))
                      }
                      className="animate-gentle-float w-full h-full object-cover object-center scale-105"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#2e5599] to-[#204078] flex flex-col items-center justify-center p-6 text-center">
                      <Sparkles className="w-8 h-8 text-amber-300 mb-2" aria-hidden="true" />
                      <p className="font-display text-lg font-bold text-white">2027</p>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2a4f8f] via-[#2a4f8f]/30 to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-6 text-xs font-semibold text-amber-300 tracking-wide">
                    <span>2026</span>
                    <span className="mx-1.5" aria-hidden="true">→</span>
                    <span>2027</span>
                  </div>
                </div>

                <div className="p-5 sm:p-6 md:px-10 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <h2 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-amber-200 [text-wrap:balance]">
                      Happy New Year 2027!
                    </h2>
                    <p className="mt-1.5 text-[13px] sm:text-sm leading-relaxed text-slate-200">
                      Thank you to every partner, distributor, and vendor for being with us throughout 2026. Here is to continued growth, new projects, and an extraordinary year ahead together.
                    </p>
                  </div>

                  {/* Website Link, Follow Us & QR Code */}
                  <div className="pt-3.5 border-t border-amber-200/20 flex items-center justify-between gap-4">
                    <div className="flex flex-col gap-2.5 min-w-0">
                      <a
                        href="https://www.bi-line.am"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-xs sm:text-sm text-slate-100 hover:text-amber-200 transition-colors duration-150 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                      >
                        <Globe className="w-4 h-4 text-amber-300 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          Visit us at{' '}
                          <span className="font-semibold text-amber-200 underline underline-offset-4 decoration-amber-300/60 group-hover:decoration-amber-200">
                            www.bi-line.am
                          </span>
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-amber-300/80 shrink-0" aria-hidden="true" />
                      </a>

                      <div className="flex items-center gap-2.5">
                        <span className="text-xs font-medium text-slate-300 whitespace-nowrap">
                          Follow us
                        </span>
                        <a
                          href="https://www.facebook.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Follow BI LINE on Facebook"
                          className="w-8 h-8 rounded-md border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                        >
                          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
                            <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
                          </svg>
                        </a>
                        <a
                          href="https://www.linkedin.com"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="Follow BI LINE on LinkedIn"
                          className="w-8 h-8 rounded-md border border-white/20 bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                        >
                          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="w-4 h-4">
                            <path d="M6.9 8.5a1.9 1.9 0 1 1 0-3.8 1.9 1.9 0 0 1 0 3.8ZM5.3 19.5h3.2V9.8H5.3v9.7Zm5.2-9.7h3.1v1.3h.1c.4-.8 1.5-1.6 3.1-1.6 3.3 0 3.9 2.2 3.9 5v5h-3.2v-4.4c0-1.1 0-2.4-1.5-2.4s-1.7 1.2-1.7 2.3v4.5h-3.2V9.8Z" />
                          </svg>
                        </a>
                      </div>
                    </div>

                    <a
                      href="https://www.bi-line.am"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Scan QR code to visit www.bi-line.am"
                      className="flex flex-col items-center gap-1 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 rounded-lg"
                    >
                      <div className="p-1.5 bg-white rounded-lg shadow-md group-hover:ring-2 group-hover:ring-amber-300 transition-shadow duration-150">
                        <BiLineQrCode url="https://www.bi-line.am" />
                      </div>
                      <span className="text-[10px] font-medium text-amber-200/90 whitespace-nowrap">
                        Scan QR
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Progress Track & Status Row positioned cleanly beneath the card */}
        <div className="pt-3 flex flex-col gap-2">
          <div className="flex items-center justify-between text-xs text-slate-200 px-1">
            <div className="flex items-center gap-2 font-medium">
              <span className="tabular-nums font-semibold text-amber-300">
                {isCompleted ? '05 / 05' : `${String(currentIndex + 1).padStart(2, '0')} / 05`}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {isCompleted ? 'Happy New Year 2027' : cards[currentIndex]?.stage}
              </span>
            </div>
            <span className="text-slate-300 hidden sm:inline">
              {isCompleted ? 'Thank you for partnering with us' : 'Click or drag card to swipe'}
            </span>
          </div>

          <div
            className="grid grid-cols-5 gap-1.5"
            role="progressbar"
            aria-valuenow={Math.min(currentIndex + 1, totalCards)}
            aria-valuemin={1}
            aria-valuemax={totalCards}
            aria-label="New Year card progress"
          >
            {cards.map((card, idx) => {
              const isViewed = idx < currentIndex;
              const isCurrent = idx === currentIndex;
              return (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => !isAnimating && onIndexChange(idx)}
                  aria-label={`Go to card ${idx + 1}: ${card.stage}`}
                  className="group py-1.5 cursor-pointer focus-visible:outline-none"
                >
                  <span
                    className={`block h-1 w-full rounded-full transition-colors duration-200 ${
                      isCurrent
                        ? 'bg-amber-300'
                        : isViewed || isCompleted
                        ? 'bg-white'
                        : 'bg-white/25 group-hover:bg-white/45'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Deck Controls Row — Previous & Swipe Next only */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handlePrevious}
            disabled={currentIndex === 0 || isAnimating}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-white/20 border border-amber-100/50 rounded-lg hover:bg-white/30 disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            onClick={() => triggerSwipeForward('left')}
            disabled={isCompleted || isAnimating}
            className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-semibold text-white bg-[#BE0347] rounded-lg shadow-[0_4px_14px_rgba(190,3,71,0.38)] hover:bg-[#a6023d] disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            <span>{currentIndex === totalCards - 1 ? 'Celebrate' : 'Swipe Next'}</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </>
  );
}
