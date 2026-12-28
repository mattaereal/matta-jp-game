import { ALL_CHAPTERS_LIST } from '../data/chapters';
import { KANJI_BY_CHAR, type KanjiEntry } from '../data/scriptPractice';
import { EXTRA_KANJI_N5_ENTRIES } from '../data/scriptPracticeExtra';
import { VISUAL_CARDS } from '../data/visualCards';
import type { BilingualText, JpPhrase } from '../types/game';
import { parseRubySegments, toPlainKanji } from './jpText';

export interface KanjiLookupResult {
  kanji: string;
  reading: string;
  romaji: string;
  meaning?: BilingualText;
  chapter?: number;
  tts?: string;
  /**
   * Populated when a bare kanji stem (e.g. `行[い]`) resolved via a full
   * inflected vocabulary entry (e.g. `行きます`).
   */
  matchedWord?: {
    kanji: string;
    kana: string;
    romaji: string;
    ruby: string;
    tts?: string;
  };
}

export interface ExternalKanjiCharEntry {
  kanji: string;
  reading?: string;
  onyomi?: string;
  kunyomi?: string;
  romaji?: string;
  meaning: BilingualText;
  chapter?: number;
}

interface IndexedEntry {
  kanji: string;
  kana: string;
  romaji: string;
  ruby: string;
  tts?: string;
  meaning: BilingualText;
  chapter?: number;
}

// ============================================================================
// Hepburn Kana -> Romaji fallback converter (for readings not in vocab index)
// ============================================================================

const KANA_DIGRAPHS: Record<string, string> = {
  きゃ: 'kya', きゅ: 'kyu', きょ: 'kyo',
  しゃ: 'sha', しゅ: 'shu', しょ: 'sho',
  ちゃ: 'cha', ちゅ: 'chu', ちょ: 'cho',
  にゃ: 'nya', にゅ: 'nyu', にょ: 'nyo',
  ひゃ: 'hya', ひゅ: 'hyu', ひょ: 'hyo',
  みゃ: 'mya', みゅ: 'myu', みょ: 'myo',
  りゃ: 'rya', りゅ: 'ryu', りょ: 'ryo',
  ぎゃ: 'gya', ぎゅ: 'gyu', ぎょ: 'gyo',
  じゃ: 'ja', じゅ: 'ju', じょ: 'jo',
  ぢゃ: 'ja', ぢゅ: 'ju', ぢょ: 'jo',
  びゃ: 'bya', びゅ: 'byu', びょ: 'byo',
  ぴゃ: 'pya', ぴゅ: 'pyu', ぴょ: 'pyo',
  ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo',
  てぃ: 'ti', でぃ: 'di', ちぇ: 'che', しぇ: 'she', じぇ: 'je',
  うぃ: 'wi', うぇ: 'we', うぉ: 'wo',
  ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo',
};

const KANA_MONOGRAPHS: Record<string, string> = {
  あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o',
  か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko',
  さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so',
  た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to',
  な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no',
  は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho',
  ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo',
  や: 'ya', ゆ: 'yu', よ: 'yo',
  ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro',
  わ: 'wa', を: 'o', ん: 'n',
  が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go',
  ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo',
  だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do',
  ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo',
  ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po',
  ゔ: 'vu',
  ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o',
  ゃ: 'ya', ゅ: 'yu', ょ: 'yo',
};

function toHiragana(input: string): string {
  let out = '';
  for (let i = 0; i < input.length; i += 1) {
    const code = input.charCodeAt(i);
    if (code >= 0x30a1 && code <= 0x30f6) {
      out += String.fromCharCode(code - 0x60);
    } else {
      out += input[i];
    }
  }
  return out;
}

export function kanaToRomaji(rawKana: string): string {
  const hira = toHiragana(rawKana.trim());
  let out = '';
  let i = 0;

  while (i < hira.length) {
    const ch = hira[i];

    // Sokuon (small tsu) doubles following consonant
    if (ch === 'っ') {
      const nextPair = hira.slice(i + 1, i + 3);
      const nextRom = KANA_DIGRAPHS[nextPair] ?? KANA_MONOGRAPHS[hira[i + 1]];
      if (nextRom && /^[bcdfghjklmnpqrstvwxyz]/.test(nextRom)) {
        out += nextRom.startsWith('ch') ? 't' : nextRom[0];
      }
      i += 1;
      continue;
    }

    // Long vowel mark (katakana choonpu)
    if (ch === 'ー') {
      const prev = out[out.length - 1];
      if (prev && 'aiueo'.includes(prev)) {
        out += prev;
      }
      i += 1;
      continue;
    }

    // Check digraph first
    const pair = hira.slice(i, i + 2);
    if (pair.length === 2 && KANA_DIGRAPHS[pair]) {
      out += KANA_DIGRAPHS[pair];
      i += 2;
      continue;
    }

    // Syllabic n before vowel or y takes apostrophe in Hepburn
    if (ch === 'ん') {
      const nextPair = hira.slice(i + 1, i + 3);
      const nextRom = KANA_DIGRAPHS[nextPair] ?? KANA_MONOGRAPHS[hira[i + 1]];
      out += nextRom && /^[aiueoy]/.test(nextRom) ? "n'" : 'n';
      i += 1;
      continue;
    }

    if (KANA_MONOGRAPHS[ch]) {
      out += KANA_MONOGRAPHS[ch];
      i += 1;
      continue;
    }

    out += ch;
    i += 1;
  }

  return out;
}

// ============================================================================
// Curated Grammar-Tag Metalanguage Fallback Glosses
// ============================================================================

const GRAMMAR_TERM_GLOSSES: Record<string, BilingualText> = {
  '場所|ばしょ': { en: 'place / location', es: 'lugar' },
  '形|けい': { en: 'form / conjugation', es: 'forma / conjugación' },
  '普通形|ふつうけい': { en: 'plain form', es: 'forma simple' },
  '辞書形|じしょけい': { en: 'dictionary form', es: 'forma diccionario' },
  '辞書|じしょ': { en: 'dictionary', es: 'diccionario' },
  '形容詞|けいようし': { en: 'adjective', es: 'adjetivo' },
  '動詞|どうし': { en: 'verb', es: 'verbo' },
  '名詞|めいし': { en: 'noun', es: 'sustantivo' },
  '質問|しつもん': { en: 'question', es: 'pregunta' },
  '省略|しょうりゃく': { en: 'omission', es: 'omisión' },
  '過去|かこ': { en: 'past tense', es: 'pasado' },
  '推量|すいりょう': { en: 'conjecture / guess', es: 'suposición' },
  '否定|ひてい': { en: 'negative', es: 'negación' },
  '間接引用|かんせついんよう': { en: 'indirect quote', es: 'cita indirecta' },
  '確認|かくにん': { en: 'confirmation', es: 'confirmación' },
  '節|せつ': { en: 'clause', es: 'cláusula' },
  '主語|しゅご': { en: 'subject', es: 'sujeto' },
  '服装動詞|ふくそうどうし': { en: 'wearing verbs', es: 'verbos de vestir' },
  '修飾|しゅうしょく': { en: 'modification', es: 'modificación' },
  '動作|どうさ': { en: 'action', es: 'acción' },
  '機械|きかい': { en: 'machine', es: 'máquina' },
  '操作|そうさ': { en: 'operation', es: 'operación / uso' },
  '道案内|みちあんない': { en: 'giving directions', es: 'dar indicaciones' },
  '自然現象|しぜんげんしょう': { en: 'natural phenomenon', es: 'fenómeno natural' },
  '状態|じょうたい': { en: 'ongoing state', es: 'estado' },
  '期間|きかん': { en: 'time period', es: 'período de tiempo' },
  '時刻|じこく': { en: 'clock time', es: 'hora exacta' },
  '交通手段|こうつうしゅだん': { en: 'means of transport', es: 'medio de transporte' },
  '道具|どうぐ': { en: 'tool / utensil', es: 'herramienta / utensilio' },
  '言語|げんご': { en: 'language', es: 'idioma' },
  '数量|すうりょう': { en: 'quantity', es: 'cantidad' },
  '目印|めじるし': { en: 'landmark', es: 'punto de referencia' },
  '条件|じょうけん': { en: 'condition (if)', es: 'condición (si...)' },
  '完了後|かんりょうご': { en: 'after completing', es: 'tras completar' },
  '依頼|いらい': { en: 'request', es: 'petición' },
  '逆接|ぎゃくせつ': { en: 'concession (even if)', es: 'concesión (aunque)' },
  '行為|こうい': { en: 'act / deed', es: 'acto / gesto' },
  '恩恵|おんけい': { en: 'favor / benefit', es: 'favor / beneficio' },
  '相手|あいて': { en: 'other person', es: 'otra persona' },
  '卒業|そつぎょう': { en: 'graduation', es: 'graduación' },
  '何歳|なんさい': { en: 'how old', es: 'cuántos años' },
  '階|かい': { en: 'floor (counter)', es: 'piso / planta' },
  '円|えん': { en: 'yen', es: 'yen' },
  '時|じ': { en: "o'clock (hour)", es: 'hora (en punto)' },
  '分|ふん': { en: 'minute', es: 'minuto' },
  '人|にん': { en: 'people (counter)', es: 'personas (contador)' },
  '枚|まい': { en: 'flat objects (counter)', es: 'objetos planos (contador)' },
  '台|だい': { en: 'machines/vehicles (counter)', es: 'máquinas/vehículos (contador)' },
  '回|かい': { en: 'times (frequency)', es: 'veces (frecuencia)' },
  '週|しゅう': { en: 'week', es: 'semana' },
  '動物|どうぶつ': { en: 'animal', es: 'animal' },
  '物|もの': { en: 'thing / object', es: 'cosa / objeto' },
  '所|ところ': { en: 'place / spot', es: 'lugar / sitio' },
  '贈|おく': { en: 'gift / present', es: 'regalo' },
  '表|あらわ': { en: 'to express / represent', es: 'expresar / indicar' },
  '受|う': { en: 'to receive', es: 'recibir' },
  '迎|むか': { en: 'to pick up / meet', es: 'ir a buscar / recibir' },
};

// ============================================================================
// Lazy Vocab & Kanji Index
// ============================================================================

let indexBuilt = false;
const exactByKanjiAndReading = new Map<string, IndexedEntry>();
const stemByKanjiAndReading = new Map<string, IndexedEntry>();
const exactByKanji = new Map<string, IndexedEntry>();
const extraKanjiByChar = new Map<string, KanjiEntry>();
const externalKanjiByChar = new Map<string, ExternalKanjiCharEntry>();

function cleanLookupKey(raw: string): string {
  return raw
    .trim()
    .replace(/^[〜~・\s]+/, '')
    .replace(/[。！？.?!\s]+$/, '')
    .replace(/（[^）]*）/g, '')
    .replace(/\([^)]*\)/g, '')
    .trim();
}

function indexPhrase(
  jp: JpPhrase,
  meaning: BilingualText,
  chapter?: number
): void {
  const plainKanji = cleanLookupKey(toPlainKanji(jp.ruby));
  const plainKana = cleanLookupKey(jp.kana);
  if (!plainKanji) return;

  const entry: IndexedEntry = {
    kanji: plainKanji,
    kana: plainKana,
    romaji: jp.romaji.trim(),
    ruby: jp.ruby.trim(),
    tts: jp.tts?.trim() || undefined,
    meaning,
    chapter,
  };

  const exactKey = `${plainKanji}|${plainKana}`;
  if (!exactByKanjiAndReading.has(exactKey)) {
    exactByKanjiAndReading.set(exactKey, entry);
  }
  if (!exactByKanji.has(plainKanji)) {
    exactByKanji.set(plainKanji, entry);
  }

  // Also index single-kanji-block words (verbs, adjectives, compounds + suru) by their stem block
  const segments = parseRubySegments(jp.ruby);
  const kanjiSegs = segments.filter((s) => Boolean(s.reading));
  if (kanjiSegs.length === 1) {
    const seg = kanjiSegs[0];
    const segText = cleanLookupKey(seg.text);
    const segReading = cleanLookupKey(seg.reading ?? '');
    if (segText && segReading) {
      const stemKey = `${segText}|${segReading}`;
      if (
        !exactByKanjiAndReading.has(stemKey) &&
        !stemByKanjiAndReading.has(stemKey)
      ) {
        stemByKanjiAndReading.set(stemKey, entry);
      }
    }
  }
}

function ensureIndex(): void {
  if (indexBuilt) return;
  indexBuilt = true;

  // 1. Index all 25 chapters' vocabulary in ascending chapter order (earliest chapter wins)
  for (const chapter of ALL_CHAPTERS_LIST) {
    for (const vocab of chapter.vocabList) {
      indexPhrase(vocab.jp, vocab.meaning, chapter.id);
    }
  }

  // 2. Supplement with visual flashcards
  for (const card of VISUAL_CARDS) {
    indexPhrase(card.jp, card.meaning, card.chapter);
  }

  // 3. Supplement with all 125 N5 kanji study examples (100 base + 25 extra)
  for (const entry of Object.values(KANJI_BY_CHAR)) {
    for (const ex of entry.examples) {
      indexPhrase(ex.jp, ex.meaning, entry.chapter);
    }
  }
  for (const entry of EXTRA_KANJI_N5_ENTRIES) {
    if (!KANJI_BY_CHAR[entry.kanji] && !extraKanjiByChar.has(entry.kanji)) {
      extraKanjiByChar.set(entry.kanji, entry);
    }
    for (const ex of entry.examples) {
      indexPhrase(ex.jp, ex.meaning, entry.chapter);
    }
  }
}

/**
 * Optional hook for registering additional external single-kanji entries at runtime.
 * Safe to call at module init or lazily; does not force eager vocab indexing.
 */
export function registerKanjiCharMap(
  entries:
    | Record<string, ExternalKanjiCharEntry>
    | ReadonlyMap<string, ExternalKanjiCharEntry>
): void {
  if (entries instanceof Map) {
    for (const [char, info] of entries.entries()) {
      externalKanjiByChar.set(char, info);
    }
    return;
  }
  for (const [char, info] of Object.entries(entries)) {
    externalKanjiByChar.set(char, info);
  }
}

/**
 * Look up reading, romaji, bilingual meaning, and chapter metadata for a kanji token.
 * Lazily builds the vocab/visual-card/kanji lookup index on first invocation (zero startup cost).
 */
export function lookupKanjiInfo(
  rawKanji: string,
  rawReading: string
): KanjiLookupResult {
  ensureIndex();

  const kanji = rawKanji.trim();
  const reading = rawReading.trim();
  const cleanK = cleanLookupKey(kanji);
  const cleanR = cleanLookupKey(reading);
  const pairKey = `${cleanK}|${cleanR}`;

  // 1. Exact kanji + reading match in Matta's vocab / visual cards / kanji examples
  const exact = exactByKanjiAndReading.get(pairKey);
  if (exact) {
    return {
      kanji,
      reading,
      romaji: exact.romaji || kanaToRomaji(reading),
      meaning: exact.meaning,
      chapter: exact.chapter,
      tts: exact.tts,
    };
  }

  // 2. Stem match (e.g. `行[い]` -> `行きます`, `暖[あたた]` -> `暖かい`, `結婚[けっこん]` -> `結婚します`)
  const stem = stemByKanjiAndReading.get(pairKey);
  if (stem) {
    return {
      kanji,
      reading,
      romaji: kanaToRomaji(reading),
      meaning: stem.meaning,
      chapter: stem.chapter,
      matchedWord:
        stem.kanji !== kanji
          ? {
              kanji: stem.kanji,
              kana: stem.kana,
              romaji: stem.romaji,
              ruby: stem.ruby,
              tts: stem.tts,
            }
          : undefined,
    };
  }

  // 3. Curated grammar-tag metalanguage glosses (exact kanji + reading)
  const grammarGloss = GRAMMAR_TERM_GLOSSES[pairKey];
  if (grammarGloss) {
    return {
      kanji,
      reading,
      romaji: kanaToRomaji(reading),
      meaning: grammarGloss,
    };
  }

  // 4. Exact kanji-only fallback (e.g. rendaku or reading variant) — preserve contextual reading
  const kanjiFallback = exactByKanji.get(cleanK);
  if (kanjiFallback) {
    return {
      kanji,
      reading,
      romaji: kanaToRomaji(reading),
      meaning: kanjiFallback.meaning,
      chapter: kanjiFallback.chapter,
    };
  }

  // 5. Single-kanji dictionary lookup (`KANJI_BY_CHAR` + 25 extra N5 kanji + runtime entries)
  if (cleanK.length === 1) {
    const builtInKanji = KANJI_BY_CHAR[cleanK] ?? extraKanjiByChar.get(cleanK);
    if (builtInKanji) {
      return {
        kanji,
        reading,
        romaji: kanaToRomaji(reading),
        meaning: builtInKanji.meaning,
        chapter: builtInKanji.chapter,
      };
    }
    const ext = externalKanjiByChar.get(cleanK);
    if (ext) {
      return {
        kanji,
        reading,
        romaji: kanaToRomaji(reading),
        meaning: ext.meaning,
        chapter: ext.chapter,
      };
    }
  }

  // 6. Always return reading + computed Hepburn romaji even for unindexed compounds
  if (pairKey === '日本料理|にほんりょうり') {
    return {
      kanji,
      reading,
      romaji: 'Nihon ryouri',
      meaning: { en: 'Japanese cuisine', es: 'comida japonesa' },
      tts: '日本料理',
    };
  }

  return {
    kanji,
    reading,
    romaji: kanaToRomaji(reading),
  };
}
