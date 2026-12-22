import type {
  BilingualText,
  GrammarChallenge,
  JpPhrase,
  Lang,
} from '../types/game';

export interface RubySegment {
  text: string;
  reading?: string;
}

/**
 * Parses inline ruby notation such as "新[あたら]しい カメラが ほしいです。"
 * into segments for <ruby> rendering or clean kanji extraction.
 *
 * Convention:
 * - Leading kana & punctuation (including full-width `：`, `「」`, `（）`, etc.) before
 *   kanji/digits inside `base[reading]` are split outside `<ruby>` so furigana sits only
 *   over the kanji/counter block (e.g. `：駅[えき]` -> `：` + `<ruby>駅<rt>えき</rt></ruby>`).
 * - Digits immediately preceding kanji inside `base[reading]` stay INSIDE `<ruby>` so
 *   number+counter compounds render accurately (`7時[しちじ]`, `3人[さんにん]`,
 *   `1年[いちねん]`, `12時半[じゅうにじはん]`, `第1幕[だいいちまく]`).
 */
export function parseRubySegments(rubyStr: string): RubySegment[] {
  const segments: RubySegment[] = [];
  const regex = /([^\s[\]]+?)\[([^\]]+)\]/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(rubyStr)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ text: rubyStr.slice(lastIndex, match.index) });
    }
    const fullBase = match[1];
    const reading = match[2];

    // Strip leading kana & punctuation (NOT digits) so furigana sits only on kanji / number+kanji
    const prefixMatch = fullBase.match(
      /^([ぁ-んァ-ヶー・、。！？：；「」『』（）().,?!:;…〜~]+)([0-9０-９\u4e00-\u9faf々]+.*)$/
    );
    if (prefixMatch && prefixMatch[1]) {
      segments.push({ text: prefixMatch[1] });
      segments.push({ text: prefixMatch[2], reading });
    } else {
      segments.push({ text: fullBase, reading });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < rubyStr.length) {
    segments.push({ text: rubyStr.slice(lastIndex) });
  }
  return segments;
}

/**
 * Targeted inline ruby matcher for mixed prose, grammar tags, formulas, and notes.
 * Matches kanji compounds (optionally preceded or interleaved with digits and 々/ヶ/ヵ)
 * followed immediately by `[reading]`, while leaving Latin text, quotes, punctuation,
 * and normal prose brackets untouched.
 */
export const INLINE_RUBY_RE =
  /([0-9０-９]*[\u4e00-\u9faf々ヶヵ][0-9０-９\u4e00-\u9faf々ヶヵ]*)\[([^\]]+)\]/g;

/** Strip inline `漢字[かんじ]` brackets to plain Kanji+Kana text (leaving non-ruby brackets intact). */
export function stripInlineRuby(text: string): string {
  if (!text.includes('[')) return text;
  return text.replace(INLINE_RUBY_RE, '$1');
}

/** Convert inline `漢字[かんじ]` annotations into their kana readings for kana-mode or search indexing. */
export function inlineRubyToKana(text: string): string {
  if (!text.includes('[')) return text;
  return text.replace(INLINE_RUBY_RE, '$2');
}

/** Strip furigana brackets to get Kanji+Kana text (preserving pedagogical word spaces) */
export function toPlainKanji(rubyStr: string): string {
  return rubyStr.replace(/\[[^\]]+\]/g, '');
}

/**
 * Strip furigana brackets AND remove pedagogical word spaces between Japanese
 * characters for authentic Kanji mode display.
 */
export function toNaturalKanji(rubyStr: string): string {
  const plain = toPlainKanji(rubyStr).trim();
  return plain
    .replace(
      /([\u3000-\u9faf\uff00-\uffef])[\s　]+(?=[\u3000-\u9faf\uff00-\uffef0-9])/g,
      '$1'
    )
    .replace(/([0-9])[\s　]+(?=[\u3000-\u9faf\uff00-\uffef])/g, '$1');
}

const JP_CHAR_RE = /[\u3000-\u9faf\uff00-\uffef]/;
const JP_OR_DIGIT_RE = /[\u3000-\u9faf\uff00-\uffef0-9]/;

/**
 * Collapses pedagogical word spaces between Japanese characters across parsed ruby
 * segments so Kanji mode can display authentic natural spacing while keeping every
 * kanji segment interactive for Kanji Peek inspection.
 */
export function compactKanjiSegments(segments: RubySegment[]): RubySegment[] {
  const cleaned = segments.map((seg) => {
    if (seg.reading) return seg;
    return {
      text: seg.text
        .replace(
          /([\u3000-\u9faf\uff00-\uffef])[\s　]+(?=[\u3000-\u9faf\uff00-\uffef0-9])/g,
          '$1'
        )
        .replace(/([0-9])[\s　]+(?=[\u3000-\u9faf\uff00-\uffef])/g, '$1'),
    };
  });

  const out: RubySegment[] = [];
  for (let i = 0; i < cleaned.length; i += 1) {
    const seg = cleaned[i];
    if (seg.reading) {
      out.push(seg);
      continue;
    }

    let text = seg.text;
    const prevText = out.length > 0 ? out[out.length - 1].text : '';
    const nextText = i + 1 < cleaned.length ? cleaned[i + 1].text : '';
    const prevLast = prevText ? prevText[prevText.length - 1] : '';
    const nextFirst = nextText ? nextText[0] : '';

    if (/^[\s　]+$/.test(text)) {
      if (
        (JP_CHAR_RE.test(prevLast) && JP_OR_DIGIT_RE.test(nextFirst)) ||
        (/[0-9]/.test(prevLast) && JP_CHAR_RE.test(nextFirst))
      ) {
        continue;
      }
      out.push(seg);
      continue;
    }

    if (/^[\s　]+/.test(text) && prevLast) {
      const firstAfter = text.replace(/^[\s　]+/, '')[0] ?? '';
      if (
        (JP_CHAR_RE.test(prevLast) && JP_OR_DIGIT_RE.test(firstAfter)) ||
        (/[0-9]/.test(prevLast) && JP_CHAR_RE.test(firstAfter))
      ) {
        text = text.replace(/^[\s　]+/, '');
      }
    }

    if (/[\s　]+$/.test(text) && nextFirst) {
      const trimmedEnd = text.replace(/[\s　]+$/, '');
      const textLast = trimmedEnd ? trimmedEnd[trimmedEnd.length - 1] : '';
      if (
        textLast &&
        ((JP_CHAR_RE.test(textLast) && JP_OR_DIGIT_RE.test(nextFirst)) ||
          (/[0-9]/.test(textLast) && JP_CHAR_RE.test(nextFirst)))
      ) {
        text = trimmedEnd;
      }
    }

    if (text) {
      out.push({ text });
    }
  }
  return out;
}

/** Strip both ASCII `[...]` and full-width `［...］` annotations plus whitespace for TTS */
export function cleanSpeechText(raw: string): string {
  return raw
    .replace(/\[[^\]]+\]/g, '')
    .replace(/［[^］]+］/g, '')
    .replace(/[\s　]+/g, '')
    .trim();
}

const HAS_KANJI_RE = /[\u4e00-\u9faf々]/;
const HAS_SENTENCE_PUNCT_RE = /[。！？]/;
const TTS_AMBIGUOUS_KANJI =
  /日本|明日|今日|昨日|何|人気|十分|上手|下手|大人|大変|行って|行きます|来ます|来て|開け|辛い|要り|着い|(?<![\u4e00-\u9faf々])[所下上中外前後右左間角方車空](?![\u4e00-\u9faf々])|[0-9０-９]+[時人年日階回台枚冊杯本分歳円]/;

/**
 * Clean string for Japanese TTS (bundled neural manifest & Web Speech API fallback).
 * Ensures isolated particles, isolated/short kanji words (tiles, vocab, visual cards),
 * and sentences with Japanese TTS homographs always use verified kana readings.
 */
export function toSpeechText(phrase: JpPhrase): string {
  if (phrase.tts) {
    return cleanSpeechText(phrase.tts);
  }

  const plainKanji = cleanSpeechText(phrase.ruby);
  const plainKana = cleanSpeechText(phrase.kana);

  // Isolated particle tiles must be spoken with their particle reading, not /ha/, /he/, or /wo/
  if (plainKanji === 'は' || plainKana === 'は') return 'わ';
  if (plainKanji === 'へ' || plainKana === 'へ') return 'え';
  if (plainKanji === 'を' || plainKana === 'を') return 'お';

  // Isolated kanji words, tiles, vocab cards, and short phrases frequently trigger
  // on'yomi misreads in TTS engines (e.g. isolated 車 -> "しゃ" instead of "くるま").
  if (
    plainKana &&
    HAS_KANJI_RE.test(plainKanji) &&
    (!HAS_SENTENCE_PUNCT_RE.test(plainKanji) || plainKanji.length <= 6)
  ) {
    return plainKana;
  }

  // Prefer explicit kana when a full sentence contains common TTS homographs or counters
  if (TTS_AMBIGUOUS_KANJI.test(plainKanji) && plainKana) {
    return plainKana;
  }

  return plainKanji || plainKana;
}

const HAS_JAPANESE_RE = /[\u3040-\u30ff\u4e00-\u9faf々]/;

/** Convert full-width ASCII letters & digits to half-width ASCII */
function toHalfWidthAscii(str: string): string {
  return str
    .replace(/[０-９]/g, (ch) => String.fromCharCode(ch.charCodeAt(0) - 0xfee0))
    .replace(/[Ａ-Ｚａ-ｚ]/g, (ch) =>
      String.fromCharCode(ch.charCodeAt(0) - 0xfee0)
    );
}

/**
 * Common N5 Kanji/Kana & polite-negative equivalences applied symmetrically to
 * Japanese-script answers so natural IME Kanji output is never unfairly rejected.
 */
const JP_EQUIVALENCES: Array<[RegExp, string]> = [
  [/ではありません/g, 'じゃありません'],
  [/たくありません/g, 'たくないです'],
  [/ほしくありません/g, 'ほしくないです'],
  [/欲しくありません/g, 'ほしくないです'],
  [/欲しくないです/g, 'ほしくないです'],
  [/欲しい/g, 'ほしい'],
  [/私/g, 'わたし'],
  [/今日/g, 'きょう'],
  [/一番/g, 'いちばん'],
  [/寿司/g, 'すし'],
  [/鮨/g, 'すし'],
  [/箸/g, 'はし'],
  [/鞄/g, 'かばん'],
  [/何か/g, 'なにか'],
  [/お腹/g, 'おなか'],
  [/空きました/g, 'すきました'],
  [/乾きました/g, 'かわきました'],
  [/喉/g, 'のど'],
  [/疲れました/g, 'つかれました'],
  [/暖かい|温かい/g, 'あたたかい'],
  [/冷たい/g, 'つめたい'],
  [/美味しい/g, 'おいしい'],
  [/綺麗/g, 'きれい'],
  [/物/g, 'もの'],
  [/所/g, 'ところ'],
  [/一つ|1つ/g, 'ひとつ'],
  [/二つ|2つ/g, 'ふたつ'],
  [/三つ|3つ/g, 'みっつ'],
  [/四つ|4つ/g, 'よっつ'],
  [/五つ|5つ/g, 'いつつ'],
  [/七時|7時/g, 'しちじ'],
  [/十二時半|12時半/g, 'じゅうにじはん'],
  [/一年|1年/g, 'いちねん'],
  [/三人|3人/g, 'さんにん'],
];

function applyJpEquivalences(text: string): string {
  let out = text;
  for (const [pattern, replacement] of JP_EQUIVALENCES) {
    out = out.replace(pattern, replacement);
  }
  return out;
}

/**
 * Normalizes Romaji input/candidates symmetrically:
 * - Macrons & katakana dashes (`ra-men` -> `raamen` -> `ramen`)
 * - Spaced particle tolerance (`ha` -> `wa`, `he` -> `e`, `wo` -> `o`)
 * - Polite negative variants (`dewa/deha arimasen` -> `ja arimasen`, `taku arimasen` -> `takunai desu`)
 * - Kunrei / IME variants (`si`->`shi`, `ti`->`chi`, `tu`->`tsu`, `hu`->`fu`, `jya`->`ja`, `ty`->`ch`, `nn`->`n`, `m(?=[bp])`->`n`)
 * - Symmetric long vowels (`oo`/`ou`/`oh` -> `o`, `uu` -> `u`, `aa` -> `a`, `ii` -> `i`, `ee` -> `e`)
 */
function normalizeRomajiCore(raw: string): string {
  let s = toHalfWidthAscii(raw)
    .trim()
    .toLowerCase()
    .replace(/ō|ô/g, 'ou')
    .replace(/ū|û/g, 'uu')
    .replace(/ā|â/g, 'aa')
    .replace(/ī|î/g, 'ii')
    .replace(/ē|ê/g, 'ee')
    // Convert katakana dash in romaji (ra-men, ko-hi-, depa-to) to doubled vowel
    .replace(/([aiueo])[-ー]/g, '$1$1')
    // Replace punctuation with spaces first so word-boundary particle checks stay intact
    .replace(/[。、！？.,!?"「」『』（）()~〜・\-ー]/g, ' ')
    .replace(/n'/g, 'n')
    .replace(/'/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Spaced polite-negative equivalences
  s = s
    .replace(/\bde\s*(?:wa|ha)\s*arimasen\b/g, 'ja arimasen')
    .replace(/\b(?:dewa|deha)\s+arimasen\b/g, 'ja arimasen')
    .replace(/taku\s+arimasen\b/g, 'takunai desu')
    .replace(/hoshiku\s+arimasen\b/g, 'hoshikunai desu');

  // Spaced particle forgiveness
  s = s
    .replace(/\bha\b/g, 'wa')
    .replace(/\bhe\b/g, 'e')
    .replace(/\bwo\b/g, 'o');

  // Collapse spaces and normalize spelling variants
  s = s
    .replace(/\s+/g, '')
    .replace(/dewaarimasen|dehaarimasen/g, 'jaarimasen')
    .replace(/takuarimasen/g, 'takunaidesu')
    .replace(/hoshikuarimasen/g, 'hoshikunaidesu')
    .replace(/wo/g, 'o')
    // Kunrei / IME variants
    .replace(/jya/g, 'ja')
    .replace(/jyu/g, 'ju')
    .replace(/jyo/g, 'jo')
    .replace(/zya/g, 'ja')
    .replace(/zyu/g, 'ju')
    .replace(/zyo/g, 'jo')
    .replace(/sya/g, 'sha')
    .replace(/syu/g, 'shu')
    .replace(/syo/g, 'sho')
    .replace(/tya/g, 'cha')
    .replace(/tyu/g, 'chu')
    .replace(/tyo/g, 'cho')
    .replace(/cya/g, 'cha')
    .replace(/cyu/g, 'chu')
    .replace(/cyo/g, 'cho')
    .replace(/ty/g, 'ch')
    .replace(/si/g, 'shi')
    .replace(/ti/g, 'chi')
    .replace(/tu/g, 'tsu')
    .replace(/(?<![cs])hu/g, 'fu')
    .replace(/zi/g, 'ji')
    .replace(/dzu/g, 'zu')
    .replace(/nn/g, 'n')
    .replace(/m(?=[bp])/g, 'n')
    // Symmetric long-vowel canonicalization
    .replace(/oh/g, 'ou')
    .replace(/ou|oo/g, 'o')
    .replace(/uu/g, 'u')
    .replace(/aa/g, 'a')
    .replace(/ii/g, 'i')
    .replace(/ee/g, 'e');

  return s;
}

/**
 * Normalizes user typed input (Romaji, Kana, or Kanji) for forgiving comparison.
 * Handles long vowels, punctuation, spaces, full-width digits/letters, and case.
 */
export function normalizeJapaneseInput(raw: string): string {
  const halfWidth = toHalfWidthAscii(raw).trim();
  if (!halfWidth) return '';

  if (HAS_JAPANESE_RE.test(halfWidth)) {
    const stripped = halfWidth
      .toLowerCase()
      .replace(/[\s　。、！？.,!?'"「」『』（）()~〜・]/g, '');
    return applyJpEquivalences(stripped);
  }

  return normalizeRomajiCore(halfWidth);
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Build a regex from a space-separated Romaji candidate that also forgives
 * spaceless particle spelling (`wa`<->`ha`, `e`<->`he`, `o`<->`wo`) right at
 * the candidate's known particle boundaries.
 */
function buildRomajiParticleRegex(romajiCandidate: string): RegExp | null {
  const cleaned = toHalfWidthAscii(romajiCandidate)
    .trim()
    .toLowerCase()
    .replace(/[。、！？.,!?"「」『』（）()~〜・]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  if (!cleaned) return null;

  const tokens = cleaned.split(' ');
  const parts = tokens.map((tok) => {
    const normTok = normalizeRomajiCore(tok);
    if (!normTok) return '';
    if (normTok === 'wa') return '(?:wa|ha)';
    if (normTok === 'e') return '(?:e|he)';
    if (normTok === 'o') return '(?:o|wo)';
    return escapeRegExp(normTok);
  });

  const pattern = `^${parts.join('')}$`;
  try {
    return new RegExp(pattern);
  } catch {
    return null;
  }
}

function isGrammarChallenge(
  val: GrammarChallenge | JpPhrase
): val is GrammarChallenge {
  return 'solution' in val && 'tiles' in val;
}

/**
 * Checks if typed input matches the canonical solution, any accepted tile sequence
 * (including mixed Kanji/Kana combinations and Romaji particle variants), or any
 * extra accepted variant.
 *
 * Accepts either `(input, challenge)` (preferred) or `(input, solution, extraAccepted)`
 * for backward compatibility.
 */
export function matchesTypedAnswer(
  input: string,
  challengeOrSolution: GrammarChallenge | JpPhrase,
  extraAccepted: string[] = []
): boolean {
  const normInput = normalizeJapaneseInput(input);
  if (!normInput) return false;

  const isJpInput = HAS_JAPANESE_RE.test(input);
  const solution = isGrammarChallenge(challengeOrSolution)
    ? challengeOrSolution.solution
    : challengeOrSolution;
  const allExtras = [
    ...(isGrammarChallenge(challengeOrSolution)
      ? (challengeOrSolution.extraAcceptedInputs ?? [])
      : []),
    ...extraAccepted,
  ];

  // Collect raw candidates (Japanese script and Romaji)
  const rawCandidates: string[] = [
    solution.kana,
    toPlainKanji(solution.ruby),
    solution.romaji,
    ...allExtras,
  ];

  const romajiCandidates: string[] = [solution.romaji];
  for (const extra of allExtras) {
    if (!HAS_JAPANESE_RE.test(extra)) {
      romajiCandidates.push(extra);
    }
  }

  // If full GrammarChallenge is passed, derive candidates from EVERY acceptedTileSequence
  const tileSequenceRegexes: RegExp[] = [];
  if (isGrammarChallenge(challengeOrSolution)) {
    const tileMap = new Map(
      challengeOrSolution.tiles.map((tile) => [tile.id, tile])
    );

    for (const seq of challengeOrSolution.acceptedTileSequences) {
      const seqTiles = seq
        .map((id) => tileMap.get(id))
        .filter((tile): tile is NonNullable<typeof tile> => Boolean(tile));

      if (seqTiles.length !== seq.length || seqTiles.length === 0) continue;

      const joinedKanji = seqTiles.map((t) => toPlainKanji(t.jp.ruby)).join('');
      const joinedKana = seqTiles.map((t) => t.jp.kana).join('');
      const joinedRomaji = seqTiles.map((t) => t.jp.romaji).join(' ');

      rawCandidates.push(joinedKanji, joinedKana, joinedRomaji);
      romajiCandidates.push(joinedRomaji);

      // Build token-level mixed Kanji/Kana regex so any natural mix passes
      if (isJpInput) {
        const tokenParts = seqTiles.map((tile) => {
          const forms = new Set<string>();
          const kForm = normalizeJapaneseInput(toPlainKanji(tile.jp.ruby));
          const hForm = normalizeJapaneseInput(tile.jp.kana);
          if (kForm) forms.add(kForm);
          if (hForm) forms.add(hForm);
          return `(?:${Array.from(forms).map(escapeRegExp).join('|')})`;
        });
        try {
          tileSequenceRegexes.push(new RegExp(`^${tokenParts.join('')}$`));
        } catch {
          // ignore malformed regex fallback
        }
      }
    }
  }

  // Direct normalized set check (covers Kana, Kanji, Romaji, N5 equivalences, long vowels)
  const normalizedSet = new Set<string>();
  for (const cand of rawCandidates) {
    const normCand = normalizeJapaneseInput(cand);
    if (normCand) normalizedSet.add(normCand);
  }
  if (normalizedSet.has(normInput)) {
    return true;
  }

  // Mixed Kanji/Kana tile-level match for Japanese-script input
  if (isJpInput) {
    for (const re of tileSequenceRegexes) {
      if (re.test(normInput)) return true;
    }
    return false;
  }

  // Spaceless particle-boundary forgiveness for Romaji input (e.g. `watashihakyoutohe...`)
  for (const romajiCand of romajiCandidates) {
    const re = buildRomajiParticleRegex(romajiCand);
    if (re && re.test(normInput)) {
      return true;
    }
  }

  return false;
}

/**
 * Fallback translations for legacy plain-string `grammarTag` values previously saved
 * in `localStorage` SRS cards before bilingual grammar tags were introduced.
 * Ordered from most specific multi-word phrases to single tokens.
 */
const LEGACY_ES_GRAMMAR_TAG_REPLACEMENTS: ReadonlyArray<
  readonly [RegExp, string]
> = [
  [/\bPast Desire\b/g, 'Deseo pasado'],
  [/\bOffering Help\b/g, 'Ofrecer ayuda'],
  [/\bOngoing Action\b/g, 'Acción en curso'],
  [/\bPast Affirmative\b/g, 'Pasado afirmativo'],
  [/\bPast Negative\b/g, 'Pasado negativo'],
  [/\bDirect Object\b/g, 'Objeto directo'],
  [/\bAction Location\b/g, 'Lugar de la acción'],
  [/\bMeeting Someone\b/g, 'Encontrarse con alguien'],
  [/\bPolite Invitation\b/g, 'Invitación cortés'],
  [/\bAccepting & Suggesting\b/g, 'Aceptar y proponer'],
  [/\bTool \/ Utensil\b/g, 'Herramienta / utensilio'],
  [/\bLanguage Means\b/g, 'Medio lingüístico'],
  [/\bNoun Modifier\b/g, 'Modificador de sustantivo'],
  [/\bAsking Impressions\b/g, 'Pedir impresiones'],
  [/\bContrasting Qualities\b/g, 'Contraste de cualidades'],
  [/\bDegree Adverbs\b/g, 'Adverbios de grado'],
  [/\bGiving Reasons\b/g, 'Dar motivos'],
  [/\bAnimate Existence\b/g, 'Existencia (seres vivos)'],
  [/\bWhere Is Someone\?/g, '¿Dónde está alguien?'],
  [/\bWhere Is It\?/g, '¿Dónde está?'],
  [/\bBetween A and B\b/g, 'Entre A y B'],
  [/\bPeople Counter\b/g, 'Contador de personas'],
  [/\bFlat Counter\b/g, 'Contador de objetos planos'],
  [/\bChoice of Two\b/g, 'Elegir entre dos'],
  [/\bChaining Actions\b/g, 'Encadenar acciones'],
  [/\bAfter Doing\b/g, 'Después de hacer'],
  [/\bJoining Adjectives\b/g, 'Unir adjetivos'],
  [/\bAsking "How\?"/g, 'Preguntar "¿cómo?"'],
  [/\bAsking "When\?"/g, 'Preguntar "¿cuándo?"'],
  [/\bAsking Location\b/g, 'Preguntar ubicación'],
  [/\bAsking Price\b/g, 'Preguntar precio'],
  [/\bAsking Age\b/g, 'Preguntar edad'],
  [/\bPolite Direction\b/g, 'Dirección cortés'],
  [/\bStore Floors\b/g, 'Pisos de la tienda'],
  [/\bTelling Time\b/g, 'Decir la hora'],
  [/\bOperating Hours\b/g, 'Horarios'],
  [/\bDaily Habit\b/g, 'Rutina diaria'],
  [/\bChoice Question\b/g, 'Pregunta de opción'],
  [/\bCorrecting Politely\b/g, 'Corregir con cortesía'],
  [/\bOn Foot \(No で!\)/g, 'A pie (¡sin で!)'],
  [/\bGroup III Irregular\b/g, 'Grupo III irregular'],
  [/\bTopic Contrast\b/g, 'Contraste de tema'],
  [/\bAbility with Noun\b/g, 'Habilidad con sustantivo'],
  [/\bBefore Doing\b/g, 'Antes de hacer'],
  [/\bNot Easily\b/g, 'No fácilmente'],
  [/\bNever Experienced\b/g, 'Nunca haber hecho'],
  [/\bExample Activities\b/g, 'Ejemplos de actividades'],
  [/\bGradual Change\b/g, 'Cambio gradual'],
  [/\bPast Adj\b/g, 'Adj. en pasado'],
  [/\bV-stem\b/g, 'raíz -masu'],
  [/\bAffiliation\b/g, 'Pertenencia'],
  [/\bCh\.\s*/g, 'Cap. '],
  [/\bGroup\b/g, 'Grupo'],
  [/\bException\b/g, 'Excepción'],
  [/\bOffer\b/g, 'Ofrecer ayuda'],
  [/\bWeather\b/g, 'Clima'],
  [/\bFinale\b/g, 'Cierre'],
  [/\bStatement\b/g, 'Afirmación'],
  [/\bNegative\b/g, 'Negación'],
  [/\bAlso\b/g, 'También'],
  [/\bOwnership\b/g, 'Posesión'],
  [/\bOrigin\b/g, 'Origen'],
  [/\bCountry\b/g, 'País'],
  [/\bTransport\b/g, 'Transporte'],
  [/\bPlace\b/g, 'Lugar'],
  [/\bPerson\b/g, 'Persona'],
  [/\bCompanion\b/g, 'Compañía'],
  [/\bNowhere\b/g, 'Ningún lugar'],
  [/\bGiving\b/g, 'Dar'],
  [/\bReceiving\b/g, 'Recibir'],
  [/\bAlready\?/g, '¿Ya?'],
  [/\bLikes\b/g, 'Gustos'],
  [/\bSkill\b/g, 'Habilidad'],
  [/\bPossession\b/g, 'Posesión'],
  [/\bExamples\b/g, 'Ejemplos'],
  [/\bFrequency\b/g, 'Frecuencia'],
  [/\bDuration\b/g, 'Duración'],
  [/\bOnly\b/g, 'Solo'],
  [/\bComparison\b/g, 'Comparación'],
  [/\bSuperlative\b/g, 'Superlativo'],
  [/\bPermission\b/g, 'Permiso'],
  [/\bProhibition\b/g, 'Prohibición'],
  [/\bState\b/g, 'Estado'],
  [/\bAttributes\b/g, 'Atributos'],
  [/\bAbility\b/g, 'Habilidad'],
  [/\bHobbies\b/g, 'Pasatiempos'],
  [/\bExperience\b/g, 'Experiencia'],
  [/\bBecoming\b/g, 'Convertirse en'],
  [/\bCounters\b/g, 'Contadores'],
  [/\bMeans\b/g, 'Medio'],
  [/\bObject\b/g, 'Objeto'],
  [/\bTool\b/g, 'Herramienta'],
  [/\bReason\b/g, 'Motivo'],
  [/\bTime\b/g, 'Hora'],
  [/\bVerb\b/g, 'Verbo'],
  [/\bNoun\b/g, 'Sustantivo'],
  [/\bAdj\b(?!\.)/g, 'Adj.'],
  [/\bvs\b(?!\.)/g, 'vs.'],
];

/**
 * Formats a `grammarTag`, `formula`, or `keyPattern` for the active UI language.
 * Preserves inline `漢字[かんじ]` furigana and gracefully translates legacy plain-string
 * tags from older `localStorage` SRS saves when displayed in Spanish (`es`).
 */
export function formatGrammarTag(
  tag: string | BilingualText,
  lang: Lang
): string {
  if (typeof tag !== 'string') {
    return tag[lang];
  }
  if (lang === 'en') {
    return tag;
  }
  let out = tag;
  for (const [pattern, replacement] of LEGACY_ES_GRAMMAR_TAG_REPLACEMENTS) {
    out = out.replace(pattern, replacement);
  }
  return out;
}
