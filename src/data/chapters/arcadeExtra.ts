import type {
  ArcadeDrill,
  ParticleBlitzItem,
  StemForgeEndingOption,
  StemForgeItem,
} from '../../types/game';

/**
 * Extra Review Arcade content for Minna no Nihongo I — Chapters 15–25:
 * - EXTRA_ARCADE_DRILLS (12 sentence drills spanning Ch. 15–25)
 * - EXTRA_FORGE_DRILLS (10 conjugation drills for Ch. 17 ない, Ch. 18 辞書形, Ch. 19 た, Ch. 25 たら)
 * - EXTRA_PARTICLE_BLITZ (12 rapid-fire particle/connector items spanning Ch. 15–25)
 */
export const EXTRA_ARCADE_DRILLS: ArcadeDrill[] = [
  // ============ CH. 15 (Category: ch11-15) ============
  {
    id: 'arc-ch15-1',
    chapter: 15,
    category: 'ch11-15',
    grammarTag: {
      en: 'Ch. 15 · V-ても いいですか',
      es: 'Cap. 15 · V-ても いいですか',
    },
    contextBadge: { en: 'Ch. 15 · Permission', es: 'Cap. 15 · Permiso' },
    prompt: {
      en: 'Ask politely: "May I take a photo here?"',
      es: 'Pregunta con cortesía: "¿Puedo sacar una foto aquí?"',
    },
    tiles: [
      {
        id: 'kokode',
        jp: { ruby: 'ここで', kana: 'ここで', romaji: 'koko de' },
        role: 'noun',
        gloss: { en: 'here (action place)', es: 'aquí (lugar de acción)' },
      },
      {
        id: 'shashino',
        jp: { ruby: '写真[しゃしん]を', kana: 'しゃしんを', romaji: 'shashin o' },
        role: 'noun',
        gloss: { en: 'photo (obj.)', es: 'foto (obj.)' },
      },
      {
        id: 'tottemo',
        jp: { ruby: '撮[と]っても', kana: 'とっても', romaji: 'tottemo' },
        role: 'verb',
        gloss: { en: 'take photo (tottemo)', es: 'sacar foto (tottemo)' },
      },
      {
        id: 'tottewa',
        jp: { ruby: '撮[と]っては', kana: 'とっては', romaji: 'totte wa' },
        role: 'verb',
        gloss: { en: 'take photo (totte wa)', es: 'sacar foto (totte wa)' },
      },
      {
        id: 'iidesuka',
        jp: { ruby: 'いいですか', kana: 'いいですか', romaji: 'ii desu ka' },
        role: 'desire',
        gloss: { en: 'is it okay?', es: '¿está bien?' },
      },
      {
        id: 'ikemasenka',
        jp: { ruby: 'いけませんか', kana: 'いけませんか', romaji: 'ikemasen ka' },
        role: 'desire',
        gloss: { en: 'must not?', es: '¿no se puede?' },
      },
    ],
    acceptedTileSequences: [['kokode', 'shashino', 'tottemo', 'iidesuka']],
    solution: {
      ruby: 'ここで 写真[しゃしん]を 撮[と]っても いいですか。',
      kana: 'ここで しゃしんを とっても いいですか。',
      romaji: 'Koko de shashin o tottemo ii desu ka.',
    },
    grammarNote: {
      en: 'Ch. 15 permission: V(て-form) + も いいですか asks politely "May I do V?".',
      es: 'Permiso (Cap. 15): V (forma -te) + も いいですか sirve para preguntar con cortesía "¿Puedo...?".',
    },
    mistakeHints: [
      {
        triggerTileId: 'tottewa',
        message: {
          en: '〜ては pairs with prohibition (いけません). To ask permission ("May I?"), use 〜ても いいですか!',
          es: '〜ては va con prohibición (いけません). Para pedir permiso ("¿Puedo?"), usa 〜ても いいですか.',
        },
      },
      {
        triggerTileId: 'ikemasenka',
        message: {
          en: 'To ask politely for permission, end with いいですか: 撮っても いいですか.',
          es: 'Para pedir permiso con cortesía, termina con いいですか: 撮っても いいですか.',
        },
      },
    ],
  },
  {
    id: 'arc-ch15-2',
    chapter: 15,
    category: 'ch11-15',
    grammarTag: {
      en: 'Ch. 15 · V-ては いけません',
      es: 'Cap. 15 · V-ては いけません',
    },
    contextBadge: { en: 'Ch. 15 · Prohibition', es: 'Cap. 15 · Prohibición' },
    prompt: {
      en: 'Say firmly: "You must not park a car here."',
      es: 'Indica la regla: "No se puede estacionar el auto aquí."',
    },
    tiles: [
      {
        id: 'kokoni',
        jp: { ruby: 'ここに', kana: 'ここに', romaji: 'koko ni' },
        role: 'noun',
        gloss: { en: 'here (landing spot)', es: 'aquí (lugar)' },
      },
      {
        id: 'kurumao',
        jp: { ruby: '車[くるま]を', kana: 'くるまを', romaji: 'kuruma o' },
        role: 'noun',
        gloss: { en: 'car (obj.)', es: 'auto (obj.)' },
      },
      {
        id: 'tometewa',
        jp: { ruby: '止[と]めては', kana: 'とめては', romaji: 'tomete wa' },
        role: 'verb',
        gloss: { en: 'park / stop (tomete wa)', es: 'estacionar (tomete wa)' },
      },
      {
        id: 'tometemo',
        jp: { ruby: '止[と]めても', kana: 'とめても', romaji: 'tometemo' },
        role: 'verb',
        gloss: { en: 'park / stop (tometemo)', es: 'estacionar (tometemo)' },
      },
      {
        id: 'ikemasen',
        jp: { ruby: 'いけません', kana: 'いけません', romaji: 'ikemasen' },
        role: 'desire',
        gloss: { en: 'must not', es: 'no se debe / está prohibido' },
      },
      {
        id: 'iidesu',
        jp: { ruby: 'いいです', kana: 'いいです', romaji: 'ii desu' },
        role: 'desire',
        gloss: { en: 'is okay', es: 'está bien' },
      },
    ],
    acceptedTileSequences: [['kokoni', 'kurumao', 'tometewa', 'ikemasen']],
    solution: {
      ruby: 'ここに 車[くるま]を 止[と]めては いけません。',
      kana: 'ここに くるまを とめては いけません。',
      romaji: 'Koko ni kuruma o tomete wa ikemasen.',
    },
    grammarNote: {
      en: 'Ch. 15 prohibition: V(て-form) + は いけません states a rule ("You must not..."). Remember は is pronounced "wa"!',
      es: 'Prohibición (Cap. 15): V (forma -te) + は いけません expresa una regla ("No se puede / Está prohibido..."). Recuerda que は se pronuncia "wa".',
    },
    mistakeHints: [
      {
        triggerTileId: 'tometemo',
        message: {
          en: 'Prohibition always uses ては (NOT ても): 止めては いけません!',
          es: 'La prohibición siempre lleva ては (NO ても): 止めては いけません.',
        },
      },
      {
        triggerTileId: 'iidesu',
        message: {
          en: 'いいです gives permission! To prohibit parking, finish with いけません.',
          es: 'いいです da permiso. Para prohibir estacionar, termina con いけません.',
        },
      },
    ],
  },

  // ============ CH. 16–20 (Category: ch16-20) ============
  {
    id: 'arc-ch16',
    chapter: 16,
    category: 'ch16-20',
    grammarTag: {
      en: 'Ch. 16 · V1-てから、V2',
      es: 'Cap. 16 · V1-てから、V2',
    },
    contextBadge: { en: 'Ch. 16 · Action Sequence', es: 'Cap. 16 · Secuencia' },
    prompt: {
      en: 'Say: "After work finishes, I go to drink coffee."',
      es: 'Di: "Después de que termina el trabajo, voy a tomar café."',
    },
    tiles: [
      {
        id: 'shigotoga',
        jp: { ruby: '仕事[しごと]が', kana: 'しごとが', romaji: 'shigoto ga' },
        role: 'noun',
        gloss: { en: 'work (subj.)', es: 'trabajo (suj.)' },
      },
      {
        id: 'owattekara',
        jp: { ruby: '終[お]わってから、', kana: 'おわってから、', romaji: 'owatte kara,' },
        role: 'verb',
        gloss: { en: 'finish (owatte kara)', es: 'terminar (owatte kara)' },
      },
      {
        id: 'owattakara',
        jp: { ruby: '終[お]わったから、', kana: 'おわったから、', romaji: 'owatta kara,' },
        role: 'verb',
        gloss: { en: 'finish (owatta kara)', es: 'terminar (owatta kara)' },
      },
      {
        id: 'koohiio',
        jp: { ruby: 'コーヒーを', kana: 'コーヒーを', romaji: 'koohii o' },
        role: 'noun',
        gloss: { en: 'coffee (obj.)', es: 'café (obj.)' },
      },
      {
        id: 'nomini',
        jp: { ruby: '飲[の]みに', kana: 'のみに', romaji: 'nomi ni' },
        role: 'verb',
        gloss: { en: 'in order to drink', es: 'a tomar' },
      },
      {
        id: 'ikimasu',
        jp: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
        role: 'verb',
        gloss: { en: 'go', es: 'voy' },
      },
    ],
    acceptedTileSequences: [['shigotoga', 'owattekara', 'koohiio', 'nomini', 'ikimasu']],
    solution: {
      ruby: '仕事[しごと]が 終[お]わってから、コーヒーを 飲[の]みに 行[い]きます。',
      kana: 'しごとが おわってから、コーヒーを のみに いきます。',
      romaji: 'Shigoto ga owatte kara, koohii o nomi ni ikimasu.',
    },
    grammarNote: {
      en: 'Ch. 16 V1-てから、V2 clearly marks sequence ("after doing V1, do V2"). Contrast with たから ("because")!',
      es: 'En el Cap. 16, V1-てから、V2 indica una secuencia clara ("después de V1, hago V2"). ¡No lo confundas con たから ("porque")!',
    },
    mistakeHints: [
      {
        triggerTileId: 'owattakara',
        message: {
          en: '終わったから means "because it finished". For sequence ("AFTER finishing"), use て-form + から: 終わってから!',
          es: '終わったから significa "porque terminó". Para secuencia ("DESPUÉS de terminar"), usa la forma -te + から: 終わってから.',
        },
      },
    ],
  },
  {
    id: 'arc-ch17',
    chapter: 17,
    category: 'ch16-20',
    grammarTag: {
      en: 'Ch. 17 · までに + V-なければ なりません',
      es: 'Cap. 17 · までに + V-なければ なりません',
    },
    contextBadge: { en: 'Ch. 17 · Obligations', es: 'Cap. 17 · Obligaciones' },
    prompt: {
      en: 'Say: "I must return this book by Friday."',
      es: 'Di: "Tengo que devolver este libro a más tardar el viernes."',
    },
    tiles: [
      {
        id: 'kinyoubi',
        jp: { ruby: '金曜日[きんようび]', kana: 'きんようび', romaji: 'kinyoubi' },
        role: 'time',
        gloss: { en: 'Friday', es: 'viernes' },
      },
      {
        id: 'madeni',
        jp: { ruby: 'までに', kana: 'までに', romaji: 'made ni' },
        role: 'particle',
        gloss: { en: 'by (made ni)', es: 'para / antes de (made ni)' },
      },
      {
        id: 'made',
        jp: { ruby: 'まで', kana: 'まで', romaji: 'made' },
        role: 'particle',
        gloss: { en: 'until (made)', es: 'hasta (made)' },
      },
      {
        id: 'konohono',
        jp: { ruby: 'この 本[ほん]を', kana: 'この ほんを', romaji: 'kono hon o' },
        role: 'noun',
        gloss: { en: 'this book (obj.)', es: 'este libro (obj.)' },
      },
      {
        id: 'kaesanakereba',
        jp: { ruby: '返[かえ]さなければ', kana: 'かえさなければ', romaji: 'kaesanakereba' },
        role: 'verb',
        gloss: { en: 'return (nakereba)', es: 'devolver (nakereba)' },
      },
      {
        id: 'kaesanaide',
        jp: { ruby: '返[かえ]さないで', kana: 'かえさないで', romaji: 'kaesanaide' },
        role: 'verb',
        gloss: { en: 'return (naide)', es: 'devolver (naide)' },
      },
      {
        id: 'narimasen',
        jp: { ruby: 'なりません', kana: 'なりません', romaji: 'narimasen' },
        role: 'desire',
        gloss: { en: 'must (narimasen)', es: 'tener que (narimasen)' },
      },
    ],
    acceptedTileSequences: [
      ['kinyoubi', 'madeni', 'konohono', 'kaesanakereba', 'narimasen'],
      ['konohono', 'kinyoubi', 'madeni', 'kaesanakereba', 'narimasen'],
    ],
    solution: {
      ruby: '金曜日[きんようび]までに この 本[ほん]を 返[かえ]さなければ なりません。',
      kana: 'きんようびまでに この ほんを かえさなければ なりません。',
      romaji: 'Kinyoubi made ni kono hon o kaesanakereba narimasen.',
    },
    grammarNote: {
      en: 'Ch. 17 obligation: drop い from ない-form and add ければ なりません (返さない → 返さなければ なりません). Deadlines always take までに!',
      es: 'Obligación (Cap. 17): quita い de la forma -nai y agrega ければ なりません (返さない → 返さなければ なりません). Los plazos límite siempre llevan までに.',
    },
    mistakeHints: [
      {
        triggerTileId: 'made',
        message: {
          en: 'まで means continuously "until". For a one-time deadline ("by Friday"), use までに!',
          es: 'まで indica continuidad ("hasta"). Para una fecha límite ("a más tardar el viernes"), usa までに.',
        },
      },
      {
        triggerTileId: 'kaesanaide',
        message: {
          en: '返さないで goes with ください ("please don’t return"). For "must return", use 返さなければ なりません!',
          es: '返さないで va con ください ("por favor no devuelvas"). Para "tengo que devolver", usa 返さなければ なりません.',
        },
      },
    ],
  },
  {
    id: 'arc-ch18',
    chapter: 18,
    category: 'ch16-20',
    grammarTag: {
      en: 'Ch. 18 · V-辞書形[じしょけい] ことが できます',
      es: 'Cap. 18 · V-辞書形[じしょけい] ことが できます',
    },
    contextBadge: { en: 'Ch. 18 · Ability', es: 'Cap. 18 · Habilidad' },
    prompt: {
      en: 'Say: "I can read kanji."',
      es: 'Di: "Puedo leer kanji."',
    },
    tiles: [
      {
        id: 'watashiwa',
        jp: { ruby: 'わたしは', kana: 'わたしは', romaji: 'watashi wa' },
        role: 'noun',
        gloss: { en: 'I (topic)', es: 'yo (tema)' },
      },
      {
        id: 'kanjio',
        jp: { ruby: '漢字[かんじ]を', kana: 'かんじを', romaji: 'kanji o' },
        role: 'noun',
        gloss: { en: 'kanji (obj.)', es: 'kanji (obj.)' },
      },
      {
        id: 'yomu',
        jp: { ruby: '読[よ]む', kana: 'よむ', romaji: 'yomu' },
        role: 'verb',
        gloss: { en: 'read (yomu)', es: 'leer (yomu)' },
      },
      {
        id: 'yomimasu',
        jp: { ruby: '読[よ]みます', kana: 'よみます', romaji: 'yomimasu' },
        role: 'verb',
        gloss: { en: 'read (yomimasu)', es: 'leer (yomimasu)' },
      },
      {
        id: 'kotoga',
        jp: { ruby: 'ことが', kana: 'ことが', romaji: 'koto ga' },
        role: 'noun',
        gloss: { en: 'doing (koto ga)', es: 'hacerlo (koto ga)' },
      },
      {
        id: 'kotoo',
        jp: { ruby: 'ことを', kana: 'ことを', romaji: 'koto o' },
        role: 'noun',
        gloss: { en: 'doing (koto o)', es: 'hacerlo (koto o)' },
      },
      {
        id: 'dekimasu',
        jp: { ruby: 'できます', kana: 'できます', romaji: 'dekimasu' },
        role: 'verb',
        gloss: { en: 'can / be able to', es: 'puedo' },
      },
    ],
    acceptedTileSequences: [['watashiwa', 'kanjio', 'yomu', 'kotoga', 'dekimasu']],
    solution: {
      ruby: 'わたしは 漢字[かんじ]を 読[よ]む ことが できます。',
      kana: 'わたしは かんじを よむ ことが できます。',
      romaji: 'Watashi wa kanji o yomu koto ga dekimasu.',
    },
    grammarNote: {
      en: 'Ch. 18 ability: [V-辞書形] + ことが できます ("can do V"). Always use dictionary form (読む) and particle が before できます!',
      es: 'Habilidad (Cap. 18): [forma diccionario] + ことが できます ("puedo / sé hacer..."). Usa siempre la forma diccionario (読む) y la partícula が antes de できます.',
    },
    mistakeHints: [
      {
        triggerTileId: 'yomimasu',
        message: {
          en: 'Before ことが できます, switch the verb to dictionary form: 読みます → 読む!',
          es: 'Antes de ことが できます, cambia el verbo a forma diccionario: 読みます → 読む.',
        },
      },
      {
        triggerTileId: 'kotoo',
        message: {
          en: 'できます always takes particle が (ことが できます), never を!',
          es: 'できます siempre lleva la partícula が (ことが できます), nunca を.',
        },
      },
    ],
  },
  {
    id: 'arc-ch19',
    chapter: 19,
    category: 'ch16-20',
    grammarTag: {
      en: 'Ch. 19 · V-た ことが あります',
      es: 'Cap. 19 · V-た ことが あります',
    },
    contextBadge: { en: 'Ch. 19 · Experience', es: 'Cap. 19 · Experiencias' },
    prompt: {
      en: 'Say: "I have been to Hokkaido before."',
      es: 'Di: "Alguna vez fui a Hokkaido."',
    },
    tiles: [
      {
        id: 'hokkaidoue',
        jp: { ruby: '北海道[ほっかいどう]へ', kana: 'ほっかいどうへ', romaji: 'Hokkaidou e' },
        role: 'noun',
        gloss: { en: 'to Hokkaido', es: 'a Hokkaido' },
      },
      {
        id: 'itta',
        jp: { ruby: '行[い]った', kana: 'いった', romaji: 'itta', tts: 'いった' },
        role: 'verb',
        gloss: { en: 'go (itta)', es: 'ir (itta)' },
      },
      {
        id: 'iku',
        jp: { ruby: '行[い]く', kana: 'いく', romaji: 'iku' },
        role: 'verb',
        gloss: { en: 'go (iku)', es: 'ir (iku)' },
      },
      {
        id: 'kotoga',
        jp: { ruby: 'ことが', kana: 'ことが', romaji: 'koto ga' },
        role: 'noun',
        gloss: { en: 'experience (koto ga)', es: 'experiencia (koto ga)' },
      },
      {
        id: 'arimasu',
        jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
        role: 'verb',
        gloss: { en: 'have (arimasu)', es: 'tener / haber (arimasu)' },
      },
      {
        id: 'arimashita',
        jp: { ruby: 'ありました', kana: 'ありました', romaji: 'arimashita' },
        role: 'verb',
        gloss: { en: 'had (arimashita)', es: 'tuvo / hubo (arimashita)' },
      },
    ],
    acceptedTileSequences: [['hokkaidoue', 'itta', 'kotoga', 'arimasu']],
    solution: {
      ruby: '北海道[ほっかいどう]へ 行[い]った ことが あります。',
      kana: 'ほっかいどうへ いった ことが あります。',
      romaji: 'Hokkaidou e itta koto ga arimasu.',
      tts: 'ほっかいどうへ いった ことが あります。',
    },
    grammarNote: {
      en: 'Ch. 19 past experience: V(た-form) + ことが あります ("have done V before"). Keep あります in present tense—you still possess that life experience now!',
      es: 'Experiencias (Cap. 19): V (forma -ta) + ことが あります ("alguna vez hice..."). Mantén あります en presente porque es una experiencia que tienes hoy.',
    },
    mistakeHints: [
      {
        triggerTileId: 'iku',
        message: {
          en: 'Past experience ALWAYS uses the た-form before ことが あります: 行った ことが あります!',
          es: 'Las experiencias pasadas SIEMPRE llevan la forma -ta antes de ことが あります: 行った ことが あります.',
        },
      },
      {
        triggerTileId: 'arimashita',
        message: {
          en: 'Keep the end in present tense あります (not ありました) when saying you have the experience!',
          es: 'Mantén el final en presente あります (no ありました) al hablar de experiencias que tienes.',
        },
      },
    ],
  },
  {
    id: 'arc-ch20',
    chapter: 20,
    category: 'ch16-20',
    grammarTag: {
      en: 'Ch. 20 · 普通形[ふつうけい]の質問[しつもん]',
      es: 'Cap. 20 · 普通形[ふつうけい]の質問[しつもん]',
    },
    contextBadge: { en: 'Ch. 20 · Casual Style', es: 'Cap. 20 · Estilo informal' },
    prompt: {
      en: 'Ask a close friend casually: "Did you watch that movie yesterday?"',
      es: 'Pregúntale a un amigo en confianza: "¿Viste esa película ayer?"',
    },
    tiles: [
      {
        id: 'kinou',
        jp: { ruby: 'きのう', kana: 'きのう', romaji: 'kinou' },
        role: 'time',
        gloss: { en: 'yesterday', es: 'ayer' },
      },
      {
        id: 'anoeiga',
        jp: { ruby: 'あの 映画[えいが]', kana: 'あの えいが', romaji: 'ano eiga' },
        role: 'noun',
        gloss: { en: 'that movie', es: 'esa película' },
      },
      {
        id: 'mita-q',
        jp: { ruby: '見[み]た？', kana: 'みた？', romaji: 'mita?' },
        role: 'verb',
        gloss: { en: 'watch (mita?)', es: 'ver (mita?)' },
      },
      {
        id: 'mitaka',
        jp: { ruby: '見[み]たか？', kana: 'みたか？', romaji: 'mita ka?' },
        role: 'verb',
        gloss: { en: 'watch (mita ka?)', es: 'ver (mita ka?)' },
      },
      {
        id: 'mimashitaka',
        jp: { ruby: '見[み]ましたか？', kana: 'みましたか？', romaji: 'mimashita ka?' },
        role: 'verb',
        gloss: { en: 'watch (mimashita ka?)', es: 'ver (mimashita ka?)' },
      },
    ],
    acceptedTileSequences: [['kinou', 'anoeiga', 'mita-q']],
    solution: {
      ruby: 'きのう あの 映画[えいが] 見[み]た？',
      kana: 'きのう あの えいが みた？',
      romaji: 'Kinou ano eiga mita?',
    },
    extraAcceptedInputs: [
      'きのうあの映画を見た',
      'きのうあのえいがをみた',
      'kinou ano eiga o mita',
    ],
    grammarNote: {
      en: 'Ch. 20 casual talk: use plain past 見た with rising intonation (no か!) and naturally drop を in friendly conversation.',
      es: 'Charla informal (Cap. 20): usa el pasado informal 見た con entonación ascendente (¡sin か!) y omite を de manera natural entre amigos.',
    },
    mistakeHints: [
      {
        triggerTileId: 'mitaka',
        message: {
          en: 'Drop か in friendly casual questions! Simply ask 見た？ with rising pitch.',
          es: 'Quita か en preguntas informales entre amigos: pregunta simplemente 見た？ subiendo la voz.',
        },
      },
      {
        triggerTileId: 'mimashitaka',
        message: {
          en: '見ましたか is polite style! Switch to plain past 見た？ for a close friend.',
          es: '見ましたか es estilo cortés. Cambia al pasado informal 見た？ con un amigo cercano.',
        },
      },
    ],
  },

  // ============ CH. 21–25 (Category: ch21-25) ============
  {
    id: 'arc-ch21',
    chapter: 21,
    category: 'ch21-25',
    grammarTag: {
      en: 'Ch. 21 · 普通形[ふつうけい] と 思[おも]います',
      es: 'Cap. 21 · 普通形[ふつうけい] と 思[おも]います',
    },
    contextBadge: { en: 'Ch. 21 · Opinions', es: 'Cap. 21 · Opiniones' },
    prompt: {
      en: 'Say: "I think Japanese is interesting."',
      es: 'Di: "Creo que el japonés es interesante."',
    },
    tiles: [
      {
        id: 'nihongowa',
        jp: { ruby: '日本語[にほんご]は', kana: 'にほんごは', romaji: 'Nihongo wa', tts: 'にほんごは' },
        role: 'noun',
        gloss: { en: 'Japanese (topic)', es: 'japonés (tema)' },
      },
      {
        id: 'omoshiroi',
        jp: { ruby: 'おもしろい', kana: 'おもしろい', romaji: 'omoshiroi' },
        role: 'adj',
        gloss: { en: 'interesting (omoshiroi)', es: 'interesante (omoshiroi)' },
      },
      {
        id: 'omoshiroida',
        jp: { ruby: 'おもしろいだ', kana: 'おもしろいだ', romaji: 'omoshiroi da' },
        role: 'adj',
        gloss: { en: 'interesting (omoshiroi da)', es: 'interesante (omoshiroi da)' },
      },
      {
        id: 'omoshiroidesu',
        jp: { ruby: 'おもしろいです', kana: 'おもしろいです', romaji: 'omoshiroi desu' },
        role: 'adj',
        gloss: { en: 'interesting (omoshiroi desu)', es: 'interesante (omoshiroi desu)' },
      },
      {
        id: 'toomoimasu',
        jp: { ruby: 'と 思[おも]います', kana: 'と おもいます', romaji: 'to omoimasu' },
        role: 'desire',
        gloss: { en: 'I think that', es: 'creo que' },
      },
    ],
    acceptedTileSequences: [['nihongowa', 'omoshiroi', 'toomoimasu']],
    solution: {
      ruby: '日本語[にほんご]は おもしろいと 思[おも]います。',
      kana: 'にほんごは おもしろいと おもいます。',
      romaji: 'Nihongo wa omoshiroi to omoimasu.',
      tts: 'にほんごは おもしろいと おもいます。',
    },
    grammarNote: {
      en: 'Ch. 21 opinions: い-adjectives drop です and attach directly to と 思います (NEVER add だ after an い-adjective!).',
      es: 'Opiniones (Cap. 21): los adjetivos い quitan です y se unen directo a と 思います (¡nunca agregues だ tras un adjetivo い!).',
    },
    mistakeHints: [
      {
        triggerTileId: 'omoshiroida',
        message: {
          en: 'Never add だ to an い-adjective! Only nouns and な-adjectives take だ before と 思います.',
          es: '¡Nunca agregues だ a un adjetivo い! Solo los sustantivos y adjetivos な llevan だ antes de と 思います.',
        },
      },
      {
        triggerTileId: 'omoshiroidesu',
        message: {
          en: 'Use plain form おもしろい before と 思います, not polite おもしろいです!',
          es: 'Usa la forma informal おもしろい antes de と 思います, no el cortés おもしろいです.',
        },
      },
    ],
  },
  {
    id: 'arc-ch22',
    chapter: 22,
    category: 'ch21-25',
    grammarTag: {
      en: 'Ch. 22 · (普通形[ふつうけい]) + N',
      es: 'Cap. 22 · (普通形[ふつうけい]) + N',
    },
    contextBadge: { en: 'Ch. 22 · Relative Clauses', es: 'Cap. 22 · Oraciones relativas' },
    prompt: {
      en: 'Say: "This is the cake that my mother made."',
      es: 'Di: "Este es el pastel que hizo mi mamá."',
    },
    tiles: [
      {
        id: 'korewa',
        jp: { ruby: 'これは', kana: 'これは', romaji: 'kore wa' },
        role: 'noun',
        gloss: { en: 'this (topic)', es: 'este (tema)' },
      },
      {
        id: 'haha',
        jp: { ruby: '母[はは]', kana: 'はは', romaji: 'haha' },
        role: 'noun',
        gloss: { en: 'my mother', es: 'mi mamá' },
      },
      {
        id: 'ga',
        jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
        role: 'particle',
        gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
      },
      {
        id: 'wa',
        jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
        role: 'particle',
        gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
      },
      {
        id: 'tsukutta',
        jp: { ruby: '作[つく]った', kana: 'つくった', romaji: 'tsukutta' },
        role: 'verb',
        gloss: { en: 'make (tsukutta)', es: 'hacer (tsukutta)' },
      },
      {
        id: 'tsukurimashita',
        jp: { ruby: '作[つく]りました', kana: 'つくりました', romaji: 'tsukurimashita' },
        role: 'verb',
        gloss: { en: 'make (tsukurimashita)', es: 'hacer (tsukurimashita)' },
      },
      {
        id: 'keekidesu',
        jp: { ruby: 'ケーキです', kana: 'ケーキです', romaji: 'keeki desu' },
        role: 'noun',
        gloss: { en: 'is a cake', es: 'es un pastel' },
      },
    ],
    acceptedTileSequences: [['korewa', 'haha', 'ga', 'tsukutta', 'keekidesu']],
    solution: {
      ruby: 'これは 母[はは]が 作[つく]った ケーキです。',
      kana: 'これは ははが つくった ケーキです。',
      romaji: 'Kore wa haha ga tsukutta keeki desu.',
    },
    grammarNote: {
      en: 'Ch. 22 relative clauses: mark the subject inside the modifying clause with が (母が) and put the verb in plain form (作った) right before ケーキ!',
      es: 'Oraciones relativas (Cap. 22): marca el sujeto interno con が (母が) y pon el verbo en forma informal (作った) justo delante de ケーキ.',
    },
    mistakeHints: [
      {
        triggerTileId: 'wa',
        message: {
          en: 'Inside a noun-modifying clause, the subject always takes が (母が), never は!',
          es: 'Dentro de una cláusula que describe un sustantivo, el sujeto siempre lleva が (母が), nunca は.',
        },
      },
      {
        triggerTileId: 'tsukurimashita',
        message: {
          en: 'Use plain past 作った right before ケーキです, not polite 作りました!',
          es: 'Usa el pasado informal 作った antes de ケーキです, no el cortés 作りました.',
        },
      },
    ],
  },
  {
    id: 'arc-ch23',
    chapter: 23,
    category: 'ch21-25',
    grammarTag: {
      en: 'Ch. 23 · V-辞書形[じしょけい] と (道案内[みちあんない])',
      es: 'Cap. 23 · V-辞書形[じしょけい] と (道案内[みちあんない])',
    },
    contextBadge: { en: 'Ch. 23 · Directions', es: 'Cap. 23 · Direcciones' },
    prompt: {
      en: 'Say: "If you turn right at that corner, there is a post office."',
      es: 'Di: "Si doblas a la derecha en esa esquina, hay una oficina de correos."',
    },
    tiles: [
      {
        id: 'anokadoo',
        jp: { ruby: 'あの 角[かど]を', kana: 'あの かどを', romaji: 'ano kado o' },
        role: 'noun',
        gloss: { en: 'at that corner', es: 'en esa esquina' },
      },
      {
        id: 'migie',
        jp: { ruby: '右[みぎ]へ', kana: 'みぎへ', romaji: 'migi e' },
        role: 'noun',
        gloss: { en: 'to the right', es: 'a la derecha' },
      },
      {
        id: 'magaru',
        jp: { ruby: '曲[ま]がる', kana: 'まがる', romaji: 'magaru' },
        role: 'verb',
        gloss: { en: 'turn (magaru)', es: 'doblar (magaru)' },
      },
      {
        id: 'magatta',
        jp: { ruby: '曲[ま]がった', kana: 'まがった', romaji: 'magatta' },
        role: 'verb',
        gloss: { en: 'turn (magatta)', es: 'doblar (magatta)' },
      },
      {
        id: 'to',
        jp: { ruby: 'と、', kana: 'と、', romaji: 'to,' },
        role: 'particle',
        gloss: { en: 'then / if (to)', es: 'al doblar / si (to)' },
      },
      {
        id: 'yuubinkyokuga',
        jp: { ruby: '郵便局[ゆうびんきょく]が', kana: 'ゆうびんきょくが', romaji: 'yuubinkyoku ga' },
        role: 'noun',
        gloss: { en: 'post office (subj.)', es: 'oficina de correos (suj.)' },
      },
      {
        id: 'arimasu',
        jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
        role: 'verb',
        gloss: { en: 'exists / is', es: 'hay / está' },
      },
    ],
    acceptedTileSequences: [['anokadoo', 'migie', 'magaru', 'to', 'yuubinkyokuga', 'arimasu']],
    solution: {
      ruby: 'あの 角[かど]を 右[みぎ]へ 曲[ま]がると、郵便局[ゆうびんきょく]が あります。',
      kana: 'あの かどを みぎへ まがると、ゆうびんきょくが あります。',
      romaji: 'Ano kado o migi e magaru to, yuubinkyoku ga arimasu.',
      tts: 'あのかどを右へ曲がると、郵便局があります。',
    },
    grammarNote: {
      en: 'Ch. 23 directions: mark the corner with を and attach と to the dictionary form (曲がると) to state what lies right ahead.',
      es: 'Direcciones (Cap. 23): marca la esquina con を y une と a la forma diccionario (曲がると) para indicar lo que encontrarás enseguida.',
    },
    mistakeHints: [
      {
        triggerTileId: 'magatta',
        message: {
          en: 'Conditional と ALWAYS follows dictionary form (曲がると), never past た-form!',
          es: 'El condicional と SIEMPRE sigue a la forma diccionario (曲がると), nunca a la forma -ta.',
        },
      },
    ],
  },
  {
    id: 'arc-ch24',
    chapter: 24,
    category: 'ch21-25',
    grammarTag: {
      en: 'Ch. 24 · V-て くれます',
      es: 'Cap. 24 · V-て くれます',
    },
    contextBadge: { en: 'Ch. 24 · Favors', es: 'Cap. 24 · Favores' },
    prompt: {
      en: 'Say gratefully: "Kenji kindly lent me an umbrella."',
      es: 'Di con gratitud: "Kenji me prestó un paraguas."',
    },
    tiles: [
      {
        id: 'kenjisanga',
        jp: { ruby: 'けんじさんが', kana: 'けんじさんが', romaji: 'Kenji-san ga' },
        role: 'noun',
        gloss: { en: 'Kenji (subj.)', es: 'Kenji (suj.)' },
      },
      {
        id: 'kasao',
        jp: { ruby: '傘[かさ]を', kana: 'かさを', romaji: 'kasa o', tts: 'かさを' },
        role: 'noun',
        gloss: { en: 'umbrella (obj.)', es: 'paraguas (obj.)' },
      },
      {
        id: 'kashite',
        jp: { ruby: '貸[か]して', kana: 'かして', romaji: 'kashite' },
        role: 'verb',
        gloss: { en: 'lend (te-form)', es: 'prestar (forma -te)' },
      },
      {
        id: 'kuremashita',
        jp: { ruby: 'くれました', kana: 'くれました', romaji: 'kuremashita' },
        role: 'verb',
        gloss: { en: 'for me (kuremashita)', es: 'por mí (kuremashita)' },
      },
      {
        id: 'agemashita',
        jp: { ruby: 'あげました', kana: 'あげました', romaji: 'agemashita' },
        role: 'verb',
        gloss: { en: 'for other (agemashita)', es: 'por otro (agemashita)' },
      },
      {
        id: 'moraimashita',
        jp: { ruby: 'もらいました', kana: 'もらいました', romaji: 'moraimashita' },
        role: 'verb',
        gloss: { en: 'received (moraimashita)', es: 'recibió (moraimashita)' },
      },
    ],
    acceptedTileSequences: [['kenjisanga', 'kasao', 'kashite', 'kuremashita']],
    solution: {
      ruby: 'けんじさんが 傘[かさ]を 貸[か]して くれました。',
      kana: 'けんじさんが かさを かして くれました。',
      romaji: 'Kenji-san ga kasa o kashite kuremashita.',
      tts: 'けんじさんが かさを かして くれました。',
    },
    grammarNote: {
      en: 'Ch. 24 gratitude: when someone kindly does an action FOR YOU as the subject (けんじさんが), use V-て くれました!',
      es: 'Gratitud (Cap. 24): cuando otra persona es el sujeto (けんじさんが) y hace un favor POR TI, usa V-て くれました.',
    },
    mistakeHints: [
      {
        triggerTileId: 'agemashita',
        message: {
          en: 'Never use あげました when YOU receive the kindness—use 貸して くれました!',
          es: 'Nunca uses あげました cuando TÚ recibes el favor: usa 貸して くれました.',
        },
      },
      {
        triggerTileId: 'moraimashita',
        message: {
          en: 'With けんじさんが as subject, もらいました would mean someone lent an umbrella to Kenji! Use くれました.',
          es: 'Con けんじさんが como sujeto, もらいました significaría que alguien le prestó a Kenji. Usa くれました.',
        },
      },
    ],
  },
  {
    id: 'arc-ch25',
    chapter: 25,
    category: 'ch21-25',
    grammarTag: {
      en: 'Ch. 25 · V-たら (条件[じょうけん])',
      es: 'Cap. 25 · V-たら (条件[じょうけん])',
    },
    contextBadge: { en: 'Ch. 25 · Conditionals', es: 'Cap. 25 · Condicionales' },
    prompt: {
      en: 'Say: "If I have time, I want to go to Okinawa."',
      es: 'Di: "Si tengo tiempo, quiero ir a Okinawa."',
    },
    tiles: [
      {
        id: 'jikanga',
        jp: { ruby: '時間[じかん]が', kana: 'じかんが', romaji: 'jikan ga' },
        role: 'noun',
        gloss: { en: 'time (subj.)', es: 'tiempo (suj.)' },
      },
      {
        id: 'attara',
        jp: { ruby: 'あったら、', kana: 'あったら、', romaji: 'attara,' },
        role: 'verb',
        gloss: { en: 'have (attara)', es: 'tener (attara)' },
      },
      {
        id: 'arutara',
        jp: { ruby: 'あるたら、', kana: 'あるたら、', romaji: 'arutara,' },
        role: 'verb',
        gloss: { en: 'have (arutara)', es: 'tener (arutara)' },
      },
      {
        id: 'attemo',
        jp: { ruby: 'あっても、', kana: 'あっても、', romaji: 'attemo,' },
        role: 'verb',
        gloss: { en: 'have (attemo)', es: 'tener (attemo)' },
      },
      {
        id: 'okinawae',
        jp: { ruby: '沖縄[おきなわ]へ', kana: 'おきなわへ', romaji: 'Okinawa e' },
        role: 'noun',
        gloss: { en: 'to Okinawa', es: 'a Okinawa' },
      },
      {
        id: 'ikitaidesu',
        jp: { ruby: '行[い]きたいです', kana: 'いきたいです', romaji: 'ikitai desu' },
        role: 'desire',
        gloss: { en: 'want to go', es: 'quiero ir' },
      },
    ],
    acceptedTileSequences: [['jikanga', 'attara', 'okinawae', 'ikitaidesu']],
    solution: {
      ruby: '時間[じかん]が あったら、沖縄[おきなわ]へ 行[い]きたいです。',
      kana: 'じかんが あったら、おきなわへ いきたいです。',
      romaji: 'Jikan ga attara, Okinawa e ikitai desu.',
    },
    grammarNote: {
      en: 'Ch. 25 〜たら: form it by adding ら to the plain past た-form (あります → あった → あったら), and pair it freely with wishes like 行きたいです!',
      es: 'Condicional -tara (Cap. 25): fórmalo agregando ら a la forma -ta (あります → あった → あったら) y combínalo libremente con deseos como 行きたいです.',
    },
    mistakeHints: [
      {
        triggerTileId: 'arutara',
        message: {
          en: 'Add ら to the past た-form (あった + ら = あったら), never to dictionary form ある!',
          es: 'Agrega ら a la forma -ta (あった + ら = あったら), nunca a la forma diccionario ある.',
        },
      },
      {
        triggerTileId: 'attemo',
        message: {
          en: 'あっても means "even if I have time". For "IF I have time", use あったら!',
          es: 'あっても significa "aunque tenga tiempo". Para "SI tengo tiempo", usa あったら.',
        },
      },
    ],
  },
];

// ============ EXTRA VERB FORGE DRILLS (10 Drills: Ch. 17 ない, Ch. 18 辞書形, Ch. 19 た, Ch. 25 たら) ============

// Ch. 17 ない-form options
const NAI_OPT_WANAI: StemForgeEndingOption = {
  id: 'wanai',
  jp: { ruby: 'わない', kana: 'わない', romaji: 'wanai' },
  label: { en: 'い → わない (Group I)', es: 'い → わない (Grupo I)' },
};
const NAI_OPT_ANAI: StemForgeEndingOption = {
  id: 'anai',
  jp: { ruby: 'あない', kana: 'あない', romaji: 'anai' },
  label: { en: 'い → あない', es: 'い → あない' },
};
const NAI_OPT_KANAI: StemForgeEndingOption = {
  id: 'kanai',
  jp: { ruby: 'かない', kana: 'かない', romaji: 'kanai' },
  label: { en: 'き → かない (Group I)', es: 'き → かない (Grupo I)' },
};
const NAI_OPT_KINAI: StemForgeEndingOption = {
  id: 'kinai',
  jp: { ruby: 'きない', kana: 'きない', romaji: 'kinai' },
  label: { en: 'き → きない', es: 'き → きない' },
};
const NAI_OPT_GANAI: StemForgeEndingOption = {
  id: 'ganai',
  jp: { ruby: 'がない', kana: 'がない', romaji: 'ganai' },
  label: { en: 'ぎ → がない', es: 'ぎ → がない' },
};
const NAI_OPT_RANAI: StemForgeEndingOption = {
  id: 'ranai',
  jp: { ruby: 'らない', kana: 'らない', romaji: 'ranai' },
  label: { en: 'り → らない', es: 'り → らない' },
};
const NAI_OPT_NAI: StemForgeEndingOption = {
  id: 'nai',
  jp: { ruby: 'ない', kana: 'ない', romaji: 'nai' },
  label: { en: 'Group II + ない', es: 'Grupo II + ない' },
};

// Ch. 18 Dictionary-form options
const DICT_OPT_MU: StemForgeEndingOption = {
  id: 'mu',
  jp: { ruby: 'む', kana: 'む', romaji: 'mu' },
  label: { en: 'み → む (Group I)', es: 'み → む (Grupo I)' },
};
const DICT_OPT_GU: StemForgeEndingOption = {
  id: 'gu',
  jp: { ruby: 'ぐ', kana: 'ぐ', romaji: 'gu' },
  label: { en: 'ぎ → ぐ (Group I)', es: 'ぎ → ぐ (Grupo I)' },
};
const DICT_OPT_KU: StemForgeEndingOption = {
  id: 'ku',
  jp: { ruby: 'く', kana: 'く', romaji: 'ku' },
  label: { en: 'き → く', es: 'き → く' },
};
const DICT_OPT_RU: StemForgeEndingOption = {
  id: 'ru',
  jp: { ruby: 'る', kana: 'る', romaji: 'ru' },
  label: { en: 'Group II / り → る', es: 'Grupo II / り → る' },
};
const DICT_OPT_U: StemForgeEndingOption = {
  id: 'u',
  jp: { ruby: 'う', kana: 'う', romaji: 'u' },
  label: { en: 'い → う', es: 'い → う' },
};
const DICT_OPT_SU: StemForgeEndingOption = {
  id: 'su',
  jp: { ruby: 'す', kana: 'す', romaji: 'su' },
  label: { en: 'し → す', es: 'し → す' },
};
const DICT_OPT_SURU: StemForgeEndingOption = {
  id: 'suru',
  jp: { ruby: 'する', kana: 'する', romaji: 'suru' },
  label: { en: 'します → する (Group III)', es: 'します → する (Grupo III)' },
};
const DICT_OPT_SHIRU: StemForgeEndingOption = {
  id: 'shiru',
  jp: { ruby: 'しる', kana: 'しる', romaji: 'shiru' },
  label: { en: 'します → しる', es: 'します → しる' },
};
const DICT_OPT_KURU: StemForgeEndingOption = {
  id: 'kuru',
  jp: { ruby: 'くる', kana: 'くる', romaji: 'kuru' },
  label: { en: 'きます → くる', es: 'きます → くる' },
};

// Ch. 19 た-form options
const TA_OPT_TTA: StemForgeEndingOption = {
  id: 'tta',
  jp: { ruby: 'った', kana: 'った', romaji: 'tta' },
  label: { en: 'い・ち・り → った', es: 'い・ち・り → った' },
};
const TA_OPT_NDA: StemForgeEndingOption = {
  id: 'nda',
  jp: { ruby: 'んだ', kana: 'んだ', romaji: 'nda' },
  label: { en: 'み・び・に → んだ', es: 'み・び・に → んだ' },
};
const TA_OPT_ITA: StemForgeEndingOption = {
  id: 'ita',
  jp: { ruby: 'いた', kana: 'いた', romaji: 'ita' },
  label: { en: 'き → いた', es: 'き → いた' },
};
const TA_OPT_TA: StemForgeEndingOption = {
  id: 'ta',
  jp: { ruby: 'た', kana: 'た', romaji: 'ta' },
  label: { en: 'Group II / III + た', es: 'Grupo II / III + た' },
};

// Ch. 25 たら-form options
const TARA_OPT_ITARA: StemForgeEndingOption = {
  id: 'itara',
  jp: { ruby: 'いたら', kana: 'いたら', romaji: 'itara' },
  label: { en: 'き → いたら', es: 'き → いたら' },
};
const TARA_OPT_TTARA: StemForgeEndingOption = {
  id: 'ttara',
  jp: { ruby: 'ったら', kana: 'ったら', romaji: 'ttara' },
  label: { en: 'い・ち・り → ったら', es: 'い・ち・り → ったら' },
};
const TARA_OPT_NDARA: StemForgeEndingOption = {
  id: 'ndara',
  jp: { ruby: 'んだら', kana: 'んだら', romaji: 'ndara' },
  label: { en: 'み・び・に → んだら', es: 'み・び・に → んだら' },
};
const TARA_OPT_TARA: StemForgeEndingOption = {
  id: 'tara',
  jp: { ruby: 'たら', kana: 'たら', romaji: 'tara' },
  label: { en: 'Group II / III + たら', es: 'Grupo II / III + たら' },
};

export const EXTRA_FORGE_DRILLS: StemForgeItem[] = [
  // Ch. 17: ない-Form (3 drills)
  {
    id: 'ef-1',
    chapter: 17,
    verbGroup: 'I',
    baseVerb: { ruby: '買[か]います', kana: 'かいます', romaji: 'kaimasu' },
    stem: { ruby: '買[か]', kana: 'か', romaji: 'ka' },
    targetMeaning: { en: 'not buy (ない-form)', es: 'no comprar (forma -nai)' },
    targetEndingId: 'wanai',
    endingOptions: [NAI_OPT_WANAI, NAI_OPT_ANAI, NAI_OPT_RANAI, NAI_OPT_NAI],
    result: { ruby: '買[か]わない', kana: 'かわない', romaji: 'kawanai' },
    tip: {
      en: 'Famous Ch. 17 rule: Group I verbs ending in い before ます change い → わ (never あ!) + ない: 買います → 買わない!',
      es: 'Regla clave del Cap. 17: en el Grupo I, la terminación い antes de ます cambia a わ (¡nunca あ!) + ない: 買います → 買わない.',
    },
  },
  {
    id: 'ef-2',
    chapter: 17,
    verbGroup: 'I',
    baseVerb: { ruby: '書[か]きます', kana: 'かきます', romaji: 'kakimasu' },
    stem: { ruby: '書[か]', kana: 'か', romaji: 'ka' },
    targetMeaning: { en: 'not write (ない-form)', es: 'no escribir (forma -nai)' },
    targetEndingId: 'kanai',
    endingOptions: [NAI_OPT_KINAI, NAI_OPT_KANAI, NAI_OPT_GANAI, NAI_OPT_NAI],
    result: { ruby: '書[か]かない', kana: 'かかない', romaji: 'kakanai' },
    tip: {
      en: 'Group I verbs shift their i-line syllable to the a-line before ない: き → か + ない = 書かない!',
      es: 'Los verbos del Grupo I pasan de la fila -i a la fila -a antes de ない: き → か + ない = 書かない.',
    },
  },
  {
    id: 'ef-3',
    chapter: 17,
    verbGroup: 'II',
    baseVerb: { ruby: '食[た]べます', kana: 'たべます', romaji: 'tabemasu' },
    stem: { ruby: '食[た]べ', kana: 'たべ', romaji: 'tabe' },
    targetMeaning: { en: 'not eat (ない-form)', es: 'no comer (forma -nai)' },
    targetEndingId: 'nai',
    endingOptions: [NAI_OPT_RANAI, NAI_OPT_WANAI, NAI_OPT_NAI, NAI_OPT_KANAI],
    result: { ruby: '食[た]べない', kana: 'たべない', romaji: 'tabenai' },
    tip: {
      en: 'Group II verbs are super simple for ない-form: just drop ます and add ない (食べます → 食べない)!',
      es: 'Los verbos del Grupo II son facilísimos en forma -nai: solo quita ます y agrega ない (食べます → 食べない).',
    },
  },

  // Ch. 18: Dictionary Form (3 drills)
  {
    id: 'ef-4',
    chapter: 18,
    verbGroup: 'I',
    baseVerb: { ruby: '読[よ]みます', kana: 'よみます', romaji: 'yomimasu' },
    stem: { ruby: '読[よ]', kana: 'よ', romaji: 'yo' },
    targetMeaning: { en: 'read (dictionary form)', es: 'leer (forma diccionario)' },
    targetEndingId: 'mu',
    endingOptions: [DICT_OPT_MU, DICT_OPT_RU, DICT_OPT_U, DICT_OPT_KU],
    result: { ruby: '読[よ]む', kana: 'よむ', romaji: 'yomu' },
    tip: {
      en: 'For Ch. 18 dictionary form, Group I verbs shift i-line → u-line: 読みます (み) → 読む (む)!',
      es: 'Para la forma diccionario del Cap. 18, el Grupo I pasa de la fila -i a la fila -u: 読みます (み) → 読む (む).',
    },
  },
  {
    id: 'ef-5',
    chapter: 18,
    verbGroup: 'I',
    baseVerb: { ruby: '泳[およ]ぎます', kana: 'およぎます', romaji: 'oyogimasu' },
    stem: { ruby: '泳[およ]', kana: 'およ', romaji: 'oyo' },
    targetMeaning: { en: 'swim (dictionary form)', es: 'nadar (forma diccionario)' },
    targetEndingId: 'gu',
    endingOptions: [DICT_OPT_KU, DICT_OPT_GU, DICT_OPT_RU, DICT_OPT_SU],
    result: { ruby: '泳[およ]ぐ', kana: 'およぐ', romaji: 'oyogu' },
    tip: {
      en: 'Keep the voicing! Group I ぎ shifts cleanly to ぐ: 泳ぎます → 泳ぐ (泳ぐ ことが できます)!',
      es: '¡Mantén el sonido sonoro! En el Grupo I, ぎ cambia directo a ぐ: 泳ぎます → 泳ぐ (泳ぐ ことが できます).',
    },
  },
  {
    id: 'ef-6',
    chapter: 18,
    verbGroup: 'III',
    baseVerb: { ruby: '運転[うんてん]します', kana: 'うんてんします', romaji: 'unten shimasu' },
    stem: { ruby: '運転[うんてん]', kana: 'うんてん', romaji: 'unten' },
    targetMeaning: { en: 'drive (dictionary form)', es: 'manejar / conducir (forma diccionario)' },
    targetEndingId: 'suru',
    endingOptions: [DICT_OPT_SURU, DICT_OPT_SHIRU, DICT_OPT_KURU, DICT_OPT_RU],
    result: { ruby: '運転[うんてん]する', kana: 'うんてんする', romaji: 'unten suru' },
    tip: {
      en: 'Group III します verbs always change します → する: 運転します → 運転する!',
      es: 'Todos los verbos con します del Grupo III cambian します → する: 運転します → 運転する.',
    },
  },

  // Ch. 19: た-Form (2 drills)
  {
    id: 'ef-7',
    chapter: 19,
    verbGroup: 'I',
    baseVerb: { ruby: '登[のぼ]ります', kana: 'のぼります', romaji: 'noborimasu' },
    stem: { ruby: '登[のぼ]', kana: 'のぼ', romaji: 'nobo' },
    targetMeaning: { en: 'climbed (た-form)', es: 'subí / escalé (forma -ta)' },
    targetEndingId: 'tta',
    endingOptions: [TA_OPT_TTA, TA_OPT_NDA, TA_OPT_ITA, TA_OPT_TA],
    result: { ruby: '登[のぼ]った', kana: 'のぼった', romaji: 'nobotta' },
    tip: {
      en: 'The Ch. 19 た-form mirrors the Ch. 14 て-form exactly (て→た, で→だ)! Group I り → った: 登ります → 登った!',
      es: 'La forma -ta del Cap. 19 sigue la misma regla que la forma -te (て → た, で → だ). Grupo I り → った: 登ります → 登った.',
    },
  },
  {
    id: 'ef-8',
    chapter: 19,
    verbGroup: 'I',
    baseVerb: { ruby: '飲[の]みます', kana: 'のみます', romaji: 'nomimasu' },
    stem: { ruby: '飲[の]', kana: 'の', romaji: 'no' },
    targetMeaning: { en: 'drank (た-form)', es: 'tomé / bebí (forma -ta)' },
    targetEndingId: 'nda',
    endingOptions: [TA_OPT_TTA, TA_OPT_ITA, TA_OPT_NDA, TA_OPT_TA],
    result: { ruby: '飲[の]んだ', kana: 'のんだ', romaji: 'nonda' },
    tip: {
      en: 'Since 飲みます → 飲んで (voiced んで), its た-form is voiced んだ: 飲んだ!',
      es: 'Como 飲みます → 飲んで (sonoro んで), su forma -ta lleva んだ: 飲んだ.',
    },
  },

  // Ch. 25: たら-Form (2 drills)
  {
    id: 'ef-9',
    chapter: 25,
    verbGroup: 'I',
    baseVerb: { ruby: '着[つ]きます', kana: 'つきます', romaji: 'tsukimasu' },
    stem: { ruby: '着[つ]', kana: 'つ', romaji: 'tsu' },
    targetMeaning: { en: 'if / when arrive (たら-form)', es: 'si / cuando llegue (condicional -tara)' },
    targetEndingId: 'itara',
    endingOptions: [TARA_OPT_TTARA, TARA_OPT_ITARA, TARA_OPT_NDARA, TARA_OPT_TARA],
    result: { ruby: '着[つ]いたら', kana: 'ついたら', romaji: 'tsuitara' },
    tip: {
      en: 'Ch. 25 たら-form = た-form + ら! Group I き → いた + ら = 着いたら (駅に 着いたら、電話して ください)!',
      es: 'Condicional -tara (Cap. 25) = forma -ta + ら. Grupo I き → いた + ら = 着いたら (駅に 着いたら、電話して ください).',
    },
  },
  {
    id: 'ef-10',
    chapter: 25,
    verbGroup: 'II',
    baseVerb: { ruby: '疲[つか]れます', kana: 'つかれます', romaji: 'tsukaremasu' },
    stem: { ruby: '疲[つか]れ', kana: 'つかれ', romaji: 'tsukare' },
    targetMeaning: { en: 'if tired (たら-form)', es: 'si me canso (condicional -tara)' },
    targetEndingId: 'tara',
    endingOptions: [TARA_OPT_TTARA, TARA_OPT_TARA, TARA_OPT_NDARA, TARA_OPT_ITARA],
    result: { ruby: '疲[つか]れたら', kana: 'つかれたら', romaji: 'tsukaretara' },
    tip: {
      en: 'Group II verbs drop ます and attach たら directly: 疲れます → 疲れた → 疲れたら!',
      es: 'Los verbos del Grupo II quitan ます y agregan たら directamente: 疲れます → 疲れた → 疲れたら.',
    },
  },
];

// ============ EXTRA PARTICLE / CONNECTOR BLITZ (12 Rapid-Fire Items: Ch. 15–25) ============

export const EXTRA_PARTICLE_BLITZ: ParticleBlitzItem[] = [
  {
    id: 'pb-25',
    chapter: 15,
    before: {
      ruby: 'ここで 写真[しゃしん]を 撮[と]って',
      kana: 'ここで しゃしんを とって',
      romaji: 'koko de shashin o totte',
    },
    after: { ruby: 'いいですか。', kana: 'いいですか。', romaji: 'ii desu ka.' },
    correctParticles: ['も'],
    choices: ['も', 'は', 'から', 'と'],
    translation: {
      en: 'May I take a photo here?',
      es: '¿Puedo sacar una foto aquí?',
    },
    tip: {
      en: 'Ch. 15: V-ても いいですか asks polite permission ("May I...?").',
      es: 'Cap. 15: V-ても いいですか sirve para pedir permiso con cortesía ("¿Puedo...?").',
    },
  },
  {
    id: 'pb-26',
    chapter: 15,
    before: {
      ruby: 'ここに 車[くるま]を 止[と]めて',
      kana: 'ここに くるまを とめて',
      romaji: 'koko ni kuruma o tomete',
    },
    after: { ruby: 'いけません。', kana: 'いけません。', romaji: 'ikemasen.' },
    correctParticles: ['は'],
    choices: ['は', 'も', 'から', 'を'],
    translation: {
      en: 'You must not park a car here.',
      es: 'No se puede estacionar un auto aquí.',
    },
    tip: {
      en: 'Ch. 15: V-ては いけません expresses prohibition ("must not").',
      es: 'Cap. 15: V-ては いけません expresa prohibición ("no se debe / está prohibido").',
    },
  },
  {
    id: 'pb-27',
    chapter: 16,
    before: {
      ruby: '仕事[しごと]が 終[お]わって',
      kana: 'しごとが おわって',
      romaji: 'shigoto ga owatte',
    },
    after: { ruby: '映画[えいが]を 見[み]ます。', kana: 'えいがを みます。', romaji: 'eiga o mimasu.' },
    correctParticles: ['から'],
    choices: ['から', 'も', 'は', 'まで'],
    translation: {
      en: 'After work finishes, I watch a movie.',
      es: 'Después de que termina el trabajo, veo una película.',
    },
    tip: {
      en: 'Ch. 16: V1-てから、V2 means "after finishing V1, do V2".',
      es: 'Cap. 16: V1-てから、V2 significa "después de terminar V1, hacer V2".',
    },
  },
  {
    id: 'pb-28',
    chapter: 17,
    before: { ruby: '金曜日[きんようび]', kana: 'きんようび', romaji: 'kinyoubi' },
    after: {
      ruby: '本[ほん]を 返[かえ]さなければ なりません。',
      kana: 'ほんを かえさなければ なりません。',
      romaji: 'hon o kaesanakereba narimasen.',
    },
    correctParticles: ['までに'],
    choices: ['までに', 'まで', 'から', 'より'],
    translation: {
      en: 'I must return the book by Friday.',
      es: 'Tengo que devolver el libro a más tardar el viernes.',
    },
    tip: {
      en: 'Ch. 17: までに marks a deadline ("by Friday"), whereas まで marks an ongoing end time ("until").',
      es: 'Cap. 17: までに marca un plazo límite ("para el viernes"), mientras que まで marca continuidad ("hasta").',
    },
  },
  {
    id: 'pb-29',
    chapter: 18,
    before: {
      ruby: 'わたしは 漢字[かんじ]を 読[よ]む こと',
      kana: 'わたしは かんじを よむ こと',
      romaji: 'watashi wa kanji o yomu koto',
    },
    after: { ruby: 'できます。', kana: 'できます。', romaji: 'dekimasu.' },
    correctParticles: ['が'],
    choices: ['が', 'を', 'に', 'で'],
    translation: {
      en: 'I can read kanji.',
      es: 'Puedo leer kanji.',
    },
    tip: {
      en: 'Ch. 18: V-辞書形 ことが できます always uses が before できます!',
      es: 'Cap. 18: V (forma diccionario) + ことが できます siempre lleva が antes de できます.',
    },
  },
  {
    id: 'pb-30',
    chapter: 19,
    before: {
      ruby: '富士山[ふじさん]に 登[のぼ]った こと',
      kana: 'ふじさんに のぼった こと',
      romaji: 'Fujisan ni nobotta koto',
    },
    after: { ruby: 'あります。', kana: 'あります。', romaji: 'arimasu.' },
    correctParticles: ['が'],
    choices: ['が', 'を', 'は', 'に'],
    translation: {
      en: 'I have climbed Mt. Fuji before.',
      es: 'Alguna vez subí al monte Fuji.',
    },
    tip: {
      en: 'Ch. 19: V-た ことが あります marks past life experience with が.',
      es: 'Cap. 19: V-た ことが あります expresa experiencias pasadas usando が.',
    },
  },
  {
    id: 'pb-31',
    chapter: 20,
    before: {
      ruby: '東京[とうきょう]は 忙[いそが]しい',
      kana: 'とうきょうは いそがしい',
      romaji: 'Toukyou wa isogashii',
    },
    after: { ruby: 'とても 楽[たの]しいよ。', kana: 'とても たのしいよ。', romaji: 'totemo tanoshii yo.' },
    correctParticles: ['けど'],
    choices: ['けど', 'から', 'と', 'まで'],
    translation: {
      en: 'Tokyo is busy, but super fun!',
      es: 'Tokio es muy movido, ¡pero muy divertido!',
    },
    tip: {
      en: 'Ch. 20: けど is the natural casual connector for "but".',
      es: 'Cap. 20: けど es el conector informal natural para "pero".',
    },
  },
  {
    id: 'pb-32',
    chapter: 21,
    before: {
      ruby: 'あしたも 雨[あめ]が 降[ふ]る',
      kana: 'あしたも あめが ふる',
      romaji: 'ashita mo ame ga furu',
      tts: 'あしたも あめが ふる',
    },
    after: { ruby: '思[おも]います。', kana: 'おもいます。', romaji: 'omoimasu.' },
    correctParticles: ['と'],
    choices: ['と', 'が', 'を', 'に'],
    translation: {
      en: 'I think it will rain tomorrow too.',
      es: 'Creo que mañana también va a llover.',
    },
    tip: {
      en: 'Ch. 21: と links the quoted thought/statement to 思います or 言います.',
      es: 'Cap. 21: と conecta la opinión o cita con 思います o 言います.',
    },
  },
  {
    id: 'pb-33',
    chapter: 22,
    before: { ruby: 'これは 母[はは]', kana: 'これは はは', romaji: 'kore wa haha' },
    after: { ruby: '作[つく]った ケーキです。', kana: 'つくった ケーキです。', romaji: 'tsukutta keeki desu.' },
    correctParticles: ['が'],
    choices: ['が', 'は', 'を', 'で'],
    translation: {
      en: 'This is the cake that my mother made.',
      es: 'Este es el pastel que hizo mi mamá.',
    },
    tip: {
      en: 'Ch. 22: Inside a relative clause modifying a noun, ALWAYS mark the subject with が (never は)!',
      es: 'Cap. 22: Dentro de una oración relativa que modifica un sustantivo, marca SIEMPRE el sujeto con が (nunca は).',
    },
  },
  {
    id: 'pb-34',
    chapter: 23,
    before: {
      ruby: 'この ボタンを 押[お]す',
      kana: 'この ボタンを おす',
      romaji: 'kono botan o osu',
      tts: 'この ボタンを おす',
    },
    after: { ruby: 'おつりが 出[で]ます。', kana: 'おつりが でます。', romaji: 'otsuri ga demasu.' },
    correctParticles: ['と'],
    choices: ['と', 'ても', 'から', 'に'],
    translation: {
      en: 'When you press this button, change comes out.',
      es: 'Cuando aprietas este botón, sale el cambio.',
    },
    tip: {
      en: 'Ch. 23: V-辞書形 と connects an action to its automatic result (machines & directions).',
      es: 'Cap. 23: V (forma diccionario) + と conecta una acción con su resultado automático (máquinas y direcciones).',
    },
  },
  {
    id: 'pb-35',
    chapter: 24,
    before: { ruby: 'わたしは 先生[せんせい]', kana: 'わたしは せんせい', romaji: 'watashi wa sensei' },
    after: {
      ruby: '日本語[にほんご]を 教[おし]えて もらいました。',
      kana: 'にほんごを おしえて もらいました。',
      romaji: 'Nihongo o oshiete moraimashita.',
      tts: 'にほんごを おしえて もらいました。',
    },
    correctParticles: ['に'],
    choices: ['に', 'が', 'を', 'で'],
    translation: {
      en: 'I had my teacher teach me Japanese.',
      es: 'Mi profesora me enseñó japonés (me hizo el favor).',
    },
    tip: {
      en: 'Ch. 24: With わたしは ... V-て もらいます, mark the helpful person with に (先生に)!',
      es: 'Cap. 24: Con わたしは ... V-て もらいます, marca a quien te ayudó con に (先生に).',
    },
  },
  {
    id: 'pb-36',
    chapter: 25,
    before: { ruby: '日曜日[にちようび]', kana: 'にちようび', romaji: 'nichiyoubi' },
    after: {
      ruby: '日本語[にほんご]を 勉強[べんきょう]します。',
      kana: 'にほんごを べんきょうします。',
      romaji: 'Nihongo o benkyou shimasu.',
      tts: 'にほんごを べんきょうします。',
    },
    correctParticles: ['でも'],
    choices: ['でも', 'ても', 'たら', 'と'],
    translation: {
      en: 'Even on Sunday, I study Japanese.',
      es: 'Incluso los domingos estudio japonés.',
    },
    tip: {
      en: 'Ch. 25: Nouns and な-adjectives attach でも to mean "even if / even on" (日曜日でも).',
      es: 'Cap. 25: Los sustantivos y adjetivos な agregan でも para expresar "aunque / incluso" (日曜日でも).',
    },
  },
];
