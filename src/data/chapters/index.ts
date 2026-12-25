import type {
  ArcadeDrill,
  BilingualText,
  ChapterId,
  ChapterModule,
  ChapterUnitId,
  GrammarChallenge,
  JpPhrase,
  ParticleBlitzItem,
  StemForgeItem,
  StoryAct,
  VocabItem,
} from '../../types/game';
import {
  CH13_GRAMMAR_PATTERNS,
  CH13_VOCAB_LIST,
  CHAPTER_13_ACTS,
} from '../chapter13';
import {
  ACT14_CLOSING_LINES,
  CH14_GRAMMAR_PATTERNS,
  CH14_VOCAB_LIST,
  CHAPTER_14_ACTS,
} from '../chapter14';
import {
  PARTICLE_BLITZ_ITEMS,
  REVIEW_ARCADE_DRILLS,
  STEM_FORGE_DRILLS,
  TE_FORM_FORGE_DRILLS,
} from '../reviewArcade';
import { EXTRA_VOCAB_CH01_12 } from '../vocabPacks/vocab_ch01_12';
import { EXTRA_VOCAB_CH13_25 } from '../vocabPacks/vocab_ch13_25';
import {
  EXTRA_ARCADE_DRILLS,
  EXTRA_FORGE_DRILLS,
  EXTRA_PARTICLE_BLITZ,
} from './arcadeExtra';
import { CHAPTERS_01_05 } from './ch01_05';
import { CHAPTERS_06_10 } from './ch06_10';
import { CHAPTERS_11_12 } from './ch11_12';
import { CHAPTERS_15_19 } from './ch15_19';
import { CHAPTERS_20_25 } from './ch20_25';

const ACT13_CLOSING_LINES: Record<string, { jp: JpPhrase; tr: BilingualText }> =
  {
    'act-1-station': {
      jp: {
        ruby: 'たのしかったですね！つぎは 商店街[しょうてんがい]へ 行[い]きましょう。',
        kana: 'たのしかったですね！つぎは しょうてんがいへ いきましょう。',
        romaji: 'Tanoshikatta desu ne! Tsugi wa shoutengai e ikimashou.',
      },
      tr: {
        en: 'That was fun! Next, let us head to the shopping street.',
        es: '¡Estuvo genial! Ahora vamos a la calle comercial.',
      },
    },
    'act-2-shotengai': {
      jp: {
        ruby: 'おつかれさまでした！夕方[ゆうがた]は 公園[こうえん]へ 散歩[さんぽ]に 行[い]きましょう。',
        kana: 'おつかれさまでした！ゆうがたは こうえんへ さんぽに いきましょう。',
        romaji:
          'Otsukaresama deshita! Yuugata wa kouen e sanpo ni ikimashou.',
      },
      tr: {
        en: 'Great job! Next, let us go for an evening walk in the park.',
        es: '¡Muy buen trabajo! Vamos a pasear por el parque al atardecer.',
      },
    },
    'act-3-park': {
      jp: {
        ruby: 'きょうは 本当[ほんとう]に たのしかったです！また いっしょに 遊[あそ]びましょうね。',
        kana: 'きょうは ほんとうに たのしかったです！また いっしょに あそびましょうね。',
        romaji:
          'Kyou wa hontou ni tanoshikatta desu! Mata issho ni asobimashou ne.',
        tts: '今日は、本当にたのしかったです！またいっしょに遊びましょうね。',
      },
      tr: {
        en: 'Today was truly wonderful! Let us hang out again soon!',
        es: '¡Hoy la pasamos increíble! Salgamos de nuevo pronto.',
      },
    },
  };

const CHAPTER_13_MODULE: ChapterModule = {
  id: 13,
  unit: 'u3',
  title: {
    en: 'Desires & Movement with Purpose',
    es: 'Deseos y propósito al ir',
  },
  grammarSummary: {
    en: 'Express what you want (N が ほしい) or want to do (V-たい), go somewhere with a purpose (〜へ〜に行きます), and use everyday polite phrases.',
    es: 'Expresa lo que quieres tener (N が ほしい) o hacer (V-たい), ir o venir con un propósito (〜へ〜に行きます) y expresiones cotidianas.',
  },
  keyPattern: 'N が ほしい ・ V-たい ・ 場所[ばしょ] へ 〜に 行[い]きます',
  sceneTint: 'sakura',
  acts: CHAPTER_13_ACTS,
  closingLines: ACT13_CLOSING_LINES,
  grammarPatterns: CH13_GRAMMAR_PATTERNS,
  vocabList: CH13_VOCAB_LIST,
  completeTitle: {
    en: 'Chapter 13 Episode Complete!',
    es: '¡Completaste el episodio del Capítulo 13!',
  },
  completeBody: {
    en: 'You practiced desires (ほしい / たい), movement with purpose (〜へ〜に行きます), and everyday expressions across Tokyo.',
    es: 'Practicaste cómo expresar deseos (ほしい / たい), ir o venir con un propósito (〜へ〜に行きます) y expresiones del día a día en Tokio.',
  },
};

const CHAPTER_14_MODULE: ChapterModule = {
  id: 14,
  unit: 'u3',
  title: {
    en: 'て-Form Requests & Ongoing Actions',
    es: 'Forma -te, pedidos y acciones en curso',
  },
  grammarSummary: {
    en: 'Master verb groups and て-form to make polite requests (〜てください), describe actions in progress (〜ています), and offer help (〜ましょうか).',
    es: 'Domina los grupos verbales y la forma -te para hacer pedidos amables (〜てください), hablar de acciones en curso (〜ています) y ofrecer ayuda (〜ましょうか).',
  },
  keyPattern: 'V-て ください ・ V-て います ・ V-ましょうか',
  sceneTint: 'rain',
  acts: CHAPTER_14_ACTS,
  closingLines: ACT14_CLOSING_LINES,
  grammarPatterns: CH14_GRAMMAR_PATTERNS,
  vocabList: CH14_VOCAB_LIST,
  completeTitle: {
    en: 'Chapter 14 Episode Complete!',
    es: '¡Completaste el episodio del Capítulo 14!',
  },
  completeBody: {
    en: 'You mastered て-form requests (〜てください), ongoing actions (〜ています), and polite offers (〜ましょうか) across rainy Tokyo.',
    es: 'Practicaste pedidos con la forma -te (〜てください), acciones en curso (〜ています) y ofrecimientos amables (〜ましょうか) en Tokio bajo la lluvia.',
  },
};

function getUnitForChapter(id: ChapterId): ChapterUnitId {
  if (id <= 5) return 'u1';
  if (id <= 10) return 'u2';
  if (id <= 15) return 'u3';
  if (id <= 20) return 'u4';
  return 'u5';
}

function stripChapterPrefix(text: string): string {
  return text.replace(/^(?:Ch\.|Cap\.)\s*\d+\s*·\s*/i, '').trim();
}

const EXTRA_VOCAB_BY_CHAPTER: Partial<Record<ChapterId, VocabItem[]>> = {
  ...EXTRA_VOCAB_CH01_12,
  ...EXTRA_VOCAB_CH13_25,
};

function normalizeVocabKana(raw: string): string {
  return raw
    .normalize('NFKC')
    .replace(/[\s〜~・·。！？.?!()（）「」]/g, '')
    .trim();
}

function mergeChapterVocab(
  base: VocabItem[],
  extra: VocabItem[] | undefined
): VocabItem[] {
  const seenIds = new Set<string>();
  const seenKana = new Set<string>();
  const merged: VocabItem[] = [];

  for (const item of [...base, ...(extra ?? [])]) {
    const normalizedKana = normalizeVocabKana(item.jp.kana);
    if (seenIds.has(item.id) || (normalizedKana && seenKana.has(normalizedKana))) {
      continue;
    }
    seenIds.add(item.id);
    if (normalizedKana) {
      seenKana.add(normalizedKana);
    }
    merged.push(item);
  }

  return merged;
}

function normalizeChapterModule(chapter: ChapterModule): ChapterModule {
  return {
    ...chapter,
    unit: getUnitForChapter(chapter.id),
    title: {
      en: stripChapterPrefix(chapter.title.en),
      es: stripChapterPrefix(chapter.title.es),
    },
    vocabList: mergeChapterVocab(
      chapter.vocabList,
      EXTRA_VOCAB_BY_CHAPTER[chapter.id]
    ),
  };
}

export const ALL_CHAPTERS_LIST: ChapterModule[] = [
  ...CHAPTERS_01_05,
  ...CHAPTERS_06_10,
  ...CHAPTERS_11_12,
  CHAPTER_13_MODULE,
  CHAPTER_14_MODULE,
  ...CHAPTERS_15_19,
  ...CHAPTERS_20_25,
]
  .map(normalizeChapterModule)
  .sort((a, b) => a.id - b.id);

export const ALL_CHAPTERS_MAP: Record<ChapterId, ChapterModule> =
  ALL_CHAPTERS_LIST.reduce(
    (acc, chapter) => {
      acc[chapter.id] = chapter;
      return acc;
    },
    {} as Record<ChapterId, ChapterModule>
  );

export function getChapterModule(id: ChapterId): ChapterModule {
  return ALL_CHAPTERS_MAP[id] ?? ALL_CHAPTERS_MAP[13];
}

/**
 * Resolves the active challenge list for a StoryAct taking into account
 * any branching desire choice made by the learner.
 */
export function getStoryActChallenges(
  storyAct: StoryAct,
  chosenDesires: Record<string, string>
): GrammarChallenge[] {
  const chosenId = chosenDesires[storyAct.id];
  const chosenOption = storyAct.branchPoint?.options.find(
    (opt) => opt.id === chosenId
  );
  if (!chosenOption) {
    return storyAct.challenges;
  }
  if (
    (storyAct.id === 'act-1-station' || storyAct.id === 'act14-1-office') &&
    storyAct.challenges.length > 0
  ) {
    return [chosenOption.challenge, ...storyAct.challenges.slice(1)];
  }
  return [chosenOption.challenge, ...storyAct.challenges];
}

export const ALL_STORY_CHALLENGES: GrammarChallenge[] = (() => {
  const seen = new Set<string>();
  const out: GrammarChallenge[] = [];
  for (const chapter of ALL_CHAPTERS_LIST) {
    for (const act of chapter.acts) {
      for (const challenge of act.challenges) {
        if (!seen.has(challenge.id)) {
          seen.add(challenge.id);
          out.push(challenge);
        }
      }
      if (act.branchPoint) {
        for (const opt of act.branchPoint.options) {
          if (!seen.has(opt.challenge.id)) {
            seen.add(opt.challenge.id);
            out.push(opt.challenge);
          }
        }
      }
    }
  }
  return out;
})();

export const ALL_ARCADE_DRILLS: ArcadeDrill[] = [
  ...REVIEW_ARCADE_DRILLS,
  ...EXTRA_ARCADE_DRILLS,
];

export const ALL_PARTICLE_BLITZ: ParticleBlitzItem[] = [
  ...PARTICLE_BLITZ_ITEMS,
  ...EXTRA_PARTICLE_BLITZ,
];

export const ALL_BOOK_FORGE_DRILLS: {
  ch13: StemForgeItem[];
  ch14: StemForgeItem[];
  advanced: StemForgeItem[];
} = {
  ch13: STEM_FORGE_DRILLS,
  ch14: TE_FORM_FORGE_DRILLS,
  advanced: EXTRA_FORGE_DRILLS,
};
