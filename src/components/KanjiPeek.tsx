import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import { Volume2, X } from 'lucide-react';
import type { JpPhrase, Lang } from '../types/game';
import { lookupKanjiInfo } from '../utils/kanjiLookup';
import { speakJapanese } from '../utils/speech';

interface ActiveKanjiPeek {
  tokenId: string;
  kanji: string;
  reading: string;
  anchorEl: HTMLElement;
  pinned: boolean;
}

interface KanjiPeekContextValue {
  lang: Lang;
  activeTokenId: string | null;
  openFromHover: (
    tokenId: string,
    kanji: string,
    reading: string,
    anchorEl: HTMLElement
  ) => void;
  leaveFromHover: (tokenId: string) => void;
  toggleFromClick: (
    tokenId: string,
    kanji: string,
    reading: string,
    anchorEl: HTMLElement
  ) => void;
  closePeek: () => void;
}

const KanjiPeekContext = createContext<KanjiPeekContextValue | null>(null);

const HOVER_OPEN_DELAY_MS = 130;
const HOVER_CLOSE_DELAY_MS = 175;
const VIEWPORT_PADDING = 10;
const POPOVER_GAP = 8;

function supportsFineHover(): boolean {
  if (
    typeof window === 'undefined' ||
    typeof window.matchMedia !== 'function'
  ) {
    return false;
  }
  return window.matchMedia('(hover: hover) and (pointer: fine)').matches;
}

export interface KanjiPeekProviderProps {
  lang: Lang;
  slowAudio: boolean;
  children: React.ReactNode;
}

export const KanjiPeekProvider: React.FC<KanjiPeekProviderProps> = ({
  lang,
  slowAudio,
  children,
}) => {
  const [activePeek, setActivePeek] = useState<ActiveKanjiPeek | null>(null);

  const activePeekRef = useRef<ActiveKanjiPeek | null>(null);
  useEffect(() => {
    activePeekRef.current = activePeek;
  }, [activePeek]);

  const cardRef = useRef<HTMLDivElement | null>(null);
  const openTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current !== null) {
      window.clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const closePeek = useCallback(() => {
    clearTimers();
    setActivePeek(null);
  }, [clearTimers]);

  const scheduleClose = useCallback(() => {
    if (closeTimerRef.current !== null) {
      window.clearTimeout(closeTimerRef.current);
    }
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      setActivePeek((prev) => (prev && !prev.pinned ? null : prev));
    }, HOVER_CLOSE_DELAY_MS);
  }, []);

  const openFromHover = useCallback(
    (
      tokenId: string,
      kanji: string,
      reading: string,
      anchorEl: HTMLElement
    ) => {
      if (!supportsFineHover()) return;
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }

      const current = activePeekRef.current;
      // Do not hijack a click-pinned card on casual hover over other words
      if (current?.pinned && current.tokenId !== tokenId) {
        return;
      }
      if (current?.tokenId === tokenId) {
        return;
      }

      const showNow = () => {
        if (!anchorEl.isConnected) return;
        setActivePeek({
          tokenId,
          kanji,
          reading,
          anchorEl,
          pinned: false,
        });
      };

      // Switch immediately if already browsing kanji popovers; small intent delay on first hover
      if (current && !current.pinned) {
        showNow();
      } else {
        openTimerRef.current = window.setTimeout(() => {
          openTimerRef.current = null;
          showNow();
        }, HOVER_OPEN_DELAY_MS);
      }
    },
    []
  );

  const leaveFromHover = useCallback(
    (tokenId: string) => {
      if (openTimerRef.current !== null) {
        window.clearTimeout(openTimerRef.current);
        openTimerRef.current = null;
      }
      const current = activePeekRef.current;
      if (current && current.tokenId === tokenId && !current.pinned) {
        scheduleClose();
      }
    },
    [scheduleClose]
  );

  const toggleFromClick = useCallback(
    (
      tokenId: string,
      kanji: string,
      reading: string,
      anchorEl: HTMLElement
    ) => {
      clearTimers();
      setActivePeek((prev) => {
        if (prev && prev.tokenId === tokenId && prev.pinned) {
          return null;
        }
        return {
          tokenId,
          kanji,
          reading,
          anchorEl,
          pinned: true,
        };
      });
    },
    [clearTimers]
  );

  // Clean up timers on unmount
  useEffect(() => clearTimers, [clearTimers]);

  // Dismiss on outside click, Escape, scroll, or viewport resize
  useEffect(() => {
    if (!activePeek) return;

    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (!target) return;
      if (cardRef.current?.contains(target)) return;
      if (activePeek.anchorEl.contains(target)) return;
      closePeek();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closePeek();
      }
    };

    const handleViewportMove = () => {
      closePeek();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleViewportMove);
    window.addEventListener('scroll', handleViewportMove, true);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleViewportMove);
      window.removeEventListener('scroll', handleViewportMove, true);
    };
  }, [activePeek, closePeek]);

  // Synchronize viewport-clamped fixed position directly on the DOM node before paint
  useLayoutEffect(() => {
    const cardEl = cardRef.current;
    if (!activePeek || !cardEl || typeof window === 'undefined') return;
    if (!activePeek.anchorEl.isConnected) {
      cardEl.style.visibility = 'hidden';
      return;
    }

    cardEl.style.visibility = '';
    const anchorRect = activePeek.anchorEl.getBoundingClientRect();
    const cardRect = cardEl.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    const maxAllowedWidth = Math.max(180, vw - VIEWPORT_PADDING * 2);
    const cardWidth = Math.min(cardRect.width || 246, maxAllowedWidth);
    const cardHeight = cardRect.height || 114;

    const idealLeft = anchorRect.left + anchorRect.width / 2 - cardWidth / 2;
    const left = Math.min(
      Math.max(VIEWPORT_PADDING, idealLeft),
      Math.max(VIEWPORT_PADDING, vw - cardWidth - VIEWPORT_PADDING)
    );

    const aboveTop = anchorRect.top - cardHeight - POPOVER_GAP;
    const belowTop = anchorRect.bottom + POPOVER_GAP;

    let placement: 'top' | 'bottom' = 'top';
    let top = aboveTop;
    if (aboveTop < VIEWPORT_PADDING) {
      placement = 'bottom';
      top = Math.min(
        Math.max(VIEWPORT_PADDING, belowTop),
        Math.max(VIEWPORT_PADDING, vh - cardHeight - VIEWPORT_PADDING)
      );
    }

    cardEl.style.left = `${Math.round(left)}px`;
    cardEl.style.top = `${Math.round(top)}px`;
    cardEl.classList.toggle('is-placement-bottom', placement === 'bottom');
  }, [activePeek]);

  const lookupInfo = useMemo(() => {
    if (!activePeek) return null;
    return lookupKanjiInfo(activePeek.kanji, activePeek.reading);
  }, [activePeek]);

  const contextValue = useMemo<KanjiPeekContextValue>(
    () => ({
      lang,
      activeTokenId: activePeek?.tokenId ?? null,
      openFromHover,
      leaveFromHover,
      toggleFromClick,
      closePeek,
    }),
    [
      lang,
      activePeek?.tokenId,
      openFromHover,
      leaveFromHover,
      toggleFromClick,
      closePeek,
    ]
  );

  const handleSpeak = () => {
    if (!lookupInfo) return;
    const phrase: JpPhrase = lookupInfo.matchedWord
      ? {
          ruby: lookupInfo.matchedWord.ruby,
          kana: lookupInfo.matchedWord.kana,
          romaji: lookupInfo.matchedWord.romaji,
          tts: lookupInfo.matchedWord.tts,
        }
      : {
          ruby: `${lookupInfo.kanji}[${lookupInfo.reading}]`,
          kana: lookupInfo.reading,
          romaji: lookupInfo.romaji,
          tts: lookupInfo.tts,
        };
    speakJapanese(phrase, { slow: slowAudio, enabled: true });
  };

  const chapterLabel = lookupInfo?.chapter
    ? `${lang === 'es' ? 'Cap.' : 'Ch.'} ${lookupInfo.chapter}`
    : null;
  const meaningText = lookupInfo?.meaning ? lookupInfo.meaning[lang] : null;

  return (
    <KanjiPeekContext.Provider value={contextValue}>
      {children}
      {activePeek &&
        lookupInfo &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            ref={cardRef}
            role="dialog"
            aria-label={`${lookupInfo.kanji} (${lookupInfo.reading})`}
            className="kanji-peek-card"
            onMouseEnter={() => {
              if (closeTimerRef.current !== null) {
                window.clearTimeout(closeTimerRef.current);
                closeTimerRef.current = null;
              }
            }}
            onMouseLeave={() => {
              if (!activePeek.pinned) {
                scheduleClose();
              }
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="kanji-peek-head">
              <div className="kanji-peek-word-group">
                <span className="kanji-peek-kanji">{lookupInfo.kanji}</span>
                <div className="kanji-peek-readings">
                  <span className="kanji-peek-kana">{lookupInfo.reading}</span>
                  <span className="kanji-peek-romaji">{lookupInfo.romaji}</span>
                </div>
              </div>

              <div className="kanji-peek-actions">
                <button
                  type="button"
                  className="kanji-peek-audio-btn"
                  aria-label={
                    lang === 'es'
                      ? `Escuchar ${lookupInfo.reading}`
                      : `Listen to ${lookupInfo.reading}`
                  }
                  onClick={handleSpeak}
                >
                  <Volume2 size={14} aria-hidden="true" />
                </button>
                {activePeek.pinned && (
                  <button
                    type="button"
                    className="kanji-peek-close-btn"
                    aria-label={lang === 'es' ? 'Cerrar' : 'Close'}
                    onClick={closePeek}
                  >
                    <X size={13} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {(meaningText || chapterLabel || lookupInfo.matchedWord) && (
              <div className="kanji-peek-meta">
                {lookupInfo.matchedWord && (
                  <div className="kanji-peek-stem-ref">
                    <span className="kanji-peek-stem-word">
                      {lookupInfo.matchedWord.kanji}
                    </span>
                    <span className="kanji-peek-stem-kana">
                      ({lookupInfo.matchedWord.kana})
                    </span>
                  </div>
                )}
                <div className="kanji-peek-footer">
                  {meaningText && (
                    <span className="kanji-peek-meaning">{meaningText}</span>
                  )}
                  {chapterLabel && (
                    <span className="kanji-peek-chapter">{chapterLabel}</span>
                  )}
                </div>
              </div>
            )}
          </div>,
          document.body
        )}
    </KanjiPeekContext.Provider>
  );
};

export interface KanjiTokenProps {
  kanji: string;
  reading: string;
  children: React.ReactNode;
}

export const KanjiToken: React.FC<KanjiTokenProps> = ({
  kanji,
  reading,
  children,
}) => {
  const ctx = useContext(KanjiPeekContext);
  const tokenId = useId();
  const spanRef = useRef<HTMLSpanElement | null>(null);

  if (!ctx) {
    return <>{children}</>;
  }

  const isActive = ctx.activeTokenId === tokenId;

  const handleClick = (e: React.MouseEvent<HTMLSpanElement>) => {
    if (!spanRef.current) return;
    e.stopPropagation();
    ctx.toggleFromClick(tokenId, kanji, reading, spanRef.current);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLSpanElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      if (!spanRef.current) return;
      e.preventDefault();
      e.stopPropagation();
      ctx.toggleFromClick(tokenId, kanji, reading, spanRef.current);
    } else if (e.key === 'Escape' && isActive) {
      e.stopPropagation();
      ctx.closePeek();
    }
  };

  return (
    <span
      ref={spanRef}
      role="button"
      tabIndex={0}
      aria-haspopup="dialog"
      aria-expanded={isActive}
      className={`kanji-peek-trigger${isActive ? ' is-open' : ''}`}
      onMouseEnter={() => {
        if (spanRef.current) {
          ctx.openFromHover(tokenId, kanji, reading, spanRef.current);
        }
      }}
      onMouseLeave={() => ctx.leaveFromHover(tokenId)}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
    >
      {children}
    </span>
  );
};
