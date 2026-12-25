import type { ChapterId, VocabItem } from '../../types/game';

/**
 * Minna no Nihongo I · Chapters 1–12 Vocabulary Expansion Pack.
 * Authentic textbook vocabulary (deduplicated against each chapter's core vocabList)
 * with accurate verb groups, ruby furigana, safe TTS overrides, and natural
 * Latin American Spanish translations.
 */
export const EXTRA_VOCAB_CH01_12: Partial<Record<ChapterId, VocabItem[]>> = {
  // ===========================================================================
  // CHAPTER 1 · INTRODUCTIONS & BASICS (+24 words)
  // ===========================================================================
  1: [
    {
      id: 'vx01-1',
      jp: { ruby: 'あなた', kana: 'あなた', romaji: 'anata' },
      meaning: { en: 'you', es: 'tú / usted' },
      tag: { en: 'Pronoun', es: 'Pronombre' },
    },
    {
      id: 'vx01-2',
      jp: {
        ruby: 'あの 方[かた]',
        kana: 'あの かた',
        romaji: 'ano kata',
        tts: 'あのかた',
      },
      meaning: { en: 'that person (polite)', es: 'esa persona (cortés)' },
      tag: { en: 'Pronoun', es: 'Pronombre' },
    },
    {
      id: 'vx01-3',
      jp: { ruby: '教師[きょうし]', kana: 'きょうし', romaji: 'kyoushi' },
      meaning: {
        en: 'teacher (own profession)',
        es: 'profesor / docente (profesión propia)',
      },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx01-4',
      jp: {
        ruby: '銀行員[ぎんこういん]',
        kana: 'ぎんこういん',
        romaji: 'ginkouin',
      },
      meaning: { en: 'bank employee', es: 'empleado bancario' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx01-5',
      jp: {
        ruby: '研究者[けんきゅうしゃ]',
        kana: 'けんきゅうしゃ',
        romaji: 'kenkyuusha',
      },
      meaning: { en: 'researcher', es: 'investigador' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx01-6',
      jp: { ruby: 'エンジニア', kana: 'エンジニア', romaji: 'enjinia' },
      meaning: { en: 'engineer', es: 'ingeniero' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx01-7',
      jp: { ruby: '病院[びょういん]', kana: 'びょういん', romaji: 'byouin' },
      meaning: { en: 'hospital', es: 'hospital' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx01-8',
      jp: {
        ruby: 'だれ（どなた）',
        kana: 'だれ（どなた）',
        romaji: 'dare (donata)',
        tts: 'だれ、どなた',
      },
      meaning: { en: 'who (polite: donata)', es: 'quién (cortés: donata)' },
      tag: { en: 'Question', es: 'Pregunta' },
    },
    {
      id: 'vx01-9',
      jp: { ruby: '〜歳[さい]', kana: '〜さい', romaji: '~sai', tts: 'さい' },
      meaning: { en: '... years old', es: '... años (de edad)' },
      tag: { en: 'Counter', es: 'Contador' },
    },
    {
      id: 'vx01-10',
      jp: { ruby: '〜さん', kana: '〜さん', romaji: '~san', tts: 'さん' },
      meaning: {
        en: 'Mr. / Ms. (polite title)',
        es: 'Sr. / Sra. (sufijo de cortesía)',
      },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx01-11',
      jp: { ruby: '〜人[じん]', kana: '〜じん', romaji: '~jin', tts: 'じん' },
      meaning: {
        en: 'nationality suffix (e.g. Japanese)',
        es: 'sufijo de nacionalidad',
      },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx01-12',
      jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
      meaning: { en: 'yes', es: 'sí' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx01-13',
      jp: { ruby: 'いいえ', kana: 'いいえ', romaji: 'iie' },
      meaning: { en: 'no', es: 'no' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx01-14',
      jp: {
        ruby: '失礼[しつれい]ですが',
        kana: 'しつれいですが',
        romaji: 'shitsurei desu ga',
      },
      meaning: { en: 'excuse me, but...', es: 'disculpe, pero...' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx01-15',
      jp: {
        ruby: 'お名前[なまえ]は',
        kana: 'おなまえは',
        romaji: 'onamae wa',
        tts: 'お名前は？',
      },
      meaning: { en: 'may I have your name?', es: '¿cuál es su nombre?' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx01-16',
      jp: {
        ruby: '〜から 来[き]ました',
        kana: '〜から きました',
        romaji: '~kara kimashita',
        tts: 'からきました',
      },
      meaning: { en: 'I came from ...', es: 'vine de ... / soy de ...' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx01-17',
      jp: { ruby: 'こちらこそ', kana: 'こちらこそ', romaji: 'kochira koso' },
      meaning: {
        en: 'likewise / the pleasure is mine',
        es: 'igualmente / el gusto es mío',
      },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx01-18',
      jp: {
        ruby: '日本[にほん]',
        kana: 'にほん',
        romaji: 'Nihon',
        tts: 'にほん',
      },
      meaning: { en: 'Japan', es: 'Japón' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx01-19',
      jp: { ruby: 'アメリカ', kana: 'アメリカ', romaji: 'Amerika' },
      meaning: { en: 'United States', es: 'Estados Unidos' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx01-20',
      jp: { ruby: 'イギリス', kana: 'イギリス', romaji: 'Igirisu' },
      meaning: { en: 'United Kingdom', es: 'Reino Unido' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx01-21',
      jp: {
        ruby: '韓国[かんこく]',
        kana: 'かんこく',
        romaji: 'Kankoku',
        tts: 'かんこく',
      },
      meaning: { en: 'South Korea', es: 'Corea del Sur' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx01-22',
      jp: {
        ruby: '中国[ちゅうごく]',
        kana: 'ちゅうごく',
        romaji: 'Chuugoku',
        tts: 'ちゅうごく',
      },
      meaning: { en: 'China', es: 'China' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx01-23',
      jp: { ruby: 'ブラジル', kana: 'ブラジル', romaji: 'Burajiru' },
      meaning: { en: 'Brazil', es: 'Brasil' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx01-24',
      jp: { ruby: 'アルゼンチン', kana: 'アルゼンチン', romaji: 'Aruzenchin' },
      meaning: { en: 'Argentina', es: 'Argentina' },
      tag: { en: 'Place', es: 'Lugar' },
    },
  ],

  // ===========================================================================
  // CHAPTER 2 · THIS, THAT & EVERYDAY OBJECTS (+24 words)
  // ===========================================================================
  2: [
    {
      id: 'vx02-1',
      jp: { ruby: '雑誌[ざっし]', kana: 'ざっし', romaji: 'zasshi' },
      meaning: { en: 'magazine', es: 'revista' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-2',
      jp: { ruby: '新聞[しんぶん]', kana: 'しんぶん', romaji: 'shinbun' },
      meaning: { en: 'newspaper', es: 'diario / periódico' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-3',
      jp: { ruby: '手帳[てちょう]', kana: 'てちょう', romaji: 'techou' },
      meaning: { en: 'pocket notebook', es: 'agenda de bolsillo' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-4',
      jp: { ruby: '名刺[めいし]', kana: 'めいし', romaji: 'meishi' },
      meaning: { en: 'business card', es: 'tarjeta personal' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-5',
      jp: { ruby: '鉛筆[えんぴつ]', kana: 'えんぴつ', romaji: 'enpitsu' },
      meaning: { en: 'pencil', es: 'lápiz' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-6',
      jp: {
        ruby: 'シャープペンシル',
        kana: 'シャープペンシル',
        romaji: 'shaapupenshiru',
      },
      meaning: { en: 'mechanical pencil', es: 'portaminas' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-7',
      jp: { ruby: 'テレビ', kana: 'テレビ', romaji: 'terebi' },
      meaning: { en: 'television', es: 'televisor' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-8',
      jp: { ruby: 'カメラ', kana: 'カメラ', romaji: 'kamera' },
      meaning: { en: 'camera', es: 'cámara' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-9',
      jp: {
        ruby: 'コンピューター',
        kana: 'コンピューター',
        romaji: 'konpyuutaa',
      },
      meaning: { en: 'computer', es: 'computadora' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-10',
      jp: {
        ruby: '車[くるま]',
        kana: 'くるま',
        romaji: 'kuruma',
        tts: 'くるま',
      },
      meaning: { en: 'car', es: 'auto' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-11',
      jp: {
        ruby: '机[つくえ]',
        kana: 'つくえ',
        romaji: 'tsukue',
        tts: 'つくえ',
      },
      meaning: { en: 'desk', es: 'escritorio' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-12',
      jp: { ruby: 'いす', kana: 'いす', romaji: 'isu' },
      meaning: { en: 'chair', es: 'silla' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-13',
      jp: { ruby: 'チョコレート', kana: 'チョコレート', romaji: 'chokoreeto' },
      meaning: { en: 'chocolate', es: 'chocolate' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-14',
      jp: { ruby: 'コーヒー', kana: 'コーヒー', romaji: 'koohii' },
      meaning: { en: 'coffee', es: 'café' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-15',
      jp: {
        ruby: 'お土産[みやげ]',
        kana: 'おみやげ',
        romaji: 'omiyage',
        tts: 'おみやげ',
      },
      meaning: { en: 'souvenir', es: 'souvenir / recuerdo de viaje' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-16',
      jp: { ruby: '英語[えいご]', kana: 'えいご', romaji: 'eigo' },
      meaning: { en: 'English language', es: 'idioma inglés' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-17',
      jp: {
        ruby: '日本語[にほんご]',
        kana: 'にほんご',
        romaji: 'Nihongo',
        tts: 'にほんご',
      },
      meaning: { en: 'Japanese language', es: 'idioma japonés' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx02-18',
      jp: { ruby: '何[なん]', kana: 'なん', romaji: 'nan', tts: 'なん' },
      meaning: { en: 'what', es: 'qué' },
      tag: { en: 'Question', es: 'Pregunta' },
    },
    {
      id: 'vx02-19',
      jp: { ruby: 'そうです', kana: 'そうです', romaji: 'sou desu' },
      meaning: { en: "that's right / so it is", es: 'así es / exacto' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx02-20',
      jp: { ruby: 'ちがいます', kana: 'ちがいます', romaji: 'chigaimasu' },
      meaning: {
        en: "no, it isn't / that's wrong",
        es: 'no, no es así / está equivocado',
      },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx02-21',
      jp: { ruby: 'あのう', kana: 'あのう', romaji: 'anou' },
      meaning: { en: 'um... / excuse me...', es: 'disculpe... / este...' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx02-22',
      jp: {
        ruby: 'ほんの 気持[きも]ちです',
        kana: 'ほんの きもちです',
        romaji: 'hon no kimochi desu',
        tts: 'ほんのきもちです',
      },
      meaning: {
        en: "it's just a small token",
        es: 'es solo un pequeño detalle',
      },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx02-23',
      jp: { ruby: 'どうぞ', kana: 'どうぞ', romaji: 'douzo' },
      meaning: { en: 'please / here you go', es: 'adelante / aquí tienes' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx02-24',
      jp: { ruby: 'どうも', kana: 'どうも', romaji: 'doumo' },
      meaning: { en: 'thanks', es: 'gracias' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
  ],

  // ===========================================================================
  // CHAPTER 3 · PLACES, FLOORS & SHOPPING (+25 words)
  // ===========================================================================
  3: [
    {
      id: 'vx03-1',
      jp: { ruby: 'そちら', kana: 'そちら', romaji: 'sochira' },
      meaning: { en: 'that way / there (polite)', es: 'por ahí (cortés)' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-2',
      jp: { ruby: '教室[きょうしつ]', kana: 'きょうしつ', romaji: 'kyoushitsu' },
      meaning: { en: 'classroom', es: 'aula' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-3',
      jp: { ruby: '食堂[しょくどう]', kana: 'しょくどう', romaji: 'shokudou' },
      meaning: { en: 'cafeteria / dining hall', es: 'comedor' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-4',
      jp: { ruby: '事務所[じむしょ]', kana: 'じむしょ', romaji: 'jimusho' },
      meaning: { en: 'office', es: 'oficina' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-5',
      jp: {
        ruby: '会議室[かいぎしつ]',
        kana: 'かいぎしつ',
        romaji: 'kaigishitsu',
      },
      meaning: { en: 'conference room', es: 'sala de reuniones' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-6',
      jp: {
        ruby: '受付[うけつけ]',
        kana: 'うけつけ',
        romaji: 'uketsuke',
        tts: 'うけつけ',
      },
      meaning: { en: 'reception desk', es: 'recepción' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-7',
      jp: { ruby: '部屋[へや]', kana: 'へや', romaji: 'heya', tts: 'へや' },
      meaning: { en: 'room', es: 'habitación / cuarto' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-8',
      jp: {
        ruby: 'お手洗[てあら]い',
        kana: 'おてあらい',
        romaji: 'otearai',
        tts: 'おてあらい',
      },
      meaning: { en: 'restroom (polite)', es: 'baño (cortés)' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-9',
      jp: { ruby: '階段[かいだん]', kana: 'かいだん', romaji: 'kaidan' },
      meaning: { en: 'stairs / staircase', es: 'escalera' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-10',
      jp: {
        ruby: '国[くに]（お国[くに]）',
        kana: 'くに（おくに）',
        romaji: 'kuni (okuni)',
        tts: 'くに、おくに',
      },
      meaning: {
        en: 'country (polite: okuni)',
        es: 'país (cortés: okuni)',
      },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-11',
      jp: { ruby: '会社[かいしゃ]', kana: 'かいしゃ', romaji: 'kaisha' },
      meaning: { en: 'company', es: 'empresa' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-12',
      jp: { ruby: 'うち', kana: 'うち', romaji: 'uchi' },
      meaning: { en: 'house / home', es: 'casa / hogar' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-13',
      jp: { ruby: '電話[でんわ]', kana: 'でんわ', romaji: 'denwa' },
      meaning: { en: 'telephone', es: 'teléfono' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx03-14',
      jp: { ruby: 'ネクタイ', kana: 'ネクタイ', romaji: 'nekutai' },
      meaning: { en: 'necktie', es: 'corbata' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx03-15',
      jp: { ruby: 'ワイン', kana: 'ワイン', romaji: 'wain' },
      meaning: { en: 'wine', es: 'vino' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx03-16',
      jp: { ruby: '地下[ちか]', kana: 'ちか', romaji: 'chika' },
      meaning: { en: 'basement / underground', es: 'subsuelo / sótano' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx03-17',
      jp: {
        ruby: '何階[なんがい]',
        kana: 'なんがい',
        romaji: 'nangai',
        tts: 'なんがい',
      },
      meaning: { en: 'which floor', es: 'qué piso' },
      tag: { en: 'Question', es: 'Pregunta' },
    },
    {
      id: 'vx03-18',
      jp: { ruby: '〜円[えん]', kana: '〜えん', romaji: '~en', tts: 'えん' },
      meaning: { en: '... yen', es: '... yenes' },
      tag: { en: 'Counter', es: 'Contador' },
    },
    {
      id: 'vx03-19',
      jp: { ruby: '百[ひゃく]', kana: 'ひゃく', romaji: 'hyaku', tts: 'ひゃく' },
      meaning: { en: 'hundred (100)', es: 'cien (100)' },
      tag: { en: 'Counter', es: 'Contador' },
    },
    {
      id: 'vx03-20',
      jp: { ruby: '千[せん]', kana: 'せん', romaji: 'sen', tts: 'せん' },
      meaning: { en: 'thousand (1,000)', es: 'mil (1000)' },
      tag: { en: 'Counter', es: 'Contador' },
    },
    {
      id: 'vx03-21',
      jp: { ruby: '万[まん]', kana: 'まん', romaji: 'man', tts: 'まん' },
      meaning: { en: 'ten thousand (10,000)', es: 'diez mil (10 000)' },
      tag: { en: 'Counter', es: 'Contador' },
    },
    {
      id: 'vx03-22',
      jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
      meaning: { en: "excuse me / I'm sorry", es: 'disculpe / perdón' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx03-23',
      jp: {
        ruby: '見[み]せて ください',
        kana: 'みせて ください',
        romaji: 'misete kudasai',
        tts: 'みせてください',
      },
      meaning: { en: 'please show me', es: 'muéstreme, por favor' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx03-24',
      jp: { ruby: 'じゃ', kana: 'じゃ', romaji: 'ja' },
      meaning: { en: 'well then / in that case', es: 'bueno, entonces' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx03-25',
      jp: {
        ruby: '〜を ください',
        kana: '〜を ください',
        romaji: '~o kudasai',
        tts: 'をください',
      },
      meaning: { en: 'please give me ...', es: 'deme ..., por favor' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
  ],

  // ===========================================================================
  // CHAPTER 4 · TIME, DAYS & DAILY SCHEDULE (+26 words)
  // ===========================================================================
  4: [
    {
      id: 'vx04-1',
      jp: { ruby: '銀行[ぎんこう]', kana: 'ぎんこう', romaji: 'ginkou' },
      meaning: { en: 'bank', es: 'banco' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx04-2',
      jp: {
        ruby: '郵便局[ゆうびんきょく]',
        kana: 'ゆうびんきょく',
        romaji: 'yuubinkyoku',
      },
      meaning: { en: 'post office', es: 'correo' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx04-3',
      jp: { ruby: '図書館[としょかん]', kana: 'としょかん', romaji: 'toshokan' },
      meaning: { en: 'library', es: 'biblioteca' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx04-4',
      jp: {
        ruby: '美術館[びじゅつかん]',
        kana: 'びじゅつかん',
        romaji: 'bijutsukan',
      },
      meaning: { en: 'art museum', es: 'museo de arte' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx04-5',
      jp: {
        ruby: '何時[なんじ]',
        kana: 'なんじ',
        romaji: 'nanji',
        tts: 'なんじ',
      },
      meaning: { en: 'what time', es: 'qué hora' },
      tag: { en: 'Question', es: 'Pregunta' },
    },
    {
      id: 'vx04-6',
      jp: { ruby: '午前[ごぜん]', kana: 'ごぜん', romaji: 'gozen' },
      meaning: { en: 'morning / a.m.', es: 'mañana / a. m.' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-7',
      jp: { ruby: '午後[ごご]', kana: 'ごご', romaji: 'gogo' },
      meaning: { en: 'afternoon / p.m.', es: 'tarde / p. m.' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-8',
      jp: { ruby: '昼[ひる]', kana: 'ひる', romaji: 'hiru', tts: 'ひる' },
      meaning: { en: 'daytime / noon', es: 'mediodía / tarde' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-9',
      jp: { ruby: 'おととい', kana: 'おととい', romaji: 'ototoi' },
      meaning: { en: 'the day before yesterday', es: 'anteayer' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-10',
      jp: { ruby: 'きょう', kana: 'きょう', romaji: 'kyou' },
      meaning: { en: 'today', es: 'hoy' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-11',
      jp: { ruby: 'あした', kana: 'あした', romaji: 'ashita' },
      meaning: { en: 'tomorrow', es: 'mañana' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-12',
      jp: { ruby: 'あさって', kana: 'あさって', romaji: 'asatte' },
      meaning: { en: 'the day after tomorrow', es: 'pasado mañana' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-13',
      jp: { ruby: 'けさ', kana: 'けさ', romaji: 'kesa' },
      meaning: { en: 'this morning', es: 'esta mañana' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-14',
      jp: { ruby: '今晩[こんばん]', kana: 'こんばん', romaji: 'konban' },
      meaning: { en: 'this evening / tonight', es: 'esta noche' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-15',
      jp: { ruby: '毎朝[まいあさ]', kana: 'まいあさ', romaji: 'maiasa' },
      meaning: { en: 'every morning', es: 'todas las mañanas' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-16',
      jp: { ruby: '毎晩[まいばん]', kana: 'まいばん', romaji: 'maiban' },
      meaning: { en: 'every night', es: 'todas las noches' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-17',
      jp: {
        ruby: '月曜日[げつようび]',
        kana: 'げつようび',
        romaji: 'getsuyoubi',
      },
      meaning: { en: 'Monday', es: 'lunes' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-18',
      jp: { ruby: '火曜日[かようび]', kana: 'かようび', romaji: 'kayoubi' },
      meaning: { en: 'Tuesday', es: 'martes' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-19',
      jp: { ruby: '水曜日[すいようび]', kana: 'すいようび', romaji: 'suiyoubi' },
      meaning: { en: 'Wednesday', es: 'miércoles' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-20',
      jp: { ruby: '木曜日[もくようび]', kana: 'もくようび', romaji: 'mokuyoubi' },
      meaning: { en: 'Thursday', es: 'jueves' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-21',
      jp: { ruby: '金曜日[きんようび]', kana: 'きんようび', romaji: 'kinyoubi' },
      meaning: { en: 'Friday', es: 'viernes' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-22',
      jp: { ruby: '土曜日[どようび]', kana: 'どようび', romaji: 'doyoubi' },
      meaning: { en: 'Saturday', es: 'sábado' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-23',
      jp: {
        ruby: '日曜日[にちようび]',
        kana: 'にちようび',
        romaji: 'nichiyoubi',
      },
      meaning: { en: 'Sunday', es: 'domingo' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx04-24',
      jp: { ruby: '試験[しけん]', kana: 'しけん', romaji: 'shiken' },
      meaning: { en: 'exam / test', es: 'examen' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx04-25',
      jp: { ruby: '会議[かいぎ]', kana: 'かいぎ', romaji: 'kaigi' },
      meaning: { en: 'meeting / conference', es: 'reunión' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx04-26',
      jp: {
        ruby: '大変[たいへん]ですね',
        kana: 'たいへんですね',
        romaji: 'taihen desu ne',
      },
      meaning: {
        en: "that's tough, isn't it",
        es: 'qué difícil / cuánto trabajo',
      },
      tag: { en: 'Expression', es: 'Expresión' },
    },
  ],

  // ===========================================================================
  // CHAPTER 5 · GOING, COMING, TRANSPORT & DATES (+25 words)
  // ===========================================================================
  5: [
    {
      id: 'vx05-1',
      jp: { ruby: '学校[がっこう]', kana: 'がっこう', romaji: 'gakkou' },
      meaning: { en: 'school', es: 'escuela' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx05-2',
      jp: { ruby: 'スーパー', kana: 'スーパー', romaji: 'suupaa' },
      meaning: { en: 'supermarket', es: 'supermercado' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx05-3',
      jp: { ruby: '飛行機[ひこうき]', kana: 'ひこうき', romaji: 'hikouki' },
      meaning: { en: 'airplane', es: 'avión' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx05-4',
      jp: { ruby: '船[ふね]', kana: 'ふね', romaji: 'fune', tts: 'ふね' },
      meaning: { en: 'ship / boat', es: 'barco' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx05-5',
      jp: { ruby: '地下鉄[ちかてつ]', kana: 'ちかてつ', romaji: 'chikatetsu' },
      meaning: { en: 'subway', es: 'subte / metro' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx05-6',
      jp: { ruby: 'バス', kana: 'バス', romaji: 'basu' },
      meaning: { en: 'bus', es: 'bus / colectivo' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx05-7',
      jp: { ruby: 'タクシー', kana: 'タクシー', romaji: 'takushii' },
      meaning: { en: 'taxi', es: 'taxi' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx05-8',
      jp: { ruby: '人[ひと]', kana: 'ひと', romaji: 'hito', tts: 'ひと' },
      meaning: { en: 'person', es: 'persona' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx05-9',
      jp: { ruby: '彼[かれ]', kana: 'かれ', romaji: 'kare', tts: 'かれ' },
      meaning: { en: 'he / boyfriend', es: 'él / novio' },
      tag: { en: 'Pronoun', es: 'Pronombre' },
    },
    {
      id: 'vx05-10',
      jp: {
        ruby: '彼女[かのじょ]',
        kana: 'かのじょ',
        romaji: 'kanojo',
        tts: 'かのじょ',
      },
      meaning: { en: 'she / girlfriend', es: 'ella / novia' },
      tag: { en: 'Pronoun', es: 'Pronombre' },
    },
    {
      id: 'vx05-11',
      jp: { ruby: '家族[かぞく]', kana: 'かぞく', romaji: 'kazoku' },
      meaning: { en: 'family', es: 'familia' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx05-12',
      jp: { ruby: '今週[こんしゅう]', kana: 'こんしゅう', romaji: 'konshuu' },
      meaning: { en: 'this week', es: 'esta semana' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx05-13',
      jp: { ruby: '先月[せんげつ]', kana: 'せんげつ', romaji: 'sengetsu' },
      meaning: { en: 'last month', es: 'el mes pasado' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx05-14',
      jp: {
        ruby: '今月[こんげつ]',
        kana: 'こんげつ',
        romaji: 'kongetsu',
        tts: 'こんげつ',
      },
      meaning: { en: 'this month', es: 'este mes' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx05-15',
      jp: { ruby: '来月[らいげつ]', kana: 'らいげつ', romaji: 'raigetsu' },
      meaning: { en: 'next month', es: 'el próximo mes' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx05-16',
      jp: {
        ruby: '去年[きょねん]',
        kana: 'きょねん',
        romaji: 'kyonen',
        tts: 'きょねん',
      },
      meaning: { en: 'last year', es: 'el año pasado' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx05-17',
      jp: {
        ruby: '今年[ことし]',
        kana: 'ことし',
        romaji: 'kotoshi',
        tts: 'ことし',
      },
      meaning: { en: 'this year', es: 'este año' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx05-18',
      jp: { ruby: '来年[らいねん]', kana: 'らいねん', romaji: 'rainen' },
      meaning: { en: 'next year', es: 'el próximo año' },
      tag: { en: 'Time', es: 'Tiempo' },
    },
    {
      id: 'vx05-19',
      jp: {
        ruby: '何月[なんがつ]',
        kana: 'なんがつ',
        romaji: 'nangatsu',
        tts: 'なんがつ',
      },
      meaning: { en: 'what month', es: 'qué mes' },
      tag: { en: 'Question', es: 'Pregunta' },
    },
    {
      id: 'vx05-20',
      jp: {
        ruby: '何日[なんにち]',
        kana: 'なんにち',
        romaji: 'nannichi',
        tts: 'なんにち',
      },
      meaning: { en: 'what day of the month', es: 'qué día del mes' },
      tag: { en: 'Question', es: 'Pregunta' },
    },
    {
      id: 'vx05-21',
      jp: {
        ruby: '誕生日[たんじょうび]',
        kana: 'たんじょうび',
        romaji: 'tanjoubi',
      },
      meaning: { en: 'birthday', es: 'cumpleaños' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx05-22',
      jp: { ruby: '普通[ふつう]', kana: 'ふつう', romaji: 'futsuu' },
      meaning: { en: 'local train', es: 'tren local (común)' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx05-23',
      jp: { ruby: '急行[きゅうこう]', kana: 'きゅうこう', romaji: 'kyuukou' },
      meaning: { en: 'rapid train', es: 'tren rápido' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx05-24',
      jp: { ruby: '特急[とっきゅう]', kana: 'とっきゅう', romaji: 'tokkyuu' },
      meaning: { en: 'limited express train', es: 'tren expreso' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx05-25',
      jp: {
        ruby: '次[つぎ]の',
        kana: 'つぎの',
        romaji: 'tsugi no',
        tts: 'つぎの',
      },
      meaning: { en: 'next', es: 'siguiente / próximo' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
  ],

  // ===========================================================================
  // CHAPTER 6 · TRANSITIVE VERBS, FOOD & INVITATIONS (+26 words)
  // ===========================================================================
  6: [
    {
      id: 'vx06-1',
      jp: { ruby: '吸[す]います', kana: 'すいます', romaji: 'suimasu' },
      meaning: { en: 'to smoke / inhale', es: 'fumar' },
      tag: { en: 'Verb I', es: 'Verbo I' },
      verbGroup: 'I',
    },
    {
      id: 'vx06-2',
      jp: { ruby: 'します', kana: 'します', romaji: 'shimasu' },
      meaning: { en: 'to do / play', es: 'hacer / jugar' },
      tag: { en: 'Verb III', es: 'Verbo III' },
      verbGroup: 'III',
    },
    {
      id: 'vx06-3',
      jp: { ruby: '朝[あさ]ごはん', kana: 'あさごはん', romaji: 'asagohan' },
      meaning: { en: 'breakfast', es: 'desayuno' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-4',
      jp: { ruby: '昼[ひる]ごはん', kana: 'ひるごはん', romaji: 'hirugohan' },
      meaning: { en: 'lunch', es: 'almuerzo' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-5',
      jp: { ruby: '晩[ばん]ごはん', kana: 'ばんごはん', romaji: 'bangohan' },
      meaning: { en: 'dinner / supper', es: 'cena' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-6',
      jp: {
        ruby: '卵[たまご]',
        kana: 'たまご',
        romaji: 'tamago',
        tts: 'たまご',
      },
      meaning: { en: 'egg', es: 'huevo' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-7',
      jp: { ruby: '肉[にく]', kana: 'にく', romaji: 'niku', tts: 'にく' },
      meaning: { en: 'meat', es: 'carne' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-8',
      jp: {
        ruby: '魚[さかな]',
        kana: 'さかな',
        romaji: 'sakana',
        tts: 'さかな',
      },
      meaning: { en: 'fish', es: 'pescado' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-9',
      jp: { ruby: '野菜[やさい]', kana: 'やさい', romaji: 'yasai' },
      meaning: { en: 'vegetable', es: 'verdura' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-10',
      jp: {
        ruby: '果物[くだもの]',
        kana: 'くだもの',
        romaji: 'kudamono',
        tts: 'くだもの',
      },
      meaning: { en: 'fruit', es: 'fruta' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-11',
      jp: { ruby: '水[みず]', kana: 'みず', romaji: 'mizu', tts: 'みず' },
      meaning: { en: 'water', es: 'agua' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-12',
      jp: {
        ruby: 'お茶[ちゃ]',
        kana: 'おちゃ',
        romaji: 'ocha',
        tts: 'おちゃ',
      },
      meaning: { en: 'tea / green tea', es: 'té / té verde' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-13',
      jp: { ruby: '紅茶[こうちゃ]', kana: 'こうちゃ', romaji: 'koucha' },
      meaning: { en: 'black tea', es: 'té negro' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-14',
      jp: {
        ruby: '牛乳[ぎゅうにゅう]',
        kana: 'ぎゅうにゅう',
        romaji: 'gyuunyuu',
      },
      meaning: { en: 'milk', es: 'leche' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-15',
      jp: { ruby: 'ジュース', kana: 'ジュース', romaji: 'juusu' },
      meaning: { en: 'juice', es: 'jugo' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-16',
      jp: { ruby: 'ビール', kana: 'ビール', romaji: 'biiru' },
      meaning: { en: 'beer', es: 'cerveza' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-17',
      jp: {
        ruby: 'お酒[さけ]',
        kana: 'おさけ',
        romaji: 'osake',
        tts: 'おさけ',
      },
      meaning: {
        en: 'alcohol / Japanese sake',
        es: 'bebida alcohólica / sake',
      },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-18',
      jp: { ruby: '映画[えいが]', kana: 'えいが', romaji: 'eiga' },
      meaning: { en: 'movie / film', es: 'película' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-19',
      jp: { ruby: '手紙[てがみ]', kana: 'てがみ', romaji: 'tegami' },
      meaning: { en: 'letter', es: 'carta' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-20',
      jp: { ruby: '庭[にわ]', kana: 'にわ', romaji: 'niwa', tts: 'にわ' },
      meaning: { en: 'garden / yard', es: 'jardín / patio' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx06-21',
      jp: { ruby: '宿題[しゅくだい]', kana: 'しゅくだい', romaji: 'shukudai' },
      meaning: { en: 'homework', es: 'tarea' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-22',
      jp: {
        ruby: 'お花見[はなみ]',
        kana: 'おはなみ',
        romaji: 'ohanami',
        tts: 'おはなみ',
      },
      meaning: {
        en: 'cherry blossom viewing',
        es: 'contemplación de cerezos (hanami)',
      },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx06-23',
      jp: { ruby: 'ちょっと', kana: 'ちょっと', romaji: 'chotto' },
      meaning: { en: 'a little / for a moment', es: 'un poco / un momento' },
      tag: { en: 'Adverb', es: 'Adverbio' },
    },
    {
      id: 'vx06-24',
      jp: { ruby: 'いつも', kana: 'いつも', romaji: 'itsumo' },
      meaning: { en: 'always', es: 'siempre' },
      tag: { en: 'Adverb', es: 'Adverbio' },
    },
    {
      id: 'vx06-25',
      jp: { ruby: 'ときどき', kana: 'ときどき', romaji: 'tokidoki' },
      meaning: { en: 'sometimes', es: 'a veces' },
      tag: { en: 'Adverb', es: 'Adverbio' },
    },
    {
      id: 'vx06-26',
      jp: { ruby: 'それから', kana: 'それから', romaji: 'sorekara' },
      meaning: { en: 'after that / and then', es: 'después / luego' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
  ],

  // ===========================================================================
  // CHAPTER 7 · GIVING, RECEIVING, TOOLS & FAMILY (+25 words)
  // ===========================================================================
  7: [
    {
      id: 'vx07-1',
      jp: { ruby: 'かけます', kana: 'かけます', romaji: 'kakemasu' },
      meaning: { en: 'to make (a phone call)', es: 'llamar (por teléfono)' },
      tag: { en: 'Verb II', es: 'Verbo II' },
      verbGroup: 'II',
    },
    {
      id: 'vx07-2',
      jp: { ruby: '手[て]', kana: 'て', romaji: 'te', tts: 'て' },
      meaning: { en: 'hand', es: 'mano' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-3',
      jp: { ruby: 'スプーン', kana: 'スプーン', romaji: 'supuun' },
      meaning: { en: 'spoon', es: 'cuchara' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-4',
      jp: { ruby: 'ナイフ', kana: 'ナイフ', romaji: 'naifu' },
      meaning: { en: 'knife', es: 'cuchillo' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-5',
      jp: { ruby: 'フォーク', kana: 'フォーク', romaji: 'fooku' },
      meaning: { en: 'fork', es: 'tenedor' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-6',
      jp: { ruby: 'はさみ', kana: 'はさみ', romaji: 'hasami' },
      meaning: { en: 'scissors', es: 'tijera' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-7',
      jp: { ruby: 'ケータイ', kana: 'ケータイ', romaji: 'keetai' },
      meaning: { en: 'mobile phone', es: 'celular' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-8',
      jp: { ruby: 'パンチ', kana: 'パンチ', romaji: 'panchi' },
      meaning: { en: 'hole punch', es: 'perforadora' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-9',
      jp: { ruby: 'ホッチキス', kana: 'ホッチキス', romaji: 'hotchikisu' },
      meaning: { en: 'stapler', es: 'abrochadora / engrapadora' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-10',
      jp: { ruby: 'セロテープ', kana: 'セロテープ', romaji: 'seroteepu' },
      meaning: { en: 'adhesive tape', es: 'cinta adhesiva' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-11',
      jp: {
        ruby: '消[け]しゴム',
        kana: 'けしゴム',
        romaji: 'keshigomu',
        tts: 'けしごむ',
      },
      meaning: { en: 'eraser', es: 'goma de borrar' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-12',
      jp: { ruby: '紙[かみ]', kana: 'かみ', romaji: 'kami', tts: 'かみ' },
      meaning: { en: 'paper', es: 'papel' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-13',
      jp: { ruby: 'シャツ', kana: 'シャツ', romaji: 'shatsu' },
      meaning: { en: 'shirt', es: 'camisa' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-14',
      jp: { ruby: 'プレゼント', kana: 'プレゼント', romaji: 'purezento' },
      meaning: { en: 'present / gift', es: 'regalo' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-15',
      jp: { ruby: '荷物[にもつ]', kana: 'にもつ', romaji: 'nimotsu' },
      meaning: { en: 'baggage / parcel', es: 'equipaje / paquete' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-16',
      jp: {
        ruby: 'お金[かね]',
        kana: 'おかね',
        romaji: 'okane',
        tts: 'おかね',
      },
      meaning: { en: 'money', es: 'dinero / plata' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-17',
      jp: { ruby: '切符[きっぷ]', kana: 'きっぷ', romaji: 'kippu' },
      meaning: { en: 'ticket (train / bus)', es: 'boleto / pasaje' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx07-18',
      jp: { ruby: '父[ちち]', kana: 'ちち', romaji: 'chichi', tts: 'ちち' },
      meaning: { en: 'my father', es: 'mi padre / mi papá' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx07-19',
      jp: { ruby: '母[はは]', kana: 'はは', romaji: 'haha', tts: 'はは' },
      meaning: { en: 'my mother', es: 'mi madre / mi mamá' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx07-20',
      jp: {
        ruby: 'お父[とう]さん',
        kana: 'おとうさん',
        romaji: 'otousan',
        tts: 'おとうさん',
      },
      meaning: {
        en: "father (someone else's)",
        es: 'padre / papá (ajeno)',
      },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx07-21',
      jp: {
        ruby: 'お母[かあ]さん',
        kana: 'おかあさん',
        romaji: 'okaasan',
        tts: 'おかあさん',
      },
      meaning: {
        en: "mother (someone else's)",
        es: 'madre / mamá (ajena)',
      },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx07-22',
      jp: { ruby: 'これから', kana: 'これから', romaji: 'kore kara' },
      meaning: {
        en: 'from now on / soon',
        es: 'de ahora en adelante / enseguida',
      },
      tag: { en: 'Adverb', es: 'Adverbio' },
    },
    {
      id: 'vx07-23',
      jp: { ruby: 'いただきます', kana: 'いただきます', romaji: 'itadakimasu' },
      meaning: {
        en: 'expression before eating',
        es: 'gracias por la comida (antes de comer)',
      },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx07-24',
      jp: {
        ruby: 'いかがですか',
        kana: 'いかがですか',
        romaji: 'ikaga desu ka',
      },
      meaning: {
        en: 'how about ...? (polite)',
        es: '¿qué le parece? / ¿le gustaría ...?',
      },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx07-25',
      jp: { ruby: 'いらっしゃい', kana: 'いらっしゃい', romaji: 'irasshai' },
      meaning: { en: 'welcome (to my home)', es: 'bienvenido (a casa)' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
  ],

  // ===========================================================================
  // CHAPTER 8 · い- & な-ADJECTIVES & IMPRESSIONS (+26 words)
  // ===========================================================================
  8: [
    {
      id: 'vx08-1',
      jp: { ruby: 'ハンサム', kana: 'ハンサム', romaji: 'hansamu' },
      meaning: { en: 'handsome', es: 'atractivo / apuesto' },
      tag: { en: 'な-Adj', es: 'Adj. -な' },
    },
    {
      id: 'vx08-2',
      jp: { ruby: '元気[げんき]', kana: 'げんき', romaji: 'genki' },
      meaning: { en: 'healthy / energetic', es: 'con energía / bien de salud' },
      tag: { en: 'な-Adj', es: 'Adj. -な' },
    },
    {
      id: 'vx08-3',
      jp: { ruby: 'ひま', kana: 'ひま', romaji: 'hima' },
      meaning: { en: 'free (not busy)', es: 'libre / desocupado' },
      tag: { en: 'な-Adj', es: 'Adj. -な' },
    },
    {
      id: 'vx08-4',
      jp: { ruby: '便利[べんり]', kana: 'べんり', romaji: 'benri' },
      meaning: { en: 'convenient / handy', es: 'práctico / conveniente' },
      tag: { en: 'な-Adj', es: 'Adj. -な' },
    },
    {
      id: 'vx08-5',
      jp: { ruby: 'すてき', kana: 'すてき', romaji: 'suteki' },
      meaning: { en: 'wonderful / lovely', es: 'encantador / genial' },
      tag: { en: 'な-Adj', es: 'Adj. -な' },
    },
    {
      id: 'vx08-6',
      jp: { ruby: '小[ちい]さい', kana: 'ちいさい', romaji: 'chiisai' },
      meaning: { en: 'small / little', es: 'pequeño / chico' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-7',
      jp: {
        ruby: 'いい（よい）',
        kana: 'いい（よい）',
        romaji: 'ii (yoi)',
        tts: 'いい、よい',
      },
      meaning: { en: 'good', es: 'bueno' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-8',
      jp: { ruby: '悪[わる]い', kana: 'わるい', romaji: 'warui' },
      meaning: { en: 'bad', es: 'malo' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-9',
      jp: { ruby: '暑[あつ]い', kana: 'あつい', romaji: 'atsui' },
      meaning: { en: 'hot (weather)', es: 'caluroso (clima)' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-10',
      jp: { ruby: '寒[さむ]い', kana: 'さむい', romaji: 'samui' },
      meaning: { en: 'cold (weather)', es: 'frío (clima)' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-11',
      jp: { ruby: '難[むずか]しい', kana: 'むずかしい', romaji: 'muzukashii' },
      meaning: { en: 'difficult', es: 'difícil' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-12',
      jp: {
        ruby: '易[やさ]しい',
        kana: 'やさしい',
        romaji: 'yasashii',
        tts: 'やさしい',
      },
      meaning: { en: 'easy', es: 'fácil' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-13',
      jp: { ruby: '安[やす]い', kana: 'やすい', romaji: 'yasui' },
      meaning: { en: 'cheap / inexpensive', es: 'barato' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-14',
      jp: { ruby: '低[ひく]い', kana: 'ひくい', romaji: 'hikui' },
      meaning: { en: 'low / short', es: 'bajo' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-15',
      jp: { ruby: 'おもしろい', kana: 'おもしろい', romaji: 'omoshiroi' },
      meaning: { en: 'interesting / fun', es: 'interesante / divertido' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-16',
      jp: { ruby: '忙[いそが]しい', kana: 'いそがしい', romaji: 'isogashii' },
      meaning: { en: 'busy', es: 'ocupado' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-17',
      jp: { ruby: '楽[たの]しい', kana: 'たのしい', romaji: 'tanoshii' },
      meaning: { en: 'enjoyable / fun', es: 'divertido / agradable' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-18',
      jp: { ruby: '白[しろ]い', kana: 'しろい', romaji: 'shiroi' },
      meaning: { en: 'white', es: 'blanco' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-19',
      jp: { ruby: '黒[くろ]い', kana: 'くろい', romaji: 'kuroi' },
      meaning: { en: 'black', es: 'negro' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-20',
      jp: { ruby: '赤[あか]い', kana: 'あかい', romaji: 'akai' },
      meaning: { en: 'red', es: 'rojo' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-21',
      jp: { ruby: '青[あお]い', kana: 'あおい', romaji: 'aoi' },
      meaning: { en: 'blue', es: 'azul' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx08-22',
      jp: { ruby: '町[まち]', kana: 'まち', romaji: 'machi', tts: 'まち' },
      meaning: { en: 'town / city', es: 'ciudad / pueblo' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx08-23',
      jp: {
        ruby: '食[た]べ物[もの]',
        kana: 'たべもの',
        romaji: 'tabemono',
      },
      meaning: { en: 'food', es: 'comida' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx08-24',
      jp: { ruby: '仕事[しごと]', kana: 'しごと', romaji: 'shigoto' },
      meaning: { en: 'work / job', es: 'trabajo' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx08-25',
      jp: { ruby: 'どう', kana: 'どう', romaji: 'dou' },
      meaning: { en: 'how / what do you think', es: 'cómo / qué tal' },
      tag: { en: 'Question', es: 'Pregunta' },
    },
    {
      id: 'vx08-26',
      jp: { ruby: 'どんな', kana: 'どんな', romaji: 'donna' },
      meaning: { en: 'what kind of ...', es: 'qué tipo de ...' },
      tag: { en: 'Question', es: 'Pregunta' },
    },
  ],

  // ===========================================================================
  // CHAPTER 9 · LIKES, SKILLS, REASONS & HOBBIES (+25 words)
  // ===========================================================================
  9: [
    {
      id: 'vx09-1',
      jp: {
        ruby: '飲[の]み物[もの]',
        kana: 'のみもの',
        romaji: 'nomimono',
      },
      meaning: { en: 'drink / beverage', es: 'bebida' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-2',
      jp: { ruby: '野球[やきゅう]', kana: 'やきゅう', romaji: 'yakyuu' },
      meaning: { en: 'baseball', es: 'béisbol' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-3',
      jp: { ruby: '旅行[りょこう]', kana: 'りょこう', romaji: 'ryokou' },
      meaning: { en: 'travel / trip', es: 'viaje' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-4',
      jp: { ruby: '歌[うた]', kana: 'うた', romaji: 'uta', tts: 'うた' },
      meaning: { en: 'song', es: 'canción' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-5',
      jp: { ruby: '歌舞伎[かぶき]', kana: 'かぶき', romaji: 'kabuki' },
      meaning: {
        en: 'Kabuki (traditional theater)',
        es: 'kabuki (teatro tradicional)',
      },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-6',
      jp: { ruby: '絵[え]', kana: 'え', romaji: 'e', tts: 'え' },
      meaning: { en: 'picture / drawing', es: 'dibujo / cuadro' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-7',
      jp: { ruby: '字[じ]', kana: 'じ', romaji: 'ji', tts: 'じ' },
      meaning: { en: 'letter / character', es: 'letra / carácter' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-8',
      jp: { ruby: '漢字[かんじ]', kana: 'かんじ', romaji: 'kanji' },
      meaning: { en: 'kanji (Chinese characters)', es: 'kanji' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-9',
      jp: { ruby: 'ひらがな', kana: 'ひらがな', romaji: 'hiragana' },
      meaning: { en: 'hiragana script', es: 'hiragana' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-10',
      jp: { ruby: 'かたかな', kana: 'かたかな', romaji: 'katakana' },
      meaning: { en: 'katakana script', es: 'katakana' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-11',
      jp: {
        ruby: 'ローマ字[じ]',
        kana: 'ローマじ',
        romaji: 'roomaji',
        tts: 'ローマじ',
      },
      meaning: {
        en: 'Roman alphabet (romaji)',
        es: 'alfabeto latino (romaji)',
      },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-12',
      jp: {
        ruby: '細[こま]かい お金[かね]',
        kana: 'こまかい おかね',
        romaji: 'komakai okane',
        tts: 'こまかいおかね',
      },
      meaning: { en: 'small change', es: 'cambio / dinero suelto' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-13',
      jp: { ruby: 'チケット', kana: 'チケット', romaji: 'chiketto' },
      meaning: { en: 'ticket (event)', es: 'entrada / ticket' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-14',
      jp: { ruby: '用事[ようじ]', kana: 'ようじ', romaji: 'youji' },
      meaning: { en: 'errand / something to do', es: 'asunto / trámite' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-15',
      jp: { ruby: 'アルバイト', kana: 'アルバイト', romaji: 'arubaito' },
      meaning: { en: 'part-time job', es: 'trabajo de medio tiempo' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx09-16',
      jp: {
        ruby: 'ご主人[しゅじん]',
        kana: 'ごしゅじん',
        romaji: 'goshujin',
        tts: 'ごしゅじん',
      },
      meaning: {
        en: "husband (someone else's)",
        es: 'esposo / marido (ajeno)',
      },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx09-17',
      jp: { ruby: '夫[おっと]', kana: 'おっと', romaji: 'otto', tts: 'おっと' },
      meaning: { en: 'my husband', es: 'mi esposo / mi marido' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx09-18',
      jp: {
        ruby: '奥[おく]さん',
        kana: 'おくさん',
        romaji: 'okusan',
        tts: 'おくさん',
      },
      meaning: { en: "wife (someone else's)", es: 'esposa (ajena)' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx09-19',
      jp: { ruby: '妻[つま]', kana: 'つま', romaji: 'tsuma', tts: 'つま' },
      meaning: { en: 'my wife', es: 'mi esposa' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx09-20',
      jp: {
        ruby: '子[こ]ども',
        kana: 'こども',
        romaji: 'kodomo',
        tts: 'こども',
      },
      meaning: { en: 'child / children', es: 'niño / hijo' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx09-21',
      jp: { ruby: 'たくさん', kana: 'たくさん', romaji: 'takusan' },
      meaning: { en: 'many / a lot', es: 'mucho / muchos' },
      tag: { en: 'Adverb', es: 'Adverbio' },
    },
    {
      id: 'vx09-22',
      jp: { ruby: '少[すこ]し', kana: 'すこし', romaji: 'sukoshi' },
      meaning: { en: 'a little / a few', es: 'un poco' },
      tag: { en: 'Adverb', es: 'Adverbio' },
    },
    {
      id: 'vx09-23',
      jp: { ruby: '早[はや]く', kana: 'はやく', romaji: 'hayaku' },
      meaning: { en: 'early / quickly', es: 'temprano / rápido' },
      tag: { en: 'Adverb', es: 'Adverbio' },
    },
    {
      id: 'vx09-24',
      jp: { ruby: '〜から', kana: '〜から', romaji: '~kara', tts: 'から' },
      meaning: { en: 'because ...', es: 'porque ...' },
      tag: { en: 'Particle', es: 'Partícula' },
    },
    {
      id: 'vx09-25',
      jp: {
        ruby: '残念[ざんねん]です',
        kana: 'ざんねんです',
        romaji: 'zannen desu',
      },
      meaning: { en: "that's a shame / too bad", es: 'qué lástima' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
  ],

  // ===========================================================================
  // CHAPTER 10 · EXISTENCE, OBJECTS & NEIGHBORHOOD (+25 words)
  // ===========================================================================
  10: [
    {
      id: 'vx10-1',
      jp: { ruby: 'いろいろ', kana: 'いろいろ', romaji: 'iroiro' },
      meaning: { en: 'various / assorted', es: 'variado / diverso' },
      tag: { en: 'な-Adj', es: 'Adj. -な' },
    },
    {
      id: 'vx10-2',
      jp: {
        ruby: '男[おとこ]の人[ひと]',
        kana: 'おとこのひと',
        romaji: 'otoko no hito',
        tts: 'おとこのひと',
      },
      meaning: { en: 'man', es: 'hombre' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-3',
      jp: {
        ruby: '女[おんな]の人[ひと]',
        kana: 'おんなのひと',
        romaji: 'onna no hito',
        tts: 'おんなのひと',
      },
      meaning: { en: 'woman', es: 'mujer' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-4',
      jp: {
        ruby: '男[おとこ]の子[こ]',
        kana: 'おとこのこ',
        romaji: 'otoko no ko',
        tts: 'おとこのこ',
      },
      meaning: { en: 'boy', es: 'niño / chico' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-5',
      jp: {
        ruby: '女[おんな]の子[こ]',
        kana: 'おんなのこ',
        romaji: 'onna no ko',
        tts: 'おんなのこ',
      },
      meaning: { en: 'girl', es: 'niña / chica' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-6',
      jp: { ruby: '犬[いぬ]', kana: 'いぬ', romaji: 'inu', tts: 'いぬ' },
      meaning: { en: 'dog', es: 'perro' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-7',
      jp: { ruby: '猫[ねこ]', kana: 'ねこ', romaji: 'neko', tts: 'ねこ' },
      meaning: { en: 'cat', es: 'gato' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-8',
      jp: { ruby: '木[き]', kana: 'き', romaji: 'ki', tts: 'き' },
      meaning: { en: 'tree / wood', es: 'árbol / madera' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-9',
      jp: { ruby: '物[もの]', kana: 'もの', romaji: 'mono', tts: 'もの' },
      meaning: { en: 'thing / object', es: 'cosa / objeto' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-10',
      jp: { ruby: '電池[でんち]', kana: 'でんち', romaji: 'denchi' },
      meaning: { en: 'battery', es: 'pila / batería' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-11',
      jp: { ruby: '箱[はこ]', kana: 'はこ', romaji: 'hako', tts: 'はこ' },
      meaning: { en: 'box', es: 'caja' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-12',
      jp: { ruby: 'スイッチ', kana: 'スイッチ', romaji: 'suitchi' },
      meaning: { en: 'switch', es: 'interruptor' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-13',
      jp: {
        ruby: '冷蔵庫[れいぞうこ]',
        kana: 'れいぞうこ',
        romaji: 'reizouko',
      },
      meaning: { en: 'refrigerator', es: 'heladera / refrigerador' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-14',
      jp: { ruby: 'テーブル', kana: 'テーブル', romaji: 'teeburu' },
      meaning: { en: 'table', es: 'mesa' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-15',
      jp: { ruby: 'ドア', kana: 'ドア', romaji: 'doa' },
      meaning: { en: 'door', es: 'puerta' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-16',
      jp: { ruby: '窓[まど]', kana: 'まど', romaji: 'mado', tts: 'まど' },
      meaning: { en: 'window', es: 'ventana' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-17',
      jp: { ruby: 'ポスト', kana: 'ポスト', romaji: 'posuto' },
      meaning: { en: 'mailbox / postbox', es: 'buzón' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-18',
      jp: { ruby: 'ビル', kana: 'ビル', romaji: 'biru' },
      meaning: { en: 'building', es: 'edificio' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx10-19',
      jp: {
        ruby: 'ATM',
        kana: 'ATM',
        romaji: 'ATM',
        tts: 'エーティーエム',
      },
      meaning: { en: 'ATM / cash machine', es: 'cajero automático' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx10-20',
      jp: { ruby: 'コンビニ', kana: 'コンビニ', romaji: 'konbini' },
      meaning: {
        en: 'convenience store',
        es: 'tienda de conveniencia (konbini)',
      },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx10-21',
      jp: { ruby: '公園[こうえん]', kana: 'こうえん', romaji: 'kouen' },
      meaning: { en: 'park', es: 'parque' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx10-22',
      jp: { ruby: '喫茶店[きっさてん]', kana: 'きっさてん', romaji: 'kissaten' },
      meaning: { en: 'coffee shop / café', es: 'cafetería' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx10-23',
      jp: { ruby: '〜屋[や]', kana: '〜や', romaji: '~ya', tts: 'や' },
      meaning: { en: '... shop / store', es: 'tienda de ...' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx10-24',
      jp: { ruby: '乗[の]り場[ば]', kana: 'のりば', romaji: 'noriba' },
      meaning: {
        en: 'boarding stop (bus / taxi)',
        es: 'parada (de bus o taxi)',
      },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx10-25',
      jp: { ruby: '県[けん]', kana: 'けん', romaji: 'ken', tts: 'けん' },
      meaning: { en: 'prefecture', es: 'prefectura' },
      tag: { en: 'Place', es: 'Lugar' },
    },
  ],

  // ===========================================================================
  // CHAPTER 11 · COUNTERS, QUANTITIES, FAMILY & DURATIONS (+25 words)
  // ===========================================================================
  11: [
    {
      id: 'vx11-1',
      jp: {
        ruby: 'います（日本[にほん]に）',
        kana: 'います（にほんに）',
        romaji: 'imasu (Nihon ni)',
        tts: 'にほんにいます',
      },
      meaning: {
        en: 'to stay / be (in Japan)',
        es: 'quedarse / estar (en Japón)',
      },
      tag: { en: 'Verb II', es: 'Verbo II' },
      verbGroup: 'II',
    },
    {
      id: 'vx11-2',
      jp: {
        ruby: '七[なな]つ',
        kana: 'ななつ',
        romaji: 'nanatsu',
        tts: 'ななつ',
      },
      meaning: { en: 'seven (general items)', es: 'siete (objetos generales)' },
      tag: { en: 'Counter', es: 'Contador' },
    },
    {
      id: 'vx11-3',
      jp: {
        ruby: '八[やっ]つ',
        kana: 'やっつ',
        romaji: 'yattsu',
        tts: 'やっつ',
      },
      meaning: { en: 'eight (general items)', es: 'ocho (objetos generales)' },
      tag: { en: 'Counter', es: 'Contador' },
    },
    {
      id: 'vx11-4',
      jp: {
        ruby: '九[ここの]つ',
        kana: 'ここのつ',
        romaji: 'kokonotsu',
        tts: 'ここのつ',
      },
      meaning: { en: 'nine (general items)', es: 'nueve (objetos generales)' },
      tag: { en: 'Counter', es: 'Contador' },
    },
    {
      id: 'vx11-5',
      jp: { ruby: '十[とお]', kana: 'とお', romaji: 'too', tts: 'とお' },
      meaning: { en: 'ten (general items)', es: 'diez (objetos generales)' },
      tag: { en: 'Counter', es: 'Contador' },
    },
    {
      id: 'vx11-6',
      jp: { ruby: '〜人[にん]', kana: '〜にん', romaji: '~nin', tts: 'にん' },
      meaning: { en: 'counter for people', es: 'contador de personas' },
      tag: { en: 'Counter', es: 'Contador' },
    },
    {
      id: 'vx11-7',
      jp: { ruby: 'りんご', kana: 'りんご', romaji: 'ringo' },
      meaning: { en: 'apple', es: 'manzana' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx11-8',
      jp: { ruby: 'みかん', kana: 'みかん', romaji: 'mikan' },
      meaning: { en: 'tangerine / mandarin', es: 'mandarina' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx11-9',
      jp: {
        ruby: 'アイスクリーム',
        kana: 'アイスクリーム',
        romaji: 'aisukuriimu',
      },
      meaning: { en: 'ice cream', es: 'helado' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx11-10',
      jp: { ruby: '封筒[ふうとう]', kana: 'ふうとう', romaji: 'fuutou' },
      meaning: { en: 'envelope', es: 'sobre' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx11-11',
      jp: { ruby: '両親[りょうしん]', kana: 'りょうしん', romaji: 'ryoushin' },
      meaning: { en: 'parents', es: 'padres' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx11-12',
      jp: { ruby: '兄弟[きょうだい]', kana: 'きょうだい', romaji: 'kyoudai' },
      meaning: { en: 'siblings', es: 'hermanos' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx11-13',
      jp: { ruby: '兄[あに]', kana: 'あに', romaji: 'ani', tts: 'あに' },
      meaning: { en: 'my older brother', es: 'mi hermano mayor' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx11-14',
      jp: {
        ruby: 'お兄[にい]さん',
        kana: 'おにいさん',
        romaji: 'oniisan',
        tts: 'おにいさん',
      },
      meaning: {
        en: "older brother (someone else's)",
        es: 'hermano mayor (ajeno)',
      },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx11-15',
      jp: { ruby: '姉[あね]', kana: 'あね', romaji: 'ane', tts: 'あね' },
      meaning: { en: 'my older sister', es: 'mi hermana mayor' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx11-16',
      jp: {
        ruby: 'お姉[ねえ]さん',
        kana: 'おねえさん',
        romaji: 'oneesan',
        tts: 'おねえさん',
      },
      meaning: {
        en: "older sister (someone else's)",
        es: 'hermana mayor (ajena)',
      },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx11-17',
      jp: {
        ruby: '弟[おとうと]',
        kana: 'おとうと',
        romaji: 'otouto',
        tts: 'おとうと',
      },
      meaning: { en: 'my younger brother', es: 'mi hermano menor' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx11-18',
      jp: {
        ruby: '妹[いもうと]',
        kana: 'いもうと',
        romaji: 'imouto',
        tts: 'いもうと',
      },
      meaning: { en: 'my younger sister', es: 'mi hermana menor' },
      tag: { en: 'Family', es: 'Familia' },
    },
    {
      id: 'vx11-19',
      jp: { ruby: '外国[がいこく]', kana: 'がいこく', romaji: 'gaikoku' },
      meaning: {
        en: 'foreign country / abroad',
        es: 'país extranjero / el exterior',
      },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx11-20',
      jp: {
        ruby: '留学生[りゅうがくせい]',
        kana: 'りゅうがくせい',
        romaji: 'ryuugakusei',
      },
      meaning: {
        en: 'international student',
        es: 'estudiante de intercambio / extranjero',
      },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx11-21',
      jp: {
        ruby: '〜時間[じかん]',
        kana: '〜じかん',
        romaji: '~jikan',
        tts: 'じかん',
      },
      meaning: { en: '... hours (duration)', es: '... horas (duración)' },
      tag: { en: 'Counter', es: 'Contador' },
    },
    {
      id: 'vx11-22',
      jp: { ruby: '〜年[ねん]', kana: '〜ねん', romaji: '~nen', tts: 'ねん' },
      meaning: { en: '... years (duration)', es: '... años (duración)' },
      tag: { en: 'Counter', es: 'Contador' },
    },
    {
      id: 'vx11-23',
      jp: {
        ruby: '〜ぐらい',
        kana: '〜ぐらい',
        romaji: '~gurai',
        tts: 'ぐらい',
      },
      meaning: {
        en: 'about / approximately',
        es: 'aproximadamente / más o menos',
      },
      tag: { en: 'Particle', es: 'Partícula' },
    },
    {
      id: 'vx11-24',
      jp: { ruby: '全部[ぜんぶ]で', kana: 'ぜんぶで', romaji: 'zenbu de' },
      meaning: { en: 'in total / all together', es: 'en total' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx11-25',
      jp: { ruby: 'みんな', kana: 'みんな', romaji: 'minna' },
      meaning: { en: 'everyone / all', es: 'todos' },
      tag: { en: 'Pronoun', es: 'Pronombre' },
    },
  ],

  // ===========================================================================
  // CHAPTER 12 · COMPARISONS, SEASONS & JAPANESE CUISINE (+24 words)
  // ===========================================================================
  12: [
    {
      id: 'vx12-1',
      jp: { ruby: '重[おも]い', kana: 'おもい', romaji: 'omoi' },
      meaning: { en: 'heavy', es: 'pesado' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx12-2',
      jp: { ruby: '軽[かる]い', kana: 'かるい', romaji: 'karui' },
      meaning: { en: 'light (weight)', es: 'liviano / ligero' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx12-3',
      jp: {
        ruby: 'いい（コーヒーが）',
        kana: 'いい（コーヒーが）',
        romaji: 'ii (koohii ga)',
        tts: 'コーヒーがいい',
      },
      meaning: { en: 'prefer / would like (coffee)', es: 'preferir (café)' },
      tag: { en: 'い-Adj', es: 'Adj. -い' },
    },
    {
      id: 'vx12-4',
      jp: {
        ruby: '曇[くも]り',
        kana: 'くもり',
        romaji: 'kumori',
        tts: 'くもり',
      },
      meaning: { en: 'cloudy weather', es: 'nublado' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx12-5',
      jp: { ruby: 'ホテル', kana: 'ホテル', romaji: 'hoteru' },
      meaning: { en: 'hotel', es: 'hotel' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx12-6',
      jp: { ruby: '空港[くうこう]', kana: 'くうこう', romaji: 'kuukou' },
      meaning: { en: 'airport', es: 'aeropuerto' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx12-7',
      jp: { ruby: '海[うみ]', kana: 'うみ', romaji: 'umi', tts: 'うみ' },
      meaning: { en: 'sea / ocean', es: 'mar' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx12-8',
      jp: { ruby: '世界[せかい]', kana: 'せかい', romaji: 'sekai' },
      meaning: { en: 'world', es: 'mundo' },
      tag: { en: 'Place', es: 'Lugar' },
    },
    {
      id: 'vx12-9',
      jp: { ruby: 'パーティー', kana: 'パーティー', romaji: 'paatii' },
      meaning: { en: 'party', es: 'fiesta' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx12-10',
      jp: { ruby: 'すき焼[や]き', kana: 'すきやき', romaji: 'sukiyaki' },
      meaning: {
        en: 'sukiyaki (beef hot pot)',
        es: 'sukiyaki (guiso japonés de carne)',
      },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx12-11',
      jp: { ruby: '刺身[さしみ]', kana: 'さしみ', romaji: 'sashimi' },
      meaning: {
        en: 'sashimi (sliced raw fish)',
        es: 'sashimi (pescado crudo en láminas)',
      },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx12-12',
      jp: { ruby: 'おすし', kana: 'おすし', romaji: 'osushi' },
      meaning: { en: 'sushi', es: 'sushi' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx12-13',
      jp: { ruby: 'てんぷら', kana: 'てんぷら', romaji: 'tenpura' },
      meaning: { en: 'tempura', es: 'tempura' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx12-14',
      jp: {
        ruby: '豚肉[ぶたにく]',
        kana: 'ぶたにく',
        romaji: 'butaniku',
        tts: 'ぶたにく',
      },
      meaning: { en: 'pork', es: 'carne de cerdo' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx12-15',
      jp: {
        ruby: '鶏肉[とりにく]',
        kana: 'とりにく',
        romaji: 'toriniku',
        tts: 'とりにく',
      },
      meaning: { en: 'chicken (meat)', es: 'carne de pollo' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx12-16',
      jp: {
        ruby: '牛肉[ぎゅうにく]',
        kana: 'ぎゅうにく',
        romaji: 'gyuuniku',
        tts: 'ぎゅうにく',
      },
      meaning: { en: 'beef', es: 'carne vacuna / de res' },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx12-17',
      jp: { ruby: 'いけばな', kana: 'いけばな', romaji: 'ikebana' },
      meaning: {
        en: 'ikebana (flower arrangement)',
        es: 'ikebana (arte floral japonés)',
      },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx12-18',
      jp: {
        ruby: '紅葉[もみじ]',
        kana: 'もみじ',
        romaji: 'momiji',
        tts: 'もみじ',
      },
      meaning: {
        en: 'autumn leaves / maple',
        es: 'hojas de otoño (momiji)',
      },
      tag: { en: 'Noun', es: 'Sustantivo' },
    },
    {
      id: 'vx12-19',
      jp: { ruby: 'どちらも', kana: 'どちらも', romaji: 'dochira mo' },
      meaning: { en: 'both', es: 'ambos / cualquiera de los dos' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx12-20',
      jp: { ruby: 'はじめて', kana: 'はじめて', romaji: 'hajimete' },
      meaning: { en: 'for the first time', es: 'por primera vez' },
      tag: { en: 'Adverb', es: 'Adverbio' },
    },
    {
      id: 'vx12-21',
      jp: { ruby: 'ただいま', kana: 'ただいま', romaji: 'tadaima' },
      meaning: { en: "I'm home!", es: '¡ya llegué! / ¡estoy en casa!' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx12-22',
      jp: {
        ruby: 'おかえりなさい',
        kana: 'おかえりなさい',
        romaji: 'okaerinasai',
      },
      meaning: { en: 'welcome home!', es: '¡bienvenido a casa!' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx12-23',
      jp: { ruby: 'でも', kana: 'でも', romaji: 'demo' },
      meaning: { en: 'but / however', es: 'pero / sin embargo' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
    {
      id: 'vx12-24',
      jp: {
        ruby: '疲[つか]れました',
        kana: 'つかれました',
        romaji: 'tsukaremashita',
      },
      meaning: { en: "I'm tired", es: 'estoy cansado' },
      tag: { en: 'Expression', es: 'Expresión' },
    },
  ],
};
