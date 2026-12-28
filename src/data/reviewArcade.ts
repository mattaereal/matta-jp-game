import type {
  ArcadeDrill,
  ParticleBlitzItem,
  StemForgeEndingOption,
  StemForgeItem,
} from '../types/game';

export const REVIEW_ARCADE_DRILLS: ArcadeDrill[] = [
  // ============ CH. 1–3: Basics, Demonstratives, Places ============
  {
    id: 'arc-ch1',
    chapter: 1,
    category: 'ch1-3',
    grammarTag: {
      en: 'Ch. 1 · A は B じゃありません',
      es: 'Cap. 1 · A は B じゃありません',
    },
    contextBadge: { en: 'Ch. 1 · Introductions', es: 'Cap. 1 · Presentaciones' },
    prompt: {
      en: 'Say politely: "I am not a student."',
      es: 'Di de forma cortés: "No soy estudiante."',
    },
    tiles: [
      {
        id: 'watashi',
        jp: { ruby: 'わたし', kana: 'わたし', romaji: 'watashi' },
        role: 'noun',
        gloss: { en: 'I', es: 'yo' },
      },
      {
        id: 'wa',
        jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
        role: 'particle',
        gloss: { en: 'topic (wa)', es: 'tema (wa)' },
      },
      {
        id: 'gakusei',
        jp: { ruby: '学生[がくせい]', kana: 'がくせい', romaji: 'gakusei' },
        role: 'noun',
        gloss: { en: 'student', es: 'estudiante' },
      },
      {
        id: 'jaarimasen',
        jp: { ruby: 'じゃありません', kana: 'じゃありません', romaji: 'ja arimasen' },
        role: 'desire',
        gloss: { en: 'am not', es: 'no soy' },
      },
      {
        id: 'desu',
        jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
        role: 'desire',
        gloss: { en: 'am / is', es: 'soy / es' },
      },
      {
        id: 'ga',
        jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
        role: 'particle',
        gloss: { en: 'subject (ga)', es: 'sujeto (ga)' },
      },
    ],
    acceptedTileSequences: [['watashi', 'wa', 'gakusei', 'jaarimasen']],
    solution: {
      ruby: 'わたしは 学生[がくせい] じゃありません。',
      kana: 'わたしは がくせい じゃありません。',
      romaji: 'Watashi wa gakusei ja arimasen.',
    },
    extraAcceptedInputs: [
      'わたしはがくせいではありません',
      '私は学生ではありません',
      'watashi wa gakusei dewa arimasen',
    ],
    grammarNote: {
      en: 'Ch. 1 core: A は B じゃありません (or ではありません) negates a noun sentence.',
      es: 'Base del Cap. 1: A は B じゃありません (o ではありません) sirve para negar una oración con sustantivo.',
    },
    mistakeHints: [
      {
        triggerTileId: 'desu',
        message: {
          en: 'です is affirmative ("am"). To negate a noun ("am NOT"), use じゃありません!',
          es: 'です es afirmativo ("soy"). Para negar un sustantivo ("NO soy"), usa じゃありません.',
        },
      },
      {
        triggerTileId: 'ga',
        message: {
          en: 'Mark the sentence topic わたし with は (read "wa") in A は B じゃありません.',
          es: 'Marca el tema わたし con は (se pronuncia "wa") en A は B じゃありません.',
        },
      },
    ],
  },
  {
    id: 'arc-ch2',
    chapter: 2,
    category: 'ch1-3',
    grammarTag: {
      en: 'Ch. 2 · この N は だれの〜',
      es: 'Cap. 2 · この N は だれの〜',
    },
    contextBadge: { en: 'Ch. 2 · Lost & Found', es: 'Cap. 2 · Objetos perdidos' },
    prompt: {
      en: 'Ask: "Whose umbrella is this?"',
      es: 'Pregunta: "¿De quién es este paraguas?"',
    },
    tiles: [
      {
        id: 'kono',
        jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
        role: 'adj',
        gloss: { en: 'this (+ noun)', es: 'este (+ sust.)' },
      },
      {
        id: 'kasa',
        jp: { ruby: '傘[かさ]', kana: 'かさ', romaji: 'kasa' },
        role: 'noun',
        gloss: { en: 'umbrella', es: 'paraguas' },
      },
      {
        id: 'wa',
        jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
        role: 'particle',
        gloss: { en: 'topic (wa)', es: 'tema (wa)' },
      },
      {
        id: 'dareno',
        jp: { ruby: 'だれの', kana: 'だれの', romaji: 'dare no' },
        role: 'noun',
        gloss: { en: 'whose', es: 'de quién' },
      },
      {
        id: 'desuka',
        jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
        role: 'desire',
        gloss: { en: 'is it?', es: '¿es?' },
      },
      {
        id: 'kore',
        jp: { ruby: 'これ', kana: 'これ', romaji: 'kore' },
        role: 'noun',
        gloss: { en: 'this one', es: 'esto' },
      },
    ],
    acceptedTileSequences: [['kono', 'kasa', 'wa', 'dareno', 'desuka']],
    solution: {
      ruby: 'この 傘[かさ]は だれの ですか。',
      kana: 'この かさは だれの ですか。',
      romaji: 'Kono kasa wa dare no desu ka.',
    },
    grammarNote: {
      en: 'この always comes directly before a noun (この傘). これ stands alone without a noun!',
      es: 'この siempre va justo antes de un sustantivo (この傘). ¡これ se usa solo, sin sustantivo!',
    },
    mistakeHints: [
      {
        triggerTileId: 'kore',
        message: {
          en: 'When modifying a noun directly (this umbrella), use この, not これ!',
          es: 'Cuando va justo antes de un sustantivo (este paraguas), usa この, ¡no これ!',
        },
      },
    ],
  },
  {
    id: 'arc-ch3',
    chapter: 3,
    category: 'ch1-3',
    grammarTag: {
      en: 'Ch. 3 · いくらですか',
      es: 'Cap. 3 · いくらですか',
    },
    contextBadge: { en: 'Ch. 3 · Department Store', es: 'Cap. 3 · Tienda departamental' },
    prompt: {
      en: 'Ask the clerk: "How much is that bag over there?"',
      es: 'Pregúntale al vendedor: "¿Cuánto cuesta ese bolso de allá?"',
    },
    tiles: [
      {
        id: 'ano',
        jp: { ruby: 'あの', kana: 'あの', romaji: 'ano' },
        role: 'adj',
        gloss: { en: 'that over there', es: 'ese de allá' },
      },
      {
        id: 'kaban',
        jp: { ruby: 'かばん', kana: 'かばん', romaji: 'kaban' },
        role: 'noun',
        gloss: { en: 'bag', es: 'bolso' },
      },
      {
        id: 'wa',
        jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
        role: 'particle',
        gloss: { en: 'topic (wa)', es: 'tema (wa)' },
      },
      {
        id: 'ikura',
        jp: { ruby: 'いくら', kana: 'いくら', romaji: 'ikura' },
        role: 'expr',
        gloss: { en: 'how much', es: 'cuánto cuesta' },
      },
      {
        id: 'desuka',
        jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
        role: 'desire',
        gloss: { en: 'is it?', es: '¿es?' },
      },
      {
        id: 'doko',
        jp: { ruby: 'どこ', kana: 'どこ', romaji: 'doko' },
        role: 'expr',
        gloss: { en: 'where', es: 'dónde' },
      },
    ],
    acceptedTileSequences: [['ano', 'kaban', 'wa', 'ikura', 'desuka']],
    solution: {
      ruby: 'あの かばんは いくら ですか。',
      kana: 'あの かばんは いくら ですか。',
      romaji: 'Ano kaban wa ikura desu ka.',
    },
    grammarNote: {
      en: 'Use あの for things far from both speaker and listener, and いくら to ask the price.',
      es: 'Usa あの para cosas que están lejos de quien habla y de quien escucha, e いくら para preguntar el precio.',
    },
    mistakeHints: [
      {
        triggerTileId: 'doko',
        message: {
          en: 'どこ asks "where?". To ask the price ("how much?"), use いくら!',
          es: 'どこ pregunta "¿dónde?". Para preguntar el precio ("¿cuánto cuesta?"), usa いくら.',
        },
      },
    ],
  },
  {
    id: 'arc-ch3-2',
    chapter: 3,
    category: 'ch1-3',
    grammarTag: {
      en: 'Ch. 3 · どこですか',
      es: 'Cap. 3 · どこですか',
    },
    contextBadge: { en: 'Ch. 3 · Directions', es: 'Cap. 3 · Direcciones' },
    prompt: {
      en: 'Ask politely: "Excuse me, where is the restroom?"',
      es: 'Pregunta de forma cortés: "Disculpe, ¿dónde está el baño?"',
    },
    tiles: [
      {
        id: 'sumimasen',
        jp: { ruby: 'すみません、', kana: 'すみません、', romaji: 'sumimasen,' },
        role: 'expr',
        gloss: { en: 'excuse me,', es: 'disculpe,' },
      },
      {
        id: 'otearai',
        jp: { ruby: 'お手洗[てあら]い', kana: 'おてあらい', romaji: 'otearai' },
        role: 'noun',
        gloss: { en: 'restroom', es: 'baño' },
      },
      {
        id: 'wa',
        jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
        role: 'particle',
        gloss: { en: 'topic (wa)', es: 'tema (wa)' },
      },
      {
        id: 'doko',
        jp: { ruby: 'どこ', kana: 'どこ', romaji: 'doko' },
        role: 'expr',
        gloss: { en: 'where', es: 'dónde' },
      },
      {
        id: 'desuka',
        jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
        role: 'desire',
        gloss: { en: 'is it?', es: '¿está?' },
      },
      {
        id: 'nan',
        jp: { ruby: 'なん', kana: 'なん', romaji: 'nan' },
        role: 'expr',
        gloss: { en: 'what', es: 'qué' },
      },
    ],
    acceptedTileSequences: [['sumimasen', 'otearai', 'wa', 'doko', 'desuka']],
    solution: {
      ruby: 'すみません、お手洗[てあら]いは どこ ですか。',
      kana: 'すみません、おてあらいは どこ ですか。',
      romaji: 'Sumimasen, otearai wa doko desu ka.',
    },
    grammarNote: {
      en: 'お手洗い (otearai) is the polite way to say restroom. Even politer: どちら ですか.',
      es: 'お手洗い (otearai) es la forma cortés de decir baño. Aún más cortés: どちら ですか.',
    },
    mistakeHints: [
      {
        triggerTileId: 'nan',
        message: {
          en: 'なん asks "what?". Use どこ to ask "where?"!',
          es: 'なん pregunta "¿qué?". ¡Usa どこ para preguntar "¿dónde?"!',
        },
      },
    ],
  },

  // ============ CH. 4–6: Time, Motion, Transitive Actions ============
  {
    id: 'arc-ch4',
    chapter: 4,
    category: 'ch4-6',
    grammarTag: {
      en: 'Ch. 4 · Time に + Verb',
      es: 'Cap. 4 · Hora に + Verbo',
    },
    contextBadge: { en: 'Ch. 4 · Daily Routine', es: 'Cap. 4 · Rutina diaria' },
    prompt: {
      en: 'Say: "Every morning I wake up at 7 o\'clock."',
      es: 'Di: "Todas las mañanas me levanto a las 7."',
    },
    tiles: [
      {
        id: 'maiasa',
        jp: { ruby: '毎朝[まいあさ]', kana: 'まいあさ', romaji: 'maiasa' },
        role: 'time',
        gloss: { en: 'every morning', es: 'todas las mañanas' },
      },
      {
        id: 'shichiji',
        jp: { ruby: '7時[しちじ]', kana: 'しちじ', romaji: 'shichiji', tts: 'しちじ' },
        role: 'time',
        gloss: { en: "7 o'clock", es: 'las 7' },
      },
      {
        id: 'ni',
        jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
        role: 'particle',
        gloss: { en: 'at (time)', es: 'a las (hora)' },
      },
      {
        id: 'okimasu',
        jp: { ruby: '起[お]きます', kana: 'おきます', romaji: 'okimasu' },
        role: 'verb',
        gloss: { en: 'wake up', es: 'me levanto' },
      },
      {
        id: 'de',
        jp: { ruby: 'で', kana: 'で', romaji: 'de' },
        role: 'particle',
        gloss: { en: 'at / by (de)', es: 'en / con (de)' },
      },
      {
        id: 'nemasu',
        jp: { ruby: '寝[ね]ます', kana: 'ねます', romaji: 'nemasu' },
        role: 'verb',
        gloss: { en: 'sleep', es: 'me acuesto' },
      },
    ],
    acceptedTileSequences: [['maiasa', 'shichiji', 'ni', 'okimasu']],
    solution: {
      ruby: '毎朝[まいあさ] 7時[しちじ]に 起[お]きます。',
      kana: 'まいあさ しちじに おきます。',
      romaji: 'Maiasa shichiji ni okimasu.',
      tts: 'まいあさ しちじに おきます。',
    },
    grammarNote: {
      en: 'Specific clock times take particle に (7時に), while relative words like 毎朝 / きょう / あした do NOT take に!',
      es: 'Las horas exactas llevan に (7時に), mientras que expresiones como 毎朝 / きょう / あした NO llevan に.',
    },
    mistakeHints: [
      {
        triggerTileId: 'de',
        message: {
          en: 'Specific clock times always take に (7時に), never で!',
          es: 'Las horas exactas siempre llevan に (7時に), ¡nunca で!',
        },
      },
      {
        triggerTileId: 'nemasu',
        message: {
          en: '寝ます means "go to sleep." Use 起きます for "wake up"!',
          es: '寝ます significa "acostarse / dormir". ¡Usa 起きます para "levantarse"!',
        },
      },
    ],
  },
  {
    id: 'arc-ch5',
    chapter: 5,
    category: 'ch4-6',
    grammarTag: {
      en: 'Ch. 5 · Means で + Place へ',
      es: 'Cap. 5 · Medio で + Lugar へ',
    },
    contextBadge: { en: 'Ch. 5 · Commuting', es: 'Cap. 5 · Transporte' },
    prompt: {
      en: 'Say: "I go to school by bicycle."',
      es: 'Di: "Voy a la escuela en bicicleta."',
    },
    tiles: [
      {
        id: 'jitensha',
        jp: { ruby: '自転車[じてんしゃ]', kana: 'じてんしゃ', romaji: 'jitensha' },
        role: 'noun',
        gloss: { en: 'bicycle', es: 'bicicleta' },
      },
      {
        id: 'de',
        jp: { ruby: 'で', kana: 'で', romaji: 'de' },
        role: 'particle',
        gloss: { en: 'by (means)', es: 'en (medio)' },
      },
      {
        id: 'gakkou',
        jp: { ruby: '学校[がっこう]', kana: 'がっこう', romaji: 'gakkou' },
        role: 'noun',
        gloss: { en: 'school', es: 'escuela' },
      },
      {
        id: 'e',
        jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
        role: 'particle',
        gloss: { en: 'to / toward (e)', es: 'hacia / a (e)' },
      },
      {
        id: 'ikimasu',
        jp: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
        role: 'verb',
        gloss: { en: 'go', es: 'voy' },
      },
      {
        id: 'ni',
        jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
        role: 'particle',
        gloss: { en: 'at / to (ni)', es: 'en / a (ni)' },
      },
    ],
    acceptedTileSequences: [['jitensha', 'de', 'gakkou', 'e', 'ikimasu']],
    solution: {
      ruby: '自転車[じてんしゃ]で 学校[がっこう]へ 行[い]きます。',
      kana: 'じてんしゃで がっこうへ いきます。',
      romaji: 'Jitensha de gakkou e ikimasu.',
    },
    grammarNote: {
      en: 'で marks the means of transport (自転車で), and へ marks the destination (学校へ). Exception: on foot is 歩いて (no で)!',
      es: 'で indica el medio de transporte (自転車で) y へ indica el destino (学校へ). Excepción: "a pie" es 歩いて (sin で).',
    },
    mistakeHints: [
      {
        triggerTileId: 'ni',
        message: {
          en: 'Use で for the transport method (自転車で) and へ for the direction (学校へ)!',
          es: 'Usa で para el medio de transporte (自転車で) y へ para el destino (学校へ).',
        },
      },
    ],
  },
  {
    id: 'arc-ch6-1',
    chapter: 6,
    category: 'ch4-6',
    grammarTag: {
      en: 'Ch. 6 · Place で + Object を',
      es: 'Cap. 6 · Lugar で + Objeto を',
    },
    contextBadge: { en: 'Ch. 6 · Action Place', es: 'Cap. 6 · Lugar de la acción' },
    prompt: {
      en: 'Say: "I bought bread at the supermarket."',
      es: 'Di: "Compré pan en el supermercado."',
    },
    tiles: [
      {
        id: 'suupaa',
        jp: { ruby: 'スーパー', kana: 'スーパー', romaji: 'suupaa' },
        role: 'noun',
        gloss: { en: 'supermarket', es: 'supermercado' },
      },
      {
        id: 'de',
        jp: { ruby: 'で', kana: 'で', romaji: 'de' },
        role: 'particle',
        gloss: { en: 'at (action place)', es: 'en (lugar de acción)' },
      },
      {
        id: 'pan',
        jp: { ruby: 'パン', kana: 'パン', romaji: 'pan' },
        role: 'noun',
        gloss: { en: 'bread', es: 'pan' },
      },
      {
        id: 'o',
        jp: { ruby: 'を', kana: 'を', romaji: 'o' },
        role: 'particle',
        gloss: { en: 'particle (o)', es: 'partícula (o)' },
      },
      {
        id: 'kaimashita',
        jp: { ruby: '買[か]いました', kana: 'かいました', romaji: 'kaimashita' },
        role: 'verb',
        gloss: { en: 'bought', es: 'compré' },
      },
      {
        id: 'ni',
        jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
        role: 'particle',
        gloss: { en: 'at / in (ni)', es: 'en / a (ni)' },
      },
    ],
    acceptedTileSequences: [['suupaa', 'de', 'pan', 'o', 'kaimashita']],
    solution: {
      ruby: 'スーパーで パンを 買[か]いました。',
      kana: 'スーパーで パンを かいました。',
      romaji: 'Suupaa de pan o kaimashita.',
    },
    grammarNote: {
      en: 'Use で to mark the location where an action takes place (buy AT the supermarket).',
      es: 'Usa で para indicar el lugar donde ocurre una acción (comprar EN el supermercado).',
    },
    mistakeHints: [
      {
        triggerTileId: 'ni',
        message: {
          en: 'Buying is an action happening at a place — mark スーパー with で, not に!',
          es: 'Comprar es una acción que ocurre en un lugar: marca スーパー con で, ¡no con に!',
        },
      },
    ],
  },
  {
    id: 'arc-ch6-2',
    chapter: 6,
    category: 'ch4-6',
    grammarTag: {
      en: 'Ch. 6 · V-ませんか',
      es: 'Cap. 6 · V-ませんか',
    },
    contextBadge: { en: 'Ch. 6 · Invitations', es: 'Cap. 6 · Invitaciones' },
    prompt: {
      en: 'Invite a friend: "Won\'t you watch a movie together?"',
      es: 'Invita a un amigo: "¿Vemos una película juntos?"',
    },
    tiles: [
      {
        id: 'isshoni',
        jp: { ruby: '一緒[いっしょ]に', kana: 'いっしょに', romaji: 'issho ni' },
        role: 'expr',
        gloss: { en: 'together', es: 'juntos' },
      },
      {
        id: 'eiga',
        jp: { ruby: '映画[えいが]', kana: 'えいが', romaji: 'eiga' },
        role: 'noun',
        gloss: { en: 'movie', es: 'película' },
      },
      {
        id: 'o',
        jp: { ruby: 'を', kana: 'を', romaji: 'o' },
        role: 'particle',
        gloss: { en: 'particle (o)', es: 'partícula (o)' },
      },
      {
        id: 'mimasenka',
        jp: { ruby: '見[み]ませんか', kana: 'みませんか', romaji: 'mimasen ka' },
        role: 'desire',
        gloss: { en: "won't you watch?", es: '¿vemos? (invitación)' },
      },
      {
        id: 'mimasuka',
        jp: { ruby: '見[み]ますか', kana: 'みますか', romaji: 'mimasu ka' },
        role: 'verb',
        gloss: { en: 'do you watch?', es: '¿ves? (pregunta)' },
      },
    ],
    acceptedTileSequences: [['isshoni', 'eiga', 'o', 'mimasenka']],
    solution: {
      ruby: '一緒[いっしょ]に 映画[えいが]を 見[み]ませんか。',
      kana: 'いっしょに えいがを みませんか。',
      romaji: 'Issho ni eiga o mimasen ka.',
    },
    grammarNote: {
      en: 'V-ませんか is the polite, gentle way to invite someone ("Won\'t you...?").',
      es: 'V-ませんか es la forma amable y natural de invitar a alguien ("¿Te gustaría...? / ¿Vamos a...?").',
    },
    mistakeHints: [
      {
        triggerTileId: 'mimasuka',
        message: {
          en: '見ますか simply asks a yes/no fact. To invite someone warmly, use the negative question 見ませんか!',
          es: '見ますか solo hace una pregunta directa. Para invitar con amabilidad, usa la forma negativa 見ませんか.',
        },
      },
    ],
  },

  // ============ CH. 7–9: Giving/Receiving, Adjectives, Likes & Reasons ============
  {
    id: 'arc-ch7',
    chapter: 7,
    category: 'ch7-9',
    grammarTag: {
      en: 'Ch. 7 · Tool で + Verb',
      es: 'Cap. 7 · Herramienta で + Verbo',
    },
    contextBadge: { en: 'Ch. 7 · Tools & Means', es: 'Cap. 7 · Herramientas' },
    prompt: {
      en: 'Say: "I eat sushi with chopsticks."',
      es: 'Di: "Como sushi con palillos."',
    },
    tiles: [
      {
        id: 'hashi',
        jp: { ruby: 'はし', kana: 'はし', romaji: 'hashi' },
        role: 'noun',
        gloss: { en: 'chopsticks', es: 'palillos' },
      },
      {
        id: 'de',
        jp: { ruby: 'で', kana: 'で', romaji: 'de' },
        role: 'particle',
        gloss: { en: 'with (tool)', es: 'con (herramienta)' },
      },
      {
        id: 'sushi',
        jp: { ruby: 'すし', kana: 'すし', romaji: 'sushi' },
        role: 'noun',
        gloss: { en: 'sushi', es: 'sushi' },
      },
      {
        id: 'o',
        jp: { ruby: 'を', kana: 'を', romaji: 'o' },
        role: 'particle',
        gloss: { en: 'particle (o)', es: 'partícula (o)' },
      },
      {
        id: 'tabemasu',
        jp: { ruby: '食[た]べます', kana: 'たべます', romaji: 'tabemasu' },
        role: 'verb',
        gloss: { en: 'eat', es: 'como' },
      },
      {
        id: 'to',
        jp: { ruby: 'と', kana: 'と', romaji: 'to' },
        role: 'particle',
        gloss: { en: 'with (person)', es: 'con (persona)' },
      },
    ],
    acceptedTileSequences: [['hashi', 'de', 'sushi', 'o', 'tabemasu']],
    solution: {
      ruby: 'はしで すしを 食[た]べます。',
      kana: 'はしで すしを たべます。',
      romaji: 'Hashi de sushi o tabemasu.',
    },
    grammarNote: {
      en: 'In Ch. 7, で marks the tool or language used (はしで = with chopsticks, 日本語で = in Japanese). Never use と for tools!',
      es: 'En el Cap. 7, で marca la herramienta o el idioma que usas (はしで = con palillos, 日本語で = en japonés). ¡Nunca uses と para herramientas!',
    },
    mistakeHints: [
      {
        triggerTileId: 'to',
        message: {
          en: 'と is for doing things WITH a person (友達と). For tools like chopsticks, always use で!',
          es: 'と se usa para hacer algo con una persona (友達と). Para herramientas como palillos, ¡usa siempre で!',
        },
      },
    ],
  },
  {
    id: 'arc-ch7-2',
    chapter: 7,
    category: 'ch7-9',
    grammarTag: {
      en: 'Ch. 7 · あげます・もらいます',
      es: 'Cap. 7 · あげます・もらいます',
    },
    contextBadge: { en: 'Ch. 7 · Giving & Receiving', es: 'Cap. 7 · Dar y recibir' },
    prompt: {
      en: 'Say: "I gave flowers to my friend."',
      es: 'Di: "Le regalé flores a un amigo."',
    },
    tiles: [
      {
        id: 'tomodachi',
        jp: { ruby: '友達[ともだち]', kana: 'ともだち', romaji: 'tomodachi' },
        role: 'noun',
        gloss: { en: 'friend', es: 'amigo / amiga' },
      },
      {
        id: 'ni',
        jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
        role: 'particle',
        gloss: { en: 'to (recipient)', es: 'a (quien recibe)' },
      },
      {
        id: 'hana',
        jp: { ruby: '花[はな]', kana: 'はな', romaji: 'hana' },
        role: 'noun',
        gloss: { en: 'flowers', es: 'flores' },
      },
      {
        id: 'o',
        jp: { ruby: 'を', kana: 'を', romaji: 'o' },
        role: 'particle',
        gloss: { en: 'particle (o)', es: 'partícula (o)' },
      },
      {
        id: 'agemashita',
        jp: { ruby: 'あげました', kana: 'あげました', romaji: 'agemashita' },
        role: 'verb',
        gloss: { en: 'gave', es: 'di / regalé' },
      },
      {
        id: 'moraimashita',
        jp: { ruby: 'もらいました', kana: 'もらいました', romaji: 'moraimashita' },
        role: 'verb',
        gloss: { en: 'received', es: 'recibí' },
      },
    ],
    acceptedTileSequences: [['tomodachi', 'ni', 'hana', 'o', 'agemashita']],
    solution: {
      ruby: '友達[ともだち]に 花[はな]を あげました。',
      kana: 'ともだちに はなを あげました。',
      romaji: 'Tomodachi ni hana o agemashita.',
    },
    grammarNote: {
      en: 'Ch. 7 core pair: [Person] に [Thing] を あげます = give TO someone; [Person] に (or から) [Thing] を もらいます = receive FROM someone.',
      es: 'Par clave del Cap. 7: [Persona] に [Objeto] を あげます = dar a alguien; [Persona] に (o から) [Objeto] を もらいます = recibir de alguien.',
    },
    mistakeHints: [
      {
        triggerTileId: 'moraimashita',
        message: {
          en: 'もらいました means "received (from)". Use あげました for "gave (to)"!',
          es: 'もらいました significa "recibí (de)". ¡Usa あげました para "di / regalé (a)"!',
        },
      },
    ],
  },
  {
    id: 'arc-ch8-1',
    chapter: 8,
    category: 'ch7-9',
    grammarTag: {
      en: 'Ch. 8 · い-Adj Negative',
      es: 'Cap. 8 · い-Adj. negativo',
    },
    contextBadge: { en: 'Ch. 8 · い-Adjectives', es: 'Cap. 8 · Adjetivos い' },
    prompt: {
      en: 'Say: "This coffee is not hot."',
      es: 'Di: "Este café no está caliente."',
    },
    tiles: [
      {
        id: 'kono',
        jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
        role: 'adj',
        gloss: { en: 'this (+ noun)', es: 'este (+ sust.)' },
      },
      {
        id: 'koohii',
        jp: { ruby: 'コーヒー', kana: 'コーヒー', romaji: 'koohii' },
        role: 'noun',
        gloss: { en: 'coffee', es: 'café' },
      },
      {
        id: 'wa',
        jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
        role: 'particle',
        gloss: { en: 'topic (wa)', es: 'tema (wa)' },
      },
      {
        id: 'atsukunai',
        jp: { ruby: '熱[あつ]くないです', kana: 'あつくないです', romaji: 'atsukunai desu' },
        role: 'adj',
        gloss: { en: 'not hot (kunai)', es: 'no está caliente (kunai)' },
      },
      {
        id: 'atsujya',
        jp: { ruby: '熱[あつ]いじゃありません', kana: 'あついじゃありません', romaji: 'atsui ja arimasen' },
        role: 'adj',
        gloss: { en: 'not hot (ja arimasen)', es: 'no está caliente (ja arimasen)' },
      },
    ],
    acceptedTileSequences: [['kono', 'koohii', 'wa', 'atsukunai']],
    solution: {
      ruby: 'この コーヒーは 熱[あつ]くないです。',
      kana: 'この コーヒーは あつくないです。',
      romaji: 'Kono koohii wa atsukunai desu.',
    },
    grammarNote: {
      en: 'い-adjectives negate by replacing い with くないです (熱い → 熱くないです). This exact same rule applies to Ch. 13 たい → たくないです!',
      es: 'Los adjetivos い se niegan cambiando い por くないです (熱い → 熱くないです). ¡Es exactamente la misma regla que たい → たくないです en el Cap. 13!',
    },
    mistakeHints: [
      {
        triggerTileId: 'atsujya',
        message: {
          en: 'Careful! 熱い is an い-adjective — never add じゃありません. Replace い with くないです → 熱くないです!',
          es: '¡Cuidado! 熱い es un adjetivo い: nunca agregues じゃありません. Cambia い por くないです → 熱くないです.',
        },
      },
    ],
  },
  {
    id: 'arc-ch8-2',
    chapter: 8,
    category: 'ch7-9',
    grammarTag: {
      en: 'Ch. 8 · な-Adj + Noun',
      es: 'Cap. 8 · な-Adj. + Sustantivo',
    },
    contextBadge: { en: 'Ch. 8 · な-Adjectives', es: 'Cap. 8 · Adjetivos な' },
    prompt: {
      en: 'Say: "Nara is a quiet town."',
      es: 'Di: "Nara es una ciudad tranquila."',
    },
    tiles: [
      {
        id: 'nara',
        jp: { ruby: '奈良[なら]', kana: 'なら', romaji: 'Nara' },
        role: 'noun',
        gloss: { en: 'Nara', es: 'Nara' },
      },
      {
        id: 'wa',
        jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
        role: 'particle',
        gloss: { en: 'topic (wa)', es: 'tema (wa)' },
      },
      {
        id: 'shizukana',
        jp: { ruby: '静[しず]かな', kana: 'しずかな', romaji: 'shizuka na' },
        role: 'adj',
        gloss: { en: 'quiet (+ na)', es: 'tranquila (+ na)' },
      },
      {
        id: 'shizuka',
        jp: { ruby: '静[しず]か', kana: 'しずか', romaji: 'shizuka' },
        role: 'adj',
        gloss: { en: 'quiet (bare)', es: 'tranquila (sin na)' },
      },
      {
        id: 'machi',
        jp: { ruby: '町[まち]', kana: 'まち', romaji: 'machi' },
        role: 'noun',
        gloss: { en: 'town', es: 'ciudad / pueblo' },
      },
      {
        id: 'desu',
        jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
        role: 'desire',
        gloss: { en: 'is', es: 'es' },
      },
    ],
    acceptedTileSequences: [['nara', 'wa', 'shizukana', 'machi', 'desu']],
    solution: {
      ruby: '奈良[なら]は 静[しず]かな 町[まち]です。',
      kana: 'ならは しずかな まちです。',
      romaji: 'Nara wa shizuka na machi desu.',
    },
    grammarNote: {
      en: 'な-adjectives (静か, きれい, 有名, 親切, 便利) MUST attach な when placed directly before a noun: 静かな 町です!',
      es: 'Los adjetivos な (静か, きれい, 有名, 親切, 便利) DEBEN llevar な justo antes de un sustantivo: 静かな 町です.',
    },
    mistakeHints: [
      {
        triggerTileId: 'shizuka',
        message: {
          en: 'Don\'t forget な! When a な-adjective modifies a noun directly, add な: 静かな 町です.',
          es: '¡No olvides な! Cuando un adjetivo な modifica directamente a un sustantivo, agrega な: 静かな 町です.',
        },
      },
    ],
  },
  {
    id: 'arc-ch9-1',
    chapter: 9,
    category: 'ch7-9',
    grammarTag: {
      en: 'Ch. 9 · N が 好[す]きです',
      es: 'Cap. 9 · N が 好[す]きです',
    },
    contextBadge: { en: 'Ch. 9 · Preferences', es: 'Cap. 9 · Gustos' },
    prompt: {
      en: 'Say: "I like Japanese music."',
      es: 'Di: "Me gusta la música japonesa."',
    },
    tiles: [
      {
        id: 'watashiwa',
        jp: { ruby: 'わたしは', kana: 'わたしは', romaji: 'watashi wa' },
        role: 'noun',
        gloss: { en: 'as for me', es: 'a mí / yo' },
      },
      {
        id: 'nihonno',
        jp: { ruby: '日本[にほん]の', kana: 'にほんの', romaji: 'Nihon no', tts: 'にほんの' },
        role: 'noun',
        gloss: { en: "Japan's / Japanese", es: 'de Japón' },
      },
      {
        id: 'ongaku',
        jp: { ruby: '音楽[おんがく]', kana: 'おんがく', romaji: 'ongaku' },
        role: 'noun',
        gloss: { en: 'music', es: 'música' },
      },
      {
        id: 'ga',
        jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
        role: 'particle',
        gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
      },
      {
        id: 'sukidesu',
        jp: { ruby: '好[す]きです', kana: 'すきです', romaji: 'suki desu' },
        role: 'adj',
        gloss: { en: 'like', es: 'me gusta' },
      },
      {
        id: 'o',
        jp: { ruby: 'を', kana: 'を', romaji: 'o' },
        role: 'particle',
        gloss: { en: 'particle (o)', es: 'partícula (o)' },
      },
    ],
    acceptedTileSequences: [['watashiwa', 'nihonno', 'ongaku', 'ga', 'sukidesu']],
    solution: {
      ruby: 'わたしは 日本[にほん]の 音楽[おんがく]が 好[す]きです。',
      kana: 'わたしは にほんの おんがくが すきです。',
      romaji: 'Watashi wa Nihon no ongaku ga suki desu.',
      tts: 'わたしは にほんの おんがくが すきです。',
    },
    grammarNote: {
      en: 'Just like Ch. 13 ほしい, Ch. 9 好き・嫌い・上手・下手・わかります all mark their object with が!',
      es: 'Igual que ほしい en el Cap. 13, en el Cap. 9 好き・嫌い・上手・下手・わかります siempre llevan が.',
    },
    mistakeHints: [
      {
        triggerTileId: 'o',
        message: {
          en: '好き is a な-adjective (not an action verb), so it ALWAYS takes が, never を!',
          es: '好き es un adjetivo な (no un verbo de acción), así que SIEMPRE lleva が, ¡nunca を!',
        },
      },
    ],
  },
  {
    id: 'arc-ch9-2',
    chapter: 9,
    category: 'ch7-9',
    grammarTag: {
      en: 'Ch. 9 · Reason から',
      es: 'Cap. 9 · Motivo から',
    },
    contextBadge: { en: 'Ch. 9 · Giving Reasons', es: 'Cap. 9 · Dar motivos' },
    prompt: {
      en: 'Say: "Because I have no time, I won\'t read the newspaper."',
      es: 'Di: "Como no tengo tiempo, no voy a leer el diario."',
    },
    tiles: [
      {
        id: 'jikan',
        jp: {
          ruby: '時間[じかん]が ありませんから、',
          kana: 'じかんが ありませんから、',
          romaji: 'jikan ga arimasen kara,',
        },
        role: 'expr',
        gloss: { en: 'because I have no time', es: 'como no tengo tiempo' },
      },
      {
        id: 'shinbun',
        jp: { ruby: '新聞[しんぶん]', kana: 'しんぶん', romaji: 'shinbun' },
        role: 'noun',
        gloss: { en: 'newspaper', es: 'diario' },
      },
      {
        id: 'o',
        jp: { ruby: 'を', kana: 'を', romaji: 'o' },
        role: 'particle',
        gloss: { en: 'particle (o)', es: 'partícula (o)' },
      },
      {
        id: 'yomimasen',
        jp: { ruby: '読[よ]みません', kana: 'よみません', romaji: 'yomimasen' },
        role: 'verb',
        gloss: { en: "won't read", es: 'no voy a leer' },
      },
      {
        id: 'yomimasu',
        jp: { ruby: '読[よ]みます', kana: 'よみます', romaji: 'yomimasu' },
        role: 'verb',
        gloss: { en: 'read', es: 'leo' },
      },
    ],
    acceptedTileSequences: [['jikan', 'shinbun', 'o', 'yomimasen']],
    solution: {
      ruby: '時間[じかん]が ありませんから、新聞[しんぶん]を 読[よ]みません。',
      kana: 'じかんが ありませんから、しんぶんを よみません。',
      romaji: 'Jikan ga arimasen kara, shinbun o yomimasen.',
    },
    grammarNote: {
      en: 'In Japanese, the reason clause with から comes FIRST, followed by the result.',
      es: 'En japonés, el motivo con から siempre va PRIMERO y después el resultado.',
    },
    mistakeHints: [
      {
        triggerTileId: 'yomimasu',
        message: {
          en: 'Because you have NO time, use the negative verb 読みません ("won\'t read")!',
          es: 'Como NO tienes tiempo, usa el verbo en negativo 読みません ("no voy a leer").',
        },
      },
    ],
  },

  // ============ CH. 10–12: Existence, Counters, Duration, Past Adj & Comparisons ============
  {
    id: 'arc-ch10',
    chapter: 10,
    category: 'ch10-12',
    grammarTag: {
      en: 'Ch. 10 · います vs あります',
      es: 'Cap. 10 · います vs. あります',
    },
    contextBadge: { en: 'Ch. 10 · Positions', es: 'Cap. 10 · Ubicaciones' },
    prompt: {
      en: 'Say: "There is a cat under the table."',
      es: 'Di: "Hay un gato debajo de la mesa."',
    },
    tiles: [
      {
        id: 'teeburu',
        jp: {
          ruby: 'テーブルの 下[した]',
          kana: 'テーブルの した',
          romaji: 'teeburu no shita',
          tts: 'テーブルの した',
        },
        role: 'noun',
        gloss: { en: 'under the table', es: 'debajo de la mesa' },
      },
      {
        id: 'ni',
        jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
        role: 'particle',
        gloss: { en: 'at (existence)', es: 'en (ubicación)' },
      },
      {
        id: 'neko',
        jp: { ruby: '猫[ねこ]', kana: 'ねこ', romaji: 'neko' },
        role: 'noun',
        gloss: { en: 'cat', es: 'gato' },
      },
      {
        id: 'ga',
        jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
        role: 'particle',
        gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
      },
      {
        id: 'imasu',
        jp: { ruby: 'います', kana: 'います', romaji: 'imasu' },
        role: 'verb',
        gloss: { en: 'there is (living)', es: 'hay (ser vivo)' },
      },
      {
        id: 'arimasu',
        jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
        role: 'verb',
        gloss: { en: 'there is (object)', es: 'hay (objeto)' },
      },
    ],
    acceptedTileSequences: [['teeburu', 'ni', 'neko', 'ga', 'imasu']],
    solution: {
      ruby: 'テーブルの 下[した]に 猫[ねこ]が います。',
      kana: 'テーブルの したに ねこが います。',
      romaji: 'Teeburu no shita ni neko ga imasu.',
      tts: 'テーブルの したに ねこが います。',
    },
    grammarNote: {
      en: 'Use います for living creatures that move on their own (people, cats, dogs) and あります for inanimate objects and plants!',
      es: 'Usa います para seres vivos que se mueven solos (personas, gatos, perros) y あります para objetos inanimados y plantas.',
    },
    mistakeHints: [
      {
        triggerTileId: 'arimasu',
        message: {
          en: 'A cat (猫) is a living creature — use います instead of あります!',
          es: 'Un gato (猫) es un ser vivo: usa います en lugar de あります.',
        },
      },
    ],
  },
  {
    id: 'arc-ch11',
    chapter: 11,
    category: 'ch10-12',
    grammarTag: {
      en: 'Ch. 11 · Counters (つ)',
      es: 'Cap. 11 · Contadores (つ)',
    },
    contextBadge: { en: 'Ch. 11 · Counting', es: 'Cap. 11 · Contadores' },
    prompt: {
      en: 'Order at a fruit stand: "Please give me three apples."',
      es: 'Pide en la frutería: "Por favor, deme tres manzanas."',
    },
    tiles: [
      {
        id: 'ringo',
        jp: { ruby: 'りんご', kana: 'りんご', romaji: 'ringo' },
        role: 'noun',
        gloss: { en: 'apple', es: 'manzana' },
      },
      {
        id: 'o',
        jp: { ruby: 'を', kana: 'を', romaji: 'o' },
        role: 'particle',
        gloss: { en: 'particle (o)', es: 'partícula (o)' },
      },
      {
        id: 'mittsu',
        jp: { ruby: 'みっつ', kana: 'みっつ', romaji: 'mittsu' },
        role: 'expr',
        gloss: { en: 'three (things)', es: 'tres (cosas)' },
      },
      {
        id: 'kudasai',
        jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
        role: 'desire',
        gloss: { en: 'please give me', es: 'por favor deme' },
      },
      {
        id: 'sannin',
        jp: { ruby: '3人[さんにん]', kana: 'さんにん', romaji: 'sannin', tts: 'さんにん' },
        role: 'expr',
        gloss: { en: 'three (people)', es: 'tres (personas)' },
      },
    ],
    acceptedTileSequences: [['ringo', 'o', 'mittsu', 'kudasai']],
    solution: {
      ruby: 'りんごを みっつ ください。',
      kana: 'りんごを みっつ ください。',
      romaji: 'Ringo o mittsu kudasai.',
    },
    grammarNote: {
      en: 'Counters sit right AFTER the particle (りんごを みっつ ください) without adding a particle after the counter!',
      es: 'Los contadores van justo DESPUÉS de la partícula (りんごを みっつ ください), sin agregar otra partícula después.',
    },
    mistakeHints: [
      {
        triggerTileId: 'sannin',
        message: {
          en: '3人 (さんにん) counts people! For apples and general items, use みっつ!',
          es: '3人 (さんにん) cuenta personas. Para manzanas y objetos en general, usa みっつ.',
        },
      },
    ],
  },
  {
    id: 'arc-ch11-2',
    chapter: 11,
    category: 'ch10-12',
    grammarTag: {
      en: 'Ch. 11 · 〜時間[じかん] かかります',
      es: 'Cap. 11 · 〜時間[じかん] かかります',
    },
    contextBadge: { en: 'Ch. 11 · Duration', es: 'Cap. 11 · Duración' },
    prompt: {
      en: 'Say: "It takes 2 hours from Tokyo to Kyoto."',
      es: 'Di: "De Tokio a Kioto se tarda 2 horas."',
    },
    tiles: [
      {
        id: 'toukyoukara',
        jp: { ruby: '東京[とうきょう]から', kana: 'とうきょうから', romaji: 'Toukyou kara' },
        role: 'noun',
        gloss: { en: 'from Tokyo', es: 'desde Tokio' },
      },
      {
        id: 'kyoutomade',
        jp: { ruby: '京都[きょうと]まで', kana: 'きょうとまで', romaji: 'Kyouto made' },
        role: 'noun',
        gloss: { en: 'to Kyoto', es: 'hasta Kioto' },
      },
      {
        id: 'nijikan',
        jp: { ruby: '2時間[にじかん]', kana: 'にじかん', romaji: 'nijikan', tts: 'にじかん' },
        role: 'time',
        gloss: { en: '2 hours', es: '2 horas' },
      },
      {
        id: 'nijikanni',
        jp: { ruby: '2時間[にじかん]に', kana: 'にじかんに', romaji: 'nijikan ni', tts: 'にじかんに' },
        role: 'time',
        gloss: { en: '2 hours + ni', es: '2 horas + ni' },
      },
      {
        id: 'kakarimasu',
        jp: { ruby: 'かかります', kana: 'かかります', romaji: 'kakarimasu' },
        role: 'verb',
        gloss: { en: 'takes (time/money)', es: 'tarda / lleva' },
      },
    ],
    acceptedTileSequences: [['toukyoukara', 'kyoutomade', 'nijikan', 'kakarimasu']],
    solution: {
      ruby: '東京[とうきょう]から 京都[きょうと]まで 2時間[にじかん] かかります。',
      kana: 'とうきょうから きょうとまで にじかん かかります。',
      romaji: 'Toukyou kara Kyouto made nijikan kakarimasu.',
      tts: 'とうきょうから きょうとまで にじかん かかります。',
    },
    grammarNote: {
      en: 'Durations (2時間, 15分, 3日) NEVER take particle に! Pair directly with かかります: 2時間 かかります.',
      es: 'Las duraciones (2時間, 15分, 3日) NUNCA llevan la partícula に. Úsalas directamente con かかります: 2時間 かかります.',
    },
    mistakeHints: [
      {
        triggerTileId: 'nijikanni',
        message: {
          en: 'Specific clock times take に (2時に), but durations NEVER take に — use 2時間 かかります!',
          es: 'Las horas del reloj llevan に (2時に), pero las duraciones NUNCA llevan に: usa 2時間 かかります.',
        },
      },
    ],
  },
  {
    id: 'arc-ch12-3',
    chapter: 12,
    category: 'ch10-12',
    grammarTag: {
      en: 'Ch. 12 · Past Adj (〜かったです)',
      es: 'Cap. 12 · Adj. en pasado (〜かったです)',
    },
    contextBadge: { en: 'Ch. 12 · Past Adjectives', es: 'Cap. 12 · Adjetivos en pasado' },
    prompt: {
      en: 'Say: "Yesterday\'s party was very fun."',
      es: 'Di: "La fiesta de ayer estuvo muy divertida."',
    },
    tiles: [
      {
        id: 'kinouno',
        jp: { ruby: 'きのうの', kana: 'きのうの', romaji: 'kinou no' },
        role: 'time',
        gloss: { en: "yesterday's", es: 'de ayer' },
      },
      {
        id: 'paatii',
        jp: { ruby: 'パーティー', kana: 'パーティー', romaji: 'paatii' },
        role: 'noun',
        gloss: { en: 'party', es: 'fiesta' },
      },
      {
        id: 'wa',
        jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
        role: 'particle',
        gloss: { en: 'topic (wa)', es: 'tema (wa)' },
      },
      {
        id: 'totemo',
        jp: { ruby: 'とても', kana: 'とても', romaji: 'totemo' },
        role: 'expr',
        gloss: { en: 'very', es: 'muy' },
      },
      {
        id: 'tanoshikatta',
        jp: { ruby: '楽[たの]しかったです', kana: 'たのしかったです', romaji: 'tanoshikatta desu' },
        role: 'adj',
        gloss: { en: 'was fun (katta)', es: 'estuvo divertida (katta)' },
      },
      {
        id: 'tanoshiideshita',
        jp: { ruby: '楽[たの]しいでした', kana: 'たのしいでした', romaji: 'tanoshii deshita' },
        role: 'adj',
        gloss: { en: 'was fun (deshita)', es: 'estuvo divertida (deshita)' },
      },
    ],
    acceptedTileSequences: [['kinouno', 'paatii', 'wa', 'totemo', 'tanoshikatta']],
    solution: {
      ruby: 'きのうの パーティーは とても 楽[たの]しかったです。',
      kana: 'きのうの パーティーは とても たのしかったです。',
      romaji: 'Kinou no paatii wa totemo tanoshikatta desu.',
    },
    grammarNote: {
      en: 'Ch. 12 past tense: い-adjectives replace い with かったです (楽しい → 楽しかったです), while nouns & な-adjectives use でした (静かでした, 雨でした)!',
      es: 'Pasado del Cap. 12: los adjetivos い cambian い por かったです (楽しい → 楽しかったです), mientras que los sustantivos y adjetivos な usan でした (静かでした, 雨でした).',
    },
    mistakeHints: [
      {
        triggerTileId: 'tanoshiideshita',
        message: {
          en: '楽しい is an い-adjective — never attach でした directly! Drop い and add かったです → 楽しかったです.',
          es: '楽しい es un adjetivo い: nunca agregues でした directamente. Cambia い por かったです → 楽しかったです.',
        },
      },
    ],
  },
  {
    id: 'arc-ch12-1',
    chapter: 12,
    category: 'ch10-12',
    grammarTag: {
      en: 'Ch. 12 · A は B より Adj',
      es: 'Cap. 12 · A は B より Adj.',
    },
    contextBadge: { en: 'Ch. 12 · Comparisons', es: 'Cap. 12 · Comparaciones' },
    prompt: {
      en: 'Compare: "Tokyo is larger than Kyoto."',
      es: 'Compara: "Tokio es más grande que Kioto."',
    },
    tiles: [
      {
        id: 'toukyou',
        jp: { ruby: '東京[とうきょう]', kana: 'とうきょう', romaji: 'Toukyou' },
        role: 'noun',
        gloss: { en: 'Tokyo', es: 'Tokio' },
      },
      {
        id: 'wa',
        jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
        role: 'particle',
        gloss: { en: 'topic (wa)', es: 'tema (wa)' },
      },
      {
        id: 'kyouto',
        jp: { ruby: '京都[きょうと]', kana: 'きょうと', romaji: 'Kyouto' },
        role: 'noun',
        gloss: { en: 'Kyoto', es: 'Kioto' },
      },
      {
        id: 'yori',
        jp: { ruby: 'より', kana: 'より', romaji: 'yori' },
        role: 'particle',
        gloss: { en: 'than', es: 'que (comparativo)' },
      },
      {
        id: 'ookii',
        jp: { ruby: '大[おお]きいです', kana: 'おおきいです', romaji: 'ookii desu' },
        role: 'adj',
        gloss: { en: 'is large', es: 'es grande' },
      },
      {
        id: 'ichiban',
        jp: { ruby: 'いちばん', kana: 'いちばん', romaji: 'ichiban' },
        role: 'expr',
        gloss: { en: 'most / #1', es: 'el más / el que más' },
      },
    ],
    acceptedTileSequences: [['toukyou', 'wa', 'kyouto', 'yori', 'ookii']],
    solution: {
      ruby: '東京[とうきょう]は 京都[きょうと]より 大[おお]きいです。',
      kana: 'とうきょうは きょうとより おおきいです。',
      romaji: 'Toukyou wa Kyouto yori ookii desu.',
    },
    grammarNote: {
      en: 'A は B より [Adjective]です means "A is more [Adjective] than B". より literally means "than".',
      es: 'A は B より [Adjetivo]です significa "A es más [Adjetivo] que B". より equivale a "que".',
    },
    mistakeHints: [
      {
        triggerTileId: 'ichiban',
        message: {
          en: 'いちばん is for superlatives ("the most"). Comparing 2 cities uses A は B より [Adj]です!',
          es: 'いちばん es para superlativos ("el más"). Para comparar dos ciudades, usa A は B より [Adj.]です.',
        },
      },
    ],
  },
  {
    id: 'arc-ch12-2',
    chapter: 12,
    category: 'ch10-12',
    grammarTag: {
      en: 'Ch. 12 · Time で いちばん',
      es: 'Cap. 12 · Tiempo で いちばん',
    },
    contextBadge: { en: 'Ch. 12 · Superlatives (Time)', es: 'Cap. 12 · Superlativos (tiempo)' },
    prompt: {
      en: 'Say: "In the whole year, spring is my favorite."',
      es: 'Di: "De todo el año, la primavera es lo que más me gusta."',
    },
    tiles: [
      {
        id: 'ichinen',
        jp: { ruby: '1年[いちねん]で', kana: 'いちねんで', romaji: 'ichinen de', tts: 'いちねんで' },
        role: 'time',
        gloss: { en: 'in the year', es: 'en el año' },
      },
      {
        id: 'haru',
        jp: { ruby: '春[はる]', kana: 'はる', romaji: 'haru' },
        role: 'noun',
        gloss: { en: 'spring', es: 'primavera' },
      },
      {
        id: 'ga',
        jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
        role: 'particle',
        gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
      },
      {
        id: 'ichiban',
        jp: { ruby: 'いちばん', kana: 'いちばん', romaji: 'ichiban' },
        role: 'expr',
        gloss: { en: 'most / #1', es: 'el más / el que más' },
      },
      {
        id: 'suki',
        jp: { ruby: '好[す]きです', kana: 'すきです', romaji: 'suki desu' },
        role: 'adj',
        gloss: { en: 'like', es: 'me gusta' },
      },
      {
        id: 'yori',
        jp: { ruby: 'より', kana: 'より', romaji: 'yori' },
        role: 'particle',
        gloss: { en: 'than', es: 'que (comparativo)' },
      },
    ],
    acceptedTileSequences: [['ichinen', 'haru', 'ga', 'ichiban', 'suki']],
    solution: {
      ruby: '1年[いちねん]で 春[はる]が いちばん 好[す]きです。',
      kana: 'いちねんで はるが いちばん すきです。',
      romaji: 'Ichinen de haru ga ichiban suki desu.',
      tts: 'いちねんで はるが いちばん すきです。',
    },
    grammarNote: {
      en: 'When the scope is a time period or place (1年で, 日本で), attach で directly WITHOUT の中!',
      es: 'Cuando el grupo es un período de tiempo o un lugar (1年で, 日本で), usa で directamente SIN の中.',
    },
    mistakeHints: [
      {
        triggerTileId: 'yori',
        message: {
          en: 'より compares two things. For #1 out of a group, use [Scope] で [Item] が いちばん!',
          es: 'より compara dos cosas. Para destacar el favorito de un grupo, usa [Grupo] で [Elemento] が いちばん.',
        },
      },
    ],
  },
  {
    id: 'arc-ch12-4',
    chapter: 12,
    category: 'ch10-12',
    grammarTag: {
      en: 'Ch. 12 · 〜の中[なか]で いちばん',
      es: 'Cap. 12 · 〜の中[なか]で いちばん',
    },
    contextBadge: { en: 'Ch. 12 · Superlatives (Group)', es: 'Cap. 12 · Superlativos (grupo)' },
    prompt: {
      en: 'Say: "Among the seasons, I like autumn the best."',
      es: 'Di: "De todas las estaciones, el otoño es lo que más me gusta."',
    },
    tiles: [
      {
        id: 'kisetsu',
        jp: { ruby: '季節[きせつ]の 中[なか]で', kana: 'きせつの なかで', romaji: 'kisetsu no naka de' },
        role: 'noun',
        gloss: { en: 'among the seasons', es: 'entre las estaciones' },
      },
      {
        id: 'aki',
        jp: { ruby: '秋[あき]', kana: 'あき', romaji: 'aki' },
        role: 'noun',
        gloss: { en: 'autumn', es: 'otoño' },
      },
      {
        id: 'ga',
        jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
        role: 'particle',
        gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
      },
      {
        id: 'ichiban',
        jp: { ruby: 'いちばん', kana: 'いちばん', romaji: 'ichiban' },
        role: 'expr',
        gloss: { en: 'most / #1', es: 'el más / el que más' },
      },
      {
        id: 'suki',
        jp: { ruby: '好[す]きです', kana: 'すきです', romaji: 'suki desu' },
        role: 'adj',
        gloss: { en: 'like', es: 'me gusta' },
      },
      {
        id: 'o',
        jp: { ruby: 'を', kana: 'を', romaji: 'o' },
        role: 'particle',
        gloss: { en: 'particle (o)', es: 'partícula (o)' },
      },
    ],
    acceptedTileSequences: [['kisetsu', 'aki', 'ga', 'ichiban', 'suki']],
    solution: {
      ruby: '季節[きせつ]の 中[なか]で 秋[あき]が いちばん 好[す]きです。',
      kana: 'きせつの なかで あきが いちばん すきです。',
      romaji: 'Kisetsu no naka de aki ga ichiban suki desu.',
    },
    grammarNote: {
      en: 'For a general noun category (季節, スポーツ, 日本料理), use [Category] の 中で [Item] が いちばん [Adj]です!',
      es: 'Para una categoría general de sustantivos (季節, スポーツ, 日本料理), usa [Categoría] の 中で [Elemento] が いちばん [Adj.]です.',
    },
    mistakeHints: [
      {
        triggerTileId: 'o',
        message: {
          en: 'Always mark the favorite item with が before いちばん 好きです!',
          es: '¡Marca siempre tu favorito con が antes de いちばん 好きです!',
        },
      },
    ],
  },
];

// ============ WAVE 3: VERB STEM FORGE (10 Tactile Stem Drills) ============

const STEM_ENDING_OPTIONS: StemForgeEndingOption[] = [
  {
    id: 'tai',
    jp: { ruby: 'たいです', kana: 'たいです', romaji: 'tai desu' },
    label: { en: 'want to', es: 'quiero' },
  },
  {
    id: 'takunai',
    jp: { ruby: 'たくないです', kana: 'たくないです', romaji: 'takunai desu' },
    label: { en: "don't want to", es: 'no quiero' },
  },
  {
    id: 'takatta',
    jp: { ruby: 'たかったです', kana: 'たかったです', romaji: 'takatta desu' },
    label: { en: 'wanted to', es: 'quería' },
  },
  {
    id: 'ni-ikimasu',
    jp: { ruby: 'に 行[い]きます', kana: 'に いきます', romaji: 'ni ikimasu' },
    label: { en: 'go in order to', es: 'voy a (propósito)' },
  },
];

export const STEM_FORGE_DRILLS: StemForgeItem[] = [
  {
    id: 'sf-1',
    chapter: 13,
    verbGroup: 'I',
    baseVerb: { ruby: '買[か]います', kana: 'かいます', romaji: 'kaimasu' },
    stem: { ruby: '買[か]い', kana: 'かい', romaji: 'kai' },
    targetMeaning: { en: 'go to buy', es: 'ir a comprar' },
    targetEndingId: 'ni-ikimasu',
    endingOptions: STEM_ENDING_OPTIONS,
    result: { ruby: '買[か]いに 行[い]きます', kana: 'かいに いきます', romaji: 'kai ni ikimasu' },
    tip: {
      en: 'Snap off ます (買います → 買い) and attach に 行きます for purpose of going!',
      es: 'Quita ます (買います → 買い) y agrega に 行きます para indicar el propósito.',
    },
  },
  {
    id: 'sf-2',
    chapter: 13,
    verbGroup: 'II',
    baseVerb: { ruby: '食[た]べます', kana: 'たべます', romaji: 'tabemasu' },
    stem: { ruby: '食[た]べ', kana: 'たべ', romaji: 'tabe' },
    targetMeaning: { en: 'want to eat', es: 'quiero comer' },
    targetEndingId: 'tai',
    endingOptions: STEM_ENDING_OPTIONS,
    result: { ruby: '食[た]べたいです', kana: 'たべたいです', romaji: 'tabetai desu' },
    tip: {
      en: '食べます is Group II: drop ます → 食べ + たいです = 食べたいです!',
      es: '食べます es del Grupo II: quita ます → 食べ + たいです = 食べたいです.',
    },
  },
  {
    id: 'sf-3',
    chapter: 13,
    verbGroup: 'I',
    baseVerb: { ruby: '飲[の]みます', kana: 'のみます', romaji: 'nomimasu' },
    stem: { ruby: '飲[の]み', kana: 'のみ', romaji: 'nomi' },
    targetMeaning: { en: 'want to drink', es: 'quiero tomar' },
    targetEndingId: 'tai',
    endingOptions: STEM_ENDING_OPTIONS,
    result: { ruby: '飲[の]みたいです', kana: 'のみたいです', romaji: 'nomitai desu' },
    tip: {
      en: '飲みます → stem 飲み + たいです = 飲みたいです!',
      es: '飲みます → raíz 飲み + たいです = 飲みたいです.',
    },
  },
  {
    id: 'sf-4',
    chapter: 13,
    verbGroup: 'I',
    baseVerb: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
    stem: { ruby: '行[い]き', kana: 'いき', romaji: 'iki' },
    targetMeaning: { en: 'wanted to go', es: 'quería ir' },
    targetEndingId: 'takatta',
    endingOptions: STEM_ENDING_OPTIONS,
    result: { ruby: '行[い]きたかったです', kana: 'いきたかったです', romaji: 'ikitakatta desu' },
    tip: {
      en: 'Past desire uses い-adjective past tense: 行き + たかったです = 行きたかったです!',
      es: 'El deseo en pasado sigue la regla de los adjetivos い: 行き + たかったです = 行きたかったです.',
    },
  },
  {
    id: 'sf-5',
    chapter: 13,
    verbGroup: 'I',
    baseVerb: { ruby: '遊[あそ]びます', kana: 'あそびます', romaji: 'asobimasu' },
    stem: { ruby: '遊[あそ]び', kana: 'あそび', romaji: 'asobi' },
    targetMeaning: { en: 'go to hang out / play', es: 'ir a pasear / pasar el rato' },
    targetEndingId: 'ni-ikimasu',
    endingOptions: STEM_ENDING_OPTIONS,
    result: { ruby: '遊[あそ]びに 行[い]きます', kana: 'あそびに いきます', romaji: 'asobi ni ikimasu' },
    tip: {
      en: '遊びに行きます is one of the most natural everyday Japanese phrases for visiting a friend or going out for fun!',
      es: '遊びに行きます es una de las expresiones más naturales en japonés para ir a visitar a alguien o salir a pasar el rato.',
    },
  },
  {
    id: 'sf-6',
    chapter: 13,
    verbGroup: 'I',
    baseVerb: { ruby: '泳[およ]ぎます', kana: 'およぎます', romaji: 'oyogimasu' },
    stem: { ruby: '泳[およ]ぎ', kana: 'およぎ', romaji: 'oyogi' },
    targetMeaning: { en: 'want to swim', es: 'quiero nadar' },
    targetEndingId: 'tai',
    endingOptions: STEM_ENDING_OPTIONS,
    result: { ruby: '泳[およ]ぎたいです', kana: 'およぎたいです', romaji: 'oyogitai desu' },
    tip: {
      en: '泳ぎます (Group I) → stem 泳ぎ + たいです = 泳ぎたいです!',
      es: '泳ぎます (Grupo I) → raíz 泳ぎ + たいです = 泳ぎたいです.',
    },
  },
  {
    id: 'sf-7',
    chapter: 13,
    verbGroup: 'II',
    baseVerb: { ruby: '迎[むか]えます', kana: 'むかえます', romaji: 'mukaemasu' },
    stem: { ruby: '迎[むか]え', kana: 'むかえ', romaji: 'mukae' },
    targetMeaning: { en: 'go to pick up / meet', es: 'ir a buscar / recibir' },
    targetEndingId: 'ni-ikimasu',
    endingOptions: STEM_ENDING_OPTIONS,
    result: { ruby: '迎[むか]えに 行[い]きます', kana: 'むかえに いきます', romaji: 'mukae ni ikimasu' },
    tip: {
      en: 'Key MNN Ch. 13 verb: 迎えます (Group II) → 迎えに行きます (空港へ友達を迎えに行きます)!',
      es: 'Verbo clave del Cap. 13: 迎えます (Grupo II) → 迎えに行きます (空港へ友達を迎えに行きます).',
    },
  },
  {
    id: 'sf-8',
    chapter: 13,
    verbGroup: 'I',
    baseVerb: { ruby: '働[はたら]きます', kana: 'はたらきます', romaji: 'hatarakimasu' },
    stem: { ruby: '働[はたら]き', kana: 'はたらき', romaji: 'hataraki' },
    targetMeaning: { en: "don't want to work", es: 'no quiero trabajar' },
    targetEndingId: 'takunai',
    endingOptions: STEM_ENDING_OPTIONS,
    result: {
      ruby: '働[はたら]きたくないです',
      kana: 'はたらきたくないです',
      romaji: 'hatarakitakunai desu',
    },
    tip: {
      en: 'Negate 〜たい like an い-adjective: 働き + たくないです = 働きたくないです!',
      es: 'Niega 〜たい como un adjetivo い: 働き + たくないです = 働きたくないです.',
    },
  },
  {
    id: 'sf-9',
    chapter: 13,
    verbGroup: 'II',
    baseVerb: { ruby: '見[み]ます', kana: 'みます', romaji: 'mimasu' },
    stem: { ruby: '見[み]', kana: 'み', romaji: 'mi' },
    targetMeaning: { en: 'wanted to see', es: 'quería ver' },
    targetEndingId: 'takatta',
    endingOptions: STEM_ENDING_OPTIONS,
    result: { ruby: '見[み]たかったです', kana: 'みたかったです', romaji: 'mitakatta desu' },
    tip: {
      en: '見ます is a special 1-syllable Group II verb: stem 見 + たかったです = 見たかったです!',
      es: '見ます es un verbo especial de una sílaba del Grupo II: raíz 見 + たかったです = 見たかったです.',
    },
  },
  {
    id: 'sf-10',
    chapter: 13,
    verbGroup: 'I',
    baseVerb: { ruby: '休[やす]みます', kana: 'やすみます', romaji: 'yasumimasu' },
    stem: { ruby: '休[やす]み', kana: 'やすみ', romaji: 'yasumi' },
    targetMeaning: { en: 'want to rest', es: 'quiero descansar' },
    targetEndingId: 'tai',
    endingOptions: STEM_ENDING_OPTIONS,
    result: { ruby: '休[やす]みたいです', kana: 'やすみたいです', romaji: 'yasumitai desu' },
    tip: {
      en: '休みます → stem 休み + たいです = 休みたいです! (Note: 休み alone is also the noun "break/vacation"!)',
      es: '休みます → raíz 休み + たいです = 休みたいです. (Dato: 休み solo también significa "descanso" o "vacaciones").',
    },
  },
];

// ============ WAVE 3: PARTICLE RUSH / BLITZ (18 Rapid-Fire Particle Drills) ============

export const PARTICLE_BLITZ_ITEMS: ParticleBlitzItem[] = [
  {
    id: 'pb-1',
    chapter: 1,
    before: { ruby: 'わたし', kana: 'わたし', romaji: 'watashi' },
    after: { ruby: '学生[がくせい]です。', kana: 'がくせいです。', romaji: 'gakusei desu.' },
    correctParticles: ['は'],
    choices: ['は', 'を', 'に', 'で'],
    translation: { en: 'I am a student.', es: 'Soy estudiante.' },
    tip: {
      en: 'Ch. 1: は marks the topic of the sentence (A は B です).',
      es: 'Cap. 1: は marca el tema de la oración (A は B です).',
    },
  },
  {
    id: 'pb-2',
    chapter: 2,
    before: { ruby: 'これは わたし', kana: 'これは わたし', romaji: 'kore wa watashi' },
    after: { ruby: '傘[かさ]です。', kana: 'かさです。', romaji: 'kasa desu.' },
    correctParticles: ['の'],
    choices: ['の', 'を', 'へ', 'と'],
    translation: { en: 'This is my umbrella.', es: 'Este es mi paraguas.' },
    tip: {
      en: 'Ch. 2: の connects two nouns to show ownership (わたしの 傘).',
      es: 'Cap. 2: の conecta dos sustantivos para indicar pertenencia (わたしの 傘).',
    },
  },
  {
    id: 'pb-3',
    chapter: 4,
    before: {
      ruby: '毎朝[まいあさ] 7時[しちじ]',
      kana: 'まいあさ しちじ',
      romaji: 'maiasa shichiji',
      tts: 'まいあさ しちじ',
    },
    after: { ruby: '起[お]きます。', kana: 'おきます。', romaji: 'okimasu.' },
    correctParticles: ['に'],
    choices: ['に', 'で', 'へ', 'を'],
    translation: { en: 'Every morning I wake up at 7.', es: 'Todas las mañanas me levanto a las 7.' },
    tip: {
      en: 'Ch. 4: Specific clock times always take に (7時に).',
      es: 'Cap. 4: Las horas exactas siempre llevan に (7時に).',
    },
  },
  {
    id: 'pb-4',
    chapter: 5,
    before: { ruby: '電車[でんしゃ]', kana: 'でんしゃ', romaji: 'densha' },
    after: { ruby: '会社[かいしゃ]へ 行[い]きます。', kana: 'かいしゃへ いきます。', romaji: 'kaisha e ikimasu.' },
    correctParticles: ['で'],
    choices: ['で', 'に', 'を', 'と'],
    translation: { en: 'I go to the company by train.', es: 'Voy a la empresa en tren.' },
    tip: {
      en: 'Ch. 5: で marks the means of transport (電車で = by train).',
      es: 'Cap. 5: で marca el medio de transporte (電車で = en tren).',
    },
  },
  {
    id: 'pb-5',
    chapter: 5,
    before: { ruby: 'あした 京都[きょうと]', kana: 'あした きょうと', romaji: 'ashita Kyouto' },
    after: { ruby: '行[い]きます。', kana: 'いきます。', romaji: 'ikimasu.' },
    correctParticles: ['へ'],
    choices: ['へ', 'で', 'を', 'と'],
    translation: { en: 'Tomorrow I am going to Kyoto.', es: 'Mañana voy a Kioto.' },
    tip: {
      en: 'Ch. 5: へ (pronounced "e") marks the direction of movement with 行きます・来ます・帰ります.',
      es: 'Cap. 5: へ (se pronuncia "e") marca la dirección con 行きます・来ます・帰ります.',
    },
  },
  {
    id: 'pb-6',
    chapter: 5,
    before: { ruby: '友達[ともだち]', kana: 'ともだち', romaji: 'tomodachi' },
    after: {
      ruby: '日本[にほん]へ 来[き]ました。',
      kana: 'にほんへ きました。',
      romaji: 'Nihon e kimashita.',
      tts: 'にほんへ きました。',
    },
    correctParticles: ['と'],
    choices: ['と', 'で', 'を', 'より'],
    translation: { en: 'I came to Japan with a friend.', es: 'Vine a Japón con un amigo.' },
    tip: {
      en: 'Ch. 5: と marks the person you do an action with (友達と).',
      es: 'Cap. 5: と marca la persona con quien haces una acción (友達と).',
    },
    tts: '友達と日本へ来ました。',
  },
  {
    id: 'pb-7',
    chapter: 6,
    before: { ruby: '毎朝[まいあさ] コーヒー', kana: 'まいあさ コーヒー', romaji: 'maiasa koohii' },
    after: { ruby: '飲[の]みます。', kana: 'のみます。', romaji: 'nomimasu.' },
    correctParticles: ['を'],
    choices: ['を', 'が', 'に', 'で'],
    translation: { en: 'Every morning I drink coffee.', es: 'Todas las mañanas tomo café.' },
    tip: {
      en: 'Ch. 6: を marks the direct object of a transitive verb (コーヒーを 飲みます).',
      es: 'Cap. 6: を marca el objeto directo de un verbo transitivo (コーヒーを 飲みます).',
    },
  },
  {
    id: 'pb-8',
    chapter: 6,
    before: { ruby: 'スーパー', kana: 'スーパー', romaji: 'suupaa' },
    after: { ruby: 'りんごを 買[か]いました。', kana: 'りんごを かいました。', romaji: 'ringo o kaimashita.' },
    correctParticles: ['で'],
    choices: ['で', 'に', 'へ', 'を'],
    translation: { en: 'I bought apples at the supermarket.', es: 'Compré manzanas en el supermercado.' },
    tip: {
      en: 'Ch. 6: で marks the place where an action occurs (スーパーで 買いました).',
      es: 'Cap. 6: で marca el lugar donde ocurre una acción (スーパーで 買いました).',
    },
  },
  {
    id: 'pb-9',
    chapter: 7,
    before: { ruby: 'はし', kana: 'はし', romaji: 'hashi' },
    after: { ruby: 'すしを 食[た]べます。', kana: 'すしを たべます。', romaji: 'sushi o tabemasu.' },
    correctParticles: ['で'],
    choices: ['で', 'と', 'に', 'へ'],
    translation: { en: 'I eat sushi with chopsticks.', es: 'Como sushi con palillos.' },
    tip: {
      en: 'Ch. 7: で marks the tool or instrument used (はしで = with chopsticks).',
      es: 'Cap. 7: で marca la herramienta que usas (はしで = con palillos).',
    },
  },
  {
    id: 'pb-10',
    chapter: 7,
    before: { ruby: '母[はは]', kana: 'はは', romaji: 'haha' },
    after: { ruby: '花[はな]を あげました。', kana: 'はなを あげました。', romaji: 'hana o agemashita.' },
    correctParticles: ['に'],
    choices: ['に', 'で', 'を', 'より'],
    translation: { en: 'I gave flowers to my mother.', es: 'Le di flores a mi mamá.' },
    tip: {
      en: 'Ch. 7: に marks the recipient of あげます (母に あげました).',
      es: 'Cap. 7: に marca a quien recibe algo con あげます (母に あげました).',
    },
    tts: '母に花をあげました。',
  },
  {
    id: 'pb-11',
    chapter: 9,
    before: { ruby: 'わたしは 音楽[おんがく]', kana: 'わたしは おんがく', romaji: 'watashi wa ongaku' },
    after: { ruby: '好[す]きです。', kana: 'すきです。', romaji: 'suki desu.' },
    correctParticles: ['が'],
    choices: ['が', 'を', 'に', 'で'],
    translation: { en: 'I like music.', es: 'Me gusta la música.' },
    tip: {
      en: 'Ch. 9: 好き・嫌い・上手・下手 always take が, never を!',
      es: 'Cap. 9: 好き・嫌い・上手・下手 siempre llevan が, ¡nunca を!',
    },
  },
  {
    id: 'pb-12',
    chapter: 10,
    before: { ruby: '机[つくえ]の 上[うえ]', kana: 'つくえの うえ', romaji: 'tsukue no ue' },
    after: { ruby: '本[ほん]が あります。', kana: 'ほんが あります。', romaji: 'hon ga arimasu.' },
    correctParticles: ['に'],
    choices: ['に', 'で', 'へ', 'を'],
    translation: { en: 'There is a book on the desk.', es: 'Hay un libro sobre el escritorio.' },
    tip: {
      en: 'Ch. 10: Existence verbs あります / います mark location with に (机の上に).',
      es: 'Cap. 10: Los verbos de existencia あります / います marcan la ubicación con に (机の上に).',
    },
  },
  {
    id: 'pb-13',
    chapter: 12,
    before: { ruby: '東京[とうきょう]は 京都[きょうと]', kana: 'とうきょうは きょうと', romaji: 'Toukyou wa Kyouto' },
    after: { ruby: '大[おお]きいです。', kana: 'おおきいです。', romaji: 'ookii desu.' },
    correctParticles: ['より'],
    choices: ['より', 'の', 'と', 'へ'],
    translation: { en: 'Tokyo is larger than Kyoto.', es: 'Tokio es más grande que Kioto.' },
    tip: {
      en: 'Ch. 12: A は B より [Adj]です compares two things ("than").',
      es: 'Cap. 12: A は B より [Adj.]です compara dos cosas ("que").',
    },
  },
  {
    id: 'pb-14',
    chapter: 12,
    before: { ruby: '1年[いちねん]', kana: 'いちねん', romaji: 'ichinen', tts: 'いちねん' },
    after: { ruby: '春[はる]が いちばん 好[す]きです。', kana: 'はるが いちばん すきです。', romaji: 'haru ga ichiban suki desu.' },
    correctParticles: ['で'],
    choices: ['で', 'に', 'を', 'より'],
    translation: { en: 'In the whole year, I like spring best.', es: 'De todo el año, la primavera es mi favorita.' },
    tip: {
      en: 'Ch. 12: で sets the scope for superlatives (1年で いちばん).',
      es: 'Cap. 12: で define el grupo en los superlativos (1年で いちばん).',
    },
  },
  {
    id: 'pb-15',
    chapter: 13,
    before: { ruby: '新[あたら]しい カメラ', kana: 'あたらしい カメラ', romaji: 'atarashii kamera' },
    after: { ruby: 'ほしいです。', kana: 'ほしいです。', romaji: 'hoshii desu.' },
    correctParticles: ['が'],
    choices: ['が', 'を', 'に', 'で'],
    translation: { en: 'I want a new camera.', es: 'Quiero una cámara nueva.' },
    tip: {
      en: 'Ch. 13: ほしいです ALWAYS marks the desired noun with が!',
      es: 'Cap. 13: Con ほしいです, lo que quieres SIEMPRE lleva が.',
    },
  },
  {
    id: 'pb-16',
    chapter: 13,
    before: { ruby: 'デパートへ 買[か]い物[もの]', kana: 'デパートへ かいもの', romaji: 'depaato e kaimono' },
    after: { ruby: '行[い]きます。', kana: 'いきます。', romaji: 'ikimasu.' },
    correctParticles: ['に'],
    choices: ['に', 'で', 'を', 'と'],
    translation: { en: 'I go to the department store to shop.', es: 'Voy a la tienda departamental a hacer compras.' },
    tip: {
      en: 'Ch. 13: に marks the purpose of going/coming (買い物に 行きます).',
      es: 'Cap. 13: に marca el propósito al ir o venir (買い物に 行きます).',
    },
  },
  {
    id: 'pb-17',
    chapter: 13,
    before: { ruby: '日本語[にほんご]', kana: 'にほんご', romaji: 'Nihongo', tts: 'にほんご' },
    after: { ruby: '勉強[べんきょう]に 来[き]ました。', kana: 'べんきょうに きました。', romaji: 'benkyou ni kimashita.' },
    correctParticles: ['の'],
    choices: ['の', 'を', 'に', 'で'],
    translation: { en: 'I came to study Japanese.', es: 'Vine a estudiar japonés.' },
    tip: {
      en: 'Ch. 13: Before the action noun 勉強に, link 日本語 with の (日本語の 勉強に)!',
      es: 'Cap. 13: Antes del sustantivo 勉強に, conecta 日本語 con の (日本語の 勉強に).',
    },
  },
  {
    id: 'pb-18',
    chapter: 13,
    before: { ruby: '冷[つめ]たい 水[みず]', kana: 'つめたい みず', romaji: 'tsumetai mizu' },
    after: { ruby: '飲[の]みたいです。', kana: 'のみたいです。', romaji: 'nomitai desu.' },
    correctParticles: ['を', 'が'],
    choices: ['を', 'が', 'に', 'で'],
    translation: { en: 'I want to drink cold water.', es: 'Quiero tomar agua fría.' },
    tip: {
      en: 'Ch. 13 bonus: With transitive verbs + たいです, BOTH を and が are correct!',
      es: 'Extra del Cap. 13: Con verbos transitivos + たいです, ¡tanto を como が son correctos!',
    },
  },
  {
    id: 'pb-19',
    chapter: 14,
    before: { ruby: '今[いま]、雨[あめ]', kana: 'いま、あめ', romaji: 'ima, ame' },
    after: { ruby: '降[ふ]っています。', kana: 'ふっています。', romaji: 'futte imasu.' },
    correctParticles: ['が'],
    choices: ['が', 'を', 'に', 'で'],
    translation: { en: 'It is raining right now.', es: 'Está lloviendo ahora mismo.' },
    tip: {
      en: 'Ch. 14: Natural weather phenomena always mark the subject with が (雨が 降っています).',
      es: 'Cap. 14: Los fenómenos del clima siempre marcan el sujeto con が (雨が 降っています).',
    },
  },
  {
    id: 'pb-20',
    chapter: 14,
    before: {
      ruby: 'あの 信号[しんごう]を 右[みぎ]',
      kana: 'あの しんごうを みぎ',
      romaji: 'ano shingou o migi',
    },
    after: { ruby: '曲[ま]がって ください。', kana: 'まがって ください。', romaji: 'magatte kudasai.' },
    correctParticles: ['へ'],
    choices: ['へ', 'で', 'を', 'と'],
    translation: {
      en: 'Please turn right at that traffic light.',
      es: 'Por favor, dobla a la derecha en ese semáforo.',
    },
    tip: {
      en: 'Ch. 14 directions: Use へ after the turn direction (右へ 曲がって ください).',
      es: 'Cap. 14 (direcciones): usa へ para indicar hacia dónde doblar (右へ 曲がって ください).',
    },
    tts: 'あの信号を右へ曲がってください。',
  },
  {
    id: 'pb-21',
    chapter: 14,
    before: { ruby: 'すみません、ここ', kana: 'すみません、ここ', romaji: 'sumimasen, koko' },
    after: { ruby: '止[と]めて ください。', kana: 'とめて ください。', romaji: 'tomete kudasai.' },
    correctParticles: ['で'],
    choices: ['で', 'へ', 'を', 'が'],
    translation: {
      en: 'Excuse me, please stop here.',
      es: 'Disculpe, deténgase aquí, por favor.',
    },
    tip: {
      en: 'Ch. 14: Use で to mark the spot where the driver performs the action of stopping (ここで 止めて ください).',
      es: 'Cap. 14: Usa で para indicar el lugar donde el chofer frena el taxi (ここで 止めて ください).',
    },
  },
  {
    id: 'pb-22',
    chapter: 14,
    before: {
      ruby: '今[いま]、母[はは]と 電話[でんわ]',
      kana: 'いま、ははと でんわ',
      romaji: 'ima, haha to denwa',
    },
    after: { ruby: '話[はな]しています。', kana: 'はなしています。', romaji: 'hanashite imasu.' },
    correctParticles: ['で'],
    choices: ['で', 'を', 'に', 'へ'],
    translation: {
      en: 'Right now I am talking with my mom on the phone.',
      es: 'Ahora estoy hablando por teléfono con mi mamá.',
    },
    tip: {
      en: 'Ch. 14 + Ch. 7: で marks the means/tool (電話で = by phone), paired with 話しています (am talking).',
      es: 'Cap. 14 + Cap. 7: で marca el medio (電話で = por teléfono), junto con 話しています (estoy hablando).',
    },
    tts: '今、母と電話で話しています。',
  },
  {
    id: 'pb-23',
    chapter: 14,
    before: {
      ruby: '暑[あつ]いですから、エアコン',
      kana: 'あついですから、エアコン',
      romaji: 'atsui desu kara, eakon',
    },
    after: { ruby: 'つけて ください。', kana: 'つけて ください。', romaji: 'tsukete kudasai.' },
    correctParticles: ['を'],
    choices: ['を', 'が', 'に', 'で'],
    translation: {
      en: 'Because it is hot, please turn on the air conditioner.',
      es: 'Como hace calor, enciende el aire acondicionado, por favor.',
    },
    tip: {
      en: 'Ch. 14: つける (turn on) is a transitive verb, so the appliance takes を (エアコンを つけて ください).',
      es: 'Cap. 14: つける (encender) es un verbo transitivo, así que el aparato lleva を (エアコンを つけて ください).',
    },
  },
  {
    id: 'pb-24',
    chapter: 14,
    before: { ruby: 'ここに 名前[なまえ]', kana: 'ここに なまえ', romaji: 'koko ni namae' },
    after: { ruby: '書[か]いて ください。', kana: 'かいて ください。', romaji: 'kaite kudasai.' },
    correctParticles: ['を'],
    choices: ['を', 'が', 'で', 'へ'],
    translation: {
      en: 'Please write your name here.',
      es: 'Por favor, escribe tu nombre aquí.',
    },
    tip: {
      en: 'Ch. 14: Write [what] takes を (名前を), while the spot where the writing lands takes に (ここに)!',
      es: 'Cap. 14: Lo que escribes lleva を (名前を), mientras que el lugar donde queda escrito lleva に (ここに).',
    },
  },
];

// ============ CHAPTER 14: て-FORM FORGE (12 Conjugation Drills) ============

const TE_OPT_TTE: StemForgeEndingOption = {
  id: 'tte',
  jp: { ruby: 'って', kana: 'って', romaji: 'tte' },
  label: { en: 'い・ち・り → って (+ 行きます)', es: 'い・ち・り → って (+ 行きます)' },
};
const TE_OPT_NDE: StemForgeEndingOption = {
  id: 'nde',
  jp: { ruby: 'んで', kana: 'んで', romaji: 'nde' },
  label: { en: 'み・び・に → んで', es: 'み・び・に → んで' },
};
const TE_OPT_ITE: StemForgeEndingOption = {
  id: 'ite',
  jp: { ruby: 'いて', kana: 'いて', romaji: 'ite' },
  label: { en: 'き → いて', es: 'き → いて' },
};
const TE_OPT_IDE: StemForgeEndingOption = {
  id: 'ide',
  jp: { ruby: 'いで', kana: 'いで', romaji: 'ide' },
  label: { en: 'ぎ → いで', es: 'ぎ → いで' },
};
const TE_OPT_SHITE: StemForgeEndingOption = {
  id: 'shite',
  jp: { ruby: 'して', kana: 'して', romaji: 'shite' },
  label: { en: 'し → して', es: 'し → して' },
};
const TE_OPT_TE: StemForgeEndingOption = {
  id: 'te',
  jp: { ruby: 'て', kana: 'て', romaji: 'te' },
  label: { en: 'Group II / III + て', es: 'Grupo II / III + て' },
};

export const TE_FORM_FORGE_DRILLS: StemForgeItem[] = [
  {
    id: 'tf-1',
    chapter: 14,
    verbGroup: 'I',
    baseVerb: { ruby: '待[ま]ちます', kana: 'まちます', romaji: 'machimasu' },
    stem: { ruby: '待[ま]', kana: 'ま', romaji: 'ma' },
    targetMeaning: { en: 'wait (て-form)', es: 'esperar (forma -te)' },
    targetEndingId: 'tte',
    endingOptions: [TE_OPT_TTE, TE_OPT_NDE, TE_OPT_ITE, TE_OPT_TE],
    result: { ruby: '待[ま]って', kana: 'まって', romaji: 'matte' },
    tip: {
      en: 'Group I stems ending in い・ち・り replace that syllable with って: 待ちます → 待って!',
      es: 'En el Grupo I, las terminaciones い・ち・り cambian a って: 待ちます → 待って.',
    },
  },
  {
    id: 'tf-2',
    chapter: 14,
    verbGroup: 'I',
    baseVerb: { ruby: '持[も]ちます', kana: 'もちます', romaji: 'mochimasu' },
    stem: { ruby: '持[も]', kana: 'も', romaji: 'mo' },
    targetMeaning: { en: 'hold / carry (て-form)', es: 'llevar / sostener (forma -te)' },
    targetEndingId: 'tte',
    endingOptions: [TE_OPT_NDE, TE_OPT_TTE, TE_OPT_IDE, TE_OPT_TE],
    result: { ruby: '持[も]って', kana: 'もって', romaji: 'motte' },
    tip: {
      en: '持ちます ends in ち before ます, so ち → って: 持って!',
      es: '持ちます termina en ち antes de ます, así que ち → って: 持って.',
    },
  },
  {
    id: 'tf-3',
    chapter: 14,
    verbGroup: 'I',
    baseVerb: { ruby: '取[と]ります', kana: 'とります', romaji: 'torimasu' },
    stem: { ruby: '取[と]', kana: 'と', romaji: 'to' },
    targetMeaning: { en: 'take / pass (て-form)', es: 'pasar / tomar (forma -te)' },
    targetEndingId: 'tte',
    endingOptions: [TE_OPT_TE, TE_OPT_ITE, TE_OPT_TTE, TE_OPT_NDE],
    result: { ruby: '取[と]って', kana: 'とって', romaji: 'totte' },
    tip: {
      en: 'Group I verb ending in り (取ります): replace り with って → 取って (さとうを 取って ください)!',
      es: 'Verbo del Grupo I en り (取ります): cambia り por って → 取って (さとうを 取って ください).',
    },
  },
  {
    id: 'tf-4',
    chapter: 14,
    verbGroup: 'I',
    baseVerb: { ruby: '呼[よ]びます', kana: 'よびます', romaji: 'yobimasu' },
    stem: { ruby: '呼[よ]', kana: 'よ', romaji: 'yo' },
    targetMeaning: { en: 'call (て-form)', es: 'llamar (forma -te)' },
    targetEndingId: 'nde',
    endingOptions: [TE_OPT_TTE, TE_OPT_NDE, TE_OPT_IDE, TE_OPT_TE],
    result: { ruby: '呼[よ]んで', kana: 'よんで', romaji: 'yonde' },
    tip: {
      en: 'Group I stems ending in み・び・に change to voiced んで: 呼びます → 呼んで!',
      es: 'En el Grupo I, las terminaciones み・び・に cambian a んで: 呼びます → 呼んで.',
    },
  },
  {
    id: 'tf-5',
    chapter: 14,
    verbGroup: 'I',
    baseVerb: { ruby: '飲[の]みます', kana: 'のみます', romaji: 'nomimasu' },
    stem: { ruby: '飲[の]', kana: 'の', romaji: 'no' },
    targetMeaning: { en: 'drink (て-form)', es: 'tomar / beber (forma -te)' },
    targetEndingId: 'nde',
    endingOptions: [TE_OPT_ITE, TE_OPT_TTE, TE_OPT_NDE, TE_OPT_TE],
    result: { ruby: '飲[の]んで', kana: 'のんで', romaji: 'nonde' },
    tip: {
      en: '飲みます ends in み before ます, so み → んで: 飲んで (コーヒーを 飲んでいます)!',
      es: '飲みます termina en み antes de ます, así que み → んで: 飲んで (コーヒーを 飲んでいます).',
    },
  },
  {
    id: 'tf-6',
    chapter: 14,
    verbGroup: 'I',
    baseVerb: { ruby: '書[か]きます', kana: 'かきます', romaji: 'kakimasu' },
    stem: { ruby: '書[か]', kana: 'か', romaji: 'ka' },
    targetMeaning: { en: 'write (て-form)', es: 'escribir (forma -te)' },
    targetEndingId: 'ite',
    endingOptions: [TE_OPT_TTE, TE_OPT_ITE, TE_OPT_IDE, TE_OPT_NDE],
    result: { ruby: '書[か]いて', kana: 'かいて', romaji: 'kaite' },
    tip: {
      en: 'Group I verbs ending in き change き → いて: 書きます → 書いて!',
      es: 'Los verbos del Grupo I en き cambian き → いて: 書きます → 書いて.',
    },
  },
  {
    id: 'tf-7',
    chapter: 14,
    verbGroup: 'I',
    baseVerb: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
    stem: { ruby: '行[い]', kana: 'い', romaji: 'i' },
    targetMeaning: { en: 'go — famous exception! (て-form)', es: 'ir — ¡excepción clave! (forma -te)' },
    targetEndingId: 'tte',
    endingOptions: [TE_OPT_ITE, TE_OPT_IDE, TE_OPT_TTE, TE_OPT_TE],
    result: { ruby: '行[い]って', kana: 'いって', romaji: 'itte' },
    tip: {
      en: 'Watch out! 行きます is the ONE Group I exception to the き → いて rule: 行きます → 行って (never 行いて)!',
      es: '¡Ojo! 行きます es la ÚNICA excepción del Grupo I a la regla き → いて: 行きます → 行って (nunca 行いて).',
    },
  },
  {
    id: 'tf-8',
    chapter: 14,
    verbGroup: 'I',
    baseVerb: { ruby: '急[いそ]ぎます', kana: 'いそぎます', romaji: 'isogimasu' },
    stem: { ruby: '急[いそ]', kana: 'いそ', romaji: 'iso' },
    targetMeaning: { en: 'hurry (て-form)', es: 'apurarse (forma -te)' },
    targetEndingId: 'ide',
    endingOptions: [TE_OPT_ITE, TE_OPT_NDE, TE_OPT_TTE, TE_OPT_IDE],
    result: { ruby: '急[いそ]いで', kana: 'いそいで', romaji: 'isoide' },
    tip: {
      en: 'Group I verbs ending in voiced ぎ keep their voicing and become いで: 急ぎます → 急いで!',
      es: 'Los verbos del Grupo I en ぎ mantienen el sonido sonoro y pasan a いで: 急ぎます → 急いで.',
    },
  },
  {
    id: 'tf-9',
    chapter: 14,
    verbGroup: 'I',
    baseVerb: { ruby: '話[はな]します', kana: 'はなします', romaji: 'hanashimasu' },
    stem: { ruby: '話[はな]', kana: 'はな', romaji: 'hana' },
    targetMeaning: { en: 'speak / talk (て-form)', es: 'hablar (forma -te)' },
    targetEndingId: 'shite',
    endingOptions: [TE_OPT_SHITE, TE_OPT_ITE, TE_OPT_TTE, TE_OPT_NDE],
    result: { ruby: '話[はな]して', kana: 'はなして', romaji: 'hanashite' },
    tip: {
      en: 'Group I verbs ending in し keep し and simply attach て: 話します → 話して!',
      es: 'Los verbos del Grupo I en し conservan し y solo agregan て: 話します → 話して.',
    },
  },
  {
    id: 'tf-10',
    chapter: 14,
    verbGroup: 'II',
    baseVerb: { ruby: '開[あ]けます', kana: 'あけます', romaji: 'akemasu' },
    stem: { ruby: '開[あ]け', kana: 'あけ', romaji: 'ake' },
    targetMeaning: { en: 'open (て-form)', es: 'abrir (forma -te)' },
    targetEndingId: 'te',
    endingOptions: [TE_OPT_TTE, TE_OPT_TE, TE_OPT_NDE, TE_OPT_ITE],
    result: { ruby: '開[あ]けて', kana: 'あけて', romaji: 'akete' },
    tip: {
      en: 'Group II verbs (e-sound stems like 開けます・閉めます・見せます) are super easy: just replace ます with て!',
      es: 'Los verbos del Grupo II (raíz en sonido -e como 開けます・閉めます・見せます) son facilísimos: ¡solo cambia ます por て!',
    },
  },
  {
    id: 'tf-11',
    chapter: 14,
    verbGroup: 'III',
    baseVerb: { ruby: 'コピーします', kana: 'コピーします', romaji: 'kopii shimasu' },
    stem: { ruby: 'コピーし', kana: 'コピーし', romaji: 'kopii shi' },
    targetMeaning: { en: 'make copies (て-form)', es: 'fotocopiar (forma -te)' },
    targetEndingId: 'te',
    endingOptions: [TE_OPT_ITE, TE_OPT_TTE, TE_OPT_TE, TE_OPT_NDE],
    result: { ruby: 'コピーして', kana: 'コピーして', romaji: 'kopii shite' },
    tip: {
      en: 'Group III します verbs always drop ます and add て: コピーします → コピーして!',
      es: 'Los verbos con します del Grupo III siempre quitan ます y agregan て: コピーします → コピーして.',
    },
  },
  {
    id: 'tf-12',
    chapter: 14,
    verbGroup: 'III',
    baseVerb: { ruby: '来[き]ます', kana: 'きます', romaji: 'kimasu' },
    stem: { ruby: '来[き]', kana: 'き', romaji: 'ki' },
    targetMeaning: { en: 'come (て-form)', es: 'venir (forma -te)' },
    targetEndingId: 'te',
    endingOptions: [TE_OPT_ITE, TE_OPT_TTE, TE_OPT_NDE, TE_OPT_TE],
    result: { ruby: '来[き]て', kana: 'きて', romaji: 'kite' },
    tip: {
      en: 'Group III irregular 来ます (きます) drops ます and adds て: 来ます → 来て (きて)!',
      es: 'El irregular 来ます (きます) del Grupo III quita ます y agrega て: 来ます → 来て (きて).',
    },
  },
];

