import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowRight,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Mic,
  MicOff,
  RotateCcw,
  Sparkles,
  Square,
  Volume2,
  X,
  XCircle,
} from 'lucide-react';
import type {
  AnswerMode,
  BilingualText,
  CharacterProfile,
  GrammarChallenge,
  Lang,
  ScriptLevel,
  WordTile,
} from '../types/game';
import { UI_TEXT, t } from '../i18n/ui';
import { JpText } from './JpText';
import { RichTextJp } from './RichTextJp';
import { VoicePracticeButton } from './VoicePracticeButton';
import { formatGrammarTag, matchesTypedAnswer } from '../utils/jpText';
import {
  diagnoseTileMistake,
  diagnoseTypedMistake,
  type MistakeDiagnosis,
} from '../utils/diagnoseMistake';
import { resolveAssetUrl } from '../utils/assets';
import { speakJapanese } from '../utils/speech';
import {
  getVoiceErrorMessage,
  isSpeechRecognitionSupported,
  startJapaneseRecognition,
  type JapaneseRecognitionHandle,
  type VoiceRecognitionErrorCode,
} from '../utils/speechRecognition';

export interface TileBuilderProps {
  challenge: GrammarChallenge;
  lang: Lang;
  scriptLevel: ScriptLevel;
  audioEnabled: boolean;
  slowAudio: boolean;
  answerMode: AnswerMode;
  onAnswerModeChange: (mode: AnswerMode) => void;
  showTileGlosses: boolean;
  onToggleTileGlosses: () => void;
  isSavedInSrs: boolean;
  onToggleSaveSrs: (challenge: GrammarChallenge, wasMistake: boolean) => void;
  onResult: (
    challenge: GrammarChallenge,
    isCorrect: boolean,
    meta?: { goldHanko?: boolean }
  ) => void;
  onNext: () => void;
  nextLabel?: string;
  speaker?: CharacterProfile;
  hideInlineReaction?: boolean;
  usedTranslationPeek?: boolean;
  stepProgress?: {
    current: number;
    total: number;
    itemIds: string[];
    completedIds: string[];
  };
  contextBadge?: BilingualText;
  onSkip?: () => void;
}

const DRAG_THRESHOLD_PX = 7;

interface PendingDrag {
  pointerId: number;
  source: 'tray' | 'bank';
  tileId: string;
  fromIndex: number | null;
  startX: number;
  startY: number;
  offsetX: number;
  offsetY: number;
  width: number;
  targetEl: HTMLButtonElement | null;
}

interface ActiveDrag {
  pointerId: number;
  source: 'tray' | 'bank';
  tileId: string;
  fromIndex: number | null;
  offsetX: number;
  offsetY: number;
  width: number;
  initialX: number;
  initialY: number;
}

/** Random Fisher-Yates shuffle once per mount so replays do not train spatial muscle memory */
function shuffleTiles<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

/** Move an item from `fromIndex` into gap `targetSlot` (`0..items.length`) */
function moveItemToSlot<T>(
  items: T[],
  fromIndex: number,
  targetSlot: number
): T[] {
  if (fromIndex < 0 || fromIndex >= items.length) return items;
  if (targetSlot === fromIndex || targetSlot === fromIndex + 1) return items;
  const next = [...items];
  const [moved] = next.splice(fromIndex, 1);
  const clampedSlot = Math.max(0, Math.min(targetSlot, items.length));
  const insertAt = clampedSlot > fromIndex ? clampedSlot - 1 : clampedSlot;
  next.splice(insertAt, 0, moved);
  return next;
}

/** Insert an item at gap `slotIndex` (`0..items.length`) */
function insertItemAt<T>(items: T[], item: T, slotIndex: number): T[] {
  const next = [...items];
  const clamped = Math.max(0, Math.min(slotIndex, items.length));
  next.splice(clamped, 0, item);
  return next;
}

interface TileBox {
  idx: number;
  left: number;
  right: number;
  top: number;
  bottom: number;
  cx: number;
  cy: number;
  height: number;
}

/**
 * Determine which insertion gap (`0..tileEls.length`) in `.sentence-tray`
 * corresponds to pointer coordinates `(clientX, clientY)`, supporting multi-line
 * wrapped trays cleanly without layout oscillation.
 */
function computeTrayDropIndex(
  trayEl: HTMLDivElement | null,
  tileEls: (HTMLButtonElement | null)[],
  clientX: number,
  clientY: number,
  source: 'tray' | 'bank',
  fromIndex: number | null
): number | null {
  if (!trayEl) return null;
  const trayRect = trayEl.getBoundingClientRect();
  const padX = source === 'tray' ? 44 : 24;
  const padY = source === 'tray' ? 56 : 26;

  if (
    clientX < trayRect.left - padX ||
    clientX > trayRect.right + padX ||
    clientY < trayRect.top - padY ||
    clientY > trayRect.bottom + padY
  ) {
    return null;
  }

  const boxes: TileBox[] = [];
  for (let idx = 0; idx < tileEls.length; idx++) {
    const el = tileEls[idx];
    if (!el) continue;
    const rect = el.getBoundingClientRect();
    boxes.push({
      idx,
      left: rect.left,
      right: rect.right,
      top: rect.top,
      bottom: rect.bottom,
      cx: rect.left + rect.width / 2,
      cy: rect.top + rect.height / 2,
      height: rect.height,
    });
  }

  if (boxes.length === 0) {
    return 0;
  }

  // Group tiles into visual rows
  const rows: {
    top: number;
    bottom: number;
    cy: number;
    height: number;
    tiles: TileBox[];
  }[] = [];

  for (const box of boxes) {
    const lastRow = rows[rows.length - 1];
    if (
      lastRow &&
      Math.abs(box.cy - lastRow.cy) <=
        Math.min(box.height, lastRow.height) * 0.65
    ) {
      lastRow.tiles.push(box);
      lastRow.top = Math.min(lastRow.top, box.top);
      lastRow.bottom = Math.max(lastRow.bottom, box.bottom);
      lastRow.cy = (lastRow.top + lastRow.bottom) / 2;
    } else {
      rows.push({
        top: box.top,
        bottom: box.bottom,
        cy: box.cy,
        height: box.height,
        tiles: [box],
      });
    }
  }

  // Find the visual row closest to clientY
  let bestRow = rows[0];
  let bestDistY = Number.POSITIVE_INFINITY;
  let bestCenterDist = Number.POSITIVE_INFINITY;

  for (const row of rows) {
    const distY =
      clientY < row.top
        ? row.top - clientY
        : clientY > row.bottom
          ? clientY - row.bottom
          : 0;
    const centerDist = Math.abs(clientY - row.cy);
    if (
      distY < bestDistY ||
      (distY === bestDistY && centerDist < bestCenterDist)
    ) {
      bestRow = row;
      bestDistY = distY;
      bestCenterDist = centerDist;
    }
  }

  // Pick insertion slot within the chosen row by tile horizontal midpoints
  let candidate = bestRow.tiles[bestRow.tiles.length - 1].idx + 1;
  for (const tile of bestRow.tiles) {
    if (clientX < tile.cx) {
      candidate = tile.idx;
      break;
    }
  }

  if (
    source === 'tray' &&
    fromIndex !== null &&
    (candidate === fromIndex || candidate === fromIndex + 1)
  ) {
    return null;
  }

  return candidate;
}

export const TileBuilder: React.FC<TileBuilderProps> = ({
  challenge,
  lang,
  scriptLevel,
  audioEnabled,
  slowAudio,
  answerMode,
  onAnswerModeChange,
  showTileGlosses,
  onToggleTileGlosses,
  isSavedInSrs,
  onToggleSaveSrs,
  onResult,
  onNext,
  nextLabel,
  speaker,
  hideInlineReaction = false,
  usedTranslationPeek = false,
  stepProgress,
  contextBadge,
  onSkip,
}) => {
  const [shuffledTiles] = useState<WordTile[]>(() =>
    shuffleTiles(challenge.tiles)
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [insertIndex, setInsertIndex] = useState<number | null>(null);
  const [activeDrag, setActiveDrag] = useState<ActiveDrag | null>(null);
  const [dragDropIndex, setDragDropIndex] = useState<number | null>(null);
  const [typedInput, setTypedInput] = useState('');
  const [status, setStatus] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [revealedAnswer, setRevealedAnswer] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [usedHint, setUsedHint] = useState(false);
  const [hadWrongAttempt, setHadWrongAttempt] = useState(false);
  const [earnedGoldHanko, setEarnedGoldHanko] = useState(false);
  const [shake, setShake] = useState(false);
  const [isDictating, setIsDictating] = useState(false);
  const [dictationError, setDictationError] =
    useState<VoiceRecognitionErrorCode | null>(null);
  const [voiceFeedbackSlot, setVoiceFeedbackSlot] =
    useState<HTMLDivElement | null>(null);

  const speechRecognitionSupported = isSpeechRecognitionSupported();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const trayRef = useRef<HTMLDivElement | null>(null);
  const trayTileRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const ghostRef = useRef<HTMLDivElement | null>(null);
  const pendingDragRef = useRef<PendingDrag | null>(null);
  const activeDragRef = useRef<ActiveDrag | null>(null);
  const dragDropIndexRef = useRef<number | null>(null);
  const suppressClickRef = useRef(false);
  const suppressClickTimerRef = useRef<number | null>(null);
  const shakeTimerRef = useRef<number | null>(null);
  const pendingFocusTileIdRef = useRef<string | null>(null);
  const dictationHandleRef = useRef<JapaneseRecognitionHandle | null>(null);

  const selectedIdsRef = useRef<string[]>(selectedIds);
  const statusRef = useRef(status);

  const diagnosis: MistakeDiagnosis | null = useMemo(() => {
    if (status !== 'wrong') return null;
    return answerMode === 'type'
      ? diagnoseTypedMistake(typedInput, challenge, lang, scriptLevel)
      : diagnoseTileMistake(selectedIds, challenge, lang, scriptLevel);
  }, [
    answerMode,
    challenge,
    lang,
    scriptLevel,
    selectedIds,
    status,
    typedInput,
  ]);

  const selectedTiles = selectedIds
    .map((id) => challenge.tiles.find((tile) => tile.id === id))
    .filter((tile): tile is NonNullable<typeof tile> => Boolean(tile));

  const draggedTile = useMemo(() => {
    if (!activeDrag) return null;
    return challenge.tiles.find((tile) => tile.id === activeDrag.tileId) ?? null;
  }, [activeDrag, challenge.tiles]);

  const canCheck =
    status !== 'correct' &&
    (answerMode === 'type'
      ? typedInput.trim().length > 0
      : selectedIds.length > 0);

  const clearWrongState = useCallback(() => {
    if (shakeTimerRef.current !== null) {
      window.clearTimeout(shakeTimerRef.current);
      shakeTimerRef.current = null;
    }
    setShake(false);
    setStatus('idle');
    setRevealedAnswer(false);
  }, []);

  const speakPickedTile = useCallback(
    (tileId: string) => {
      const tile = challenge.tiles.find((x) => x.id === tileId);
      // Avoid spoiling Kanji readings when picking from the tile bank in Kanji mode
      if (tile && audioEnabled && scriptLevel !== 'kanji') {
        speakJapanese(tile.jp, { slow: slowAudio, enabled: true });
      }
    },
    [audioEnabled, challenge.tiles, scriptLevel, slowAudio]
  );

  const cancelActiveDrag = useCallback(() => {
    const pending = pendingDragRef.current;
    if (pending?.targetEl) {
      try {
        if (pending.targetEl.hasPointerCapture(pending.pointerId)) {
          pending.targetEl.releasePointerCapture(pending.pointerId);
        }
      } catch {
        // Synthetic or detached pointer capture release can safely be ignored
      }
    }
    pendingDragRef.current = null;
    activeDragRef.current = null;
    dragDropIndexRef.current = null;
    document.body.style.cursor = '';
    setActiveDrag(null);
    setDragDropIndex(null);
  }, []);

  // Preserve keyboard focus after ArrowLeft / ArrowRight / Delete on tray tiles
  useLayoutEffect(() => {
    const targetId = pendingFocusTileIdRef.current;
    if (!targetId) return;
    pendingFocusTileIdRef.current = null;
    trayTileRefs.current.get(targetId)?.focus();
  }, [selectedIds]);

  const commitDragDrop = useCallback(
    (drag: ActiveDrag, dropIdx: number) => {
      if (statusRef.current === 'correct') return;

      if (drag.source === 'tray' && drag.fromIndex !== null) {
        const fromIdx = drag.fromIndex;
        setSelectedIds((prev) => moveItemToSlot(prev, fromIdx, dropIdx));
        setInsertIndex(null);
        if (statusRef.current === 'wrong') {
          clearWrongState();
        }
      } else if (drag.source === 'bank') {
        if (selectedIdsRef.current.includes(drag.tileId)) return;
        setSelectedIds((prev) =>
          prev.includes(drag.tileId)
            ? prev
            : insertItemAt(prev, drag.tileId, dropIdx)
        );
        setInsertIndex(null);
        if (statusRef.current === 'wrong') {
          clearWrongState();
        }
        speakPickedTile(drag.tileId);
      }
    },
    [clearWrongState, speakPickedTile]
  );

  const commitDragDropRef = useRef(commitDragDrop);

  // Sync latest state & drop callback for global pointer listeners without mutating refs during render
  useLayoutEffect(() => {
    selectedIdsRef.current = selectedIds;
    statusRef.current = status;
    commitDragDropRef.current = commitDragDrop;
  }, [commitDragDrop, selectedIds, status]);

  // Global pointer tracking for smooth desktop mouse + mobile touch drag-and-drop
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const pending = pendingDragRef.current;
      if (!pending || e.pointerId !== pending.pointerId) return;

      let drag = activeDragRef.current;
      if (!drag) {
        const dx = e.clientX - pending.startX;
        const dy = e.clientY - pending.startY;
        if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;

        window.getSelection()?.removeAllRanges();
        try {
          pending.targetEl?.setPointerCapture(pending.pointerId);
        } catch {
          // Safe fallback for synthetic mouse/pointer events
        }

        drag = {
          pointerId: pending.pointerId,
          source: pending.source,
          tileId: pending.tileId,
          fromIndex: pending.fromIndex,
          offsetX: pending.offsetX,
          offsetY: pending.offsetY,
          width: pending.width,
          initialX: e.clientX - pending.offsetX,
          initialY: e.clientY - pending.offsetY,
        };
        activeDragRef.current = drag;
        document.body.style.cursor = 'grabbing';
        setActiveDrag(drag);
      }

      // 60fps direct transform update for the floating drag ghost
      if (ghostRef.current) {
        const x = e.clientX - drag.offsetX;
        const y = e.clientY - drag.offsetY;
        ghostRef.current.style.transform = `translate3d(${x}px, ${y}px, 0) scale(1.05) rotate(-1deg)`;
      }

      const tileEls = selectedIdsRef.current.map(
        (id) => trayTileRefs.current.get(id) ?? null
      );
      const nextDropIdx = computeTrayDropIndex(
        trayRef.current,
        tileEls,
        e.clientX,
        e.clientY,
        drag.source,
        drag.fromIndex
      );

      if (nextDropIdx !== dragDropIndexRef.current) {
        dragDropIndexRef.current = nextDropIdx;
        setDragDropIndex(nextDropIdx);
      }
    };

    const finishPointer = (e: PointerEvent, isCancel: boolean) => {
      const pending = pendingDragRef.current;
      if (!pending || e.pointerId !== pending.pointerId) return;

      const drag = activeDragRef.current;
      const dropIdx = dragDropIndexRef.current;

      if (pending.targetEl) {
        try {
          if (pending.targetEl.hasPointerCapture(pending.pointerId)) {
            pending.targetEl.releasePointerCapture(pending.pointerId);
          }
        } catch {
          // Ignore release errors
        }
      }

      pendingDragRef.current = null;
      activeDragRef.current = null;
      dragDropIndexRef.current = null;
      document.body.style.cursor = '';

      if (drag) {
        suppressClickRef.current = true;
        if (suppressClickTimerRef.current !== null) {
          window.clearTimeout(suppressClickTimerRef.current);
        }
        suppressClickTimerRef.current = window.setTimeout(() => {
          suppressClickRef.current = false;
          suppressClickTimerRef.current = null;
        }, 120);

        setActiveDrag(null);
        setDragDropIndex(null);

        if (!isCancel && dropIdx !== null) {
          commitDragDropRef.current(drag, dropIdx);
        }
      }
    };

    const handlePointerUp = (e: PointerEvent) => finishPointer(e, false);
    const handlePointerCancel = (e: PointerEvent) => finishPointer(e, true);

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    window.addEventListener('pointercancel', handlePointerCancel);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointercancel', handlePointerCancel);
      document.body.style.cursor = '';
      if (suppressClickTimerRef.current !== null) {
        window.clearTimeout(suppressClickTimerRef.current);
      }
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
      if (dictationHandleRef.current) {
        dictationHandleRef.current.abort();
        dictationHandleRef.current = null;
      }
    };
  }, []);

  const abortDictation = useCallback(() => {
    if (dictationHandleRef.current) {
      const current = dictationHandleRef.current;
      dictationHandleRef.current = null;
      current.abort();
    }
    setIsDictating(false);
  }, []);

  useEffect(() => {
    if (answerMode !== 'type' || status === 'correct') {
      if (dictationHandleRef.current) {
        const current = dictationHandleRef.current;
        dictationHandleRef.current = null;
        current.abort();
      }
    }
  }, [answerMode, status]);

  const handleToggleDictation = useCallback(() => {
    if (!speechRecognitionSupported || status === 'correct') return;

    if (dictationHandleRef.current) {
      dictationHandleRef.current.stop();
      return;
    }

    setDictationError(null);
    setIsDictating(true);

    dictationHandleRef.current = startJapaneseRecognition({
      onInterim: (transcript) => {
        setTypedInput(transcript);
        if (statusRef.current === 'wrong') {
          clearWrongState();
        }
      },
      onResult: (alternatives) => {
        const best = alternatives[0];
        if (best) {
          setTypedInput(best);
          if (statusRef.current === 'wrong') {
            clearWrongState();
          }
        }
      },
      onError: (code) => {
        if (code === 'aborted') return;
        setDictationError(code);
      },
      onEnd: () => {
        dictationHandleRef.current = null;
        setIsDictating(false);
      },
    });
  }, [clearWrongState, speechRecognitionSupported, status]);

  const handleTilePointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    source: 'tray' | 'bank',
    tileId: string,
    fromIndex: number | null
  ) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    e.stopPropagation();
    if (status === 'correct') return;
    if (source === 'bank' && selectedIds.includes(tileId)) return;

    const rect = e.currentTarget.getBoundingClientRect();
    pendingDragRef.current = {
      pointerId: e.pointerId,
      source,
      tileId,
      fromIndex,
      startX: e.clientX,
      startY: e.clientY,
      offsetX: e.clientX - rect.left,
      offsetY: e.clientY - rect.top,
      width: rect.width,
      targetEl: e.currentTarget,
    };
  };

  const handleModeSwitch = (mode: AnswerMode) => {
    cancelActiveDrag();
    abortDictation();
    setDictationError(null);
    setInsertIndex(null);
    if (mode !== answerMode && status === 'wrong') {
      clearWrongState();
    }
    onAnswerModeChange(mode);
  };

  const handleTilePick = (tileId: string) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    if (status === 'correct') return;
    if (selectedIds.includes(tileId)) return;

    if (insertIndex !== null) {
      const clampedIdx = Math.max(0, Math.min(insertIndex, selectedIds.length));
      setSelectedIds((prev) =>
        prev.includes(tileId) ? prev : insertItemAt(prev, tileId, clampedIdx)
      );
      setInsertIndex(clampedIdx + 1);
    } else {
      setSelectedIds((prev) =>
        prev.includes(tileId) ? prev : [...prev, tileId]
      );
    }

    if (status === 'wrong') {
      clearWrongState();
    }
    speakPickedTile(tileId);
  };

  const handleRemoveFromTray = (tileId: string, preserveNeighborFocus = false) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }
    if (status === 'correct') return;

    const removedIdx = selectedIds.indexOf(tileId);
    if (removedIdx === -1) return;

    const nextIds = selectedIds.filter((id) => id !== tileId);
    if (preserveNeighborFocus && nextIds.length > 0) {
      const neighborIdx = Math.min(removedIdx, nextIds.length - 1);
      pendingFocusTileIdRef.current = nextIds[neighborIdx];
    }

    setSelectedIds(nextIds);
    setInsertIndex((prev) => {
      if (prev === null || nextIds.length === 0) return null;
      if (removedIdx < prev) {
        const shifted = prev - 1;
        return shifted >= nextIds.length ? null : shifted;
      }
      return prev >= nextIds.length ? null : prev;
    });

    if (status === 'wrong') {
      clearWrongState();
    }
  };

  const handleTraySlotClick = (slotIdx: number) => {
    if (status === 'correct') return;
    if (slotIdx >= selectedIds.length) {
      setInsertIndex(null);
      return;
    }
    setInsertIndex((prev) => (prev === slotIdx ? null : slotIdx));
  };

  const handleTrayTileKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    tileId: string,
    idx: number
  ) => {
    if (status === 'correct') return;

    if (e.key === 'ArrowLeft') {
      if (idx > 0) {
        e.preventDefault();
        e.stopPropagation();
        pendingFocusTileIdRef.current = tileId;
        setSelectedIds((prev) => moveItemToSlot(prev, idx, idx - 1));
        setInsertIndex(null);
        if (status === 'wrong') {
          clearWrongState();
        }
      }
      return;
    }

    if (e.key === 'ArrowRight') {
      if (idx < selectedIds.length - 1) {
        e.preventDefault();
        e.stopPropagation();
        pendingFocusTileIdRef.current = tileId;
        setSelectedIds((prev) => moveItemToSlot(prev, idx, idx + 2));
        setInsertIndex(null);
        if (status === 'wrong') {
          clearWrongState();
        }
      }
      return;
    }

    if (e.key === 'Home') {
      if (idx > 0) {
        e.preventDefault();
        e.stopPropagation();
        pendingFocusTileIdRef.current = tileId;
        setSelectedIds((prev) => moveItemToSlot(prev, idx, 0));
        setInsertIndex(null);
        if (status === 'wrong') {
          clearWrongState();
        }
      }
      return;
    }

    if (e.key === 'End') {
      if (idx < selectedIds.length - 1) {
        e.preventDefault();
        e.stopPropagation();
        pendingFocusTileIdRef.current = tileId;
        setSelectedIds((prev) => moveItemToSlot(prev, idx, prev.length));
        setInsertIndex(null);
        if (status === 'wrong') {
          clearWrongState();
        }
      }
      return;
    }

    if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault();
      e.stopPropagation();
      handleRemoveFromTray(tileId, true);
    }
  };

  const handleClear = () => {
    if (status === 'correct') return;
    cancelActiveDrag();
    abortDictation();
    setDictationError(null);
    setSelectedIds([]);
    setInsertIndex(null);
    setTypedInput('');
    clearWrongState();
  };

  const handleToggleHint = () => {
    setShowHint((prev) => {
      const next = !prev;
      if (next) setUsedHint(true);
      return next;
    });
  };

  const handleCheck = useCallback(() => {
    let isCorrect = false;

    if (answerMode === 'type') {
      isCorrect = matchesTypedAnswer(typedInput, challenge);
    } else {
      isCorrect = challenge.acceptedTileSequences.some(
        (seq) =>
          seq.length === selectedIds.length &&
          seq.every((id, idx) => id === selectedIds[idx])
      );
    }

    cancelActiveDrag();
    abortDictation();
    setDictationError(null);
    setInsertIndex(null);

    if (isCorrect) {
      const goldHanko =
        !hadWrongAttempt &&
        !usedHint &&
        !showHint &&
        !usedTranslationPeek &&
        (answerMode !== 'tiles' || !showTileGlosses);

      setEarnedGoldHanko(goldHanko);
      setStatus('correct');
      setRevealedAnswer(false);
      onResult(challenge, true, { goldHanko });

      // Let StoryMode speak the NPC reaction directly when inline reaction is hidden
      if (!(hideInlineReaction && challenge.successReaction)) {
        speakJapanese(challenge.solution, {
          slow: slowAudio,
          enabled: audioEnabled,
        });
      }
    } else {
      setHadWrongAttempt(true);
      setStatus('wrong');
      setRevealedAnswer(false);
      if (shakeTimerRef.current !== null) {
        window.clearTimeout(shakeTimerRef.current);
      }
      setShake(true);
      shakeTimerRef.current = window.setTimeout(() => {
        shakeTimerRef.current = null;
        setShake(false);
      }, 400);

      onToggleSaveSrs(challenge, true);
      onResult(challenge, false, { goldHanko: false });
    }
  }, [
    abortDictation,
    answerMode,
    audioEnabled,
    cancelActiveDrag,
    challenge,
    hadWrongAttempt,
    hideInlineReaction,
    onResult,
    onToggleSaveSrs,
    selectedIds,
    showHint,
    showTileGlosses,
    slowAudio,
    typedInput,
    usedHint,
    usedTranslationPeek,
  ]);

  // Global keyboard shortcuts: Enter to continue when solved (even when input is disabled),
  // Enter to submit in tile modes, Escape to clear insertion caret / cancel drag,
  // and Backspace to delete the tile immediately before insertIndex (or the last tile)
  useEffect(() => {
    const handleWindowKeyDown = (e: KeyboardEvent) => {
      if (
        e.defaultPrevented ||
        e.isComposing ||
        e.metaKey ||
        e.ctrlKey ||
        e.altKey
      ) {
        return;
      }

      const container = rootRef.current;
      if (
        container?.closest(
          '[data-ending-style], [data-closed], [data-state="closed"]'
        )
      ) {
        return;
      }

      const openOverlays = document.querySelectorAll<HTMLElement>(
        '[role="dialog"][data-open], [data-vaul-drawer][data-state="open"], .cmdk-dialog'
      );
      for (const overlay of openOverlays) {
        if (!container || !overlay.contains(container)) {
          return;
        }
      }

      const targetEl = e.target as HTMLElement | null;
      const targetTag = targetEl?.tagName;
      const isEditableTarget =
        targetTag === 'INPUT' ||
        targetTag === 'TEXTAREA' ||
        targetTag === 'SELECT' ||
        Boolean(targetEl?.isContentEditable);
      const isInteractiveTarget =
        isEditableTarget || targetTag === 'BUTTON' || targetTag === 'A';

      if (e.key === 'Escape') {
        if (activeDragRef.current) {
          e.preventDefault();
          cancelActiveDrag();
          return;
        }
        if (insertIndex !== null) {
          e.preventDefault();
          setInsertIndex(null);
          return;
        }
      }

      if (status === 'correct' && e.key === 'Enter') {
        if (isInteractiveTarget) return;
        e.preventDefault();
        onNext();
        return;
      }

      if (answerMode !== 'type' && status !== 'correct') {
        if (e.key === 'Enter' && canCheck && !isInteractiveTarget) {
          e.preventDefault();
          handleCheck();
          return;
        }
        if (
          e.key === 'Backspace' &&
          selectedIds.length > 0 &&
          !isEditableTarget
        ) {
          e.preventDefault();
          if (insertIndex === null) {
            setSelectedIds((prev) => prev.slice(0, -1));
            if (status === 'wrong') {
              clearWrongState();
            }
          } else if (insertIndex > 0) {
            const removeAt = Math.min(insertIndex - 1, selectedIds.length - 1);
            const nextLen = selectedIds.length - 1;
            setSelectedIds((prev) => [
              ...prev.slice(0, removeAt),
              ...prev.slice(removeAt + 1),
            ]);
            setInsertIndex(nextLen === 0 ? null : removeAt);
            if (status === 'wrong') {
              clearWrongState();
            }
          }
          return;
        }
        if (
          e.key === 'Delete' &&
          insertIndex !== null &&
          insertIndex < selectedIds.length &&
          !isEditableTarget
        ) {
          e.preventDefault();
          const removeAt = insertIndex;
          const nextLen = selectedIds.length - 1;
          setSelectedIds((prev) => [
            ...prev.slice(0, removeAt),
            ...prev.slice(removeAt + 1),
          ]);
          setInsertIndex(
            nextLen === 0 || removeAt >= nextLen ? null : removeAt
          );
          if (status === 'wrong') {
            clearWrongState();
          }
        }
      }
    };

    window.addEventListener('keydown', handleWindowKeyDown);
    return () => window.removeEventListener('keydown', handleWindowKeyDown);
  }, [
    answerMode,
    canCheck,
    cancelActiveDrag,
    clearWrongState,
    handleCheck,
    insertIndex,
    onNext,
    selectedIds.length,
    status,
  ]);

  const showGlossesOnTiles = answerMode === 'tiles' && showTileGlosses;
  const isTrayEditable = selectedTiles.length > 0 && status !== 'correct';

  const getSlotAriaLabel = (slotIdx: number) => {
    if (slotIdx === 0) return t(UI_TEXT.ariaInsertAtStart, lang);
    if (slotIdx >= selectedTiles.length) return t(UI_TEXT.ariaInsertAtEnd, lang);
    return t(UI_TEXT.ariaInsertAtPos, lang).replace('{n}', String(slotIdx + 1));
  };

  const renderTraySlot = (slotIdx: number) => {
    const isCaretActive = !activeDrag && insertIndex === slotIdx;
    const isDropActive = Boolean(activeDrag) && dragDropIndex === slotIdx;
    const isMissingGap =
      status === 'wrong' &&
      !isCaretActive &&
      !isDropActive &&
      Boolean(diagnosis?.missingSlotIndices?.includes(slotIdx));
    const isEdgeStart = slotIdx === 0;
    const isEdgeEnd = slotIdx === selectedTiles.length;
    const slotLabel = isMissingGap
      ? t(UI_TEXT.ariaMissingSlotHint, lang)
      : getSlotAriaLabel(slotIdx);

    return (
      <button
        key={`slot-${slotIdx}`}
        type="button"
        data-tray-slot={slotIdx}
        data-missing-gap={isMissingGap ? 'true' : undefined}
        className={`tray-drop-slot ${isEdgeStart ? 'is-edge-start' : ''} ${
          isEdgeEnd ? 'is-edge-end' : ''
        } ${isCaretActive ? 'is-caret-active' : ''} ${
          isDropActive ? 'is-drop-active' : ''
        } ${isMissingGap ? 'is-missing-gap' : ''}`}
        aria-label={slotLabel}
        aria-pressed={isCaretActive}
        title={slotLabel}
        onClick={() => handleTraySlotClick(slotIdx)}
      >
        {isCaretActive && <span className="tray-caret" aria-hidden="true" />}
        {isDropActive && (
          <span className="tray-drop-indicator" aria-hidden="true" />
        )}
        {isMissingGap && (
          <span className="tray-missing-gap-badge" aria-hidden="true">
            +
          </span>
        )}
      </button>
    );
  };

  return (
    <div
      ref={rootRef}
      className={`challenge-card ${shake ? 'is-shake' : ''}`}
      data-vaul-no-drag=""
    >
      <div className="challenge-top">
        <div className="action-group" style={{ gap: 7 }}>
          <span className="grammar-tag">
            <RichTextJp
              text={formatGrammarTag(challenge.grammarTag, lang)}
              scriptLevel={scriptLevel}
            />
          </span>
          {contextBadge && (
            <span className="context-badge">{t(contextBadge, lang)}</span>
          )}
        </div>

        {stepProgress && (
          <div
            className="step-dots"
            aria-label={t(UI_TEXT.ariaProgress, lang)}
          >
            {Array.from({ length: stepProgress.total }).map((_, idx) => {
              const itemId = stepProgress.itemIds[idx];
              const isCurrent = idx === stepProgress.current;
              const isDone = itemId
                ? stepProgress.completedIds.includes(itemId)
                : false;
              return (
                <span
                  key={itemId ?? idx}
                  className={`step-dot ${
                    isCurrent ? 'is-current' : isDone ? 'is-done' : ''
                  }`}
                />
              );
            })}
          </div>
        )}
      </div>

      <p className="challenge-prompt">{t(challenge.prompt, lang)}</p>

      <div className="tile-controls-bar">
        <div
          className="segmented-control segmented-compact"
          role="group"
          aria-label={t(UI_TEXT.ariaAnswerMode, lang)}
        >
          <button
            type="button"
            className={`segmented-btn ${answerMode === 'tiles' ? 'is-active' : ''}`}
            aria-pressed={answerMode === 'tiles'}
            onClick={() => handleModeSwitch('tiles')}
          >
            {t(UI_TEXT.answerModeTiles, lang)}
          </button>
          <button
            type="button"
            className={`segmented-btn ${
              answerMode === 'clean-tiles' ? 'is-active' : ''
            }`}
            aria-pressed={answerMode === 'clean-tiles'}
            onClick={() => handleModeSwitch('clean-tiles')}
          >
            {t(UI_TEXT.answerModeClean, lang)}
          </button>
          <button
            type="button"
            className={`segmented-btn ${answerMode === 'type' ? 'is-active' : ''}`}
            aria-pressed={answerMode === 'type'}
            onClick={() => handleModeSwitch('type')}
          >
            {t(UI_TEXT.answerModeType, lang)}
          </button>
        </div>

        {answerMode === 'tiles' && (
          <button
            type="button"
            className={`peek-btn ${showTileGlosses ? 'is-active' : ''}`}
            aria-pressed={showTileGlosses}
            onClick={onToggleTileGlosses}
          >
            {showTileGlosses ? <Eye size={12} /> : <EyeOff size={12} />}
            {t(
              showTileGlosses
                ? UI_TEXT.showTileGlosses
                : UI_TEXT.hideTileGlosses,
              lang
            )}
          </button>
        )}
      </div>

      {answerMode === 'type' ? (
        <div className="type-answer-box">
          <div className="type-input-row">
            <input
              id={`type-input-${challenge.id}`}
              type="text"
              className={`type-input ${status === 'wrong' ? 'is-wrong' : ''} ${
                isDictating ? 'is-dictating' : ''
              }`}
              value={typedInput}
              onChange={(e) => {
                setTypedInput(e.target.value);
                if (dictationError) {
                  setDictationError(null);
                }
                if (status === 'wrong') {
                  clearWrongState();
                }
              }}
              onKeyDown={(e) => {
                if (e.nativeEvent.isComposing) return;
                if (e.key === 'Enter' && canCheck) {
                  e.preventDefault();
                  handleCheck();
                }
              }}
              placeholder={t(UI_TEXT.typePlaceholder, lang)}
              disabled={status === 'correct'}
              autoComplete="off"
            />
            <button
              id="btn-voice-dictate"
              type="button"
              className={`voice-dictate-btn ${isDictating ? 'is-listening' : ''}`}
              disabled={!speechRecognitionSupported || status === 'correct'}
              aria-pressed={speechRecognitionSupported ? isDictating : undefined}
              aria-label={
                !speechRecognitionSupported
                  ? t(UI_TEXT.voiceUnsupportedTooltip, lang)
                  : isDictating
                    ? t(UI_TEXT.ariaVoiceStop, lang)
                    : t(UI_TEXT.ariaVoiceDictate, lang)
              }
              title={
                !speechRecognitionSupported
                  ? t(UI_TEXT.voiceUnsupportedTooltip, lang)
                  : isDictating
                    ? t(UI_TEXT.voiceDictateListening, lang)
                    : t(UI_TEXT.voiceDictate, lang)
              }
              onClick={handleToggleDictation}
            >
              {!speechRecognitionSupported ? (
                <MicOff size={16} aria-hidden="true" />
              ) : isDictating ? (
                <Square size={12} fill="currentColor" aria-hidden="true" />
              ) : (
                <Mic size={16} aria-hidden="true" />
              )}
            </button>
          </div>
          {isDictating && (
            <div className="voice-dictate-status" role="status" aria-live="polite">
              <span className="voice-listening-dot" aria-hidden="true" />
              <span>{t(UI_TEXT.voiceDictateListening, lang)}</span>
            </div>
          )}
          {!isDictating && dictationError && (
            <div
              className="voice-dictate-status is-error"
              role="status"
              aria-live="polite"
            >
              <span>{getVoiceErrorMessage(dictationError, lang)}</span>
              <button
                type="button"
                className="voice-result-icon-btn"
                onClick={() => setDictationError(null)}
                aria-label={t(UI_TEXT.voiceDismiss, lang)}
              >
                <X size={11} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <>
          <div
            ref={trayRef}
            data-vaul-no-drag=""
            className={`sentence-tray ${selectedTiles.length > 0 ? 'has-items' : ''} ${
              isTrayEditable ? 'is-editable' : ''
            } ${activeDrag ? 'is-drag-active' : ''} ${
              activeDrag && dragDropIndex !== null ? 'is-drag-over' : ''
            } ${
              status === 'correct'
                ? 'is-correct'
                : status === 'wrong'
                  ? 'is-wrong'
                  : ''
            }`}
            onClick={(e) => {
              if (e.target === e.currentTarget && insertIndex !== null) {
                setInsertIndex(null);
              }
            }}
          >
            {selectedTiles.length === 0 ? (
              <span className="tray-placeholder">
                {t(UI_TEXT.trayPlaceholder, lang)}
              </span>
            ) : (
              selectedTiles.map((tile, idx) => {
                const tileStatus =
                  status === 'wrong' ? diagnosis?.tileStatuses?.[idx] : undefined;
                const statusClass =
                  tileStatus === 'correct'
                    ? 'is-tile-correct'
                    : tileStatus === 'misplaced'
                      ? 'is-tile-misplaced'
                      : tileStatus === 'extra'
                        ? 'is-tile-extra'
                        : '';
                const statusGlyph =
                  tileStatus === 'correct'
                    ? '✓'
                    : tileStatus === 'misplaced'
                      ? '⇄'
                      : tileStatus === 'extra'
                        ? '×'
                        : null;
                const isDraggingThis =
                  activeDrag?.source === 'tray' &&
                  activeDrag.tileId === tile.id;
                const glossTitle =
                  showGlossesOnTiles && tile.gloss ? t(tile.gloss, lang) : '';
                const tileTitle = isTrayEditable
                  ? glossTitle
                    ? `${glossTitle} — ${t(UI_TEXT.ariaTrayTileMoveHint, lang)}`
                    : t(UI_TEXT.ariaTrayTileMoveHint, lang)
                  : glossTitle || undefined;

                return (
                  <React.Fragment key={tile.id}>
                    {isTrayEditable && idx === 0 && renderTraySlot(0)}
                    <button
                      ref={(el) => {
                        if (el) {
                          trayTileRefs.current.set(tile.id, el);
                        } else {
                          trayTileRefs.current.delete(tile.id);
                        }
                      }}
                      type="button"
                      draggable={false}
                      data-tray-tile-id={tile.id}
                      data-tray-tile-index={idx}
                      data-tile-status={tileStatus}
                      className={`word-tile is-in-tray ${
                        isTrayEditable ? 'is-reorderable' : ''
                      } ${isDraggingThis ? 'is-dragging' : ''} ${
                        answerMode === 'clean-tiles'
                          ? 'is-clean'
                          : `role-${tile.role}`
                      } ${statusClass}`}
                      onDragStart={(e) => e.preventDefault()}
                      onPointerDown={(e) =>
                        handleTilePointerDown(e, 'tray', tile.id, idx)
                      }
                      onKeyDown={(e) => handleTrayTileKeyDown(e, tile.id, idx)}
                      onClick={() => handleRemoveFromTray(tile.id)}
                      title={tileTitle}
                      aria-description={
                        isTrayEditable
                          ? t(UI_TEXT.ariaTrayTileMoveHint, lang)
                          : undefined
                      }
                    >
                      <JpText
                        phrase={tile.jp}
                        scriptLevel={scriptLevel}
                        interactiveKanji={false}
                      />
                      {statusGlyph && tileStatus ? (
                        <span
                          className={`tile-status-badge is-${tileStatus}`}
                          aria-hidden="true"
                        >
                          {statusGlyph}
                        </span>
                      ) : (
                        isTrayEditable &&
                        !isDraggingThis && (
                          <span
                            className="tile-remove-cue"
                            aria-hidden="true"
                          >
                            ×
                          </span>
                        )
                      )}
                    </button>
                    {isTrayEditable && renderTraySlot(idx + 1)}
                  </React.Fragment>
                );
              })
            )}
          </div>

          {isTrayEditable && (
            <div className="tray-helper-row">
              {insertIndex !== null ? (
                <div className="tray-insert-status" role="status" aria-live="polite">
                  <span className="tray-insert-badge">
                    <span className="tray-insert-dot" aria-hidden="true" />
                    {insertIndex === 0
                      ? t(UI_TEXT.trayInsertAtStart, lang)
                      : t(UI_TEXT.trayInsertAtPos, lang).replace(
                          '{n}',
                          String(insertIndex + 1)
                        )}
                  </span>
                  <button
                    type="button"
                    className="tray-insert-reset"
                    onClick={() => setInsertIndex(null)}
                  >
                    {t(UI_TEXT.trayInsertEndAction, lang)}
                    <X size={11} aria-hidden="true" />
                  </button>
                </div>
              ) : (
                <p className="tray-reorder-hint">
                  {t(UI_TEXT.trayReorderHint, lang)}
                </p>
              )}
            </div>
          )}

          <div className="tile-bank" data-vaul-no-drag="">
            {shuffledTiles.map((tile) => {
              const isUsed = selectedIds.includes(tile.id);
              const isDraggingThis =
                activeDrag?.source === 'bank' && activeDrag.tileId === tile.id;
              return (
                <button
                  key={tile.id}
                  type="button"
                  draggable={false}
                  disabled={isUsed || status === 'correct'}
                  className={`word-tile ${
                    !isUsed && status !== 'correct' ? 'is-bank-draggable' : ''
                  } ${isUsed ? 'is-used' : ''} ${
                    isDraggingThis ? 'is-dragging' : ''
                  } ${
                    answerMode === 'clean-tiles'
                      ? 'is-clean'
                      : `role-${tile.role}`
                  }`}
                  onDragStart={(e) => e.preventDefault()}
                  onPointerDown={(e) =>
                    handleTilePointerDown(e, 'bank', tile.id, null)
                  }
                  onClick={() => handleTilePick(tile.id)}
                >
                  <JpText
                    phrase={tile.jp}
                    scriptLevel={scriptLevel}
                    interactiveKanji={false}
                  />
                  {showGlossesOnTiles && tile.gloss && (
                    <span className="word-tile-gloss">
                      {t(tile.gloss, lang)}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {activeDrag &&
            draggedTile &&
            typeof document !== 'undefined' &&
            createPortal(
              <div
                ref={ghostRef}
                className={`word-tile is-drag-ghost ${
                  activeDrag.source === 'tray' ? 'is-in-tray' : ''
                } ${
                  answerMode === 'clean-tiles'
                    ? 'is-clean'
                    : `role-${draggedTile.role}`
                }`}
                style={{
                  minWidth: activeDrag.width,
                  transform: `translate3d(${activeDrag.initialX}px, ${activeDrag.initialY}px, 0) scale(1.05) rotate(-1deg)`,
                }}
                aria-hidden="true"
              >
                <JpText
                  phrase={draggedTile.jp}
                  scriptLevel={scriptLevel}
                  interactiveKanji={false}
                />
                {activeDrag.source === 'bank' &&
                  showGlossesOnTiles &&
                  draggedTile.gloss && (
                    <span className="word-tile-gloss">
                      {t(draggedTile.gloss, lang)}
                    </span>
                  )}
              </div>,
              document.body
            )}

          {answerMode === 'tiles' && (
            <div className="role-legend role-legend-inline" aria-hidden="true">
              <span className="legend-item">
                <span
                  className="legend-swatch"
                  style={{ background: 'var(--indigo)' }}
                />
                {t(UI_TEXT.legendNoun, lang)}
              </span>
              <span className="legend-item">
                <span
                  className="legend-swatch"
                  style={{ background: 'var(--vermilion)' }}
                />
                {t(UI_TEXT.legendParticle, lang)}
              </span>
              <span className="legend-item">
                <span
                  className="legend-swatch"
                  style={{ background: 'var(--matcha)' }}
                />
                {t(UI_TEXT.legendVerb, lang)}
              </span>
              <span className="legend-item">
                <span
                  className="legend-swatch"
                  style={{ background: 'var(--ochre)' }}
                />
                {t(UI_TEXT.legendDesire, lang)}
              </span>
              <span className="legend-item">
                <span
                  className="legend-swatch"
                  style={{ background: 'var(--plum)' }}
                />
                {t(UI_TEXT.legendTime, lang)}
              </span>
            </div>
          )}
        </>
      )}

      <div className="challenge-actions">
        <div className="action-group" style={{ gap: 4 }}>
          {status !== 'correct' && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={handleClear}
              disabled={selectedIds.length === 0 && !typedInput}
            >
              <RotateCcw size={13} />
              {t(UI_TEXT.clearTray, lang)}
            </button>
          )}
          {status !== 'correct' && (
            <button
              type="button"
              className={`btn btn-ghost btn-sm ${showHint ? 'is-toggled' : ''}`}
              aria-pressed={showHint}
              onClick={handleToggleHint}
            >
              <HelpCircle size={13} />
              {showHint ? t(UI_TEXT.hideHint, lang) : t(UI_TEXT.showHint, lang)}
            </button>
          )}
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            aria-pressed={isSavedInSrs}
            onClick={() => onToggleSaveSrs(challenge, false)}
          >
            {isSavedInSrs ? (
              <>
                <BookmarkCheck size={13} color="var(--matcha)" />
                {t(UI_TEXT.savedInNotebook, lang)}
              </>
            ) : (
              <>
                <Bookmark size={13} />
                {t(UI_TEXT.saveToNotebook, lang)}
              </>
            )}
          </button>
          {onSkip && status !== 'correct' && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={onSkip}
            >
              {t(UI_TEXT.skipQuestion, lang)}
            </button>
          )}
        </div>

        <div className="action-group">
          {status === 'correct' ? (
            <button
              id="btn-continue-challenge"
              type="button"
              className="btn btn-success"
              onClick={onNext}
            >
              {nextLabel || t(UI_TEXT.nextStep, lang)}
              <ArrowRight size={15} />
            </button>
          ) : (
            <button
              id="btn-check-answer"
              type="button"
              className="btn btn-primary"
              onClick={handleCheck}
              disabled={!canCheck}
            >
              {t(UI_TEXT.checkAnswer, lang)}
            </button>
          )}
        </div>
      </div>

      {showHint && status !== 'correct' && (
        <div className="feedback-banner is-hint">
          <p className="feedback-note" style={{ marginTop: 0 }}>
            <strong>{t(UI_TEXT.showHint, lang)}:</strong>{' '}
            {t(challenge.grammarNote, lang)}
          </p>
        </div>
      )}

      {status === 'wrong' && diagnosis && (
        <div className="feedback-banner is-wrong">
          <div className="feedback-header">
            <span className="feedback-title">
              <XCircle size={16} />
              {diagnosis.headline}
            </span>
          </div>

          {answerMode !== 'type' &&
            diagnosis.tileStatuses &&
            (() => {
              const items: Array<{
                key: string;
                className: string;
                glyph: string;
                label: string;
              }> = [];
              if (diagnosis.tileStatuses.includes('correct')) {
                items.push({
                  key: 'correct',
                  className: 'is-correct',
                  glyph: '✓',
                  label: t(UI_TEXT.diagKeyCorrect, lang),
                });
              }
              if (diagnosis.tileStatuses.includes('misplaced')) {
                items.push({
                  key: 'misplaced',
                  className: 'is-misplaced',
                  glyph: '⇄',
                  label: t(UI_TEXT.diagKeyMisplaced, lang),
                });
              }
              if (diagnosis.tileStatuses.includes('extra')) {
                items.push({
                  key: 'extra',
                  className: 'is-extra',
                  glyph: '×',
                  label: t(UI_TEXT.diagKeyExtra, lang),
                });
              }
              if (
                diagnosis.missingSlotIndices &&
                diagnosis.missingSlotIndices.length > 0
              ) {
                items.push({
                  key: 'missing',
                  className: 'is-missing',
                  glyph: '+',
                  label: t(UI_TEXT.diagKeyMissing, lang),
                });
              }
              if (items.length === 0) return null;
              return (
                <div className="diag-tile-key" aria-hidden="true">
                  {items.map((item, idx) => (
                    <React.Fragment key={item.key}>
                      {idx > 0 && <span className="diag-key-sep">·</span>}
                      <span className={`diag-key-item ${item.className}`}>
                        <span className="diag-key-dot">{item.glyph}</span>
                        {item.label}
                      </span>
                    </React.Fragment>
                  ))}
                </div>
              );
            })()}

          {answerMode === 'type' && diagnosis.typedDiff && (
            <div className="typed-diff-preview">
              <span className="typed-diff-label">
                {t(UI_TEXT.yourAnswerLabel, lang)}
              </span>
              <span className="typed-diff-value">
                {diagnosis.typedDiff.matchingPrefix && (
                  <span className="typed-diff-match">
                    {diagnosis.typedDiff.matchingPrefix}
                  </span>
                )}
                {diagnosis.typedDiff.divergingPart ? (
                  <span className="typed-diff-miss">
                    {diagnosis.typedDiff.divergingPart}
                  </span>
                ) : (
                  <span className="typed-diff-ellipsis" aria-hidden="true">
                    …
                  </span>
                )}
              </span>
            </div>
          )}

          <ul className="diagnosis-reasons">
            {diagnosis.reasons.map((reason, idx) => (
              <li key={idx}>{reason}</li>
            ))}
          </ul>

          <div className="feedback-wrong-footer">
            <button
              type="button"
              className={`reveal-answer-btn ${revealedAnswer ? 'is-open' : ''}`}
              aria-expanded={revealedAnswer}
              onClick={() => setRevealedAnswer((prev) => !prev)}
            >
              {revealedAnswer ? <EyeOff size={13} /> : <Eye size={13} />}
              {revealedAnswer
                ? t(UI_TEXT.hideAnswerBanner, lang)
                : t(UI_TEXT.showAnswer, lang)}
            </button>
          </div>

          {revealedAnswer && (
            <div className="revealed-answer-box">
              <div className="revealed-answer-header">
                <span className="revealed-answer-label">
                  {t(UI_TEXT.correctAnswerLabel, lang)}
                </span>
                <button
                  type="button"
                  className="audio-btn"
                  aria-label={t(UI_TEXT.ariaListen, lang)}
                  onClick={() =>
                    speakJapanese(challenge.solution, {
                      slow: slowAudio,
                      enabled: true,
                    })
                  }
                >
                  <Volume2 size={13} />
                  {t(UI_TEXT.listen, lang)}
                </button>
              </div>
              <div className="feedback-solution">
                <JpText phrase={challenge.solution} scriptLevel={scriptLevel} />
              </div>
              <p className="feedback-note">{t(challenge.grammarNote, lang)}</p>
            </div>
          )}
        </div>
      )}

      {status === 'correct' && (
        <div className="feedback-banner is-correct">
          <div className="feedback-header">
            <span className="feedback-title">
              <CheckCircle2 size={17} />
              {t(UI_TEXT.correctTitle, lang)}
            </span>
            <div className="action-group" style={{ gap: 6 }}>
              <button
                type="button"
                className="audio-btn"
                aria-label={t(UI_TEXT.ariaListen, lang)}
                onClick={() =>
                  speakJapanese(challenge.solution, {
                    slow: slowAudio,
                    enabled: true,
                  })
                }
              >
                <Volume2 size={13} aria-hidden="true" />
                {t(UI_TEXT.listen, lang)}
              </button>
              <VoicePracticeButton
                target={challenge.solution}
                lang={lang}
                scriptLevel={scriptLevel}
                slowAudio={slowAudio}
                resultContainer={voiceFeedbackSlot}
              />
              {earnedGoldHanko ? (
                <span className="hanko-stamp is-gold">
                  <Sparkles size={12} />
                  {t(UI_TEXT.goldHankoBadge, lang)}
                </span>
              ) : (
                <span className="hanko-stamp">合格 · OK</span>
              )}
            </div>
          </div>

          <div className="feedback-solution">
            <JpText phrase={challenge.solution} scriptLevel={scriptLevel} />
          </div>
          <div ref={setVoiceFeedbackSlot} className="feedback-voice-slot" />
          <p className="feedback-note">{t(challenge.grammarNote, lang)}</p>

          {earnedGoldHanko && (
            <p className="feedback-gold-note">
              {t(UI_TEXT.goldHankoEarned, lang)}
            </p>
          )}

          {!hideInlineReaction && challenge.successReaction && speaker && (
            <div className="reaction-strip">
              <img
                src={resolveAssetUrl(speaker.portraitUrl)}
                alt={speaker.name}
                className="reaction-avatar"
              />
              <div style={{ flex: 1 }}>
                <div
                  style={{
                    fontWeight: 600,
                    fontSize: '15px',
                    fontFamily: 'var(--font-jp)',
                  }}
                >
                  <JpText
                    phrase={challenge.successReaction.jp}
                    scriptLevel={scriptLevel}
                  />
                </div>
                <div
                  style={{ fontSize: '13px', color: 'var(--ink-secondary)' }}
                >
                  {t(challenge.successReaction.translation, lang)}
                </div>
              </div>
              <button
                type="button"
                className="audio-btn"
                aria-label={t(UI_TEXT.ariaListen, lang)}
                onClick={() =>
                  speakJapanese(challenge.successReaction!.jp, {
                    slow: slowAudio,
                    enabled: true,
                    voiceGender: speaker.id === 'kenji' ? 'male' : 'female',
                  })
                }
              >
                <Volume2 size={14} />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
