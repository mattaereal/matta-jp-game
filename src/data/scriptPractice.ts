import type { BilingualText, JpPhrase } from '../types/game';

export type KanaSystem = 'hiragana' | 'katakana';
export type KanaRowGroup = 'basic' | 'dakuten' | 'yoon';

export interface KanaChar {
  id: string;
  system: KanaSystem;
  group: KanaRowGroup;
  row: string;
  col: 0 | 1 | 2 | 3 | 4;
  char: string;
  romaji: string;
  acceptedRomaji?: string[];
  example: {
    jp: JpPhrase;
    meaning: BilingualText;
  };
  mnemonic: BilingualText;
}

export type KanjiGroupId = 'ch1-5' | 'ch6-10' | 'ch11-15' | 'ch16-25';

export interface KanjiEntry {
  id: string;
  kanji: string;
  group: KanjiGroupId;
  chapter: number;
  meaning: BilingualText;
  onyomi: string[];
  kunyomi: string[];
  primaryReading: string;
  examples: {
    jp: JpPhrase;
    meaning: BilingualText;
  }[];
  hint: BilingualText;
  strokes: number;
}

/**
 * Complete Hiragana chart: 46 basic gojūon + 25 dakuten/handakuten + 33 yōon = 104 characters.
 */
export const HIRAGANA_CHARS: KanaChar[] = [
  // ===================== BASIC (46) =====================
  // --- a row ---
  {
    id: 'h-a',
    system: 'hiragana',
    group: 'basic',
    row: 'a',
    col: 0,
    char: 'あ',
    romaji: 'a',
    example: {
      jp: { ruby: '朝[あさ]', kana: 'あさ', romaji: 'asa' },
      meaning: { en: 'Morning', es: 'Mañana' },
    },
    mnemonic: {
      en: 'Looks like a round apple hanging from a cross-shaped stem.',
      es: 'Parece una manzana redonda con un palito cruzado arriba: ¡A de árbol!',
    },
  },
  {
    id: 'h-i',
    system: 'hiragana',
    group: 'basic',
    row: 'a',
    col: 1,
    char: 'い',
    romaji: 'i',
    example: {
      jp: { ruby: '犬[いぬ]', kana: 'いぬ', romaji: 'inu' },
      meaning: { en: 'Dog', es: 'Perro' },
    },
    mnemonic: {
      en: 'Two curved strokes side by side like two little "i"s leaning together.',
      es: 'Dos trazos curvos parecidos a dos letras "i" inclinadas una frente a la otra.',
    },
  },
  {
    id: 'h-u',
    system: 'hiragana',
    group: 'basic',
    row: 'a',
    col: 2,
    char: 'う',
    romaji: 'u',
    example: {
      jp: { ruby: '海[うみ]', kana: 'うみ', romaji: 'umi' },
      meaning: { en: 'Sea / Ocean', es: 'Mar' },
    },
    mnemonic: {
      en: 'A sideways "U" with a little dash floating above it.',
      es: 'Una "U" acostada de costado con una rayita flotando arriba.',
    },
  },
  {
    id: 'h-e',
    system: 'hiragana',
    group: 'basic',
    row: 'a',
    col: 3,
    char: 'え',
    romaji: 'e',
    example: {
      jp: { ruby: '駅[えき]', kana: 'えき', romaji: 'eki' },
      meaning: { en: 'Train station', es: 'Estación de tren' },
    },
    mnemonic: {
      en: 'An energetic runner sprinting forward with one arm up.',
      es: 'Parece un corredor lleno de energía avanzando a toda velocidad.',
    },
  },
  {
    id: 'h-o',
    system: 'hiragana',
    group: 'basic',
    row: 'a',
    col: 4,
    char: 'お',
    romaji: 'o',
    example: {
      jp: { ruby: 'お茶[ちゃ]', kana: 'おちゃ', romaji: 'ocha' },
      meaning: { en: 'Tea', es: 'Té' },
    },
    mnemonic: {
      en: 'A big round loop like the letter "o" with a small dot off to the right.',
      es: 'Tiene un bucle redondo como una "o" y una gotita suelta a la derecha.',
    },
  },

  // --- ka row ---
  {
    id: 'h-ka',
    system: 'hiragana',
    group: 'basic',
    row: 'ka',
    col: 0,
    char: 'か',
    romaji: 'ka',
    example: {
      jp: { ruby: '傘[かさ]', kana: 'かさ', romaji: 'kasa' },
      meaning: { en: 'Umbrella', es: 'Paraguas' },
    },
    mnemonic: {
      en: 'A blade cutting cleanly with a small spark flying to the side: "ka!"',
      es: 'Una hoja que corta con fuerza y suelta una chispa al costado: "¡ka!".',
    },
  },
  {
    id: 'h-ki',
    system: 'hiragana',
    group: 'basic',
    row: 'ka',
    col: 1,
    char: 'き',
    romaji: 'ki',
    example: {
      jp: { ruby: '切手[きって]', kana: 'きって', romaji: 'kitte' },
      meaning: { en: 'Postage stamp', es: 'Estampilla' },
    },
    mnemonic: {
      en: 'Shaped like an old-fashioned skeleton key with two teeth at the top.',
      es: 'Tiene la forma de una llave antigua con dos dientes arriba (en inglés, "key").',
    },
  },
  {
    id: 'h-ku',
    system: 'hiragana',
    group: 'basic',
    row: 'ka',
    col: 2,
    char: 'く',
    romaji: 'ku',
    example: {
      jp: { ruby: '靴[くつ]', kana: 'くつ', romaji: 'kutsu' },
      meaning: { en: 'Shoes', es: 'Zapatos' },
    },
    mnemonic: {
      en: 'An open cuckoo bird beak angled left: "ku-ku!"',
      es: 'Un pico abierto de pájaro cucú apuntando a la izquierda: "¡cu-cú!".',
    },
  },
  {
    id: 'h-ke',
    system: 'hiragana',
    group: 'basic',
    row: 'ka',
    col: 3,
    char: 'け',
    romaji: 'ke',
    example: {
      jp: { ruby: '今朝[けさ]', kana: 'けさ', romaji: 'kesa' },
      meaning: { en: 'This morning', es: 'Esta mañana' },
    },
    mnemonic: {
      en: 'Looks like a wooden keg with two staves and a crosspiece.',
      es: 'Parece un portón de madera con un travesaño que se abre hacia la derecha.',
    },
  },
  {
    id: 'h-ko',
    system: 'hiragana',
    group: 'basic',
    row: 'ka',
    col: 4,
    char: 'こ',
    romaji: 'ko',
    example: {
      jp: { ruby: '声[こえ]', kana: 'こえ', romaji: 'koe' },
      meaning: { en: 'Voice', es: 'Voz' },
    },
    mnemonic: {
      en: 'Two koi fish swimming horizontally, one above the other.',
      es: 'Dos peces koi nadando en paralelo, uno arriba del otro.',
    },
  },

  // --- sa row ---
  {
    id: 'h-sa',
    system: 'hiragana',
    group: 'basic',
    row: 'sa',
    col: 0,
    char: 'さ',
    romaji: 'sa',
    example: {
      jp: { ruby: '魚[さかな]', kana: 'さかな', romaji: 'sakana' },
      meaning: { en: 'Fish', es: 'Pescado' },
    },
    mnemonic: {
      en: 'Like き (ki) but with only one crossbar—think of a samurai hat over a smile.',
      es: 'Es como き pero con una sola barra: parece una sonrisa bajo un sombrero samurái.',
    },
  },
  {
    id: 'h-shi',
    system: 'hiragana',
    group: 'basic',
    row: 'sa',
    col: 1,
    char: 'し',
    romaji: 'shi',
    acceptedRomaji: ['si'],
    example: {
      jp: { ruby: '塩[しお]', kana: 'しお', romaji: 'shio' },
      meaning: { en: 'Salt', es: 'Sal' },
    },
    mnemonic: {
      en: 'A single smooth fishing hook curving upward to the right.',
      es: 'Un anzuelo simple y suave que se curva hacia la derecha como un susurro: "shi".',
    },
  },
  {
    id: 'h-su',
    system: 'hiragana',
    group: 'basic',
    row: 'sa',
    col: 2,
    char: 'す',
    romaji: 'su',
    example: {
      jp: { ruby: 'すし', kana: 'すし', romaji: 'sushi' },
      meaning: { en: 'Sushi', es: 'Sushi' },
    },
    mnemonic: {
      en: 'A curling noodle swirling around a chopstick: slurp "su!"',
      es: 'Un fideo que da una vueltita en el palillo antes de caer: "su".',
    },
  },
  {
    id: 'h-se',
    system: 'hiragana',
    group: 'basic',
    row: 'sa',
    col: 3,
    char: 'せ',
    romaji: 'se',
    example: {
      jp: { ruby: '世界[せかい]', kana: 'せかい', romaji: 'sekai' },
      meaning: { en: 'World', es: 'Mundo' },
    },
    mnemonic: {
      en: 'Looks like a wide open mouth ready to say "se!"',
      es: 'Parece una boca abierta de par en par diciendo "¡se!".',
    },
  },
  {
    id: 'h-so',
    system: 'hiragana',
    group: 'basic',
    row: 'sa',
    col: 4,
    char: 'そ',
    romaji: 'so',
    example: {
      jp: { ruby: '空[そら]', kana: 'そら', romaji: 'sora' },
      meaning: { en: 'Sky', es: 'Cielo' },
    },
    mnemonic: {
      en: 'A zigzag stitch sewing down into a smooth curve: "so".',
      es: 'Una costura en zigzag que baja hacia una curva suave como un hilo.',
    },
  },

  // --- ta row ---
  {
    id: 'h-ta',
    system: 'hiragana',
    group: 'basic',
    row: 'ta',
    col: 0,
    char: 'た',
    romaji: 'ta',
    example: {
      jp: { ruby: '卵[たまご]', kana: 'たまご', romaji: 'tamago' },
      meaning: { en: 'Egg', es: 'Huevo' },
    },
    mnemonic: {
      en: 'Literally spells "t" on the left and a little "co" on the right—think of "ta-co"!',
      es: 'Tiene una "t" clara a la izquierda y dos rayitas a la derecha: ¡fácil de recordar como "ta-co"!',
    },
  },
  {
    id: 'h-chi',
    system: 'hiragana',
    group: 'basic',
    row: 'ta',
    col: 1,
    char: 'ち',
    romaji: 'chi',
    acceptedRomaji: ['ti'],
    example: {
      jp: { ruby: '地図[ちず]', kana: 'ちず', romaji: 'chizu' },
      meaning: { en: 'Map', es: 'Mapa' },
    },
    mnemonic: {
      en: 'Looks just like the number 5—imagine a cheerful high-five: "chi!"',
      es: 'Es casi idéntica al número 5: pensá en "chocar los cinco" con "chi".',
    },
  },
  {
    id: 'h-tsu',
    system: 'hiragana',
    group: 'basic',
    row: 'ta',
    col: 2,
    char: 'つ',
    romaji: 'tsu',
    acceptedRomaji: ['tu'],
    example: {
      jp: { ruby: '月[つき]', kana: 'つき', romaji: 'tsuki' },
      meaning: { en: 'Moon', es: 'Luna' },
    },
    mnemonic: {
      en: 'A curling tsunami wave rolling forward.',
      es: 'Una ola gigante de tsunami que se curva hacia adelante: "tsu".',
    },
  },
  {
    id: 'h-te',
    system: 'hiragana',
    group: 'basic',
    row: 'ta',
    col: 3,
    char: 'て',
    romaji: 'te',
    example: {
      jp: { ruby: '手紙[てがみ]', kana: 'てがみ', romaji: 'tegami' },
      meaning: { en: 'Letter', es: 'Carta' },
    },
    mnemonic: {
      en: 'A dog tail wagging under a straight top bar, or a broken capital "T".',
      es: 'Como una "T" torcida que se dobla hacia abajo como una taza de té.',
    },
  },
  {
    id: 'h-to',
    system: 'hiragana',
    group: 'basic',
    row: 'ta',
    col: 4,
    char: 'と',
    romaji: 'to',
    example: {
      jp: { ruby: '時計[とけい]', kana: 'とけい', romaji: 'tokei' },
      meaning: { en: 'Watch / Clock', es: 'Reloj' },
    },
    mnemonic: {
      en: 'A small thorn stuck in a toe: "to!"',
      es: 'Un palito pinchando una curva como un tobogán o una espina: "to".',
    },
  },

  // --- na row ---
  {
    id: 'h-na',
    system: 'hiragana',
    group: 'basic',
    row: 'na',
    col: 0,
    char: 'な',
    romaji: 'na',
    example: {
      jp: { ruby: '夏[なつ]', kana: 'なつ', romaji: 'natsu' },
      meaning: { en: 'Summer', es: 'Verano' },
    },
    mnemonic: {
      en: 'A knot tied at the bottom right next to a small cross.',
      es: 'Una cruz a la izquierda y un nudo atado abajo a la derecha: "na".',
    },
  },
  {
    id: 'h-ni',
    system: 'hiragana',
    group: 'basic',
    row: 'na',
    col: 1,
    char: 'に',
    romaji: 'ni',
    example: {
      jp: { ruby: '肉[にく]', kana: 'にく', romaji: 'niku' },
      meaning: { en: 'Meat', es: 'Carne' },
    },
    mnemonic: {
      en: 'A vertical line next to こ (ko)—looks like a bent knee with a kneecap.',
      es: 'Una línea vertical junto a dos trazos horizontales (el número dos, "ni").',
    },
  },
  {
    id: 'h-nu',
    system: 'hiragana',
    group: 'basic',
    row: 'na',
    col: 2,
    char: 'ぬ',
    romaji: 'nu',
    example: {
      jp: { ruby: '布[ぬの]', kana: 'ぬの', romaji: 'nuno' },
      meaning: { en: 'Cloth / Fabric', es: 'Tela' },
    },
    mnemonic: {
      en: 'Tangled noodles swirling around with an extra little loop at the end.',
      es: 'Un nudo de fideos con un rulito extra al final que la distingue de め.',
    },
  },
  {
    id: 'h-ne',
    system: 'hiragana',
    group: 'basic',
    row: 'na',
    col: 3,
    char: 'ね',
    romaji: 'ne',
    example: {
      jp: { ruby: '猫[ねこ]', kana: 'ねこ', romaji: 'neko' },
      meaning: { en: 'Cat', es: 'Gato' },
    },
    mnemonic: {
      en: 'A cat (neko) curled up next to a post, with its tail tucked in a neat loop.',
      es: 'Un gatito (neko) acurrucado junto a un poste con la cola enroscada.',
    },
  },
  {
    id: 'h-no',
    system: 'hiragana',
    group: 'basic',
    row: 'na',
    col: 4,
    char: 'の',
    romaji: 'no',
    example: {
      jp: { ruby: '飲[の]み物[もの]', kana: 'のみもの', romaji: 'nomimono' },
      meaning: { en: 'Drink / Beverage', es: 'Bebida' },
    },
    mnemonic: {
      en: 'Looks like a "No!" sign—a round circle with a slash running through it.',
      es: 'Parece una señal de "NO" (prohibido): un círculo con una barra diagonal.',
    },
  },

  // --- ha row ---
  {
    id: 'h-ha',
    system: 'hiragana',
    group: 'basic',
    row: 'ha',
    col: 0,
    char: 'は',
    romaji: 'ha',
    example: {
      jp: { ruby: '花[はな]', kana: 'はな', romaji: 'hana' },
      meaning: { en: 'Flower', es: 'Flor' },
    },
    mnemonic: {
      en: 'Looks like "H" + "a" with a cheerful little loop at the bottom—ha-ha!',
      es: 'Una línea a la izquierda y un palito con rulo a la derecha, como alguien riendo: "¡ha!".',
    },
  },
  {
    id: 'h-hi',
    system: 'hiragana',
    group: 'basic',
    row: 'ha',
    col: 1,
    char: 'ひ',
    romaji: 'hi',
    example: {
      jp: { ruby: '人[ひと]', kana: 'ひと', romaji: 'hito' },
      meaning: { en: 'Person', es: 'Persona' },
    },
    mnemonic: {
      en: 'A wide cheeky smile laughing "hi-hi-hi!"',
      es: 'Una sonrisa bien abierta y simpática riéndose "ji-ji-ji" (se pronuncia suave).',
    },
  },
  {
    id: 'h-fu',
    system: 'hiragana',
    group: 'basic',
    row: 'ha',
    col: 2,
    char: 'ふ',
    romaji: 'fu',
    acceptedRomaji: ['hu'],
    example: {
      jp: { ruby: '冬[ふゆ]', kana: 'ふゆ', romaji: 'fuyu' },
      meaning: { en: 'Winter', es: 'Invierno' },
    },
    mnemonic: {
      en: 'Mount Fuji flanked by two small clouds—sound is a soft breath between "f" and "h".',
      es: 'El monte Fuji con dos nubecitas a los lados; el sonido es un soplo suave entre "f" y "j".',
    },
  },
  {
    id: 'h-he',
    system: 'hiragana',
    group: 'basic',
    row: 'ha',
    col: 3,
    char: 'へ',
    romaji: 'he',
    example: {
      jp: { ruby: '部屋[へや]', kana: 'へや', romaji: 'heya', tts: '部屋' },
      meaning: { en: 'Room', es: 'Habitación' },
    },
    mnemonic: {
      en: 'A mountain peak pointing up to heaven—nearly identical in Hiragana and Katakana!',
      es: 'Un pico de montaña simple; ¡es casi igual en hiragana y katakana!',
    },
  },
  {
    id: 'h-ho',
    system: 'hiragana',
    group: 'basic',
    row: 'ha',
    col: 4,
    char: 'ほ',
    romaji: 'ho',
    example: {
      jp: { ruby: '本[ほん]', kana: 'ほん', romaji: 'hon' },
      meaning: { en: 'Book', es: 'Libro' },
    },
    mnemonic: {
      en: 'Like は (ha) wearing a top hat—two horizontal bars instead of one.',
      es: 'Como は pero con un techo extra arriba: dos barras horizontales.',
    },
  },

  // --- ma row ---
  {
    id: 'h-ma',
    system: 'hiragana',
    group: 'basic',
    row: 'ma',
    col: 0,
    char: 'ま',
    romaji: 'ma',
    example: {
      jp: { ruby: '町[まち]', kana: 'まち', romaji: 'machi' },
      meaning: { en: 'Town / City', es: 'Ciudad / Barrio' },
    },
    mnemonic: {
      en: 'A ship mast with two crossbars and a coiled rope at the bottom.',
      es: 'Un mástil con dos barras horizontales y una soga enrollada abajo: "ma" de mástil.',
    },
  },
  {
    id: 'h-mi',
    system: 'hiragana',
    group: 'basic',
    row: 'ma',
    col: 1,
    char: 'み',
    romaji: 'mi',
    example: {
      jp: { ruby: '水[みず]', kana: 'みず', romaji: 'mizu' },
      meaning: { en: 'Water', es: 'Agua' },
    },
    mnemonic: {
      en: 'Looks like the cursive number "21"—who just turned 21? "Mi!"',
      es: 'Parece un "21" en cursiva: un dos con rulo cruzado por un palito.',
    },
  },
  {
    id: 'h-mu',
    system: 'hiragana',
    group: 'basic',
    row: 'ma',
    col: 2,
    char: 'む',
    romaji: 'mu',
    example: {
      jp: { ruby: '村[むら]', kana: 'むら', romaji: 'mura' },
      meaning: { en: 'Village', es: 'Pueblo' },
    },
    mnemonic: {
      en: 'A cow face with a little bell floating by its ear going "muuu!"',
      es: 'La cara de una vaca con una campanita al costado diciendo "¡muuu!".',
    },
  },
  {
    id: 'h-me',
    system: 'hiragana',
    group: 'basic',
    row: 'ma',
    col: 3,
    char: 'め',
    romaji: 'me',
    example: {
      jp: { ruby: '目[め]', kana: 'め', romaji: 'me' },
      meaning: { en: 'Eye', es: 'Ojo' },
    },
    mnemonic: {
      en: 'Looks like ぬ (nu) without the tail loop—a wide open eye (me)!',
      es: 'Como ぬ pero sin el rulo al final: tiene forma de ojo abierto ("me").',
    },
  },
  {
    id: 'h-mo',
    system: 'hiragana',
    group: 'basic',
    row: 'ma',
    col: 4,
    char: 'も',
    romaji: 'mo',
    example: {
      jp: { ruby: '森[もり]', kana: 'もり', romaji: 'mori' },
      meaning: { en: 'Forest', es: 'Bosque' },
    },
    mnemonic: {
      en: 'A fishing hook (し) with two extra worms on it to catch "mo-re" fish.',
      es: 'Un anzuelo (し) con dos rayitas cruzadas para pescar un montón.',
    },
  },

  // --- ya row ---
  {
    id: 'h-ya',
    system: 'hiragana',
    group: 'basic',
    row: 'ya',
    col: 0,
    char: 'や',
    romaji: 'ya',
    example: {
      jp: { ruby: '山[やま]', kana: 'やま', romaji: 'yama' },
      meaning: { en: 'Mountain', es: 'Montaña' },
    },
    mnemonic: {
      en: 'A shaggy yak head with horns and a curved snout: "ya!"',
      es: 'La cabeza de un yak con un cuerno apuntando hacia arriba: "ya".',
    },
  },
  {
    id: 'h-yu',
    system: 'hiragana',
    group: 'basic',
    row: 'ya',
    col: 2,
    char: 'ゆ',
    romaji: 'yu',
    example: {
      jp: { ruby: '雪[ゆき]', kana: 'ゆき', romaji: 'yuki' },
      meaning: { en: 'Snow', es: 'Nieve' },
    },
    mnemonic: {
      en: 'A little fish swimming inside a hot spring bath (ゆ is the symbol of onsen!).',
      es: 'Un pececito nadando en agua termal: ¡ゆ es el símbolo clásico de los onsen en Japón!',
    },
  },
  {
    id: 'h-yo',
    system: 'hiragana',
    group: 'basic',
    row: 'ya',
    col: 4,
    char: 'よ',
    romaji: 'yo',
    example: {
      jp: { ruby: '夜[よる]', kana: 'よる', romaji: 'yoru' },
      meaning: { en: 'Night', es: 'Noche' },
    },
    mnemonic: {
      en: 'A yo-yo hanging straight down from a finger and looping at the bottom.',
      es: 'Un yoyó colgando de un hilo con un lazo abajo: "yo".',
    },
  },

  // --- ra row ---
  {
    id: 'h-ra',
    system: 'hiragana',
    group: 'basic',
    row: 'ra',
    col: 0,
    char: 'ら',
    romaji: 'ra',
    example: {
      jp: { ruby: '来年[らいねん]', kana: 'らいねん', romaji: 'rainen' },
      meaning: { en: 'Next year', es: 'El año que viene' },
    },
    mnemonic: {
      en: 'Looks like a rabbit sitting up, or the number 5 with a detached top dash.',
      es: 'Parece un 5 con el sombrerito separado arriba, como un conejo sentado.',
    },
  },
  {
    id: 'h-ri',
    system: 'hiragana',
    group: 'basic',
    row: 'ra',
    col: 1,
    char: 'り',
    romaji: 'ri',
    example: {
      jp: { ruby: 'りんご', kana: 'りんご', romaji: 'ringo' },
      meaning: { en: 'Apple', es: 'Manzana' },
    },
    mnemonic: {
      en: 'Two vertical reeds growing beside a river—almost identical to Katakana リ.',
      es: 'Dos juncos al borde de un río; casi igual a la リ de katakana.',
    },
  },
  {
    id: 'h-ru',
    system: 'hiragana',
    group: 'basic',
    row: 'ra',
    col: 2,
    char: 'る',
    romaji: 'ru',
    example: {
      jp: { ruby: '留守[るす]', kana: 'るす', romaji: 'rusu' },
      meaning: { en: 'Away from home', es: 'Ausente de casa' },
    },
    mnemonic: {
      en: 'Looks like the number 3 holding a tiny ruby loop in its tail.',
      es: 'Es como un número 3 con un rulito cerrado al final ("ru" de rulo).',
    },
  },
  {
    id: 'h-re',
    system: 'hiragana',
    group: 'basic',
    row: 'ra',
    col: 3,
    char: 'れ',
    romaji: 're',
    example: {
      jp: { ruby: '歴史[れきし]', kana: 'れきし', romaji: 'rekishi' },
      meaning: { en: 'History', es: 'Historia' },
    },
    mnemonic: {
      en: 'Like ね (ne) but kicking its leg out straight to the right—no loop!',
      es: 'Como ね pero sin rulo: estira la patita hacia afuera como quien se relaja ("re").',
    },
  },
  {
    id: 'h-ro',
    system: 'hiragana',
    group: 'basic',
    row: 'ra',
    col: 4,
    char: 'ろ',
    romaji: 'ro',
    example: {
      jp: { ruby: '六[ろく]', kana: 'ろく', romaji: 'roku' },
      meaning: { en: 'Six', es: 'Seis' },
    },
    mnemonic: {
      en: 'Just like る (ru) with its ruby stolen—a plain number 3 along the road.',
      es: 'Igual que る pero sin el rulo al final: un número 3 abierto.',
    },
  },

  // --- wa row (wa, wo, n) ---
  {
    id: 'h-wa',
    system: 'hiragana',
    group: 'basic',
    row: 'wa',
    col: 0,
    char: 'わ',
    romaji: 'wa',
    example: {
      jp: { ruby: '私[わたし]', kana: 'わたし', romaji: 'watashi' },
      meaning: { en: 'I / Me', es: 'Yo' },
    },
    mnemonic: {
      en: 'A big round wave curling smoothly inward around a vertical pole.',
      es: 'Una curva bien redonda abrazando un poste, sin rulo ni patita afuera.',
    },
  },
  {
    id: 'h-wo',
    system: 'hiragana',
    group: 'basic',
    row: 'wa',
    col: 2,
    char: 'を',
    romaji: 'wo',
    acceptedRomaji: ['wo', 'o'],
    example: {
      jp: { ruby: '水[みず]を 飲[の]む', kana: 'みずを のむ', romaji: 'mizu o nomu' },
      meaning: { en: 'To drink water (object particle)', es: 'Tomar agua (partícula de objeto)' },
    },
    mnemonic: {
      en: 'An acrobat balancing over a curved "c"—used solely as the object particle (pronounced "o").',
      es: 'Un equilibrista sobre una curva; se usa solo como partícula de objeto y suena "o".',
    },
  },
  {
    id: 'h-n',
    system: 'hiragana',
    group: 'basic',
    row: 'wa',
    col: 4,
    char: 'ん',
    romaji: 'n',
    acceptedRomaji: ['nn'],
    example: {
      jp: { ruby: '日本[にほん]', kana: 'にほん', romaji: 'Nihon', tts: '日本' },
      meaning: { en: 'Japan', es: 'Japón' },
    },
    mnemonic: {
      en: 'Looks almost exactly like a lowercase cursive "n"!',
      es: '¡Es prácticamente igual a una letra "h" o "n" minúscula en cursiva!',
    },
  },

  // ===================== DAKUTEN & HANDAKUTEN (25) =====================
  // --- ga row ---
  {
    id: 'h-ga',
    system: 'hiragana',
    group: 'dakuten',
    row: 'ga',
    col: 0,
    char: 'が',
    romaji: 'ga',
    example: {
      jp: { ruby: '学生[がくせい]', kana: 'がくせい', romaji: 'gakusei' },
      meaning: { en: 'Student', es: 'Estudiante' },
    },
    mnemonic: {
      en: 'か (ka) + dakuten (゛) voices "k" into "g" → ga.',
      es: 'か (ka) con dakuten (゛) sonoriza la "k" en "g" → ga.',
    },
  },
  {
    id: 'h-gi',
    system: 'hiragana',
    group: 'dakuten',
    row: 'ga',
    col: 1,
    char: 'ぎ',
    romaji: 'gi',
    example: {
      jp: { ruby: '銀行[ぎんこう]', kana: 'ぎんこう', romaji: 'ginkou' },
      meaning: { en: 'Bank', es: 'Banco' },
    },
    mnemonic: {
      en: 'き (ki) + dakuten (゛) → hard "g" as in "guitar": gi.',
      es: 'き (ki) con dakuten (゛) → suena como "gui" en guitarra.',
    },
  },
  {
    id: 'h-gu',
    system: 'hiragana',
    group: 'dakuten',
    row: 'ga',
    col: 2,
    char: 'ぐ',
    romaji: 'gu',
    example: {
      jp: { ruby: 'ぐあい', kana: 'ぐあい', romaji: 'guai' },
      meaning: { en: 'Health / Condition', es: 'Estado / Salud' },
    },
    mnemonic: {
      en: 'く (ku) + dakuten (゛) → gu.',
      es: 'く (ku) con dakuten (゛) → gu.',
    },
  },
  {
    id: 'h-ge',
    system: 'hiragana',
    group: 'dakuten',
    row: 'ga',
    col: 3,
    char: 'げ',
    romaji: 'ge',
    example: {
      jp: { ruby: '元気[げんき]', kana: 'げんき', romaji: 'genki' },
      meaning: { en: 'Energetic / Well', es: 'Con energía / Bien' },
    },
    mnemonic: {
      en: 'け (ke) + dakuten (゛) → hard "g" as in "get": ge.',
      es: 'け (ke) con dakuten (゛) → suena como "gue" en guerra.',
    },
  },
  {
    id: 'h-go',
    system: 'hiragana',
    group: 'dakuten',
    row: 'ga',
    col: 4,
    char: 'ご',
    romaji: 'go',
    example: {
      jp: { ruby: 'ご飯[はん]', kana: 'ごはん', romaji: 'gohan' },
      meaning: { en: 'Rice / Meal', es: 'Arroz cocido / Comida' },
    },
    mnemonic: {
      en: 'こ (ko) + dakuten (゛) → go.',
      es: 'こ (ko) con dakuten (゛) → go.',
    },
  },

  // --- za row ---
  {
    id: 'h-za',
    system: 'hiragana',
    group: 'dakuten',
    row: 'za',
    col: 0,
    char: 'ざ',
    romaji: 'za',
    example: {
      jp: { ruby: '雑誌[ざっし]', kana: 'ざっし', romaji: 'zasshi' },
      meaning: { en: 'Magazine', es: 'Revista' },
    },
    mnemonic: {
      en: 'さ (sa) + dakuten (゛) buzzes "s" into "z" → za.',
      es: 'さ (sa) con dakuten (゛) vibra la "s" como zumbido → za.',
    },
  },
  {
    id: 'h-ji',
    system: 'hiragana',
    group: 'dakuten',
    row: 'za',
    col: 1,
    char: 'じ',
    romaji: 'ji',
    acceptedRomaji: ['ji', 'zi'],
    example: {
      jp: { ruby: '時間[じかん]', kana: 'じかん', romaji: 'jikan' },
      meaning: { en: 'Time / Hour', es: 'Tiempo / Hora' },
    },
    mnemonic: {
      en: 'し (shi) + dakuten (゛) → ji (the standard spelling for "ji").',
      es: 'し (shi) con dakuten (゛) → ji (suena como "yi" inglesa, la forma habitual).',
    },
  },
  {
    id: 'h-zu',
    system: 'hiragana',
    group: 'dakuten',
    row: 'za',
    col: 2,
    char: 'ず',
    romaji: 'zu',
    example: {
      jp: { ruby: 'ずっと', kana: 'ずっと', romaji: 'zutto' },
      meaning: { en: 'Always / All along', es: 'Todo el tiempo / Mucho más' },
    },
    mnemonic: {
      en: 'す (su) + dakuten (゛) → zu (the standard spelling for "zu").',
      es: 'す (su) con dakuten (゛) → zu (la forma habitual de escribir el sonido "zu").',
    },
  },
  {
    id: 'h-ze',
    system: 'hiragana',
    group: 'dakuten',
    row: 'za',
    col: 3,
    char: 'ぜ',
    romaji: 'ze',
    example: {
      jp: { ruby: '全部[ぜんぶ]', kana: 'ぜんぶ', romaji: 'zenbu' },
      meaning: { en: 'All / Everything', es: 'Todo' },
    },
    mnemonic: {
      en: 'せ (se) + dakuten (゛) → ze.',
      es: 'せ (se) con dakuten (゛) → ze.',
    },
  },
  {
    id: 'h-zo',
    system: 'hiragana',
    group: 'dakuten',
    row: 'za',
    col: 4,
    char: 'ぞ',
    romaji: 'zo',
    example: {
      jp: { ruby: '家族[かぞく]', kana: 'かぞく', romaji: 'kazoku' },
      meaning: { en: 'Family', es: 'Familia' },
    },
    mnemonic: {
      en: 'そ (so) + dakuten (゛) → zo.',
      es: 'そ (so) con dakuten (゛) → zo.',
    },
  },

  // --- da row ---
  {
    id: 'h-da',
    system: 'hiragana',
    group: 'dakuten',
    row: 'da',
    col: 0,
    char: 'だ',
    romaji: 'da',
    example: {
      jp: { ruby: '大学[だいがく]', kana: 'だいがく', romaji: 'daigaku' },
      meaning: { en: 'University', es: 'Universidad' },
    },
    mnemonic: {
      en: 'た (ta) + dakuten (゛) voices "t" into "d" → da.',
      es: 'た (ta) con dakuten (゛) sonoriza la "t" en "d" → da.',
    },
  },
  {
    id: 'h-di',
    system: 'hiragana',
    group: 'dakuten',
    row: 'da',
    col: 1,
    char: 'ぢ',
    romaji: 'ji',
    acceptedRomaji: ['di', 'zi'],
    example: {
      jp: { ruby: '縮[ちぢ]む', kana: 'ちぢむ', romaji: 'chijimu' },
      meaning: { en: 'To shrink', es: 'Encogerse' },
    },
    mnemonic: {
      en: 'ち (chi) + dakuten (゛) → sounds like "ji" (type "di" on Japanese keyboards; rare).',
      es: 'ち (chi) con dakuten (゛) → suena igual que じ (se tipea "di" en teclado; poco frecuente).',
    },
  },
  {
    id: 'h-du',
    system: 'hiragana',
    group: 'dakuten',
    row: 'da',
    col: 2,
    char: 'づ',
    romaji: 'zu',
    acceptedRomaji: ['du', 'dzu'],
    example: {
      jp: { ruby: '続[つづ]く', kana: 'つづく', romaji: 'tsuzuku' },
      meaning: { en: 'To continue', es: 'Continuar' },
    },
    mnemonic: {
      en: 'つ (tsu) + dakuten (゛) → sounds like "zu" (type "du" on keyboards; appears in つづく).',
      es: 'つ (tsu) con dakuten (゛) → suena igual que ず (se tipea "du"; aparece en つづく).',
    },
  },
  {
    id: 'h-de',
    system: 'hiragana',
    group: 'dakuten',
    row: 'da',
    col: 3,
    char: 'で',
    romaji: 'de',
    example: {
      jp: { ruby: '電車[でんしゃ]', kana: 'でんしゃ', romaji: 'densha' },
      meaning: { en: 'Train', es: 'Tren' },
    },
    mnemonic: {
      en: 'て (te) + dakuten (゛) → de.',
      es: 'て (te) con dakuten (゛) → de.',
    },
  },
  {
    id: 'h-do',
    system: 'hiragana',
    group: 'dakuten',
    row: 'da',
    col: 4,
    char: 'ど',
    romaji: 'do',
    example: {
      jp: { ruby: 'どこ', kana: 'どこ', romaji: 'doko' },
      meaning: { en: 'Where', es: 'Dónde' },
    },
    mnemonic: {
      en: 'と (to) + dakuten (゛) → do.',
      es: 'と (to) con dakuten (゛) → do.',
    },
  },

  // --- ba row ---
  {
    id: 'h-ba',
    system: 'hiragana',
    group: 'dakuten',
    row: 'ba',
    col: 0,
    char: 'ば',
    romaji: 'ba',
    example: {
      jp: { ruby: '場所[ばしょ]', kana: 'ばしょ', romaji: 'basho' },
      meaning: { en: 'Place / Spot', es: 'Lugar' },
    },
    mnemonic: {
      en: 'は (ha) + dakuten (゛) turns "h" into "b" → ba.',
      es: 'は (ha) con dakuten (゛) transforma la "h" en "b" → ba.',
    },
  },
  {
    id: 'h-bi',
    system: 'hiragana',
    group: 'dakuten',
    row: 'ba',
    col: 1,
    char: 'び',
    romaji: 'bi',
    example: {
      jp: { ruby: '美術館[びじゅつかん]', kana: 'びじゅつかん', romaji: 'bijutsukan' },
      meaning: { en: 'Art museum', es: 'Museo de arte' },
    },
    mnemonic: {
      en: 'ひ (hi) + dakuten (゛) → bi.',
      es: 'ひ (hi) con dakuten (゛) → bi.',
    },
  },
  {
    id: 'h-bu',
    system: 'hiragana',
    group: 'dakuten',
    row: 'ba',
    col: 2,
    char: 'ぶ',
    romaji: 'bu',
    example: {
      jp: { ruby: '豚肉[ぶたにく]', kana: 'ぶたにく', romaji: 'butaniku' },
      meaning: { en: 'Pork', es: 'Carne de cerdo' },
    },
    mnemonic: {
      en: 'ふ (fu) + dakuten (゛) → bu.',
      es: 'ふ (fu) con dakuten (゛) → bu.',
    },
  },
  {
    id: 'h-be',
    system: 'hiragana',
    group: 'dakuten',
    row: 'ba',
    col: 3,
    char: 'べ',
    romaji: 'be',
    example: {
      jp: { ruby: '勉強[べんきょう]', kana: 'べんきょう', romaji: 'benkyou' },
      meaning: { en: 'Study', es: 'Estudio' },
    },
    mnemonic: {
      en: 'へ (he) + dakuten (゛) → be.',
      es: 'へ (he) con dakuten (゛) → be.',
    },
  },
  {
    id: 'h-bo',
    system: 'hiragana',
    group: 'dakuten',
    row: 'ba',
    col: 4,
    char: 'ぼ',
    romaji: 'bo',
    example: {
      jp: { ruby: '帽子[ぼうし]', kana: 'ぼうし', romaji: 'boushi' },
      meaning: { en: 'Hat / Cap', es: 'Sombrero / Gorra' },
    },
    mnemonic: {
      en: 'ほ (ho) + dakuten (゛) → bo.',
      es: 'ほ (ho) con dakuten (゛) → bo.',
    },
  },

  // --- pa row ---
  {
    id: 'h-pa',
    system: 'hiragana',
    group: 'dakuten',
    row: 'pa',
    col: 0,
    char: 'ぱ',
    romaji: 'pa',
    example: {
      jp: { ruby: 'いっぱい', kana: 'いっぱい', romaji: 'ippai' },
      meaning: { en: 'Full / A lot', es: 'Lleno / Un montón' },
    },
    mnemonic: {
      en: 'は (ha) + little circle handakuten (゜) pops into "p" → pa.',
      es: 'は (ha) con circulito handakuten (゜) explota en "p" → pa.',
    },
  },
  {
    id: 'h-pi',
    system: 'hiragana',
    group: 'dakuten',
    row: 'pa',
    col: 1,
    char: 'ぴ',
    romaji: 'pi',
    example: {
      jp: { ruby: '鉛筆[えんぴつ]', kana: 'えんぴつ', romaji: 'enpitsu' },
      meaning: { en: 'Pencil', es: 'Lápiz' },
    },
    mnemonic: {
      en: 'ひ (hi) + handakuten circle (゜) → pi.',
      es: 'ひ (hi) con circulito handakuten (゜) → pi.',
    },
  },
  {
    id: 'h-pu',
    system: 'hiragana',
    group: 'dakuten',
    row: 'pa',
    col: 2,
    char: 'ぷ',
    romaji: 'pu',
    example: {
      jp: { ruby: '切符[きっぷ]', kana: 'きっぷ', romaji: 'kippu' },
      meaning: { en: 'Ticket', es: 'Boleto / Pasaje' },
    },
    mnemonic: {
      en: 'ふ (fu) + handakuten circle (゜) → pu.',
      es: 'ふ (fu) con circulito handakuten (゜) → pu.',
    },
  },
  {
    id: 'h-pe',
    system: 'hiragana',
    group: 'dakuten',
    row: 'pa',
    col: 3,
    char: 'ぺ',
    romaji: 'pe',
    example: {
      jp: { ruby: 'ぺこぺこ', kana: 'ぺこぺこ', romaji: 'pekopeko' },
      meaning: { en: 'Starving hungry', es: 'Muerto de hambre' },
    },
    mnemonic: {
      en: 'へ (he) + handakuten circle (゜) → pe.',
      es: 'へ (he) con circulito handakuten (゜) → pe.',
    },
  },
  {
    id: 'h-po',
    system: 'hiragana',
    group: 'dakuten',
    row: 'pa',
    col: 4,
    char: 'ぽ',
    romaji: 'po',
    example: {
      jp: { ruby: '散歩[さんぽ]', kana: 'さんぽ', romaji: 'sanpo' },
      meaning: { en: 'Walk / Stroll', es: 'Paseo a pie' },
    },
    mnemonic: {
      en: 'ほ (ho) + handakuten circle (゜) → po.',
      es: 'ほ (ho) con circulito handakuten (゜) → po.',
    },
  },

  // ===================== YŌON (33) =====================
  // --- kya row ---
  {
    id: 'h-kya',
    system: 'hiragana',
    group: 'yoon',
    row: 'kya',
    col: 0,
    char: 'きゃ',
    romaji: 'kya',
    example: {
      jp: { ruby: 'お客[きゃく]さん', kana: 'おきゃくさん', romaji: 'okyakusan' },
      meaning: { en: 'Guest / Customer', es: 'Cliente / Invitado' },
    },
    mnemonic: {
      en: 'き + small ゃ blend into one swift syllable: "kya".',
      es: 'き + ゃ chiquita se funden en una sola sílaba rápida: "kya".',
    },
  },
  {
    id: 'h-kyu',
    system: 'hiragana',
    group: 'yoon',
    row: 'kya',
    col: 2,
    char: 'きゅ',
    romaji: 'kyu',
    example: {
      jp: { ruby: '九[きゅう]', kana: 'きゅう', romaji: 'kyuu' },
      meaning: { en: 'Nine', es: 'Nueve' },
    },
    mnemonic: {
      en: 'き + small ゅ glide smoothly together: "kyu".',
      es: 'き + ゅ chiquita se deslizan juntas en un solo golpe: "kyu".',
    },
  },
  {
    id: 'h-kyo',
    system: 'hiragana',
    group: 'yoon',
    row: 'kya',
    col: 4,
    char: 'きょ',
    romaji: 'kyo',
    example: {
      jp: { ruby: '今日[きょう]', kana: 'きょう', romaji: 'kyou' },
      meaning: { en: 'Today', es: 'Hoy' },
    },
    mnemonic: {
      en: 'き + small ょ blend into "kyo" (as in Kyoto & Tokyo!).',
      es: 'き + ょ chiquita forman "kyo" (¡como en Kioto y Tokio!).',
    },
  },

  // --- sha row ---
  {
    id: 'h-sha',
    system: 'hiragana',
    group: 'yoon',
    row: 'sha',
    col: 0,
    char: 'しゃ',
    romaji: 'sha',
    acceptedRomaji: ['sya'],
    example: {
      jp: { ruby: '写真[しゃしん]', kana: 'しゃしん', romaji: 'shashin' },
      meaning: { en: 'Photograph', es: 'Foto' },
    },
    mnemonic: {
      en: 'し + small ゃ drop the "i" and become "sha".',
      es: 'し + ゃ chiquita pierden la "i" y suenan "sha".',
    },
  },
  {
    id: 'h-shu',
    system: 'hiragana',
    group: 'yoon',
    row: 'sha',
    col: 2,
    char: 'しゅ',
    romaji: 'shu',
    acceptedRomaji: ['syu'],
    example: {
      jp: { ruby: '趣味[しゅみ]', kana: 'しゅみ', romaji: 'shumi' },
      meaning: { en: 'Hobby', es: 'Pasatiempo' },
    },
    mnemonic: {
      en: 'し + small ゅ blend into "shu".',
      es: 'し + ゅ chiquita se funden en "shu".',
    },
  },
  {
    id: 'h-sho',
    system: 'hiragana',
    group: 'yoon',
    row: 'sha',
    col: 4,
    char: 'しょ',
    romaji: 'sho',
    acceptedRomaji: ['syo'],
    example: {
      jp: { ruby: '食事[しょくじ]', kana: 'しょくじ', romaji: 'shokuji' },
      meaning: { en: 'Meal', es: 'Comida' },
    },
    mnemonic: {
      en: 'し + small ょ blend into "sho".',
      es: 'し + ょ chiquita se funden en "sho".',
    },
  },

  // --- cha row ---
  {
    id: 'h-cha',
    system: 'hiragana',
    group: 'yoon',
    row: 'cha',
    col: 0,
    char: 'ちゃ',
    romaji: 'cha',
    acceptedRomaji: ['tya', 'cya'],
    example: {
      jp: { ruby: 'お茶[ちゃ]', kana: 'おちゃ', romaji: 'ocha' },
      meaning: { en: 'Green tea', es: 'Té verde' },
    },
    mnemonic: {
      en: 'ち + small ゃ become "cha" (like ocha / matcha!).',
      es: 'ち + ゃ chiquita forman "cha" (¡como ocha y matcha!).',
    },
  },
  {
    id: 'h-chu',
    system: 'hiragana',
    group: 'yoon',
    row: 'cha',
    col: 2,
    char: 'ちゅ',
    romaji: 'chu',
    acceptedRomaji: ['tyu', 'cyu'],
    example: {
      jp: { ruby: '中国[ちゅうごく]', kana: 'ちゅうごく', romaji: 'Chuugoku' },
      meaning: { en: 'China', es: 'China' },
    },
    mnemonic: {
      en: 'ち + small ゅ become "chu".',
      es: 'ち + ゅ chiquita forman "chu".',
    },
  },
  {
    id: 'h-cho',
    system: 'hiragana',
    group: 'yoon',
    row: 'cha',
    col: 4,
    char: 'ちょ',
    romaji: 'cho',
    acceptedRomaji: ['tyo', 'cyo'],
    example: {
      jp: { ruby: 'ちょっと', kana: 'ちょっと', romaji: 'chotto' },
      meaning: { en: 'A little / Just a moment', es: 'Un poco / Un momento' },
    },
    mnemonic: {
      en: 'ち + small ょ become "cho" (as in chotto matte!).',
      es: 'ち + ょ chiquita forman "cho" (como en chotto matte).',
    },
  },

  // --- nya row ---
  {
    id: 'h-nya',
    system: 'hiragana',
    group: 'yoon',
    row: 'nya',
    col: 0,
    char: 'にゃ',
    romaji: 'nya',
    example: {
      jp: { ruby: 'こんにゃく', kana: 'こんにゃく', romaji: 'konnyaku' },
      meaning: { en: 'Konjac jelly (Japanese ingredient)', es: 'Konnyaku (ingrediente japonés)' },
    },
    mnemonic: {
      en: 'に + small ゃ sound like a cat meowing: "nya!"',
      es: 'に + ゃ chiquita suenan como un maullido en japonés: "¡ña / nya!".',
    },
  },
  {
    id: 'h-nyu',
    system: 'hiragana',
    group: 'yoon',
    row: 'nya',
    col: 2,
    char: 'にゅ',
    romaji: 'nyu',
    example: {
      jp: { ruby: '牛乳[ぎゅうにゅう]', kana: 'ぎゅうにゅう', romaji: 'gyuunyuu' },
      meaning: { en: 'Milk', es: 'Leche' },
    },
    mnemonic: {
      en: 'に + small ゅ combine smoothly into "nyu".',
      es: 'に + ゅ chiquita se unen suavemente en "nyu".',
    },
  },
  {
    id: 'h-nyo',
    system: 'hiragana',
    group: 'yoon',
    row: 'nya',
    col: 4,
    char: 'にょ',
    romaji: 'nyo',
    example: {
      jp: { ruby: 'にょろにょろ', kana: 'にょろにょろ', romaji: 'nyoronyoro' },
      meaning: { en: 'Slithering / Wriggling', es: 'Serpenteando' },
    },
    mnemonic: {
      en: 'に + small ょ combine into "nyo".',
      es: 'に + ょ chiquita se combinan en "nyo".',
    },
  },

  // --- hya row ---
  {
    id: 'h-hya',
    system: 'hiragana',
    group: 'yoon',
    row: 'hya',
    col: 0,
    char: 'ひゃ',
    romaji: 'hya',
    example: {
      jp: { ruby: '百[ひゃく]', kana: 'ひゃく', romaji: 'hyaku' },
      meaning: { en: 'One hundred', es: 'Cien' },
    },
    mnemonic: {
      en: 'ひ + small ゃ glide into "hya" (as in hyaku = 100).',
      es: 'ひ + ゃ chiquita forman "hya" (como en hyaku = 100).',
    },
  },
  {
    id: 'h-hyu',
    system: 'hiragana',
    group: 'yoon',
    row: 'hya',
    col: 2,
    char: 'ひゅ',
    romaji: 'hyu',
    example: {
      jp: { ruby: 'ひゅうひゅう', kana: 'ひゅうひゅう', romaji: 'hyuuhyuu' },
      meaning: { en: 'Whistling wind', es: 'Silbido del viento' },
    },
    mnemonic: {
      en: 'ひ + small ゅ blend into a breezy "hyu".',
      es: 'ひ + ゅ chiquita suenan como el silbido del viento: "hyu".',
    },
  },
  {
    id: 'h-hyo',
    system: 'hiragana',
    group: 'yoon',
    row: 'hya',
    col: 4,
    char: 'ひょ',
    romaji: 'hyo',
    example: {
      jp: { ruby: '表現[ひょうげん]', kana: 'ひょうげん', romaji: 'hyougen' },
      meaning: { en: 'Expression', es: 'Expresión' },
    },
    mnemonic: {
      en: 'ひ + small ょ blend into "hyo".',
      es: 'ひ + ょ chiquita se funden en "hyo".',
    },
  },

  // --- mya row ---
  {
    id: 'h-mya',
    system: 'hiragana',
    group: 'yoon',
    row: 'mya',
    col: 0,
    char: 'みゃ',
    romaji: 'mya',
    example: {
      jp: { ruby: '脈[みゃく]', kana: 'みゃく', romaji: 'myaku' },
      meaning: { en: 'Pulse', es: 'Pulso' },
    },
    mnemonic: {
      en: 'み + small ゃ blend into "mya".',
      es: 'み + ゃ chiquita se unen en "mya".',
    },
  },
  {
    id: 'h-myu',
    system: 'hiragana',
    group: 'yoon',
    row: 'mya',
    col: 2,
    char: 'みゅ',
    romaji: 'myu',
    example: {
      jp: { ruby: 'みゅう', kana: 'みゅう', romaji: 'myuu' },
      meaning: { en: 'Soft kitten mew', es: 'Maullido suave' },
    },
    mnemonic: {
      en: 'み + small ゅ blend into "myu".',
      es: 'み + ゅ chiquita se unen en "myu".',
    },
  },
  {
    id: 'h-myo',
    system: 'hiragana',
    group: 'yoon',
    row: 'mya',
    col: 4,
    char: 'みょ',
    romaji: 'myo',
    example: {
      jp: { ruby: '名字[みょうじ]', kana: 'みょうじ', romaji: 'myouji' },
      meaning: { en: 'Last name / Surname', es: 'Apellido' },
    },
    mnemonic: {
      en: 'み + small ょ blend into "myo" (as in myouji = surname).',
      es: 'み + ょ chiquita forman "myo" (como en myouji = apellido).',
    },
  },

  // --- rya row ---
  {
    id: 'h-rya',
    system: 'hiragana',
    group: 'yoon',
    row: 'rya',
    col: 0,
    char: 'りゃ',
    romaji: 'rya',
    example: {
      jp: { ruby: '省略[しょうりゃく]', kana: 'しょうりゃく', romaji: 'shouryaku' },
      meaning: { en: 'Abbreviation', es: 'Abreviación' },
    },
    mnemonic: {
      en: 'り + small ゃ glide swiftly into "rya".',
      es: 'り + ゃ chiquita se unen con una "r" suave: "rya".',
    },
  },
  {
    id: 'h-ryu',
    system: 'hiragana',
    group: 'yoon',
    row: 'rya',
    col: 2,
    char: 'りゅ',
    romaji: 'ryu',
    example: {
      jp: { ruby: '留学生[りゅうがくせい]', kana: 'りゅうがくせい', romaji: 'ryuugakusei' },
      meaning: { en: 'Exchange student', es: 'Estudiante de intercambio' },
    },
    mnemonic: {
      en: 'り + small ゅ blend into "ryu".',
      es: 'り + ゅ chiquita forman "ryu".',
    },
  },
  {
    id: 'h-ryo',
    system: 'hiragana',
    group: 'yoon',
    row: 'rya',
    col: 4,
    char: 'りょ',
    romaji: 'ryo',
    example: {
      jp: { ruby: '旅行[りょこう]', kana: 'りょこう', romaji: 'ryokou' },
      meaning: { en: 'Travel / Trip', es: 'Viaje' },
    },
    mnemonic: {
      en: 'り + small ょ blend into "ryo" (as in ryokou = trip!).',
      es: 'り + ょ chiquita forman "ryo" (¡como en ryokou = viaje!).',
    },
  },

  // --- gya row ---
  {
    id: 'h-gya',
    system: 'hiragana',
    group: 'yoon',
    row: 'gya',
    col: 0,
    char: 'ぎゃ',
    romaji: 'gya',
    example: {
      jp: { ruby: '逆[ぎゃく]', kana: 'ぎゃく', romaji: 'gyaku' },
      meaning: { en: 'Opposite / Reverse', es: 'Opuesto / Al revés' },
    },
    mnemonic: {
      en: 'ぎ + small ゃ combine into "gya".',
      es: 'ぎ + ゃ chiquita se funden en "gya".',
    },
  },
  {
    id: 'h-gyu',
    system: 'hiragana',
    group: 'yoon',
    row: 'gya',
    col: 2,
    char: 'ぎゅ',
    romaji: 'gyu',
    example: {
      jp: { ruby: '牛肉[ぎゅうにく]', kana: 'ぎゅうにく', romaji: 'gyuuniku' },
      meaning: { en: 'Beef', es: 'Carne de vaca' },
    },
    mnemonic: {
      en: 'ぎ + small ゅ combine into "gyu" (as in gyuuniku = beef).',
      es: 'ぎ + ゅ chiquita forman "gyu" (como en gyuuniku = carne de vaca).',
    },
  },
  {
    id: 'h-gyo',
    system: 'hiragana',
    group: 'yoon',
    row: 'gya',
    col: 4,
    char: 'ぎょ',
    romaji: 'gyo',
    example: {
      jp: { ruby: '金魚[きんぎょ]', kana: 'きんぎょ', romaji: 'kingyo' },
      meaning: { en: 'Goldfish', es: 'Pez dorado' },
    },
    mnemonic: {
      en: 'ぎ + small ょ combine into "gyo".',
      es: 'ぎ + ょ chiquita se funden en "gyo".',
    },
  },

  // --- ja row ---
  {
    id: 'h-ja',
    system: 'hiragana',
    group: 'yoon',
    row: 'ja',
    col: 0,
    char: 'じゃ',
    romaji: 'ja',
    acceptedRomaji: ['jya', 'zya'],
    example: {
      jp: { ruby: 'じゃあ、また', kana: 'じゃあ、また', romaji: 'jaa, mata' },
      meaning: { en: 'Well then, see you!', es: 'Bueno, ¡nos vemos!' },
    },
    mnemonic: {
      en: 'じ + small ゃ become "ja".',
      es: 'じ + ゃ chiquita forman "ja" (con sonido de "ya" inglesa).',
    },
  },
  {
    id: 'h-ju',
    system: 'hiragana',
    group: 'yoon',
    row: 'ja',
    col: 2,
    char: 'じゅ',
    romaji: 'ju',
    acceptedRomaji: ['jyu', 'zyu'],
    example: {
      jp: { ruby: '十[じゅう]', kana: 'じゅう', romaji: 'juu' },
      meaning: { en: 'Ten', es: 'Diez' },
    },
    mnemonic: {
      en: 'じ + small ゅ become "ju" (as in juu = 10!).',
      es: 'じ + ゅ chiquita forman "ju" (¡como en juu = diez!).',
    },
  },
  {
    id: 'h-jo',
    system: 'hiragana',
    group: 'yoon',
    row: 'ja',
    col: 4,
    char: 'じょ',
    romaji: 'jo',
    acceptedRomaji: ['jyo', 'zyo'],
    example: {
      jp: { ruby: '上手[じょうず]', kana: 'じょうず', romaji: 'jouzu' },
      meaning: { en: 'Skillful / Good at', es: 'Hábil / Bueno en algo' },
    },
    mnemonic: {
      en: 'じ + small ょ become "jo" (as in jouzu!).',
      es: 'じ + ょ chiquita forman "jo" (como en jouzu).',
    },
  },

  // --- bya row ---
  {
    id: 'h-bya',
    system: 'hiragana',
    group: 'yoon',
    row: 'bya',
    col: 0,
    char: 'びゃ',
    romaji: 'bya',
    example: {
      jp: { ruby: '三百[さんびゃく]', kana: 'さんびゃく', romaji: 'sanbyaku' },
      meaning: { en: 'Three hundred', es: 'Trescientos' },
    },
    mnemonic: {
      en: 'び + small ゃ combine into "bya" (used in sanbyaku = 300).',
      es: 'び + ゃ chiquita forman "bya" (se usa en sanbyaku = 300).',
    },
  },
  {
    id: 'h-byu',
    system: 'hiragana',
    group: 'yoon',
    row: 'bya',
    col: 2,
    char: 'びゅ',
    romaji: 'byu',
    example: {
      jp: { ruby: 'びゅうびゅう', kana: 'びゅうびゅう', romaji: 'byuubyuu' },
      meaning: { en: 'Howling wind', es: 'Viento soplando fuerte' },
    },
    mnemonic: {
      en: 'び + small ゅ combine into "byu".',
      es: 'び + ゅ chiquita forman "byu".',
    },
  },
  {
    id: 'h-byo',
    system: 'hiragana',
    group: 'yoon',
    row: 'bya',
    col: 4,
    char: 'びょ',
    romaji: 'byo',
    example: {
      jp: { ruby: '病院[びょういん]', kana: 'びょういん', romaji: 'byouin' },
      meaning: { en: 'Hospital', es: 'Hospital' },
    },
    mnemonic: {
      en: 'び + small ょ combine into "byo" (as in byouin = hospital).',
      es: 'び + ょ chiquita forman "byo" (como en byouin = hospital).',
    },
  },

  // --- pya row ---
  {
    id: 'h-pya',
    system: 'hiragana',
    group: 'yoon',
    row: 'pya',
    col: 0,
    char: 'ぴゃ',
    romaji: 'pya',
    example: {
      jp: { ruby: '六百[ろっぴゃく]', kana: 'ろっぴゃく', romaji: 'roppyaku' },
      meaning: { en: 'Six hundred', es: 'Seiscientos' },
    },
    mnemonic: {
      en: 'ぴ + small ゃ pop into "pya" (used in roppyaku = 600).',
      es: 'ぴ + ゃ chiquita forman "pya" (se usa en roppyaku = 600).',
    },
  },
  {
    id: 'h-pyu',
    system: 'hiragana',
    group: 'yoon',
    row: 'pya',
    col: 2,
    char: 'ぴゅ',
    romaji: 'pyu',
    example: {
      jp: { ruby: 'ぴゅうぴゅう', kana: 'ぴゅうぴゅう', romaji: 'pyuupyuu' },
      meaning: { en: 'Whooshing wind', es: 'Viento silbando' },
    },
    mnemonic: {
      en: 'ぴ + small ゅ pop into "pyu".',
      es: 'ぴ + ゅ chiquita forman "pyu".',
    },
  },
  {
    id: 'h-pyo',
    system: 'hiragana',
    group: 'yoon',
    row: 'pya',
    col: 4,
    char: 'ぴょ',
    romaji: 'pyo',
    example: {
      jp: { ruby: 'ぴょんぴょん', kana: 'ぴょんぴょん', romaji: 'pyonpyon' },
      meaning: { en: 'Hopping / Bouncing', es: 'Saltando a los brinquitos' },
    },
    mnemonic: {
      en: 'ぴ + small ょ bounce into "pyo".',
      es: 'ぴ + ょ chiquita rebotan en "pyo".',
    },
  },
];

/**
 * Complete Katakana chart: 46 basic gojūon + 25 dakuten/handakuten + 33 yōon = 104 characters.
 * Examples prioritize high-utility Japan travel & everyday katakana words.
 */
export const KATAKANA_CHARS: KanaChar[] = [
  // ===================== BASIC (46) =====================
  // --- a row ---
  {
    id: 'k-a',
    system: 'katakana',
    group: 'basic',
    row: 'a',
    col: 0,
    char: 'ア',
    romaji: 'a',
    example: {
      jp: { ruby: 'アイス', kana: 'アイス', romaji: 'aisu' },
      meaning: { en: 'Ice cream / Iced', es: 'Helado / Con hielo' },
    },
    mnemonic: {
      en: 'An angled axe head chopping down: "A" for axe.',
      es: 'Parece la cabeza afilada de un hacha o una "A" inclinada: "a".',
    },
  },
  {
    id: 'k-i',
    system: 'katakana',
    group: 'basic',
    row: 'a',
    col: 1,
    char: 'イ',
    romaji: 'i',
    example: {
      jp: { ruby: 'イタリア', kana: 'イタリア', romaji: 'Itaria' },
      meaning: { en: 'Italy', es: 'Italia' },
    },
    mnemonic: {
      en: 'An artist easel standing tall—and the radical for person (亻): "i".',
      es: 'Un atril inclinado o una "i" con sombrerito diagonal.',
    },
  },
  {
    id: 'k-u',
    system: 'katakana',
    group: 'basic',
    row: 'a',
    col: 2,
    char: 'ウ',
    romaji: 'u',
    example: {
      jp: { ruby: 'ウイスキー', kana: 'ウイスキー', romaji: 'uisukii' },
      meaning: { en: 'Whisky', es: 'Whisky' },
    },
    mnemonic: {
      en: 'Angular version of Hiragana う with a little crown spike on top.',
      es: 'La versión angular de う, con un palito recto arriba como una corona.',
    },
  },
  {
    id: 'k-e',
    system: 'katakana',
    group: 'basic',
    row: 'a',
    col: 3,
    char: 'エ',
    romaji: 'e',
    example: {
      jp: { ruby: 'エレベーター', kana: 'エレベーター', romaji: 'erebeetaa' },
      meaning: { en: 'Elevator', es: 'Ascensor' },
    },
    mnemonic: {
      en: 'Looks like a steel elevator shaft beam shaped like a capital "I": "E" for elevator!',
      es: 'Una viga de metal de ascensor (en inglés "elevator"): dos barras con un pilar al medio.',
    },
  },
  {
    id: 'k-o',
    system: 'katakana',
    group: 'basic',
    row: 'a',
    col: 4,
    char: 'オ',
    romaji: 'o',
    example: {
      jp: { ruby: 'オレンジ', kana: 'オレンジ', romaji: 'orenji' },
      meaning: { en: 'Orange', es: 'Naranja' },
    },
    mnemonic: {
      en: 'An opera singer leaping across the stage with arms outstretched: "Oh!"',
      es: 'Un cantante de ópera saltando con los brazos abiertos: "¡Oh!".',
    },
  },

  // --- ka row ---
  {
    id: 'k-ka',
    system: 'katakana',
    group: 'basic',
    row: 'ka',
    col: 0,
    char: 'カ',
    romaji: 'ka',
    example: {
      jp: { ruby: 'カメラ', kana: 'カメラ', romaji: 'kamera' },
      meaning: { en: 'Camera', es: 'Cámara' },
    },
    mnemonic: {
      en: 'Just like Hiragana か (ka) without the floating dot—clean and sharp!',
      es: 'Igual que か de hiragana pero más angular y sin la gotita al costado.',
    },
  },
  {
    id: 'k-ki',
    system: 'katakana',
    group: 'basic',
    row: 'ka',
    col: 1,
    char: 'キ',
    romaji: 'ki',
    example: {
      jp: { ruby: 'キッチン', kana: 'キッチン', romaji: 'kitchin' },
      meaning: { en: 'Kitchen', es: 'Cocina' },
    },
    mnemonic: {
      en: 'The top two teeth of the key き (ki), stripped down to crisp straight lines.',
      es: 'La parte superior de la llave き (ki), hecha con líneas rectas.',
    },
  },
  {
    id: 'k-ku',
    system: 'katakana',
    group: 'basic',
    row: 'ka',
    col: 2,
    char: 'ク',
    romaji: 'ku',
    example: {
      jp: { ruby: 'クリーム', kana: 'クリーム', romaji: 'kuriimu' },
      meaning: { en: 'Cream', es: 'Crema' },
    },
    mnemonic: {
      en: 'Looks like a sharp number 7 with a short top stroke—cool "ku!"',
      es: 'Parece un número 7 con una pestañita corta a la izquierda.',
    },
  },
  {
    id: 'k-ke',
    system: 'katakana',
    group: 'basic',
    row: 'ka',
    col: 3,
    char: 'ケ',
    romaji: 'ke',
    example: {
      jp: { ruby: 'ケーキ', kana: 'ケーキ', romaji: 'keeki' },
      meaning: { en: 'Cake', es: 'Torta' },
    },
    mnemonic: {
      en: 'Looks like a tilted capital letter "K"—"ke" for cake!',
      es: 'Parece una letra "K" inclinada hacia la izquierda: "ke".',
    },
  },
  {
    id: 'k-ko',
    system: 'katakana',
    group: 'basic',
    row: 'ka',
    col: 4,
    char: 'コ',
    romaji: 'ko',
    example: {
      jp: { ruby: 'コーヒー', kana: 'コーヒー', romaji: 'koohii' },
      meaning: { en: 'Coffee', es: 'Café' },
    },
    mnemonic: {
      en: 'Two sharp corners forming a square bracket facing left: "ko" for corner & coffee!',
      es: 'Un corchete cuadrado con dos esquinas bien marcadas, como el comienzo de コーヒー.',
    },
  },

  // --- sa row ---
  {
    id: 'k-sa',
    system: 'katakana',
    group: 'basic',
    row: 'sa',
    col: 0,
    char: 'サ',
    romaji: 'sa',
    example: {
      jp: { ruby: 'サラダ', kana: 'サラダ', romaji: 'sarada' },
      meaning: { en: 'Salad', es: 'Ensalada' },
    },
    mnemonic: {
      en: 'Two wooden fence posts holding up a crossbar—the right post curves like a saber: "sa".',
      es: 'Dos postes sosteniendo un travesaño; el derecho se curva abajo: "sa" de ensalada.',
    },
  },
  {
    id: 'k-shi',
    system: 'katakana',
    group: 'basic',
    row: 'sa',
    col: 1,
    char: 'シ',
    romaji: 'shi',
    acceptedRomaji: ['si'],
    example: {
      jp: { ruby: 'シーツ', kana: 'シーツ', romaji: 'shiitsu' },
      meaning: { en: 'Bed sheet', es: 'Sábana' },
    },
    mnemonic: {
      en: 'Stacked horizontal ticks + upward stroke from bottom-left (compare ツ tsu, which sweeps down!).',
      es: 'Dos rayitas apiladas a la izquierda y un trazo que sube hacia la derecha (a diferencia de ツ, que baja).',
    },
  },
  {
    id: 'k-su',
    system: 'katakana',
    group: 'basic',
    row: 'sa',
    col: 2,
    char: 'ス',
    romaji: 'su',
    example: {
      jp: { ruby: 'スーパー', kana: 'スーパー', romaji: 'suupaa' },
      meaning: { en: 'Supermarket', es: 'Supermercado' },
    },
    mnemonic: {
      en: 'A skier speeding super fast down a slope with skis kicking back: "su!"',
      es: 'Un esquiador bajando rápido por una pendiente: "su" de supermercado.',
    },
  },
  {
    id: 'k-se',
    system: 'katakana',
    group: 'basic',
    row: 'sa',
    col: 3,
    char: 'セ',
    romaji: 'se',
    example: {
      jp: { ruby: 'セーター', kana: 'セーター', romaji: 'seetaa' },
      meaning: { en: 'Sweater', es: 'Suéter' },
    },
    mnemonic: {
      en: 'The angular twin of Hiragana せ (se), with just two clean strokes.',
      es: 'La versión recta y simplificada de せ (se) en solo dos trazos.',
    },
  },
  {
    id: 'k-so',
    system: 'katakana',
    group: 'basic',
    row: 'sa',
    col: 4,
    char: 'ソ',
    romaji: 'so',
    example: {
      jp: { ruby: 'ソフトクリーム', kana: 'ソフトクリーム', romaji: 'sofutokuriimu' },
      meaning: { en: 'Soft-serve ice cream', es: 'Helado de máquina' },
    },
    mnemonic: {
      en: 'One top-down dot and a tall downward stroke (unlike ン n, whose stroke sweeps UP!).',
      es: 'Una rayita arriba y un trazo largo que baja (a diferencia de ン, que sube de abajo hacia arriba).',
    },
  },

  // --- ta row ---
  {
    id: 'k-ta',
    system: 'katakana',
    group: 'basic',
    row: 'ta',
    col: 0,
    char: 'タ',
    romaji: 'ta',
    example: {
      jp: { ruby: 'タクシー', kana: 'タクシー', romaji: 'takushii' },
      meaning: { en: 'Taxi', es: 'Taxi' },
    },
    mnemonic: {
      en: 'Like ク (ku) with an extra little dash tucked inside—looks like a luggage tag: "ta"!',
      es: 'Como ク pero con una rayita cruzada adentro, como una etiqueta de valija: "ta".',
    },
  },
  {
    id: 'k-chi',
    system: 'katakana',
    group: 'basic',
    row: 'ta',
    col: 1,
    char: 'チ',
    romaji: 'chi',
    acceptedRomaji: ['ti'],
    example: {
      jp: { ruby: 'チケット', kana: 'チケット', romaji: 'chiketto' },
      meaning: { en: 'Ticket', es: 'Entrada / Boleto' },
    },
    mnemonic: {
      en: 'Looks like the kanji 千 (thousand, chi) or a cheerleader doing a high kick!',
      es: 'Parece el kanji 千 (mil) con la patita doblada hacia la izquierda: "chi".',
    },
  },
  {
    id: 'k-tsu',
    system: 'katakana',
    group: 'basic',
    row: 'ta',
    col: 2,
    char: 'ツ',
    romaji: 'tsu',
    acceptedRomaji: ['tu'],
    example: {
      jp: { ruby: 'ツアー', kana: 'ツアー', romaji: 'tsuaa' },
      meaning: { en: 'Tour', es: 'Excursión / Tour' },
    },
    mnemonic: {
      en: 'Two vertical top dots + long stroke sweeping DOWN from top-right (think "two" drops falling: tsu!).',
      es: 'Dos rayitas arriba lado a lado y un trazo que baja desde arriba (como gotas cayendo: "tsu").',
    },
  },
  {
    id: 'k-te',
    system: 'katakana',
    group: 'basic',
    row: 'ta',
    col: 3,
    char: 'テ',
    romaji: 'te',
    example: {
      jp: { ruby: 'テーブル', kana: 'テーブル', romaji: 'teeburu' },
      meaning: { en: 'Table', es: 'Mesa' },
    },
    mnemonic: {
      en: 'A telephone pole with two crossbars on top—looks like a fancy capital "T"!',
      es: 'Un poste de teléfono con dos travesaños arriba, como una "T" doble: "te".',
    },
  },
  {
    id: 'k-to',
    system: 'katakana',
    group: 'basic',
    row: 'ta',
    col: 4,
    char: 'ト',
    romaji: 'to',
    example: {
      jp: { ruby: 'トイレ', kana: 'トイレ', romaji: 'toire' },
      meaning: { en: 'Restroom / Toilet', es: 'Baño' },
    },
    mnemonic: {
      en: 'A tall totem pole with a single short branch sticking out to the right: "to".',
      es: 'Un tótem vertical con un bracito corto saliendo hacia la derecha: "to".',
    },
  },

  // --- na row ---
  {
    id: 'k-na',
    system: 'katakana',
    group: 'basic',
    row: 'na',
    col: 0,
    char: 'ナ',
    romaji: 'na',
    example: {
      jp: { ruby: 'ナイフ', kana: 'ナイフ', romaji: 'naifu' },
      meaning: { en: 'Knife', es: 'Cuchillo' },
    },
    mnemonic: {
      en: 'A curved knife crossing a cutting board—just two crisp strokes: "na".',
      es: 'Un cuchillo curvo cruzando una línea horizontal en dos trazos simples: "na".',
    },
  },
  {
    id: 'k-ni',
    system: 'katakana',
    group: 'basic',
    row: 'na',
    col: 1,
    char: 'ニ',
    romaji: 'ni',
    example: {
      jp: { ruby: 'ニット', kana: 'ニット', romaji: 'nitto' },
      meaning: { en: 'Knitwear', es: 'Tejido de punto' },
    },
    mnemonic: {
      en: 'Two horizontal lines—literally identical to the kanji 二 ("ni" = two)!',
      es: 'Dos líneas horizontales: ¡es idéntica al kanji 二 ("ni" = dos)!',
    },
  },
  {
    id: 'k-nu',
    system: 'katakana',
    group: 'basic',
    row: 'na',
    col: 2,
    char: 'ヌ',
    romaji: 'nu',
    example: {
      jp: { ruby: 'ヌードル', kana: 'ヌードル', romaji: 'nuudoru' },
      meaning: { en: 'Noodles', es: 'Fideos' },
    },
    mnemonic: {
      en: 'A pair of chopsticks crossing over a curly noodle: "nu".',
      es: 'Un palito cruzando una curva como un fideo en el plato: "nu".',
    },
  },
  {
    id: 'k-ne',
    system: 'katakana',
    group: 'basic',
    row: 'na',
    col: 3,
    char: 'ネ',
    romaji: 'ne',
    example: {
      jp: { ruby: 'ネクタイ', kana: 'ネクタイ', romaji: 'nekutai' },
      meaning: { en: 'Necktie', es: 'Corbata' },
    },
    mnemonic: {
      en: 'A bird nest perched high in the branches of a little tree: "ne".',
      es: 'Un nido apoyado sobre un arbolito con ramas abiertas: "ne".',
    },
  },
  {
    id: 'k-no',
    system: 'katakana',
    group: 'basic',
    row: 'na',
    col: 4,
    char: 'ノ',
    romaji: 'no',
    example: {
      jp: { ruby: 'ノート', kana: 'ノート', romaji: 'nooto' },
      meaning: { en: 'Notebook', es: 'Cuaderno' },
    },
    mnemonic: {
      en: 'Just the single diagonal slash from a "NO" sign—clean and unmistakable!',
      es: 'Solo la barra diagonal de una señal de "NO": un trazo curvo hacia abajo.',
    },
  },

  // --- ha row ---
  {
    id: 'k-ha',
    system: 'katakana',
    group: 'basic',
    row: 'ha',
    col: 0,
    char: 'ハ',
    romaji: 'ha',
    example: {
      jp: { ruby: 'ハンバーガー', kana: 'ハンバーガー', romaji: 'hanbaagaa' },
      meaning: { en: 'Hamburger', es: 'Hamburguesa' },
    },
    mnemonic: {
      en: 'Two strokes sloping outward like the kanji 八 (hachi = 8) or a peaked hat: "ha".',
      es: 'Dos trazos abiertos como el kanji 八 (hachi = 8) o un techo de carpa: "ha".',
    },
  },
  {
    id: 'k-hi',
    system: 'katakana',
    group: 'basic',
    row: 'ha',
    col: 1,
    char: 'ヒ',
    romaji: 'hi',
    example: {
      jp: { ruby: 'ヒーター', kana: 'ヒーター', romaji: 'hiitaa' },
      meaning: { en: 'Heater', es: 'Estufa / Calefactor' },
    },
    mnemonic: {
      en: 'Looks like a boot heel kicking out to the right: "hi!"',
      es: 'Parece el taco de una bota o un asiento visto de costado: "hi".',
    },
  },
  {
    id: 'k-fu',
    system: 'katakana',
    group: 'basic',
    row: 'ha',
    col: 2,
    char: 'フ',
    romaji: 'fu',
    acceptedRomaji: ['hu'],
    example: {
      jp: { ruby: 'フライト', kana: 'フライト', romaji: 'furaito' },
      meaning: { en: 'Flight', es: 'Vuelo' },
    },
    mnemonic: {
      en: 'One sweeping curve like the silhouette of Mount Fuji slope: "fu".',
      es: 'Una sola curva limpia como la ladera del monte Fuji: "fu".',
    },
  },
  {
    id: 'k-he',
    system: 'katakana',
    group: 'basic',
    row: 'ha',
    col: 3,
    char: 'ヘ',
    romaji: 'he',
    example: {
      jp: { ruby: 'ヘルメット', kana: 'ヘルメット', romaji: 'herumetto' },
      meaning: { en: 'Helmet', es: 'Casco' },
    },
    mnemonic: {
      en: 'Practically identical to Hiragana へ—a simple mountain peak!',
      es: 'Prácticamente idéntica a へ de hiragana: un pico simple de montaña.',
    },
  },
  {
    id: 'k-ho',
    system: 'katakana',
    group: 'basic',
    row: 'ha',
    col: 4,
    char: 'ホ',
    romaji: 'ho',
    example: {
      jp: { ruby: 'ホテル', kana: 'ホテル', romaji: 'hoteru' },
      meaning: { en: 'Hotel', es: 'Hotel' },
    },
    mnemonic: {
      en: 'A holly tree / wooden cross with two ornaments dangling at the sides: "ho" for hotel!',
      es: 'Una cruz con dos puntitos colgando a los costados, como un cartel de hotel: "ho".',
    },
  },

  // --- ma row ---
  {
    id: 'k-ma',
    system: 'katakana',
    group: 'basic',
    row: 'ma',
    col: 0,
    char: 'マ',
    romaji: 'ma',
    example: {
      jp: { ruby: 'マップ', kana: 'マップ', romaji: 'mappu' },
      meaning: { en: 'Map', es: 'Mapa' },
    },
    mnemonic: {
      en: 'A folded corner of a paper map pointing down-right: "ma".',
      es: 'La esquina doblada de un mapa apuntando hacia abajo: "ma".',
    },
  },
  {
    id: 'k-mi',
    system: 'katakana',
    group: 'basic',
    row: 'ma',
    col: 1,
    char: 'ミ',
    romaji: 'mi',
    example: {
      jp: { ruby: 'ミルク', kana: 'ミルク', romaji: 'miruku' },
      meaning: { en: 'Milk', es: 'Leche' },
    },
    mnemonic: {
      en: 'Three slanted missiles flying in formation—think of the kanji 三 (three = mitsu: "mi")!',
      es: 'Tres rayitas paralelas inclinadas (en japonés, tres también se dice "mitsu": "mi").',
    },
  },
  {
    id: 'k-mu',
    system: 'katakana',
    group: 'basic',
    row: 'ma',
    col: 2,
    char: 'ム',
    romaji: 'mu',
    example: {
      jp: { ruby: 'ムース', kana: 'ムース', romaji: 'muusu' },
      meaning: { en: 'Mousse', es: 'Mousse' },
    },
    mnemonic: {
      en: 'A triangular cow nose ready to say "muuu!"',
      es: 'Un triángulo abierto como el hocico de una vaca diciendo "¡muuu!".',
    },
  },
  {
    id: 'k-me',
    system: 'katakana',
    group: 'basic',
    row: 'ma',
    col: 3,
    char: 'メ',
    romaji: 'me',
    example: {
      jp: { ruby: 'メール', kana: 'メール', romaji: 'meeru' },
      meaning: { en: 'Email / Text message', es: 'Correo electrónico / Mensaje' },
    },
    mnemonic: {
      en: 'An X-shaped scar across a pirate eye ("me" means eye in Japanese!).',
      es: 'Una equis fina como un corte sobre el ojo ("me" significa ojo en japonés).',
    },
  },
  {
    id: 'k-mo',
    system: 'katakana',
    group: 'basic',
    row: 'ma',
    col: 4,
    char: 'モ',
    romaji: 'mo',
    example: {
      jp: { ruby: 'モーニング', kana: 'モーニング', romaji: 'mooningu' },
      meaning: { en: 'Breakfast set (cafe)', es: 'Desayuno de cafetería' },
    },
    mnemonic: {
      en: 'The angular twin of Hiragana も (mo)—two crossbars with a square bend.',
      es: 'La versión angular de も (mo), con dos barras horizontales bien rectas.',
    },
  },

  // --- ya row ---
  {
    id: 'k-ya',
    system: 'katakana',
    group: 'basic',
    row: 'ya',
    col: 0,
    char: 'ヤ',
    romaji: 'ya',
    example: {
      jp: { ruby: 'ヤクルト', kana: 'ヤクルト', romaji: 'Yakuruto' },
      meaning: { en: 'Yakult (probiotic drink)', es: 'Yakult (bebida láctea)' },
    },
    mnemonic: {
      en: 'The sharp, simplified version of Hiragana や (ya) without the extra dash.',
      es: 'La versión simplificada y angular de や (ya), en solo dos trazos.',
    },
  },
  {
    id: 'k-yu',
    system: 'katakana',
    group: 'basic',
    row: 'ya',
    col: 2,
    char: 'ユ',
    romaji: 'yu',
    example: {
      jp: { ruby: 'ユーロ', kana: 'ユーロ', romaji: 'yuuro' },
      meaning: { en: 'Euro', es: 'Euro' },
    },
    mnemonic: {
      en: 'Like コ (ko) with a longer bottom shelf sticking out past the right—a U-boat periscope: "yu"!',
      es: 'Como コ pero la base sobresale hacia la derecha, como un periscopio sobre el agua: "yu".',
    },
  },
  {
    id: 'k-yo',
    system: 'katakana',
    group: 'basic',
    row: 'ya',
    col: 4,
    char: 'ヨ',
    romaji: 'yo',
    example: {
      jp: { ruby: 'ヨーグルト', kana: 'ヨーグルト', romaji: 'yooguruto' },
      meaning: { en: 'Yogurt', es: 'Yogur' },
    },
    mnemonic: {
      en: 'Looks like a backward capital "E" with three even shelves: "yo!"',
      es: 'Una letra "E" mayúscula mirando hacia la izquierda: "yo" de yogur.',
    },
  },

  // --- ra row ---
  {
    id: 'k-ra',
    system: 'katakana',
    group: 'basic',
    row: 'ra',
    col: 0,
    char: 'ラ',
    romaji: 'ra',
    example: {
      jp: { ruby: 'ラーメン', kana: 'ラーメン', romaji: 'raamen' },
      meaning: { en: 'Ramen', es: 'Ramen' },
    },
    mnemonic: {
      en: 'A steaming ramen bowl with a lid hovering above it: "ra" for ramen!',
      es: 'Un tazón de ramen con la tapita flotando arriba: ¡"ra" de ramen!',
    },
  },
  {
    id: 'k-ri',
    system: 'katakana',
    group: 'basic',
    row: 'ra',
    col: 1,
    char: 'リ',
    romaji: 'ri',
    example: {
      jp: { ruby: 'リスト', kana: 'リスト', romaji: 'risuto' },
      meaning: { en: 'List', es: 'Lista' },
    },
    mnemonic: {
      en: 'Nearly identical to Hiragana り—two crisp vertical reeds.',
      es: 'Casi idéntica a り de hiragana: dos trazos verticales paralelos.',
    },
  },
  {
    id: 'k-ru',
    system: 'katakana',
    group: 'basic',
    row: 'ra',
    col: 2,
    char: 'ル',
    romaji: 'ru',
    example: {
      jp: { ruby: 'ルーム', kana: 'ルーム', romaji: 'ruumu' },
      meaning: { en: 'Room', es: 'Habitación / Sala' },
    },
    mnemonic: {
      en: 'Two tree roots spreading out in opposite directions: "ru" for roots!',
      es: 'Dos raíces abriéndose en direcciones opuestas (una curva y una en ángulo): "ru".',
    },
  },
  {
    id: 'k-re',
    system: 'katakana',
    group: 'basic',
    row: 'ra',
    col: 3,
    char: 'レ',
    romaji: 're',
    example: {
      jp: { ruby: 'レストラン', kana: 'レストラン', romaji: 'resutoran' },
      meaning: { en: 'Restaurant', es: 'Restaurante' },
    },
    mnemonic: {
      en: 'Just the right half of ル—a sharp checkmark ready for a restaurant review: "re"!',
      es: 'Solo la mitad derecha de ル: un tilde afilado hacia arriba, "re" de restaurante.',
    },
  },
  {
    id: 'k-ro',
    system: 'katakana',
    group: 'basic',
    row: 'ra',
    col: 4,
    char: 'ロ',
    romaji: 'ro',
    example: {
      jp: { ruby: 'ロビー', kana: 'ロビー', romaji: 'robii' },
      meaning: { en: 'Hotel lobby', es: 'Lobby / Recepción' },
    },
    mnemonic: {
      en: 'A neat square room / robot head—looks just like the kanji 口 (mouth)!',
      es: 'Un cuadrado perfecto como la cabeza de un robot o una sala: "ro".',
    },
  },

  // --- wa row (wa, wo, n) ---
  {
    id: 'k-wa',
    system: 'katakana',
    group: 'basic',
    row: 'wa',
    col: 0,
    char: 'ワ',
    romaji: 'wa',
    example: {
      jp: { ruby: 'ワイン', kana: 'ワイン', romaji: 'wain' },
      meaning: { en: 'Wine', es: 'Vino' },
    },
    mnemonic: {
      en: 'Like ウ (u) without the top spike—an open wine glass rim: "wa"!',
      es: 'Como ウ pero sin el palito de arriba: parece el borde de una copa de vino.',
    },
  },
  {
    id: 'k-wo',
    system: 'katakana',
    group: 'basic',
    row: 'wa',
    col: 2,
    char: 'ヲ',
    romaji: 'wo',
    acceptedRomaji: ['wo', 'o'],
    example: {
      jp: { ruby: 'ヲタク', kana: 'ヲタク', romaji: 'otaku' },
      meaning: { en: 'Otaku / Superfan', es: 'Otaku / Fanático' },
    },
    mnemonic: {
      en: 'Like フ (fu) with an extra horizontal bar across its middle—rarely used except for stylistic "o".',
      es: 'Como フ con una rayita horizontal al medio; se usa rara vez para dar énfasis estilístico al sonido "o".',
    },
  },
  {
    id: 'k-n',
    system: 'katakana',
    group: 'basic',
    row: 'wa',
    col: 4,
    char: 'ン',
    romaji: 'n',
    acceptedRomaji: ['nn'],
    example: {
      jp: { ruby: 'コンビニ', kana: 'コンビニ', romaji: 'konbini' },
      meaning: { en: 'Convenience store', es: 'Tienda de conveniencia (konbini)' },
    },
    mnemonic: {
      en: 'One flat left dot + long stroke sweeping UP from bottom-left (compare ソ so, which sweeps down!).',
      es: 'Una rayita horizontal a la izquierda y un trazo largo que SUBE desde abajo (a diferencia de ソ).',
    },
  },

  // ===================== DAKUTEN & HANDAKUTEN (25) =====================
  // --- ga row ---
  {
    id: 'k-ga',
    system: 'katakana',
    group: 'dakuten',
    row: 'ga',
    col: 0,
    char: 'ガ',
    romaji: 'ga',
    example: {
      jp: { ruby: 'ガイド', kana: 'ガイド', romaji: 'gaido' },
      meaning: { en: 'Tour guide', es: 'Guía turístico' },
    },
    mnemonic: {
      en: 'カ (ka) + dakuten (゛) → ga (as in gaido = guide).',
      es: 'カ (ka) con dakuten (゛) → ga (como en gaido = guía).',
    },
  },
  {
    id: 'k-gi',
    system: 'katakana',
    group: 'dakuten',
    row: 'ga',
    col: 1,
    char: 'ギ',
    romaji: 'gi',
    example: {
      jp: { ruby: 'ギフト', kana: 'ギフト', romaji: 'gifuto' },
      meaning: { en: 'Gift', es: 'Regalo' },
    },
    mnemonic: {
      en: 'キ (ki) + dakuten (゛) → gi.',
      es: 'キ (ki) con dakuten (゛) → suena "gui".',
    },
  },
  {
    id: 'k-gu',
    system: 'katakana',
    group: 'dakuten',
    row: 'ga',
    col: 2,
    char: 'グ',
    romaji: 'gu',
    example: {
      jp: { ruby: 'グルメ', kana: 'グルメ', romaji: 'gurume' },
      meaning: { en: 'Gourmet food', es: 'Gastronomía gourmet' },
    },
    mnemonic: {
      en: 'ク (ku) + dakuten (゛) → gu.',
      es: 'ク (ku) con dakuten (゛) → gu.',
    },
  },
  {
    id: 'k-ge',
    system: 'katakana',
    group: 'dakuten',
    row: 'ga',
    col: 3,
    char: 'ゲ',
    romaji: 'ge',
    example: {
      jp: { ruby: 'ゲート', kana: 'ゲート', romaji: 'geeto' },
      meaning: { en: 'Airport gate', es: 'Puerta de embarque' },
    },
    mnemonic: {
      en: 'ケ (ke) + dakuten (゛) → ge (as in geeto = boarding gate).',
      es: 'ケ (ke) con dakuten (゛) → suena "gue" (como en geeto = puerta de embarque).',
    },
  },
  {
    id: 'k-go',
    system: 'katakana',
    group: 'dakuten',
    row: 'ga',
    col: 4,
    char: 'ゴ',
    romaji: 'go',
    example: {
      jp: { ruby: 'ゴミ', kana: 'ゴミ', romaji: 'gomi' },
      meaning: { en: 'Trash / Rubbish', es: 'Basura' },
    },
    mnemonic: {
      en: 'コ (ko) + dakuten (゛) → go.',
      es: 'コ (ko) con dakuten (゛) → go.',
    },
  },

  // --- za row ---
  {
    id: 'k-za',
    system: 'katakana',
    group: 'dakuten',
    row: 'za',
    col: 0,
    char: 'ザ',
    romaji: 'za',
    example: {
      jp: { ruby: 'ピザ', kana: 'ピザ', romaji: 'piza' },
      meaning: { en: 'Pizza', es: 'Pizza' },
    },
    mnemonic: {
      en: 'サ (sa) + dakuten (゛) → za (as in piza!).',
      es: 'サ (sa) con dakuten (゛) → za (como en piza).',
    },
  },
  {
    id: 'k-ji',
    system: 'katakana',
    group: 'dakuten',
    row: 'za',
    col: 1,
    char: 'ジ',
    romaji: 'ji',
    acceptedRomaji: ['ji', 'zi'],
    example: {
      jp: { ruby: 'ジーンズ', kana: 'ジーンズ', romaji: 'jiinzu' },
      meaning: { en: 'Jeans', es: 'Jeans' },
    },
    mnemonic: {
      en: 'シ (shi) + dakuten (゛) → ji.',
      es: 'シ (shi) con dakuten (゛) → ji.',
    },
  },
  {
    id: 'k-zu',
    system: 'katakana',
    group: 'dakuten',
    row: 'za',
    col: 2,
    char: 'ズ',
    romaji: 'zu',
    example: {
      jp: { ruby: 'サイズ', kana: 'サイズ', romaji: 'saizu' },
      meaning: { en: 'Size', es: 'Talle / Tamaño' },
    },
    mnemonic: {
      en: 'ス (su) + dakuten (゛) → zu (as in saizu = clothing size).',
      es: 'ス (su) con dakuten (゛) → zu (como en saizu = talle).',
    },
  },
  {
    id: 'k-ze',
    system: 'katakana',
    group: 'dakuten',
    row: 'za',
    col: 3,
    char: 'ゼ',
    romaji: 'ze',
    example: {
      jp: { ruby: 'ゼロ', kana: 'ゼロ', romaji: 'zero' },
      meaning: { en: 'Zero', es: 'Cero' },
    },
    mnemonic: {
      en: 'セ (se) + dakuten (゛) → ze.',
      es: 'セ (se) con dakuten (゛) → ze.',
    },
  },
  {
    id: 'k-zo',
    system: 'katakana',
    group: 'dakuten',
    row: 'za',
    col: 4,
    char: 'ゾ',
    romaji: 'zo',
    example: {
      jp: { ruby: 'ゾーン', kana: 'ゾーン', romaji: 'zoon' },
      meaning: { en: 'Zone / Area', es: 'Zona / Sector' },
    },
    mnemonic: {
      en: 'ソ (so) + dakuten (゛) → zo.',
      es: 'ソ (so) con dakuten (゛) → zo.',
    },
  },

  // --- da row ---
  {
    id: 'k-da',
    system: 'katakana',
    group: 'dakuten',
    row: 'da',
    col: 0,
    char: 'ダ',
    romaji: 'da',
    example: {
      jp: { ruby: 'ダンス', kana: 'ダンス', romaji: 'dansu' },
      meaning: { en: 'Dance', es: 'Baile' },
    },
    mnemonic: {
      en: 'タ (ta) + dakuten (゛) → da.',
      es: 'タ (ta) con dakuten (゛) → da.',
    },
  },
  {
    id: 'k-di',
    system: 'katakana',
    group: 'dakuten',
    row: 'da',
    col: 1,
    char: 'ヂ',
    romaji: 'ji',
    acceptedRomaji: ['di', 'zi'],
    example: {
      jp: { ruby: 'チヂミ', kana: 'チヂミ', romaji: 'chijimi' },
      meaning: { en: 'Savory Korean pancake', es: 'Panqueque salado coreano (chijimi)' },
    },
    mnemonic: {
      en: 'チ (chi) + dakuten (゛) → pronounced "ji" (type "di"; very rare in katakana).',
      es: 'チ (chi) con dakuten (゛) → suena igual que ジ (se tipea "di"; muy poco frecuente).',
    },
  },
  {
    id: 'k-du',
    system: 'katakana',
    group: 'dakuten',
    row: 'da',
    col: 2,
    char: 'ヅ',
    romaji: 'zu',
    acceptedRomaji: ['du', 'dzu'],
    example: {
      jp: { ruby: 'タカラヅカ', kana: 'タカラヅカ', romaji: 'Takarazuka' },
      meaning: { en: 'Takarazuka (famous Japanese theater)', es: 'Takarazuka (famoso teatro japonés)' },
    },
    mnemonic: {
      en: 'ツ (tsu) + dakuten (゛) → pronounced "zu" (type "du"; appears in names & sushi terms like ヅケ).',
      es: 'ツ (tsu) con dakuten (゛) → suena igual que ズ (se tipea "du"; aparece en nombres propios).',
    },
  },
  {
    id: 'k-de',
    system: 'katakana',
    group: 'dakuten',
    row: 'da',
    col: 3,
    char: 'デ',
    romaji: 'de',
    example: {
      jp: { ruby: 'デパート', kana: 'デパート', romaji: 'depaato' },
      meaning: { en: 'Department store', es: 'Tienda departamental' },
    },
    mnemonic: {
      en: 'テ (te) + dakuten (゛) → de (as in depaato!).',
      es: 'テ (te) con dakuten (゛) → de (como en depaato).',
    },
  },
  {
    id: 'k-do',
    system: 'katakana',
    group: 'dakuten',
    row: 'da',
    col: 4,
    char: 'ド',
    romaji: 'do',
    example: {
      jp: { ruby: 'ドア', kana: 'ドア', romaji: 'doa' },
      meaning: { en: 'Door', es: 'Puerta' },
    },
    mnemonic: {
      en: 'ト (to) + dakuten (゛) → do (as in doa = door).',
      es: 'ト (to) con dakuten (゛) → do (como en doa = puerta).',
    },
  },

  // --- ba row ---
  {
    id: 'k-ba',
    system: 'katakana',
    group: 'dakuten',
    row: 'ba',
    col: 0,
    char: 'バ',
    romaji: 'ba',
    example: {
      jp: { ruby: 'バス', kana: 'バス', romaji: 'basu' },
      meaning: { en: 'Bus', es: 'Colectivo / Ómnibus' },
    },
    mnemonic: {
      en: 'ハ (ha) + dakuten (゛) → ba (as in basu = bus).',
      es: 'ハ (ha) con dakuten (゛) → ba (como en basu = colectivo).',
    },
  },
  {
    id: 'k-bi',
    system: 'katakana',
    group: 'dakuten',
    row: 'ba',
    col: 1,
    char: 'ビ',
    romaji: 'bi',
    example: {
      jp: { ruby: 'ビール', kana: 'ビール', romaji: 'biiru' },
      meaning: { en: 'Beer', es: 'Cerveza' },
    },
    mnemonic: {
      en: 'ヒ (hi) + dakuten (゛) → bi (as in biiru = beer!).',
      es: 'ヒ (hi) con dakuten (゛) → bi (¡como en biiru = cerveza!).',
    },
  },
  {
    id: 'k-bu',
    system: 'katakana',
    group: 'dakuten',
    row: 'ba',
    col: 2,
    char: 'ブ',
    romaji: 'bu',
    example: {
      jp: { ruby: 'ブーツ', kana: 'ブーツ', romaji: 'buutsu' },
      meaning: { en: 'Boots', es: 'Botas' },
    },
    mnemonic: {
      en: 'フ (fu) + dakuten (゛) → bu.',
      es: 'フ (fu) con dakuten (゛) → bu.',
    },
  },
  {
    id: 'k-be',
    system: 'katakana',
    group: 'dakuten',
    row: 'ba',
    col: 3,
    char: 'ベ',
    romaji: 'be',
    example: {
      jp: { ruby: 'ベッド', kana: 'ベッド', romaji: 'beddo' },
      meaning: { en: 'Bed', es: 'Cama' },
    },
    mnemonic: {
      en: 'ヘ (he) + dakuten (゛) → be (as in beddo = bed).',
      es: 'ヘ (he) con dakuten (゛) → be (como en beddo = cama).',
    },
  },
  {
    id: 'k-bo',
    system: 'katakana',
    group: 'dakuten',
    row: 'ba',
    col: 4,
    char: 'ボ',
    romaji: 'bo',
    example: {
      jp: { ruby: 'ボトル', kana: 'ボトル', romaji: 'botoru' },
      meaning: { en: 'Bottle', es: 'Botella' },
    },
    mnemonic: {
      en: 'ホ (ho) + dakuten (゛) → bo.',
      es: 'ホ (ho) con dakuten (゛) → bo.',
    },
  },

  // --- pa row ---
  {
    id: 'k-pa',
    system: 'katakana',
    group: 'dakuten',
    row: 'pa',
    col: 0,
    char: 'パ',
    romaji: 'pa',
    example: {
      jp: { ruby: 'パスポート', kana: 'パスポート', romaji: 'pasupooto' },
      meaning: { en: 'Passport', es: 'Pasaporte' },
    },
    mnemonic: {
      en: 'ハ (ha) + handakuten circle (゜) → pa (as in pasupooto!).',
      es: 'ハ (ha) con circulito handakuten (゜) → pa (¡como en pasupooto!).',
    },
  },
  {
    id: 'k-pi',
    system: 'katakana',
    group: 'dakuten',
    row: 'pa',
    col: 1,
    char: 'ピ',
    romaji: 'pi',
    example: {
      jp: { ruby: 'ピアノ', kana: 'ピアノ', romaji: 'piano' },
      meaning: { en: 'Piano', es: 'Piano' },
    },
    mnemonic: {
      en: 'ヒ (hi) + handakuten circle (゜) → pi.',
      es: 'ヒ (hi) con circulito handakuten (゜) → pi.',
    },
  },
  {
    id: 'k-pu',
    system: 'katakana',
    group: 'dakuten',
    row: 'pa',
    col: 2,
    char: 'プ',
    romaji: 'pu',
    example: {
      jp: { ruby: 'プール', kana: 'プール', romaji: 'puuru' },
      meaning: { en: 'Swimming pool', es: 'Pileta / Piscina' },
    },
    mnemonic: {
      en: 'フ (fu) + handakuten circle (゜) → pu.',
      es: 'フ (fu) con circulito handakuten (゜) → pu.',
    },
  },
  {
    id: 'k-pe',
    system: 'katakana',
    group: 'dakuten',
    row: 'pa',
    col: 3,
    char: 'ペ',
    romaji: 'pe',
    example: {
      jp: { ruby: 'ペン', kana: 'ペン', romaji: 'pen' },
      meaning: { en: 'Pen', es: 'Lapicera' },
    },
    mnemonic: {
      en: 'ヘ (he) + handakuten circle (゜) → pe.',
      es: 'ヘ (he) con circulito handakuten (゜) → pe.',
    },
  },
  {
    id: 'k-po',
    system: 'katakana',
    group: 'dakuten',
    row: 'pa',
    col: 4,
    char: 'ポ',
    romaji: 'po',
    example: {
      jp: { ruby: 'ポスト', kana: 'ポスト', romaji: 'posuto' },
      meaning: { en: 'Mailbox', es: 'Buzón de correo' },
    },
    mnemonic: {
      en: 'ホ (ho) + handakuten circle (゜) → po.',
      es: 'ホ (ho) con circulito handakuten (゜) → po.',
    },
  },

  // ===================== YŌON (33) =====================
  // --- kya row ---
  {
    id: 'k-kya',
    system: 'katakana',
    group: 'yoon',
    row: 'kya',
    col: 0,
    char: 'キャ',
    romaji: 'kya',
    example: {
      jp: { ruby: 'キャッシュ', kana: 'キャッシュ', romaji: 'kyasshu' },
      meaning: { en: 'Cash', es: 'Efectivo' },
    },
    mnemonic: {
      en: 'キ + small ャ blend into "kya" (as in kyasshu = cash).',
      es: 'キ + ャ chiquita se funden en "kya" (como en kyasshu = efectivo).',
    },
  },
  {
    id: 'k-kyu',
    system: 'katakana',
    group: 'yoon',
    row: 'kya',
    col: 2,
    char: 'キュ',
    romaji: 'kyu',
    example: {
      jp: { ruby: 'バーベキュー', kana: 'バーベキュー', romaji: 'baabekyuu' },
      meaning: { en: 'Barbecue', es: 'Asado / Parrillada' },
    },
    mnemonic: {
      en: 'キ + small ュ glide into "kyu".',
      es: 'キ + ュ chiquita forman "kyu".',
    },
  },
  {
    id: 'k-kyo',
    system: 'katakana',
    group: 'yoon',
    row: 'kya',
    col: 4,
    char: 'キョ',
    romaji: 'kyo',
    example: {
      jp: { ruby: 'トーキョー', kana: 'トーキョー', romaji: 'Tookyoo' },
      meaning: { en: 'Tokyo', es: 'Tokio' },
    },
    mnemonic: {
      en: 'キ + small ョ blend into "kyo" (as on Tokyo transit signs!).',
      es: 'キ + ョ chiquita forman "kyo" (¡como en los carteles de Tokio!).',
    },
  },

  // --- sha row ---
  {
    id: 'k-sha',
    system: 'katakana',
    group: 'yoon',
    row: 'sha',
    col: 0,
    char: 'シャ',
    romaji: 'sha',
    acceptedRomaji: ['sya'],
    example: {
      jp: { ruby: 'シャツ', kana: 'シャツ', romaji: 'shatsu' },
      meaning: { en: 'Shirt', es: 'Camisa' },
    },
    mnemonic: {
      en: 'シ + small ャ blend into "sha" (as in shatsu = shirt).',
      es: 'シ + ャ chiquita forman "sha" (como en shatsu = camisa).',
    },
  },
  {
    id: 'k-shu',
    system: 'katakana',
    group: 'yoon',
    row: 'sha',
    col: 2,
    char: 'シュ',
    romaji: 'shu',
    acceptedRomaji: ['syu'],
    example: {
      jp: { ruby: 'シュークリーム', kana: 'シュークリーム', romaji: 'shuukuriimu' },
      meaning: { en: 'Cream puff', es: 'Bomba de crema' },
    },
    mnemonic: {
      en: 'シ + small ュ blend into "shu" (konbini favorite shuukuriimu!).',
      es: 'シ + ュ chiquita forman "shu" (como el clásico de konbini shuukuriimu).',
    },
  },
  {
    id: 'k-sho',
    system: 'katakana',
    group: 'yoon',
    row: 'sha',
    col: 4,
    char: 'ショ',
    romaji: 'sho',
    acceptedRomaji: ['syo'],
    example: {
      jp: { ruby: 'ショッピング', kana: 'ショッピング', romaji: 'shoppingu' },
      meaning: { en: 'Shopping', es: 'Ir de compras' },
    },
    mnemonic: {
      en: 'シ + small ョ blend into "sho" (as in shoppingu!).',
      es: 'シ + ョ chiquita forman "sho" (como en shoppingu).',
    },
  },

  // --- cha row ---
  {
    id: 'k-cha',
    system: 'katakana',
    group: 'yoon',
    row: 'cha',
    col: 0,
    char: 'チャ',
    romaji: 'cha',
    acceptedRomaji: ['tya', 'cya'],
    example: {
      jp: { ruby: 'チャージ', kana: 'チャージ', romaji: 'chaaji' },
      meaning: { en: 'Top up / Recharge (IC card)', es: 'Cargar saldo (tarjeta de tren)' },
    },
    mnemonic: {
      en: 'チ + small ャ blend into "cha" (essential at Japanese ticket machines: chaaji!).',
      es: 'チ + ャ chiquita forman "cha" (clave en las máquinas de boletos: ¡chaaji para cargar saldo!).',
    },
  },
  {
    id: 'k-chu',
    system: 'katakana',
    group: 'yoon',
    row: 'cha',
    col: 2,
    char: 'チュ',
    romaji: 'chu',
    acceptedRomaji: ['tyu', 'cyu'],
    example: {
      jp: { ruby: 'シチュー', kana: 'シチュー', romaji: 'shichuu' },
      meaning: { en: 'Stew', es: 'Guiso / Estofado' },
    },
    mnemonic: {
      en: 'チ + small ュ blend into "chu".',
      es: 'チ + ュ chiquita forman "chu".',
    },
  },
  {
    id: 'k-cho',
    system: 'katakana',
    group: 'yoon',
    row: 'cha',
    col: 4,
    char: 'チョ',
    romaji: 'cho',
    acceptedRomaji: ['tyo', 'cyo'],
    example: {
      jp: { ruby: 'チョコレート', kana: 'チョコレート', romaji: 'chokoreeto' },
      meaning: { en: 'Chocolate', es: 'Chocolate' },
    },
    mnemonic: {
      en: 'チ + small ョ blend into "cho" (as in chokoreeto!).',
      es: 'チ + ョ chiquita forman "cho" (¡como en chokoreeto!).',
    },
  },

  // --- nya row ---
  {
    id: 'k-nya',
    system: 'katakana',
    group: 'yoon',
    row: 'nya',
    col: 0,
    char: 'ニャ',
    romaji: 'nya',
    example: {
      jp: { ruby: 'ニャンコ', kana: 'ニャンコ', romaji: 'nyanko' },
      meaning: { en: 'Kitty cat', es: 'Gatito' },
    },
    mnemonic: {
      en: 'ニ + small ャ combine into "nya".',
      es: 'ニ + ャ chiquita se unen en "nya".',
    },
  },
  {
    id: 'k-nyu',
    system: 'katakana',
    group: 'yoon',
    row: 'nya',
    col: 2,
    char: 'ニュ',
    romaji: 'nyu',
    example: {
      jp: { ruby: 'メニュー', kana: 'メニュー', romaji: 'menyuu' },
      meaning: { en: 'Menu', es: 'Menú / Carta' },
    },
    mnemonic: {
      en: 'ニ + small ュ combine into "nyu" (spot it on every restaurant menyuu!).',
      es: 'ニ + ュ chiquita forman "nyu" (¡la ves en todos los menús de restaurantes!).',
    },
  },
  {
    id: 'k-nyo',
    system: 'katakana',
    group: 'yoon',
    row: 'nya',
    col: 4,
    char: 'ニョ',
    romaji: 'nyo',
    example: {
      jp: { ruby: 'ニョッキ', kana: 'ニョッキ', romaji: 'nyokki' },
      meaning: { en: 'Gnocchi', es: 'Ñoquis' },
    },
    mnemonic: {
      en: 'ニ + small ョ combine into "nyo" (as in nyokki = gnocchi!).',
      es: 'ニ + ョ chiquita forman "nyo" (¡como en nyokki = ñoquis!).',
    },
  },

  // --- hya row ---
  {
    id: 'k-hya',
    system: 'katakana',
    group: 'yoon',
    row: 'hya',
    col: 0,
    char: 'ヒャ',
    romaji: 'hya',
    example: {
      jp: { ruby: 'ヒャクパーセント', kana: 'ヒャクパーセント', romaji: 'hyakupaasento' },
      meaning: { en: 'One hundred percent', es: 'Cien por ciento' },
    },
    mnemonic: {
      en: 'ヒ + small ャ glide into "hya".',
      es: 'ヒ + ャ chiquita se deslizan juntas en "hya".',
    },
  },
  {
    id: 'k-hyu',
    system: 'katakana',
    group: 'yoon',
    row: 'hya',
    col: 2,
    char: 'ヒュ',
    romaji: 'hyu',
    example: {
      jp: { ruby: 'ヒューマン', kana: 'ヒューマン', romaji: 'hyuuman' },
      meaning: { en: 'Human', es: 'Humano' },
    },
    mnemonic: {
      en: 'ヒ + small ュ blend into "hyu" (as in hyuuman = human).',
      es: 'ヒ + ュ chiquita forman "hyu".',
    },
  },
  {
    id: 'k-hyo',
    system: 'katakana',
    group: 'yoon',
    row: 'hya',
    col: 4,
    char: 'ヒョ',
    romaji: 'hyo',
    example: {
      jp: { ruby: 'ヒョウ', kana: 'ヒョウ', romaji: 'hyou' },
      meaning: { en: 'Leopard', es: 'Leopardo' },
    },
    mnemonic: {
      en: 'ヒ + small ョ blend into "hyo" (animal names like leopard use katakana!).',
      es: 'ヒ + ョ chiquita forman "hyo" (los nombres de animales suelen ir en katakana).',
    },
  },

  // --- mya row ---
  {
    id: 'k-mya',
    system: 'katakana',
    group: 'yoon',
    row: 'mya',
    col: 0,
    char: 'ミャ',
    romaji: 'mya',
    example: {
      jp: { ruby: 'ミャンマー', kana: 'ミャンマー', romaji: 'Myanmaa' },
      meaning: { en: 'Myanmar', es: 'Birmania / Myanmar' },
    },
    mnemonic: {
      en: 'ミ + small ャ combine into "mya".',
      es: 'ミ + ャ chiquita se combinan en "mya".',
    },
  },
  {
    id: 'k-myu',
    system: 'katakana',
    group: 'yoon',
    row: 'mya',
    col: 2,
    char: 'ミュ',
    romaji: 'myu',
    example: {
      jp: { ruby: 'ミュージアム', kana: 'ミュージアム', romaji: 'myuujiamu' },
      meaning: { en: 'Museum', es: 'Museo' },
    },
    mnemonic: {
      en: 'ミ + small ュ combine into "myu" (as in myuujiamu = museum!).',
      es: 'ミ + ュ chiquita forman "myu" (como en myuujiamu = museo).',
    },
  },
  {
    id: 'k-myo',
    system: 'katakana',
    group: 'yoon',
    row: 'mya',
    col: 4,
    char: 'ミョ',
    romaji: 'myo',
    example: {
      jp: { ruby: 'ミョウガ', kana: 'ミョウガ', romaji: 'myouga' },
      meaning: { en: 'Japanese ginger bud (myoga)', es: 'Brote de jengibre japonés (myoga)' },
    },
    mnemonic: {
      en: 'ミ + small ョ combine into "myo".',
      es: 'ミ + ョ chiquita forman "myo".',
    },
  },

  // --- rya row ---
  {
    id: 'k-rya',
    system: 'katakana',
    group: 'yoon',
    row: 'rya',
    col: 0,
    char: 'リャ',
    romaji: 'rya',
    example: {
      jp: { ruby: 'リャマ', kana: 'リャマ', romaji: 'ryama' },
      meaning: { en: 'Llama', es: 'Llama (animal)' },
    },
    mnemonic: {
      en: 'リ + small ャ glide into "rya" (as in ryama = llama!).',
      es: 'リ + ャ chiquita forman "rya" (¡como en ryama = llama!).',
    },
  },
  {
    id: 'k-ryu',
    system: 'katakana',
    group: 'yoon',
    row: 'rya',
    col: 2,
    char: 'リュ',
    romaji: 'ryu',
    example: {
      jp: { ruby: 'リュック', kana: 'リュック', romaji: 'ryukku' },
      meaning: { en: 'Backpack', es: 'Mochila' },
    },
    mnemonic: {
      en: 'リ + small ュ combine into "ryu" (everyday Japanese word for backpack: ryukku!).',
      es: 'リ + ュ chiquita forman "ryu" (como ryukku = mochila).',
    },
  },
  {
    id: 'k-ryo',
    system: 'katakana',
    group: 'yoon',
    row: 'rya',
    col: 4,
    char: 'リョ',
    romaji: 'ryo',
    example: {
      jp: { ruby: 'リョカン', kana: 'リョカン', romaji: 'ryokan' },
      meaning: { en: 'Traditional Japanese inn (ryokan)', es: 'Posada tradicional japonesa (ryokan)' },
    },
    mnemonic: {
      en: 'リ + small ョ blend into "ryo" (as in ryokan!).',
      es: 'リ + ョ chiquita forman "ryo" (como en ryokan).',
    },
  },

  // --- gya row ---
  {
    id: 'k-gya',
    system: 'katakana',
    group: 'yoon',
    row: 'gya',
    col: 0,
    char: 'ギャ',
    romaji: 'gya',
    example: {
      jp: { ruby: 'ギャラリー', kana: 'ギャラリー', romaji: 'gyararii' },
      meaning: { en: 'Art gallery', es: 'Galería de arte' },
    },
    mnemonic: {
      en: 'ギ + small ャ combine into "gya" (as in gyararii = gallery).',
      es: 'ギ + ャ chiquita forman "gya" (como en gyararii = galería).',
    },
  },
  {
    id: 'k-gyu',
    system: 'katakana',
    group: 'yoon',
    row: 'gya',
    col: 2,
    char: 'ギュ',
    romaji: 'gyu',
    example: {
      jp: { ruby: 'レギュラー', kana: 'レギュラー', romaji: 'regyuraa' },
      meaning: { en: 'Regular size (coffee/drink)', es: 'Tamaño regular (café/bebida)' },
    },
    mnemonic: {
      en: 'ギ + small ュ combine into "gyu" (super useful when ordering regular coffee: regyuraa!).',
      es: 'ギ + ュ chiquita forman "gyu" (muy útil al pedir un café regular: regyuraa).',
    },
  },
  {
    id: 'k-gyo',
    system: 'katakana',
    group: 'yoon',
    row: 'gya',
    col: 4,
    char: 'ギョ',
    romaji: 'gyo',
    example: {
      jp: { ruby: 'ギョーザ', kana: 'ギョーザ', romaji: 'gyooza' },
      meaning: { en: 'Gyoza dumplings', es: 'Empanaditas japonesas (gyoza)' },
    },
    mnemonic: {
      en: 'ギ + small ョ combine into "gyo" (spot it on ramen shop menus: gyooza!).',
      es: 'ギ + ョ chiquita forman "gyo" (¡como en gyooza en cualquier local de ramen!).',
    },
  },

  // --- ja row ---
  {
    id: 'k-ja',
    system: 'katakana',
    group: 'yoon',
    row: 'ja',
    col: 0,
    char: 'ジャ',
    romaji: 'ja',
    acceptedRomaji: ['jya', 'zya'],
    example: {
      jp: { ruby: 'ジャパン', kana: 'ジャパン', romaji: 'Japan' },
      meaning: { en: 'Japan', es: 'Japón' },
    },
    mnemonic: {
      en: 'ジ + small ャ become "ja" (as in Japan!).',
      es: 'ジ + ャ chiquita forman "ja" (como en Japan).',
    },
  },
  {
    id: 'k-ju',
    system: 'katakana',
    group: 'yoon',
    row: 'ja',
    col: 2,
    char: 'ジュ',
    romaji: 'ju',
    acceptedRomaji: ['jyu', 'zyu'],
    example: {
      jp: { ruby: 'ジュース', kana: 'ジュース', romaji: 'juusu' },
      meaning: { en: 'Juice', es: 'Jugo' },
    },
    mnemonic: {
      en: 'ジ + small ュ become "ju" (as in juusu = juice!).',
      es: 'ジ + ュ chiquita forman "ju" (como en juusu = jugo).',
    },
  },
  {
    id: 'k-jo',
    system: 'katakana',
    group: 'yoon',
    row: 'ja',
    col: 4,
    char: 'ジョ',
    romaji: 'jo',
    acceptedRomaji: ['jyo', 'zyo'],
    example: {
      jp: { ruby: 'ジョッキ', kana: 'ジョッキ', romaji: 'jokki' },
      meaning: { en: 'Beer mug (izakaya)', es: 'Chopp / Jarra de cerveza' },
    },
    mnemonic: {
      en: 'ジ + small ョ become "jo" (classic izakaya beer mug: jokki!).',
      es: 'ジ + ョ chiquita forman "jo" (como jokki, el chopp de cerveza en los izakaya).',
    },
  },

  // --- bya row ---
  {
    id: 'k-bya',
    system: 'katakana',
    group: 'yoon',
    row: 'bya',
    col: 0,
    char: 'ビャ',
    romaji: 'bya',
    example: {
      jp: { ruby: 'ビャクダン', kana: 'ビャクダン', romaji: 'byakudan' },
      meaning: { en: 'Sandalwood incense', es: 'Incienso de sándalo' },
    },
    mnemonic: {
      en: 'ビ + small ャ combine into "bya".',
      es: 'ビ + ャ chiquita forman "bya".',
    },
  },
  {
    id: 'k-byu',
    system: 'katakana',
    group: 'yoon',
    row: 'bya',
    col: 2,
    char: 'ビュ',
    romaji: 'byu',
    example: {
      jp: { ruby: 'ビュッフェ', kana: 'ビュッフェ', romaji: 'byuffe' },
      meaning: { en: 'Buffet', es: 'Bufet / Tenedor libre' },
    },
    mnemonic: {
      en: 'ビ + small ュ combine into "byu" (as in hotel breakfast byuffe!).',
      es: 'ビ + ュ chiquita forman "byu" (como en el desayuno bufet de hotel).',
    },
  },
  {
    id: 'k-byo',
    system: 'katakana',
    group: 'yoon',
    row: 'bya',
    col: 4,
    char: 'ビョ',
    romaji: 'byo',
    example: {
      jp: { ruby: 'ビョウ', kana: 'ビョウ', romaji: 'byou' },
      meaning: { en: 'Pushpin / Tack', es: 'Chinche / Tachuela' },
    },
    mnemonic: {
      en: 'ビ + small ョ combine into "byo".',
      es: 'ビ + ョ chiquita forman "byo".',
    },
  },

  // --- pya row ---
  {
    id: 'k-pya',
    system: 'katakana',
    group: 'yoon',
    row: 'pya',
    col: 0,
    char: 'ピャ',
    romaji: 'pya',
    example: {
      jp: { ruby: 'ロッピャク', kana: 'ロッピャク', romaji: 'roppyaku' },
      meaning: { en: 'Six hundred (reading)', es: 'Seiscientos (lectura)' },
    },
    mnemonic: {
      en: 'ピ + small ャ pop into "pya".',
      es: 'ピ + ャ chiquita forman "pya".',
    },
  },
  {
    id: 'k-pyu',
    system: 'katakana',
    group: 'yoon',
    row: 'pya',
    col: 2,
    char: 'ピュ',
    romaji: 'pyu',
    example: {
      jp: { ruby: 'コンピュータ', kana: 'コンピュータ', romaji: 'konpyuuta' },
      meaning: { en: 'Computer', es: 'Computadora' },
    },
    mnemonic: {
      en: 'ピ + small ュ pop into "pyu" (as in konpyuuta!).',
      es: 'ピ + ュ chiquita forman "pyu" (como en konpyuuta = computadora).',
    },
  },
  {
    id: 'k-pyo',
    system: 'katakana',
    group: 'yoon',
    row: 'pya',
    col: 4,
    char: 'ピョ',
    romaji: 'pyo',
    example: {
      jp: { ruby: 'ピョンピョン', kana: 'ピョンピョン', romaji: 'pyonpyon' },
      meaning: { en: 'Boing-boing / Hopping', es: 'Saltando a los brinquitos' },
    },
    mnemonic: {
      en: 'ピ + small ョ bounce into "pyo".',
      es: 'ピ + ョ chiquita rebotan en "pyo".',
    },
  },
];

/**
 * 100 essential Minna no Nihongo I (Ch. 1–25) / JLPT N5 Kanji,
 * distributed evenly across 4 chapter blocks (25 kanji per block).
 */
export const KANJI_N5_ENTRIES: KanjiEntry[] = [
  // ===================== CH. 1–5 (25) =====================
  {
    id: 'k-001-ichi',
    kanji: '一',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'One', es: 'Uno' },
    onyomi: ['イチ', 'イツ'],
    kunyomi: ['ひと.つ', 'ひと-'],
    primaryReading: 'いち / ひとつ',
    examples: [
      {
        jp: { ruby: '一人[ひとり]', kana: 'ひとり', romaji: 'hitori' },
        meaning: { en: 'One person / Alone', es: 'Una persona / Solo' },
      },
      {
        jp: { ruby: '一時[いちじ]', kana: 'いちじ', romaji: 'ichiji' },
        meaning: { en: "One o'clock", es: 'La una en punto' },
      },
    ],
    hint: {
      en: 'A single horizontal brush stroke—the simplest kanji in Japanese.',
      es: 'Un solo trazo horizontal: el kanji más simple del japonés.',
    },
    strokes: 1,
  },
  {
    id: 'k-002-ni',
    kanji: '二',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Two', es: 'Dos' },
    onyomi: ['ニ'],
    kunyomi: ['ふた.つ', 'ふた'],
    primaryReading: 'に / ふたつ',
    examples: [
      {
        jp: { ruby: '二人[ふたり]', kana: 'ふたり', romaji: 'futari' },
        meaning: { en: 'Two people', es: 'Dos personas' },
      },
      {
        jp: { ruby: '二月[にがつ]', kana: 'にがつ', romaji: 'nigatsu' },
        meaning: { en: 'February', es: 'Febrero' },
      },
    ],
    hint: {
      en: 'Two horizontal strokes stacked neatly, with the bottom one slightly longer.',
      es: 'Dos trazos horizontales apilados; el de abajo es un poco más largo.',
    },
    strokes: 2,
  },
  {
    id: 'k-003-san',
    kanji: '三',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Three', es: 'Tres' },
    onyomi: ['サン'],
    kunyomi: ['みっ.つ', 'み'],
    primaryReading: 'さん / みっつ',
    examples: [
      {
        jp: { ruby: '三時[さんじ]', kana: 'さんじ', romaji: 'sanji' },
        meaning: { en: "Three o'clock", es: 'Las tres en punto' },
      },
      {
        jp: { ruby: '三日[みっか]', kana: 'みっか', romaji: 'mikka' },
        meaning: { en: '3rd day of the month / Three days', es: 'Día 3 del mes / Tres días' },
      },
    ],
    hint: {
      en: 'Three horizontal bars—short middle stroke sandwiched between top and bottom.',
      es: 'Tres barras horizontales: la del medio es la más corta.',
    },
    strokes: 3,
  },
  {
    id: 'k-004-yon',
    kanji: '四',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Four', es: 'Cuatro' },
    onyomi: ['シ'],
    kunyomi: ['よん', 'よっ.つ', 'よ'],
    primaryReading: 'よん / し',
    examples: [
      {
        jp: { ruby: '四月[しがつ]', kana: 'しがつ', romaji: 'shigatsu' },
        meaning: { en: 'April', es: 'Abril' },
      },
      {
        jp: { ruby: '四日[よっか]', kana: 'よっか', romaji: 'yokka' },
        meaning: { en: '4th day of the month / Four days', es: 'Día 4 del mes / Cuatro días' },
      },
    ],
    hint: {
      en: 'A square window frame with curtains parted to show four corners inside.',
      es: 'Un marco cuadrado de ventana con dos cortinas abiertas adentro.',
    },
    strokes: 5,
  },
  {
    id: 'k-005-go',
    kanji: '五',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Five', es: 'Cinco' },
    onyomi: ['ゴ'],
    kunyomi: ['いつ.つ', 'いつ'],
    primaryReading: 'ご / いつつ',
    examples: [
      {
        jp: { ruby: '五分[ごふん]', kana: 'ごふん', romaji: 'gofun' },
        meaning: { en: 'Five minutes', es: 'Cinco minutos' },
      },
      {
        jp: { ruby: '五日[いつか]', kana: 'いつか', romaji: 'itsuka' },
        meaning: { en: '5th day of the month / Five days', es: 'Día 5 del mes / Cinco días' },
      },
    ],
    hint: {
      en: 'Looks like a stylized cursive numeral "5" framed between a roof and a floor.',
      es: 'Parece un número "5" estilizado entre un techo y un piso.',
    },
    strokes: 4,
  },
  {
    id: 'k-006-roku',
    kanji: '六',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Six', es: 'Seis' },
    onyomi: ['ロク'],
    kunyomi: ['むっ.つ', 'むい'],
    primaryReading: 'ろく / むっつ',
    examples: [
      {
        jp: { ruby: '六時[ろくじ]', kana: 'ろくじ', romaji: 'rokuji' },
        meaning: { en: "Six o'clock", es: 'Las seis en punto' },
      },
      {
        jp: { ruby: '六日[むいか]', kana: 'むいか', romaji: 'muika' },
        meaning: { en: '6th day of the month / Six days', es: 'Día 6 del mes / Seis días' },
      },
    ],
    hint: {
      en: 'A top hat balanced over two little legs walking away.',
      es: 'Un sombrero de copa apoyado sobre dos patitas que caminan.',
    },
    strokes: 4,
  },
  {
    id: 'k-007-nana',
    kanji: '七',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Seven', es: 'Siete' },
    onyomi: ['シチ'],
    kunyomi: ['なな', 'なな.つ', 'なの'],
    primaryReading: 'なな / しち',
    examples: [
      {
        jp: { ruby: '七時[しちじ]', kana: 'しちじ', romaji: 'shichiji' },
        meaning: { en: "Seven o'clock", es: 'Las siete en punto' },
      },
      {
        jp: { ruby: '七日[なのか]', kana: 'なのか', romaji: 'nanoka' },
        meaning: { en: '7th day of the month / Seven days', es: 'Día 7 del mes / Siete días' },
      },
    ],
    hint: {
      en: 'Flip the kanji upside down and it looks just like a number 7!',
      es: 'Si lo das vuelta, ¡se parece exactamente a un número 7!',
    },
    strokes: 2,
  },
  {
    id: 'k-008-hachi',
    kanji: '八',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Eight', es: 'Ocho' },
    onyomi: ['ハチ'],
    kunyomi: ['やっ.つ', 'よう'],
    primaryReading: 'はち / やっつ',
    examples: [
      {
        jp: { ruby: '八時[はちじ]', kana: 'はちじ', romaji: 'hachiji' },
        meaning: { en: "Eight o'clock", es: 'Las ocho en punto' },
      },
      {
        jp: { ruby: '八日[ようか]', kana: 'ようか', romaji: 'youka' },
        meaning: { en: '8th day of the month / Eight days', es: 'Día 8 del mes / Ocho días' },
      },
    ],
    hint: {
      en: 'Two strokes parting like a lucky open fan—just like Katakana ハ (ha)!',
      es: 'Dos trazos que se abren como un abanico, igual que ハ (ha) en katakana.',
    },
    strokes: 2,
  },
  {
    id: 'k-009-kyuu',
    kanji: '九',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Nine', es: 'Nueve' },
    onyomi: ['キュウ', 'ク'],
    kunyomi: ['ここの.つ', 'ここの'],
    primaryReading: 'きゅう / く',
    examples: [
      {
        jp: { ruby: '九時[くじ]', kana: 'くじ', romaji: 'kuji' },
        meaning: { en: "Nine o'clock", es: 'Las nueve en punto' },
      },
      {
        jp: { ruby: '九月[くがつ]', kana: 'くがつ', romaji: 'kugatsu' },
        meaning: { en: 'September', es: 'Septiembre' },
      },
    ],
    hint: {
      en: 'A curled arm flexing its elbow with a little hook at the tip.',
      es: 'Un brazo doblado mostrando fuerza con un pequeño gancho al final.',
    },
    strokes: 2,
  },
  {
    id: 'k-010-juu',
    kanji: '十',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Ten', es: 'Diez' },
    onyomi: ['ジュウ', 'ジッ'],
    kunyomi: ['とお', 'と'],
    primaryReading: 'じゅう / とお',
    examples: [
      {
        jp: { ruby: '十分[じゅっぷん]', kana: 'じゅっぷん', romaji: 'juppun' },
        meaning: { en: 'Ten minutes', es: 'Diez minutos' },
      },
      {
        jp: { ruby: '十日[とおか]', kana: 'とおか', romaji: 'tooka' },
        meaning: { en: '10th day of the month / Ten days', es: 'Día 10 del mes / Diez días' },
      },
    ],
    hint: {
      en: 'A clean plus sign—cross your hands to show all ten fingers.',
      es: 'Un signo más bien simple: dos manos cruzadas sumando diez dedos.',
    },
    strokes: 2,
  },
  {
    id: 'k-011-hyaku',
    kanji: '百',
    group: 'ch1-5',
    chapter: 3,
    meaning: { en: 'Hundred', es: 'Cien' },
    onyomi: ['ヒャク'],
    kunyomi: [],
    primaryReading: 'ひゃく',
    examples: [
      {
        jp: { ruby: '百円[ひゃくえん]', kana: 'ひゃくえん', romaji: 'hyakuen' },
        meaning: { en: '100 yen', es: '100 yenes' },
      },
      {
        jp: { ruby: '三百[さんびゃく]', kana: 'さんびゃく', romaji: 'sanbyaku' },
        meaning: { en: 'Three hundred', es: 'Trescientos' },
      },
    ],
    hint: {
      en: 'One (一) sitting on top of white (白)—a crisp white 100-yen coin.',
      es: 'Uno (一) encima de blanco (白): pensá en una moneda plateada de 100 yenes.',
    },
    strokes: 6,
  },
  {
    id: 'k-012-sen',
    kanji: '千',
    group: 'ch1-5',
    chapter: 3,
    meaning: { en: 'Thousand', es: 'Mil' },
    onyomi: ['セン'],
    kunyomi: ['ち'],
    primaryReading: 'せん',
    examples: [
      {
        jp: { ruby: '千円[せんえん]', kana: 'せんえん', romaji: 'sen-en' },
        meaning: { en: '1,000 yen', es: '1.000 yenes' },
      },
      {
        jp: { ruby: '三千[さんぜん]', kana: 'さんぜん', romaji: 'sanzen' },
        meaning: { en: 'Three thousand', es: 'Tres mil' },
      },
    ],
    hint: {
      en: 'Ten (十) wearing a slanted little roof stroke—a thousand is ten raised high!',
      es: 'Un diez (十) con un techito inclinado arriba: mil es mucho más alto.',
    },
    strokes: 3,
  },
  {
    id: 'k-013-man',
    kanji: '万',
    group: 'ch1-5',
    chapter: 3,
    meaning: { en: 'Ten thousand', es: 'Diez mil' },
    onyomi: ['マン', 'バン'],
    kunyomi: [],
    primaryReading: 'まん',
    examples: [
      {
        jp: { ruby: '一万円[いちまんえん]', kana: 'いちまんえん', romaji: 'ichiman-en' },
        meaning: { en: '10,000 yen', es: '10.000 yenes' },
      },
      {
        jp: { ruby: '万年筆[まんねんひつ]', kana: 'まんねんひつ', romaji: 'mannenhitsu' },
        meaning: { en: 'Fountain pen', es: 'Pluma estilográfica' },
      },
    ],
    hint: {
      en: 'A flat top bar over a hooked curve—the unit printed on Japan’s 10,000-yen bill.',
      es: 'Una barra recta arriba de una curva con gancho: la unidad del billete de 10.000 yenes.',
    },
    strokes: 3,
  },
  {
    id: 'k-014-en',
    kanji: '円',
    group: 'ch1-5',
    chapter: 3,
    meaning: { en: 'Yen / Circle', es: 'Yen / Círculo' },
    onyomi: ['エン'],
    kunyomi: ['まる.い'],
    primaryReading: 'えん',
    examples: [
      {
        jp: { ruby: '五百円[ごひゃくえん]', kana: 'ごひゃくえん', romaji: 'gohyakuen' },
        meaning: { en: '500 yen', es: '500 yenes' },
      },
      {
        jp: { ruby: '円高[えんだか]', kana: 'えんだか', romaji: 'endaka' },
        meaning: { en: 'Strong yen', es: 'Yen fuerte' },
      },
    ],
    hint: {
      en: 'A crisp coin window frame seen on every Japanese price tag.',
      es: 'Un recuadro con una "T" adentro, presente en todas las etiquetas de precios de Japón.',
    },
    strokes: 4,
  },
  {
    id: 'k-015-hi',
    kanji: '日',
    group: 'ch1-5',
    chapter: 4,
    meaning: { en: 'Day / Sun', es: 'Día / Sol' },
    onyomi: ['ニチ', 'ジツ'],
    kunyomi: ['ひ', '-か'],
    primaryReading: 'にち / ひ',
    examples: [
      {
        jp: { ruby: '日本[にほん]', kana: 'にほん', romaji: 'Nihon', tts: '日本' },
        meaning: { en: 'Japan', es: 'Japón' },
      },
      {
        jp: { ruby: '毎日[まいにち]', kana: 'まいにち', romaji: 'mainichi' },
        meaning: { en: 'Every day', es: 'Todos los días' },
      },
    ],
    hint: {
      en: 'Originally a round sun with a dot in the center, squared off for brush writing.',
      es: 'Era un sol redondo con un punto al centro, adaptado a líneas rectas de pincel.',
    },
    strokes: 4,
  },
  {
    id: 'k-016-hon',
    kanji: '本',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Book / Origin', es: 'Libro / Origen' },
    onyomi: ['ホン'],
    kunyomi: ['もと'],
    primaryReading: 'ほん',
    examples: [
      {
        jp: { ruby: '本屋[ほんや]', kana: 'ほんや', romaji: 'hon-ya' },
        meaning: { en: 'Bookstore', es: 'Librería' },
      },
      {
        jp: { ruby: '日本語[にほんご]', kana: 'にほんご', romaji: 'Nihongo', tts: '日本語' },
        meaning: { en: 'Japanese language', es: 'Idioma japonés' },
      },
    ],
    hint: {
      en: 'A tree (木) with a line marking its roots—books come from paper trees, and roots are the origin!',
      es: 'Un árbol (木) con una marca en sus raíces: origen (de ahí "Japón", origen del sol) y libro.',
    },
    strokes: 5,
  },
  {
    id: 'k-017-hito',
    kanji: '人',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Person', es: 'Persona' },
    onyomi: ['ジン', 'ニン'],
    kunyomi: ['ひと'],
    primaryReading: 'ひと / じん',
    examples: [
      {
        jp: { ruby: '日本人[にほんじん]', kana: 'にほんじん', romaji: 'Nihonjin', tts: '日本人' },
        meaning: { en: 'Japanese person', es: 'Persona japonesa' },
      },
      {
        jp: { ruby: 'あの人[ひと]', kana: 'あのひと', romaji: 'ano hito' },
        meaning: { en: 'That person', es: 'Esa persona' },
      },
    ],
    hint: {
      en: 'Two legs striding forward in profile—a walking person.',
      es: 'Dos piernas dando un paso hacia adelante: una persona caminando.',
    },
    strokes: 2,
  },
  {
    id: 'k-018-saki',
    kanji: '先',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Previous / Ahead', es: 'Anterior / Adelante' },
    onyomi: ['セン'],
    kunyomi: ['さき'],
    primaryReading: 'せん / さき',
    examples: [
      {
        jp: { ruby: '先生[せんせい]', kana: 'せんせい', romaji: 'sensei' },
        meaning: { en: 'Teacher', es: 'Profesor / Docente' },
      },
      {
        jp: { ruby: '先週[せんしゅう]', kana: 'せんしゅう', romaji: 'senshuu' },
        meaning: { en: 'Last week', es: 'La semana pasada' },
      },
    ],
    hint: {
      en: 'Legs walking ahead of the pack—a teacher (先生) is someone "born ahead" on the path.',
      es: 'Dos piernas avanzando al frente: un 先生 (profesor) es quien caminó antes.',
    },
    strokes: 6,
  },
  {
    id: 'k-019-sei',
    kanji: '生',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Life / Birth / Raw', es: 'Vida / Nacimiento / Crudo' },
    onyomi: ['セイ', 'ショウ'],
    kunyomi: ['い.きる', 'う.まれる', 'なま'],
    primaryReading: 'せい / うまれる',
    examples: [
      {
        jp: { ruby: '学生[がくせい]', kana: 'がくせい', romaji: 'gakusei' },
        meaning: { en: 'Student', es: 'Estudiante' },
      },
      {
        jp: { ruby: '生[なま]ビール', kana: 'なまビール', romaji: 'nama biiru' },
        meaning: { en: 'Draft beer', es: 'Cerveza tirada' },
      },
    ],
    hint: {
      en: 'A fresh green sprout breaking upward out of the soil—pure life!',
      es: 'Un brote verde saliendo de la tierra hacia arriba: el símbolo de la vida.',
    },
    strokes: 5,
  },
  {
    id: 'k-020-gaku',
    kanji: '学',
    group: 'ch1-5',
    chapter: 1,
    meaning: { en: 'Study / Learning', es: 'Estudio / Aprendizaje' },
    onyomi: ['ガク'],
    kunyomi: ['まな.ぶ'],
    primaryReading: 'がく / まなぶ',
    examples: [
      {
        jp: { ruby: '大学[だいがく]', kana: 'だいがく', romaji: 'daigaku' },
        meaning: { en: 'University', es: 'Universidad' },
      },
      {
        jp: { ruby: '学校[がっこう]', kana: 'がっこう', romaji: 'gakkou' },
        meaning: { en: 'School', es: 'Escuela' },
      },
    ],
    hint: {
      en: 'A child (子) under a school roof with three sparks of knowledge shining above.',
      es: 'Un niño (子) bajo el techo de una escuela con tres chispas de conocimiento arriba.',
    },
    strokes: 8,
  },
  {
    id: 'k-021-ji',
    kanji: '時',
    group: 'ch1-5',
    chapter: 4,
    meaning: { en: 'Time / Hour', es: 'Tiempo / Hora' },
    onyomi: ['ジ'],
    kunyomi: ['とき'],
    primaryReading: 'じ / とき',
    examples: [
      {
        jp: { ruby: '時間[じかん]', kana: 'じかん', romaji: 'jikan' },
        meaning: { en: 'Time / Duration', es: 'Tiempo / Hora' },
      },
      {
        jp: { ruby: '何時[なんじ]', kana: 'なんじ', romaji: 'nanji' },
        meaning: { en: 'What time?', es: '¿Qué hora?' },
      },
    ],
    hint: {
      en: 'The sun (日) next to a temple (寺)—temple bells marked the hours of the day.',
      es: 'El sol (日) junto a un templo (寺): las campanas del templo marcaban las horas del día.',
    },
    strokes: 10,
  },
  {
    id: 'k-022-fun',
    kanji: '分',
    group: 'ch1-5',
    chapter: 4,
    meaning: { en: 'Minute / Part / Understand', es: 'Minuto / Parte / Entender' },
    onyomi: ['ブン', 'フン', 'ブ'],
    kunyomi: ['わ.かる', 'わ.ける'],
    primaryReading: 'ふん / わかる',
    examples: [
      {
        jp: { ruby: '十五分[じゅうごふん]', kana: 'じゅうごふん', romaji: 'juugofun' },
        meaning: { en: 'Fifteen minutes', es: 'Quince minutos' },
      },
      {
        jp: { ruby: '分[わ]かります', kana: 'わかります', romaji: 'wakarimasu' },
        meaning: { en: 'To understand', es: 'Entender' },
      },
    ],
    hint: {
      en: 'A knife (刀) dividing something into parts (八)—breaking an hour into minutes or an idea so you understand it!',
      es: 'Un cuchillo (刀) dividiendo en partes (八): dividir una hora en minutos o un tema para entenderlo.',
    },
    strokes: 4,
  },
  {
    id: 'k-023-yasu',
    kanji: '休',
    group: 'ch1-5',
    chapter: 4,
    meaning: { en: 'Rest / Day off', es: 'Descanso / Feriado' },
    onyomi: ['キュウ'],
    kunyomi: ['やす.む', 'やす.み'],
    primaryReading: 'やすむ / やすみ',
    examples: [
      {
        jp: { ruby: '休[やす]みます', kana: 'やすみます', romaji: 'yasumimasu' },
        meaning: { en: 'To rest / Take a break', es: 'Descansar / Faltar' },
      },
      {
        jp: { ruby: '昼休[ひるやす]み', kana: 'ひるやすみ', romaji: 'hiruyasumi' },
        meaning: { en: 'Lunch break', es: 'Pausa del almuerzo' },
      },
    ],
    hint: {
      en: 'A person (亻) leaning back in the shade of a tree (木) to rest.',
      es: 'Una persona (亻) recostada descansando a la sombra de un árbol (木).',
    },
    strokes: 6,
  },
  {
    id: 'k-024-iku',
    kanji: '行',
    group: 'ch1-5',
    chapter: 5,
    meaning: { en: 'Go / Line', es: 'Ir / Fila' },
    onyomi: ['コウ', 'ギョウ'],
    kunyomi: ['い.く', 'ゆ.く', 'おこな.う'],
    primaryReading: 'いく / いきます',
    examples: [
      {
        jp: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
        meaning: { en: 'To go', es: 'Ir' },
      },
      {
        jp: { ruby: '旅行[りょこう]', kana: 'りょこう', romaji: 'ryokou' },
        meaning: { en: 'Trip / Travel', es: 'Viaje' },
      },
    ],
    hint: {
      en: 'A bustling street crossroads—choose a direction and go!',
      es: 'Un cruce de calles visto desde arriba: ¡elegí un camino y andá!',
    },
    strokes: 6,
  },
  {
    id: 'k-025-kuru',
    kanji: '来',
    group: 'ch1-5',
    chapter: 5,
    meaning: { en: 'Come / Next', es: 'Venir / Próximo' },
    onyomi: ['ライ'],
    kunyomi: ['く.る', 'き.ます'],
    primaryReading: 'くる / きます',
    examples: [
      {
        jp: { ruby: '来[き]ます', kana: 'きます', romaji: 'kimasu' },
        meaning: { en: 'To come', es: 'Venir' },
      },
      {
        jp: { ruby: '来週[らいしゅう]', kana: 'らいしゅう', romaji: 'raishuu' },
        meaning: { en: 'Next week', es: 'La semana que viene' },
      },
    ],
    hint: {
      en: 'Ripe stalks of grain arriving at harvest—what comes next.',
      es: 'Una espiga de trigo con granos listos para la cosecha que llega.',
    },
    strokes: 7,
  },

  // ===================== CH. 6–10 (25) =====================
  {
    id: 'k-026-taberu',
    kanji: '食',
    group: 'ch6-10',
    chapter: 6,
    meaning: { en: 'Eat / Food', es: 'Comer / Comida' },
    onyomi: ['ショク'],
    kunyomi: ['た.べる'],
    primaryReading: 'たべる / しょく',
    examples: [
      {
        jp: { ruby: '食[た]べます', kana: 'たべます', romaji: 'tabemasu' },
        meaning: { en: 'To eat', es: 'Comer' },
      },
      {
        jp: { ruby: '食[た]べ物[もの]', kana: 'たべもの', romaji: 'tabemono' },
        meaning: { en: 'Food', es: 'Comida / Alimento' },
      },
    ],
    hint: {
      en: 'A roof over a bowl of good (良) warm food waiting to be eaten.',
      es: 'Un techo sobre un buen (良) plato caliente listo para comer.',
    },
    strokes: 9,
  },
  {
    id: 'k-027-nomu',
    kanji: '飲',
    group: 'ch6-10',
    chapter: 6,
    meaning: { en: 'Drink', es: 'Tomar / Beber' },
    onyomi: ['イン'],
    kunyomi: ['の.む'],
    primaryReading: 'のむ / のみます',
    examples: [
      {
        jp: { ruby: '飲[の]みます', kana: 'のみます', romaji: 'nomimasu' },
        meaning: { en: 'To drink', es: 'Tomar / Beber' },
      },
      {
        jp: { ruby: '飲[の]み物[もの]', kana: 'のみもの', romaji: 'nomimono' },
        meaning: { en: 'Beverage / Drink', es: 'Bebida' },
      },
    ],
    hint: {
      en: 'Food radical (飠) on the left + someone opening their mouth wide (欠) to take a drink.',
      es: 'El radical de comida (飠) a la izquierda + una persona abriendo la boca (欠) para tomar.',
    },
    strokes: 12,
  },
  {
    id: 'k-028-mizu',
    kanji: '水',
    group: 'ch6-10',
    chapter: 6,
    meaning: { en: 'Water', es: 'Agua' },
    onyomi: ['スイ'],
    kunyomi: ['みず'],
    primaryReading: 'みず / すい',
    examples: [
      {
        jp: { ruby: '水[みず]', kana: 'みず', romaji: 'mizu' },
        meaning: { en: 'Cold water', es: 'Agua fría' },
      },
      {
        jp: { ruby: '水曜日[すいようび]', kana: 'すいようび', romaji: 'suiyoubi' },
        meaning: { en: 'Wednesday', es: 'Miércoles' },
      },
    ],
    hint: {
      en: 'A flowing stream down the center with splashes rippling off both sides.',
      es: 'Un chorro central de agua con gotas salpicando hacia ambos costados.',
    },
    strokes: 4,
  },
  {
    id: 'k-029-miru',
    kanji: '見',
    group: 'ch6-10',
    chapter: 6,
    meaning: { en: 'See / Look / Watch', es: 'Ver / Mirar' },
    onyomi: ['ケン'],
    kunyomi: ['み.る', 'み.える', 'み.せる'],
    primaryReading: 'みる / みます',
    examples: [
      {
        jp: { ruby: '見[み]ます', kana: 'みます', romaji: 'mimasu' },
        meaning: { en: 'To see / watch', es: 'Ver / Mirar' },
      },
      {
        jp: { ruby: '見[み]せます', kana: 'みせます', romaji: 'misemasu' },
        meaning: { en: 'To show', es: 'Mostrar' },
      },
    ],
    hint: {
      en: 'A big eye (目) walking around on two legs (儿) looking at everything!',
      es: 'Un ojo grande (目) caminando sobre dos piernas (儿) para mirar todo.',
    },
    strokes: 7,
  },
  {
    id: 'k-030-kiku',
    kanji: '聞',
    group: 'ch6-10',
    chapter: 6,
    meaning: { en: 'Hear / Listen / Ask', es: 'Escuchar / Oír / Preguntar' },
    onyomi: ['ブン', 'モン'],
    kunyomi: ['き.く', 'き.こえる'],
    primaryReading: 'きく / ききます',
    examples: [
      {
        jp: { ruby: '聞[き]きます', kana: 'ききます', romaji: 'kikimasu' },
        meaning: { en: 'To listen / ask', es: 'Escuchar / Preguntar' },
      },
      {
        jp: { ruby: '新聞[しんぶん]', kana: 'しんぶん', romaji: 'shinbun' },
        meaning: { en: 'Newspaper', es: 'Diario / Periódico' },
      },
    ],
    hint: {
      en: 'An ear (耳) pressed up against a gate (門) listening closely!',
      es: 'Una oreja (耳) pegada a un portón (門) escuchando con atención.',
    },
    strokes: 14,
  },
  {
    id: 'k-031-kaku',
    kanji: '書',
    group: 'ch6-10',
    chapter: 6,
    meaning: { en: 'Write / Book', es: 'Escribir / Documento' },
    onyomi: ['ショ'],
    kunyomi: ['か.く'],
    primaryReading: 'かく / かきます',
    examples: [
      {
        jp: { ruby: '書[か]きます', kana: 'かきます', romaji: 'kakimasu' },
        meaning: { en: 'To write', es: 'Escribir' },
      },
      {
        jp: { ruby: '辞書[じしょ]', kana: 'じしょ', romaji: 'jisho' },
        meaning: { en: 'Dictionary', es: 'Diccionario' },
      },
    ],
    hint: {
      en: 'A hand holding a calligraphy brush over a square sheet of paper (日).',
      es: 'Una mano sosteniendo un pincel sobre una hoja rectangular (日) para escribir.',
    },
    strokes: 10,
  },
  {
    id: 'k-032-yomu',
    kanji: '読',
    group: 'ch6-10',
    chapter: 6,
    meaning: { en: 'Read', es: 'Leer' },
    onyomi: ['ドク', 'トク'],
    kunyomi: ['よ.む'],
    primaryReading: 'よむ / よみます',
    examples: [
      {
        jp: { ruby: '読[よ]みます', kana: 'よみます', romaji: 'yomimasu' },
        meaning: { en: 'To read', es: 'Leer' },
      },
      {
        jp: { ruby: '読書[どくしょ]', kana: 'どくしょ', romaji: 'dokusho' },
        meaning: { en: 'Reading books', es: 'Lectura' },
      },
    ],
    hint: {
      en: 'Words (言) on the left + sell (売) on the right—browse the bookstore shelves and read!',
      es: 'Palabras (言) a la izquierda + vender (売) a la derecha: recorrer libros en venta y leer.',
    },
    strokes: 14,
  },
  {
    id: 'k-033-kau',
    kanji: '買',
    group: 'ch6-10',
    chapter: 6,
    meaning: { en: 'Buy', es: 'Comprar' },
    onyomi: ['バイ'],
    kunyomi: ['か.う'],
    primaryReading: 'かう / かいます',
    examples: [
      {
        jp: { ruby: '買[か]います', kana: 'かいます', romaji: 'kaimasu' },
        meaning: { en: 'To buy', es: 'Comprar' },
      },
      {
        jp: { ruby: '買[か]い物[もの]', kana: 'かいもの', romaji: 'kaimono' },
        meaning: { en: 'Shopping', es: 'Compras' },
      },
    ],
    hint: {
      en: 'A shopping net (罒) scooping up ancient shell currency (貝) to buy things.',
      es: 'Una red o canasta (罒) encima de una concha marina (貝), antiguo símbolo del dinero.',
    },
    strokes: 12,
  },
  {
    id: 'k-034-au',
    kanji: '会',
    group: 'ch6-10',
    chapter: 6,
    meaning: { en: 'Meet / Association', es: 'Encontrarse / Reunión' },
    onyomi: ['カイ', 'エ'],
    kunyomi: ['あ.う'],
    primaryReading: 'あう / かい',
    examples: [
      {
        jp: { ruby: '会[あ]います', kana: 'あいます', romaji: 'aimasu' },
        meaning: { en: 'To meet (someone)', es: 'Encontrarse con alguien' },
      },
      {
        jp: { ruby: '会社[かいしゃ]', kana: 'かいしゃ', romaji: 'kaisha' },
        meaning: { en: 'Company / Office', es: 'Empresa' },
      },
    ],
    hint: {
      en: 'People gathering together under one welcoming roof (𠆢) to meet.',
      es: 'Personas reunidas bajo un mismo techo (𠆢) para encontrarse.',
    },
    strokes: 6,
  },
  {
    id: 'k-035-hanasu',
    kanji: '話',
    group: 'ch6-10',
    chapter: 7,
    meaning: { en: 'Speak / Talk / Story', es: 'Hablar / Historia' },
    onyomi: ['ワ'],
    kunyomi: ['はな.す', 'はなし'],
    primaryReading: 'はなす / わ',
    examples: [
      {
        jp: { ruby: '話[はな]します', kana: 'はなします', romaji: 'hanashimasu' },
        meaning: { en: 'To speak / talk', es: 'Hablar / Conversar' },
      },
      {
        jp: { ruby: '電話[でんわ]', kana: 'でんわ', romaji: 'denwa' },
        meaning: { en: 'Telephone / Phone call', es: 'Teléfono / Llamada' },
      },
    ],
    hint: {
      en: 'Words (言) rolling smoothly off the tongue (舌)—to talk!',
      es: 'Palabras (言) que salen de la lengua (舌): hablar y contar historias.',
    },
    strokes: 13,
  },
  {
    id: 'k-036-kiru',
    kanji: '切',
    group: 'ch6-10',
    chapter: 7,
    meaning: { en: 'Cut / Important / Keen', es: 'Cortar / Importante' },
    onyomi: ['セツ', 'サイ'],
    kunyomi: ['き.る', 'き.れる'],
    primaryReading: 'きる / せつ',
    examples: [
      {
        jp: { ruby: '切[き]ります', kana: 'きります', romaji: 'kirimasu' },
        meaning: { en: 'To cut', es: 'Cortar' },
      },
      {
        jp: { ruby: '大切[たいせつ]', kana: 'たいせつ', romaji: 'taisetsu' },
        meaning: { en: 'Important / Precious', es: 'Importante / Valioso' },
      },
    ],
    hint: {
      en: 'Seven (七) + sword (刀)—slicing cleanly into seven pieces.',
      es: 'Siete (七) junto a una espada (刀): cortar de un tajo limpio.',
    },
    strokes: 4,
  },
  {
    id: 'k-037-go',
    kanji: '語',
    group: 'ch6-10',
    chapter: 7,
    meaning: { en: 'Language / Word', es: 'Idioma / Palabra' },
    onyomi: ['ゴ'],
    kunyomi: ['かた.る'],
    primaryReading: 'ご',
    examples: [
      {
        jp: { ruby: '日本語[にほんご]', kana: 'にほんご', romaji: 'Nihongo', tts: '日本語' },
        meaning: { en: 'Japanese language', es: 'Idioma japonés' },
      },
      {
        jp: { ruby: '英語[えいご]', kana: 'えいご', romaji: 'Eigo' },
        meaning: { en: 'English language', es: 'Idioma inglés' },
      },
    ],
    hint: {
      en: 'Words (言) + five (五) mouths (口) chatting—many voices sharing a language.',
      es: 'Palabras (言) + cinco (五) bocas (口) conversando: un idioma vivo.',
    },
    strokes: 14,
  },
  {
    id: 'k-038-ookii',
    kanji: '大',
    group: 'ch6-10',
    chapter: 8,
    meaning: { en: 'Big / Large / Great', es: 'Grande' },
    onyomi: ['ダイ', 'タイ'],
    kunyomi: ['おお.きい', 'おお-'],
    primaryReading: 'おおきい / だい',
    examples: [
      {
        jp: { ruby: '大[おお]きい', kana: 'おおきい', romaji: 'ookii' },
        meaning: { en: 'Big / Large', es: 'Grande' },
      },
      {
        jp: { ruby: '大丈夫[だいじょうぶ]', kana: 'だいじょうぶ', romaji: 'daijoubu' },
        meaning: { en: "All right / It's okay", es: 'Todo bien / No hay problema' },
      },
    ],
    hint: {
      en: 'A person (人) stretching both arms out wide to show how BIG something is!',
      es: 'Una persona (人) abriendo bien los brazos para mostrar cuán grande es algo.',
    },
    strokes: 3,
  },
  {
    id: 'k-039-chiisai',
    kanji: '小',
    group: 'ch6-10',
    chapter: 8,
    meaning: { en: 'Small / Little', es: 'Pequeño / Chico' },
    onyomi: ['ショウ'],
    kunyomi: ['ちい.さい', 'こ-', 'お-'],
    primaryReading: 'ちいさい / しょう',
    examples: [
      {
        jp: { ruby: '小[ちい]さい', kana: 'ちいさい', romaji: 'chiisai' },
        meaning: { en: 'Small / Little', es: 'Pequeño / Chico' },
      },
      {
        jp: { ruby: '小学校[しょうがっこう]', kana: 'しょうがっこう', romaji: 'shougakkou' },
        meaning: { en: 'Elementary school', es: 'Escuela primaria' },
      },
    ],
    hint: {
      en: 'A vertical line dividing something into two tiny drops on either side.',
      es: 'Un trazo vertical dividiendo algo en dos gotitas chiquitas a cada lado.',
    },
    strokes: 3,
  },
  {
    id: 'k-040-takai',
    kanji: '高',
    group: 'ch6-10',
    chapter: 8,
    meaning: { en: 'Tall / High / Expensive', es: 'Alto / Caro' },
    onyomi: ['コウ'],
    kunyomi: ['たか.い'],
    primaryReading: 'たかい / こう',
    examples: [
      {
        jp: { ruby: '高[たか]い', kana: 'たかい', romaji: 'takai' },
        meaning: { en: 'Tall / Expensive', es: 'Alto / Caro' },
      },
      {
        jp: { ruby: '高校[こうこう]', kana: 'こうこう', romaji: 'koukou' },
        meaning: { en: 'High school', es: 'Escuela secundaria' },
      },
    ],
    hint: {
      en: 'A tall two-story watchtower rising above a walled city gate.',
      es: 'Una torre alta de dos pisos con techo en punta que se eleva sobre la ciudad.',
    },
    strokes: 10,
  },
  {
    id: 'k-041-yasui',
    kanji: '安',
    group: 'ch6-10',
    chapter: 8,
    meaning: { en: 'Cheap / Safe / Peaceful', es: 'Barato / Tranquilo / Seguro' },
    onyomi: ['アン'],
    kunyomi: ['やす.い'],
    primaryReading: 'やすい / あん',
    examples: [
      {
        jp: { ruby: '安[やす]い', kana: 'やすい', romaji: 'yasui' },
        meaning: { en: 'Inexpensive / Cheap', es: 'Barato' },
      },
      {
        jp: { ruby: '安心[あんしん]', kana: 'あんしん', romaji: 'anshin' },
        meaning: { en: 'Peace of mind / Relief', es: 'Tranquilidad / Alivio' },
      },
    ],
    hint: {
      en: 'A roof (宀) sheltering a woman (女)—safe, relaxed, and easy on the wallet.',
      es: 'Un techo (宀) resguardando a una mujer (女): paz, calma y precios accesibles.',
    },
    strokes: 6,
  },
  {
    id: 'k-042-atarashii',
    kanji: '新',
    group: 'ch6-10',
    chapter: 8,
    meaning: { en: 'New / Fresh', es: 'Nuevo' },
    onyomi: ['シン'],
    kunyomi: ['あたら.しい', 'あら.た'],
    primaryReading: 'あたらしい / しん',
    examples: [
      {
        jp: { ruby: '新[あたら]しい', kana: 'あたらしい', romaji: 'atarashii' },
        meaning: { en: 'New', es: 'Nuevo' },
      },
      {
        jp: { ruby: '新幹線[しんかんせん]', kana: 'しんかんせん', romaji: 'Shinkansen' },
        meaning: { en: 'Bullet train (Shinkansen)', es: 'Tren bala (Shinkansen)' },
      },
    ],
    hint: {
      en: 'Standing (立) beside a tree (木) with an axe (斤) to cut fresh new timber.',
      es: 'Parado (立) junto a un árbol (木) con un hacha (斤) cortando madera nueva.',
    },
    strokes: 13,
  },
  {
    id: 'k-043-furui',
    kanji: '古',
    group: 'ch6-10',
    chapter: 8,
    meaning: { en: 'Old (objects)', es: 'Viejo / Antiguo (objetos)' },
    onyomi: ['コ'],
    kunyomi: ['ふる.い'],
    primaryReading: 'ふるい',
    examples: [
      {
        jp: { ruby: '古[ふる]い', kana: 'ふるい', romaji: 'furui' },
        meaning: { en: 'Old (things)', es: 'Viejo / Antiguo' },
      },
      {
        jp: { ruby: '中古[ちゅうこ]', kana: 'ちゅうこ', romaji: 'chuuko' },
        meaning: { en: 'Secondhand / Used', es: 'Usado / De segunda mano' },
      },
    ],
    hint: {
      en: 'Passed down through ten (十) generations of mouths (口)—ancient and old!',
      es: 'Historias transmitidas por diez (十) bocas (口) a través del tiempo: antiguo.',
    },
    strokes: 5,
  },
  {
    id: 'k-044-suki',
    kanji: '好',
    group: 'ch6-10',
    chapter: 9,
    meaning: { en: 'Like / Fond of', es: 'Gustar / Preferir' },
    onyomi: ['コウ'],
    kunyomi: ['す.き', 'この.む'],
    primaryReading: 'すき',
    examples: [
      {
        jp: { ruby: '好[す]きです', kana: 'すきです', romaji: 'suki desu' },
        meaning: { en: 'I like it', es: 'Me gusta' },
      },
      {
        jp: { ruby: '大好[だいす]き', kana: 'だいすき', romaji: 'daisuki' },
        meaning: { en: 'Love / Really like', es: 'Encantar / Gustar muchísimo' },
      },
    ],
    hint: {
      en: 'A mother (女) lovingly cradling her child (子)—affection and liking!',
      es: 'Una mujer (女) junto a su hijo (子): cariño y algo que te gusta.',
    },
    strokes: 6,
  },
  {
    id: 'k-045-ue',
    kanji: '上',
    group: 'ch6-10',
    chapter: 10,
    meaning: { en: 'Up / Above / On top', es: 'Arriba / Encima' },
    onyomi: ['ジョウ'],
    kunyomi: ['うえ', 'あ.がる', 'のぼ.る'],
    primaryReading: 'うえ / じょう',
    examples: [
      {
        jp: { ruby: '机[つくえ]の 上[うえ]', kana: 'つくえの うえ', romaji: 'tsukue no ue' },
        meaning: { en: 'On top of the desk', es: 'Encima del escritorio' },
      },
      {
        jp: { ruby: '上手[じょうず]', kana: 'じょうず', romaji: 'jouzu' },
        meaning: { en: 'Skillful / Good at', es: 'Hábil / Bueno en algo' },
      },
    ],
    hint: {
      en: 'An indicator line standing ABOVE the flat horizon line—pointing UP.',
      es: 'Una señal vertical parada POR ENCIMA de la línea del suelo: arriba.',
    },
    strokes: 3,
  },
  {
    id: 'k-046-shita',
    kanji: '下',
    group: 'ch6-10',
    chapter: 10,
    meaning: { en: 'Down / Below / Under', es: 'Abajo / Debajo' },
    onyomi: ['カ', 'ゲ'],
    kunyomi: ['した', 'くだ.さる', 'さ.がる'],
    primaryReading: 'した / ください',
    examples: [
      {
        jp: { ruby: '地下鉄[ちかてつ]', kana: 'ちかてつ', romaji: 'chikatetsu' },
        meaning: { en: 'Subway / Metro', es: 'Subte / Metro' },
      },
      {
        jp: { ruby: '下手[へた]', kana: 'へた', romaji: 'heta' },
        meaning: { en: 'Unskillful / Bad at', es: 'Poco hábil' },
      },
    ],
    hint: {
      en: 'An indicator pointing DOWN beneath the top horizontal line.',
      es: 'Una señal que apunta hacia ABAJO desde la línea horizontal superior.',
    },
    strokes: 3,
  },
  {
    id: 'k-047-mae',
    kanji: '前',
    group: 'ch6-10',
    chapter: 10,
    meaning: { en: 'Front / Before', es: 'Frente / Antes' },
    onyomi: ['ゼン'],
    kunyomi: ['まえ'],
    primaryReading: 'まえ / ぜん',
    examples: [
      {
        jp: { ruby: '名前[なまえ]', kana: 'なまえ', romaji: 'namae' },
        meaning: { en: 'Name', es: 'Nombre' },
      },
      {
        jp: { ruby: '駅[えき]の 前[まえ]', kana: 'えきの まえ', romaji: 'eki no mae' },
        meaning: { en: 'In front of the station', es: 'Frente a la estación' },
      },
    ],
    hint: {
      en: 'A boat (月) cutting through the water with a blade (刂) moving forward in front.',
      es: 'Una barca (月) cortando el agua (刂) hacia adelante: frente y antes.',
    },
    strokes: 9,
  },
  {
    id: 'k-048-ushiro',
    kanji: '後',
    group: 'ch6-10',
    chapter: 10,
    meaning: { en: 'Behind / After / Later', es: 'Atrás / Después' },
    onyomi: ['ゴ', 'コウ'],
    kunyomi: ['うし.ろ', 'あと', 'のち'],
    primaryReading: 'うしろ / あと',
    examples: [
      {
        jp: { ruby: '後[うし]ろ', kana: 'うしろ', romaji: 'ushiro' },
        meaning: { en: 'Behind / Back', es: 'Atrás / Detrás' },
      },
      {
        jp: { ruby: '午後[ごご]', kana: 'ごご', romaji: 'gogo' },
        meaning: { en: 'Afternoon / P.M.', es: 'Tarde / P.M.' },
      },
    ],
    hint: {
      en: 'Walking (彳) slowly with a thread (幺) trailing behind—coming after.',
      es: 'Caminar (彳) con un hilo (幺) arrastrándose por detrás: atrás y después.',
    },
    strokes: 9,
  },
  {
    id: 'k-049-naka',
    kanji: '中',
    group: 'ch6-10',
    chapter: 10,
    meaning: { en: 'Inside / Middle / Center', es: 'Adentro / Centro / Medio' },
    onyomi: ['チュウ'],
    kunyomi: ['なか'],
    primaryReading: 'なか / ちゅう',
    examples: [
      {
        jp: { ruby: '箱[はこ]の 中[なか]', kana: 'はこの なか', romaji: 'hako no naka', tts: '箱のなか' },
        meaning: { en: 'Inside the box', es: 'Adentro de la caja' },
      },
      {
        jp: { ruby: '一日中[いちにちじゅう]', kana: 'いちにちじゅう', romaji: 'ichinichijuu' },
        meaning: { en: 'All day long', es: 'Durante todo el día' },
      },
    ],
    hint: {
      en: 'A vertical line piercing right through the dead center of a box!',
      es: 'Una línea vertical atravesando exactamente el centro de un rectángulo.',
    },
    strokes: 4,
  },
  {
    id: 'k-050-soto',
    kanji: '外',
    group: 'ch6-10',
    chapter: 10,
    meaning: { en: 'Outside / Foreign', es: 'Afuera / Extranjero' },
    onyomi: ['ガイ', 'ゲ'],
    kunyomi: ['そと', 'ほか'],
    primaryReading: 'そと / がい',
    examples: [
      {
        jp: { ruby: '外国[がいこく]', kana: 'がいこく', romaji: 'gaikoku' },
        meaning: { en: 'Foreign country', es: 'País extranjero' },
      },
      {
        jp: { ruby: '外[そと]', kana: 'そと', romaji: 'soto' },
        meaning: { en: 'Outside', es: 'Afuera' },
      },
    ],
    hint: {
      en: 'Evening moon (夕) next to a signpost (卜)—stepping outside under the night sky.',
      es: 'La luna del atardecer (夕) junto a un poste (卜): salir afuera.',
    },
    strokes: 5,
  },

  // ===================== CH. 11–15 (25) =====================
  {
    id: 'k-051-ima',
    kanji: '今',
    group: 'ch11-15',
    chapter: 11,
    meaning: { en: 'Now / This', es: 'Ahora / Este' },
    onyomi: ['コン', 'キン'],
    kunyomi: ['いま'],
    primaryReading: 'いま / こん',
    examples: [
      {
        jp: { ruby: '今[いま]', kana: 'いま', romaji: 'ima' },
        meaning: { en: 'Now', es: 'Ahora' },
      },
      {
        jp: { ruby: '今日[きょう]', kana: 'きょう', romaji: 'kyou' },
        meaning: { en: 'Today', es: 'Hoy' },
      },
    ],
    hint: {
      en: 'A roof over a clock hand pointing right at this very moment—NOW!',
      es: 'Un techo sobre la aguja de un reloj señalando este instante: ahora.',
    },
    strokes: 4,
  },
  {
    id: 'k-052-tsuki',
    kanji: '月',
    group: 'ch11-15',
    chapter: 11,
    meaning: { en: 'Month / Moon', es: 'Mes / Luna' },
    onyomi: ['ゲツ', 'ガツ'],
    kunyomi: ['つき'],
    primaryReading: 'つき / がつ',
    examples: [
      {
        jp: { ruby: '今月[こんげつ]', kana: 'こんげつ', romaji: 'kongetsu' },
        meaning: { en: 'This month', es: 'Este mes' },
      },
      {
        jp: { ruby: '月曜日[げつようび]', kana: 'げつようび', romaji: 'getsuyoubi' },
        meaning: { en: 'Monday', es: 'Lunes' },
      },
    ],
    hint: {
      en: 'A tall crescent moon curving gently to the left—each moon cycle makes a month.',
      es: 'Una luna creciente inclinada a la izquierda: cada ciclo lunar marca un mes.',
    },
    strokes: 4,
  },
  {
    id: 'k-053-toshi',
    kanji: '年',
    group: 'ch11-15',
    chapter: 11,
    meaning: { en: 'Year', es: 'Año' },
    onyomi: ['ネン'],
    kunyomi: ['とし'],
    primaryReading: 'ねん / とし',
    examples: [
      {
        jp: { ruby: '今年[ことし]', kana: 'ことし', romaji: 'kotoshi' },
        meaning: { en: 'This year', es: 'Este año' },
      },
      {
        jp: { ruby: '一年[いちねん]', kana: 'いちねん', romaji: 'ichinen' },
        meaning: { en: 'One year', es: 'Un año' },
      },
    ],
    hint: {
      en: 'Historically a farmer carrying a full grain harvest—one harvest marks a year.',
      es: 'Representa una cosecha anual de arroz: cada ciclo completo es un año.',
    },
    strokes: 6,
  },
  {
    id: 'k-054-kuni',
    kanji: '国',
    group: 'ch11-15',
    chapter: 11,
    meaning: { en: 'Country / Nation', es: 'País / Nación' },
    onyomi: ['コク'],
    kunyomi: ['くに'],
    primaryReading: 'くに / こく',
    examples: [
      {
        jp: { ruby: 'お国[くに]', kana: 'おくに', romaji: 'okuni' },
        meaning: { en: 'Home country (polite)', es: 'País de origen (cortés)' },
      },
      {
        jp: { ruby: '外国[がいこく]', kana: 'がいこく', romaji: 'gaikoku' },
        meaning: { en: 'Foreign country', es: 'País extranjero' },
      },
    ],
    hint: {
      en: 'A precious jewel (玉) safely protected inside national borders (囗).',
      es: 'Una joya valiosa (玉) resguardada dentro de las fronteras (囗) de un país.',
    },
    strokes: 8,
  },
  {
    id: 'k-055-tomo',
    kanji: '友',
    group: 'ch11-15',
    chapter: 11,
    meaning: { en: 'Friend', es: 'Amigo' },
    onyomi: ['ユウ'],
    kunyomi: ['とも'],
    primaryReading: 'とも',
    examples: [
      {
        jp: { ruby: '友達[ともだち]', kana: 'ともだち', romaji: 'tomodachi' },
        meaning: { en: 'Friend', es: 'Amigo / Amiga' },
      },
      {
        jp: { ruby: '親友[しんゆう]', kana: 'しんゆう', romaji: 'shin-yuu' },
        meaning: { en: 'Close friend', es: 'Mejor amigo' },
      },
    ],
    hint: {
      en: 'Two hands (ナ + 又) clasping together in friendship!',
      es: 'Dos manos (ナ y 又) estrechándose en señal de amistad.',
    },
    strokes: 4,
  },
  {
    id: 'k-056-tachi',
    kanji: '達',
    group: 'ch11-15',
    chapter: 11,
    meaning: { en: 'Reach / Plural suffix', es: 'Alcanzar / Sufijo plural' },
    onyomi: ['タツ'],
    kunyomi: ['-たち'],
    primaryReading: 'たち / だち',
    examples: [
      {
        jp: { ruby: '友達[ともだち]', kana: 'ともだち', romaji: 'tomodachi' },
        meaning: { en: 'Friend', es: 'Amigo / Amiga' },
      },
      {
        jp: { ruby: '私達[わたしたち]', kana: 'わたしたち', romaji: 'watashitachi' },
        meaning: { en: 'We / Us', es: 'Nosotros' },
      },
    ],
    hint: {
      en: 'Walking along a road (辶) toward good fortune (幸)—reaching goals together with friends!',
      es: 'Caminar por un sendero (辶) hacia la buena fortuna (幸): avanzar junto a los amigos.',
    },
    strokes: 12,
  },
  {
    id: 'k-057-ie',
    kanji: '家',
    group: 'ch11-15',
    chapter: 11,
    meaning: { en: 'House / Home / Family', es: 'Casa / Hogar / Familia' },
    onyomi: ['カ', 'ケ'],
    kunyomi: ['いえ', 'うち'],
    primaryReading: 'いえ / うち / か',
    examples: [
      {
        jp: { ruby: '家族[かぞく]', kana: 'かぞく', romaji: 'kazoku' },
        meaning: { en: 'Family', es: 'Familia' },
      },
      {
        jp: { ruby: '家[いえ]', kana: 'いえ', romaji: 'ie' },
        meaning: { en: 'House / Home', es: 'Casa' },
      },
    ],
    hint: {
      en: 'A cozy roof (宀) sheltering a livestock pig (豕)—in ancient times, a roof plus food meant home!',
      es: 'Un techo (宀) que resguarda un cerdito (豕): en la antigüedad, techo y comida eran sinónimo de hogar.',
    },
    strokes: 10,
  },
  {
    id: 'k-058-otoko',
    kanji: '男',
    group: 'ch11-15',
    chapter: 11,
    meaning: { en: 'Man / Male', es: 'Hombre / Varón' },
    onyomi: ['ダン', 'ナン'],
    kunyomi: ['おとこ'],
    primaryReading: 'おとこ / だん',
    examples: [
      {
        jp: { ruby: '男[おとこ]の人[ひと]', kana: 'おとこのひと', romaji: 'otoko no hito' },
        meaning: { en: 'Man', es: 'Hombre' },
      },
      {
        jp: { ruby: '男性[だんせい]', kana: 'だんせい', romaji: 'dansei' },
        meaning: { en: 'Male / Men', es: 'Masculino / Hombres' },
      },
    ],
    hint: {
      en: 'Rice paddy field (田) above strength (力)—traditional picture of working the fields.',
      es: 'Un campo de arroz (田) sobre la fuerza (力): trabajar el campo con energía.',
    },
    strokes: 7,
  },
  {
    id: 'k-059-onna',
    kanji: '女',
    group: 'ch11-15',
    chapter: 11,
    meaning: { en: 'Woman / Female', es: 'Mujer' },
    onyomi: ['ジョ', 'ニョ'],
    kunyomi: ['おんな'],
    primaryReading: 'おんな / じょ',
    examples: [
      {
        jp: { ruby: '女[おんな]の人[ひと]', kana: 'おんなのひと', romaji: 'onna no hito' },
        meaning: { en: 'Woman', es: 'Mujer' },
      },
      {
        jp: { ruby: '女性[じょせい]', kana: 'じょせい', romaji: 'josei' },
        meaning: { en: 'Female / Women', es: 'Femenino / Mujeres' },
      },
    ],
    hint: {
      en: 'A graceful seated silhouette drawn with three flowing strokes.',
      es: 'Una silueta estilizada sentada, dibujada con tres trazos fluidos.',
    },
    strokes: 3,
  },
  {
    id: 'k-060-ko',
    kanji: '子',
    group: 'ch11-15',
    chapter: 11,
    meaning: { en: 'Child', es: 'Niño / Hijo' },
    onyomi: ['シ', 'ス'],
    kunyomi: ['こ'],
    primaryReading: 'こ',
    examples: [
      {
        jp: { ruby: '子[こ]ども', kana: 'こども', romaji: 'kodomo' },
        meaning: { en: 'Child / Children', es: 'Niño / Chicos' },
      },
      {
        jp: { ruby: 'お菓子[かし]', kana: 'おかし', romaji: 'okashi' },
        meaning: { en: 'Sweets / Snacks', es: 'Golosinas / Bocaditos dulces' },
      },
    ],
    hint: {
      en: 'A small child with arms stretched wide out to both sides.',
      es: 'Un nene chiquito con los dos brazos abiertos hacia los costados.',
    },
    strokes: 3,
  },
  {
    id: 'k-061-ten',
    kanji: '天',
    group: 'ch11-15',
    chapter: 12,
    meaning: { en: 'Heaven / Sky', es: 'Cielo / Firmamento' },
    onyomi: ['テン'],
    kunyomi: ['あま', 'あめ'],
    primaryReading: 'てん',
    examples: [
      {
        jp: { ruby: '天気[てんき]', kana: 'てんき', romaji: 'tenki' },
        meaning: { en: 'Weather', es: 'Clima / Tiempo' },
      },
      {
        jp: { ruby: '天[てん]ぷら', kana: 'てんぷら', romaji: 'tenpura' },
        meaning: { en: 'Tempura', es: 'Tempura' },
      },
    ],
    hint: {
      en: 'A line (一) above big (大)—the vast sky stretching above everything on earth.',
      es: 'Una línea (一) por encima de grande (大): el cielo infinito sobre nuestras cabezas.',
    },
    strokes: 4,
  },
  {
    id: 'k-062-ki',
    kanji: '気',
    group: 'ch11-15',
    chapter: 12,
    meaning: { en: 'Spirit / Air / Mood', es: 'Espíritu / Aire / Ánimo' },
    onyomi: ['キ', 'ケ'],
    kunyomi: [],
    primaryReading: 'き',
    examples: [
      {
        jp: { ruby: '元気[げんき]', kana: 'げんき', romaji: 'genki' },
        meaning: { en: 'Healthy / Energetic', es: 'Con energía / Bien de salud' },
      },
      {
        jp: { ruby: '天気[てんき]', kana: 'てんき', romaji: 'tenki' },
        meaning: { en: 'Weather', es: 'Clima' },
      },
    ],
    hint: {
      en: 'Rising steam wisps curving over a spark of energy (メ)—vital air and spirit.',
      es: 'Vapor que sube en ondas sobre una chispa de energía (メ): ánimo y aire.',
    },
    strokes: 6,
  },
  {
    id: 'k-063-ame',
    kanji: '雨',
    group: 'ch11-15',
    chapter: 12,
    meaning: { en: 'Rain', es: 'Lluvia' },
    onyomi: ['ウ'],
    kunyomi: ['あめ', 'あま-'],
    primaryReading: 'あめ',
    examples: [
      {
        jp: { ruby: '雨[あめ]', kana: 'あめ', romaji: 'ame' },
        meaning: { en: 'Rain', es: 'Lluvia' },
      },
      {
        jp: { ruby: '大雨[おおあめ]', kana: 'おおあめ', romaji: 'ooame' },
        meaning: { en: 'Heavy rain', es: 'Lluvia fuerte' },
      },
    ],
    hint: {
      en: 'Four raindrops falling straight down inside a window frame under a cloud!',
      es: 'Cuatro gotitas de lluvia cayendo detrás de una ventana bajo una nube.',
    },
    strokes: 8,
  },
  {
    id: 'k-064-hana',
    kanji: '花',
    group: 'ch11-15',
    chapter: 12,
    meaning: { en: 'Flower', es: 'Flor' },
    onyomi: ['カ'],
    kunyomi: ['はな'],
    primaryReading: 'はな',
    examples: [
      {
        jp: { ruby: 'お花見[はなみ]', kana: 'おはなみ', romaji: 'ohanami' },
        meaning: { en: 'Cherry-blossom viewing', es: 'Contemplación de los cerezos en flor' },
      },
      {
        jp: { ruby: '花火[はなび]', kana: 'はなび', romaji: 'hanabi' },
        meaning: { en: 'Fireworks', es: 'Fuegos artificiales' },
      },
    ],
    hint: {
      en: 'Grass/plant radical (艹) on top + transform (化) below—buds transforming into flowers!',
      es: 'El radical de planta (艹) arriba + transformar (化) abajo: un brote que se vuelve flor.',
    },
    strokes: 7,
  },
  {
    id: 'k-065-yama',
    kanji: '山',
    group: 'ch11-15',
    chapter: 12,
    meaning: { en: 'Mountain', es: 'Montaña' },
    onyomi: ['サン'],
    kunyomi: ['やま'],
    primaryReading: 'やま / さん',
    examples: [
      {
        jp: { ruby: '富士山[ふじさん]', kana: 'ふじさん', romaji: 'Fujisan' },
        meaning: { en: 'Mount Fuji', es: 'Monte Fuji' },
      },
      {
        jp: { ruby: '山[やま]', kana: 'やま', romaji: 'yama' },
        meaning: { en: 'Mountain', es: 'Montaña' },
      },
    ],
    hint: {
      en: 'Three mountain peaks lined up on the horizon, with the tallest peak right in the center.',
      es: 'Tres picos de montaña recortados en el horizonte, con el más alto al medio.',
    },
    strokes: 3,
  },
  {
    id: 'k-066-ba',
    kanji: '場',
    group: 'ch11-15',
    chapter: 13,
    meaning: { en: 'Place / Spot / Ground', es: 'Lugar / Espacio' },
    onyomi: ['ジョウ'],
    kunyomi: ['ば'],
    primaryReading: 'ば / じょう',
    examples: [
      {
        jp: { ruby: '場所[ばしょ]', kana: 'ばしょ', romaji: 'basho' },
        meaning: { en: 'Place / Location', es: 'Lugar / Ubicación' },
      },
      {
        jp: { ruby: '売[う]り場[ば]', kana: 'うりば', romaji: 'uriba' },
        meaning: { en: 'Sales counter / Department', es: 'Sección de ventas / Mostrador' },
      },
    ],
    hint: {
      en: 'Earth/ground (土) warmed by sunrays (昜)—an open sunlit gathering place.',
      es: 'Tierra (土) bañada por los rayos del sol (昜): un lugar abierto de encuentro.',
    },
    strokes: 12,
  },
  {
    id: 'k-067-tokoro',
    kanji: '所',
    group: 'ch11-15',
    chapter: 13,
    meaning: { en: 'Place / Spot / Address', es: 'Lugar / Sitio' },
    onyomi: ['ショ'],
    kunyomi: ['ところ'],
    primaryReading: 'ところ / しょ',
    examples: [
      {
        jp: { ruby: '場所[ばしょ]', kana: 'ばしょ', romaji: 'basho' },
        meaning: { en: 'Place / Location', es: 'Lugar' },
      },
      {
        jp: { ruby: '台所[だいどころ]', kana: 'だいどころ', romaji: 'daidokoro' },
        meaning: { en: 'Kitchen', es: 'Cocina' },
      },
    ],
    hint: {
      en: 'A doorway (戸) carved with an axe (斤)—building your own specific place.',
      es: 'Una puerta (戸) tallada con un hacha (斤): armar un sitio o lugar propio.',
    },
    strokes: 8,
  },
  {
    id: 'k-068-kou',
    kanji: '公',
    group: 'ch11-15',
    chapter: 13,
    meaning: { en: 'Public / Official', es: 'Público / Oficial' },
    onyomi: ['コウ'],
    kunyomi: ['おおやけ'],
    primaryReading: 'こう',
    examples: [
      {
        jp: { ruby: '公園[こうえん]', kana: 'こうえん', romaji: 'kouen' },
        meaning: { en: 'Park', es: 'Parque' },
      },
      {
        jp: { ruby: '公衆電話[こうしゅうでんわ]', kana: 'こうしゅうでんわ', romaji: 'koushuu denwa' },
        meaning: { en: 'Public payphone', es: 'Teléfono público' },
      },
    ],
    hint: {
      en: 'Dividing (八) private self (ム) openly—shared with the whole public.',
      es: 'Abrir (八) lo propio (ム) para compartirlo con toda la comunidad: público.',
    },
    strokes: 4,
  },
  {
    id: 'k-069-en',
    kanji: '園',
    group: 'ch11-15',
    chapter: 13,
    meaning: { en: 'Park / Garden', es: 'Parque / Jardín' },
    onyomi: ['エン'],
    kunyomi: ['その'],
    primaryReading: 'えん',
    examples: [
      {
        jp: { ruby: '公園[こうえん]', kana: 'こうえん', romaji: 'kouen' },
        meaning: { en: 'Park', es: 'Parque' },
      },
      {
        jp: { ruby: '動物園[どうぶつえん]', kana: 'どうぶつえん', romaji: 'doubutsuen' },
        meaning: { en: 'Zoo', es: 'Zoológico' },
      },
    ],
    hint: {
      en: 'A fenced enclosure (囗) protecting soil (土) and greenery—a peaceful public garden.',
      es: 'Un cerco perimetral (囗) que cuida la tierra (土) y las plantas: un parque o jardín.',
    },
    strokes: 13,
  },
  {
    id: 'k-070-sora',
    kanji: '空',
    group: 'ch11-15',
    chapter: 13,
    meaning: { en: 'Sky / Air / Empty', es: 'Cielo / Aire / Vacío' },
    onyomi: ['クウ'],
    kunyomi: ['そら', 'あ.く', 'から'],
    primaryReading: 'そら / くう',
    examples: [
      {
        jp: { ruby: '空港[くうこう]', kana: 'くうこう', romaji: 'kuukou' },
        meaning: { en: 'Airport', es: 'Aeropuerto' },
      },
      {
        jp: { ruby: '青空[あおぞら]', kana: 'あおぞら', romaji: 'aozora' },
        meaning: { en: 'Blue sky', es: 'Cielo azul' },
      },
    ],
    hint: {
      en: 'A wide open dome (穴) above craftsmanship (工)—the open sky and empty space.',
      es: 'Una bóveda abierta (穴) encima de un pilar (工): el cielo despejado y lo vacío.',
    },
    strokes: 8,
  },
  {
    id: 'k-071-minato',
    kanji: '港',
    group: 'ch11-15',
    chapter: 13,
    meaning: { en: 'Harbor / Port', es: 'Puerto' },
    onyomi: ['コウ'],
    kunyomi: ['みなと'],
    primaryReading: 'みなと / こう',
    examples: [
      {
        jp: { ruby: '空港[くうこう]', kana: 'くうこう', romaji: 'kuukou' },
        meaning: { en: 'Airport', es: 'Aeropuerto' },
      },
      {
        jp: { ruby: '港[みなと]', kana: 'みなと', romaji: 'minato' },
        meaning: { en: 'Harbor / Seaport', es: 'Puerto marítimo' },
      },
    ],
    hint: {
      en: 'Water drops (氵) on the left + lanes where ships dock together—both seaports and airports (空港)!',
      es: 'Gotas de agua (氵) a la izquierda donde confluyen los barcos: puerto marítimo o aeropuerto (空港).',
    },
    strokes: 12,
  },
  {
    id: 'k-072-furu',
    kanji: '降',
    group: 'ch11-15',
    chapter: 14,
    meaning: { en: 'Fall (rain/snow) / Get off', es: 'Caer (lluvia/nieve) / Bajar' },
    onyomi: ['コウ'],
    kunyomi: ['ふ.る', 'お.りる'],
    primaryReading: 'ふる / おりる',
    examples: [
      {
        jp: { ruby: '雨[あめ]が 降[ふ]ります', kana: 'あめが ふります', romaji: 'ame ga furimasu' },
        meaning: { en: 'It rains', es: 'Llueve' },
      },
      {
        jp: { ruby: '電車[でんしゃ]を 降[お]ります', kana: 'でんしゃを おります', romaji: 'densha o orimasu' },
        meaning: { en: 'To get off the train', es: 'Bajarse del tren' },
      },
    ],
    hint: {
      en: 'A hillside (阝) on the left with footsteps stepping downward—rain falling or stepping off a train!',
      es: 'Una colina (阝) a la izquierda con pasos descendiendo: lluvia que cae o bajar del tren.',
    },
    strokes: 10,
  },
  {
    id: 'k-073-den',
    kanji: '電',
    group: 'ch11-15',
    chapter: 14,
    meaning: { en: 'Electricity', es: 'Electricidad' },
    onyomi: ['デン'],
    kunyomi: [],
    primaryReading: 'でん',
    examples: [
      {
        jp: { ruby: '電車[でんしゃ]', kana: 'でんしゃ', romaji: 'densha' },
        meaning: { en: 'Train', es: 'Tren eléctrico' },
      },
      {
        jp: { ruby: '電気[でんき]', kana: 'でんき', romaji: 'denki' },
        meaning: { en: 'Electricity / Light', es: 'Electricidad / Luz' },
      },
    ],
    hint: {
      en: 'Rain cloud (雨) on top with a jagged lightning bolt streaking down below—electricity!',
      es: 'Una nube de lluvia (雨) arriba y un rayo zigzagueando abajo: electricidad.',
    },
    strokes: 13,
  },
  {
    id: 'k-074-kuruma',
    kanji: '車',
    group: 'ch11-15',
    chapter: 14,
    meaning: { en: 'Car / Vehicle / Wheel', es: 'Auto / Vehículo / Rueda' },
    onyomi: ['シャ'],
    kunyomi: ['くるま'],
    primaryReading: 'くるま / しゃ',
    examples: [
      {
        jp: { ruby: '車[くるま]', kana: 'くるま', romaji: 'kuruma' },
        meaning: { en: 'Car', es: 'Auto' },
      },
      {
        jp: { ruby: '自転車[じてんしゃ]', kana: 'じてんしゃ', romaji: 'jitensha' },
        meaning: { en: 'Bicycle', es: 'Bicicleta' },
      },
    ],
    hint: {
      en: 'Top-down view of a cart with two wheels connected by a straight axle.',
      es: 'Vista desde arriba de un carro con dos ruedas unidas por un eje central.',
    },
    strokes: 7,
  },
  {
    id: 'k-075-eki',
    kanji: '駅',
    group: 'ch11-15',
    chapter: 14,
    meaning: { en: 'Train station', es: 'Estación de tren' },
    onyomi: ['エキ'],
    kunyomi: [],
    primaryReading: 'えき',
    examples: [
      {
        jp: { ruby: '駅[えき]', kana: 'えき', romaji: 'eki' },
        meaning: { en: 'Train station', es: 'Estación de tren' },
      },
      {
        jp: { ruby: '東京駅[とうきょうえき]', kana: 'とうきょうえき', romaji: 'Toukyou eki' },
        meaning: { en: 'Tokyo Station', es: 'Estación de Tokio' },
      },
    ],
    hint: {
      en: 'A horse (馬) on the left + a measuring relay post (尺)—ancient post-horse stations became modern train stations!',
      es: 'Un caballo (馬) a la izquierda junto a un puesto de posta (尺): las antiguas postas hoy son estaciones de tren.',
    },
    strokes: 14,
  },

  // ===================== CH. 16–25 (25) =====================
  {
    id: 'k-076-deru',
    kanji: '出',
    group: 'ch16-25',
    chapter: 16,
    meaning: { en: 'Exit / Go out / Leave', es: 'Salir / Salida' },
    onyomi: ['シュツ'],
    kunyomi: ['で.る', 'だ.す'],
    primaryReading: 'でる / だす',
    examples: [
      {
        jp: { ruby: '出口[でぐち]', kana: 'でぐち', romaji: 'deguchi' },
        meaning: { en: 'Exit', es: 'Salida' },
      },
      {
        jp: { ruby: '出[で]かけます', kana: 'でかけます', romaji: 'dekakemasu' },
        meaning: { en: 'To go out', es: 'Salir de casa' },
      },
    ],
    hint: {
      en: 'Two mountain peaks (山) stacked as a sprout pushing out—spot 出口 on every station sign!',
      es: 'Dos picos (山) uno sobre otro saliendo hacia afuera: ¡vas a ver 出口 en todas las estaciones!',
    },
    strokes: 5,
  },
  {
    id: 'k-077-hairu',
    kanji: '入',
    group: 'ch16-25',
    chapter: 16,
    meaning: { en: 'Enter / Put in', es: 'Entrar / Meter' },
    onyomi: ['ニュウ'],
    kunyomi: ['はい.る', 'い.れる'],
    primaryReading: 'はいる / いれる',
    examples: [
      {
        jp: { ruby: '入口[いりぐち]', kana: 'いりぐち', romaji: 'iriguchi' },
        meaning: { en: 'Entrance', es: 'Entrada' },
      },
      {
        jp: { ruby: '入[はい]ります', kana: 'はいります', romaji: 'hairimasu' },
        meaning: { en: 'To enter', es: 'Entrar' },
      },
    ],
    hint: {
      en: 'Like 人 (person) flipped—notice the longer right stroke leaning over like a doorway to walk into!',
      es: 'Parecido a 人 pero al revés: el trazo derecho es más alto, como un arco por donde se entra.',
    },
    strokes: 2,
  },
  {
    id: 'k-078-migi',
    kanji: '右',
    group: 'ch16-25',
    chapter: 16,
    meaning: { en: 'Right (direction)', es: 'Derecha' },
    onyomi: ['ウ', 'ユウ'],
    kunyomi: ['みぎ'],
    primaryReading: 'みぎ',
    examples: [
      {
        jp: { ruby: '右[みぎ]', kana: 'みぎ', romaji: 'migi' },
        meaning: { en: 'Right', es: 'Derecha' },
      },
      {
        jp: { ruby: '右手[みぎて]', kana: 'みぎて', romaji: 'migite' },
        meaning: { en: 'Right hand', es: 'Mano derecha' },
      },
    ],
    hint: {
      en: 'A hand (ナ) feeding a mouth (口)—most people eat with their RIGHT hand!',
      es: 'Una mano (ナ) acercándose a una boca (口): la mayoría come con la mano derecha.',
    },
    strokes: 5,
  },
  {
    id: 'k-079-hidari',
    kanji: '左',
    group: 'ch16-25',
    chapter: 16,
    meaning: { en: 'Left (direction)', es: 'Izquierda' },
    onyomi: ['サ'],
    kunyomi: ['ひだり'],
    primaryReading: 'ひだり',
    examples: [
      {
        jp: { ruby: '左[ひだり]', kana: 'ひだり', romaji: 'hidari' },
        meaning: { en: 'Left', es: 'Izquierda' },
      },
      {
        jp: { ruby: '左手[ひだりて]', kana: 'ひだりて', romaji: 'hidarite' },
        meaning: { en: 'Left hand', es: 'Mano izquierda' },
      },
    ],
    hint: {
      en: 'A hand (ナ) holding a craft tool (工, which looks like an "I")—remember 工 for Left!',
      es: 'Una mano (ナ) sosteniendo una herramienta (工, que parece una "I"): ¡"I" de Izquierda!',
    },
    strokes: 5,
  },
  {
    id: 'k-080-nagai',
    kanji: '長',
    group: 'ch16-25',
    chapter: 16,
    meaning: { en: 'Long / Leader', es: 'Largo / Jefe' },
    onyomi: ['チョウ'],
    kunyomi: ['なが.い'],
    primaryReading: 'ながい / ちょう',
    examples: [
      {
        jp: { ruby: '長[なが]い', kana: 'ながい', romaji: 'nagai' },
        meaning: { en: 'Long', es: 'Largo' },
      },
      {
        jp: { ruby: '社長[しゃちょう]', kana: 'しゃちょう', romaji: 'shachou' },
        meaning: { en: 'Company president', es: 'Presidente de la empresa' },
      },
    ],
    hint: {
      en: 'Flowing long hair streaming in the breeze—also used for respected elders and leaders.',
      es: 'Cabello largo ondeando al viento; también señala a un jefe o líder.',
    },
    strokes: 8,
  },
  {
    id: 'k-081-karada',
    kanji: '体',
    group: 'ch16-25',
    chapter: 17,
    meaning: { en: 'Body', es: 'Cuerpo' },
    onyomi: ['タイ'],
    kunyomi: ['からだ'],
    primaryReading: 'からだ / たい',
    examples: [
      {
        jp: { ruby: '体[からだ]', kana: 'からだ', romaji: 'karada' },
        meaning: { en: 'Body', es: 'Cuerpo' },
      },
      {
        jp: { ruby: '大切[たいせつ]な 体[からだ]', kana: 'たいせつな からだ', romaji: 'taisetsu na karada' },
        meaning: { en: 'Precious health / body', es: 'Cuerpo valioso / Salud' },
      },
    ],
    hint: {
      en: 'A person (亻) + root/foundation (本)—your body is your core foundation!',
      es: 'Una persona (亻) junto a origen/base (本): tu cuerpo es la base de todo.',
    },
    strokes: 7,
  },
  {
    id: 'k-082-byou',
    kanji: '病',
    group: 'ch16-25',
    chapter: 17,
    meaning: { en: 'Illness / Sick', es: 'Enfermedad' },
    onyomi: ['ビョウ'],
    kunyomi: ['や.む', 'やまい'],
    primaryReading: 'びょう',
    examples: [
      {
        jp: { ruby: '病気[びょうき]', kana: 'びょうき', romaji: 'byouki' },
        meaning: { en: 'Illness / Sickness', es: 'Enfermedad' },
      },
      {
        jp: { ruby: '病院[びょういん]', kana: 'びょういん', romaji: 'byouin' },
        meaning: { en: 'Hospital', es: 'Hospital' },
      },
    ],
    hint: {
      en: 'The sickness roof radical (疒) sheltering someone resting in bed with a fever.',
      es: 'El radical de enfermedad (疒) cubriendo a alguien que hace reposo en cama.',
    },
    strokes: 10,
  },
  {
    id: 'k-083-in',
    kanji: '院',
    group: 'ch16-25',
    chapter: 17,
    meaning: { en: 'Institution / Building', es: 'Institución / Clínica' },
    onyomi: ['イン'],
    kunyomi: [],
    primaryReading: 'いん',
    examples: [
      {
        jp: { ruby: '病院[びょういん]', kana: 'びょういん', romaji: 'byouin' },
        meaning: { en: 'Hospital', es: 'Hospital' },
      },
      {
        jp: { ruby: '大学院[だいがくいん]', kana: 'だいがくいん', romaji: 'daigakuin' },
        meaning: { en: 'Graduate school', es: 'Posgrado universitario' },
      },
    ],
    hint: {
      en: 'A walled courtyard (阝) with a complete building (完) inside—an institution.',
      es: 'Un muro (阝) junto a un edificio completo (完): una institución como un hospital.',
    },
    strokes: 10,
  },
  {
    id: 'k-084-kusuri',
    kanji: '薬',
    group: 'ch16-25',
    chapter: 17,
    meaning: { en: 'Medicine', es: 'Remedio / Medicina' },
    onyomi: ['ヤク'],
    kunyomi: ['くすり'],
    primaryReading: 'くすり / やく',
    examples: [
      {
        jp: { ruby: '薬[くすり]', kana: 'くすり', romaji: 'kusuri' },
        meaning: { en: 'Medicine', es: 'Remedio / Medicamento' },
      },
      {
        jp: { ruby: '薬局[やっきょく]', kana: 'やっきょく', romaji: 'yakkyoku' },
        meaning: { en: 'Pharmacy / Drugstore', es: 'Farmacia' },
      },
    ],
    hint: {
      en: 'Herbs/plants (艹) on top of comfort/relief (楽)—herbal medicine makes you feel better!',
      es: 'Hierbas (艹) encima de alivio/bienestar (楽): el remedio que te hace sentir bien.',
    },
    strokes: 16,
  },
  {
    id: 'k-085-te',
    kanji: '手',
    group: 'ch16-25',
    chapter: 17,
    meaning: { en: 'Hand', es: 'Mano' },
    onyomi: ['シュ'],
    kunyomi: ['て'],
    primaryReading: 'て',
    examples: [
      {
        jp: { ruby: '手紙[てがみ]', kana: 'てがみ', romaji: 'tegami' },
        meaning: { en: 'Letter', es: 'Carta' },
      },
      {
        jp: { ruby: 'お手洗[てあら]い', kana: 'おてあらい', romaji: 'otearai' },
        meaning: { en: 'Restroom / Washroom', es: 'Baño / Tocador' },
      },
    ],
    hint: {
      en: 'Fingers splayed horizontally across a palm and wrist.',
      es: 'Los dedos extendidos en horizontal atravesados por la palma y la muñeca.',
    },
    strokes: 4,
  },
  {
    id: 'k-086-me',
    kanji: '目',
    group: 'ch16-25',
    chapter: 17,
    meaning: { en: 'Eye', es: 'Ojo' },
    onyomi: ['モク'],
    kunyomi: ['め'],
    primaryReading: 'め',
    examples: [
      {
        jp: { ruby: '目[め]', kana: 'め', romaji: 'me' },
        meaning: { en: 'Eye', es: 'Ojo' },
      },
      {
        jp: { ruby: '一番目[いちばんめ]', kana: 'いちばんめ', romaji: 'ichibanme' },
        meaning: { en: 'First (in order)', es: 'Primero (en orden)' },
      },
    ],
    hint: {
      en: 'An eye turned upright with two lines marking the pupil in the middle.',
      es: 'Un ojo puesto en vertical con dos rayitas adentro marcando la pupila.',
    },
    strokes: 5,
  },
  {
    id: 'k-087-kuchi',
    kanji: '口',
    group: 'ch16-25',
    chapter: 17,
    meaning: { en: 'Mouth / Opening', es: 'Boca / Abertura' },
    onyomi: ['コウ', 'ク'],
    kunyomi: ['くち'],
    primaryReading: 'くち / ぐち',
    examples: [
      {
        jp: { ruby: '北口[きたぐち]', kana: 'きたぐち', romaji: 'kitaguchi' },
        meaning: { en: 'North exit (station)', es: 'Salida norte (estación)' },
      },
      {
        jp: { ruby: '口[くち]', kana: 'くち', romaji: 'kuchi' },
        meaning: { en: 'Mouth', es: 'Boca' },
      },
    ],
    hint: {
      en: 'A wide open square mouth—also used for station entrances (入口) and exits (出口)!',
      es: 'Una boca abierta en forma de cuadrado; también indica entradas (入口) y salidas (出口).',
    },
    strokes: 3,
  },
  {
    id: 'k-088-oto',
    kanji: '音',
    group: 'ch16-25',
    chapter: 18,
    meaning: { en: 'Sound', es: 'Sonido' },
    onyomi: ['オン', 'イン'],
    kunyomi: ['おと', 'ね'],
    primaryReading: 'おと / おん',
    examples: [
      {
        jp: { ruby: '音楽[おんがく]', kana: 'おんがく', romaji: 'ongaku' },
        meaning: { en: 'Music', es: 'Música' },
      },
      {
        jp: { ruby: '音[おと]', kana: 'おと', romaji: 'oto' },
        meaning: { en: 'Sound / Noise', es: 'Sonido' },
      },
    ],
    hint: {
      en: 'Standing (立) over a speaker box (日)—vibrating sound waves!',
      es: 'Parado (立) encima de una caja de resonancia (日): el sonido que vibra.',
    },
    strokes: 9,
  },
  {
    id: 'k-089-tanoshii',
    kanji: '楽',
    group: 'ch16-25',
    chapter: 18,
    meaning: { en: 'Fun / Music / Comfort', es: 'Divertido / Música / Cómodo' },
    onyomi: ['ガク', 'ラク'],
    kunyomi: ['たの.しい'],
    primaryReading: 'たのしい / がく',
    examples: [
      {
        jp: { ruby: '楽[たの]しい', kana: 'たのしい', romaji: 'tanoshii' },
        meaning: { en: 'Fun / Enjoyable', es: 'Divertido / Entretenido' },
      },
      {
        jp: { ruby: '音楽[おんがく]', kana: 'おんがく', romaji: 'ongaku' },
        meaning: { en: 'Music', es: 'Música' },
      },
    ],
    hint: {
      en: 'A white drum (白) flanked by chimes perched on a wooden stand (木)—pure music and fun!',
      es: 'Un tambor blanco (白) con campanitas sobre un soporte de madera (木): música y alegría.',
    },
    strokes: 13,
  },
  {
    id: 'k-090-sha',
    kanji: '写',
    group: 'ch16-25',
    chapter: 18,
    meaning: { en: 'Copy / Photograph', es: 'Copiar / Fotografiar' },
    onyomi: ['シャ'],
    kunyomi: ['うつ.す'],
    primaryReading: 'しゃ / うつす',
    examples: [
      {
        jp: { ruby: '写真[しゃしん]', kana: 'しゃしん', romaji: 'shashin' },
        meaning: { en: 'Photograph', es: 'Foto' },
      },
      {
        jp: { ruby: '写[うつ]します', kana: 'うつします', romaji: 'utsushimasu' },
        meaning: { en: 'To copy / photograph', es: 'Copiar / Fotografiar' },
      },
    ],
    hint: {
      en: 'A camera cover (冖) capturing an image cleanly in five strokes.',
      es: 'Una tapa de cámara (冖) capturando una imagen nítida en cinco trazos.',
    },
    strokes: 5,
  },
  {
    id: 'k-091-shin',
    kanji: '真',
    group: 'ch16-25',
    chapter: 18,
    meaning: { en: 'True / Real', es: 'Verdadero / Real' },
    onyomi: ['シン'],
    kunyomi: ['ま'],
    primaryReading: 'しん / ま',
    examples: [
      {
        jp: { ruby: '写真[しゃしん]', kana: 'しゃしん', romaji: 'shashin' },
        meaning: { en: 'Photograph ("copy of truth")', es: 'Foto ("copia de la verdad")' },
      },
      {
        jp: { ruby: '真[ま]っすぐ', kana: 'まっすぐ', romaji: 'massugu' },
        meaning: { en: 'Straight ahead', es: 'Derecho / Recto' },
      },
    ],
    hint: {
      en: 'An eye (目) standing squarely on a stand under ten (十)—seeing the exact truth!',
      es: 'Un ojo (目) firme sobre un soporte bajo un diez (十): ver la verdad tal cual es.',
    },
    strokes: 10,
  },
  {
    id: 'k-092-michi',
    kanji: '道',
    group: 'ch16-25',
    chapter: 18,
    meaning: { en: 'Road / Way / Path', es: 'Camino / Calle / Vía' },
    onyomi: ['ドウ'],
    kunyomi: ['みち'],
    primaryReading: 'みち / どう',
    examples: [
      {
        jp: { ruby: '道[みち]', kana: 'みち', romaji: 'michi' },
        meaning: { en: 'Road / Street / Way', es: 'Camino / Calle' },
      },
      {
        jp: { ruby: '茶道[さどう]', kana: 'さどう', romaji: 'sadou' },
        meaning: { en: 'Japanese tea ceremony', es: 'Ceremonia del té' },
      },
    ],
    hint: {
      en: 'A head (首) moving forward along a winding road (辶)—following your way.',
      es: 'Una cabeza (首) avanzando por un sendero (辶): seguir un camino o disciplina.',
    },
    strokes: 12,
  },
  {
    id: 'k-093-mise',
    kanji: '店',
    group: 'ch16-25',
    chapter: 19,
    meaning: { en: 'Shop / Store', es: 'Negocio / Local / Tienda' },
    onyomi: ['テン'],
    kunyomi: ['みせ'],
    primaryReading: 'みせ / てん',
    examples: [
      {
        jp: { ruby: 'お店[みせ]', kana: 'おみせ', romaji: 'omise' },
        meaning: { en: 'Shop / Store', es: 'Local / Tienda' },
      },
      {
        jp: { ruby: '喫茶店[きっさてん]', kana: 'きっさてん', romaji: 'kissaten' },
        meaning: { en: 'Coffee shop / Cafe', es: 'Cafetería tradicional' },
      },
    ],
    hint: {
      en: 'A welcoming storefront awning (广) over a display counter (占).',
      es: 'Un toldo de fachada (广) cubriendo un mostrador (占): un local comercial.',
    },
    strokes: 8,
  },
  {
    id: 'k-094-tabi',
    kanji: '旅',
    group: 'ch16-25',
    chapter: 19,
    meaning: { en: 'Travel / Trip', es: 'Viaje' },
    onyomi: ['リョ'],
    kunyomi: ['たび'],
    primaryReading: 'りょ / たび',
    examples: [
      {
        jp: { ruby: '旅行[りょこう]', kana: 'りょこう', romaji: 'ryokou' },
        meaning: { en: 'Trip / Travel', es: 'Viaje' },
      },
      {
        jp: { ruby: '旅館[りょかん]', kana: 'りょかん', romaji: 'ryokan' },
        meaning: { en: 'Traditional Japanese inn', es: 'Posada tradicional japonesa' },
      },
    ],
    hint: {
      en: 'Travelers marching together under a waving tour flag (方)—setting out on a journey!',
      es: 'Viajeros avanzando juntos detrás de una bandera de guía (方): salir de viaje.',
    },
    strokes: 10,
  },
  {
    id: 'k-095-mono',
    kanji: '物',
    group: 'ch16-25',
    chapter: 19,
    meaning: { en: 'Thing / Object', es: 'Cosa / Objeto' },
    onyomi: ['ブツ', 'モツ'],
    kunyomi: ['もの'],
    primaryReading: 'もの / ぶつ',
    examples: [
      {
        jp: { ruby: '買[か]い物[もの]', kana: 'かいもの', romaji: 'kaimono' },
        meaning: { en: 'Shopping', es: 'Compras' },
      },
      {
        jp: { ruby: '荷物[にもつ]', kana: 'にもつ', romaji: 'nimotsu' },
        meaning: { en: 'Luggage / Baggage', es: 'Equipaje / Valijas' },
      },
    ],
    hint: {
      en: 'A cow (牛) on the left—back in ancient markets, livestock was the prime unit of valuable goods.',
      es: 'Una vaca (牛) a la izquierda: antiguamente el ganado simbolizaba los bienes y objetos de valor.',
    },
    strokes: 8,
  },
  {
    id: 'k-096-koto',
    kanji: '事',
    group: 'ch16-25',
    chapter: 20,
    meaning: { en: 'Thing (abstract) / Work / Matter', es: 'Asunto / Trabajo / Cosa abstracta' },
    onyomi: ['ジ'],
    kunyomi: ['こと'],
    primaryReading: 'こと / じ',
    examples: [
      {
        jp: { ruby: '仕事[しごと]', kana: 'しごと', romaji: 'shigoto' },
        meaning: { en: 'Work / Job', es: 'Trabajo / Empleo' },
      },
      {
        jp: { ruby: '食事[しょくじ]', kana: 'しょくじ', romaji: 'shokuji' },
        meaning: { en: 'Meal', es: 'Comida' },
      },
    ],
    hint: {
      en: 'A hand holding a brush recording important affairs and tasks.',
      es: 'Una mano sosteniendo un pincel para anotar asuntos y tareas importantes.',
    },
    strokes: 8,
  },
  {
    id: 'k-097-iu',
    kanji: '言',
    group: 'ch16-25',
    chapter: 21,
    meaning: { en: 'Say / Word', es: 'Decir / Palabra' },
    onyomi: ['ゲン', 'ゴン'],
    kunyomi: ['い.う', 'こと'],
    primaryReading: 'いう / いいます',
    examples: [
      {
        jp: { ruby: '言[い]います', kana: 'いいます', romaji: 'iimasu' },
        meaning: { en: 'To say', es: 'Decir' },
      },
      {
        jp: { ruby: '言葉[ことば]', kana: 'ことば', romaji: 'kotoba' },
        meaning: { en: 'Word / Language', es: 'Palabra / Idioma' },
      },
    ],
    hint: {
      en: 'Sound waves rising upward out of a speaking mouth (口)!',
      es: 'Ondas de voz saliendo hacia arriba desde una boca (口) que habla.',
    },
    strokes: 7,
  },
  {
    id: 'k-098-omou',
    kanji: '思',
    group: 'ch16-25',
    chapter: 21,
    meaning: { en: 'Think / Feel', es: 'Pensar / Creer' },
    onyomi: ['シ'],
    kunyomi: ['おも.う'],
    primaryReading: 'おもう / おもいます',
    examples: [
      {
        jp: { ruby: '思[おも]います', kana: 'おもいます', romaji: 'omoimasu' },
        meaning: { en: 'To think', es: 'Pensar / Opinar' },
      },
      {
        jp: { ruby: '思[おも]い出[で]', kana: 'おもいで', romaji: 'omoide' },
        meaning: { en: 'Memory / Keepsake', es: 'Recuerdo' },
      },
    ],
    hint: {
      en: 'A brain/mind (田) resting right on top of a heart (心)—thinking with head and heart!',
      es: 'La mente (田) apoyada justo sobre el corazón (心): pensar y sentir.',
    },
    strokes: 9,
  },
  {
    id: 'k-099-shiru',
    kanji: '知',
    group: 'ch16-25',
    chapter: 21,
    meaning: { en: 'Know / Wisdom', es: 'Saber / Conocer' },
    onyomi: ['チ'],
    kunyomi: ['し.る'],
    primaryReading: 'しる / しっています',
    examples: [
      {
        jp: { ruby: '知[し]っています', kana: 'しっています', romaji: 'shitte imasu' },
        meaning: { en: 'To know', es: 'Saber / Conocer' },
      },
      {
        jp: { ruby: '知[し]り合[あ]い', kana: 'しりあい', romaji: 'shiriai' },
        meaning: { en: 'Acquaintance', es: 'Conocido' },
      },
    ],
    hint: {
      en: 'An arrow (矢) hitting the bullseye right beside a mouth (口)—speaking with sharp knowledge!',
      es: 'Una flecha (矢) certera junto a una boca (口): dar en el blanco con lo que sabés.',
    },
    strokes: 8,
  },
  {
    id: 'k-100-tsukuru',
    kanji: '作',
    group: 'ch16-25',
    chapter: 22,
    meaning: { en: 'Make / Create', es: 'Hacer / Crear / Preparar' },
    onyomi: ['サク', 'サ'],
    kunyomi: ['つく.る'],
    primaryReading: 'つくる / つくります',
    examples: [
      {
        jp: { ruby: '作[つく]ります', kana: 'つくります', romaji: 'tsukurimasu' },
        meaning: { en: 'To make / cook / build', es: 'Hacer / Preparar / Fabricar' },
      },
      {
        jp: { ruby: '作文[さくぶん]', kana: 'さくぶん', romaji: 'sakubun' },
        meaning: { en: 'Essay / Composition', es: 'Redacción / Ensayo' },
      },
    ],
    hint: {
      en: 'A craftsperson (亻) carving wooden notches on the right—making something by hand.',
      es: 'Un artesano (亻) tallando muescas con precisión: fabricar y crear.',
    },
    strokes: 7,
  },
];

/**
 * O(1) lookup map from single kanji character to its KanjiEntry,
 * used by the Kanji Hover/Click Inspector and script drills.
 */
export const KANJI_BY_CHAR: Record<string, KanjiEntry> = Object.fromEntries(
  KANJI_N5_ENTRIES.map((entry) => [entry.kanji, entry])
);
