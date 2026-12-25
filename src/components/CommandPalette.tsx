import type { CSSProperties, FC, RefObject } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Dialog } from '@base-ui/react/dialog';
import { Command } from 'cmdk';
import { toast } from 'sonner';
import {
  BookOpen,
  Check,
  Compass,
  FileText,
  GraduationCap,
  Images,
  Languages,
  MessageCircle,
  NotebookPen,
  Plane,
  Search,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import type { EncounterScenario } from '../types/encounters';
import type {
  AppMode,
  ArcadeSubMode,
  BilingualText,
  ChapterId,
  ChapterModule,
  GrammarPattern,
  JpPhrase,
  Lang,
  ScriptLevel,
  UiStyle,
  VisualCard,
  VocabItem,
} from '../types/game';
import { ALL_CHAPTERS_LIST } from '../data/chapters';
import { ENCOUNTER_SCENARIOS } from '../data/encounters';
import {
  REAL_JP_EXPRESSIONS,
  type RealJpExpression,
  type RealJpRegister,
} from '../data/realJapanese';
import { VISUAL_CARDS } from '../data/visualCards';
import { UI_TEXT, t } from '../i18n/ui';
import { JpText } from './JpText';
import { RichTextJp } from './RichTextJp';
import {
  formatGrammarTag,
  inlineRubyToKana,
  stripInlineRuby,
  toPlainKanji,
} from '../utils/jpText';
import { speakJapanese } from '../utils/speech';
import { resolveAssetUrl } from '../utils/assets';

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  lang: Lang;
  scriptLevel: ScriptLevel;
  uiStyle: UiStyle;
  onUiStyleChange: (style: UiStyle) => void;
  audioEnabled: boolean;
  slowAudio: boolean;
  currentChapter: ChapterId;
  onSelectChapter: (chapter: ChapterId) => void;
  onJumpToGrammar: (chapter: ChapterId) => void;
  onJumpToVisualCard: (cardId: string) => void;
  onJumpToEncounter: (scenarioId: string) => void;
  onOpenRealJapanese: (phraseToSpeak?: JpPhrase) => void;
  onOpenVocabTrainer: () => void;
  onNavigateMode: (mode: AppMode, arcadeSubMode?: ArcadeSubMode) => void;
}

const SR_ONLY_STYLE: CSSProperties = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  padding: 0,
  margin: '-1px',
  overflow: 'hidden',
  clip: 'rect(0, 0, 0, 0)',
  whiteSpace: 'nowrap',
  border: 0,
};

const MAX_RESULTS_PER_GROUP = 12;
const EMPTY_CHAPTER_LIMIT = 5;
const EMPTY_ENCOUNTER_LIMIT = 3;
const EMPTY_REAL_JP_LIMIT = 3;
const EMPTY_GRAMMAR_LIMIT = 4;
const EMPTY_VOCAB_LIMIT = 6;
const EMPTY_VISUAL_LIMIT = 4;

/**
 * Normalizes multilingual & Japanese queries:
 * - NFKC full-width -> half-width normalization
 * - Accent/diacritic folding (so "camara" matches "cámara", "rapido" -> "rápido")
 * - Katakana -> Hiragana folding (so "カメラ" and "かめら" match interchangeably)
 * - Lowercasing & whitespace collapsing
 */
function normalizeSearchText(raw: string): string {
  const folded = raw
    .normalize('NFKC')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();

  let out = '';
  for (let i = 0; i < folded.length; i += 1) {
    const code = folded.charCodeAt(i);
    // Katakana ァ (0x30A1) .. ヶ (0x30F6) -> Hiragana ぁ (0x3041) .. ゖ (0x3096)
    if (code >= 0x30a1 && code <= 0x30f6) {
      out += String.fromCharCode(code - 0x60);
    } else {
      out += folded[i];
    }
  }

  return out.replace(/\s+/g, ' ').trim();
}

function toCompactSearchText(normalized: string): string {
  return normalized.replace(/[\s\-・·〜~「」()（）/]/g, '');
}

function toBilingualVariants(val: string | BilingualText): string[] {
  if (typeof val === 'string') return [val];
  return val.en === val.es ? [val.en] : [val.en, val.es];
}

function buildGrammarAliases(formula: string | BilingualText): string {
  const plain = toBilingualVariants(formula)
    .map((v) => stripInlineRuby(v))
    .join(' ');
  const aliases: string[] = [];
  if (plain.includes('て')) aliases.push('te', 'te-form', 'forma te');
  if (plain.includes('たい')) aliases.push('tai', 'want to');
  if (plain.includes('ほしい')) aliases.push('hoshii', 'want');
  if (plain.includes('ない')) aliases.push('nai', 'nai-form', 'forma nai');
  if (plain.includes('ます')) aliases.push('masu', 'masu-form');
  if (plain.includes('た形') || plain.includes('た ことが')) {
    aliases.push('ta', 'ta-form', 'forma ta');
  }
  if (plain.includes('辞書') || plain.includes('じしょ')) {
    aliases.push('jisho', 'dictionary');
  }
  if (plain.includes('たら')) aliases.push('tara', 'conditional');
  if (plain.includes('とき')) aliases.push('toki', 'when');
  return aliases.join(' ');
}

interface SearchFields {
  primary: string[];
  secondary: string[];
  chapterNumber?: ChapterId;
}

interface IndexedChapter {
  key: string;
  chapter: ChapterModule;
  fields: SearchFields;
}

interface IndexedVocab {
  key: string;
  chapter: ChapterId;
  item: VocabItem;
  fields: SearchFields;
}

interface IndexedGrammar {
  key: string;
  chapter: ChapterId;
  item: GrammarPattern;
  fields: SearchFields;
}

interface IndexedVisualCard {
  key: string;
  card: VisualCard;
  fields: SearchFields;
}

interface IndexedEncounter {
  key: string;
  scenario: EncounterScenario;
  fields: SearchFields;
}

interface IndexedRealJp {
  key: string;
  expr: RealJpExpression;
  fields: SearchFields;
}

interface QuickActionDef {
  key: string;
  id: AppMode;
  arcadeSubMode?: ArcadeSubMode;
  customAction?: 'real-jp' | 'vocab-trainer';
  labelKey:
    | 'navStory'
    | 'navVisual'
    | 'navTravel'
    | 'cmdkQuickRealJpLabel'
    | 'navArcade'
    | 'cmdkQuickScriptLabel'
    | 'cmdkQuickVocabTrainerLabel'
    | 'navNotebook';
  subKey:
    | 'cmdkQuickStorySub'
    | 'cmdkQuickVisualSub'
    | 'cmdkQuickTravelSub'
    | 'cmdkQuickRealJpSub'
    | 'cmdkQuickArcadeSub'
    | 'cmdkQuickScriptSub'
    | 'cmdkQuickVocabTrainerSub'
    | 'cmdkQuickNotebookSub';
  keywords: string[];
}

const QUICK_ACTIONS: QuickActionDef[] = [
  {
    key: 'story',
    id: 'story',
    labelKey: 'navStory',
    subKey: 'cmdkQuickStorySub',
    keywords: ['story', 'historia', 'tokyo', 'dialogue', 'dialogo', 'episode'],
  },
  {
    key: 'visual',
    id: 'visual',
    labelKey: 'navVisual',
    subKey: 'cmdkQuickVisualSub',
    keywords: [
      'visual',
      'match',
      'cards',
      'tarjetas',
      'flashcards',
      'flip',
      'vocabulario',
      'explorar',
      'girar',
    ],
  },
  {
    key: 'travel',
    id: 'travel',
    labelKey: 'navTravel',
    subKey: 'cmdkQuickTravelSub',
    keywords: [
      'travel',
      'viaje',
      'encounters',
      'encuentros',
      'situaciones',
      'dialogo',
      'cyoa',
      'roleplay',
      'izakaya',
      'konbini',
      'airport',
      'aeropuerto',
      'airplane',
      'avion',
      'approach',
    ],
  },
  {
    key: 'real-japanese',
    id: 'travel',
    customAction: 'real-jp',
    labelKey: 'cmdkQuickRealJpLabel',
    subKey: 'cmdkQuickRealJpSub',
    keywords: [
      'real',
      'japanese',
      'japones',
      'aizuchi',
      'connectors',
      'conectores',
      'reactions',
      'reacciones',
      'traditions',
      'tradicionales',
      'fiestas',
      'holidays',
      'casual',
      'formal',
      'register',
      'registro',
      'naruhodo',
      'なるほど',
      'sokka',
      'そっか',
      'teka',
      'てか',
      'kedo',
      'けど',
      'sorekara',
      'それから',
      'natural',
      'charla',
    ],
  },
  {
    key: 'arcade',
    id: 'arcade',
    labelKey: 'navArcade',
    subKey: 'cmdkQuickArcadeSub',
    keywords: [
      'arcade',
      'review',
      'repaso',
      'flashback',
      'stem',
      'forge',
      'verbos',
      'practica',
      'particle',
      'particulas',
      'contrarreloj',
      'blitz',
    ],
  },
  {
    key: 'script-practice',
    id: 'arcade',
    arcadeSubMode: 'script-practice',
    labelKey: 'cmdkQuickScriptLabel',
    subKey: 'cmdkQuickScriptSub',
    keywords: [
      'hiragana',
      'katakana',
      'kanji',
      'kana',
      'script',
      'escritura',
      'chart',
      'tabla',
      'n5',
      'gojuon',
      'dakuten',
      'yoon',
      'romaji',
      'trazos',
      'strokes',
    ],
  },
  {
    key: 'vocab-trainer',
    id: 'notebook',
    customAction: 'vocab-trainer',
    labelKey: 'cmdkQuickVocabTrainerLabel',
    subKey: 'cmdkQuickVocabTrainerSub',
    keywords: [
      'vocab',
      'vocabulary',
      'vocabulario',
      'trainer',
      'entrenador',
      'entrenar',
      'mnn',
      'minna',
      'words',
      'palabras',
      'quiz',
      'drill',
      'practica',
      'practice',
      'repaso',
    ],
  },
  {
    key: 'notebook',
    id: 'notebook',
    labelKey: 'navNotebook',
    subKey: 'cmdkQuickNotebookSub',
    keywords: [
      'notebook',
      'cuaderno',
      'srs',
      'grammar',
      'gramatica',
      'vocab',
      'dictionary',
      'diccionario',
    ],
  },
];

interface UiStyleActionDef {
  style: UiStyle;
  labelKey: 'cmdkUiStyleWoodblockLabel' | 'cmdkUiStyleKeycapLabel';
  subKey: 'cmdkUiStyleWoodblockSub' | 'cmdkUiStyleKeycapSub';
  toastKey: 'toastUiStyleWoodblock' | 'toastUiStyleKeycap';
  keywords: string[];
}

const UI_STYLE_ACTIONS: UiStyleActionDef[] = [
  {
    style: 'woodblock',
    labelKey: 'cmdkUiStyleWoodblockLabel',
    subKey: 'cmdkUiStyleWoodblockSub',
    toastKey: 'toastUiStyleWoodblock',
    keywords: [
      'woodblock',
      'xilografia',
      '0px',
      'sharp',
      'print',
      'stamp',
      'ink',
      'style',
      'estilo',
      'theme',
      'tema',
      'ui',
    ],
  },
  {
    style: 'keycap',
    labelKey: 'cmdkUiStyleKeycapLabel',
    subKey: 'cmdkUiStyleKeycapSub',
    toastKey: 'toastUiStyleKeycap',
    keywords: [
      'keycap',
      'tactile',
      'tecla',
      'tactil',
      'relieve',
      '6px',
      'square',
      'style',
      'estilo',
      'theme',
      'tema',
      'ui',
    ],
  },
];

// Precompute flat, normalized search indexes once at module load (~515 items total).
const INDEXED_CHAPTERS: IndexedChapter[] = ALL_CHAPTERS_LIST.map((ch) => ({
  key: `chapter-${ch.id}`,
  chapter: ch,
  fields: {
    chapterNumber: ch.id,
    primary: [
      String(ch.id),
      `ch ${ch.id}`,
      `ch.${ch.id}`,
      `cap ${ch.id}`,
      `cap.${ch.id}`,
      `chapter ${ch.id}`,
      `capitulo ${ch.id}`,
      normalizeSearchText(ch.title.en),
      normalizeSearchText(ch.title.es),
      ...toBilingualVariants(ch.keyPattern).flatMap((v) => [
        normalizeSearchText(stripInlineRuby(v)),
        normalizeSearchText(inlineRubyToKana(v)),
      ]),
    ],
    secondary: [
      normalizeSearchText(ch.grammarSummary.en),
      normalizeSearchText(ch.grammarSummary.es),
      normalizeSearchText(buildGrammarAliases(ch.keyPattern)),
    ],
  },
}));

const INDEXED_GRAMMAR: IndexedGrammar[] = ALL_CHAPTERS_LIST.flatMap((ch) =>
  ch.grammarPatterns.map((gp, idx) => ({
    key: `grammar-ch${ch.id}-${gp.id}-${idx}`,
    chapter: ch.id,
    item: gp,
    fields: {
      chapterNumber: ch.id,
      primary: [
        ...toBilingualVariants(gp.formula).flatMap((v) => [
          normalizeSearchText(stripInlineRuby(v)),
          normalizeSearchText(inlineRubyToKana(v)),
        ]),
        normalizeSearchText(gp.title.en),
        normalizeSearchText(gp.title.es),
        normalizeSearchText(buildGrammarAliases(gp.formula)),
      ],
      secondary: [
        String(ch.id),
        `ch ${ch.id}`,
        `cap ${ch.id}`,
        normalizeSearchText(gp.explanation.en),
        normalizeSearchText(gp.explanation.es),
        normalizeSearchText(gp.example.kana),
        normalizeSearchText(gp.example.romaji),
        normalizeSearchText(toPlainKanji(gp.example.ruby)),
        normalizeSearchText(gp.exampleTranslation.en),
        normalizeSearchText(gp.exampleTranslation.es),
      ],
    },
  }))
);

const INDEXED_VOCAB: IndexedVocab[] = ALL_CHAPTERS_LIST.flatMap((ch) =>
  ch.vocabList.map((item, idx) => ({
    key: `vocab-ch${ch.id}-${item.id}-${idx}`,
    chapter: ch.id,
    item,
    fields: {
      chapterNumber: ch.id,
      primary: [
        normalizeSearchText(item.meaning.en),
        normalizeSearchText(item.meaning.es),
        normalizeSearchText(item.jp.romaji),
        normalizeSearchText(item.jp.kana),
        normalizeSearchText(toPlainKanji(item.jp.ruby)),
      ],
      secondary: [
        String(ch.id),
        `ch ${ch.id}`,
        `cap ${ch.id}`,
        normalizeSearchText(item.tag.en),
        normalizeSearchText(item.tag.es),
      ],
    },
  }))
);

const INDEXED_VISUAL: IndexedVisualCard[] = VISUAL_CARDS.map((card, idx) => ({
  key: `visual-${card.id}-${idx}`,
  card,
  fields: {
    chapterNumber: card.chapter,
    primary: [
      normalizeSearchText(card.meaning.en),
      normalizeSearchText(card.meaning.es),
      normalizeSearchText(card.jp.romaji),
      normalizeSearchText(card.jp.kana),
      normalizeSearchText(toPlainKanji(card.jp.ruby)),
    ],
    secondary: [
      String(card.chapter),
      `ch ${card.chapter}`,
      `cap ${card.chapter}`,
      card.category,
      normalizeSearchText(card.exampleTranslation.en),
      normalizeSearchText(card.exampleTranslation.es),
      normalizeSearchText(card.example.romaji),
    ],
  },
}));

const INDEXED_ENCOUNTERS: IndexedEncounter[] = [...ENCOUNTER_SCENARIOS]
  .sort((a, b) => a.order - b.order)
  .map((scenario) => ({
    key: `encounter-${scenario.id}`,
    scenario,
    fields: {
      primary: [
        normalizeSearchText(scenario.title.en),
        normalizeSearchText(scenario.title.es),
        normalizeSearchText(scenario.titleJp.kana),
        normalizeSearchText(scenario.titleJp.romaji),
        normalizeSearchText(toPlainKanji(scenario.titleJp.ruby)),
        normalizeSearchText(scenario.location.en),
        normalizeSearchText(scenario.location.es),
        normalizeSearchText(scenario.npc.name),
      ],
      secondary: [
        normalizeSearchText(scenario.id),
        normalizeSearchText(scenario.tagline.en),
        normalizeSearchText(scenario.tagline.es),
        normalizeSearchText(scenario.npc.role.en),
        normalizeSearchText(scenario.npc.role.es),
        normalizeSearchText(scenario.npc.nameJp.kana),
        normalizeSearchText(scenario.npc.nameJp.romaji),
        scenario.category,
        scenario.difficulty,
        'travel',
        'viaje',
      ],
    },
  }));

function getRealJpCategorySynonyms(category: RealJpExpression['category']): string[] {
  switch (category) {
    case 'reactions':
      return ['reactions', 'reacciones', 'aizuchi', '相槌'];
    case 'connectors':
      return ['connectors', 'conectores', 'transitions', 'charla'];
    case 'traditions':
      return ['traditions', 'tradiciones', 'tradicionales', 'holidays', 'fiestas', 'festivos', 'seasonal'];
  }
}

function getRealJpRegisterSynonyms(register: RealJpRegister): string[] {
  switch (register) {
    case 'formal':
      return ['formal', 'keigo', 'polite', 'cortes'];
    case 'everyday':
      return ['everyday', 'cotidiano', 'daily', 'diario'];
    case 'casual':
      return ['casual', 'friends', 'amigos', 'informal'];
  }
}

const INDEXED_REAL_JP: IndexedRealJp[] = REAL_JP_EXPRESSIONS.map((expr) => ({
  key: `realjp-${expr.id}`,
  expr,
  fields: {
    primary: [
      normalizeSearchText(expr.jp.kana),
      normalizeSearchText(expr.jp.romaji),
      normalizeSearchText(toPlainKanji(expr.jp.ruby)),
      normalizeSearchText(expr.meaning.en),
      normalizeSearchText(expr.meaning.es),
    ],
    secondary: [
      ...getRealJpCategorySynonyms(expr.category),
      ...getRealJpRegisterSynonyms(expr.register),
      normalizeSearchText(expr.usageNote.en),
      normalizeSearchText(expr.usageNote.es),
      normalizeSearchText(expr.example.jp.kana),
      normalizeSearchText(expr.example.jp.romaji),
      normalizeSearchText(expr.example.translation.en),
      normalizeSearchText(expr.example.translation.es),
      'real japanese',
      'japones real',
    ],
  },
}));

const EMPTY_REAL_JP_DEFAULTS: IndexedRealJp[] = (() => {
  const picks: IndexedRealJp[] = [];
  for (const cat of ['reactions', 'connectors', 'traditions'] as const) {
    const first = INDEXED_REAL_JP.find((entry) => entry.expr.category === cat);
    if (first) picks.push(first);
  }
  return picks.slice(0, EMPTY_REAL_JP_LIMIT);
})();

function formatRealJpRegisterBadge(register: RealJpRegister, lang: Lang): string {
  switch (register) {
    case 'formal':
      return t(UI_TEXT.cmdkRealJpRegFormal, lang);
    case 'everyday':
      return t(UI_TEXT.cmdkRealJpRegEveryday, lang);
    case 'casual':
      return t(UI_TEXT.cmdkRealJpRegCasual, lang);
  }
}

/**
 * Scores an indexed entry against normalized query tokens.
 * Returns 0 if any token fails to match; otherwise returns a weighted score
 * prioritizing exact/prefix hits and items within `1..currentChapter`.
 */
function scoreEntry(
  fields: SearchFields,
  tokens: string[],
  compactQuery: string,
  currentChapter: ChapterId
): number {
  let score = 0;

  for (const token of tokens) {
    let bestTokenScore = 0;
    const compactToken = toCompactSearchText(token);

    for (const field of fields.primary) {
      if (!field) continue;
      if (field === token) {
        bestTokenScore = Math.max(bestTokenScore, 120);
        break;
      }
      if (field.startsWith(token)) {
        bestTokenScore = Math.max(bestTokenScore, 80);
      } else if (field.includes(token)) {
        bestTokenScore = Math.max(bestTokenScore, 50);
      } else if (
        compactToken.length >= 2 &&
        toCompactSearchText(field).includes(compactToken)
      ) {
        bestTokenScore = Math.max(bestTokenScore, 42);
      }
    }

    if (bestTokenScore === 0) {
      for (const field of fields.secondary) {
        if (!field) continue;
        if (field === token) {
          bestTokenScore = Math.max(bestTokenScore, 40);
        } else if (field.includes(token)) {
          bestTokenScore = Math.max(bestTokenScore, 24);
        } else if (
          compactToken.length >= 2 &&
          toCompactSearchText(field).includes(compactToken)
        ) {
          bestTokenScore = Math.max(bestTokenScore, 20);
        }
      }
    }

    if (bestTokenScore === 0) {
      return 0;
    }
    score += bestTokenScore;
  }

  // Exact full-query match bonus on primary fields
  if (compactQuery.length >= 2) {
    for (const field of fields.primary) {
      if (toCompactSearchText(field) === compactQuery) {
        score += 40;
        break;
      }
    }
  }

  // "Your Class First" priority boost for chapters 1..currentChapter
  if (fields.chapterNumber !== undefined) {
    if (fields.chapterNumber === currentChapter) {
      score += 30;
    } else if (fields.chapterNumber < currentChapter) {
      score += 18;
    }
  }

  return score;
}

function formatChapterBadge(chapter: ChapterId, lang: Lang): string {
  return lang === 'es' ? `Cap. ${chapter}` : `Ch. ${chapter}`;
}

function renderQuickIcon(action: QuickActionDef) {
  if (action.customAction === 'real-jp') {
    return <MessageCircle size={16} aria-hidden="true" />;
  }
  if (action.customAction === 'vocab-trainer') {
    return <GraduationCap size={16} aria-hidden="true" />;
  }
  if (action.arcadeSubMode === 'script-practice') {
    return <Languages size={16} aria-hidden="true" />;
  }
  switch (action.id) {
    case 'story':
      return <BookOpen size={16} aria-hidden="true" />;
    case 'visual':
      return <Images size={16} aria-hidden="true" />;
    case 'travel':
      return <Plane size={16} aria-hidden="true" />;
    case 'arcade':
      return <Sparkles size={16} aria-hidden="true" />;
    case 'notebook':
      return <NotebookPen size={16} aria-hidden="true" />;
  }
}

interface CommandPaletteBodyProps {
  lang: Lang;
  scriptLevel: ScriptLevel;
  uiStyle: UiStyle;
  onUiStyleChange: (style: UiStyle) => void;
  slowAudio: boolean;
  currentChapter: ChapterId;
  inputRef: RefObject<HTMLInputElement | null>;
  onClose: () => void;
  onSelectChapter: (chapter: ChapterId) => void;
  onJumpToGrammar: (chapter: ChapterId) => void;
  onJumpToVisualCard: (cardId: string) => void;
  onJumpToEncounter: (scenarioId: string) => void;
  onOpenRealJapanese: (phraseToSpeak?: JpPhrase) => void;
  onOpenVocabTrainer: () => void;
  onNavigateMode: (mode: AppMode, arcadeSubMode?: ArcadeSubMode) => void;
}

const CommandPaletteBody: FC<CommandPaletteBodyProps> = ({
  lang,
  scriptLevel,
  uiStyle,
  onUiStyleChange,
  slowAudio,
  currentChapter,
  inputRef,
  onClose,
  onSelectChapter,
  onJumpToGrammar,
  onJumpToVisualCard,
  onJumpToEncounter,
  onOpenRealJapanese,
  onOpenVocabTrainer,
  onNavigateMode,
}) => {
  const [query, setQuery] = useState('');
  const [selectedVocab, setSelectedVocab] = useState<IndexedVocab | null>(null);

  const normalizedQuery = useMemo(() => normalizeSearchText(query), [query]);
  const tokens = useMemo(
    () => (normalizedQuery ? normalizedQuery.split(' ').filter(Boolean) : []),
    [normalizedQuery]
  );
  const compactQuery = useMemo(
    () => toCompactSearchText(normalizedQuery),
    [normalizedQuery]
  );

  const isEmptyQuery = tokens.length === 0;

  const quickActionResults = useMemo(() => {
    if (isEmptyQuery) return QUICK_ACTIONS;
    return QUICK_ACTIONS.map((action, index) => {
      const labels = [
        normalizeSearchText(UI_TEXT[action.labelKey].en),
        normalizeSearchText(UI_TEXT[action.labelKey].es),
      ];
      const subs = [
        normalizeSearchText(UI_TEXT[action.subKey].en),
        normalizeSearchText(UI_TEXT[action.subKey].es),
      ];
      const keywords = action.keywords;
      const allSearchable = [...labels, ...subs, ...keywords];
      if (!tokens.every((tok) => allSearchable.some((s) => s.includes(tok)))) {
        return null;
      }

      let score = 0;
      for (const tok of tokens) {
        if (
          labels.some((s) => s === tok) ||
          keywords.some((s) => s === tok)
        ) {
          score += 120;
        } else if (
          labels.some((s) => s.startsWith(tok)) ||
          keywords.some((s) => s.startsWith(tok))
        ) {
          score += 80;
        } else if (
          labels.some((s) => s.includes(tok)) ||
          keywords.some((s) => s.includes(tok))
        ) {
          score += 45;
        } else if (subs.some((s) => s.includes(tok))) {
          score += 15;
        }
      }

      return { action, score, index };
    })
      .filter((r): r is NonNullable<typeof r> => r !== null)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .map((r) => r.action);
  }, [isEmptyQuery, tokens]);

  const uiStyleActionResults = useMemo(() => {
    if (isEmptyQuery) return UI_STYLE_ACTIONS;
    return UI_STYLE_ACTIONS.filter((action) => {
      const searchable = [
        normalizeSearchText(UI_TEXT[action.labelKey].en),
        normalizeSearchText(UI_TEXT[action.labelKey].es),
        normalizeSearchText(UI_TEXT[action.subKey].en),
        normalizeSearchText(UI_TEXT[action.subKey].es),
        ...action.keywords,
      ];
      return tokens.every((tok) => searchable.some((s) => s.includes(tok)));
    });
  }, [isEmptyQuery, tokens]);

  const chapterResults = useMemo(() => {
    if (isEmptyQuery) {
      // Show currentChapter first, followed by nearest neighboring chapters
      return [...INDEXED_CHAPTERS]
        .sort((a, b) => {
          const distA = Math.abs(a.chapter.id - currentChapter);
          const distB = Math.abs(b.chapter.id - currentChapter);
          if (distA !== distB) return distA - distB;
          // Prefer earlier/in-class chapter when equidistant
          return a.chapter.id - b.chapter.id;
        })
        .slice(0, EMPTY_CHAPTER_LIMIT);
    }

    return INDEXED_CHAPTERS.map((entry) => ({
      entry,
      score: scoreEntry(entry.fields, tokens, compactQuery, currentChapter),
    }))
      .filter((r) => r.score > 0)
      .sort(
        (a, b) =>
          b.score - a.score || a.entry.chapter.id - b.entry.chapter.id
      )
      .slice(0, MAX_RESULTS_PER_GROUP)
      .map((r) => r.entry);
  }, [isEmptyQuery, tokens, compactQuery, currentChapter]);

  const grammarResults = useMemo(() => {
    if (isEmptyQuery) {
      return INDEXED_GRAMMAR.filter((g) => g.chapter === currentChapter).slice(
        0,
        EMPTY_GRAMMAR_LIMIT
      );
    }

    return INDEXED_GRAMMAR.map((entry) => ({
      entry,
      score: scoreEntry(entry.fields, tokens, compactQuery, currentChapter),
    }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || a.entry.chapter - b.entry.chapter)
      .slice(0, MAX_RESULTS_PER_GROUP)
      .map((r) => r.entry);
  }, [isEmptyQuery, tokens, compactQuery, currentChapter]);

  const vocabResults = useMemo(() => {
    if (isEmptyQuery) {
      return INDEXED_VOCAB.filter((v) => v.chapter === currentChapter).slice(
        0,
        EMPTY_VOCAB_LIMIT
      );
    }

    return INDEXED_VOCAB.map((entry) => ({
      entry,
      score: scoreEntry(entry.fields, tokens, compactQuery, currentChapter),
    }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || a.entry.chapter - b.entry.chapter)
      .slice(0, MAX_RESULTS_PER_GROUP)
      .map((r) => r.entry);
  }, [isEmptyQuery, tokens, compactQuery, currentChapter]);

  const visualResults = useMemo(() => {
    if (isEmptyQuery) {
      const inClass = INDEXED_VISUAL.filter(
        (v) => v.card.chapter <= currentChapter
      ).sort((a, b) => b.card.chapter - a.card.chapter);
      if (inClass.length >= EMPTY_VISUAL_LIMIT) {
        return inClass.slice(0, EMPTY_VISUAL_LIMIT);
      }
      const rest = INDEXED_VISUAL.filter((v) => v.card.chapter > currentChapter);
      return [...inClass, ...rest].slice(0, EMPTY_VISUAL_LIMIT);
    }

    return INDEXED_VISUAL.map((entry) => ({
      entry,
      score: scoreEntry(entry.fields, tokens, compactQuery, currentChapter),
    }))
      .filter((r) => r.score > 0)
      .sort(
        (a, b) => b.score - a.score || a.entry.card.chapter - b.entry.card.chapter
      )
      .slice(0, MAX_RESULTS_PER_GROUP)
      .map((r) => r.entry);
  }, [isEmptyQuery, tokens, compactQuery, currentChapter]);

  const encounterResults = useMemo(() => {
    if (isEmptyQuery) {
      return INDEXED_ENCOUNTERS.slice(0, EMPTY_ENCOUNTER_LIMIT);
    }

    return INDEXED_ENCOUNTERS.map((entry) => ({
      entry,
      score: scoreEntry(entry.fields, tokens, compactQuery, currentChapter),
    }))
      .filter((r) => r.score > 0)
      .sort(
        (a, b) =>
          b.score - a.score || a.entry.scenario.order - b.entry.scenario.order
      )
      .slice(0, MAX_RESULTS_PER_GROUP)
      .map((r) => r.entry);
  }, [isEmptyQuery, tokens, compactQuery, currentChapter]);

  const realJpResults = useMemo(() => {
    if (isEmptyQuery) {
      return EMPTY_REAL_JP_DEFAULTS;
    }

    return INDEXED_REAL_JP.map((entry, idx) => ({
      entry,
      idx,
      score: scoreEntry(entry.fields, tokens, compactQuery, currentChapter),
    }))
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || a.idx - b.idx)
      .slice(0, MAX_RESULTS_PER_GROUP)
      .map((r) => r.entry);
  }, [isEmptyQuery, tokens, compactQuery, currentChapter]);

  const hasAnyResults =
    quickActionResults.length > 0 ||
    uiStyleActionResults.length > 0 ||
    encounterResults.length > 0 ||
    realJpResults.length > 0 ||
    chapterResults.length > 0 ||
    grammarResults.length > 0 ||
    vocabResults.length > 0 ||
    visualResults.length > 0;

  const handleQueryChange = (nextQuery: string) => {
    setQuery(nextQuery);
    setSelectedVocab(null);
  };

  const handleSelectVocab = (entry: IndexedVocab) => {
    setSelectedVocab(entry);
    speakJapanese(entry.item.jp, {
      slow: slowAudio,
      enabled: true,
    });
  };

  const footerScopeText = t(UI_TEXT.cmdkFooterScope, lang).replace(
    '{n}',
    String(currentChapter)
  );

  return (
    <Command
      className="cmdk-root"
      label={t(UI_TEXT.cmdkTitle, lang)}
      shouldFilter={false}
      loop
    >
      <div className="cmdk-input-row">
        <Search size={18} className="cmdk-search-icon" aria-hidden="true" />
        <Command.Input
          ref={inputRef}
          value={query}
          onValueChange={handleQueryChange}
          placeholder={t(UI_TEXT.cmdkPlaceholder, lang)}
          className="cmdk-input"
          autoComplete="off"
          autoCorrect="off"
          spellCheck={false}
        />
        {query ? (
          <button
            type="button"
            className="cmdk-clear-btn"
            onClick={() => {
              handleQueryChange('');
              inputRef.current?.focus();
            }}
            aria-label={t(UI_TEXT.clearTray, lang)}
          >
            <X size={15} aria-hidden="true" />
          </button>
        ) : (
          <kbd className="cmdk-kbd">Esc</kbd>
        )}
      </div>

      <Command.List className="cmdk-list" label={t(UI_TEXT.cmdkTitle, lang)}>
        {!hasAnyResults ? (
          <div className="cmdk-empty" role="status">
            {t(UI_TEXT.cmdkEmpty, lang)}
          </div>
        ) : null}

        {quickActionResults.length > 0 || uiStyleActionResults.length > 0 ? (
          <Command.Group
            heading={t(UI_TEXT.cmdkGroupQuick, lang)}
            className="cmdk-group"
          >
            {quickActionResults.map((action) => (
              <Command.Item
                key={`quick-${action.key}`}
                value={`quick-${action.key}`}
                className="cmdk-item"
                onSelect={() => {
                  if (action.customAction === 'real-jp') {
                    onOpenRealJapanese();
                  } else if (action.customAction === 'vocab-trainer') {
                    onOpenVocabTrainer();
                  } else {
                    onNavigateMode(action.id, action.arcadeSubMode);
                  }
                  onClose();
                }}
              >
                <span className="cmdk-item-icon">
                  {renderQuickIcon(action)}
                </span>
                <span className="cmdk-item-text">
                  <span className="cmdk-item-main">
                    {t(UI_TEXT[action.labelKey], lang)}
                  </span>
                  <span className="cmdk-item-sub">
                    {t(UI_TEXT[action.subKey], lang)}
                  </span>
                </span>
              </Command.Item>
            ))}

            {uiStyleActionResults.map((action) => {
              const isActive = uiStyle === action.style;
              return (
                <Command.Item
                  key={`quick-style-${action.style}`}
                  value={`quick-style-${action.style}`}
                  className="cmdk-item"
                  onSelect={() => {
                    onUiStyleChange(action.style);
                    toast(t(UI_TEXT[action.toastKey], lang), {
                      id: 'ui-style-switch',
                    });
                    onClose();
                  }}
                >
                  <span className="cmdk-item-icon">
                    <span
                      className={`hud-style-swatch is-${action.style}`}
                      aria-hidden="true"
                    />
                  </span>
                  <span className="cmdk-item-text">
                    <span className="cmdk-item-main">
                      {t(UI_TEXT[action.labelKey], lang)}
                    </span>
                    <span className="cmdk-item-sub">
                      {t(UI_TEXT[action.subKey], lang)}
                    </span>
                  </span>
                  {isActive ? (
                    <span className="cmdk-item-badges">
                      <span className="cmdk-item-badge is-in-class">
                        <Check size={11} aria-hidden="true" />
                        <span>{t(UI_TEXT.cmdkActiveBadge, lang)}</span>
                      </span>
                    </span>
                  ) : null}
                </Command.Item>
              );
            })}
          </Command.Group>
        ) : null}

        {encounterResults.length > 0 ? (
          <Command.Group
            heading={t(UI_TEXT.travelTitle, lang)}
            className="cmdk-group"
          >
            {encounterResults.map(({ key, scenario }) => (
              <Command.Item
                key={key}
                value={key}
                className="cmdk-item"
                onSelect={() => {
                  onJumpToEncounter(scenario.id);
                  onClose();
                }}
              >
                <img
                  src={resolveAssetUrl(scenario.backgroundUrl)}
                  alt=""
                  className="cmdk-item-thumb"
                  loading="lazy"
                />
                <span className="cmdk-item-text">
                  <span className="cmdk-item-main">
                    {scenario.title[lang]} ·{' '}
                    <JpText
                      phrase={scenario.titleJp}
                      scriptLevel={scriptLevel}
                      interactiveKanji={false}
                    />
                  </span>
                  <span className="cmdk-item-sub">
                    {scenario.location[lang]} — {scenario.tagline[lang]}
                  </span>
                </span>
                <span className="cmdk-item-badges">
                  <span className="cmdk-item-badge">
                    {t(UI_TEXT.navTravel, lang)}
                  </span>
                </span>
              </Command.Item>
            ))}
          </Command.Group>
        ) : null}

        {realJpResults.length > 0 ? (
          <Command.Group
            heading={t(UI_TEXT.cmdkGroupRealJp, lang)}
            className="cmdk-group"
          >
            {realJpResults.map(({ key, expr }) => (
              <Command.Item
                key={key}
                value={key}
                className="cmdk-item"
                onSelect={() => {
                  speakJapanese(expr.jp, {
                    slow: slowAudio,
                    enabled: true,
                  });
                  onOpenRealJapanese(expr.jp);
                  onClose();
                }}
              >
                <span className="cmdk-item-icon">
                  <MessageCircle size={16} aria-hidden="true" />
                </span>
                <span className="cmdk-item-text">
                  <span className="cmdk-item-main">
                    <JpText
                      phrase={expr.jp}
                      scriptLevel={scriptLevel}
                      interactiveKanji={false}
                    />{' '}
                    — {expr.meaning[lang]}
                  </span>
                  <span className="cmdk-item-sub">
                    {expr.jp.kana} · {expr.jp.romaji}
                  </span>
                </span>
                <span className="cmdk-item-badges">
                  <span className="cmdk-item-badge is-audio">
                    {t(UI_TEXT.cmdkListenBadge, lang)}
                  </span>
                  <span className="cmdk-item-badge">
                    {formatRealJpRegisterBadge(expr.register, lang)}
                  </span>
                </span>
              </Command.Item>
            ))}
          </Command.Group>
        ) : null}

        {chapterResults.length > 0 ? (
          <Command.Group
            heading={t(UI_TEXT.cmdkGroupChapters, lang)}
            className="cmdk-group"
          >
            {chapterResults.map(({ key, chapter }) => {
              const isCurrent = chapter.id === currentChapter;
              const isInClass = chapter.id <= currentChapter;
              return (
                <Command.Item
                  key={key}
                  value={key}
                  className="cmdk-item"
                  onSelect={() => {
                    onSelectChapter(chapter.id);
                    onClose();
                  }}
                >
                  <span className="cmdk-item-icon">
                    <Compass size={16} aria-hidden="true" />
                  </span>
                  <span className="cmdk-item-text">
                    <span className="cmdk-item-main">
                      {formatChapterBadge(chapter.id, lang)} ·{' '}
                      {chapter.title[lang]}
                    </span>
                    <span className="cmdk-item-sub">
                      <RichTextJp
                        text={formatGrammarTag(chapter.keyPattern, lang)}
                        scriptLevel={scriptLevel}
                        interactiveKanji={false}
                      />
                    </span>
                  </span>
                  <span className="cmdk-item-badges">
                    {isCurrent ? (
                      <span className="cmdk-item-badge is-current-class">
                        {t(UI_TEXT.cmdkYourClassBadge, lang)}
                      </span>
                    ) : (
                      <span
                        className={`cmdk-item-badge${isInClass ? ' is-in-class' : ''}`}
                      >
                        {formatChapterBadge(chapter.id, lang)}
                      </span>
                    )}
                  </span>
                </Command.Item>
              );
            })}
          </Command.Group>
        ) : null}

        {grammarResults.length > 0 ? (
          <Command.Group
            heading={t(UI_TEXT.cmdkGroupGrammar, lang)}
            className="cmdk-group"
          >
            {grammarResults.map(({ key, chapter, item }) => {
              const isInClass = chapter <= currentChapter;
              return (
                <Command.Item
                  key={key}
                  value={key}
                  className="cmdk-item"
                  onSelect={() => {
                    onJumpToGrammar(chapter);
                    onClose();
                  }}
                >
                  <span className="cmdk-item-icon">
                    <FileText size={16} aria-hidden="true" />
                  </span>
                  <span className="cmdk-item-text">
                    <span className="cmdk-item-main">
                      <RichTextJp
                        text={formatGrammarTag(item.formula, lang)}
                        scriptLevel={scriptLevel}
                        interactiveKanji={false}
                      />{' '}
                      · {item.title[lang]}
                    </span>
                    <span className="cmdk-item-sub">
                      {item.exampleTranslation[lang]}
                    </span>
                  </span>
                  <span className="cmdk-item-badges">
                    <span
                      className={`cmdk-item-badge${isInClass ? ' is-in-class' : ''}`}
                    >
                      {formatChapterBadge(chapter, lang)}
                    </span>
                  </span>
                </Command.Item>
              );
            })}
          </Command.Group>
        ) : null}

        {vocabResults.length > 0 ? (
          <Command.Group
            heading={t(UI_TEXT.cmdkGroupVocab, lang)}
            className="cmdk-group"
          >
            {vocabResults.map((entry) => {
              const { key, chapter, item } = entry;
              const isInClass = chapter <= currentChapter;
              const isActive = selectedVocab?.key === key;
              return (
                <Command.Item
                  key={key}
                  value={key}
                  className={`cmdk-item${isActive ? ' is-playing' : ''}`}
                  onSelect={() => handleSelectVocab(entry)}
                >
                  <span className="cmdk-item-icon">
                    <Volume2 size={16} aria-hidden="true" />
                  </span>
                  <span className="cmdk-item-text">
                    <span className="cmdk-item-main">
                      <JpText
                        phrase={item.jp}
                        scriptLevel={scriptLevel}
                        interactiveKanji={false}
                      />{' '}
                      — {item.meaning[lang]}
                    </span>
                    <span className="cmdk-item-sub">
                      {item.jp.kana} · {item.jp.romaji} · {item.tag[lang]}
                    </span>
                  </span>
                  <span className="cmdk-item-badges">
                    <span className="cmdk-item-badge is-audio">
                      {t(UI_TEXT.cmdkListenBadge, lang)}
                    </span>
                    <span
                      className={`cmdk-item-badge${isInClass ? ' is-in-class' : ''}`}
                    >
                      {formatChapterBadge(chapter, lang)}
                    </span>
                  </span>
                </Command.Item>
              );
            })}
          </Command.Group>
        ) : null}

        {visualResults.length > 0 ? (
          <Command.Group
            heading={t(UI_TEXT.cmdkGroupVisual, lang)}
            className="cmdk-group"
          >
            {visualResults.map(({ key, card }) => {
              const isInClass = card.chapter <= currentChapter;
              return (
                <Command.Item
                  key={key}
                  value={key}
                  className="cmdk-item"
                  onSelect={() => {
                    onJumpToVisualCard(card.id);
                    onClose();
                  }}
                >
                  <img
                    src={resolveAssetUrl(card.imageUrl)}
                    alt=""
                    className="cmdk-item-thumb"
                    loading="lazy"
                  />
                  <span className="cmdk-item-text">
                    <span className="cmdk-item-main">
                      <JpText
                        phrase={card.jp}
                        scriptLevel={scriptLevel}
                        interactiveKanji={false}
                      />{' '}
                      — {card.meaning[lang]}
                    </span>
                    <span className="cmdk-item-sub">
                      {card.jp.kana} · {card.jp.romaji}
                    </span>
                  </span>
                  <span className="cmdk-item-badges">
                    <span
                      className={`cmdk-item-badge${isInClass ? ' is-in-class' : ''}`}
                    >
                      {formatChapterBadge(card.chapter, lang)}
                    </span>
                  </span>
                </Command.Item>
              );
            })}
          </Command.Group>
        ) : null}
      </Command.List>

      {selectedVocab && hasAnyResults ? (
        <div className="cmdk-vocab-preview" role="status">
          <div className="cmdk-vocab-preview-copy">
            <strong className="cmdk-vocab-preview-jp">
              <JpText
                phrase={selectedVocab.item.jp}
                scriptLevel={scriptLevel}
                interactiveKanji={false}
              />
            </strong>
            <span className="cmdk-vocab-preview-reading">
              {selectedVocab.item.jp.kana} · {selectedVocab.item.jp.romaji}
            </span>
            <span className="cmdk-vocab-preview-meaning">
              {selectedVocab.item.meaning[lang]}
            </span>
          </div>
          <div className="cmdk-vocab-preview-actions">
            <button
              type="button"
              className="cmdk-preview-btn"
              onClick={() =>
                speakJapanese(selectedVocab.item.jp, {
                  slow: slowAudio,
                  enabled: true,
                })
              }
            >
              <Volume2 size={14} aria-hidden="true" />
              <span>{t(UI_TEXT.cmdkListenBadge, lang)}</span>
            </button>
            <button
              type="button"
              className="cmdk-preview-btn is-secondary"
              onClick={() => {
                onJumpToGrammar(selectedVocab.chapter);
                onClose();
              }}
            >
              <NotebookPen size={14} aria-hidden="true" />
              <span>{t(UI_TEXT.cmdkOpenNotebook, lang)}</span>
            </button>
          </div>
        </div>
      ) : null}

      <div className="cmdk-footer">
        <span className="cmdk-footer-nav">
          {t(UI_TEXT.cmdkFooterNav, lang)}
        </span>
        <span className="cmdk-footer-scope">{footerScopeText}</span>
      </div>
    </Command>
  );
};

/**
 * Cozy washi-paper Command Palette (⌘K / Ctrl+K) powered by `cmdk` inside
 * Base UI `Dialog` for instant chapter jumping, grammar lookup, audio dictionary,
 * and Visual Match card spotlights.
 */
export const CommandPalette: FC<CommandPaletteProps> = ({
  open,
  onOpenChange,
  lang,
  scriptLevel,
  uiStyle,
  onUiStyleChange,
  slowAudio,
  currentChapter,
  onSelectChapter,
  onJumpToGrammar,
  onJumpToVisualCard,
  onJumpToEncounter,
  onOpenRealJapanese,
  onOpenVocabTrainer,
  onNavigateMode,
}) => {
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Global ⌘K / Ctrl+K shortcut (guards with defaultPrevented so App.tsx can never double-toggle)
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.defaultPrevented) return;
      if (
        (event.metaKey || event.ctrlKey) &&
        !event.altKey &&
        event.key.toLowerCase() === 'k'
      ) {
        event.preventDefault();
        onOpenChange(!open);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onOpenChange]);

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(nextOpen) => onOpenChange(nextOpen)}
      modal
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="cmdk-backdrop" />
        <Dialog.Viewport className="cmdk-viewport">
          <Dialog.Popup className="cmdk-dialog" initialFocus={inputRef}>
            <Dialog.Title className="sr-only" style={SR_ONLY_STYLE}>
              {t(UI_TEXT.cmdkTitle, lang)}
            </Dialog.Title>
            <Dialog.Description className="sr-only" style={SR_ONLY_STYLE}>
              {t(UI_TEXT.cmdkPlaceholder, lang)}
            </Dialog.Description>

            <CommandPaletteBody
              lang={lang}
              scriptLevel={scriptLevel}
              uiStyle={uiStyle}
              onUiStyleChange={onUiStyleChange}
              slowAudio={slowAudio}
              currentChapter={currentChapter}
              inputRef={inputRef}
              onClose={() => onOpenChange(false)}
              onSelectChapter={onSelectChapter}
              onJumpToGrammar={onJumpToGrammar}
              onJumpToVisualCard={onJumpToVisualCard}
              onJumpToEncounter={onJumpToEncounter}
              onOpenRealJapanese={onOpenRealJapanese}
              onOpenVocabTrainer={onOpenVocabTrainer}
              onNavigateMode={onNavigateMode}
            />
          </Dialog.Popup>
        </Dialog.Viewport>
      </Dialog.Portal>
    </Dialog.Root>
  );
};
