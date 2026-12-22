import type { EncounterScenario } from '../../types/encounters';
import type { GrammarRole, JpPhrase, WordTile } from '../../types/game';

/** Compact helper for building Practice Mode word tiles cleanly. */
function tile(
  id: string,
  ruby: string,
  kana: string,
  romaji: string,
  role: GrammarRole,
  en: string,
  es: string,
  tts?: string
): WordTile {
  const jp: JpPhrase = tts ? { ruby, kana, romaji, tts } : { ruby, kana, romaji };
  return { id, jp, role, gloss: { en, es } };
}

export const SOCIAL_SCENARIOS: EncounterScenario[] = [
  // =========================================================================
  // SCENARIO 9 · A Respectful Hello (Daikanyama Bookshop Corner)
  // =========================================================================
  {
    id: 'respectful-approach',
    order: 9,
    category: 'social',
    difficulty: 'nuanced',
    title: {
      en: 'A Respectful Hello',
      es: 'Un saludo respetuoso',
    },
    titleJp: {
      ruby: 'さりげない 声[こえ]のかけ方[かた]',
      kana: 'さりげない こえのかけかた',
      romaji: 'Sarigenai koe no kakekata',
      tts: 'さりげない こえのかけかた',
    },
    tagline: {
      en: 'Start a natural conversation outside a Tokyo bookshop—with warmth, politeness, and zero pushy energy.',
      es: 'Empieza una charla natural afuera de una librería en Tokio: con calidez, respeto y sin presionar.',
    },
    location: {
      en: 'Daikanyama Bookshop Corner, Tokyo',
      es: 'Rincón de una librería en Daikanyama, Tokio',
    },
    timeOfDay: {
      en: 'Saturday · 3:15 PM',
      es: 'Sábado · 15:15',
    },
    backgroundUrl: 'art/scene-konbini-bookshop.jpg',
    npc: {
      name: 'Nana',
      nameJp: {
        ruby: 'なな',
        kana: 'なな',
        romaji: 'Nana',
      },
      role: {
        en: 'Film Photography Enthusiast',
        es: 'Aficionada a la fotografía analógica',
      },
      voice: 'female',
      avatarEmoji: '📷',
      accentColor: '#c96a7a',
    },
    startNodeId: 'ra_n1',
    nodes: {
      ra_n1: {
        id: 'ra_n1',
        stepNumber: 1,
        npcMood: 'neutral',
        stageDirection: {
          en: 'Outside a sunlit bookshop corner, Nana flips through an art-photo zine with a vintage silver film camera slung over her shoulder.',
          es: 'Afuera de una librería bañada por el sol, Nana hojea un fanzine de fotografía con una cámara analógica plateada al hombro.',
        },
        npcLine: {
          ruby: 'わあ、この 写真集[しゃしんしゅう]、色[いろ]が きれいだなあ…',
          kana: 'わあ、この しゃしんしゅう、いろが きれいだなあ…',
          romaji: 'Waa, kono shashinshuu, iro ga kirei da naa...',
          tts: 'わあ、このしゃしんしゅう、いろがきれいだなあ',
        },
        npcTranslation: {
          en: 'Whoa, the colors in this photo book are so pretty...',
          es: '¡Uy, qué lindos son los colores de este libro de fotos…!',
        },
        prompt: {
          en: 'You would love to say hello naturally without making her uncomfortable. How do you open?',
          es: 'Te gustaría saludarla con naturalidad sin incomodarla. ¿Cómo inicias la charla?',
        },
        choices: [
          {
            id: 'ra_n1_camera',
            intent: {
              en: 'Compliment her vintage camera warmly and politely',
              es: 'Elogiar su cámara vintage con calidez y cortesía',
            },
            tone: 'warm',
            jp: {
              ruby: 'すみません、その カメラ、すごく すてきですね。',
              kana: 'すみません、その カメラ、すごく すてきですね。',
              romaji: 'Sumimasen, sono kamera, sugoku suteki desu ne.',
            },
            translation: {
              en: 'Excuse me, that camera is really lovely.',
              es: 'Disculpa, esa cámara está lindísima.',
            },
            tiles: [
              tile('ra1a_1', 'すみません、', 'すみません、', 'sumimasen,', 'expr', 'excuse me', 'disculpa'),
              tile('ra1a_2', 'その カメラ、', 'その カメラ、', 'sono kamera,', 'noun', 'that camera', 'esa cámara'),
              tile('ra1a_3', 'すごく', 'すごく', 'sugoku', 'adj', 'really / very', 'muy / súper'),
              tile('ra1a_4', 'すてきですね。', 'すてきですね。', 'suteki desu ne.', 'adj', 'is lovely, isn’t it', 'es lindísima'),
              tile('ra1a_d1', 'この', 'この', 'kono', 'noun', 'this (near me)', 'esta (cerca de mí)'),
              tile('ra1a_d2', 'すてきだよ。', 'すてきだよ。', 'suteki da yo.', 'adj', 'is lovely (too casual)', 'es linda (muy informal)'),
            ],
            acceptedTileSequences: [['ra1a_1', 'ra1a_2', 'ra1a_3', 'ra1a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Complimenting a specific object someone chose (like a camera or book) in polite です/ます feels thoughtful and safe—never intrusive.',
              es: 'Elogiar un detalle concreto que la otra persona eligió (como una cámara o un libro) en です/ます transmite atención y respeto, sin resultar invasivo.',
            },
            nextNodeId: 'ra_n2_camera',
          },
          {
            id: 'ra_n1_cafe',
            intent: {
              en: 'Politely ask if there is a nice café nearby',
              es: 'Preguntar con cortesía si hay un buen café cerca',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、この 辺[あた]りに いい カフェは ありますか。',
              kana: 'すみません、この あたりに いい カフェは ありますか。',
              romaji: 'Sumimasen, kono atari ni ii kafe wa arimasu ka.',
              tts: 'すみません、このあたりにいいカフェはありますか。',
            },
            translation: {
              en: 'Excuse me, is there a nice café around here?',
              es: 'Disculpa, ¿hay algún buen café por esta zona?',
            },
            tiles: [
              tile('ra1b_1', 'すみません、', 'すみません、', 'sumimasen,', 'expr', 'excuse me', 'disculpa'),
              tile('ra1b_2', 'この 辺[あた]りに', 'この あたりに', 'kono atari ni', 'noun', 'around here', 'por esta zona', 'このあたりに'),
              tile('ra1b_3', 'いい カフェは', 'いい カフェは', 'ii kafe wa', 'noun', 'a good café', 'un buen café'),
              tile('ra1b_4', 'ありますか。', 'ありますか。', 'arimasu ka.', 'verb', 'is there?', '¿hay?'),
              tile('ra1b_d1', 'いますか。', 'いますか。', 'imasu ka.', 'verb', 'exists (living)', 'hay (seres vivos)'),
              tile('ra1b_d2', 'この 辺[あた]りで', 'この あたりで', 'kono atari de', 'particle', 'at/by (action)', 'en (acción)', 'このあたりで'),
            ],
            acceptedTileSequences: [['ra1b_1', 'ra1b_2', 'ra1b_3', 'ra1b_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Asking for a local recommendation is a classic low-pressure opener in Japan—it gives the other person an easy, comfortable role.',
              es: 'Pedir una recomendación del barrio es una forma clásica y relajada de empezar a charlar en Japón: pone a la otra persona en un lugar cómodo y natural.',
            },
            nextNodeId: 'ra_n2_cafe',
          },
          {
            id: 'ra_n1_blunt',
            intent: {
              en: 'Jump straight in casually: “Hey, are you free? Wanna get tea?”',
              es: 'Ir directo en tono muy informal: “Oye, ¿estás libre? ¿Vamos a tomar algo?”',
            },
            tone: 'direct',
            jp: {
              ruby: 'ねえ、今[いま] ひま？ 一緒[いっしょ]に お茶[ちゃ]しない？',
              kana: 'ねえ、いま ひま？ いっしょに おちゃしない？',
              romaji: 'Nee, ima hima? Issho ni ocha shinai?',
              tts: 'ねえ、いまひま？いっしょにおちゃしない？',
            },
            translation: {
              en: 'Hey, are you free right now? Wanna grab tea together?',
              es: 'Oye, ¿estás libre ahora? ¿Vamos a tomar un té?',
            },
            tiles: [
              tile('ra1c_1', 'ねえ、', 'ねえ、', 'nee,', 'expr', 'hey (casual)', 'oye (informal)'),
              tile('ra1c_2', '今[いま]', 'いま', 'ima', 'time', 'now', 'ahora', 'いま'),
              tile('ra1c_3', 'ひま？', 'ひま？', 'hima?', 'adj', 'free? (blunt)', '¿libre? (directo)'),
              tile('ra1c_4', '一緒[いっしょ]に', 'いっしょに', 'issho ni', 'expr', 'together', 'juntos', 'いっしょに'),
              tile('ra1c_5', 'お茶[ちゃ]しない？', 'おちゃしない？', 'ocha shinai?', 'verb', 'wanna get tea?', '¿tomamos un té?', 'おちゃしない？'),
              tile('ra1c_d1', 'すみません、', 'すみません、', 'sumimasen,', 'expr', 'excuse me (polite)', 'disculpa (cortés)'),
              tile('ra1c_d2', 'しませんか。', 'しませんか。', 'shimasen ka.', 'verb', 'shall we? (polite)', '¿te gustaría? (cortés)'),
            ],
            acceptedTileSequences: [['ra1c_1', 'ra1c_2', 'ra1c_3', 'ra1c_4', 'ra1c_5']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Using casual ねえ / ひま？ with a stranger immediately triggers “nanpa” (pushy street pickup) alarms in Japan—most locals will politely guard up.',
              es: 'Usar ねえ o ひま？ con alguien que no conoces activa enseguida la alerta de “nanpa” (acercamiento insistente en la calle) en Japón y suele poner a la otra persona a la defensiva.',
            },
            nextNodeId: 'ra_n2_guarded',
          },
        ],
      },

      ra_n2_camera: {
        id: 'ra_n2_camera',
        stepNumber: 2,
        npcMood: 'curious',
        stageDirection: {
          en: 'Nana looks up with a genuine smile, resting her hand lightly on the silver film camera.',
          es: 'Nana levanta la mirada con una sonrisa genuina y apoya suavemente la mano sobre la cámara plateada.',
        },
        npcLine: {
          ruby: 'あっ、ありがとうございます！古[ふる]い フィルムカメラなんです。写真[しゃしん]、お好[す]きなんですか。',
          kana: 'あっ、ありがとうございます！ふるい フィルムカメラなんです。しゃしん、おすきなんですか。',
          romaji: 'A, arigatou gozaimasu! Furui firumu kamera nan desu. Shashin, osuki nan desu ka.',
          tts: 'あっ、ありがとうございます！ふるいフィルムカメラなんです。しゃしん、おすきなんですか。',
        },
        npcTranslation: {
          en: 'Oh, thank you! It’s an old film camera. Do you like photography too?',
          es: '¡Ah, muchas gracias! Es una cámara analógica antigua. ¿A ti también te gusta la fotografía?',
        },
        prompt: {
          en: 'She opened the door to a real conversation. How do you keep the vibe warm and easy?',
          es: 'Te dio pie para seguir charlando. ¿Cómo mantienes el diálogo cálido y relajado?',
        },
        choices: [
          {
            id: 'ra_n2_cam_travel',
            intent: {
              en: 'Share that you love taking travel photos',
              es: 'Contarle que te encanta sacar fotos de viaje',
            },
            tone: 'warm',
            jp: {
              ruby: 'はい、旅行[りょこう]の 写真[しゃしん]を 撮[と]るのが 好[す]きです。',
              kana: 'はい、りょこうの しゃしんを とるのが すきです。',
              romaji: 'Hai, ryokou no shashin o toru no ga suki desu.',
              tts: 'はい、りょこうのしゃしんをとるのがすきです。',
            },
            translation: {
              en: 'Yes, I love taking travel photos.',
              es: 'Sí, me encanta sacar fotos de viaje.',
            },
            tiles: [
              tile('ra2a_1', 'はい、', 'はい、', 'hai,', 'expr', 'yes', 'sí'),
              tile('ra2a_2', '旅行[りょこう]の 写真[しゃしん]を', 'りょこうの しゃしんを', 'ryokou no shashin o', 'noun', 'travel photos', 'fotos de viaje', 'りょこうのしゃしんを'),
              tile('ra2a_3', '撮[と]るのが', 'とるのが', 'toru no ga', 'verb', 'taking (photos)', 'sacar (fotos)', 'とるのが'),
              tile('ra2a_4', '好[す]きです。', 'すきです。', 'suki desu.', 'adj', 'I like', 'me gusta', 'すきです。'),
              tile('ra2a_d1', '見[み]るのが', 'みるのが', 'miru no ga', 'verb', 'looking at', 'ver', 'みるのが'),
              tile('ra2a_d2', '撮[と]るを', 'とるを', 'toru o', 'particle', 'missing の nominalizer', 'falta el nominalizador の', 'とるを'),
            ],
            acceptedTileSequences: [['ra2a_1', 'ra2a_2', 'ra2a_3', 'ra2a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Sharing a relatable personal detail without oversharing invites easy two-way curiosity.',
              es: 'Compartir un detalle personal sencillo, sin contar de más, despierta interés mutuo de forma muy natural.',
            },
            nextNodeId: 'ra_n3_spark',
          },
          {
            id: 'ra_n2_cam_streets',
            intent: {
              en: 'Mention how photogenic this neighborhood is',
              es: 'Comentar lo fotogénico que es este barrio',
            },
            tone: 'polite',
            jp: {
              ruby: '少[すこ]しだけ。この 辺[あた]りは きれいな 場所[ばしょ]が 多[おお]いですね。',
              kana: 'すこしだけ。この あたりは きれいな ばしょが おおいですね。',
              romaji: 'Sukoshi dake. Kono atari wa kirei na basho ga ooi desu ne.',
              tts: 'すこしだけ。このあたりはきれいなばしょがおおいですね。',
            },
            translation: {
              en: 'Just a little. There are so many pretty spots around here.',
              es: 'Un poquito. Hay muchísimos lugares lindos por esta zona.',
            },
            tiles: [
              tile('ra2b_1', '少[すこ]しだけ。', 'すこしだけ。', 'sukoshi dake.', 'expr', 'just a little', 'un poquito', 'すこしだけ。'),
              tile('ra2b_2', 'この 辺[あた]りは', 'この あたりは', 'kono atari wa', 'noun', 'around here', 'esta zona', 'このあたりは'),
              tile('ra2b_3', 'きれいな 場所[ばしょ]が', 'きれいな ばしょが', 'kirei na basho ga', 'noun', 'pretty spots', 'lugares lindos', 'きれいなばしょが'),
              tile('ra2b_4', '多[おお]いですね。', 'おおいですね。', 'ooi desu ne.', 'adj', 'there are many, aren’t there', 'hay muchos, ¿verdad?', 'おおいですね。'),
              tile('ra2b_d1', '少[すく]ないですね。', 'すくないですね。', 'sukunai desu ne.', 'adj', 'there are few', 'hay pocos', 'すくないですね。'),
            ],
            acceptedTileSequences: [['ra2b_1', 'ra2b_2', 'ra2b_3', 'ra2b_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Modest understatement (少[すこ]しだけ) plus a shared observation with ですね builds instant warmth in Japanese.',
              es: 'Una respuesta modesta (少[すこ]しだけ) más una observación compartida con ですね genera calidez al instante en japonés.',
            },
            nextNodeId: 'ra_n3_spark',
          },
          {
            id: 'ra_n2_cam_pushy',
            intent: {
              en: 'Skip small talk and ask to hang out right now',
              es: 'Saltarte la charla y proponerle salir ahora mismo',
            },
            tone: 'direct',
            jp: {
              ruby: 'それより、今[いま]から 一緒[いっしょ]に 遊[あそ]びませんか。',
              kana: 'それより、いまから いっしょに あそびませんか。',
              romaji: 'Sore yori, ima kara issho ni asobimasen ka.',
              tts: 'それより、いまからいっしょにあそびませんか。',
            },
            translation: {
              en: 'More importantly, want to hang out together right now?',
              es: 'Dejando eso de lado, ¿quieres que salgamos a dar una vuelta ahora?',
            },
            tiles: [
              tile('ra2c_1', 'それより、', 'それより、', 'sore yori,', 'expr', 'more importantly / anyway', 'dejando eso de lado'),
              tile('ra2c_2', '今[いま]から', 'いまから', 'ima kara', 'time', 'from right now', 'desde ahora', 'いまから'),
              tile('ra2c_3', '一緒[いっしょ]に', 'いっしょに', 'issho ni', 'expr', 'together', 'juntos', 'いっしょに'),
              tile('ra2c_4', '遊[あそ]びませんか。', 'あそびませんか。', 'asobimasen ka.', 'verb', 'won’t we hang out?', '¿salimos a pasar el rato?', 'あそびませんか。'),
              tile('ra2c_d1', '話[はな]しませんか。', 'はなしませんか。', 'hanashimasen ka.', 'verb', 'talk', 'charlar', 'はなしませんか。'),
            ],
            acceptedTileSequences: [['ra2c_1', 'ra2c_2', 'ra2c_3', 'ra2c_4']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Dismissing her topic with それより (“anyway...”) and rushing to 遊[あそ]ぶ feels abrupt, even in polite ます form.',
              es: 'Cortar su tema con それより (“dejando eso de lado…”) y apurarse con 遊[あそ]ぶ se siente brusco, incluso usando la forma cortés ます.',
            },
            nextNodeId: 'ra_n3_cautious',
          },
        ],
      },

      ra_n2_cafe: {
        id: 'ra_n2_cafe',
        stepNumber: 2,
        npcMood: 'warm',
        stageDirection: {
          en: 'Nana smiles brightly and gestures down a quiet tree-lined side street.',
          es: 'Nana sonríe con amabilidad y señala una callecita tranquila y arbolada.',
        },
        npcLine: {
          ruby: 'はい、この 先[さき]に 静[しず]かな コーヒー屋[や]さんが ありますよ。この 辺[あた]りは 初[はじ]めてですか。',
          kana: 'はい、この さきに しずかな コーヒーやさんが ありますよ。この あたりは はじめてですか。',
          romaji: 'Hai, kono saki ni shizuka na koohii-yasan ga arimasu yo. Kono atari wa hajimete desu ka.',
          tts: 'はい、このさきにしずかなコーヒーやさんがありますよ。このあたりははじめてですか。',
        },
        npcTranslation: {
          en: 'Yes! There’s a quiet coffee shop just up ahead. Is it your first time in this area?',
          es: '¡Sí! Más adelante hay una cafetería muy tranquila. ¿Es tu primera vez por esta zona?',
        },
        prompt: {
          en: 'She seems happy to chat for a moment. How do you respond?',
          es: 'Parece contenta de charlar un momento. ¿Cómo le respondes?',
        },
        choices: [
          {
            id: 'ra_n2_cafe_cam',
            intent: {
              en: 'Thank her and warmly notice her vintage film camera',
              es: 'Agradecerle y elogiar con calidez su cámara analógica',
            },
            tone: 'warm',
            jp: {
              ruby: 'ありがとうございます！あの、その カメラも すてきですね。',
              kana: 'ありがとうございます！あの、その カメラも すてきですね。',
              romaji: 'Arigatou gozaimasu! Ano, sono kamera mo suteki desu ne.',
            },
            translation: {
              en: 'Thank you! Um, that camera is lovely too.',
              es: '¡Muchas gracias! Ah, esa cámara también está lindísima.',
            },
            tiles: [
              tile('ra2d_1', 'ありがとうございます！', 'ありがとうございます！', 'arigatou gozaimasu!', 'expr', 'thank you!', '¡muchas gracias!'),
              tile('ra2d_2', 'あの、', 'あの、', 'ano,', 'expr', 'um (softener)', 'eh / disculpa'),
              tile('ra2d_3', 'その カメラも', 'その カメラも', 'sono kamera mo', 'noun', 'that camera too', 'esa cámara también'),
              tile('ra2d_4', 'すてきですね。', 'すてきですね。', 'suteki desu ne.', 'adj', 'is lovely', 'está lindísima'),
              tile('ra2d_d1', 'カメラを', 'カメラを', 'kamera o', 'particle', 'object marker', 'marcador de objeto'),
              tile('ra2d_d2', 'ありがとう。', 'ありがとう。', 'arigatou.', 'expr', 'thanks (casual)', 'gracias (informal)'),
            ],
            acceptedTileSequences: [['ra2d_1', 'ra2d_2', 'ra2d_3', 'ra2d_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Adding a gentle あの before shifting topics keeps the compliment soft, natural, and respectful.',
              es: 'Agregar un suave あの antes de cambiar de tema hace que el cumplido suene natural y respetuoso.',
            },
            nextNodeId: 'ra_n3_spark',
          },
          {
            id: 'ra_n2_cafe_travel',
            intent: {
              en: 'Say you are visiting and ask what coffee she recommends',
              es: 'Decir que estás de viaje y preguntar qué café recomienda',
            },
            tone: 'polite',
            jp: {
              ruby: 'はい、旅行[りょこう]で 来[き]ました。おすすめの コーヒーは ありますか。',
              kana: 'はい、りょこうで きました。おすすめの コーヒーは ありますか。',
              romaji: 'Hai, ryokou de kimashita. Osusume no koohii wa arimasu ka.',
              tts: 'はい、りょこうできました。おすすめのコーヒーはありますか。',
            },
            translation: {
              en: 'Yes, I’m here on a trip. Is there a coffee you recommend?',
              es: 'Sí, vine de viaje. ¿Hay algún café que recomiendes?',
            },
            tiles: [
              tile('ra2e_1', 'はい、', 'はい、', 'hai,', 'expr', 'yes', 'sí'),
              tile('ra2e_2', '旅行[りょこう]で 来[き]ました。', 'りょこうで きました。', 'ryokou de kimashita.', 'verb', 'I came on a trip', 'vine de viaje', 'りょこうできました。'),
              tile('ra2e_3', 'おすすめの コーヒーは', 'おすすめの コーヒーは', 'osusume no koohii wa', 'noun', 'recommended coffee', 'café recomendado'),
              tile('ra2e_4', 'ありますか。', 'ありますか。', 'arimasu ka.', 'verb', 'is there?', '¿hay?'),
              tile('ra2e_d1', '旅行[りょこう]に', 'りょこうに', 'ryokou ni', 'particle', 'wrong particle', 'partícula incorrecta', 'りょこうに'),
            ],
            acceptedTileSequences: [['ra2e_1', 'ra2e_2', 'ra2e_3', 'ra2e_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Asking for an おすすめ (“personal recommendation”) lets a local share something they genuinely enjoy.',
              es: 'Preguntar por un おすすめ (“recomendación personal”) invita a la otra persona a compartir algo que realmente disfruta.',
            },
            nextNodeId: 'ra_n3_spark',
          },
          {
            id: 'ra_n2_cafe_pushy',
            intent: {
              en: 'Ask her directly to walk you there right now',
              es: 'Pedirle directamente que te acompañe hasta allá ahora mismo',
            },
            tone: 'direct',
            jp: {
              ruby: 'じゃあ、今[いま]すぐ 案内[あんない]して くれますか。',
              kana: 'じゃあ、いますぐ あんないして くれますか。',
              romaji: 'Jaa, ima sugu annai shite kuremasu ka.',
              tts: 'じゃあ、いますぐあんないしてくれますか。',
            },
            translation: {
              en: 'Then could you show me the way right now?',
              es: 'Entonces, ¿me puedes guiar hasta allá ahora mismo?',
            },
            tiles: [
              tile('ra2f_1', 'じゃあ、', 'じゃあ、', 'jaa,', 'expr', 'well then', 'entonces'),
              tile('ra2f_2', '今[いま]すぐ', 'いますぐ', 'ima sugu', 'time', 'right now', 'ahora mismo', 'いますぐ'),
              tile('ra2f_3', '案内[あんない]して', 'あんないして', 'annai shite', 'verb', 'guide / show around', 'guiar / acompañar', 'あんないして'),
              tile('ra2f_4', 'くれますか。', 'くれますか。', 'kuremasu ka.', 'verb', 'will you do for me?', '¿lo harías por mí?'),
              tile('ra2f_d1', 'くださいます。', 'くださいます。', 'kudasaimasu.', 'verb', 'statement (not question)', 'afirmación (no pregunta)'),
            ],
            acceptedTileSequences: [['ra2f_1', 'ra2f_2', 'ra2f_3', 'ra2f_4']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Saying 今[いま]すぐ (“right now”) to a stranger puts them on the spot; in Japan, always leave an easy graceful exit.',
              es: 'Decirle 今[いま]すぐ (“ahora mismo”) a alguien que acabas de conocer puede ponerlo en un aprieto; en Japón conviene dejar siempre una salida cómoda.',
            },
            nextNodeId: 'ra_n3_cautious',
          },
        ],
      },

      ra_n2_guarded: {
        id: 'ra_n2_guarded',
        stepNumber: 2,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Nana blinks in surprise, hugs her photo book closer, and takes half a step back.',
          es: 'Nana parpadea sorprendida, acerca el libro de fotos a su pecho y da medio paso atrás.',
        },
        npcLine: {
          ruby: 'えっ… あの、すみません、ちょっと 急[きゅう]で びっくりしました…',
          kana: 'えっ… あの、すみません、ちょっと きゅうで びっくりしました…',
          romaji: 'E... ano, sumimasen, chotto kyuu de bikkuri shimashita...',
          tts: 'えっ、あの、すみません、ちょっときゅうでびっくりしました',
        },
        npcTranslation: {
          en: 'Oh... um, sorry, that was a bit sudden and startled me...',
          es: 'Eh… disculpa, fue un poco repentino y me sorprendió…',
        },
        prompt: {
          en: 'You read the discomfort immediately. How do you handle the moment?',
          es: 'Notas enseguida que se incomodó. ¿Cómo manejas la situación?',
        },
        choices: [
          {
            id: 'ra_n2_guard_apologize',
            intent: {
              en: 'Apologize sincerely in polite Japanese and reset respectfully',
              es: 'Disculparte con sinceridad en japonés cortés y bajar la presión',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、失礼[しつれい]しました！この 辺[あた]りの カフェを 探[さが]していたんです。',
              kana: 'すみません、しつれいしました！この あたりの カフェを さがしていたんです。',
              romaji: 'Sumimasen, shitsurei shimashita! Kono atari no kafe o sagashite itan desu.',
              tts: 'すみません、しつれいしました！このあたりのカフェをさがしていたんです。',
            },
            translation: {
              en: 'I’m so sorry, that was rude of me! I was actually just looking for a café around here.',
              es: '¡Perdón, qué falta de tacto! En realidad solo estaba buscando un café por aquí.',
            },
            tiles: [
              tile('ra2g_1', 'すみません、', 'すみません、', 'sumimasen,', 'expr', 'I’m sorry', 'perdón'),
              tile('ra2g_2', '失礼[しつれい]しました！', 'しつれいしました！', 'shitsurei shimashita!', 'expr', 'that was rude of me', 'fue una falta de cortesía', 'しつれいしました！'),
              tile('ra2g_3', 'この 辺[あた]りの カフェを', 'この あたりの カフェを', 'kono atari no kafe o', 'noun', 'a café around here', 'un café por aquí', 'このあたりのカフェを'),
              tile('ra2g_4', '探[さが]していたんです。', 'さがしていたんです。', 'sagashite itan desu.', 'verb', 'I was looking for', 'estaba buscando', 'さがしていたんです。'),
              tile('ra2g_d1', 'ごめんね！', 'ごめんね！', 'gomen ne!', 'expr', 'sorry (too casual)', 'perdón (muy informal)'),
            ],
            acceptedTileSequences: [['ra2g_1', 'ra2g_2', 'ra2g_3', 'ra2g_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Switching immediately to sincere polite Japanese (失礼[しつれい]しました) shows self-awareness and visibly lowers tension.',
              es: 'Cambiar de inmediato a japonés cortés y sincero (失礼[しつれい]しました) muestra sensibilidad y baja la tensión al instante.',
            },
            nextNodeId: 'ra_n3_cautious',
          },
          {
            id: 'ra_n2_guard_push',
            intent: {
              en: 'Brush it off casually and insist on “just ten minutes”',
              es: 'Restarle importancia e insistir con “solo diez minutos”',
            },
            tone: 'casual',
            jp: {
              ruby: 'ごめん、10分[じゅっぷん]だけ コーヒー 飲[の]もうよ！',
              kana: 'ごめん、じゅっぷんだけ コーヒー のもうよ！',
              romaji: 'Gomen, juppun dake koohii nomou yo!',
              tts: 'ごめん、じゅっぷんだけコーヒーのもうよ！',
            },
            translation: {
              en: 'Sorry, let’s just grab coffee for ten minutes!',
              es: 'Perdón, ¡tomemos un café solo diez minutos!',
            },
            tiles: [
              tile('ra2h_1', 'ごめん、', 'ごめん、', 'gomen,', 'expr', 'sorry (casual)', 'perdón (informal)'),
              tile('ra2h_2', '10分[じゅっぷん]だけ', 'じゅっぷんだけ', 'juppun dake', 'time', 'just 10 minutes', 'solo 10 minutos', 'じゅっぷんだけ'),
              tile('ra2h_3', 'コーヒー', 'コーヒー', 'koohii', 'noun', 'coffee', 'café'),
              tile('ra2h_4', '飲[の]もうよ！', 'のもうよ！', 'nomou yo!', 'verb', 'let’s drink! (pushy)', '¡tomemos! (insistente)', 'のもうよ！'),
              tile('ra2h_d1', '飲[の]みませんか。', 'のみませんか。', 'nomimasen ka.', 'verb', 'would you like to? (polite)', '¿te gustaría? (cortés)', 'のみませんか。'),
            ],
            acceptedTileSequences: [['ra2h_1', 'ra2h_2', 'ra2h_3', 'ra2h_4']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Doubling down with だけ (“just 10 minutes!”) after a hesitation cue is a classic social misstep—respecting the pause matters more than persistence.',
              es: 'Insistir con だけ (“¡solo 10 minutos!”) cuando alguien muestra incomodidad suele cerrar cualquier puerta; respetar su espacio vale mucho más que insistir.',
            },
            nextNodeId: 'ra_n3_cautious',
          },
        ],
      },

      ra_n3_spark: {
        id: 'ra_n3_spark',
        stepNumber: 3,
        npcMood: 'warm',
        stageDirection: {
          en: 'Nana’s posture relaxes completely and she holds up the photo zine with a bright smile.',
          es: 'Nana se relaja por completo y levanta el fanzine de fotografía con una gran sonrisa.',
        },
        npcLine: {
          ruby: 'うれしいです！実[じつ]は、このあと 近[ちか]くの カフェで コーヒーを 飲[の]みながら この 本[ほん]を 読[よ]もうと 思[おも]っていたんです。',
          kana: 'うれしいです！じつは、このあと ちかくの カフェで コーヒーを のみながら この ほんを よもうと おもっていたんです。',
          romaji: 'Ureshii desu! Jitsu wa, kono ato chikaku no kafe de koohii o nominagara kono hon o yomou to omotte itan desu.',
          tts: 'うれしいです！じつは、このあとちかくのカフェでコーヒーをのみながらこのほんをよもうとおもっていたんです。',
        },
        npcTranslation: {
          en: 'I’m glad! Actually, I was just thinking of reading this book over coffee at a nearby café in a moment.',
          es: '¡Qué bueno! De hecho, justo pensaba ir en un rato a leer este libro tomando un café en una cafetería de aquí cerca.',
        },
        prompt: {
          en: 'The conversation feels warm and natural. How do you respond?',
          es: 'La conversación fluye cálida y natural. ¿Cómo respondes?',
        },
        choices: [
          {
            id: 'ra_n3_spark_book',
            intent: {
              en: 'Admire her afternoon plan and ask about the photo book',
              es: 'Elogiar su plan de la tarde y preguntar por el libro de fotos',
            },
            tone: 'warm',
            jp: {
              ruby: 'すてきな 過[す]ごし方[かた]ですね。何[なに]の 写真集[しゃしんしゅう]ですか。',
              kana: 'すてきな すごしかたですね。なにの しゃしんしゅうですか。',
              romaji: 'Suteki na sugoshikata desu ne. Nani no shashinshuu desu ka.',
              tts: 'すてきなすごしかたですね。なにのしゃしんしゅうですか。',
            },
            translation: {
              en: 'What a lovely way to spend the afternoon. What kind of photo book is it?',
              es: 'Qué linda forma de pasar la tarde. ¿De qué es el libro de fotos?',
            },
            tiles: [
              tile('ra3a_1', 'すてきな', 'すてきな', 'suteki na', 'adj', 'lovely', 'linda'),
              tile('ra3a_2', '過[す]ごし方[かた]ですね。', 'すごしかたですね。', 'sugoshikata desu ne.', 'noun', 'way to spend time', 'forma de pasar el rato', 'すごしかたですね。'),
              tile('ra3a_3', '何[なに]の', 'なにの', 'nani no', 'noun', 'what kind of', 'de qué', 'なにの'),
              tile('ra3a_4', '写真集[しゃしんしゅう]ですか。', 'しゃしんしゅうですか。', 'shashinshuu desu ka.', 'noun', 'is the photo book?', 'es el libro de fotos?', 'しゃしんしゅうですか。'),
              tile('ra3a_d1', 'どこへ', 'どこへ', 'doko e', 'noun', 'where to', 'adonde'),
            ],
            acceptedTileSequences: [['ra3a_1', 'ra3a_2', 'ra3a_3', 'ra3a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Showing genuine curiosity about what she is excited about—without rushing to ask her out—creates effortless comfort.',
              es: 'Mostrar interés genuino por lo que le entusiasma, sin apurarte a invitarla, genera confianza de forma muy natural.',
            },
            nextNodeId: 'ra_n4_coffee',
          },
          {
            id: 'ra_n3_spark_thanks',
            intent: {
              en: 'Keep it breezy and thank her warmly for the recommendation',
              es: 'Mantener un tono relajado y agradecerle la recomendación',
            },
            tone: 'polite',
            jp: {
              ruby: 'ゆっくり できそうですね。教[おし]えて くださって ありがとうございます。',
              kana: 'ゆっくり できそうですね。おしえて くださって ありがとうございます。',
              romaji: 'Yukkuri dekisou desu ne. Oshiete kudasatte arigatou gozaimasu.',
              tts: 'ゆっくりできそうですね。おしえてくださってありがとうございます。',
            },
            translation: {
              en: 'Sounds so relaxing. Thank you very much for telling me about it.',
              es: 'Suena súper relajante. Muchas gracias por contármelo.',
            },
            tiles: [
              tile('ra3b_1', 'ゆっくり', 'ゆっくり', 'yukkuri', 'expr', 'relaxing / unhurried', 'tranquilo / sin apuro'),
              tile('ra3b_2', 'できそうですね。', 'できそうですね。', 'dekisou desu ne.', 'verb', 'sounds like you can', 'suena a que se puede'),
              tile('ra3b_3', '教[おし]えて くださって', 'おしえて くださって', 'oshiete kudasatte', 'verb', 'for kindly telling me', 'por decirme amablemente', 'おしえてくださって'),
              tile('ra3b_4', 'ありがとうございます。', 'ありがとうございます。', 'arigatou gozaimasu.', 'expr', 'thank you very much', 'muchas gracias'),
              tile('ra3b_d1', '教[おし]えて あげて', 'おしえて あげて', 'oshiete agete', 'verb', 'telling someone else', 'enseñando a otro', 'おしえてあげて'),
            ],
            acceptedTileSequences: [['ra3b_1', 'ra3b_2', 'ra3b_3', 'ra3b_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Expressing warm gratitude without demanding anything makes people feel respected—and often makes them open up even more.',
              es: 'Agradecer con calidez sin pedir nada a cambio hace que la otra persona se sienta respetada y, muchas veces, que se abra aún más.',
            },
            nextNodeId: 'ra_n4_coffee',
          },
        ],
      },

      ra_n3_cautious: {
        id: 'ra_n3_cautious',
        stepNumber: 3,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Nana offers a courteous half-smile while subtly glancing down at her watch.',
          es: 'Nana esboza una media sonrisa cortés mientras mira discretamente su reloj.',
        },
        npcLine: {
          ruby: 'あの、この 角[かど]を 曲[ま]がった ところに いい カフェが ありますよ。ただ、わたしは そろそろ 行[い]かないと…',
          kana: 'あの、この かどを まがった ところに いい カフェが ありますよ。ただ、わたしは そろそろ いかないと…',
          romaji: 'Ano, kono kado o magatta tokoro ni ii kafe ga arimasu yo. Tada, watashi wa sorosoro ikanaito...',
          tts: 'あの、このかどをまがったところにいいカフェがありますよ。ただ、わたしはそろそろいかないと',
        },
        npcTranslation: {
          en: 'Um, there’s a nice café just around that corner. Though I should probably get going soon...',
          es: 'Eh, a la vuelta de esa esquina hay un buen café. Pero yo ya tendría que irme…',
        },
        prompt: {
          en: 'That trailing “そろそろ 行かないと…” is a clear polite signal. How do you respond?',
          es: 'Ese “そろそろ 行かないと…” en suspenso es una señal cortés muy clara. ¿Cómo respondes?',
        },
        choices: [
          {
            id: 'ra_n3_caut_stepback',
            intent: {
              en: 'Read the air, thank her warmly, and step back gracefully',
              es: 'Captar la señal, agradecerle con amabilidad y despedirte con elegancia',
            },
            tone: 'polite',
            jp: {
              ruby: 'ご親切[しんせつ]に ありがとうございます。おじゃましました！',
              kana: 'ごしんせつに ありがとうございます。おじゃましました！',
              romaji: 'Goshinsetsu ni arigatou gozaimasu. Ojama shimashita!',
              tts: 'ごしんせつにありがとうございます。おじゃましました！',
            },
            translation: {
              en: 'Thank you so much for your kindness. Sorry to have interrupted!',
              es: 'Muchas gracias por tu amabilidad. ¡Disculpa la molestia!',
            },
            tiles: [
              tile('ra3c_1', 'ご親切[しんせつ]に', 'ごしんせつに', 'goshinsetsu ni', 'expr', 'for your kindness', 'por tu amabilidad', 'ごしんせつに'),
              tile('ra3c_2', 'ありがとうございます。', 'ありがとうございます。', 'arigatou gozaimasu.', 'expr', 'thank you very much', 'muchas gracias'),
              tile('ra3c_3', 'おじゃましました！', 'おじゃましました！', 'ojama shimashita!', 'expr', 'sorry to intrude / take care', 'disculpa la molestia'),
              tile('ra3c_d1', 'また 電話[でんわ]して！', 'また でんわして！', 'mata denwa shite!', 'verb', 'call me! (pushy)', '¡llámame! (insistente)', 'またでんわして！'),
              tile('ra3c_d2', 'お待[ま]たせしました。', 'おまたせしました。', 'omatase shimashita.', 'expr', 'sorry to keep you waiting', 'perdón por hacerte esperar', 'おまたせしました。'),
            ],
            acceptedTileSequences: [['ra3c_1', 'ra3c_2', 'ra3c_3']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Knowing when to say おじゃましました and leave with a smile turns an awkward start into a genuinely respectful memory.',
              es: 'Saber cuándo decir おじゃましました y despedirte con una sonrisa transforma un inicio tenso en un recuerdo verdaderamente respetuoso.',
            },
            nextNodeId: 'ra_end_silver',
          },
          {
            id: 'ra_n3_caut_press',
            intent: {
              en: 'Ignore the watch glance and ask to chat a little longer',
              es: 'Ignorar la mirada al reloj y pedir charlar un poquito más',
            },
            tone: 'direct',
            jp: {
              ruby: 'えっ、もう 少[すこ]しだけ 話[はな]しましょうよ！',
              kana: 'えっ、もう すこしだけ はなしましょうよ！',
              romaji: 'E, mou sukoshi dake hanashimashou yo!',
              tts: 'えっ、もうすこしだけはなしましょうよ！',
            },
            translation: {
              en: 'Wait, let’s just talk a tiny bit longer!',
              es: '¡Ey, charlemos solo un poquito más!',
            },
            tiles: [
              tile('ra3d_1', 'えっ、', 'えっ、', 'e,', 'expr', 'wait / what?', 'eh / espera'),
              tile('ra3d_2', 'もう 少[すこ]しだけ', 'もう すこしだけ', 'mou sukoshi dake', 'expr', 'just a little more', 'solo un poquito más', 'もうすこしだけ'),
              tile('ra3d_3', '話[はな]しましょうよ！', 'はなしましょうよ！', 'hanashimashou yo!', 'verb', 'come on, let’s talk!', '¡vamos, charlemos!', 'はなしましょうよ！'),
              tile('ra3d_d1', '失礼[しつれい]します。', 'しつれいします。', 'shitsurei shimasu.', 'expr', 'excuse me (leaving)', 'con permiso', 'しつれいします。'),
            ],
            acceptedTileSequences: [['ra3d_1', 'ra3d_2', 'ra3d_3']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Pressing past そろそろ 行[い]かないと… breaks Japanese conversational boundaries—locals will almost always deliver a firm polite exit.',
              es: 'Insistir después de un そろそろ 行[い]かないと… rompe los límites de cortesía en Japón: casi siempre provocará una despedida educada pero definitiva.',
            },
            nextNodeId: 'ra_end_detour',
          },
        ],
      },

      ra_n4_coffee: {
        id: 'ra_n4_coffee',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Nana flips open a page of sunlit Tokyo alleyways and laughs warmly—she clearly enjoys talking with you.',
          es: 'Nana abre una página de callejones soleados de Tokio y ríe con calidez; claramente disfruta charlar contigo.',
        },
        npcLine: {
          ruby: 'これは 東京[とうきょう]の 路地[ろじ]の 写真集[しゃしんしゅう]なんです。もし お時間[じかん]が あれば、その カフェまで ご一緒[いっしょ]に どうですか。',
          kana: 'これは とうきょうの ろじの しゃしんしゅうなんです。もし おじかんが あれば、その カフェまで ごいっしょに どうですか。',
          romaji: 'Kore wa Toukyou no roji no shashinshuu nan desu. Moshi ojikan ga areba, sono kafe made goissho ni dou desu ka.',
          tts: 'これはとうきょうのろじのしゃしんしゅうなんです。もしおじかんがあれば、そのカフェまでごいっしょにどうですか。',
        },
        npcTranslation: {
          en: 'This is a photo book of Tokyo’s little backstreets. If you have time, would you like to walk over to that café together?',
          es: 'Este es un libro de fotos de los callejones de Tokio. Si tienes tiempo, ¿te gustaría que caminemos juntos hasta esa cafetería?',
        },
        prompt: {
          en: 'She invited you herself! How do you close this moment?',
          es: '¡Ella misma te invitó! ¿Cómo le respondes?',
        },
        choices: [
          {
            id: 'ra_n4_accept',
            intent: {
              en: 'Accept warmly and graciously',
              es: 'Aceptar con calidez y entusiasmo respetuoso',
            },
            tone: 'warm',
            jp: {
              ruby: 'ぜひ！よろしく お願[ねが]いします。',
              kana: 'ぜひ！よろしく おねがいします。',
              romaji: 'Zehi! Yoroshiku onegaishimasu.',
              tts: 'ぜひ！よろしくおねがいします。',
            },
            translation: {
              en: 'I’d love to! Thank you, lead the way.',
              es: '¡Me encantaría! Muchísimas gracias.',
            },
            tiles: [
              tile('ra4a_1', 'ぜひ！', 'ぜひ！', 'zehi!', 'expr', 'yes, definitely!', '¡por supuesto!'),
              tile('ra4a_2', 'よろしく', 'よろしく', 'yoroshiku', 'expr', 'pleased / kindly', 'con gusto'),
              tile('ra4a_3', 'お願[ねが]いします。', 'おねがいします。', 'onegaishimasu.', 'expr', 'please / thank you', 'por favor / gracias', 'おねがいします。'),
              tile('ra4a_d1', 'いいよ！', 'いいよ！', 'ii yo!', 'expr', 'sure (too casual)', 'claro (muy informal)'),
              tile('ra4a_d2', 'ごちそうさまでした。', 'ごちそうさまでした。', 'gochisousama deshita.', 'expr', 'thanks for the meal', 'gracias por la comida'),
            ],
            acceptedTileSequences: [['ra4a_1', 'ra4a_2', 'ra4a_3']],
            rapportDelta: 2,
            culturalNote: {
              en: 'ぜひ！ (“By all means / I’d love to!”) paired with よろしくお願[ねが]いします is the gold standard for warm, respectful enthusiasm.',
              es: 'ぜひ！ (“¡Con todo gusto!”) junto con よろしくお願[ねが]いします es la combinación ideal para mostrar entusiasmo cálido y respetuoso.',
            },
            nextNodeId: 'ra_end_gold',
          },
          {
            id: 'ra_n4_sweet_decline',
            intent: {
              en: 'Thank her sweetly, but leave her to enjoy her quiet reading time',
              es: 'Agradecerle con amabilidad y dejarla disfrutar tranquila su lectura',
            },
            tone: 'polite',
            jp: {
              ruby: 'うれしいです！でも、おじゃまは できないので、また 今度[こんど]！',
              kana: 'うれしいです！でも、おじゃまは できないので、また こんど！',
              romaji: 'Ureshii desu! Demo, ojama wa dekinai node, mata kondo!',
              tts: 'うれしいです！でも、おじゃまはできないので、またこんど！',
            },
            translation: {
              en: 'That makes me so happy! Still, I shouldn’t intrude on your reading time—maybe next time!',
              es: '¡Qué alegría! Igual no quiero interrumpir tu rato de lectura, ¡será en otra ocasión!',
            },
            tiles: [
              tile('ra4b_1', 'うれしいです！', 'うれしいです！', 'ureshii desu!', 'adj', 'I’m happy to hear that!', '¡qué alegría!'),
              tile('ra4b_2', 'でも、', 'でも、', 'demo,', 'expr', 'but / still', 'pero / igual'),
              tile('ra4b_3', 'おじゃまは できないので、', 'おじゃまは できないので、', 'ojama wa dekinai node,', 'verb', 'since I can’t intrude', 'como no quiero molestar'),
              tile('ra4b_4', 'また 今度[こんど]！', 'また こんど！', 'mata kondo!', 'time', 'another time!', '¡en otra ocasión!', 'またこんど！'),
              tile('ra4b_d1', '行[い]きません。', 'いきません。', 'ikimasen.', 'verb', 'I won’t go (blunt)', 'no voy (seco)', 'いきません。'),
            ],
            acceptedTileSequences: [['ra4b_1', 'ra4b_2', 'ra4b_3', 'ra4b_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Showing consideration for someone’s solo afternoon leaves a remarkably classy, memorable impression in Japan.',
              es: 'Respetar el rato a solas de otra persona deja una impresión sumamente considerada y memorable en Japón.',
            },
            nextNodeId: 'ra_end_silver',
          },
          {
            id: 'ra_n4_overstep',
            intent: {
              en: 'Get carried away and say “Awesome, let’s hang out until tonight!”',
              es: 'Entusiasmarte de más y decir “¡Genial, salgamos hasta la noche!”',
            },
            tone: 'casual',
            jp: {
              ruby: 'やった！じゃあ 夜[よる]まで ずっと 一緒[いっしょ]に いようよ！',
              kana: 'やった！じゃあ よるまで ずっと いっしょに いようよ！',
              romaji: 'Yatta! Jaa yoru made zutto issho ni iyou yo!',
              tts: 'やった！じゃあよるまでずっといっしょにいようよ！',
            },
            translation: {
              en: 'Score! Then let’s stay together all the way until tonight!',
              es: '¡Sí! ¡Entonces quedémonos juntos hasta la noche!',
            },
            tiles: [
              tile('ra4c_1', 'やった！', 'やった！', 'yatta!', 'expr', 'score! / yay!', '¡sí! / ¡genial!'),
              tile('ra4c_2', 'じゃあ', 'じゃあ', 'jaa', 'expr', 'then', 'entonces'),
              tile('ra4c_3', '夜[よる]まで ずっと', 'よるまで ずっと', 'yoru made zutto', 'time', 'all the way till night', 'todo el tiempo hasta la noche', 'よるまでずっと'),
              tile('ra4c_4', '一緒[いっしょ]に いようよ！', 'いっしょに いようよ！', 'issho ni iyou yo!', 'verb', 'let’s stay together!', '¡quedémonos juntos!', 'いっしょにいようよ！'),
              tile('ra4c_d1', 'よろしく お願[ねが]いします。', 'よろしく おねがいします。', 'yoroshiku onegaishimasu.', 'expr', 'pleased to (polite)', 'con gusto (cortés)', 'よろしくおねがいします。'),
            ],
            acceptedTileSequences: [['ra4c_1', 'ra4c_2', 'ra4c_3', 'ra4c_4']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Suddenly switching to casual speech and escalating a brief coffee walk into an all-day date breaks the gentle trust you built.',
              es: 'Cambiar de golpe al trato informal y transformar un café breve en un plan hasta la noche rompe la confianza que habías construido.',
            },
            nextNodeId: 'ra_end_detour',
          },
        ],
      },
    },
    endings: {
      ra_end_gold: {
        id: 'ra_end_gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Pour-Over & Film Frames',
          es: 'Café de filtro y rollos analógicos',
        },
        stampLabel: {
          en: 'Genuine Spark',
          es: 'Conexión genuina',
        },
        closingLine: {
          ruby: 'うれしいです！あっちの 窓[まど]の 席[せき]、光[ひかり]が すごく きれいなんですよ。行[い]きましょう！',
          kana: 'うれしいです！あっちの まどの せき、ひかりが すごく きれいなんですよ。いきましょう！',
          romaji: 'Ureshii desu! Acchi no mado no seki, hikari ga sugoku kirei nan desu yo. Ikimashou!',
          tts: 'うれしいです！あっちのまどのせき、ひかりがすごくきれいなんですよ。いきましょう！',
        },
        closingTranslation: {
          en: 'I’m glad! The window seats over there get the prettiest light. Let’s go!',
          es: '¡Qué bueno! Los asientos junto a la ventana tienen una luz preciosa. ¡Vamos!',
        },
        summary: {
          en: 'You approached Nana with warmth, curiosity, and polite Japanese. She leads you to her favorite hidden roastery, where you trade Tokyo photo spots over hand-dripped coffee.',
          es: 'Te acercaste a Nana con calidez, interés y un japonés cortés. Te lleva a su cafetería escondida favorita, donde intercambian recomendaciones de rincones fotográficos de Tokio frente a un café de filtro.',
        },
        culturalTakeaway: {
          en: 'In Japan, respectful curiosity + polite です/ます + zero pressure lets genuine connection happen naturally on both sides.',
          es: 'En Japón, combinar interés respetuoso, です/ます y cero presión permite que surja una conexión genuina de ambos lados.',
        },
        xpReward: 120,
      },
      ra_end_silver: {
        id: 'ra_end_silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'A Warm Daikanyama Moment',
          es: 'Un lindo momento en Daikanyama',
        },
        stampLabel: {
          en: 'Graceful Charm',
          es: 'Elegancia y respeto',
        },
        closingLine: {
          ruby: 'いいえ、こちらこそ！すてきな 旅[たび]に なりますように。また どこかで！',
          kana: 'いいえ、こちらこそ！すてきな たびに なりますように。また どこかで！',
          romaji: 'Iie, kochira koso! Suteki na tabi ni narimasu you ni. Mata dokoka de!',
          tts: 'いいえ、こちらこそ！すてきなたびになりますように。またどこかで！',
        },
        closingTranslation: {
          en: 'Not at all, thank you! I hope you have a wonderful trip. See you somewhere again!',
          es: '¡Para nada, gracias a ti! Que tengas un viaje hermoso. ¡Nos cruzamos por ahí!',
        },
        summary: {
          en: 'Even in just two minutes, your polite manners and good sense of timing left Nana smiling warmly—and gave you a hidden local café to enjoy.',
          es: 'Aunque fueron solo dos minutos, tus buenos modales y tu buen tacto dejaron a Nana sonriendo, y te llevaste el dato de una cafetería escondida para disfrutar.',
        },
        culturalTakeaway: {
          en: 'Knowing when to bow out with おじゃましました is a quiet superpower in Japan—people remember how comfortable you made them feel.',
          es: 'Saber retirarte a tiempo con おじゃましました es una gran habilidad social en Japón: la gente recuerda lo cómoda que se sintió contigo.',
        },
        xpReward: 85,
      },
      ra_end_detour: {
        id: 'ra_end_detour',
        tier: 'detour',
        npcMood: 'hesitant',
        title: {
          en: 'Polite Japanese Brush-Off',
          es: 'Salida cortés a la japonesa',
        },
        stampLabel: {
          en: 'Reading the Air',
          es: 'Captar las señales',
        },
        closingLine: {
          ruby: 'すみません、ちょっと 急[いそ]いでいますので… それでは、失礼[しつれい]します。',
          kana: 'すみません、ちょっと いそいでいますので… それでは、しつれいします。',
          romaji: 'Sumimasen, chotto isoide imasu node... Sore dewa, shitsurei shimasu.',
          tts: 'すみません、ちょっといそいでいますので。それでは、しつれいします。',
        },
        closingTranslation: {
          en: 'I’m sorry, I’m actually in a bit of a hurry... Excuse me, goodbye.',
          es: 'Disculpa, es que estoy un poco apurada… Con permiso, hasta luego.',
        },
        summary: {
          en: 'Nana bows politely and slips into the bookshop crowd. No harsh words—just a classic Japanese soft exit when an approach feels too fast or casual.',
          es: 'Nana hace una leve reverencia cortés y se aleja entre la gente de la librería. Sin malos tratos ni escenas: es la clásica salida sutil japonesa cuando un acercamiento resulta demasiado brusco.',
        },
        culturalTakeaway: {
          en: '空気[くうき]を読[よ]む (reading the air): In Japan, strangers open up to soft contextual openers (like noticing a camera or book) in polite です/ます, rather than abrupt casual invitations.',
          es: '空気[くうき]を読[よ]む (percibir el clima de la situación): en Japón, la gente se abre ante comentarios suaves ligados al contexto (una cámara o un libro) en です/ます, y no ante invitaciones bruscas o demasiado informales.',
        },
        xpReward: 50,
      },
    },
    keyPhrases: [
      {
        id: 'ra_kp_1',
        jp: {
          ruby: 'すみません、その カメラ、すごく すてきですね。',
          kana: 'すみません、その カメラ、すごく すてきですね。',
          romaji: 'Sumimasen, sono kamera, sugoku suteki desu ne.',
        },
        meaning: {
          en: 'Excuse me, that camera is really lovely.',
          es: 'Disculpa, esa cámara está lindísima.',
        },
        note: {
          en: 'A warm, non-intrusive contextual opener that works for cameras, books, bags, or art.',
          es: 'Una forma cálida y nada invasiva de iniciar una charla, ideal para comentar sobre cámaras, libros, bolsos o arte.',
        },
      },
      {
        id: 'ra_kp_2',
        jp: {
          ruby: 'この 辺[あた]りに いい カフェは ありますか。',
          kana: 'この あたりに いい カフェは ありますか。',
          romaji: 'Kono atari ni ii kafe wa arimasu ka.',
          tts: 'このあたりにいいカフェはありますか。',
        },
        meaning: {
          en: 'Is there a nice café around here?',
          es: '¿Hay algún buen café por esta zona?',
        },
        note: {
          en: 'この辺[あた]り (around here) sounds softer and more natural than asking for an exact address.',
          es: 'この辺[あた]り (por esta zona) suena más suave y natural que preguntar por una dirección exacta.',
        },
      },
      {
        id: 'ra_kp_3',
        jp: {
          ruby: 'ご親切[しんせつ]に ありがとうございます。おじゃましました！',
          kana: 'ごしんせつに ありがとうございます。おじゃましました！',
          romaji: 'Goshinsetsu ni arigatou gozaimasu. Ojama shimashita!',
          tts: 'ごしんせつにありがとうございます。おじゃましました！',
        },
        meaning: {
          en: 'Thank you for your kindness. Sorry to have interrupted!',
          es: 'Muchas gracias por tu amabilidad. ¡Disculpa la molestia!',
        },
        note: {
          en: 'The most graceful way to step back if someone seems busy or ready to move on.',
          es: 'La forma más elegante de dar un paso atrás si notas que alguien está ocupado.',
        },
      },
      {
        id: 'ra_kp_4',
        jp: {
          ruby: 'ぜひ！よろしく お願[ねが]いします。',
          kana: 'ぜひ！よろしく おねがいします。',
          romaji: 'Zehi! Yoroshiku onegaishimasu.',
          tts: 'ぜひ！よろしくおねがいします。',
        },
        meaning: {
          en: 'I’d love to! Thank you so much.',
          es: '¡Me encantaría! Muchas gracias.',
        },
        note: {
          en: 'Warm, enthusiastic, and polite when accepting a spontaneous invitation.',
          es: 'Cálida, entusiasta y cortés para aceptar una invitación espontánea.',
        },
      },
    ],
  },

  // =========================================================================
  // SCENARIO 10 · Making Weekend Plans (Yoyogi Park Sunset)
  // =========================================================================
  {
    id: 'inviting-someone',
    order: 10,
    category: 'social',
    difficulty: 'everyday',
    title: {
      en: 'Making Weekend Plans',
      es: 'Planes para el fin de semana',
    },
    titleJp: {
      ruby: '週末[しゅうまつ]の お誘[さそ]い',
      kana: 'しゅうまつの おさそい',
      romaji: 'Shuumatsu no osasoi',
      tts: 'しゅうまつのおさそい',
    },
    tagline: {
      en: 'Invite a classmate out—and learn to read Japan’s gentle indirect “chotto…” smoothly instead of pressing awkwardly.',
      es: 'Invita a salir a una compañera y aprende a interpretar el sutil “chotto…” japonés con soltura, sin insistir de más.',
    },
    location: {
      en: 'Yoyogi Park Walk, Tokyo',
      es: 'Sendero del Parque Yoyogi, Tokio',
    },
    timeOfDay: {
      en: 'Thursday · 5:30 PM',
      es: 'Jueves · 17:30',
    },
    backgroundUrl: 'art/scene-park.jpg',
    npc: {
      name: 'Sora',
      nameJp: {
        ruby: 'そら',
        kana: 'そら',
        romaji: 'Sora',
      },
      role: {
        en: 'Japanese Classmate & Coffee Lover',
        es: 'Compañera de clase amante del café',
      },
      voice: 'female',
      avatarEmoji: '🌇',
      accentColor: '#e07a5f',
    },
    startNodeId: 'is_n1',
    nodes: {
      is_n1: {
        id: 'is_n1',
        stepNumber: 1,
        npcMood: 'warm',
        stageDirection: {
          en: 'Golden evening light filters through the trees as you walk toward the station with Sora, a friendly classmate you met earlier this week.',
          es: 'La luz dorada del atardecer se filtra entre los árboles mientras caminas hacia la estación con Sora, una compañera simpática que conociste esta semana.',
        },
        npcLine: {
          ruby: 'きょうの クラス、楽[たの]しかったですね！週末[しゅうまつ]は 何[なに]か 予定[よてい]が ありますか。',
          kana: 'きょうの クラス、たのしかったですね！しゅうまつは なにか よていが ありますか。',
          romaji: 'Kyou no kurasu, tanoshikatta desu ne! Shuumatsu wa nanika yotei ga arimasu ka.',
          tts: 'きょうのクラス、たのしかったですね！しゅうまつはなにかよていがありますか。',
        },
        npcTranslation: {
          en: 'Today’s class was so much fun! Do you have any plans for the weekend?',
          es: '¡Qué divertida estuvo la clase de hoy! ¿Tienes algún plan para el fin de semana?',
        },
        prompt: {
          en: 'Great opening to invite Sora out! How do you ask?',
          es: '¡Gran oportunidad para invitar a salir a Sora! ¿Cómo se lo propones?',
        },
        choices: [
          {
            id: 'is_n1_ramen',
            intent: {
              en: 'Invite her warmly for ramen using よかったら〜ませんか',
              es: 'Invitarla con calidez a comer ramen usando よかったら〜ませんか',
            },
            tone: 'warm',
            jp: {
              ruby: 'よかったら、一緒[いっしょ]に ラーメンを 食[た]べませんか。',
              kana: 'よかったら、いっしょに ラーメンを たべませんか。',
              romaji: 'Yokattara, issho ni raamen o tabemasen ka.',
              tts: 'よかったら、いっしょにラーメンをたべませんか。',
            },
            translation: {
              en: 'If you’d like, would you want to grab ramen together?',
              es: 'Si quieres, ¿vamos a comer ramen juntos?',
            },
            tiles: [
              tile('is1a_1', 'よかったら、', 'よかったら、', 'yokattara,', 'expr', 'if you’d like', 'si te parece / si quieres'),
              tile('is1a_2', '一緒[いっしょ]に', 'いっしょに', 'issho ni', 'expr', 'together', 'juntos', 'いっしょに'),
              tile('is1a_3', 'ラーメンを', 'ラーメンを', 'raamen o', 'noun', 'ramen', 'ramen'),
              tile('is1a_4', '食[た]べませんか。', 'たべませんか。', 'tabemasen ka.', 'verb', 'won’t we eat?', '¿comemos?', 'たべませんか。'),
              tile('is1a_d1', '食[た]べますか。', 'たべますか。', 'tabemasu ka.', 'verb', 'do you eat? (not an invite)', '¿comes? (no es invitación)', 'たべますか。'),
              tile('is1a_d2', 'ラーメンに', 'ラーメンに', 'raamen ni', 'particle', 'wrong particle', 'partícula incorrecta'),
            ],
            acceptedTileSequences: [['is1a_1', 'is1a_2', 'is1a_3', 'is1a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'よかったら (“if you’d like”) + 〜ませんか is Japan’s warmest, lowest-pressure way to invite someone—it shows thoughtfulness right away.',
              es: 'よかったら (“si te parece”) + 〜ませんか es la manera más cálida y sin presión de invitar a alguien en Japón.',
            },
            nextNodeId: 'is_n2_eager',
          },
          {
            id: 'is_n1_gallery',
            intent: {
              en: 'Invite her politely to an art gallery and coffee',
              es: 'Invitarla con cortesía a una galería de arte y un café',
            },
            tone: 'polite',
            jp: {
              ruby: 'よかったら、一緒[いっしょ]に 美術館[びじゅつかん]へ 行[い]きませんか。',
              kana: 'よかったら、いっしょに びじゅつかんへ いきませんか。',
              romaji: 'Yokattara, issho ni bijutsukan e ikimasen ka.',
              tts: 'よかったら、いっしょにびじゅつかんへいきませんか。',
            },
            translation: {
              en: 'If you’d like, would you want to go to an art museum together?',
              es: 'Si quieres, ¿vamos juntos a un museo de arte?',
            },
            tiles: [
              tile('is1b_1', 'よかったら、', 'よかったら、', 'yokattara,', 'expr', 'if you’d like', 'si quieres'),
              tile('is1b_2', '一緒[いっしょ]に', 'いっしょに', 'issho ni', 'expr', 'together', 'juntos', 'いっしょに'),
              tile('is1b_3', '美術館[びじゅつかん]へ', 'びじゅつかんへ', 'bijutsukan e', 'noun', 'to the art museum', 'al museo de arte', 'びじゅつかんえ'),
              tile('is1b_4', '行[い]きませんか。', 'いきませんか。', 'ikimasen ka.', 'verb', 'shall we go?', '¿vamos?', 'いきませんか。'),
              tile('is1b_d1', '行[い]きましょうか。', 'いきましょうか。', 'ikimashou ka.', 'verb', 'shall I go? (offer)', '¿voy? (ofrecimiento)', 'いきましょうか。'),
              tile('is1b_d2', '美術館[びじゅつかん]を', 'びじゅつかんを', 'bijutsukan o', 'particle', 'wrong particle', 'partícula incorrecta', 'びじゅつかんを'),
            ],
            acceptedTileSequences: [['is1b_1', 'is1b_2', 'is1b_3', 'is1b_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Proposing a clear, daylight activity like a gallery or coffee shop feels easy and comfortable for a first hangout.',
              es: 'Proponer una actividad clara y diurna como un museo o un café se siente cómodo y natural para una primera salida.',
            },
            nextNodeId: 'is_n2_eager',
          },
          {
            id: 'is_n1_blunt',
            intent: {
              en: 'Ask abruptly: “Are you free Saturday? Let’s get ramen!”',
              es: 'Preguntar de golpe: “¿Estás libre el sábado? ¡Vamos a comer ramen!”',
            },
            tone: 'direct',
            jp: {
              ruby: '土曜日[どようび]、ひま？ ラーメンを 食[た]べに 行[い]こうよ。',
              kana: 'どようび、ひま？ ラーメンを たべに いこうよ。',
              romaji: 'Doyoubi, hima? Raamen o tabe ni ikou yo.',
              tts: 'どようび、ひま？ラーメンをたべにいこうよ。',
            },
            translation: {
              en: 'Are you free Saturday? Come on, let’s go eat ramen!',
              es: '¿Estás libre el sábado? ¡Vamos a comer ramen!',
            },
            tiles: [
              tile('is1c_1', '土曜日[どようび]、', 'どようび、', 'doyoubi,', 'time', 'Saturday', 'sábado', 'どようび、'),
              tile('is1c_2', 'ひま？', 'ひま？', 'hima?', 'adj', 'free? (blunt)', '¿libre? (directo)'),
              tile('is1c_3', 'ラーメンを', 'ラーメンを', 'raamen o', 'noun', 'ramen', 'ramen'),
              tile('is1c_4', '食[た]べに', 'たべに', 'tabe ni', 'verb', 'to eat', 'a comer', 'たべに'),
              tile('is1c_5', '行[い]こうよ。', 'いこうよ。', 'ikou yo.', 'verb', 'let’s go! (casual)', '¡vamos! (informal)', 'いこうよ。'),
              tile('is1c_d1', '行[い]きませんか。', 'いきませんか。', 'ikimasen ka.', 'verb', 'won’t we go? (polite)', '¿vamos? (cortés)', 'いきませんか。'),
            ],
            acceptedTileSequences: [['is1c_1', 'is1c_2', 'is1c_3', 'is1c_4', 'is1c_5']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Asking ひま？ (“got nothing to do?”) without softeners can sound pushy with a newer acquaintance—especially if she is already busy Saturday.',
              es: 'Preguntar ひま？ (“¿no tienes nada que hacer?”) sin suavizar la frase puede sonar algo brusco con alguien que recién conoces, más aún si ya tiene planes el sábado.',
            },
            nextNodeId: 'is_n2_hesitant',
          },
        ],
      },

      is_n2_eager: {
        id: 'is_n2_eager',
        stepNumber: 2,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Sora lights up, clutching her tote bag enthusiastically.',
          es: 'A Sora se le ilumina la cara y sostiene su bolso con entusiasmo.',
        },
        npcLine: {
          ruby: 'わあ、いいですね！ぜひ 行[い]きたいです。いつごろを 考[かんが]えていますか。',
          kana: 'わあ、いいですね！ぜひ いきたいです。いつごろを かんがえていますか。',
          romaji: 'Waa, ii desu ne! Zehi ikitai desu. Itsugoro o kangaete imasu ka.',
          tts: 'わあ、いいですね！ぜひいきたいです。いつごろをかんがえていますか。',
        },
        npcTranslation: {
          en: 'Oh, that sounds wonderful! I’d definitely love to go. When were you thinking?',
          es: '¡Ay, qué lindo plan! Me encantaría ir. ¿Para cuándo estabas pensando?',
        },
        prompt: {
          en: 'She’s clearly interested! How do you suggest a day?',
          es: '¡Claramente tiene ganas! ¿Cómo propones un día?',
        },
        choices: [
          {
            id: 'is_n2_sat',
            intent: {
              en: 'Propose Saturday afternoon politely',
              es: 'Proponer el sábado por la tarde con cortesía',
            },
            tone: 'polite',
            jp: {
              ruby: '土曜日[どようび]の 午後[ごご]は どうですか。',
              kana: 'どようびの ごごは どうですか。',
              romaji: 'Doyoubi no gogo wa dou desu ka.',
              tts: 'どようびのごごはどうですか。',
            },
            translation: {
              en: 'How about Saturday afternoon?',
              es: '¿Qué tal el sábado por la tarde?',
            },
            tiles: [
              tile('is2a_1', '土曜日[どようび]の', 'どようびの', 'doyoubi no', 'time', 'Saturday’s', 'del sábado', 'どようびの'),
              tile('is2a_2', '午後[ごご]は', 'ごごは', 'gogo wa', 'time', 'afternoon', 'por la tarde', 'ごごは'),
              tile('is2a_3', 'どうですか。', 'どうですか。', 'dou desu ka.', 'expr', 'how about?', '¿qué tal?'),
              tile('is2a_d1', '午前[ごぜん]は', 'ごぜんは', 'gozen wa', 'time', 'morning', 'por la mañana', 'ごぜんは'),
              tile('is2a_d2', 'いつですか。', 'いつですか。', 'itsu desu ka.', 'expr', 'when is it?', '¿cuándo es?'),
            ],
            acceptedTileSequences: [['is2a_1', 'is2a_2', 'is2a_3']],
            rapportDelta: 1,
            culturalNote: {
              en: '〜はどうですか (“How about...?”) is polite and flexible—perfect for testing a day and seeing how she reacts.',
              es: '〜はどうですか (“¿Qué tal…?”) es cortés y flexible: ideal para proponer un día y ver cómo responde.',
            },
            nextNodeId: 'is_n3_chotto',
          },
          {
            id: 'is_n2_flex',
            intent: {
              en: 'Offer Saturday or Sunday and ask what works best for her',
              es: 'Ofrecer sábado o domingo y preguntar qué día le queda mejor',
            },
            tone: 'warm',
            jp: {
              ruby: '土曜日[どようび]か 日曜日[にちようび]で、都合[つごう]の いい 日[ひ]は ありますか。',
              kana: 'どようびか にちようびで、つごうの いい ひは ありますか。',
              romaji: 'Doyoubi ka nichiyoubi de, tsugou no ii hi wa arimasu ka.',
              tts: 'どようびかにちようびで、つごうのいいひはありますか。',
            },
            translation: {
              en: 'Between Saturday or Sunday, is there a day that works well for you?',
              es: 'Entre el sábado y el domingo, ¿hay algún día que te quede bien?',
            },
            tiles: [
              tile('is2b_1', '土曜日[どようび]か', 'どようびか', 'doyoubi ka', 'time', 'Saturday or', 'sábado o', 'どようびか'),
              tile('is2b_2', '日曜日[にちようび]で、', 'にちようびで、', 'nichiyoubi de,', 'time', 'Sunday (among)', 'domingo (entre)', 'にちようびで、'),
              tile('is2b_3', '都合[つごう]の いい 日[ひ]は', 'つごうの いい ひは', 'tsugou no ii hi wa', 'noun', 'a convenient day', 'un día que quede bien', 'つごうのいいひは'),
              tile('is2b_4', 'ありますか。', 'ありますか。', 'arimasu ka.', 'verb', 'is there?', '¿hay?'),
              tile('is2b_d1', '土曜日[どようび]と', 'どようびと', 'doyoubi to', 'particle', 'and (both days)', 'y (ambos días)', 'どようびと'),
            ],
            acceptedTileSequences: [['is2b_1', 'is2b_2', 'is2b_3', 'is2b_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Giving two options (AかB) saves the other person from having to decline—a super smooth Japanese scheduling habit.',
              es: 'Dar dos opciones (AかB) evita que la otra persona tenga que decir que no: un hábito muy apreciado al coordinar planes en Japón.',
            },
            nextNodeId: 'is_n3_sunday_open',
          },
        ],
      },

      is_n2_hesitant: {
        id: 'is_n2_hesitant',
        stepNumber: 2,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Sora tilts her head slightly, giving a gentle, apologetic smile.',
          es: 'Sora inclina un poco la cabeza con una sonrisa suave y algo apenada.',
        },
        npcLine: {
          ruby: 'あっ、ありがとう… でも、土曜日[どようび]は ちょっと…',
          kana: 'あっ、ありがとう… でも、どようびは ちょっと…',
          romaji: 'A, arigatou... Demo, doyoubi wa chotto...',
          tts: 'あっ、ありがとう。でも、どようびはちょっと',
        },
        npcTranslation: {
          en: 'Oh, thanks... though Saturday is a little...',
          es: 'Ah, gracias… pero el sábado está un poco complicado…',
        },
        prompt: {
          en: 'Spot that classic Japanese “土曜日は ちょっと…”! How do you respond?',
          es: '¡Atención a ese clásico “土曜日は ちょっと…” japonés! ¿Cómo respondes?',
        },
        choices: [
          {
            id: 'is_n2_hes_pivot',
            intent: {
              en: 'Read the cue smoothly and ask about Sunday in polite Japanese',
              es: 'Captar la señal con soltura y preguntar con cortesía por el domingo',
            },
            tone: 'polite',
            jp: {
              ruby: 'あ、すみません！日曜日[にちようび]なら どうですか。',
              kana: 'あ、すみません！にちようびなら どうですか。',
              romaji: 'A, sumimasen! Nichiyoubi nara dou desu ka.',
              tts: 'あ、すみません！にちようびならどうですか。',
            },
            translation: {
              en: 'Oh, sorry! What about Sunday instead?',
              es: '¡Ah, perdón! ¿Y si fuera el domingo?',
            },
            tiles: [
              tile('is2c_1', 'あ、すみません！', 'あ、すみません！', 'a, sumimasen!', 'expr', 'oh, sorry!', '¡ah, perdón!'),
              tile('is2c_2', '日曜日[にちようび]なら', 'にちようびなら', 'nichiyoubi nara', 'time', 'if it’s Sunday', 'si es el domingo', 'にちようびなら'),
              tile('is2c_3', 'どうですか。', 'どうですか。', 'dou desu ka.', 'expr', 'how about?', '¿qué tal?'),
              tile('is2c_d1', '土曜日[どようび]なら', 'どようびなら', 'doyoubi nara', 'time', 'if it’s Saturday', 'si es el sábado', 'どようびなら'),
              tile('is2c_d2', 'なんでですか。', 'なんでですか。', 'nande desu ka.', 'expr', 'why? (prying)', '¿por qué? (invasivo)'),
            ],
            acceptedTileSequences: [['is2c_1', 'is2c_2', 'is2c_3']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Never interrogate a ちょっと…! Pivoting lightly with 〜なら どうですか immediately puts her back at ease.',
              es: 'Nunca indagues tras un ちょっと… Proponer otro día con tacto usando 〜なら どうですか la vuelve a relajar enseguida.',
            },
            nextNodeId: 'is_n3_sunday_open',
          },
          {
            id: 'is_n2_hes_press',
            intent: {
              en: 'Ask why and push for Saturday night instead',
              es: 'Preguntar por qué e insistir con el sábado a la noche',
            },
            tone: 'direct',
            jp: {
              ruby: 'えっ、なんで？ 土曜日[どようび]の 夜[よる]なら 大丈夫[だいじょうぶ]ですか。',
              kana: 'えっ、なんで？ どようびの よるなら だいじょうぶですか。',
              romaji: 'E, nande? Doyoubi no yoru nara daijoubu desu ka.',
              tts: 'えっ、なんで？どようびのよるならだいじょうぶですか。',
            },
            translation: {
              en: 'Wait, why? What about Saturday night—is that okay?',
              es: '¿Eh, por qué? ¿Y el sábado a la noche sí puedes?',
            },
            tiles: [
              tile('is2d_1', 'えっ、なんで？', 'えっ、なんで？', 'e, nande?', 'expr', 'wait, why?', '¿eh, por qué?'),
              tile('is2d_2', '土曜日[どようび]の 夜[よる]なら', 'どようびの よるなら', 'doyoubi no yoru nara', 'time', 'if Saturday night', 'si es el sábado a la noche', 'どようびのよるなら'),
              tile('is2d_3', '大丈夫[だいじょうぶ]ですか。', 'だいじょうぶですか。', 'daijoubu desu ka.', 'adj', 'is it okay?', '¿está bien?', 'だいじょうぶですか。'),
              tile('is2d_d1', '日曜日[にちようび]は', 'にちようびは', 'nichiyoubi wa', 'time', 'Sunday', 'el domingo', 'にちようびは'),
            ],
            acceptedTileSequences: [['is2d_1', 'is2d_2', 'is2d_3']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Asking なんで？ (“why?”) after a soft ちょっと… forces someone to explain a private schedule—it’s much smoother to move on to another day.',
              es: 'Preguntar なんで？ (“¿por qué?”) después de un ちょっと… obliga a dar explicaciones personales; es mucho mejor pasar a otro día.',
            },
            nextNodeId: 'is_n3_chotto',
          },
        ],
      },

      is_n3_chotto: {
        id: 'is_n3_chotto',
        stepNumber: 3,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Sora smiles apologetically, pausing gently on the word “chotto”.',
          es: 'Sora sonríe un poco apenada, haciendo una pausa suave en la palabra “chotto”.',
        },
        npcLine: {
          ruby: 'すみません、土曜日[どようび]は ちょっと 用事[ようじ]が あって…',
          kana: 'すみません、どようびは ちょっと ようじが あって…',
          romaji: 'Sumimasen, doyoubi wa chotto youji ga atte...',
          tts: 'すみません、どようびはちょっとようじがあって',
        },
        npcTranslation: {
          en: 'Sorry, I actually have some errands on Saturday, so it’s a little...',
          es: 'Perdón, el sábado tengo unas cosas que hacer y está un poco complicado…',
        },
        prompt: {
          en: 'Saturday is clearly off the table. How do you pivot without making it awkward?',
          es: 'El sábado claramente queda descartado. ¿Cómo cambias de plan sin incomodar?',
        },
        choices: [
          {
            id: 'is_n3_chotto_sunday',
            intent: {
              en: 'Acknowledge warmly and pivot smoothly to Sunday afternoon',
              es: 'Entender con calidez y proponer el domingo por la tarde',
            },
            tone: 'warm',
            jp: {
              ruby: 'そうなんですね！じゃあ、日曜日[にちようび]の 午後[ごご]は どうですか。',
              kana: 'そうなんですね！じゃあ、にちようびの ごごは どうですか。',
              romaji: 'Sou nan desu ne! Jaa, nichiyoubi no gogo wa dou desu ka.',
              tts: 'そうなんですね！じゃあ、にちようびのごごはどうですか。',
            },
            translation: {
              en: 'Oh, I see! Well then, how about Sunday afternoon?',
              es: '¡Ah, entiendo! Entonces, ¿qué tal el domingo por la tarde?',
            },
            tiles: [
              tile('is3a_1', 'そうなんですね！', 'そうなんですね！', 'sou nan desu ne!', 'expr', 'oh, I see!', '¡ah, ya veo!'),
              tile('is3a_2', 'じゃあ、', 'じゃあ、', 'jaa,', 'expr', 'well then', 'entonces'),
              tile('is3a_3', '日曜日[にちようび]の 午後[ごご]は', 'にちようびの ごごは', 'nichiyoubi no gogo wa', 'time', 'Sunday afternoon', 'el domingo por la tarde', 'にちようびのごごは'),
              tile('is3a_4', 'どうですか。', 'どうですか。', 'dou desu ka.', 'expr', 'how about?', '¿qué tal?'),
              tile('is3a_d1', 'どうしてですか。', 'どうしてですか。', 'doushite desu ka.', 'expr', 'why?', '¿por qué?'),
            ],
            acceptedTileSequences: [['is3a_1', 'is3a_2', 'is3a_3', 'is3a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Responding with a breezy そうなんですね！ shows zero disappointment or pressure—making it easy for her to say yes to Sunday.',
              es: 'Responder con un relajado そうなんですね！ muestra que no hay presión ni fastidio, y hace muy fácil que acepte el domingo.',
            },
            nextNodeId: 'is_n4_sunday_lock',
          },
          {
            id: 'is_n3_chotto_now',
            intent: {
              en: 'Suggest a low-pressure quick coffee right now before sunset',
              es: 'Proponer un cafecito rápido y sin presión ahora antes del atardecer',
            },
            tone: 'polite',
            jp: {
              ruby: '無理[むり]しないで ください！今[いま]、少[すこ]しだけ お茶[ちゃ]でも どうですか。',
              kana: 'むりしないで ください！いま、すこしだけ おちゃでも どうですか。',
              romaji: 'Muri shinaide kudasai! Ima, sukoshi dake ocha demo dou desu ka.',
              tts: 'むりしないでください！いま、すこしだけおちゃでもどうですか。',
            },
            translation: {
              en: 'Please don’t overdo it! How about just a quick tea or coffee right now?',
              es: '¡No te preocupes! ¿Qué tal si tomamos un té o un café un ratito ahora?',
            },
            tiles: [
              tile('is3b_1', '無理[むり]しないで ください！', 'むりしないで ください！', 'muri shinaide kudasai!', 'verb', 'please don’t push yourself', 'no te compliques', 'むりしないでください！'),
              tile('is3b_2', '今[いま]、', 'いま、', 'ima,', 'time', 'right now', 'ahora', 'いま、'),
              tile('is3b_3', '少[すこ]しだけ', 'すこしだけ', 'sukoshi dake', 'expr', 'just a little bit', 'solo un ratito', 'すこしだけ'),
              tile('is3b_4', 'お茶[ちゃ]でも どうですか。', 'おちゃでも どうですか。', 'ocha demo dou desu ka.', 'expr', 'how about tea or something?', '¿qué tal un té o algo?', 'おちゃでもどうですか。'),
              tile('is3b_d1', 'お茶[ちゃ]を 飲[の]んで。', 'おちゃを のんで。', 'ocha o nonde.', 'verb', 'drink tea (command)', 'toma té (orden)', 'おちゃをのんで。'),
            ],
            acceptedTileSequences: [['is3b_1', 'is3b_2', 'is3b_3', 'is3b_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Using でも (“tea or something”) softens an invitation beautifully—it sounds spontaneous and zero-pressure.',
              es: 'Usar でも (“un té o algo”) suaviza muchísimo una invitación: suena espontáneo y sin compromiso.',
            },
            nextNodeId: 'is_n4_sunset_coffee',
          },
        ],
      },

      is_n3_sunday_open: {
        id: 'is_n3_sunday_open',
        stepNumber: 3,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Sora’s face brightens immediately as she checks her phone calendar.',
          es: 'El rostro de Sora se ilumina de inmediato mientras revisa el calendario de su celular.',
        },
        npcLine: {
          ruby: '土曜日[どようび]は ちょっと 予定[よてい]が あるんですが、日曜日[にちようび]なら 空[あ]いていますよ！午後[ごご]の ほうが いいですか。',
          kana: 'どようびは ちょっと よていが あるんですが、にちようびなら あいていますよ！ごごの ほうが いいですか。',
          romaji: 'Doyoubi wa chotto yotei ga arun desu ga, nichiyoubi nara aite imasu yo! Gogo no hou ga ii desu ka.',
          tts: 'どようびはちょっとよていがあるんですが、にちようびならあいていますよ！ごごのほうがいいですか。',
        },
        npcTranslation: {
          en: 'Saturday I have a quick plan, but I’m totally free Sunday! Would afternoon work better?',
          es: 'El sábado tengo un compromiso, ¡pero el domingo estoy libre! ¿Te queda mejor por la tarde?',
        },
        prompt: {
          en: 'Sunday is wide open! How do you lock it in?',
          es: '¡El domingo está libre! ¿Cómo lo coordinas?',
        },
        choices: [
          {
            id: 'is_n3_sun_afternoon',
            intent: {
              en: 'Agree warmly on Sunday afternoon',
              es: 'Confirmar con entusiasmo el domingo por la tarde',
            },
            tone: 'warm',
            jp: {
              ruby: 'はい、日曜日[にちようび]の 午後[ごご]が いいです！',
              kana: 'はい、にちようびの ごごが いいです！',
              romaji: 'Hai, nichiyoubi no gogo ga ii desu!',
              tts: 'はい、にちようびのごごがいいです！',
            },
            translation: {
              en: 'Yes, Sunday afternoon sounds great!',
              es: '¡Sí, el domingo por la tarde me parece genial!',
            },
            tiles: [
              tile('is3c_1', 'はい、', 'はい、', 'hai,', 'expr', 'yes', 'sí'),
              tile('is3c_2', '日曜日[にちようび]の', 'にちようびの', 'nichiyoubi no', 'time', 'Sunday’s', 'del domingo', 'にちようびの'),
              tile('is3c_3', '午後[ごご]が', 'ごごが', 'gogo ga', 'time', 'afternoon', 'la tarde', 'ごごが'),
              tile('is3c_4', 'いいです！', 'いいです！', 'ii desu!', 'adj', 'is good!', '¡me parece bien!'),
              tile('is3c_d1', 'ダメです！', 'ダメです！', 'dame desu!', 'adj', 'is no good', 'no sirve'),
            ],
            acceptedTileSequences: [['is3c_1', 'is3c_2', 'is3c_3', 'is3c_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Matching her suggested time clearly with 〜がいいです makes planning effortless and decisive.',
              es: 'Confirmar con claridad el horario que propuso usando 〜がいいです hace que coordinar sea ágil y sin vueltas.',
            },
            nextNodeId: 'is_n4_sunday_lock',
          },
          {
            id: 'is_n3_sun_now',
            intent: {
              en: 'Say Sunday is great—and ask if she has time for a quick sunset coffee now',
              es: 'Decir que el domingo está genial y preguntar si tiene unos minutos para un café ahora',
            },
            tone: 'polite',
            jp: {
              ruby: '日曜日[にちようび]、いいですね！あ、今[いま]も 少[すこ]し お茶[ちゃ]しませんか。',
              kana: 'にちようび、いいですね！あ、いまも すこし おちゃしませんか。',
              romaji: 'Nichiyoubi, ii desu ne! A, ima mo sukoshi ocha shimasen ka.',
              tts: 'にちようび、いいですね！あ、いまもすこしおちゃしませんか。',
            },
            translation: {
              en: 'Sunday sounds great! Oh, would you like a quick coffee right now too?',
              es: '¡El domingo está genial! Ah, ¿no quieres tomar un cafecito rápido ahora también?',
            },
            tiles: [
              tile('is3d_1', '日曜日[にちようび]、いいですね！', 'にちようび、いいですね！', 'nichiyoubi, ii desu ne!', 'time', 'Sunday sounds nice!', '¡el domingo está genial!', 'にちようび、いいですね！'),
              tile('is3d_2', 'あ、今[いま]も', 'あ、いまも', 'a, ima mo', 'time', 'oh, right now too', 'ah, ahora también', 'あ、いまも'),
              tile('is3d_3', '少[すこ]し', 'すこし', 'sukoshi', 'expr', 'a little', 'un ratito', 'すこし'),
              tile('is3d_4', 'お茶[ちゃ]しませんか。', 'おちゃしませんか。', 'ocha shimasen ka.', 'verb', 'shall we get tea/coffee?', '¿tomamos algo?', 'おちゃしませんか。'),
              tile('is3d_d1', 'お茶[ちゃ]します。', 'おちゃします。', 'ocha shimasu.', 'verb', 'statement (not invite)', 'afirmación (no invitación)', 'おちゃします。'),
            ],
            acceptedTileSequences: [['is3d_1', 'is3d_2', 'is3d_3', 'is3d_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Adding 少[すこ]し (“just briefly”) makes a spontaneous invite right after class feel light and easy to accept.',
              es: 'Agregar 少[すこ]し (“un ratito”) hace que una invitación espontánea al salir de clase suene liviana y fácil de aceptar.',
            },
            nextNodeId: 'is_n4_sunset_coffee',
          },
        ],
      },

      is_n4_sunday_lock: {
        id: 'is_n4_sunday_lock',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Sora types the plan into her phone with a happy grin as the park sky turns amber.',
          es: 'Sora anota el plan en su celular con una gran sonrisa mientras el cielo del parque se tiñe de ámbar.',
        },
        npcLine: {
          ruby: '日曜日[にちようび]なら 大丈夫[だいじょうぶ]です！2時[にじ]に 駅[えき]の 前[まえ]で 待[ま]ち合[あ]わせ、どうですか。',
          kana: 'にちようびなら だいじょうぶです！にじに えきの まえで まちあわせ、どうですか。',
          romaji: 'Nichiyoubi nara daijoubu desu! Niji ni eki no mae de machiawase, dou desu ka.',
          tts: 'にちようびならだいじょうぶです！にじにえきのまえでまちあわせ、どうですか。',
        },
        npcTranslation: {
          en: 'Sunday works great! How about meeting in front of the station at 2:00?',
          es: '¡El domingo me viene genial! ¿Qué tal si nos encontramos frente a la estación a las 14:00?',
        },
        prompt: {
          en: 'She proposed a concrete time and meeting spot! How do you reply?',
          es: '¡Propuso hora y lugar concretos! ¿Cómo le respondes?',
        },
        choices: [
          {
            id: 'is_n4_sun_confirm',
            intent: {
              en: 'Confirm happily and tell her you’re looking forward to it',
              es: 'Confirmar con alegría y decirle que tienes muchas ganas',
            },
            tone: 'warm',
            jp: {
              ruby: 'はい、ぜひ！すごく 楽[たの]しみに しています。',
              kana: 'はい、ぜひ！すごく たのしみに しています。',
              romaji: 'Hai, zehi! Sugoku tanoshimi ni shite imasu.',
              tts: 'はい、ぜひ！すごくたのしみにしています。',
            },
            translation: {
              en: 'Yes, definitely! I’m really looking forward to it.',
              es: '¡Sí, por supuesto! Tengo muchísimas ganas.',
            },
            tiles: [
              tile('is4a_1', 'はい、ぜひ！', 'はい、ぜひ！', 'hai, zehi!', 'expr', 'yes, definitely!', '¡sí, por supuesto!'),
              tile('is4a_2', 'すごく', 'すごく', 'sugoku', 'adj', 'really / very', 'muchísimo'),
              tile('is4a_3', '楽[たの]しみに', 'たのしみに', 'tanoshimi ni', 'noun', 'looking forward to', 'con muchas ganas', 'たのしみに'),
              tile('is4a_4', 'しています。', 'しています。', 'shite imasu.', 'verb', 'I am doing', 'estoy esperando'),
              tile('is4a_d1', '楽[たの]しかったです。', 'たのしかったです。', 'tanoshikatta desu.', 'adj', 'it was fun (past)', 'fue divertido (pasado)', 'たのしかったです。'),
            ],
            acceptedTileSequences: [['is4a_1', 'is4a_2', 'is4a_3', 'is4a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: '楽[たの]しみにしています (“I’m looking forward to it”) is the quintessential Japanese phrase to seal plans with genuine warmth.',
              es: '楽[たの]しみにしています (“tengo muchas ganas de que llegue”) es la frase japonesa por excelencia para sellar un plan con calidez.',
            },
            nextNodeId: 'is_end_gold',
          },
          {
            id: 'is_n4_sun_awkward',
            intent: {
              en: 'Bring Saturday back up awkwardly: “Wait, what are you doing Saturday?”',
              es: 'Volver a sacar el tema del sábado de forma incómoda: “¿Y qué haces el sábado?”',
            },
            tone: 'direct',
            jp: {
              ruby: 'ちなみに、土曜日[どようび]は 何[なに]を するんですか。',
              kana: 'ちなみに、どようびは なにを するんですか。',
              romaji: 'Chinami ni, doyoubi wa nani o surun desu ka.',
              tts: 'ちなみに、どようびはなにをするんですか。',
            },
            translation: {
              en: 'By the way, what are you actually doing on Saturday?',
              es: 'A todo esto, ¿qué vas a hacer exactamente el sábado?',
            },
            tiles: [
              tile('is4b_1', 'ちなみに、', 'ちなみに、', 'chinami ni,', 'expr', 'by the way', 'a todo esto'),
              tile('is4b_2', '土曜日[どようび]は', 'どようびは', 'doyoubi wa', 'time', 'on Saturday', 'el sábado', 'どようびは'),
              tile('is4b_3', '何[なに]を', 'なにを', 'nani o', 'noun', 'what', 'qué', 'なにを'),
              tile('is4b_4', 'するんですか。', 'するんですか。', 'surun desu ka.', 'verb', 'are you doing?', '¿vas a hacer?'),
              tile('is4b_d1', 'いつ', 'いつ', 'itsu', 'time', 'when', 'cuándo'),
            ],
            acceptedTileSequences: [['is4b_1', 'is4b_2', 'is4b_3', 'is4b_4']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Prying into why someone couldn’t make Saturday feels unexpectedly intrusive right after she already offered Sunday.',
              es: 'Indagar por qué no podía el sábado se siente invasivo justo cuando ella ya te había ofrecido el domingo.',
            },
            nextNodeId: 'is_end_detour',
          },
        ],
      },

      is_n4_sunset_coffee: {
        id: 'is_n4_sunset_coffee',
        stepNumber: 4,
        npcMood: 'warm',
        stageDirection: {
          en: 'Sora glances toward the cozy park-side coffee stand bathed in sunset orange.',
          es: 'Sora mira hacia el cafecito acogedor junto al parque, bañado en el naranja del atardecer.',
        },
        npcLine: {
          ruby: 'あっ、20分[にじゅっぷん]くらいなら 大丈夫[だいじょうぶ]ですよ！あの カフェ、ちょっと 寄[よ]ってみますか。',
          kana: 'あっ、にじゅっぷんくらいなら だいじょうぶですよ！あの カフェ、ちょっと よってみますか。',
          romaji: 'A, nijuppun kurai nara daijoubu desu yo! Ano kafe, chotto yotte mimasu ka.',
          tts: 'あっ、にじゅっぷんくらいならだいじょうぶですよ！あのカフェ、ちょっとよってみますか。',
        },
        npcTranslation: {
          en: 'Oh, about twenty minutes is totally fine! Want to stop by that café for a bit?',
          es: '¡Ah, unos veinte minutos sí puedo! ¿Pasamos un ratito por ese café?',
        },
        prompt: {
          en: 'She’s up for a quick sunset coffee right now! How do you answer?',
          es: '¡Acepta tomar un café al atardecer ahora mismo! ¿Cómo respondes?',
        },
        choices: [
          {
            id: 'is_n4_now_yes',
            intent: {
              en: 'Accept warmly and enjoy the quick coffee before sunset',
              es: 'Aceptar con alegría y disfrutar un cafecito rápido antes de que anochezca',
            },
            tone: 'warm',
            jp: {
              ruby: 'わあ、うれしいです！行[い]きましょう。',
              kana: 'わあ、うれしいです！いきましょう。',
              romaji: 'Waa, ureshii desu! Ikimashou.',
              tts: 'わあ、うれしいです！いきましょう。',
            },
            translation: {
              en: 'Oh, that makes me happy! Let’s go.',
              es: '¡Qué alegría! Vamos.',
            },
            tiles: [
              tile('is4c_1', 'わあ、', 'わあ、', 'waa,', 'expr', 'oh! / yay!', '¡qué bien! / ¡genial!'),
              tile('is4c_2', 'うれしいです！', 'うれしいです！', 'ureshii desu!', 'adj', 'I’m glad!', '¡qué alegría!'),
              tile('is4c_3', '行[い]きましょう。', 'いきましょう。', 'ikimashou.', 'verb', 'let’s go!', '¡vamos!', 'いきましょう。'),
              tile('is4c_d1', '行[い]きません。', 'いきません。', 'ikimasen.', 'verb', 'I won’t go', 'no voy', 'いきません。'),
              tile('is4c_d2', 'ざんねんです。', 'ざんねんです。', 'zannen desu.', 'adj', 'that’s a shame', 'qué lástima'),
            ],
            acceptedTileSequences: [['is4c_1', 'is4c_2', 'is4c_3']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Matching her lighthearted energy keeps things warm and natural—sometimes a spontaneous 20-minute coffee builds the best friendship.',
              es: 'Seguir su ritmo relajado mantiene la charla cálida y natural: a veces un café espontáneo de 20 minutos es el mejor comienzo para una amistad.',
            },
            nextNodeId: 'is_end_silver',
          },
          {
            id: 'is_n4_now_plus_sun',
            intent: {
              en: 'Say yes now—and confirm Sunday afternoon together too!',
              es: 'Decir que sí ahora y confirmar también el plan del domingo',
            },
            tone: 'polite',
            jp: {
              ruby: 'ぜひ！日曜日[にちようび]の 予定[よてい]も 一緒[いっしょ]に 決[き]めましょう。',
              kana: 'ぜひ！にちようびの よていも いっしょに きめましょう。',
              romaji: 'Zehi! Nichiyoubi no yotei mo issho ni kimemashou.',
              tts: 'ぜひ！にちようびのよていもいっしょにきめましょう。',
            },
            translation: {
              en: 'Definitely! Let’s plan Sunday together over coffee too.',
              es: '¡Por supuesto! Y de paso definimos juntos el plan del domingo.',
            },
            tiles: [
              tile('is4d_1', 'ぜひ！', 'ぜひ！', 'zehi!', 'expr', 'definitely!', '¡por supuesto!'),
              tile('is4d_2', '日曜日[にちようび]の 予定[よてい]も', 'にちようびの よていも', 'nichiyoubi no yotei mo', 'noun', 'Sunday’s plan too', 'el plan del domingo también', 'にちようびのよていも'),
              tile('is4d_3', '一緒[いっしょ]に', 'いっしょに', 'issho ni', 'expr', 'together', 'juntos', 'いっしょに'),
              tile('is4d_4', '決[き]めましょう。', 'きめましょう。', 'kimemashou.', 'verb', 'let’s decide', 'decidamos', 'きめましょう。'),
              tile('is4d_d1', '土曜日[どようび]の', 'どようびの', 'doyoubi no', 'time', 'Saturday’s', 'del sábado', 'どようびの'),
            ],
            acceptedTileSequences: [['is4d_1', 'is4d_2', 'is4d_3', 'is4d_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Pairing a relaxed right-now coffee with planning Sunday turns one smooth pivot into a double win.',
              es: 'Combinar un café tranquilo ahora con organizar el domingo te deja lo mejor de los dos planes.',
            },
            nextNodeId: 'is_end_gold',
          },
          {
            id: 'is_n4_now_repress',
            intent: {
              en: 'Press Saturday again: “Are you sure you can’t meet Saturday too?”',
              es: 'Volver a insistir con el sábado: “¿Segura que el sábado tampoco puedes?”',
            },
            tone: 'direct',
            jp: {
              ruby: 'やっぱり 土曜日[どようび]も 少[すこ]し 会[あ]えませんか。',
              kana: 'やっぱり どようびも すこし あえませんか。',
              romaji: 'Yappari doyoubi mo sukoshi aemasen ka.',
              tts: 'やっぱりどようびもすこしあえませんか。',
            },
            translation: {
              en: 'Still, couldn’t we meet for a bit on Saturday too?',
              es: '¿Igual no podemos vernos aunque sea un rato el sábado?',
            },
            tiles: [
              tile('is4e_1', 'やっぱり', 'やっぱり', 'yappari', 'expr', 'still / after all', 'igual / después de todo'),
              tile('is4e_2', '土曜日[どようび]も', 'どようびも', 'doyoubi mo', 'time', 'Saturday too', 'el sábado también', 'どようびも'),
              tile('is4e_3', '少[すこ]し', 'すこし', 'sukoshi', 'expr', 'a little', 'un poco', 'すこし'),
              tile('is4e_4', '会[あ]えませんか。', 'あえませんか。', 'aemasen ka.', 'verb', 'can’t we meet?', '¿no nos podemos ver?', 'あえませんか。'),
              tile('is4e_d1', '会[あ]いましょう。', 'あいましょう。', 'aimashou.', 'verb', 'let’s meet', 'veámonos', 'あいましょう。'),
            ],
            acceptedTileSequences: [['is4e_1', 'is4e_2', 'is4e_3', 'is4e_4']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Re-opening a day she already softened away with ちょっと… signals that you missed the indirect cue.',
              es: 'Volver a insistir en un día que ya había descartado con un suave ちょっと… da la impresión de que no captaste la indirecta.',
            },
            nextNodeId: 'is_end_detour',
          },
        ],
      },
    },
    endings: {
      is_end_gold: {
        id: 'is_end_gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Sunday Afternoon Locked In!',
          es: '¡Domingo por la tarde confirmado!',
        },
        stampLabel: {
          en: 'Smooth Planner',
          es: 'Plan perfecto',
        },
        closingLine: {
          ruby: 'わあ、わたしも すごく 楽[たの]しみです！おいしい お店[みせ]、探[さが]しておきますね！',
          kana: 'わあ、わたしも すごく たのしみです！おいしい おみせ、さがしておきますね！',
          romaji: 'Waa, watashi mo sugoku tanoshimi desu! Oishii omise, sagashite okimasu ne!',
          tts: 'わあ、わたしもすごくたのしみです！おいしいおみせ、さがしておきますね！',
        },
        closingTranslation: {
          en: 'Yay, I’m super excited too! I’ll look up a delicious spot beforehand!',
          es: '¡Ay, yo también estoy súper entusiasmada! ¡Voy a buscar un lugar riquísimo antes!',
        },
        summary: {
          en: 'You invited Sora with natural Japanese grace, navigated her schedule effortlessly, and locked in Sunday afternoon plans with genuine excitement on both sides.',
          es: 'Invitaste a Sora con total naturalidad en japonés, te adaptaste a sus horarios sin presión y cerraron un plan para el domingo por la tarde con verdadero entusiasmo.',
        },
        culturalTakeaway: {
          en: 'Combining よかったら〜ませんか with flexible day options turns Japanese scheduling into an effortless, warm exchange.',
          es: 'Combinar よかったら〜ませんか con más de una opción de día hace que coordinar planes en Japón sea cálido y natural.',
        },
        xpReward: 120,
      },
      is_end_silver: {
        id: 'is_end_silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Golden-Hour Coffee Chat',
          es: 'Cafecito al atardecer',
        },
        stampLabel: {
          en: 'Easygoing Vibe',
          es: 'Buena onda',
        },
        closingLine: {
          ruby: 'ここの ラテ、おいしいんですよ！夕焼[ゆうや]けが きれいな うちに 飲[の]みましょう。',
          kana: 'ここの ラテ、おいしいんですよ！ゆうやけが きれいな うちに のみましょう。',
          romaji: 'Koko no rate, oishii n desu yo! Yuuyake ga kirei na uchi ni nomimashou.',
          tts: 'ここのラテ、おいしいんですよ！ゆうやけがきれいなうちにのみましょう。',
        },
        closingTranslation: {
          en: 'The lattes here are so good! Let’s enjoy them while the sunset is still pretty.',
          es: '¡Los lattes de aquí son riquísimos! Aprovechemos mientras el atardecer sigue así de lindo.',
        },
        summary: {
          en: 'You kept the invitation zero-pressure and scored a cozy twenty-minute coffee together under Yoyogi’s amber sunset sky.',
          es: 'Mantuviste la invitación sin presión y terminaron compartiendo un cafecito acogedor de veinte minutos bajo el cielo naranja de Yoyogi.',
        },
        culturalTakeaway: {
          en: 'Offering a short, low-pressure alternative (少[すこ]しだけ お茶[ちゃ]でも) lets people say yes right away when weekends are packed.',
          es: 'Ofrecer una alternativa breve y sin compromiso (少[すこ]しだけ お茶[ちゃ]でも) hace muy fácil decir que sí cuando los fines de semana están llenos.',
        },
        xpReward: 85,
      },
      is_end_detour: {
        id: 'is_end_detour',
        tier: 'detour',
        npcMood: 'hesitant',
        title: {
          en: 'The Polite “Mata Kondo” Raincheck',
          es: 'El cortés “mata kondo” (otra vez será)',
        },
        stampLabel: {
          en: 'Soft-Decline Lesson',
          es: 'Lección de sutileza',
        },
        closingLine: {
          ruby: 'うーん、今週[こんしゅう]は ちょっと バタバタしていて… また 今度[こんど]ね！',
          kana: 'うーん、こんしゅうは ちょっと バタバタしていて… また こんどね！',
          romaji: 'Uun, konshuu wa chotto batabata shite ite... Mata kondo ne!',
          tts: 'うーん、こんしゅうはちょっとバタバタしていて。またこんどね！',
        },
        closingTranslation: {
          en: 'Hmm, this week is actually a bit hectic for me... Maybe another time!',
          es: 'Mmm, esta semana ando muy ocupada… ¡Será en otra ocasión!',
        },
        summary: {
          en: 'Sora smiles politely and waves as she heads toward the station gates. Pressing past her gentle ちょっと… turned an open door into a polite raincheck.',
          es: 'Sora sonríe con amabilidad y se despide rumbo a la entrada de la estación. Insistir tras su suave ちょっと… convirtió una buena oportunidad en un cortés “en otra ocasión”.',
        },
        culturalTakeaway: {
          en: 'In Japanese, ちょっと… trailing off is a polite, indirect “no” for that option—accepting it lightly and pivoting shows great cultural fluency.',
          es: 'En japonés, un ちょっと… en suspenso es un “no” indirecto y educado para esa opción; aceptarlo con ligereza y cambiar de alternativa demuestra gran soltura cultural.',
        },
        xpReward: 50,
      },
    },
    keyPhrases: [
      {
        id: 'is_kp_1',
        jp: {
          ruby: 'よかったら、一緒[いっしょ]に ラーメンを 食[た]べませんか。',
          kana: 'よかったら、いっしょに ラーメンを たべませんか。',
          romaji: 'Yokattara, issho ni raamen o tabemasen ka.',
          tts: 'よかったら、いっしょにラーメンをたべませんか。',
        },
        meaning: {
          en: 'If you’d like, would you want to eat ramen together?',
          es: 'Si quieres, ¿vamos a comer ramen juntos?',
        },
        note: {
          en: 'Swap ラーメンを食[た]べませんか for any activity (コーヒーを飲[の]みませんか, 映画[えいが]を見[み]ませんか).',
          es: 'Puedes cambiar ラーメンを食[た]べませんか por cualquier plan (コーヒーを飲[の]みませんか, 映画[えいが]を見[み]ませんか).',
        },
      },
      {
        id: 'is_kp_2',
        jp: {
          ruby: '土曜日[どようび]は ちょっと…',
          kana: 'どようびは ちょっと…',
          romaji: 'Doyoubi wa chotto...',
          tts: 'どようびはちょっと',
        },
        meaning: {
          en: 'Saturday is a little tough (polite indirect decline).',
          es: 'El sábado está un poco difícil (negativa indirecta cortés).',
        },
        note: {
          en: 'Hear this as a gentle cue to pivot to another day without asking why.',
          es: 'Tómalo como una señal suave para proponer otro día sin preguntar por qué.',
        },
      },
      {
        id: 'is_kp_3',
        jp: {
          ruby: '日曜日[にちようび]なら どうですか。',
          kana: 'にちようびなら どうですか。',
          romaji: 'Nichiyoubi nara dou desu ka.',
          tts: 'にちようびならどうですか。',
        },
        meaning: {
          en: 'How about Sunday instead?',
          es: '¿Y si fuera el domingo?',
        },
        note: {
          en: 'なら cleanly pivots to an alternative option.',
          es: 'なら sirve para proponer otra alternativa con naturalidad.',
        },
      },
      {
        id: 'is_kp_4',
        jp: {
          ruby: 'すごく 楽[たの]しみに しています。',
          kana: 'すごく たのしみに しています。',
          romaji: 'Sugoku tanoshimi ni shite imasu.',
          tts: 'すごくたのしみにしています。',
        },
        meaning: {
          en: 'I’m really looking forward to it.',
          es: 'Tengo muchísimas ganas.',
        },
        note: {
          en: 'Warm, natural expression once plans are set.',
          es: 'Expresión cálida y natural una vez que el plan queda confirmado.',
        },
      },
    ],
  },

  // =========================================================================
  // SCENARIO 11 · Rainy Evening Goodbye (Exchanging Contacts)
  // =========================================================================
  {
    id: 'exchanging-contacts',
    order: 11,
    category: 'social',
    difficulty: 'nuanced',
    title: {
      en: 'Rainy Evening Goodbye',
      es: 'Despedida bajo la lluvia',
    },
    titleJp: {
      ruby: '連絡先[れんらくさき]の 交換[こうかん]',
      kana: 'れんらくさきの こうかん',
      romaji: 'Renrakusaki no koukan',
      tts: 'れんらくさきのこうかん',
    },
    tagline: {
      en: 'Wrap up a great café chat as evening rain starts—ask to swap LINE or Instagram and part with warm Japanese goodbyes.',
      es: 'Despídete tras una gran charla de café cuando empieza a llover: propón intercambiar LINE o Instagram y cierra la noche con calidez.',
    },
    location: {
      en: 'Shimokitazawa Rainy Alley, Tokyo',
      es: 'Callejón lluvioso en Shimokitazawa, Tokio',
    },
    timeOfDay: {
      en: 'Friday · 8:40 PM',
      es: 'Viernes · 20:40',
    },
    backgroundUrl: 'art/scene-rainy-alley.jpg',
    npc: {
      name: 'Mei',
      nameJp: {
        ruby: 'めい',
        kana: 'めい',
        romaji: 'Mei',
      },
      role: {
        en: 'Graphic Designer & New Friend',
        es: 'Diseñadora gráfica y nueva amiga',
      },
      voice: 'female',
      avatarEmoji: '☔',
      accentColor: '#5c7fa3',
    },
    startNodeId: 'ec_n1',
    nodes: {
      ec_n1: {
        id: 'ec_n1',
        stepNumber: 1,
        npcMood: 'warm',
        stageDirection: {
          en: 'You and Mei step out under the café awning as a light evening drizzle reflects warm lantern light along the alley.',
          es: 'Mei y tú salen bajo el toldo del café mientras una llovizna nocturna refleja la luz cálida de los faroles en el callejón.',
        },
        npcLine: {
          ruby: 'あっ、雨[あめ]が 降[ふ]ってきましたね！きょうは たくさん 話[はな]せて 本当[ほんとう]に 楽[たの]しかったです。',
          kana: 'あっ、あめが ふってきましたね！きょうは たくさん はなせて ほんとうに たのしかったです。',
          romaji: 'A, ame ga futte kimashita ne! Kyou wa takusan hanasete hontou ni tanoshikatta desu.',
          tts: 'あっ、あめがふってきましたね！きょうはたくさんはなせてほんとうにたのしかったです。',
        },
        npcTranslation: {
          en: 'Oh, it started raining! I had so much fun chatting with you today.',
          es: '¡Ay, empezó a llover! La pasé súper bien charlando tanto contigo hoy.',
        },
        prompt: {
          en: 'You want to stay in touch before parting ways. How do you respond first?',
          es: 'Quieres seguir en contacto antes de despedirse. ¿Cómo respondes primero?',
        },
        choices: [
          {
            id: 'ec_n1_warm',
            intent: {
              en: 'Echo her warmth and say time flew by',
              es: 'Corresponder su calidez y decir que el tiempo voló',
            },
            tone: 'warm',
            jp: {
              ruby: 'わたしも 本当[ほんとう]に 楽[たの]しかったです！時間[じかん]が 早[はや]かったですね。',
              kana: 'わたしも ほんとうに たのしかったです！じかんが はやかったですね。',
              romaji: 'Watashi mo hontou ni tanoshikatta desu! Jikan ga hayakatta desu ne.',
              tts: 'わたしもほんとうにたのしかったです！じかんがはやかったですね。',
            },
            translation: {
              en: 'I really had a great time too! Time went by so fast.',
              es: '¡Yo también la pasé genial! Qué rápido se pasó el tiempo.',
            },
            tiles: [
              tile('ec1a_1', 'わたしも', 'わたしも', 'watashi mo', 'noun', 'me too', 'yo también'),
              tile('ec1a_2', '本当[ほんとう]に', 'ほんとうに', 'hontou ni', 'expr', 'truly / really', 'de verdad', 'ほんとうに'),
              tile('ec1a_3', '楽[たの]しかったです！', 'たのしかったです！', 'tanoshikatta desu!', 'adj', 'it was fun!', '¡fue muy divertido!', 'たのしかったです！'),
              tile('ec1a_4', '時間[じかん]が 早[はや]かったですね。', 'じかんが はやかったですね。', 'jikan ga hayakatta desu ne.', 'adj', 'time went fast', 'el tiempo pasó rápido', 'じかんがはやかったですね。'),
              tile('ec1a_d1', '楽[たの]しいです！', 'たのしいです！', 'tanoshii desu!', 'adj', 'is fun (present)', 'es divertido (presente)', 'たのしいです！'),
            ],
            acceptedTileSequences: [['ec1a_1', 'ec1a_2', 'ec1a_3', 'ec1a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Matching her gratitude before asking for contacts keeps the moment heartfelt rather than transactional.',
              es: 'Corresponder su agradecimiento antes de pedirle el contacto mantiene el momento cálido y nada apresurado.',
            },
            nextNodeId: 'ec_n2_warm',
          },
          {
            id: 'ec_n1_umbrella',
            intent: {
              en: 'Thank her warmly and check if she has an umbrella',
              es: 'Agradecerle con cortesía y preguntar si tiene paraguas',
            },
            tone: 'polite',
            jp: {
              ruby: 'こちらこそ ありがとうございました！傘[かさ]、持[も]っていますか。',
              kana: 'こちらこそ ありがとうございました！かさ、もっていますか。',
              romaji: 'Kochira koso arigatou gozaimashita! Kasa, motte imasu ka.',
              tts: 'こちらこそありがとうございました！かさ、もっていますか。',
            },
            translation: {
              en: 'Thank you too, really! Do you have an umbrella with you?',
              es: '¡Al contrario, muchas gracias a ti! ¿Tienes paraguas?',
            },
            tiles: [
              tile('ec1b_1', 'こちらこそ', 'こちらこそ', 'kochira koso', 'expr', 'likewise / thank you too', 'igualmente / al contrario'),
              tile('ec1b_2', 'ありがとうございました！', 'ありがとうございました！', 'arigatou gozaimashita!', 'expr', 'thank you (past)', '¡muchas gracias!'),
              tile('ec1b_3', '傘[かさ]、', 'かさ、', 'kasa,', 'noun', 'umbrella', 'paraguas', 'かさ、'),
              tile('ec1b_4', '持[も]っていますか。', 'もっていますか。', 'motte imasu ka.', 'verb', 'do you have?', '¿tienes?', 'もっていますか。'),
              tile('ec1b_d1', '持[も]ちますか。', 'もちますか。', 'mochimasu ka.', 'verb', 'will you hold?', '¿sostendrás?', 'もちますか。'),
            ],
            acceptedTileSequences: [['ec1b_1', 'ec1b_2', 'ec1b_3', 'ec1b_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Small thoughtful touches—like checking if she has an umbrella—reflect Japanese 気配[きくば]り (caring attentiveness).',
              es: 'Pequeños gestos atentos, como preguntar si tiene paraguas, reflejan el 気配[きくば]り (esa atención al bienestar del otro) tan valorado en Japón.',
            },
            nextNodeId: 'ec_n2_warm',
          },
          {
            id: 'ec_n1_abrupt',
            intent: {
              en: 'Skip the pleasantries and ask abruptly: “Tell me your LINE now”',
              es: 'Saltarte la cortesía y pedir directo: “Pásame tu LINE ahora”',
            },
            tone: 'direct',
            jp: {
              ruby: 'じゃあ、今[いま] LINEを 教[おし]えて。',
              kana: 'じゃあ、いま ラインを おしえて。',
              romaji: 'Jaa, ima LINE o oshiete.',
              tts: 'じゃあ、いまラインをおしえて。',
            },
            translation: {
              en: 'Well then, give me your LINE now.',
              es: 'Bueno, pásame tu LINE ahora.',
            },
            tiles: [
              tile('ec1c_1', 'じゃあ、', 'じゃあ、', 'jaa,', 'expr', 'well then', 'bueno'),
              tile('ec1c_2', '今[いま]', 'いま', 'ima', 'time', 'now', 'ahora', 'いま'),
              tile('ec1c_3', 'LINEを', 'ラインを', 'LINE o', 'noun', 'LINE (app)', 'LINE (app)', 'ラインを'),
              tile('ec1c_4', '教[おし]えて。', 'おしえて。', 'oshiete.', 'verb', 'tell me (abrupt casual)', 'dime (brusco)', 'おしえて。'),
              tile('ec1c_d1', '交換[こうかん]しても いいですか。', 'こうかんしても いいですか。', 'koukan shitemo ii desu ka.', 'verb', 'may we exchange? (polite)', '¿podemos intercambiar?', 'こうかんしてもいいですか。'),
            ],
            acceptedTileSequences: [['ec1c_1', 'ec1c_2', 'ec1c_3', 'ec1c_4']],
            rapportDelta: -1,
            culturalNote: {
              en: 'LINE feels fairly personal in Japan—asking for it with bare casual 教[おし]えて and no softener feels rushed.',
              es: 'En Japón, LINE es bastante personal; pedirlo con un 教[おし]えて seco y sin ninguna fórmula de cortesía se siente apurado.',
            },
            nextNodeId: 'ec_n2_rushed',
          },
        ],
      },

      ec_n2_warm: {
        id: 'ec_n2_warm',
        stepNumber: 2,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Mei pops open her clear vinyl umbrella and smiles warmly under the glowing shop eaves.',
          es: 'Mei abre su paraguas transparente y sonríe con calidez bajo el alero iluminado.',
        },
        npcLine: {
          ruby: '折りたたみ傘[がさ]を 持[も]っていて よかったです！また ぜひ ゆっくり お話[はな]ししたいですね。',
          kana: 'おりたたみがさを もっていて よかったです！また ぜひ ゆっくり おはなししたいですね。',
          romaji: 'Oritatamigasa o motte ite yokatta desu! Mata zehi yukkuri ohanashi shitai desu ne.',
          tts: 'おりたたみがさをもっていてよかったです！またぜひゆっくりおはなししたいですね。',
        },
        npcTranslation: {
          en: 'Good thing I brought my folding umbrella! I’d definitely love to chat again unhurriedly sometime.',
          es: '¡Qué suerte que traje mi paraguas plegable! Me encantaría que volvamos a charlar tranquilos algún día.',
        },
        prompt: {
          en: 'Perfect moment to ask to stay in touch! How do you ask?',
          es: '¡Momento perfecto para pedirle seguir en contacto! ¿Cómo se lo preguntas?',
        },
        choices: [
          {
            id: 'ec_n2_line',
            intent: {
              en: 'Politely ask to exchange LINE using よかったら〜ても いいですか',
              es: 'Pedir con cortesía intercambiar LINE usando よかったら〜ても いいですか',
            },
            tone: 'polite',
            jp: {
              ruby: 'よかったら、LINEを 交換[こうかん]しても いいですか。',
              kana: 'よかったら、ラインを こうかんしても いいですか。',
              romaji: 'Yokattara, LINE o koukan shitemo ii desu ka.',
              tts: 'よかったら、ラインをこうかんしてもいいですか。',
            },
            translation: {
              en: 'If you’d like, would it be okay to exchange LINE?',
              es: 'Si quieres, ¿podemos intercambiar LINE?',
            },
            tiles: [
              tile('ec2a_1', 'よかったら、', 'よかったら、', 'yokattara,', 'expr', 'if you’d like', 'si te parece'),
              tile('ec2a_2', 'LINEを', 'ラインを', 'LINE o', 'noun', 'LINE', 'LINE', 'ラインを'),
              tile('ec2a_3', '交換[こうかん]しても', 'こうかんしても', 'koukan shitemo', 'verb', 'even if we exchange', 'si intercambiamos', 'こうかんしても'),
              tile('ec2a_4', 'いいですか。', 'いいですか。', 'ii desu ka.', 'expr', 'is it okay?', '¿está bien?'),
              tile('ec2a_d1', '交換[こうかん]します。', 'こうかんします。', 'koukan shimasu.', 'verb', 'will exchange (statement)', 'intercambiamos (afirmación)', 'こうかんします。'),
              tile('ec2a_d2', 'LINEに', 'ラインに', 'LINE ni', 'particle', 'wrong particle', 'partícula incorrecta', 'ラインに'),
            ],
            acceptedTileSequences: [['ec2a_1', 'ec2a_2', 'ec2a_3', 'ec2a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'よかったら + 〜ても いいですか (“If you don’t mind, may we...?”) is the gold-standard polite way to ask for LINE in Japan.',
              es: 'よかったら + 〜ても いいですか (“Si te parece, ¿podemos…?”) es la forma más cortés y natural de pedir LINE en Japón.',
            },
            nextNodeId: 'ec_n3_line_qr',
          },
          {
            id: 'ec_n2_insta',
            intent: {
              en: 'Offer a lighter, low-pressure Instagram swap',
              es: 'Proponer un intercambio más relajado por Instagram',
            },
            tone: 'warm',
            jp: {
              ruby: 'もし よければ、インスタで つながりませんか。',
              kana: 'もし よければ、インスタで つながりませんか。',
              romaji: 'Moshi yokereba, Insuta de tsunagarimasen ka.',
              tts: 'もしよければ、インスタでつながりませんか。',
            },
            translation: {
              en: 'If it’s okay with you, would you like to connect on Instagram?',
              es: 'Si te parece bien, ¿conectamos por Instagram?',
            },
            tiles: [
              tile('ec2b_1', 'もし よければ、', 'もし よければ、', 'moshi yokereba,', 'expr', 'if you don’t mind', 'si te parece bien'),
              tile('ec2b_2', 'インスタで', 'インスタで', 'insuta de', 'noun', 'on Instagram', 'por Instagram'),
              tile('ec2b_3', 'つながりませんか。', 'つながりませんか。', 'tsunagarimasen ka.', 'verb', 'shall we connect?', '¿conectamos?'),
              tile('ec2b_d1', 'インスタを', 'インスタを', 'insuta o', 'particle', 'object marker', 'marcador de objeto'),
              tile('ec2b_d2', 'つながります。', 'つながります。', 'tsunagarimasu.', 'verb', 'will connect (statement)', 'conectaremos (afirmación)'),
            ],
            acceptedTileSequences: [['ec2b_1', 'ec2b_2', 'ec2b_3']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Among young Japanese creatives and travelers, swapping インスタ (Instagram) first is super common and completely zero-pressure.',
              es: 'Entre jóvenes creativos y viajeros en Japón, intercambiar インスタ (Instagram) primero es súper común y cero invasivo.',
            },
            nextNodeId: 'ec_n3_insta',
          },
        ],
      },

      ec_n2_rushed: {
        id: 'ec_n2_rushed',
        stepNumber: 2,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Mei blinks at the sudden request, glancing down at her phone screen with a polite pause.',
          es: 'Mei parpadea ante el pedido repentino y mira su celular haciendo una pausa cortés.',
        },
        npcLine: {
          ruby: 'あっ… えっと、急[きゅう]ですね。普段[ふだん]は あまり LINEを 見[み]なくて…',
          kana: 'あっ… えっと、きゅうですね。ふだんは あまり ラインを みなくて…',
          romaji: 'A... etto, kyuu desu ne. Fudan wa amari LINE o minakute...',
          tts: 'あっ、えっと、きゅうですね。ふだんはあまりラインをみなくて',
        },
        npcTranslation: {
          en: 'Oh... um, that’s a bit sudden. I don’t really check LINE much usually...',
          es: 'Eh… qué repentino. En general casi no miro LINE…',
        },
        prompt: {
          en: 'You asked a little too abruptly. How do you soften things smoothly?',
          es: 'Lo pediste un poco de golpe. ¿Cómo suavizas la situación con tacto?',
        },
        choices: [
          {
            id: 'ec_n2_rush_insta',
            intent: {
              en: 'Apologize warmly and suggest a lighter Instagram follow instead',
              es: 'Disculparte con calidez y sugerir seguirse por Instagram',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、急[きゅう]でしたよね！もし よければ、インスタだけでも いいですか。',
              kana: 'すみません、きゅうでしたよね！もし よければ、インスタだけでも いいですか。',
              romaji: 'Sumimasen, kyuu deshita yo ne! Moshi yokereba, Insuta dake demo ii desu ka.',
              tts: 'すみません、きゅうでしたよね！もしよければ、インスタだけでもいいですか。',
            },
            translation: {
              en: 'Sorry, that was sudden! If you don’t mind, would just Instagram be okay?',
              es: '¡Perdón, fue muy de golpe! Si te parece bien, ¿nos seguimos solo en Instagram?',
            },
            tiles: [
              tile('ec2c_1', 'すみません、', 'すみません、', 'sumimasen,', 'expr', 'I’m sorry', 'perdón'),
              tile('ec2c_2', '急[きゅう]でしたよね！', 'きゅうでしたよね！', 'kyuu deshita yo ne!', 'adj', 'that was sudden, right!', 'fue muy de golpe, ¿no?', 'きゅうでしたよね！'),
              tile('ec2c_3', 'もし よければ、', 'もし よければ、', 'moshi yokereba,', 'expr', 'if you don’t mind', 'si te parece bien'),
              tile('ec2c_4', 'インスタだけでも', 'インスタだけでも', 'insuta dake demo', 'noun', 'even just Instagram', 'aunque sea Instagram'),
              tile('ec2c_5', 'いいですか。', 'いいですか。', 'ii desu ka.', 'expr', 'is it okay?', '¿está bien?'),
              tile('ec2c_d1', 'LINEも', 'ラインも', 'LINE mo', 'noun', 'LINE too', 'LINE también', 'ラインも'),
            ],
            acceptedTileSequences: [['ec2c_1', 'ec2c_2', 'ec2c_3', 'ec2c_4', 'ec2c_5']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Stepping down to Instagram after noticing hesitation shows real social grace—people appreciate feeling zero pressure.',
              es: 'Bajar a Instagram al notar cierta duda demuestra gran tacto social: la gente valora muchísimo no sentirse presionada.',
            },
            nextNodeId: 'ec_n3_insta',
          },
          {
            id: 'ec_n2_rush_reason',
            intent: {
              en: 'Apologize politely and explain you wanted to share the café photos',
              es: 'Disculparte con cortesía y explicar que querías pasarle las fotos del café',
            },
            tone: 'warm',
            jp: {
              ruby: 'ごめんなさい！カフェの 写真[しゃしん]を 送[おく]りたかったんです。よかったら、LINEでも いいですか。',
              kana: 'ごめんなさい！カフェの しゃしんを おくりたかったんです。よかったら、ラインでも いいですか。',
              romaji: 'Gomen nasai! Kafe no shashin o okuritakattan desu. Yokattara, LINE demo ii desu ka.',
              tts: 'ごめんなさい！カフェのしゃしんをおくりたかったんです。よかったら、ラインでもいいですか。',
            },
            translation: {
              en: 'I’m sorry! I just wanted to send you the café photos. If it’s okay, would LINE work?',
              es: '¡Perdón! Solo quería mandarte las fotos del café. Si te parece, ¿te sirve LINE?',
            },
            tiles: [
              tile('ec2d_1', 'ごめんなさい！', 'ごめんなさい！', 'gomen nasai!', 'expr', 'I’m sorry!', '¡perdón!'),
              tile('ec2d_2', 'カフェの 写真[しゃしん]を', 'カフェの しゃしんを', 'kafe no shashin o', 'noun', 'the café photos', 'las fotos del café', 'カフェのしゃしんを'),
              tile('ec2d_3', '送[おく]りたかったんです。', 'おくりたかったんです。', 'okuritakattan desu.', 'desire', 'I wanted to send', 'quería mandar', 'おくりたかったんです。'),
              tile('ec2d_4', 'よかったら、LINEでも いいですか。', 'よかったら、ラインでも いいですか。', 'yokattara, LINE demo ii desu ka.', 'expr', 'if okay, is LINE fine?', 'si quieres, ¿está bien LINE?', 'よかったら、ラインでもいいですか。'),
              tile('ec2d_d1', '送[おく]りません。', 'おくりません。', 'okurimasen.', 'verb', 'I won’t send', 'no mandaré', 'おくりません。'),
            ],
            acceptedTileSequences: [['ec2d_1', 'ec2d_2', 'ec2d_3', 'ec2d_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Giving a natural context like sharing photos (写真[しゃしん]を送[おく]りたかったんです) immediately makes exchanging LINE feel comfortable.',
              es: 'Dar un motivo natural como compartir fotos (写真[しゃしん]を送[おく]りたかったんです) hace que intercambiar LINE se sienta cómodo al instante.',
            },
            nextNodeId: 'ec_n3_line_qr',
          },
        ],
      },

      ec_n3_line_qr: {
        id: 'ec_n3_line_qr',
        stepNumber: 3,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Mei smiles, opens her LINE QR code, and both phones chime softly as she sends a cute cat sticker.',
          es: 'Mei sonríe, abre su código QR de LINE y ambos celulares suenan suavemente cuando te manda un sticker tierno de un gatito.',
        },
        npcLine: {
          ruby: 'はい、ぜひ！これで 追加[ついか] できましたね。今[いま]、スタンプを 送[おく]りましたよ！',
          kana: 'はい、ぜひ！これで ついか できましたね。いま、スタンプを おくりましたよ！',
          romaji: 'Hai, zehi! Kore de tsuika dekimashita ne. Ima, sutanpu o okurimashita yo!',
          tts: 'はい、ぜひ！これでついできましたね。いま、スタンプをおくりましたよ！',
        },
        npcTranslation: {
          en: 'Yes, gladly! Awesome, we’re added. I just sent you a sticker!',
          es: '¡Sí, por supuesto! Listo, ya nos agregamos. ¡Recién te mandé un sticker!',
        },
        prompt: {
          en: 'You’re connected on LINE! How do you reply before heading toward the station?',
          es: '¡Ya están conectados en LINE! ¿Cómo respondes antes de caminar hacia la estación?',
        },
        choices: [
          {
            id: 'ec_n3_line_plan',
            intent: {
              en: 'Confirm you got the sticker and invite her to the exhibition next week',
              es: 'Confirmar que llegó el sticker e invitarla a la muestra de la semana que viene',
            },
            tone: 'warm',
            jp: {
              ruby: '届[とど]きました！来週[らいしゅう]、話[はな]していた 展示[てんじ]に 一緒[いっしょ]に 行[い]きませんか。',
              kana: 'とどきました！らいしゅう、はなしていた てんじに いっしょに いきませんか。',
              romaji: 'Todokimashita! Raishuu, hanashite ita tenji ni issho ni ikimasen ka.',
              tts: 'とどきました！らいしゅう、はなしていたてんじにいっしょにいきませんか。',
            },
            translation: {
              en: 'Got it! Would you like to go together to that exhibition we talked about next week?',
              es: '¡Llegó! ¿Te gustaría ir juntos la semana que viene a la muestra de la que hablamos?',
            },
            tiles: [
              tile('ec3a_1', '届[とど]きました！', 'とどきました！', 'todokimashita!', 'verb', 'it arrived / got it!', '¡llegó!', 'とどきました！'),
              tile('ec3a_2', '来週[らいしゅう]、', 'らいしゅう、', 'raishuu,', 'time', 'next week', 'la semana que viene', 'らいしゅう、'),
              tile('ec3a_3', '話[はな]していた 展示[てんじ]に', 'はなしていた てんじに', 'hanashite ita tenji ni', 'noun', 'to the exhibition we discussed', 'a la muestra que comentamos', 'はなしていたてんじに'),
              tile('ec3a_4', '一緒[いっしょ]に 行[い]きませんか。', 'いっしょに いきませんか。', 'issho ni ikimasen ka.', 'verb', 'shall we go together?', '¿vamos juntos?', 'いっしょにいきませんか。'),
              tile('ec3a_d1', '先週[せんしゅう]、', 'せんしゅう、', 'senshuu,', 'time', 'last week', 'la semana pasada', 'せんしゅう、'),
            ],
            acceptedTileSequences: [['ec3a_1', 'ec3a_2', 'ec3a_3', 'ec3a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Referencing a topic from your actual chat (話[はな]していた展示[てんじ]) turns a vague “let’s hang out” into a real next-week plan.',
              es: 'Retomar un tema real de la charla (話[はな]していた展示[てんじ]) convierte un vago “nos vemos pronto” en un plan concreto para la semana siguiente.',
            },
            nextNodeId: 'ec_n4_farewell_warm',
          },
          {
            id: 'ec_n3_line_stamp',
            intent: {
              en: 'Compliment her cute sticker and promise to send the café photos later',
              es: 'Elogiar su sticker y prometerle mandarle las fotos del café después',
            },
            tone: 'polite',
            jp: {
              ruby: 'かわいい スタンプですね！あとで カフェの 写真[しゃしん]を 送[おく]りますね。',
              kana: 'かわいい スタンプですね！あとで カフェの しゃしんを おくりますね。',
              romaji: 'Kawaii sutanpu desu ne! Ato de kafe no shashin o okurimasu ne.',
              tts: 'かわいいスタンプですね！あとでカフェのしゃしんをおくりますね。',
            },
            translation: {
              en: 'What a cute sticker! I’ll send you the café photos later.',
              es: '¡Qué tierno el sticker! Después te mando las fotos del café.',
            },
            tiles: [
              tile('ec3b_1', 'かわいい スタンプですね！', 'かわいい スタンプですね！', 'kawaii sutanpu desu ne!', 'adj', 'cute sticker!', '¡qué lindo sticker!'),
              tile('ec3b_2', 'あとで', 'あとで', 'ato de', 'time', 'later', 'después'),
              tile('ec3b_3', 'カフェの 写真[しゃしん]を', 'カフェの しゃしんを', 'kafe no shashin o', 'noun', 'the café photos', 'las fotos del café', 'カフェのしゃしんを'),
              tile('ec3b_4', '送[おく]りますね。', 'おくりますね。', 'okurimasu ne.', 'verb', 'I’ll send them, okay', 'te las mando, ¿sí?', 'おくりますね。'),
              tile('ec3b_d1', '届[とど]けますか。', 'とどけますか。', 'todokemasu ka.', 'verb', 'shall I deliver?', '¿entrego?', 'とどけますか。'),
            ],
            acceptedTileSequences: [['ec3b_1', 'ec3b_2', 'ec3b_3', 'ec3b_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Sending a LINE スタンプ (sticker) right after adding someone is an unwritten Tokyo custom so your chat thread stays easy to find.',
              es: 'Mandar un スタンプ (sticker) justo al agregarse en LINE es una costumbre no escrita en Tokio para dejar el chat activo y fácil de encontrar.',
            },
            nextNodeId: 'ec_n4_farewell_warm',
          },
        ],
      },

      ec_n3_insta: {
        id: 'ec_n3_insta',
        stepNumber: 3,
        npcMood: 'warm',
        stageDirection: {
          en: 'Mei visibly relaxes and taps “Follow back,” scrolling briefly with an impressed smile.',
          es: 'Mei se relaja visiblemente y toca “Seguir también”, mirando tu perfil con una sonrisa sincera.',
        },
        npcLine: {
          ruby: 'インスタなら よく 見[み]ますよ！フォローしました。すてきな 写真[しゃしん]が いっぱいですね。',
          kana: 'インスタなら よく みますよ！フォローしました。すてきな しゃしんが いっぱいですね。',
          romaji: 'Insuta nara yoku mimasu yo! Foroo shimashita. Suteki na shashin ga ippai desu ne.',
          tts: 'インスタならよくみますよ！フォローしました。すてきなしゃしんがいっぱいですね。',
        },
        npcTranslation: {
          en: 'I check Instagram all the time! Followed you back. You have so many lovely photos.',
          es: '¡Instagram sí lo miro seguido! Ya te seguí. Tienes muchísimas fotos lindas.',
        },
        prompt: {
          en: 'She’s smiling and genuinely glad you connected. How do you respond?',
          es: 'Sonríe y se nota contenta de haber conectado contigo. ¿Cómo respondes?',
        },
        choices: [
          {
            id: 'ec_n3_insta_art',
            intent: {
              en: 'Thank her and say you’re excited to see her design work too',
              es: 'Agradecerle y decirle que tienes muchas ganas de ver sus trabajos de diseño',
            },
            tone: 'warm',
            jp: {
              ruby: 'ありがとうございます！めいさんの 作品[さくひん]も 見[み]るのが 楽[たの]しみです。',
              kana: 'ありがとうございます！めいさんの さくひんも みるのが たのしみです。',
              romaji: 'Arigatou gozaimasu! Mei-san no sakuhin mo miru no ga tanoshimi desu.',
              tts: 'ありがとうございます！めいさんのさくひんもみるのがたのしみです。',
            },
            translation: {
              en: 'Thank you! I’m excited to see your design work too, Mei.',
              es: '¡Muchas gracias! Tengo muchas ganas de ver tus trabajos también, Mei.',
            },
            tiles: [
              tile('ec3c_1', 'ありがとうございます！', 'ありがとうございます！', 'arigatou gozaimasu!', 'expr', 'thank you!', '¡muchas gracias!'),
              tile('ec3c_2', 'めいさんの 作品[さくひん]も', 'めいさんの さくひんも', 'Mei-san no sakuhin mo', 'noun', 'Mei’s artwork too', 'los trabajos de Mei también', 'めいさんのさくひんも'),
              tile('ec3c_3', '見[み]るのが', 'みるのが', 'miru no ga', 'verb', 'seeing', 'ver', 'みるのが'),
              tile('ec3c_4', '楽[たの]しみです。', 'たのしみです。', 'tanoshimi desu.', 'noun', 'I look forward to', 'tengo muchas ganas', 'たのしみです。'),
              tile('ec3c_d1', '見[み]るを', 'みるを', 'miru o', 'particle', 'missing の nominalizer', 'falta el nominalizador の', 'みるを'),
            ],
            acceptedTileSequences: [['ec3c_1', 'ec3c_2', 'ec3c_3', 'ec3c_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Using her name politely (めいさん) plus genuine appreciation for her craft makes the connection feel personal and respectful.',
              es: 'Usar su nombre con cortesía (めいさん) junto con aprecio genuino por su trabajo hace que la conexión se sienta cercana y respetuosa.',
            },
            nextNodeId: 'ec_n4_farewell_casual',
          },
          {
            id: 'ec_n3_insta_dm',
            intent: {
              en: 'Say you’ll message her when you find another great café',
              es: 'Decirle que le escribirás cuando encuentres otro buen café',
            },
            tone: 'polite',
            jp: {
              ruby: 'こちらこそ！また おすすめの カフェが あったら メッセージしますね。',
              kana: 'こちらこそ！また おすすめの カフェが あったら メッセージしますね。',
              romaji: 'Kochira koso! Mata osusume no kafe ga attara messeeji shimasu ne.',
            },
            translation: {
              en: 'Likewise! I’ll message you again if I find another café to recommend.',
              es: '¡Igualmente! Te escribo si encuentro otro café para recomendarte.',
            },
            tiles: [
              tile('ec3d_1', 'こちらこそ！', 'こちらこそ！', 'kochira koso!', 'expr', 'likewise!', '¡igualmente!'),
              tile('ec3d_2', 'また', 'また', 'mata', 'expr', 'again', 'de nuevo'),
              tile('ec3d_3', 'おすすめの カフェが あったら', 'おすすめの カフェが あったら', 'osusume no kafe ga attara', 'verb', 'if there’s a recommended café', 'si hay un café recomendable'),
              tile('ec3d_4', 'メッセージしますね。', 'メッセージしますね。', 'messeeji shimasu ne.', 'verb', 'I’ll message you, okay', 'te mando mensaje'),
              tile('ec3d_d1', 'メッセージしました。', 'メッセージしました。', 'messeeji shimashita.', 'verb', 'I messaged (past)', 'te mandé mensaje (pasado)'),
            ],
            acceptedTileSequences: [['ec3d_1', 'ec3d_2', 'ec3d_3', 'ec3d_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Giving an easy future reason to DM (おすすめのカフェがあったら) keeps the door open naturally.',
              es: 'Dejar un motivo natural para escribirse después (おすすめのカフェがあったら) mantiene la puerta abierta sin presión.',
            },
            nextNodeId: 'ec_n4_farewell_casual',
          },
        ],
      },

      ec_n4_farewell_warm: {
        id: 'ec_n4_farewell_warm',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'At the station corner, Mei pauses under her umbrella with a warm, lingering smile.',
          es: 'En la esquina de la estación, Mei se detiene bajo su paraguas con una sonrisa cálida.',
        },
        npcLine: {
          ruby: 'わあ、楽[たの]しみです！それじゃあ、わたしの 駅[えき]は こっちなので、ここで。',
          kana: 'わあ、たのしみです！それじゃあ、わたしの えきは こっちなので、ここで。',
          romaji: 'Waa, tanoshimi desu! Sore jaa, watashi no eki wa kocchi na node, koko de.',
          tts: 'わあ、たのしみです！それじゃあ、わたしのえきはこっちなので、ここで。',
        },
        npcTranslation: {
          en: 'Ooh, I’m looking forward to it! Well then, my station is this way, so I’ll head off here.',
          es: '¡Ay, qué ganas! Bueno, mi estación queda para este lado, así que me despido aquí.',
        },
        prompt: {
          en: 'Time for a warm rainy-night Japanese goodbye! What do you say?',
          es: '¡Hora de una despedida cálida japonesa bajo la lluvia! ¿Qué le dices?',
        },
        choices: [
          {
            id: 'ec_n4_warm_gold',
            intent: {
              en: 'Thank her sincerely and wish her a safe trip home',
              es: 'Agradecerle con sinceridad y desearle un buen regreso a casa',
            },
            tone: 'warm',
            jp: {
              ruby: '今日[きょう]は 本当[ほんとう]に 楽[たの]しかったです！気[き]をつけて 帰[かえ]ってくださいね。',
              kana: 'きょうは ほんとうに たのしかったです！きをつけて かえってくださいね。',
              romaji: 'Kyou wa hontou ni tanoshikatta desu! Ki o tsukete kaette kudasai ne.',
              tts: 'きょうはほんとうにたのしかったです！きをつけてかえってくださいね。',
            },
            translation: {
              en: 'Today was truly so much fun! Please get home safely.',
              es: '¡Hoy la pasé realmente genial! Vuelve con mucho cuidado a casa.',
            },
            tiles: [
              tile('ec4a_1', '今日[きょう]は', 'きょうは', 'kyou wa', 'time', 'today', 'hoy', 'きょうは'),
              tile('ec4a_2', '本当[ほんとう]に 楽[たの]しかったです！', 'ほんとうに たのしかったです！', 'hontou ni tanoshikatta desu!', 'adj', 'was truly fun!', '¡estuvo realmente genial!', 'ほんとうにたのしかったです！'),
              tile('ec4a_3', '気[き]をつけて', 'きをつけて', 'ki o tsukete', 'expr', 'taking care / safely', 'con cuidado', 'きをつけて'),
              tile('ec4a_4', '帰[かえ]ってくださいね。', 'かえってくださいね。', 'kaette kudasai ne.', 'verb', 'please go home (warm)', 'vuelve a casa, ¿sí?', 'かえってくださいね。'),
              tile('ec4a_d1', '行[い]ってください。', 'いってください。', 'itte kudasai.', 'verb', 'please go (wrong verb)', 've (verbo incorrecto)', 'いってください。'),
            ],
            acceptedTileSequences: [['ec4a_1', 'ec4a_2', 'ec4a_3', 'ec4a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: '気[き]をつけて帰[かえ]ってください (“Please get home safely”) is one of the warmest, most loved Japanese evening farewells—especially on a rainy night.',
              es: '気[き]をつけて帰[かえ]ってください (“Vuelve con cuidado a casa”) es una de las despedidas nocturnas más cálidas y queridas en Japón, sobre todo en una noche de lluvia.',
            },
            nextNodeId: 'ec_end_gold',
          },
          {
            id: 'ec_n4_warm_silver',
            intent: {
              en: 'Give a polite, breezy goodnight and wave',
              es: 'Despedirte con unas buenas noches amables saludando con la mano',
            },
            tone: 'polite',
            jp: {
              ruby: 'ありがとうございます！また メッセージしますね。おやすみなさい。',
              kana: 'ありがとうございます！また メッセージしますね。おやすみなさい。',
              romaji: 'Arigatou gozaimasu! Mata messeeji shimasu ne. Oyasuminasai.',
            },
            translation: {
              en: 'Thank you! I’ll message you again. Goodnight.',
              es: '¡Muchas gracias! Te escribo pronto. Buenas noches.',
            },
            tiles: [
              tile('ec4b_1', 'ありがとうございます！', 'ありがとうございます！', 'arigatou gozaimasu!', 'expr', 'thank you!', '¡muchas gracias!'),
              tile('ec4b_2', 'また', 'また', 'mata', 'expr', 'again', 'de nuevo'),
              tile('ec4b_3', 'メッセージしますね。', 'メッセージしますね。', 'messeeji shimasu ne.', 'verb', 'I’ll message you', 'te mando mensaje'),
              tile('ec4b_4', 'おやすみなさい。', 'おやすみなさい。', 'oyasuminasai.', 'expr', 'goodnight', 'buenas noches'),
              tile('ec4b_d1', 'おはようございます。', 'おはようございます。', 'ohayou gozaimasu.', 'expr', 'good morning', 'buenos días'),
            ],
            acceptedTileSequences: [['ec4b_1', 'ec4b_2', 'ec4b_3', 'ec4b_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Clean, friendly, and polite—saying おやすみなさい when parting at night sounds gentle and natural in Japan.',
              es: 'Sencilla, amable y cortés: decir おやすみなさい al despedirte de noche suena cálido y natural en Japón.',
            },
            nextNodeId: 'ec_end_silver',
          },
          {
            id: 'ec_n4_warm_cold',
            intent: {
              en: 'End abruptly with a flat “Yeah, well, bye”',
              es: 'Cortar de golpe con un seco “Sí, bueno, chau”',
            },
            tone: 'direct',
            jp: {
              ruby: 'うん、じゃあ、バイバイ。',
              kana: 'うん、じゃあ、バイバイ。',
              romaji: 'Un, jaa, baibai.',
            },
            translation: {
              en: 'Yeah, well, bye.',
              es: 'Sí, bueno, chau.',
            },
            tiles: [
              tile('ec4c_1', 'うん、', 'うん、', 'un,', 'expr', 'yeah (casual)', 'sí (informal)'),
              tile('ec4c_2', 'じゃあ、', 'じゃあ、', 'jaa,', 'expr', 'well then', 'bueno'),
              tile('ec4c_3', 'バイバイ。', 'バイバイ。', 'baibai.', 'expr', 'bye-bye (abrupt)', 'chau (seco)'),
              tile('ec4c_d1', 'ありがとう', 'ありがとう', 'arigatou', 'expr', 'thanks', 'gracias'),
              tile('ec4c_d2', '気[き]をつけて。', 'きをつけて。', 'ki o tsukete.', 'expr', 'take care', 'cuídate', 'きをつけて。'),
            ],
            acceptedTileSequences: [['ec4c_1', 'ec4c_2', 'ec4c_3']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Ending a warm evening with an abrupt うん、じゃあ、バイバイ without thanking her feels unexpectedly cold in Japanese.',
              es: 'Cerrar una noche tan cálida con un seco うん、じゃあ、バイバイ sin agradecer se siente inesperadamente frío en japonés.',
            },
            nextNodeId: 'ec_end_detour',
          },
        ],
      },

      ec_n4_farewell_casual: {
        id: 'ec_n4_farewell_casual',
        stepNumber: 4,
        npcMood: 'warm',
        stageDirection: {
          en: 'The rain softens to a light mist as the station neon glows at the end of the alley.',
          es: 'La lluvia se suaviza en una llovizna fina mientras los carteles de la estación brillan al final del callejón.',
        },
        npcLine: {
          ruby: 'それじゃあ、そろそろ 電車[でんしゃ]の 時間[じかん]ですね。きょうは ありがとうございました！',
          kana: 'それじゃあ、そろそろ でんしゃの じかんですね。きょうは ありがとうございました！',
          romaji: 'Sore jaa, sorosoro densha no jikan desu ne. Kyou wa arigatou gozaimashita!',
          tts: 'それじゃあ、そろそろでんしゃのじかんですね。きょうはありがとうございました！',
        },
        npcTranslation: {
          en: 'Well then, it’s about time for our trains. Thank you so much for today!',
          es: 'Bueno, ya casi es hora del tren. ¡Muchas gracias por hoy!',
        },
        prompt: {
          en: 'You’ve swapped Instagram and the evening was lovely. How do you part ways?',
          es: 'Ya intercambiaron Instagram y la salida estuvo genial. ¿Cómo te despides?',
        },
        choices: [
          {
            id: 'ec_n4_cas_silver',
            intent: {
              en: 'Give a heartfelt Japanese goodbye wishing her a safe trip home',
              es: 'Dar una despedida cálida deseándole un buen regreso a casa',
            },
            tone: 'warm',
            jp: {
              ruby: 'こちらこそ 本当[ほんとう]に 楽[たの]しかったです！気[き]をつけて 帰[かえ]ってください。',
              kana: 'こちらこそ ほんとうに たのしかったです！きをつけて かえってください。',
              romaji: 'Kochira koso hontou ni tanoshikatta desu! Ki o tsukete kaette kudasai.',
              tts: 'こちらこそほんとうにたのしかったです！きをつけてかえってください。',
            },
            translation: {
              en: 'Thank you too—I truly had a wonderful time! Please get home safely.',
              es: '¡Gracias a ti, de verdad la pasé genial! Vuelve con cuidado a casa.',
            },
            tiles: [
              tile('ec4d_1', 'こちらこそ', 'こちらこそ', 'kochira koso', 'expr', 'thank you too', 'igualmente / gracias a ti'),
              tile('ec4d_2', '本当[ほんとう]に 楽[たの]しかったです！', 'ほんとうに たのしかったです！', 'hontou ni tanoshikatta desu!', 'adj', 'truly was fun!', '¡la pasé genial!', 'ほんとうにたのしかったです！'),
              tile('ec4d_3', '気[き]をつけて', 'きをつけて', 'ki o tsukete', 'expr', 'safely / take care', 'con cuidado', 'きをつけて'),
              tile('ec4d_4', '帰[かえ]ってください。', 'かえってください。', 'kaette kudasai.', 'verb', 'please head home', 'vuelve a casa', 'かえってください。'),
              tile('ec4d_d1', '待[ま]ってください。', 'まってください。', 'matte kudasai.', 'verb', 'please wait', 'espera', 'まってください。'),
            ],
            acceptedTileSequences: [['ec4d_1', 'ec4d_2', 'ec4d_3', 'ec4d_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Leaving with warmth and zero pushiness ensures your new Instagram connection stays genuinely friendly.',
              es: 'Despedirte con calidez y sin insistir asegura que esa nueva conexión en Instagram siga siendo genuinamente amigable.',
            },
            nextNodeId: 'ec_end_silver',
          },
          {
            id: 'ec_n4_cas_gold',
            intent: {
              en: 'Suggest meeting again next week and wish her a safe trip home',
              es: 'Proponer verse la semana que viene y desearle un regreso seguro',
            },
            tone: 'polite',
            jp: {
              ruby: '来週[らいしゅう]、また カフェに 行[い]きませんか。気[き]をつけて 帰[かえ]ってくださいね！',
              kana: 'らいしゅう、また カフェに いきませんか。きをつけて かえってくださいね！',
              romaji: 'Raishuu, mata kafe ni ikimasen ka. Ki o tsukete kaette kudasai ne!',
              tts: 'らいしゅう、またカフェにいきませんか。きをつけてかえってくださいね！',
            },
            translation: {
              en: 'Would you like to visit a café again next week? Please get home safely!',
              es: '¿Vamos a otro café la semana que viene? ¡Vuelve con cuidado a casa!',
            },
            tiles: [
              tile('ec4e_1', '来週[らいしゅう]、', 'らいしゅう、', 'raishuu,', 'time', 'next week', 'la semana que viene', 'らいしゅう、'),
              tile('ec4e_2', 'また カフェに', 'また カフェに', 'mata kafe ni', 'noun', 'to a café again', 'a un café otra vez'),
              tile('ec4e_3', '行[い]きませんか。', 'いきませんか。', 'ikimasen ka.', 'verb', 'shall we go?', '¿vamos?', 'いきませんか。'),
              tile('ec4e_4', '気[き]をつけて 帰[かえ]ってくださいね！', 'きをつけて かえってくださいね！', 'ki o tsukete kaette kudasai ne!', 'expr', 'please get home safely!', '¡vuelve con cuidado!', 'きをつけてかえってくださいね！'),
              tile('ec4e_d1', '行[い]きました。', 'いきました。', 'ikimashita.', 'verb', 'went (past)', 'fuimos (pasado)', 'いきました。'),
            ],
            acceptedTileSequences: [['ec4e_1', 'ec4e_2', 'ec4e_3', 'ec4e_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Pairing a polite next-week suggestion with 気[き]をつけて帰[かえ]ってください leaves a warm, memorable final note.',
              es: 'Unir una invitación cortés para la próxima semana con 気[き]をつけて帰[かえ]ってください deja un cierre cálido e inolvidable.',
            },
            nextNodeId: 'ec_end_gold',
          },
          {
            id: 'ec_n4_cas_push',
            intent: {
              en: 'Stop her at the last second: “Wait, give me your LINE before you leave!”',
              es: 'Frenarla a último segundo: “¡Espera, pásame también tu LINE antes de irte!”',
            },
            tone: 'direct',
            jp: {
              ruby: '待[ま]って、帰[かえ]る 前[まえ]に LINEも 教[おし]えて！',
              kana: 'まって、かえる まえに ラインも おしえて！',
              romaji: 'Matte, kaeru mae ni LINE mo oshiete!',
              tts: 'まって、かえるまえにラインもおしえて！',
            },
            translation: {
              en: 'Wait, tell me your LINE before you go home too!',
              es: '¡Espera, antes de irte pásame tu LINE también!',
            },
            tiles: [
              tile('ec4f_1', '待[ま]って、', 'まって、', 'matte,', 'verb', 'wait! (casual)', '¡espera!', 'まって、'),
              tile('ec4f_2', '帰[かえ]る 前[まえ]に', 'かえる まえに', 'kaeru mae ni', 'time', 'before going home', 'antes de volver', 'かえるまえに'),
              tile('ec4f_3', 'LINEも', 'ラインも', 'LINE mo', 'noun', 'LINE too', 'LINE también', 'ラインも'),
              tile('ec4f_4', '教[おし]えて！', 'おしえて！', 'oshiete!', 'verb', 'tell me! (pushy)', '¡pásamelo! (insistente)', 'おしえて！'),
              tile('ec4f_d1', '気[き]をつけて！', 'きをつけて！', 'ki o tsukete!', 'expr', 'take care!', '¡cuídate!', 'きをつけて！'),
            ],
            acceptedTileSequences: [['ec4f_1', 'ec4f_2', 'ec4f_3', 'ec4f_4']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Pressing for LINE right after she already offered Instagram breaks the comfortable boundary she gently set.',
              es: 'Insistir por LINE justo después de que ya te compartió su Instagram rompe el límite cómodo que había marcado suavemente.',
            },
            nextNodeId: 'ec_end_detour',
          },
        ],
      },
    },
    endings: {
      ec_end_gold: {
        id: 'ec_end_gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Rainy-Night Umbrella Farewell',
          es: 'Despedida bajo el paraguas',
        },
        stampLabel: {
          en: 'Next-Week Plan',
          es: 'Plan para la próxima semana',
        },
        closingLine: {
          ruby: 'ありがとうございます！また 来週[らいしゅう]ね。おやすみなさい！',
          kana: 'ありがとうございます！また らいしゅうね。おやすみなさい！',
          romaji: 'Arigatou gozaimasu! Mata raishuu ne. Oyasuminasai!',
          tts: 'ありがとうございます！またらいしゅうね。おやすみなさい！',
        },
        closingTranslation: {
          en: 'Thank you! See you next week. Goodnight!',
          es: '¡Muchas gracias! Nos vemos la semana que viene. ¡Buenas noches!',
        },
        summary: {
          en: 'Contacts swapped, a concrete plan for next week in place, and a warm wave under glowing Shimokitazawa umbrellas—your phone buzzes ten minutes later with a cheerful follow-up message from Mei.',
          es: 'Contactos intercambiados, un plan concreto para la semana que viene y un saludo cálido bajo los paraguas de Shimokitazawa; diez minutos después te llega un mensaje alegre de Mei.',
        },
        culturalTakeaway: {
          en: 'Softeners like よかったら and caring closings like 気[き]をつけて帰[かえ]ってください turn an ordinary goodbye into lasting warmth.',
          es: 'Expresiones de cortesía como よかったら y cierres afectuosos como 気[き]をつけて帰[かえ]ってください convierten una despedida común en un vínculo duradero.',
        },
        xpReward: 120,
      },
      ec_end_silver: {
        id: 'ec_end_silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Connected Under the Neon Rain',
          es: 'Conectados bajo la lluvia',
        },
        stampLabel: {
          en: 'Easy Connection',
          es: 'Buena conexión',
        },
        closingLine: {
          ruby: 'ありがとうございます！気[き]をつけて 帰[かえ]ってくださいね。また インスタで！',
          kana: 'ありがとうございます！きをつけて かえってくださいね。また インスタで！',
          romaji: 'Arigatou gozaimasu! Ki o tsukete kaette kudasai ne. Mata Insuta de!',
          tts: 'ありがとうございます！きをつけてかえってくださいね。またインスタで！',
        },
        closingTranslation: {
          en: 'Thank you! Get home safely too. See you on Instagram!',
          es: '¡Muchas gracias! Vuelve con cuidado también. ¡Nos leemos por Instagram!',
        },
        summary: {
          en: 'You kept the pace relaxed, swapped Instagram cleanly, and parted with a genuinely warm Tokyo goodbye as the alley rain sparkled.',
          es: 'Mantuviste un ritmo relajado, intercambiaron Instagram con soltura y se despidieron con toda la calidez de una noche lluviosa en Tokio.',
        },
        culturalTakeaway: {
          en: 'Swapping Instagram casually is often the smoothest first bridge in Japan—no pressure, easy updates, and natural follow-ups.',
          es: 'Intercambiar Instagram de forma distendida suele ser la manera más natural de quedar en contacto en Japón: sin presión y fácil de retomar.',
        },
        xpReward: 85,
      },
      ec_end_detour: {
        id: 'ec_end_detour',
        tier: 'detour',
        npcMood: 'hesitant',
        title: {
          en: 'Polite Distance at the Corner',
          es: 'Distancia cortés en la esquina',
        },
        stampLabel: {
          en: 'Softener Lesson',
          es: 'El valor de la cortesía',
        },
        closingLine: {
          ruby: 'あっ、すみません、もう 電車[でんしゃ]が 来[き]ますので… また 機会[きかい]が あったら！',
          kana: 'あっ、すみません、もう でんしゃが きますので… また きかいが あったら！',
          romaji: 'A, sumimasen, mou densha ga kimasu node... Mata kikai ga attara!',
          tts: 'あっ、すみません、もうでんしゃがきますので。またきかいがあったら！',
        },
        closingTranslation: {
          en: 'Oh, sorry, my train is about to arrive... If we get another chance sometime!',
          es: 'Uy, perdón, ya está llegando mi tren… ¡Si se da otra oportunidad algún día!',
        },
        summary: {
          en: 'Mei bows politely and hurries toward the ticket gate. Skipping softeners or rushing the goodbye made the last thirty seconds feel unexpectedly abrupt.',
          es: 'Mei hace una breve reverencia cortés y camina rápido hacia la estación. Saltarte las fórmulas de cortesía o apurar la despedida hizo que el cierre sonara brusco.',
        },
        culturalTakeaway: {
          en: 'In Japan, how you wrap up matters as much as the hangout itself: framing requests with よかったら and closing with 気[き]をつけて帰[かえ]ってください makes people feel truly cared for.',
          es: 'En Japón, cómo te despides importa tanto como la salida misma: suavizar los pedidos con よかったら y cerrar con 気[き]をつけて帰[かえ]ってください transmite verdadero aprecio.',
        },
        xpReward: 50,
      },
    },
    keyPhrases: [
      {
        id: 'ec_kp_1',
        jp: {
          ruby: 'よかったら、LINEを 交換[こうかん]しても いいですか。',
          kana: 'よかったら、ラインを こうかんしても いいですか。',
          romaji: 'Yokattara, LINE o koukan shitemo ii desu ka.',
          tts: 'よかったら、ラインをこうかんしてもいいですか。',
        },
        meaning: {
          en: 'If you’d like, would it be okay to exchange LINE?',
          es: 'Si quieres, ¿podemos intercambiar LINE?',
        },
        note: {
          en: 'Polite, respectful, and immediately familiar to anyone in Japan.',
          es: 'Cortés, respetuosa y súper natural para cualquiera en Japón.',
        },
      },
      {
        id: 'ec_kp_2',
        jp: {
          ruby: 'もし よければ、インスタで つながりませんか。',
          kana: 'もし よければ、インスタで つながりませんか。',
          romaji: 'Moshi yokereba, Insuta de tsunagarimasen ka.',
        },
        meaning: {
          en: 'If you don’t mind, would you like to connect on Instagram?',
          es: 'Si te parece bien, ¿conectamos por Instagram?',
        },
        note: {
          en: 'Great low-pressure alternative when you’ve just met someone.',
          es: 'Excelente alternativa sin presión cuando recién conoces a alguien.',
        },
      },
      {
        id: 'ec_kp_3',
        jp: {
          ruby: '今日[きょう]は 本当[ほんとう]に 楽[たの]しかったです！',
          kana: 'きょうは ほんとうに たのしかったです！',
          romaji: 'Kyou wa hontou ni tanoshikatta desu!',
          tts: 'きょうはほんとうにたのしかったです！',
        },
        meaning: {
          en: 'Today was truly so much fun!',
          es: '¡Hoy la pasé realmente genial!',
        },
        note: {
          en: 'Always land this warmly before asking to swap contacts or parting ways.',
          es: 'Siempre conviene decirla con calidez antes de pedir el contacto o despedirse.',
        },
      },
      {
        id: 'ec_kp_4',
        jp: {
          ruby: '気[き]をつけて 帰[かえ]ってくださいね。',
          kana: 'きをつけて かえってくださいね。',
          romaji: 'Ki o tsukete kaette kudasai ne.',
          tts: 'きをつけてかえってくださいね。',
        },
        meaning: {
          en: 'Please get home safely.',
          es: 'Vuelve con mucho cuidado a casa.',
        },
        note: {
          en: 'The warmest Japanese evening parting phrase—especially appreciated on rainy nights.',
          es: 'La despedida nocturna más cálida en japonés, especialmente apreciada en noches de lluvia.',
        },
      },
    ],
  },

  // =========================================================================
  // SCENARIO 12 · Guesthouse Lounge Friends (Hostel Meetup Chat)
  // =========================================================================
  {
    id: 'hostel-meetup-chat',
    order: 12,
    category: 'social',
    difficulty: 'everyday',
    title: {
      en: 'Guesthouse Lounge Friends',
      es: 'Amigos en la sala del hostel',
    },
    titleJp: {
      ruby: 'ゲストハウスでの 出会[であ]い',
      kana: 'ゲストハウスでの であい',
      romaji: 'Gesutohausu de no deai',
      tts: 'ゲストハウスでのであい',
    },
    tagline: {
      en: 'Make real friends in a Tokyo guesthouse lounge—share your story from Argentina and keep the chat flowing with warm aizuchi.',
      es: 'Haz nuevos amigos en la sala de un hostel en Tokio: cuenta tu viaje desde Argentina y mantén viva la charla usando aizuchi.',
    },
    location: {
      en: 'Asakusa Guesthouse Lounge, Tokyo',
      es: 'Sala del hostel en Asakusa, Tokio',
    },
    timeOfDay: {
      en: 'Saturday · 8:15 PM',
      es: 'Sábado · 20:15',
    },
    backgroundUrl: 'art/scene-apartment.jpg',
    npc: {
      name: 'Daiki',
      nameJp: {
        ruby: 'だいき',
        kana: 'だいき',
        romaji: 'Daiki',
      },
      role: {
        en: 'Traveler & Meetup Host',
        es: 'Viajero y anfitrión del encuentro',
      },
      voice: 'male',
      avatarEmoji: '🍜',
      accentColor: '#3d8b74',
    },
    startNodeId: 'hm_n1',
    nodes: {
      hm_n1: {
        id: 'hm_n1',
        stepNumber: 1,
        npcMood: 'warm',
        stageDirection: {
          en: 'Warm wood tables, mugs of roasted green tea, and soft city-pop fill the guesthouse lounge. Daiki grins and pours you a cup.',
          es: 'Mesas de madera cálida, tazas de té verde tostado y música suave llenan la sala del hostel. Daiki sonríe y te sirve una taza.',
        },
        npcLine: {
          ruby: 'こんばんは！だいきです。よろしく お願[ねが]いします。どちらから 来[き]たんですか。',
          kana: 'こんばんは！だいきです。よろしく おねがいします。どちらから きたんですか。',
          romaji: 'Konbanwa! Daiki desu. Yoroshiku onegaishimasu. Dochira kara kitan desu ka.',
          tts: 'こんばんは！だいきです。よろしくおねがいします。どちらからきたんですか。',
        },
        npcTranslation: {
          en: 'Good evening! I’m Daiki, nice to meet you. Where did you travel from?',
          es: '¡Buenas noches! Soy Daiki, mucho gusto. ¿De dónde vienes?',
        },
        prompt: {
          en: 'Break the ice at the guesthouse table! How do you introduce yourself?',
          es: '¡Anímate a sumarte a la mesa del hostel! ¿Cómo te presentas?',
        },
        choices: [
          {
            id: 'hm_n1_argentina',
            intent: {
              en: 'Introduce yourself warmly from Argentina',
              es: 'Presentarte con calidez contando que vienes de Argentina',
            },
            tone: 'warm',
            jp: {
              ruby: 'こんばんは！アルゼンチンから 来[き]ました。よろしく お願[ねが]いします！',
              kana: 'こんばんは！アルゼンチンから きました。よろしく おねがいします！',
              romaji: 'Konbanwa! Aruzenchin kara kimashita. Yoroshiku onegaishimasu!',
              tts: 'こんばんは！アルゼンチンからきました。よろしくおねがいします！',
            },
            translation: {
              en: 'Good evening! I came from Argentina. Nice to meet you!',
              es: '¡Buenas noches! Vine desde Argentina. ¡Mucho gusto!',
            },
            tiles: [
              tile('hm1a_1', 'こんばんは！', 'こんばんは！', 'konbanwa!', 'expr', 'good evening!', '¡buenas noches!'),
              tile('hm1a_2', 'アルゼンチンから', 'アルゼンチンから', 'aruzenchin kara', 'noun', 'from Argentina', 'desde Argentina'),
              tile('hm1a_3', '来[き]ました。', 'きました。', 'kimashita.', 'verb', 'I came', 'vine', 'きました。'),
              tile('hm1a_4', 'よろしく お願[ねが]いします！', 'よろしく おねがいします！', 'yoroshiku onegaishimasu!', 'expr', 'nice to meet you!', '¡mucho gusto!', 'よろしくおねがいします！'),
              tile('hm1a_d1', 'アルゼンチンへ', 'アルゼンチンへ', 'aruzenchin e', 'particle', 'to Argentina', 'hacia Argentina'),
              tile('hm1a_d2', '行[い]きました。', 'いきました。', 'ikimashita.', 'verb', 'I went', 'fui', 'いきました。'),
            ],
            acceptedTileSequences: [['hm1a_1', 'hm1a_2', 'hm1a_3', 'hm1a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Saying アルゼンチンから 来[き]ました almost always sparks excited curiosity in Japan—people love asking about the long flight, music, football, and food!',
              es: 'Decir アルゼンチンから 来[き]ました casi siempre despierta muchísimo entusiasmo en Japón: a la gente le encanta preguntar por el viaje largo, la música, el fútbol y la comida.',
            },
            nextNodeId: 'hm_n2_argentina',
          },
          {
            id: 'hm_n1_traveler',
            intent: {
              en: 'Say you’re traveling solo and bounce a friendly question back to Daiki',
              es: 'Contar que viajas solo y devolverle una pregunta amigable a Daiki',
            },
            tone: 'polite',
            jp: {
              ruby: 'はじめまして！一人旅[ひとりたび]で 来[き]ました。だいきさんは 東京[とうきょう]の 人[ひと]ですか。',
              kana: 'はじめまして！ひとりたびで きました。だいきさんは とうきょうの ひとですか。',
              romaji: 'Hajimemashite! Hitoritabi de kimashita. Daiki-san wa Toukyou no hito desu ka.',
              tts: 'はじめまして！ひとりたびできました。だいきさんはとうきょうのひとですか。',
            },
            translation: {
              en: 'Nice to meet you! I came on a solo trip. Are you from Tokyo, Daiki?',
              es: '¡Mucho gusto! Vine viajando por mi cuenta. ¿Eres de Tokio, Daiki?',
            },
            tiles: [
              tile('hm1b_1', 'はじめまして！', 'はじめまして！', 'hajimemashite!', 'expr', 'nice to meet you!', '¡mucho gusto!'),
              tile('hm1b_2', '一人旅[ひとりたび]で 来[き]ました。', 'ひとりたびで きました。', 'hitoritabi de kimashita.', 'verb', 'came on a solo trip', 'vine viajando por mi cuenta', 'ひとりたびできました。'),
              tile('hm1b_3', 'だいきさんは', 'だいきさんは', 'Daiki-san wa', 'noun', 'as for Daiki', 'y tú, Daiki'),
              tile('hm1b_4', '東京[とうきょう]の 人[ひと]ですか。', 'とうきょうの ひとですか。', 'Toukyou no hito desu ka.', 'noun', 'are you from Tokyo?', '¿eres de Tokio?', 'とうきょうのひとですか。'),
              tile('hm1b_d1', '一人旅[ひとりたび]を', 'ひとりたびを', 'hitoritabi o', 'particle', 'wrong particle', 'partícula incorrecta', 'ひとりたびを'),
            ],
            acceptedTileSequences: [['hm1b_1', 'hm1b_2', 'hm1b_3', 'hm1b_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Returning a question right away turns an interview into a relaxed two-way hangout.',
              es: 'Devolver una pregunta desde el inicio transforma una entrevista en una charla relajada de ida y vuelta.',
            },
            nextNodeId: 'hm_n2_lounge',
          },
          {
            id: 'hm_n1_short',
            intent: {
              en: 'Give a very brief answer without greeting back: “From abroad.”',
              es: 'Dar una respuesta muy seca sin preguntar nada: “Del extranjero.”',
            },
            tone: 'direct',
            jp: {
              ruby: '外国[がいこく]からです。',
              kana: 'がいこくからです。',
              romaji: 'Gaikoku kara desu.',
              tts: 'がいこくからです。',
            },
            translation: {
              en: 'From abroad.',
              es: 'Del extranjero.',
            },
            tiles: [
              tile('hm1c_1', '外国[がいこく]', 'がいこく', 'gaikoku', 'noun', 'abroad / foreign country', 'extranjero', 'がいこく'),
              tile('hm1c_2', 'から', 'から', 'kara', 'particle', 'from', 'desde'),
              tile('hm1c_3', 'です。', 'です。', 'desu.', 'expr', 'is / am', 'es / soy'),
              tile('hm1c_d1', 'まで', 'まで', 'made', 'particle', 'until / to', 'hasta'),
              tile('hm1c_d2', 'よろしく', 'よろしく', 'yoroshiku', 'expr', 'nice to meet you', 'mucho gusto'),
            ],
            acceptedTileSequences: [['hm1c_1', 'hm1c_2', 'hm1c_3']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Ultra-short replies aren’t rude, just hard to build on—adding a greeting or country name gives the other person an easy hook.',
              es: 'Las respuestas demasiado cortas no son groseras, pero cortan el ritmo; sumar un saludo o nombrar tu país le da a la otra persona un pie para seguir charlando.',
            },
            nextNodeId: 'hm_n2_lounge',
          },
        ],
      },

      hm_n2_argentina: {
        id: 'hm_n2_argentina',
        stepNumber: 2,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Daiki’s eyes widen in genuine excitement as he leans forward over the wooden table.',
          es: 'A Daiki se le abren los ojos con entusiasmo genuino mientras se inclina hacia adelante sobre la mesa.',
        },
        npcLine: {
          ruby: 'おお、アルゼンチン！すごいですね、遠[とお]いところから！日本[にほん]では 何[なに]が 一番[いちばん] 楽[たの]しみですか。',
          kana: 'おお、アルゼンチン！すごいですね、とおいところから！にほんでは なにが いちばん たのしみですか。',
          romaji: 'Oo, Aruzenchin! Sugoi desu ne, tooi tokoro kara! Nihon dewa nani ga ichiban tanoshimi desu ka.',
          tts: 'おお、アルゼンチン！すごいですね、とおいところから！にほんではなにがいちばんたのしみですか。',
        },
        npcTranslation: {
          en: 'Whoa, Argentina! Amazing, all the way from so far away! What are you most excited for in Japan?',
          es: '¡Uy, Argentina! ¡Qué increíble, desde tan lejos! ¿Qué es lo que más ganas tienes de conocer en Japón?',
        },
        prompt: {
          en: 'Daiki is genuinely eager to hear about you! How do you keep the energy flowing?',
          es: '¡Daiki tiene muchas ganas de escucharte! ¿Cómo mantienes viva la charla?',
        },
        choices: [
          {
            id: 'hm_n2_arg_two_way',
            intent: {
              en: 'Share your love for ramen and music—and ask about his hobbies',
              es: 'Contarle que te encantan el ramen y la música, y preguntar por sus hobbies',
            },
            tone: 'warm',
            jp: {
              ruby: 'ラーメンと 音楽[おんがく]が 大好[だいす]きです！だいきさんの 趣味[しゅみ]は 何[なん]ですか。',
              kana: 'ラーメンと おんがくが だいすきです！だいきさんの しゅみは なんですか。',
              romaji: 'Raamen to ongaku ga daisuki desu! Daiki-san no shumi wa nan desu ka.',
              tts: 'ラーメンとおんがくがだいすきです！だいきさんのしゅみはなんですか。',
            },
            translation: {
              en: 'I love ramen and music! What are your hobbies, Daiki?',
              es: '¡Me encantan el ramen y la música! ¿Cuáles son tus hobbies, Daiki?',
            },
            tiles: [
              tile('hm2a_1', 'ラーメンと 音楽[おんがく]が', 'ラーメンと おんがくが', 'raamen to ongaku ga', 'noun', 'ramen and music', 'el ramen y la música', 'ラーメンとおんがくが'),
              tile('hm2a_2', '大好[だいす]きです！', 'だいすきです！', 'daisuki desu!', 'adj', 'I love!', '¡me encantan!', 'だいすきです！'),
              tile('hm2a_3', 'だいきさんの 趣味[しゅみ]は', 'だいきさんの しゅみは', 'Daiki-san no shumi wa', 'noun', 'Daiki’s hobby', 'tu hobby, Daiki', 'だいきさんのしゅみは'),
              tile('hm2a_4', '何[なん]ですか。', 'なんですか。', 'nan desu ka.', 'expr', 'what is it?', '¿cuál es?', 'なんですか。'),
              tile('hm2a_d1', 'どこですか。', 'どこですか。', 'doko desu ka.', 'expr', 'where is it?', '¿dónde es?'),
            ],
            acceptedTileSequences: [['hm2a_1', 'hm2a_2', 'hm2a_3', 'hm2a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Answer + bounce back (趣味[しゅみ]は何[なん]ですか) is the classic “catch-ball” rhythm (会話[かいわ]のキャッチボール) of warm Japanese conversation.',
              es: 'Responder y devolver la pregunta (趣味[しゅみ]は何[なん]ですか) es el clásico ritmo de “ida y vuelta” (会話[かいわ]のキャッチボール) en japonés.',
            },
            nextNodeId: 'hm_n3_two_way',
          },
          {
            id: 'hm_n2_arg_short',
            intent: {
              en: 'Give a one-word reply: “Hmm, ramen.”',
              es: 'Responder muy breve: “Mmm, ramen.”',
            },
            tone: 'direct',
            jp: {
              ruby: 'うーん、ラーメンです。',
              kana: 'うーん、ラーメンです。',
              romaji: 'Uun, raamen desu.',
            },
            translation: {
              en: 'Hmm, ramen.',
              es: 'Mmm, ramen.',
            },
            tiles: [
              tile('hm2b_1', 'うーん、', 'うーん、', 'uun,', 'expr', 'hmm', 'mmm'),
              tile('hm2b_2', 'ラーメン', 'ラーメン', 'raamen', 'noun', 'ramen', 'ramen'),
              tile('hm2b_3', 'です。', 'です。', 'desu.', 'expr', 'it is', 'es'),
              tile('hm2b_d1', '好[す]きです。', 'すきです。', 'suki desu.', 'adj', 'I like', 'me gusta', 'すきです。'),
              tile('hm2b_d2', 'どうですか。', 'どうですか。', 'dou desu ka.', 'expr', 'how about you?', '¿y tú?'),
            ],
            acceptedTileSequences: [['hm2b_1', 'hm2b_2', 'hm2b_3']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Short answers drop the conversational ball—Daiki has to work extra hard to keep the chat moving.',
              es: 'Las respuestas demasiado breves frenan el ida y vuelta y obligan a Daiki a llevar solo la conversación.',
            },
            nextNodeId: 'hm_n3_slow',
          },
        ],
      },

      hm_n2_lounge: {
        id: 'hm_n2_lounge',
        stepNumber: 2,
        npcMood: 'warm',
        stageDirection: {
          en: 'Daiki smiles easily and gestures around the lively guesthouse common room.',
          es: 'Daiki sonríe relajado y señala con un gesto la sala animada del hostel.',
        },
        npcLine: {
          ruby: 'いいですね！ぼくは 大阪[おおさか]から 来[き]ていて、東京[とうきょう]の ゲストハウスで よく 交流会[こうりゅうかい]を 開[ひら]くんです。日本[にほん]の 音楽[おんがく]とか 料理[りょうり]、好[す]きですか。',
          kana: 'いいですね！ぼくは おおさかから きていて、とうきょうの ゲストハウスで よく こうりゅうかいを ひらくんです。にほんの おんがくとか りょうり、すきですか。',
          romaji: 'Ii desu ne! Boku wa Oosaka kara kite ite, Toukyou no gesutohausu de yoku kouryuukai o hirakun desu. Nihon no ongaku toka ryouri, suki desu ka.',
          tts: 'いいですね！ぼくはおおさかからきていて、とうきょうのゲストハウスでよくこうりゅうかいをひらくんです。にほんのおんがくとかりょうり、すきですか。',
        },
        npcTranslation: {
          en: 'Nice! I’m from Osaka, and I often host meetups at Tokyo guesthouses. Do you like Japanese music or food?',
          es: '¡Qué bueno! Yo soy de Osaka y suelo organizar encuentros en hostels de Tokio. ¿Te gustan la música o la comida japonesa?',
        },
        prompt: {
          en: 'He shared a lot about himself! Show warm listening (*aizuchi*) and reply.',
          es: '¡Te contó bastante sobre él! Muestra interés activo (*aizuchi*) y responde.',
        },
        choices: [
          {
            id: 'hm_n2_lng_aizuchi',
            intent: {
              en: 'React warmly with そうなんですか！, share your favorites, and ask him back',
              es: 'Reaccionar con そうなんですか！, contar tus gustos y preguntarle a él',
            },
            tone: 'warm',
            jp: {
              ruby: 'そうなんですか！日本[にほん]の 音楽[おんがく]と ラーメンが 好[す]きです。だいきさんは どうですか。',
              kana: 'そうなんですか！にほんの おんがくと ラーメンが すきです。だいきさんは どうですか。',
              romaji: 'Sou nan desu ka! Nihon no ongaku to raamen ga suki desu. Daiki-san wa dou desu ka.',
              tts: 'そうなんですか！にほんのおんがくとラーメンがすきです。だいきさんはどうですか。',
            },
            translation: {
              en: 'Oh really! I love Japanese music and ramen. How about you, Daiki?',
              es: '¡En serio! Me gustan la música japonesa y el ramen. ¿Y a ti, Daiki?',
            },
            tiles: [
              tile('hm2c_1', 'そうなんですか！', 'そうなんですか！', 'sou nan desu ka!', 'expr', 'oh really! (warm aizuchi)', '¡en serio! (aizuchi cálido)'),
              tile('hm2c_2', '日本[にほん]の 音楽[おんがく]と ラーメンが', 'にほんの おんがくと ラーメンが', 'Nihon no ongaku to raamen ga', 'noun', 'Japanese music & ramen', 'música japonesa y ramen', 'にほんのおんがくとラーメンが'),
              tile('hm2c_3', '好[す]きです。', 'すきです。', 'suki desu.', 'adj', 'I like', 'me gustan', 'すきです。'),
              tile('hm2c_4', 'だいきさんは どうですか。', 'だいきさんは どうですか。', 'Daiki-san wa dou desu ka.', 'expr', 'how about you, Daiki?', '¿y tú, Daiki?'),
              tile('hm2c_d1', '知[し]りません。', 'しりません。', 'shirimasen.', 'verb', 'I don’t know', 'no sé', 'しりません。'),
            ],
            acceptedTileSequences: [['hm2c_1', 'hm2c_2', 'hm2c_3', 'hm2c_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Opening with そうなんですか！ (“Oh really?!”) is peak Japanese aizuchi—it immediately signals warm interest.',
              es: 'Arrancar con そうなんですか！ (“¡En serio!”) es el aizuchi japonés ideal: demuestra interés genuino desde el primer segundo.',
            },
            nextNodeId: 'hm_n3_two_way',
          },
          {
            id: 'hm_n2_lng_flat',
            intent: {
              en: 'Answer lukewarmly without returning a question: “So-so.”',
              es: 'Responder sin entusiasmo y sin devolver la pregunta: “Más o menos.”',
            },
            tone: 'direct',
            jp: {
              ruby: 'まあまあ 好[す]きです。',
              kana: 'まあまあ すきです。',
              romaji: 'Maamaa suki desu.',
              tts: 'まあまあすきです。',
            },
            translation: {
              en: 'I like them so-so.',
              es: 'Me gustan más o menos.',
            },
            tiles: [
              tile('hm2d_1', 'まあまあ', 'まあまあ', 'maamaa', 'expr', 'so-so', 'más o menos'),
              tile('hm2d_2', '好[す]き', 'すき', 'suki', 'adj', 'like', 'gustar', 'すき'),
              tile('hm2d_3', 'です。', 'です。', 'desu.', 'expr', 'is (polite)', 'es (cortés)'),
              tile('hm2d_d1', '大好[だいす]き', 'だいすき', 'daisuki', 'adj', 'love', 'encantar', 'だいすき'),
              tile('hm2d_d2', 'とても', 'とても', 'totemo', 'expr', 'very', 'muy'),
            ],
            acceptedTileSequences: [['hm2d_1', 'hm2d_2', 'hm2d_3']],
            rapportDelta: -1,
            culturalNote: {
              en: 'In Japanese, まあまあ can sound slightly unenthusiastic unless you follow up with something specific you do enjoy.',
              es: 'En japonés, まあまあ puede sonar algo desganado si no lo acompañas con algo concreto que sí te guste.',
            },
            nextNodeId: 'hm_n3_slow',
          },
        ],
      },

      hm_n3_two_way: {
        id: 'hm_n3_two_way',
        stepNumber: 3,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Daiki laughs happily, energized by how smoothly the two of you click.',
          es: 'Daiki ríe contento, entusiasmado por la buena química que tienen.',
        },
        npcLine: {
          ruby: 'ぼくも ラーメンが 大好[だいす]きです！あと、レコードを 集[あつ]めるのも 趣味[しゅみ]なんですよ。',
          kana: 'ぼくも ラーメンが だいすきです！あと、レコードを あつめるのも しゅみなんですよ。',
          romaji: 'Boku mo raamen ga daisuki desu! Ato, rekoodo o atsumeru no mo shumi nan desu yo.',
          tts: 'ぼくもラーメンがだいすきです！あと、レコードをあつめるのもしゅみなんですよ。',
        },
        npcTranslation: {
          en: 'I love ramen too! Plus, collecting vinyl records is a big hobby of mine.',
          es: '¡A mí también me encanta el ramen! Además, coleccionar vinilos es otro de mis hobbies.',
        },
        prompt: {
          en: 'Great chemistry! Which way do you steer the lounge chat?',
          es: '¡Hay muy buena onda! ¿Hacia dónde llevas la charla?',
        },
        choices: [
          {
            id: 'hm_n3_tw_music',
            intent: {
              en: 'React with warm aizuchi and ask what kind of music he listens to',
              es: 'Reaccionar con interés (aizuchi) y preguntar qué tipo de música escucha',
            },
            tone: 'warm',
            jp: {
              ruby: 'そうなんですか！どんな 音楽[おんがく]を よく 聴[き]くんですか。',
              kana: 'そうなんですか！どんな おんがくを よく きくんですか。',
              romaji: 'Sou nan desu ka! Donna ongaku o yoku kikun desu ka.',
              tts: 'そうなんですか！どんなおんがくをよくきくんですか。',
            },
            translation: {
              en: 'Really?! What kind of music do you usually listen to?',
              es: '¡En serio! ¿Qué tipo de música sueles escuchar?',
            },
            tiles: [
              tile('hm3a_1', 'そうなんですか！', 'そうなんですか！', 'sou nan desu ka!', 'expr', 'really?!', '¡en serio!'),
              tile('hm3a_2', 'どんな 音楽[おんがく]を', 'どんな おんがくを', 'donna ongaku o', 'noun', 'what kind of music', 'qué tipo de música', 'どんなおんがくを'),
              tile('hm3a_3', 'よく', 'よく', 'yoku', 'expr', 'often', 'seguido / a menudo'),
              tile('hm3a_4', '聴[き]くんですか。', 'きくんですか。', 'kikun desu ka.', 'verb', 'do you listen to?', '¿escuchas?', 'きくんですか。'),
              tile('hm3a_d1', '見[み]るんですか。', 'みるんですか。', 'mirun desu ka.', 'verb', 'do you watch?', '¿miras?', 'みるんですか。'),
            ],
            acceptedTileSequences: [['hm3a_1', 'hm3a_2', 'hm3a_3', 'hm3a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Asking a どんな〜 (“what kind of...?”) follow-up shows real curiosity and keeps friendships accelerating fast.',
              es: 'Hacer una pregunta con どんな〜 (“¿qué tipo de…?”) demuestra interés genuino y genera confianza enseguida.',
            },
            nextNodeId: 'hm_n4_ramen_invite',
          },
          {
            id: 'hm_n3_tw_tea',
            intent: {
              en: 'Compliment his hobby and savor the cozy green tea vibe',
              es: 'Elogiar su hobby y disfrutar el ambiente tranquilo del té verde',
            },
            tone: 'polite',
            jp: {
              ruby: 'すてきな 趣味[しゅみ]ですね！この お茶[ちゃ]、すごく おいしいですね。',
              kana: 'すてきな しゅみですね！この おちゃ、すごく おいしいですね。',
              romaji: 'Suteki na shumi desu ne! Kono ocha, sugoku oishii desu ne.',
              tts: 'すてきなしゅみですね！このおちゃ、すごくおいしいですね。',
            },
            translation: {
              en: 'What a cool hobby! By the way, this green tea is super delicious.',
              es: '¡Qué lindo hobby! Por cierto, este té verde está riquísimo.',
            },
            tiles: [
              tile('hm3b_1', 'すてきな 趣味[しゅみ]ですね！', 'すてきな しゅみですね！', 'suteki na shumi desu ne!', 'noun', 'lovely hobby!', '¡qué lindo hobby!', 'すてきなしゅみですね！'),
              tile('hm3b_2', 'この お茶[ちゃ]、', 'この おちゃ、', 'kono ocha,', 'noun', 'this tea', 'este té', 'このおちゃ、'),
              tile('hm3b_3', 'すごく', 'すごく', 'sugoku', 'adj', 'really / super', 'súper / muy'),
              tile('hm3b_4', 'おいしいですね。', 'おいしいですね。', 'oishii desu ne.', 'adj', 'is delicious, isn’t it', 'está riquísimo'),
              tile('hm3b_d1', 'まずいですね。', 'まずいですね。', 'mazui desu ne.', 'adj', 'tastes bad', 'está feo'),
            ],
            acceptedTileSequences: [['hm3b_1', 'hm3b_2', 'hm3b_3', 'hm3b_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Appreciating the shared moment with ですね creates an unhurried, cozy 1-on-1 atmosphere.',
              es: 'Apreciar el momento compartido con ですね crea un ambiente tranquilo y súper acogedor mano a mano.',
            },
            nextNodeId: 'hm_n4_tea_chat',
          },
        ],
      },

      hm_n3_slow: {
        id: 'hm_n3_slow',
        stepNumber: 3,
        npcMood: 'neutral',
        stageDirection: {
          en: 'A brief quiet pause settles over the table; Daiki smiles warmly and refills the teacups to keep the mood welcoming.',
          es: 'Se produce una breve pausa silenciosa en la mesa; Daiki sonríe amable y sirve más té para mantener la calidez.',
        },
        npcLine: {
          ruby: 'へえ、なるほど！ぼくは よく 浅草[あさくさ]の ラーメン屋[や]さんを めぐるんですよ。',
          kana: 'へえ、なるほど！ぼくは よく あさくさの ラーメンやさんを めぐるんですよ。',
          romaji: 'Hee, naruhodo! Boku wa yoku Asakusa no raamen-yasan o megurun desu yo.',
          tts: 'へえ、なるほど！ぼくはよくあさくさのラーメンやさんをめぐるんですよ。',
        },
        npcTranslation: {
          en: 'Oh, I see! I actually love hopping around ramen shops here in Asakusa.',
          es: '¡Ah, qué bueno! A mí me encanta recorrer locales de ramen aquí en Asakusa.',
        },
        prompt: {
          en: 'Daiki gave you a fresh conversational hook! How do you respond?',
          es: '¡Daiki te dio un nuevo pie para charlar! ¿Cómo respondes?',
        },
        choices: [
          {
            id: 'hm_n3_slow_spark',
            intent: {
              en: 'Light up with warm aizuchi and ask for his favorite ramen spot',
              es: 'Reanimar la charla con un aizuchi cálido y preguntar por su local favorito',
            },
            tone: 'warm',
            jp: {
              ruby: 'そうなんですか！おすすめの お店[みせ]は どこですか。',
              kana: 'そうなんですか！おすすめの おみせは どこですか。',
              romaji: 'Sou nan desu ka! Osusume no omise wa doko desu ka.',
              tts: 'そうなんですか！おすすめのおみせはどこですか。',
            },
            translation: {
              en: 'Oh really?! Where is your recommended shop?',
              es: '¡En serio! ¿Cuál es el local que recomiendas?',
            },
            tiles: [
              tile('hm3c_1', 'そうなんですか！', 'そうなんですか！', 'sou nan desu ka!', 'expr', 'oh really?!', '¡en serio!'),
              tile('hm3c_2', 'おすすめの', 'おすすめの', 'osusume no', 'noun', 'recommended', 'recomendado'),
              tile('hm3c_3', 'お店[みせ]は', 'おみせは', 'omise wa', 'noun', 'the shop', 'el local', 'おみせは'),
              tile('hm3c_4', 'どこですか。', 'どこですか。', 'doko desu ka.', 'expr', 'where is it?', '¿dónde queda?'),
              tile('hm3c_d1', 'いつですか。', 'いつですか。', 'itsu desu ka.', 'expr', 'when is it?', '¿cuándo es?'),
            ],
            acceptedTileSequences: [['hm3c_1', 'hm3c_2', 'hm3c_3', 'hm3c_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'A single lively そうなんですか！ + follow-up question can rescue a quiet conversation in two seconds flat.',
              es: 'Un solo そうなんですか！ animado más una pregunta de seguimiento levanta una charla fría en dos segundos.',
            },
            nextNodeId: 'hm_n4_ramen_invite',
          },
          {
            id: 'hm_n3_slow_tea',
            intent: {
              en: 'Smile warmly and ask politely for another cup of tea',
              es: 'Sonreír con calidez y pedir cortésmente otra taza de té',
            },
            tone: 'polite',
            jp: {
              ruby: 'いいですね！もう 一杯[いっぱい]、お茶[ちゃ]を いただいても いいですか。',
              kana: 'いいですね！もう いっぱい、おちゃを いただいても いいですか。',
              romaji: 'Ii desu ne! Mou ippai, ocha o itadaitemo ii desu ka.',
              tts: 'いいですね！もういっぱい、おちゃをいただいてもいいですか。',
            },
            translation: {
              en: 'Sounds nice! May I have one more cup of tea?',
              es: '¡Qué lindo! ¿Puedo tomar una taza más de té?',
            },
            tiles: [
              tile('hm3d_1', 'いいですね！', 'いいですね！', 'ii desu ne!', 'expr', 'sounds nice!', '¡qué bueno!'),
              tile('hm3d_2', 'もう 一杯[いっぱい]、', 'もう いっぱい、', 'mou ippai,', 'noun', 'one more cup', 'una taza más', 'もういっぱい、'),
              tile('hm3d_3', 'お茶[ちゃ]を', 'おちゃを', 'ocha o', 'noun', 'tea', 'té', 'おちゃを'),
              tile('hm3d_4', 'いただいても いいですか。', 'いただいても いいですか。', 'itadaitemo ii desu ka.', 'verb', 'may I humbly have?', '¿puedo tomar?'),
              tile('hm3d_d1', '飲[の]みます。', 'のみます。', 'nomimasu.', 'verb', 'I drink (statement)', 'tomo (afirmación)', 'のみます。'),
            ],
            acceptedTileSequences: [['hm3d_1', 'hm3d_2', 'hm3d_3', 'hm3d_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Saying いいですね！ warms up the table and signals you’re enjoying the relaxed pace over tea.',
              es: 'Decir いいですね！ hace el ambiente más cálido y muestra que disfrutas la charla tranquila tomando té.',
            },
            nextNodeId: 'hm_n4_tea_chat',
          },
          {
            id: 'hm_n3_slow_dead',
            intent: {
              en: 'Give a flat dead-end reply: “Huh, is that so.”',
              es: 'Responder sin entusiasmo: “Ah, ya veo.”',
            },
            tone: 'direct',
            jp: {
              ruby: 'へえ、そうですか。',
              kana: 'へえ、そうですか。',
              romaji: 'Hee, sou desu ka.',
            },
            translation: {
              en: 'Huh, is that so.',
              es: 'Ah, ya veo.',
            },
            tiles: [
              tile('hm3e_1', 'へえ、', 'へえ、', 'hee,', 'expr', 'huh', 'ah'),
              tile('hm3e_2', 'そう', 'そう', 'sou', 'expr', 'so / that way', 'así / eso'),
              tile('hm3e_3', 'ですか。', 'ですか。', 'desu ka.', 'expr', 'is it? (flat)', '¿es así? (plano)'),
              tile('hm3e_d1', 'すごいですね！', 'すごいですね！', 'sugoi desu ne!', 'adj', 'amazing!', '¡qué increíble!'),
              tile('hm3e_d2', 'どこですか。', 'どこですか。', 'doko desu ka.', 'expr', 'where is it?', '¿dónde es?'),
            ],
            acceptedTileSequences: [['hm3e_1', 'hm3e_2', 'hm3e_3']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Without a follow-up question or warm tone, そうですか can feel like a polite full stop.',
              es: 'Sin una pregunta o tono cálido, そうですか puede sonar como un punto final educado.',
            },
            nextNodeId: 'hm_n4_tea_chat',
          },
        ],
      },

      hm_n4_ramen_invite: {
        id: 'hm_n4_ramen_invite',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Two other cheerful travelers wave from the entrance; Daiki turns to you with a big grin.',
          es: 'Otros dos viajeros alegres saludan desde la entrada; Daiki se gira hacia ti con una gran sonrisa.',
        },
        npcLine: {
          ruby: 'もっと いろいろ 話[はな]したいですね！ちょうど これから みんなで おすすめの 隠[かく]れ家[が]ラーメンに 行[い]くんです。よかったら、一緒[いっしょ]に 来[き]ませんか。',
          kana: 'もっと いろいろ はなしたいですね！ちょうど これから みんなで おすすめの かくれがラーメンに いくんです。よかったら、いっしょに きませんか。',
          romaji: 'Motto iroiro hanashitai desu ne! Choudo kore kara minna de osusume no kakurega raamen ni ikun desu. Yokattara, issho ni kimasen ka.',
          tts: 'もっといろいろはなしたいですね！ちょうどこれからみんなでおすすめのかくれがラーメンにいくんです。よかったら、いっしょにきませんか。',
        },
        npcTranslation: {
          en: 'I’d love to talk way more about all that! We’re actually just about to head to my favorite hidden ramen spot—if you’d like, won’t you come with us?',
          es: '¡Qué ganas de seguir charlando de todo eso! Justo ahora vamos todos a mi local escondido favorito de ramen; si quieres, ¿vienes con nosotros?',
        },
        prompt: {
          en: 'You’ve been invited to the late-night ramen crew! What do you decide?',
          es: '¡Te invitaron a salir a comer ramen de noche con el grupo! ¿Qué decides?',
        },
        choices: [
          {
            id: 'hm_n4_ramen_join',
            intent: {
              en: 'Join the group enthusiastically and thank him for inviting you',
              es: 'Sumarte al grupo con entusiasmo y agradecerle la invitación',
            },
            tone: 'warm',
            jp: {
              ruby: 'ぜひ 行[い]きたいです！誘[さそ]って くれて ありがとうございます！',
              kana: 'ぜひ いきたいです！さそって くれて ありがとうございます！',
              romaji: 'Zehi ikitai desu! Sasotte kurete arigatou gozaimasu!',
              tts: 'ぜひいきたいです！さそってくれてありがとうございます！',
            },
            translation: {
              en: 'I’d definitely love to go! Thank you so much for inviting me!',
              es: '¡Me encantaría ir! ¡Muchas gracias por invitarme!',
            },
            tiles: [
              tile('hm4a_1', 'ぜひ', 'ぜひ', 'zehi', 'expr', 'definitely', 'sin duda / claro'),
              tile('hm4a_2', '行[い]きたいです！', 'いきたいです！', 'ikitai desu!', 'desire', 'I want to go!', '¡quiero ir!', 'いきたいです！'),
              tile('hm4a_3', '誘[さそ]って くれて', 'さそって くれて', 'sasotte kurete', 'verb', 'for inviting me', 'por invitarme', 'さそってくれて'),
              tile('hm4a_4', 'ありがとうございます！', 'ありがとうございます！', 'arigatou gozaimasu!', 'expr', 'thank you very much!', '¡muchas gracias!'),
              tile('hm4a_d1', '行[い]きたくないです。', 'いきたくないです。', 'ikitakunai desu.', 'desire', 'I don’t want to go', 'no quiero ir', 'いきたくないです。'),
            ],
            acceptedTileSequences: [['hm4a_1', 'hm4a_2', 'hm4a_3', 'hm4a_4']],
            rapportDelta: 2,
            culturalNote: {
              en: '誘[さそ]ってくれてありがとうございます (“Thank you for inviting me”) instantly endears you to any Japanese group.',
              es: '誘[さそ]ってくれてありがとうございます (“Muchas gracias por invitarme”) te gana el cariño de cualquier grupo japonés al instante.',
            },
            nextNodeId: 'hm_end_gold',
          },
          {
            id: 'hm_n4_ramen_tea',
            intent: {
              en: 'Thank him warmly, but say you’re a bit tired and will chill over tea',
              es: 'Agradecerle con calidez, pero decir que estás algo cansado y te quedas tomando té',
            },
            tone: 'polite',
            jp: {
              ruby: 'ありがとうございます！きょうは 少[すこ]し 疲[つか]れたので、ここで ゆっくり しますね。',
              kana: 'ありがとうございます！きょうは すこし つかれたので、ここで ゆっくり しますね。',
              romaji: 'Arigatou gozaimasu! Kyou wa sukoshi tsukareta node, koko de yukkuri shimasu ne.',
              tts: 'ありがとうございます！きょうはすこしつかれたので、ここでゆっくりしますね。',
            },
            translation: {
              en: 'Thank you so much! I’m a little tired today, so I’ll take it easy here.',
              es: '¡Muchas gracias! Hoy estoy un poco cansado, así que me quedo descansando aquí.',
            },
            tiles: [
              tile('hm4b_1', 'ありがとうございます！', 'ありがとうございます！', 'arigatou gozaimasu!', 'expr', 'thank you!', '¡muchas gracias!'),
              tile('hm4b_2', 'きょうは 少[すこ]し', 'きょうは すこし', 'kyou wa sukoshi', 'time', 'today a little', 'hoy un poco', 'きょうはすこし'),
              tile('hm4b_3', '疲[つか]れたので、', 'つかれたので、', 'tsukareta node,', 'verb', 'because I’m tired', 'como estoy cansado', 'つかれたので、'),
              tile('hm4b_4', 'ここで ゆっくり しますね。', 'ここで ゆっくり しますね。', 'koko de yukkuri shimasu ne.', 'verb', 'I’ll relax here', 'descanso aquí'),
              tile('hm4b_d1', 'ここを', 'ここを', 'koko o', 'particle', 'wrong particle', 'partícula incorrecta'),
            ],
            acceptedTileSequences: [['hm4b_1', 'hm4b_2', 'hm4b_3', 'hm4b_4']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Giving a gentle personal reason (少[すこ]し疲[つか]れたので) lets you decline gracefully while keeping the friendship warm.',
              es: 'Dar un motivo personal suave (少[すこ]し疲[つか]れたので) te permite decir que no con elegancia manteniendo la buena onda.',
            },
            nextNodeId: 'hm_end_silver',
          },
          {
            id: 'hm_n4_ramen_blunt',
            intent: {
              en: 'Say bluntly: “No, I’m not going today.”',
              es: 'Responder tajante: “No, hoy no voy.”',
            },
            tone: 'direct',
            jp: {
              ruby: 'いいえ、きょうは 行[い]きません。',
              kana: 'いいえ、きょうは いきません。',
              romaji: 'Iie, kyou wa ikimasen.',
              tts: 'いいえ、きょうはいきません。',
            },
            translation: {
              en: 'No, I won’t go today.',
              es: 'No, hoy no voy.',
            },
            tiles: [
              tile('hm4c_1', 'いいえ、', 'いいえ、', 'iie,', 'expr', 'no', 'no'),
              tile('hm4c_2', 'きょうは', 'きょうは', 'kyou wa', 'time', 'today', 'hoy'),
              tile('hm4c_3', '行[い]きません。', 'いきません。', 'ikimasen.', 'verb', 'I won’t go (blunt)', 'no voy (seco)', 'いきません。'),
              tile('hm4c_d1', '行[い]きたいです。', 'いきたいです。', 'ikitai desu.', 'desire', 'I want to go', 'quiero ir', 'いきたいです。'),
              tile('hm4c_d2', 'ありがとう', 'ありがとう', 'arigatou', 'expr', 'thanks', 'gracias'),
            ],
            acceptedTileSequences: [['hm4c_1', 'hm4c_2', 'hm4c_3']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Flat いいえ、行[い]きません sounds harsher in Japanese than in English—always cushion a decline with ありがとうございます first.',
              es: 'Un seco いいえ、行[い]きません suena mucho más duro en japonés que en español: conviene suavizarlo siempre con un ありがとうございます antes.',
            },
            nextNodeId: 'hm_end_detour',
          },
        ],
      },

      hm_n4_tea_chat: {
        id: 'hm_n4_tea_chat',
        stepNumber: 4,
        npcMood: 'warm',
        stageDirection: {
          en: 'Other guests begin gathering their jackets for late-night ramen while Daiki pours a fresh splash of roasted tea.',
          es: 'Otros huéspedes empiezan a buscar sus abrigos para salir a comer ramen mientras Daiki sirve un poco más de té tostado.',
        },
        npcLine: {
          ruby: 'そろそろ みんな 夜[よる]ごはんに 出[で]かけるみたいです。もう少し ここで ゆっくり 話[はな]しますか。',
          kana: 'そろそろ みんな よるごはんに でかけるみたいです。もうすこし ここで ゆっくり はなしますか。',
          romaji: 'Sorosoro minna yorugohan ni dekakeru mitai desu. Mou sukoshi koko de yukkuri hanashimasu ka.',
          tts: 'そろそろみんなよるごはんにでかけるみたいです。もうすこしここでゆっくりはなしますか。',
        },
        npcTranslation: {
          en: 'Looks like everyone is about to head out for dinner. Want to stay and chat a bit more here?',
          es: 'Parece que todos están por salir a cenar. ¿Nos quedamos charlando un rato más tranquilos aquí?',
        },
        prompt: {
          en: 'One last turn to shape your night at the guesthouse! What do you say?',
          es: '¡Última decisión de la noche en el hostel! ¿Qué respondes?',
        },
        choices: [
          {
            id: 'hm_n4_tea_spots',
            intent: {
              en: 'Say yes warmly and ask for his favorite hidden Tokyo spots',
              es: 'Decir que sí con entusiasmo y pedirle sus rincones secretos de Tokio',
            },
            tone: 'warm',
            jp: {
              ruby: 'はい、ぜひ！だいきさんの おすすめの 東京[とうきょう]スポットを 教[おし]えて ください。',
              kana: 'はい、ぜひ！だいきさんの おすすめの とうきょうスポットを おしえて ください。',
              romaji: 'Hai, zehi! Daiki-san no osusume no Toukyou supotto o oshiete kudasai.',
              tts: 'はい、ぜひ！だいきさんのおすすめのとうきょうスポットをおしえてください。',
            },
            translation: {
              en: 'Yes, definitely! Please tell me your favorite Tokyo spots, Daiki.',
              es: '¡Sí, por supuesto! Cuéntame tus lugares recomendados en Tokio, Daiki.',
            },
            tiles: [
              tile('hm4d_1', 'はい、ぜひ！', 'はい、ぜひ！', 'hai, zehi!', 'expr', 'yes, definitely!', '¡sí, claro!'),
              tile('hm4d_2', 'だいきさんの おすすめの', 'だいきさんの おすすめの', 'Daiki-san no osusume no', 'noun', 'Daiki’s recommended', 'tus recomendados, Daiki'),
              tile('hm4d_3', '東京[とうきょう]スポットを', 'とうきょうスポットを', 'Toukyou supotto o', 'noun', 'Tokyo spots', 'lugares de Tokio', 'とうきょうスポットを'),
              tile('hm4d_4', '教[おし]えて ください。', 'おしえて ください。', 'oshiete kudasai.', 'verb', 'please tell me', 'cuéntame por favor', 'おしえてください。'),
              tile('hm4d_d1', '見[み]て ください。', 'みて ください。', 'mite kudasai.', 'verb', 'please look', 'mira por favor', 'みてください。'),
            ],
            acceptedTileSequences: [['hm4d_1', 'hm4d_2', 'hm4d_3', 'hm4d_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Asking someone to share their local favorites (おすすめを教[おし]えてください) is a foolproof way to spark a memorable 1-on-1 chat.',
              es: 'Pedirle a alguien que comparta sus favoritos locales (おすすめを教[おし]えてください) es una forma infalible de lograr una charla inolvidable.',
            },
            nextNodeId: 'hm_end_silver',
          },
          {
            id: 'hm_n4_tea_join_group',
            intent: {
              en: 'Ask playfully if you can tag along for late-night ramen with the group too!',
              es: 'Preguntar con buena onda si puedes sumarte también al ramen con el grupo',
            },
            tone: 'playful',
            jp: {
              ruby: 'あ、よかったら わたしも みなさんと ラーメンに 行[い]っても いいですか。',
              kana: 'あ、よかったら わたしも みなさんと ラーメンに いっても いいですか。',
              romaji: 'A, yokattara watashi mo minasan to raamen ni ittemo ii desu ka.',
              tts: 'あ、よかったらわたしもみなさんとラーメンにいってもいいですか。',
            },
            translation: {
              en: 'Oh, if it’s okay, could I come along for ramen with everyone too?',
              es: 'Ah, si no molesta, ¿puedo ir yo también a comer ramen con todos?',
            },
            tiles: [
              tile('hm4e_1', 'あ、よかったら', 'あ、よかったら', 'a, yokattara', 'expr', 'oh, if it’s okay', 'ah, si se puede'),
              tile('hm4e_2', 'わたしも みなさんと', 'わたしも みなさんと', 'watashi mo minasan to', 'noun', 'me too with everyone', 'yo también con todos'),
              tile('hm4e_3', 'ラーメンに', 'ラーメンに', 'raamen ni', 'noun', 'for ramen', 'a comer ramen'),
              tile('hm4e_4', '行[い]っても いいですか。', 'いっても いいですか。', 'ittemo ii desu ka.', 'verb', 'may I go?', '¿puedo ir?', 'いってもいいですか。'),
              tile('hm4e_d1', '行[い]きますか。', 'いきますか。', 'ikimasu ka.', 'verb', 'do you go?', '¿vas?', 'いきますか。'),
            ],
            acceptedTileSequences: [['hm4e_1', 'hm4e_2', 'hm4e_3', 'hm4e_4']],
            rapportDelta: 2,
            culturalNote: {
              en: 'よかったら わたしも 〜ても いいですか is the warmest, most polite way to ask to join a group outing in Japan.',
              es: 'よかったら わたしも 〜ても いいですか es la forma más cálida y educada de pedir sumarte a una salida grupal en Japón.',
            },
            nextNodeId: 'hm_end_gold',
          },
          {
            id: 'hm_n4_tea_close',
            intent: {
              en: 'Wrap up briefly without engagement: “Hmm, I’m fine.”',
              es: 'Responder seco y sin sumarte: “Mmm, estoy bien así.”',
            },
            tone: 'direct',
            jp: {
              ruby: 'うーん、大丈夫[だいじょうぶ]です。',
              kana: 'うーん、だいじょうぶです。',
              romaji: 'Uun, daijoubu desu.',
              tts: 'うーん、だいじょうぶです。',
            },
            translation: {
              en: 'Hmm, I’m fine.',
              es: 'Mmm, estoy bien así.',
            },
            tiles: [
              tile('hm4f_1', 'うーん、', 'うーん、', 'uun,', 'expr', 'hmm', 'mmm'),
              tile('hm4f_2', '大丈夫[だいじょうぶ]', 'だいじょうぶ', 'daijoubu', 'adj', 'fine / okay', 'bien / suficiente', 'だいじょうぶ'),
              tile('hm4f_3', 'です。', 'です。', 'desu.', 'expr', 'is (polite)', 'es (cortés)'),
              tile('hm4f_d1', 'ぜひ！', 'ぜひ！', 'zehi!', 'expr', 'definitely!', '¡por supuesto!'),
              tile('hm4f_d2', 'お願[ねが]いします。', 'おねがいします。', 'onegaishimasu.', 'expr', 'please', 'por favor', 'おねがいします。'),
            ],
            acceptedTileSequences: [['hm4f_1', 'hm4f_2', 'hm4f_3']],
            rapportDelta: -1,
            culturalNote: {
              en: '大丈夫[だいじょうぶ]です works as a polite “no thanks,” but without a warm closing it brings the lounge conversation to an early stop.',
              es: '大丈夫[だいじょうぶ]です funciona como un “no, gracias” educado, pero sin un cierre cálido da por terminada la charla enseguida.',
            },
            nextNodeId: 'hm_end_detour',
          },
        ],
      },
    },
    endings: {
      hm_end_gold: {
        id: 'hm_end_gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Asakusa Late-Night Ramen Crew!',
          es: '¡Salida nocturna de ramen en Asakusa!',
        },
        stampLabel: {
          en: 'Instant Travel Crew',
          es: 'Grupo de viaje',
        },
        closingLine: {
          ruby: 'もちろん！みんな、新[あたら]しい 友[とも]だちも 一緒[いっしょ]に 行[い]くよ！さあ、行[い]こう！',
          kana: 'もちろん！みんな、あたらしい ともだちも いっしょに いくよ！さあ、いこう！',
          romaji: 'Mochiron! Minna, atarashii tomodachi mo issho ni iku yo! Saa, ikou!',
          tts: 'もちろん！みんな、あたらしいともだちもいっしょにいくよ！さあ、いこう！',
        },
        closingTranslation: {
          en: 'Of course! Hey everyone, our new friend is coming with us too! Come on, let’s go!',
          es: '¡Claro que sí! ¡Chicos, nuestro nuevo amigo también viene con nosotros! ¡Vamos!',
        },
        summary: {
          en: 'You kept the conversation lively with natural aizuchi and genuine curiosity. Moments later, you’re walking down lantern-lit Asakusa alleys with Daiki and an instant crew of new friends for steaming bowls of ramen.',
          es: 'Mantuviste la charla viva con aizuchi natural y curiosidad genuina. Minutos después caminan juntos por los callejones iluminados de Asakusa rumbo a unos platos humeantes de ramen.',
        },
        culturalTakeaway: {
          en: 'Warm aizuchi (そうなんですか！) plus bouncing questions back makes Japanese group conversations light up effortlessly.',
          es: 'El aizuchi cálido (そうなんですか！) sumado a devolver preguntas hace que las charlas en grupo en Japón cobren vida al instante.',
        },
        xpReward: 120,
      },
      hm_end_silver: {
        id: 'hm_end_silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Late-Night Green Tea Exchange',
          es: 'Charla nocturna con té verde',
        },
        stampLabel: {
          en: 'Lounge Friend',
          es: 'Amigo del hostel',
        },
        closingLine: {
          ruby: 'いいね！じゃあ、浅草[あさくさ]の 穴場[あなば]カフェと レコード屋[や]さんを 地図[ちず]に 書[か]いて あげるよ！',
          kana: 'いいね！じゃあ、あさくさの あなばカフェと レコードやさんを ちずに かいて あげるよ！',
          romaji: 'Ii ne! Jaa, Asakusa no anaba kafe to rekoodo-yasan o chizu ni kaite ageru yo!',
          tts: 'いいね！じゃあ、あさくさのあなばカフェとレコードやさんをちずにかいてあげるよ！',
        },
        closingTranslation: {
          en: 'Awesome! Then let me mark my favorite hidden Asakusa cafés and record shops on your map!',
          es: '¡Genial! ¡Entonces te marco en el mapa mis cafeterías escondidas y disquerías favoritas de Asakusa!',
        },
        summary: {
          en: 'You and Daiki enjoy a cozy 1-on-1 cultural exchange over hot roasted green tea, trading stories about Tokyo, Osaka, and music late into the evening.',
          es: 'Daiki y tú disfrutan una charla mano a mano con té verde tostado, compartiendo historias de Tokio, Osaka y música hasta bien entrada la noche.',
        },
        culturalTakeaway: {
          en: 'You never have to force big group outings to make real friends in Japan—warm, attentive 1-on-1 tea chats go deep fast.',
          es: 'No hace falta sumarte siempre a salidas grandes para hacer amigos en Japón: una charla tranquila mano a mano con un té conecta muchísimo.',
        },
        xpReward: 85,
      },
      hm_end_detour: {
        id: 'hm_end_detour',
        tier: 'detour',
        npcMood: 'neutral',
        title: {
          en: 'Quiet Early Goodnight',
          es: 'Buenas noches temprano',
        },
        stampLabel: {
          en: 'Aizuchi Tip',
          es: 'Clave del aizuchi',
        },
        closingLine: {
          ruby: 'そっか、長旅[ながたび]で 疲[つか]れたよね。ゆっくり 休[やす]んでね！また 明日[あした]！',
          kana: 'そっか、ながたびで つかれたよね。ゆっくり やすんでね！また あした！',
          romaji: 'Sokka, nagatabi de tsukareta yo ne. Yukkuri yasunde ne! Mata ashita!',
          tts: 'そっか、ながたびでつかれたよね。ゆっくりやすんでね！またあした！',
        },
        closingTranslation: {
          en: 'Gotcha, you must be tired from the long trip. Get plenty of rest! See you tomorrow!',
          es: 'Claro, seguro estás cansado del viaje largo. ¡Descansa bien! ¡Nos vemos mañana!',
        },
        summary: {
          en: 'Daiki smiles kindly and heads out with the group while the lounge grows quiet. One-sided short answers made it tough for the conversation to catch fire.',
          es: 'Daiki sonríe con amabilidad y sale con el grupo mientras la sala queda en silencio. Las respuestas demasiado cortas hicieron difícil que la charla tomara ritmo.',
        },
        culturalTakeaway: {
          en: 'Japanese conversations thrive on 相槌[あいづち] (aizuchi)—warm reactions like そうなんですか！ or いいですね！—plus tossing a question back so both sides share the mic.',
          es: 'Las charlas en japonés fluyen mucho mejor con el 相槌[あいづち] (aizuchi) —reacciones cálidas como そうなんですか！ o いいですね！— y devolviendo preguntas para que la conversación sea de ida y vuelta.',
        },
        xpReward: 50,
      },
    },
    keyPhrases: [
      {
        id: 'hm_kp_1',
        jp: {
          ruby: 'アルゼンチンから 来[き]ました。よろしく お願[ねが]いします！',
          kana: 'アルゼンチンから きました。よろしく おねがいします！',
          romaji: 'Aruzenchin kara kimashita. Yoroshiku onegaishimasu!',
          tts: 'アルゼンチンからきました。よろしくおねがいします！',
        },
        meaning: {
          en: 'I came from Argentina. Nice to meet you!',
          es: 'Vine desde Argentina. ¡Mucho gusto!',
        },
        note: {
          en: 'Warm, confident traveler intro that almost always sparks excited follow-up questions.',
          es: 'Presentación cálida y natural que casi siempre despierta curiosidad y buenas preguntas.',
        },
      },
      {
        id: 'hm_kp_2',
        jp: {
          ruby: 'そうなんですか！どんな 音楽[おんがく]を よく 聴[き]くんですか。',
          kana: 'そうなんですか！どんな おんがくを よく きくんですか。',
          romaji: 'Sou nan desu ka! Donna ongaku o yoku kikun desu ka.',
          tts: 'そうなんですか！どんなおんがくをよくきくんですか。',
        },
        meaning: {
          en: 'Really?! What kind of music do you usually listen to?',
          es: '¡En serio! ¿Qué tipo de música sueles escuchar?',
        },
        note: {
          en: 'Classic aizuchi (そうなんですか！) + curious follow-up to keep chats flowing two ways.',
          es: 'Aizuchi clásico (そうなんですか！) más una pregunta curiosa para mantener el ida y vuelta.',
        },
      },
      {
        id: 'hm_kp_3',
        jp: {
          ruby: 'ぜひ 行[い]きたいです！誘[さそ]って くれて ありがとうございます！',
          kana: 'ぜひ いきたいです！さそって くれて ありがとうございます！',
          romaji: 'Zehi ikitai desu! Sasotte kurete arigatou gozaimasu!',
          tts: 'ぜひいきたいです！さそってくれてありがとうございます！',
        },
        meaning: {
          en: 'I’d definitely love to go! Thank you for inviting me!',
          es: '¡Me encantaría ir! ¡Muchas gracias por invitarme!',
        },
        note: {
          en: 'Warm, appreciative way to jump into a spontaneous hostel outing.',
          es: 'Forma cálida y agradecida de sumarte a una salida espontánea de hostel.',
        },
      },
      {
        id: 'hm_kp_4',
        jp: {
          ruby: 'おすすめの お店[みせ]は どこですか。',
          kana: 'おすすめの おみせは どこですか。',
          romaji: 'Osusume no omise wa doko desu ka.',
          tts: 'おすすめのおみせはどこですか。',
        },
        meaning: {
          en: 'Where is a shop you recommend?',
          es: '¿Cuál es un local que recomiendes?',
        },
        note: {
          en: 'Instant conversation starter with any local foodie or traveler.',
          es: 'Excelente forma de iniciar una charla con cualquier amante de la comida o viajero local.',
        },
      },
    ],
  },
];
