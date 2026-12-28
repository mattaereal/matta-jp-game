import type { EncounterScenario } from '../../types/encounters';

export const TRANSIT_SCENARIOS: EncounterScenario[] = [
  // =========================================================================
  // SCENARIO 1: Airplane Seatmate (Golden Hour Flight to Tokyo)
  // =========================================================================
  {
    id: 'airplane-seatmate',
    order: 1,
    category: 'transit',
    difficulty: 'survival',
    title: {
      en: 'Golden Hour Above the Clouds',
      es: 'Atardecer sobre las nubes',
    },
    titleJp: {
      ruby: '機内[きない]の 隣[となり]の 席[せき]',
      kana: 'きないの となりの せき',
      romaji: 'Kinai no tonari no seki',
    },
    tagline: {
      en: 'Break the ice with your Japanese seatmate on the final stretch into Tokyo.',
      es: 'Inicia una charla con tu compañera de asiento japonesa en el tramo final del vuelo a Tokio.',
    },
    location: {
      en: 'Flight to Tokyo · Row 24',
      es: 'Vuelo a Tokio · Fila 24',
    },
    timeOfDay: {
      en: 'Sunset · 2 Hours Before Landing',
      es: 'Atardecer · 2 horas antes de aterrizar',
    },
    backgroundUrl: 'art/scene-airplane-cabin.jpg',
    npc: {
      name: 'Yuki',
      nameJp: {
        ruby: 'ゆき',
        kana: 'ゆき',
        romaji: 'Yuki',
      },
      role: {
        en: 'Tokyo local returning from abroad',
        es: 'Joven de Tokio volviendo de un viaje',
      },
      voice: 'female',
      avatarEmoji: '✈️',
      accentColor: '#C96A3B',
    },
    startNodeId: 's1-n1',
    nodes: {
      's1-n1': {
        id: 's1-n1',
        stepNumber: 1,
        npcMood: 'neutral',
        stageDirection: {
          en: 'Amber sunset light pours through your window. Yuki sits in the aisle seat with a Tokyo magazine on her lap, eyes lightly resting.',
          es: 'La luz dorada del atardecer entra por tu ventana. Yuki está en el asiento del pasillo con una revista de Tokio sobre las piernas, descansando con los ojos semicerrados.',
        },
        npcLine: {
          ruby: 'ふう…もうすぐ 日本[にほん]ですね。',
          kana: 'ふう…もうすぐ にほんですね。',
          romaji: 'Fuu... mou sugu Nihon desu ne.',
          tts: 'ふう、もうすぐ 日本ですね。',
        },
        npcTranslation: {
          en: 'Phew… almost back in Japan.',
          es: 'Uf… ya casi llegamos a Japón.',
        },
        prompt: {
          en: 'How do you open the conversation with your seatmate?',
          es: '¿Cómo inicias la conversación con tu compañera de asiento?',
        },
        choices: [
          {
            id: 's1-n1-c1',
            intent: {
              en: 'Break the ice warmly about the sunset view',
              es: 'Iniciar la charla con calidez comentando el atardecer',
            },
            tone: 'warm',
            jp: {
              ruby: 'すみません、空[そら]が とても きれいですね。',
              kana: 'すみません、そらが とても きれいですね。',
              romaji: 'Sumimasen, sora ga totemo kirei desu ne.',
              tts: 'すみません、そらが とても きれいですね。',
            },
            translation: {
              en: 'Excuse me—the sky is so gorgeous, isn’t it?',
              es: 'Disculpa, el cielo está hermoso, ¿verdad?',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpa' },
              },
              {
                id: 'sora',
                jp: { ruby: '空[そら]', kana: 'そら', romaji: 'sora' },
                role: 'noun',
                gloss: { en: 'sky', es: 'cielo' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject (ga)', es: 'sujeto (ga)' },
              },
              {
                id: 'totemo',
                jp: { ruby: 'とても', kana: 'とても', romaji: 'totemo' },
                role: 'adj',
                gloss: { en: 'very', es: 'muy' },
              },
              {
                id: 'kireidesune',
                jp: { ruby: 'きれいですね', kana: 'きれいですね', romaji: 'kirei desu ne' },
                role: 'adj',
                gloss: { en: 'is pretty, right?', es: 'es lindo, ¿no?' },
              },
              {
                id: 'o-dist',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
              {
                id: 'desuka-dist',
                jp: { ruby: 'きれいですか', kana: 'きれいですか', romaji: 'kirei desu ka' },
                role: 'adj',
                gloss: { en: 'is it pretty?', es: '¿es lindo?' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'sora', 'ga', 'totemo', 'kireidesune']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Leading with すみません and sharing a gentle observation with ね invites warmth without putting pressure on a stranger.',
              es: 'Empezar con すみません y compartir un comentario suave con ね abre la charla con calidez sin incomodar a un desconocido.',
            },
            nextNodeId: 's1-n2-origin',
          },
          {
            id: 's1-n1-c2',
            intent: {
              en: 'Politely ask to slip past to the aisle',
              es: 'Pedir permiso con cortesía para pasar al pasillo',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、ちょっと 通[とお]っても いいですか。',
              kana: 'すみません、ちょっと とおっても いいですか。',
              romaji: 'Sumimasen, chotto tootte mo ii desu ka.',
              tts: 'すみません、ちょっと とおっても いいですか。',
            },
            translation: {
              en: 'Excuse me, may I slip past for a moment?',
              es: 'Disculpa, ¿puedo pasar un momentito?',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpa' },
              },
              {
                id: 'chotto',
                jp: { ruby: 'ちょっと', kana: 'ちょっと', romaji: 'chotto' },
                role: 'expr',
                gloss: { en: 'just a moment', es: 'un momentito' },
              },
              {
                id: 'toottemo',
                jp: { ruby: '通[とお]っても', kana: 'とおっても', romaji: 'tootte mo' },
                role: 'verb',
                gloss: { en: 'pass through', es: 'pasar' },
              },
              {
                id: 'iidesuka',
                jp: { ruby: 'いいですか', kana: 'いいですか', romaji: 'ii desu ka' },
                role: 'expr',
                gloss: { en: 'is it okay?', es: '¿está bien?' },
              },
              {
                id: 'toorimasu-dist',
                jp: { ruby: '通[とお]ります', kana: 'とおります', romaji: 'toorimasu' },
                role: 'verb',
                gloss: { en: 'I pass (direct)', es: 'paso (directo)' },
              },
              {
                id: 'kudasai-dist',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'please give', es: 'por favor' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'chotto', 'toottemo', 'iidesuka']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Adding ちょっと before 〜てもいいですか softens any physical request on planes and trains in Japan.',
              es: 'Agregar ちょっと antes de 〜てもいいですか suaviza muchísimo cualquier pedido para pasar en aviones o trenes en Japón.',
            },
            nextNodeId: 's1-n2-origin',
          },
          {
            id: 's1-n1-c3',
            intent: {
              en: 'Tap her arm abruptly to ask how long until Tokyo',
              es: 'Tocarle el brazo de golpe para preguntar cuánto falta',
            },
            tone: 'direct',
            jp: {
              ruby: 'ねえ、東京[とうきょう]まで あと 何時間[なんじかん]？',
              kana: 'ねえ、とうきょうまで あと なんじかん？',
              romaji: 'Nee, Toukyou made ato nanjikan?',
              tts: 'ねえ、とうきょうまで あと なんじかん？',
            },
            translation: {
              en: 'Hey, how many hours left to Tokyo?',
              es: 'Oye, ¿cuántas horas faltan para Tokio?',
            },
            tiles: [
              {
                id: 'nee',
                jp: { ruby: 'ねえ', kana: 'ねえ', romaji: 'nee' },
                role: 'expr',
                gloss: { en: 'hey (casual)', es: 'oye (informal)' },
              },
              {
                id: 'toukyou',
                jp: { ruby: '東京[とうきょう]', kana: 'とうきょう', romaji: 'Toukyou' },
                role: 'noun',
                gloss: { en: 'Tokyo', es: 'Tokio' },
              },
              {
                id: 'made',
                jp: { ruby: 'まで', kana: 'まで', romaji: 'made' },
                role: 'particle',
                gloss: { en: 'until / to', es: 'hasta' },
              },
              {
                id: 'ato',
                jp: { ruby: 'あと', kana: 'あと', romaji: 'ato' },
                role: 'time',
                gloss: { en: 'remaining', es: 'faltan' },
              },
              {
                id: 'nanjikan',
                jp: { ruby: '何時間[なんじかん]', kana: 'なんじかん', romaji: 'nanjikan' },
                role: 'time',
                gloss: { en: 'how many hours', es: 'cuántas horas' },
              },
              {
                id: 'kara-dist',
                jp: { ruby: 'から', kana: 'から', romaji: 'kara' },
                role: 'particle',
                gloss: { en: 'from', es: 'desde' },
              },
              {
                id: 'nanji-dist',
                jp: { ruby: '何時[なんじ]', kana: 'なんじ', romaji: 'nanji' },
                role: 'time',
                gloss: { en: 'what time', es: 'qué hora' },
              },
            ],
            acceptedTileSequences: [['nee', 'toukyou', 'made', 'ato', 'nanjikan']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Using ねえ and dropping です with a stranger—especially while they are resting—can feel jarring in Japanese.',
              es: 'Usar ねえ y omitir です con un desconocido —sobre todo si está descansando— suele sonar demasiado brusco en japonés.',
            },
            nextNodeId: 's1-n2-sleepy',
          },
        ],
      },

      's1-n2-origin': {
        id: 's1-n2-origin',
        stepNumber: 2,
        npcMood: 'warm',
        stageDirection: {
          en: 'Yuki smiles warmly and turns toward you as the cabin glows orange. She notices your travel notebook.',
          es: 'Yuki sonríe con calidez y se vuelve hacia ti mientras la cabina se tiñe de naranja. Nota tu cuaderno de viaje.',
        },
        npcLine: {
          ruby: 'あ、はい！もうすぐ 東京[とうきょう]ですね。どちらから 来[き]ましたか。',
          kana: 'あ、はい！もうすぐ とうきょうですね。どちらから きましたか。',
          romaji: 'A, hai! Mou sugu Toukyou desu ne. Dochira kara kimashita ka.',
          tts: 'あ、はい！もうすぐ とうきょうですね。どちらから きましたか。',
        },
        npcTranslation: {
          en: 'Oh, yes! Almost in Tokyo, aren’t we? Where are you coming from?',
          es: '¡Ah, sí! Ya casi llegamos a Tokio, ¿no? ¿De dónde vienes?',
        },
        prompt: {
          en: 'Tell Yuki where you are from or why you are visiting Japan.',
          es: 'Cuéntale a Yuki de dónde vienes o por qué viajas a Japón.',
        },
        choices: [
          {
            id: 's1-n2-origin-c1',
            intent: {
              en: 'Tell her you came from Argentina',
              es: 'Decirle que vienes de Argentina',
            },
            tone: 'warm',
            jp: {
              ruby: 'アルゼンチンから 来[き]ました。',
              kana: 'アルゼンチンから きました。',
              romaji: 'Aruzenchin kara kimashita.',
              tts: 'アルゼンチンから きました。',
            },
            translation: {
              en: 'I came from Argentina.',
              es: 'Vine desde Argentina.',
            },
            tiles: [
              {
                id: 'aruzenchin',
                jp: { ruby: 'アルゼンチン', kana: 'アルゼンチン', romaji: 'Aruzenchin' },
                role: 'noun',
                gloss: { en: 'Argentina', es: 'Argentina' },
              },
              {
                id: 'kara',
                jp: { ruby: 'から', kana: 'から', romaji: 'kara' },
                role: 'particle',
                gloss: { en: 'from', es: 'desde / de' },
              },
              {
                id: 'kimashita',
                jp: { ruby: '来[き]ました', kana: 'きました', romaji: 'kimashita' },
                role: 'verb',
                gloss: { en: 'came', es: 'vine' },
              },
              {
                id: 'made-dist',
                jp: { ruby: 'まで', kana: 'まで', romaji: 'made' },
                role: 'particle',
                gloss: { en: 'until', es: 'hasta' },
              },
              {
                id: 'ikimashita-dist',
                jp: { ruby: '行[い]きました', kana: 'いきました', romaji: 'ikimashita' },
                role: 'verb',
                gloss: { en: 'went', es: 'fui' },
              },
            ],
            acceptedTileSequences: [['aruzenchin', 'kara', 'kimashita']],
            rapportDelta: 2,
            culturalNote: {
              en: '[Place] + から 来[き]ました is the cleanest, most natural way to say where you are from anywhere in Japan.',
              es: '[Lugar] + から 来[き]ました es la forma más natural y clara de decir de dónde vienes en todo Japón.',
            },
            nextNodeId: 's1-n3-recs',
          },
          {
            id: 's1-n2-origin-c2',
            intent: {
              en: 'Say you are visiting for sightseeing and food',
              es: 'Decir que viajas por turismo y gastronomía',
            },
            tone: 'polite',
            jp: {
              ruby: '観光[かんこう]と 食べ物[たべもの]の ために 来[き]ました。',
              kana: 'かんこうと たべものの ために きました。',
              romaji: 'Kankou to tabemono no tame ni kimashita.',
              tts: 'かんこうと たべものの ために きました。',
            },
            translation: {
              en: 'I came for sightseeing and the food.',
              es: 'Vine para hacer turismo y probar la comida.',
            },
            tiles: [
              {
                id: 'kankou',
                jp: { ruby: '観光[かんこう]', kana: 'かんこう', romaji: 'kankou' },
                role: 'noun',
                gloss: { en: 'sightseeing', es: 'turismo' },
              },
              {
                id: 'to',
                jp: { ruby: 'と', kana: 'と', romaji: 'to' },
                role: 'particle',
                gloss: { en: 'and', es: 'y' },
              },
              {
                id: 'tabemono',
                jp: { ruby: '食べ物[たべもの]', kana: 'たべもの', romaji: 'tabemono' },
                role: 'noun',
                gloss: { en: 'food', es: 'comida' },
              },
              {
                id: 'notameni',
                jp: { ruby: 'の ために', kana: 'の ために', romaji: 'no tame ni' },
                role: 'expr',
                gloss: { en: 'for the sake of', es: 'para / por' },
              },
              {
                id: 'kimashita',
                jp: { ruby: '来[き]ました', kana: 'きました', romaji: 'kimashita' },
                role: 'verb',
                gloss: { en: 'came', es: 'vine' },
              },
              {
                id: 'de-dist',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'at / by', es: 'en / por' },
              },
            ],
            acceptedTileSequences: [['kankou', 'to', 'tabemono', 'notameni', 'kimashita']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Japanese locals love hearing that you’re excited about 食[た]べ物[もの] (food)—it almost always unlocks great local tips!',
              es: 'A los japoneses les encanta escuchar que te entusiasma la comida (食[た]べ物[もの]); casi siempre te abre la puerta a recomendaciones buenísimas.',
            },
            nextNodeId: 's1-n3-recs',
          },
          {
            id: 's1-n2-origin-c3',
            intent: {
              en: 'Share that you are studying Japanese',
              es: 'Contarle que estás estudiando japonés',
            },
            tone: 'warm',
            jp: {
              ruby: '日本語[にほんご]を 勉強[べんきょう]して います。',
              kana: 'にほんごを べんきょうして います。',
              romaji: 'Nihongo o benkyou shite imasu.',
              tts: 'にほんごを べんきょうして います。',
            },
            translation: {
              en: 'I’m studying Japanese.',
              es: 'Estoy estudiando japonés.',
            },
            tiles: [
              {
                id: 'nihongo',
                jp: { ruby: '日本語[にほんご]', kana: 'にほんご', romaji: 'Nihongo', tts: '日本語' },
                role: 'noun',
                gloss: { en: 'Japanese language', es: 'idioma japonés' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
              {
                id: 'benkyoushite',
                jp: { ruby: '勉強[べんきょう]して', kana: 'べんきょうして', romaji: 'benkyou shite' },
                role: 'verb',
                gloss: { en: 'studying', es: 'estudiando' },
              },
              {
                id: 'imasu',
                jp: { ruby: 'います', kana: 'います', romaji: 'imasu' },
                role: 'verb',
                gloss: { en: 'am doing', es: 'estoy' },
              },
              {
                id: 'ni-dist',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'to / in (ni)', es: 'a / en (ni)' },
              },
              {
                id: 'shimashita-dist',
                jp: { ruby: 'しました', kana: 'しました', romaji: 'shimashita' },
                role: 'verb',
                gloss: { en: 'did (past)', es: 'hice (pasado)' },
              },
            ],
            acceptedTileSequences: [['nihongo', 'o', 'benkyoushite', 'imasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Mentioning 日本語[にほんご]を勉強[べんきょう]しています signals that you welcome real Japanese conversation at a friendly pace.',
              es: 'Decir 日本語[にほんご]を勉強[べんきょう]しています avisa con naturalidad que te encantaría practicar japonés real a un ritmo amable.',
            },
            nextNodeId: 's1-n3-recs',
          },
        ],
      },

      's1-n2-sleepy': {
        id: 's1-n2-sleepy',
        stepNumber: 2,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Yuki blinks awake, slightly startled, pulling her cabin blanket up to her shoulders.',
          es: 'Yuki parpadea un poco sobresaltada y se acomoda la manta del avión sobre los hombros.',
        },
        npcLine: {
          ruby: 'あ…えっと、あと 二時間[にじかん]ぐらいです。',
          kana: 'あ…えっと、あと にじかんぐらいです。',
          romaji: 'A... etto, ato nijikan gurai desu.',
          tts: 'あ、えっと、あと にじかんぐらいです。',
        },
        npcTranslation: {
          en: 'Oh… um, about two more hours.',
          es: 'Ah… mmm, unas dos horas más.',
        },
        prompt: {
          en: 'She looks a little tired—how do you follow up?',
          es: 'Parece un poco cansada; ¿cómo continúas?',
        },
        choices: [
          {
            id: 's1-n2-sleepy-c1',
            intent: {
              en: 'Apologize warmly and introduce where you came from',
              es: 'Disculparte con calidez y contarle de dónde vienes',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません！アルゼンチンから 来[き]ました。',
              kana: 'すみません！アルゼンチンから きました。',
              romaji: 'Sumimasen! Aruzenchin kara kimashita.',
              tts: 'すみません！アルゼンチンから きました。',
            },
            translation: {
              en: 'I’m sorry! I came all the way from Argentina.',
              es: '¡Perdón! Vine desde Argentina.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'sorry / excuse me', es: 'perdón / disculpa' },
              },
              {
                id: 'aruzenchin',
                jp: { ruby: 'アルゼンチン', kana: 'アルゼンチン', romaji: 'Aruzenchin' },
                role: 'noun',
                gloss: { en: 'Argentina', es: 'Argentina' },
              },
              {
                id: 'kara',
                jp: { ruby: 'から', kana: 'から', romaji: 'kara' },
                role: 'particle',
                gloss: { en: 'from', es: 'desde / de' },
              },
              {
                id: 'kimashita',
                jp: { ruby: '来[き]ました', kana: 'きました', romaji: 'kimashita' },
                role: 'verb',
                gloss: { en: 'came', es: 'vine' },
              },
              {
                id: 'e-dist',
                jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
                role: 'particle',
                gloss: { en: 'toward', es: 'hacia' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'aruzenchin', 'kara', 'kimashita']],
            rapportDelta: 2,
            culturalNote: {
              en: 'A quick, sincere すみません resets the mood immediately—Japanese etiquette values recovery just as much as first impressions.',
              es: 'Un すみません sincero y rápido cambia el clima al instante; en Japón se valora tanto saber corregir el tono como la primera impresión.',
            },
            nextNodeId: 's1-n3-recs',
          },
          {
            id: 's1-n2-sleepy-c2',
            intent: {
              en: 'Skip the apology and ask for Tokyo recommendations right away',
              es: 'Pasar por alto la disculpa y pedirle recomendaciones de Tokio sin rodeos',
            },
            tone: 'direct',
            jp: {
              ruby: '東京[とうきょう]で おすすめの 場所[ばしょ]は どこ？',
              kana: 'とうきょうで おすすめの ばしょは どこ？',
              romaji: 'Toukyou de osusume no basho wa doko?',
              tts: 'とうきょうで おすすめの ばしょは どこ？',
            },
            translation: {
              en: 'Where are the good spots in Tokyo?',
              es: '¿Dónde quedan los mejores lugares de Tokio?',
            },
            tiles: [
              {
                id: 'toukyou',
                jp: { ruby: '東京[とうきょう]', kana: 'とうきょう', romaji: 'Toukyou' },
                role: 'noun',
                gloss: { en: 'Tokyo', es: 'Tokio' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'in (location)', es: 'en (lugar)' },
              },
              {
                id: 'osusume',
                jp: { ruby: 'おすすめの', kana: 'おすすめの', romaji: 'osusume no' },
                role: 'adj',
                gloss: { en: 'recommended', es: 'recomendado' },
              },
              {
                id: 'basho',
                jp: { ruby: '場所[ばしょ]', kana: 'ばしょ', romaji: 'basho' },
                role: 'noun',
                gloss: { en: 'place', es: 'lugar' },
              },
              {
                id: 'wadoko',
                jp: { ruby: 'は どこ', kana: 'は どこ', romaji: 'wa doko', tts: 'わどこ' },
                role: 'expr',
                gloss: { en: 'where is (plain)', es: 'dónde queda (informal)' },
              },
              {
                id: 'desuka-dist',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'expr',
                gloss: { en: 'is it? (polite)', es: '¿es? (cortés)' },
              },
            ],
            acceptedTileSequences: [['toukyou', 'de', 'osusume', 'basho', 'wadoko']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Firing casual questions without です while someone is half-asleep signals that you haven’t noticed their tiredness (空気[くうき]を読[よ]む).',
              es: 'Hacer preguntas informales sin です mientras alguien está medio dormido da la sensación de no captar el clima del momento (空気[くうき]を読[よ]む).',
            },
            nextNodeId: 's1-n3-tired',
          },
        ],
      },

      's1-n3-recs': {
        id: 's1-n3-recs',
        stepNumber: 3,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Yuki’s face lights up! She pulls her little Tokyo notebook from her seat pocket, excited to swap tips.',
          es: '¡A Yuki se le ilumina la cara! Saca su libretita de Tokio del bolsillo del asiento, entusiasmada por pasarte recomendaciones.',
        },
        npcLine: {
          ruby: 'すごいですね！東京[とうきょう]で 一番[いちばん] 何[なに]が したいですか。',
          kana: 'すごいですね！とうきょうで いちばん なにが したいですか。',
          romaji: 'Sugoi desu ne! Toukyou de ichiban nani ga shitai desu ka.',
          tts: 'すごいですね！とうきょうで いちばん なにが したいですか。',
        },
        npcTranslation: {
          en: 'That’s amazing! What do you want to do most in Tokyo?',
          es: '¡Qué increíble! ¿Qué es lo que más quieres hacer en Tokio?',
        },
        prompt: {
          en: 'Swap Tokyo travel ideas with Yuki.',
          es: 'Intercambia ideas y recomendaciones sobre Tokio con Yuki.',
        },
        choices: [
          {
            id: 's1-n3-recs-c1',
            intent: {
              en: 'Ask if she knows a great local ramen shop',
              es: 'Preguntarle si conoce un buen local de ramen',
            },
            tone: 'warm',
            jp: {
              ruby: 'おいしい ラーメン屋[や]さんを 知[し]って いますか。',
              kana: 'おいしい ラーメンやさんを しって いますか。',
              romaji: 'Oishii raamen-ya-san o shitte imasu ka.',
              tts: 'おいしい ラーメンやさんを しって いますか。',
            },
            translation: {
              en: 'Do you know a really good ramen shop?',
              es: '¿Conoces algún local de ramen bien rico?',
            },
            tiles: [
              {
                id: 'oishii',
                jp: { ruby: 'おいしい', kana: 'おいしい', romaji: 'oishii' },
                role: 'adj',
                gloss: { en: 'delicious', es: 'rico / delicioso' },
              },
              {
                id: 'raamenya',
                jp: { ruby: 'ラーメン屋[や]さん', kana: 'ラーメンやさん', romaji: 'raamen-ya-san' },
                role: 'noun',
                gloss: { en: 'ramen shop', es: 'local de ramen' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
              {
                id: 'shitteimasuka',
                jp: { ruby: '知[し]って いますか', kana: 'しって いますか', romaji: 'shitte imasu ka' },
                role: 'verb',
                gloss: { en: 'do you know?', es: '¿conoces?' },
              },
              {
                id: 'ga-dist',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject (ga)', es: 'sujeto (ga)' },
              },
              {
                id: 'shirimasuka-dist',
                jp: { ruby: '知[し]りますか', kana: 'しりますか', romaji: 'shirimasu ka' },
                role: 'verb',
                gloss: { en: 'will know (unnatural)', es: 'saber (poco natural)' },
              },
            ],
            acceptedTileSequences: [['oishii', 'raamenya', 'o', 'shitteimasuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'In Japanese, "Do you know…?" is always 知[し]っていますか (state of knowing), never 知[し]りますか. Adding さん to ラーメン屋[や] sounds warm and local.',
              es: 'En japonés, "¿Conoces...?" siempre usa 知[し]っていますか, nunca 知[し]りますか. Agregar さん a ラーメン屋[や] suena súper cercano y local.',
            },
            nextNodeId: 's1-n4-descent',
          },
          {
            id: 's1-n3-recs-c2',
            intent: {
              en: 'Say you want to explore quiet shrines and cafés',
              es: 'Decir que quieres recorrer santuarios tranquilos y cafés',
            },
            tone: 'polite',
            jp: {
              ruby: '静[しず]かな 神社[じんじゃ]と カフェに 行[い]きたいです。',
              kana: 'しずかな じんじゃと カフェに いきたいです。',
              romaji: 'Shizuka na jinja to kafe ni ikitai desu.',
              tts: 'しずかな じんじゃと カフェに いきたいです。',
            },
            translation: {
              en: 'I’d love to visit quiet shrines and cafés.',
              es: 'Quiero visitar santuarios tranquilos y cafés.',
            },
            tiles: [
              {
                id: 'shizukana',
                jp: { ruby: '静[しず]かな', kana: 'しずかな', romaji: 'shizuka na' },
                role: 'adj',
                gloss: { en: 'quiet', es: 'tranquilo' },
              },
              {
                id: 'jinja',
                jp: { ruby: '神社[じんじゃ]', kana: 'じんじゃ', romaji: 'jinja' },
                role: 'noun',
                gloss: { en: 'shrine', es: 'santuario' },
              },
              {
                id: 'to',
                jp: { ruby: 'と', kana: 'と', romaji: 'to' },
                role: 'particle',
                gloss: { en: 'and', es: 'y' },
              },
              {
                id: 'kafe',
                jp: { ruby: 'カフェ', kana: 'カフェ', romaji: 'kafe' },
                role: 'noun',
                gloss: { en: 'café', es: 'café' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'to (destination)', es: 'a (destino)' },
              },
              {
                id: 'ikitaidesu',
                jp: { ruby: '行[い]きたいです', kana: 'いきたいです', romaji: 'ikitai desu' },
                role: 'desire',
                gloss: { en: 'want to go', es: 'quiero ir' },
              },
              {
                id: 'de-dist',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'at (action)', es: 'en (acción)' },
              },
            ],
            acceptedTileSequences: [['shizukana', 'jinja', 'to', 'kafe', 'ni', 'ikitaidesu']],
            rapportDelta: 1,
            culturalNote: {
              en: '静[しず]か is a な-adjective, so it links to 神社[じんじゃ] with な (静[しず]かな神社[じんじゃ]). Locals appreciate travelers curious about quieter Tokyo neighborhoods.',
              es: '静[しず]か es un adjetivo-な, por eso se une a 神社[じんじゃ] con な (静[しず]かな神社[じんじゃ]). A la gente de Tokio le encanta cuando un viajero busca barrios tranquilos.',
            },
            nextNodeId: 's1-n4-descent',
          },
        ],
      },

      's1-n3-tired': {
        id: 's1-n3-tired',
        stepNumber: 3,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Yuki offers a polite, brief answer while stifling a small yawn and glancing toward her eye mask.',
          es: 'Yuki responde con cortesía pero brevemente, disimulando un bostezo mientras mira su antifaz para dormir.',
        },
        npcLine: {
          ruby: 'うーん、渋谷[しぶや]とか 浅草[あさくさ]が 有名[ゆうめい]ですよ…ちょっと 眠[ねむ]くて。',
          kana: 'うーん、しぶやとか あさくさが ゆうめいですよ…ちょっと ねむくて。',
          romaji: 'Uun, Shibuya toka Asakusa ga yuumei desu yo... chotto nemukute.',
          tts: 'うーん、しぶやとか あさくさが ゆうめいですよ、ちょっと ねむくて。',
        },
        npcTranslation: {
          en: 'Hmm, places like Shibuya or Asakusa are famous… I’m just a bit sleepy.',
          es: 'Mmm, lugares como Shibuya o Asakusa son famosos… es que tengo un poco de sueño.',
        },
        prompt: {
          en: 'Notice her polite hint—how do you respond?',
          es: 'Capta su indirecta amable: ¿cómo respondes?',
        },
        choices: [
          {
            id: 's1-n3-tired-c1',
            intent: {
              en: 'Read the room, apologize kindly, and let her rest',
              es: 'Captar la indirecta, disculparte con amabilidad y dejarla descansar',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、ゆっくり 休[やす]んで ください。',
              kana: 'すみません、ゆっくり やすんで ください。',
              romaji: 'Sumimasen, yukkuri yasunde kudasai.',
              tts: 'すみません、ゆっくり やすんで ください。',
            },
            translation: {
              en: 'I’m sorry—please get some good rest.',
              es: 'Disculpa, por favor descansa tranquila.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'sorry / excuse me', es: 'disculpa' },
              },
              {
                id: 'yukkuri',
                jp: { ruby: 'ゆっくり', kana: 'ゆっくり', romaji: 'yukkuri' },
                role: 'expr',
                gloss: { en: 'leisurely / well', es: 'tranquilamente' },
              },
              {
                id: 'yasunde',
                jp: { ruby: '休[やす]んで', kana: 'やすんで', romaji: 'yasunde' },
                role: 'verb',
                gloss: { en: 'rest (te-form)', es: 'descansa' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'yasumimasu-dist',
                jp: { ruby: '休[やす]みます', kana: 'やすみます', romaji: 'yasumimasu' },
                role: 'verb',
                gloss: { en: 'rest (masu-form)', es: 'descanso' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'yukkuri', 'yasunde', 'kudasai']],
            rapportDelta: 2,
            culturalNote: {
              en: 'ゆっくり休[やす]んでください is a wonderfully gracious phrase—picking up on a gentle cue like ちょっと眠[ねむ]くて earns genuine respect.',
              es: 'ゆっくり休[やす]んでください es una frase sumamente considerada; captar una indirecta amable como ちょっと眠[ねむ]くて genera muchísimo respeto.',
            },
            nextNodeId: 's1-n4-descent',
          },
          {
            id: 's1-n3-tired-c2',
            intent: {
              en: 'Keep pushing for food spots anyway',
              es: 'Seguir insistiendo para que te recomiende dónde comer',
            },
            tone: 'direct',
            jp: {
              ruby: 'じゃあ、おいしい ラーメンの 店[みせ]も 教[おし]えて！',
              kana: 'じゃあ、おいしい ラーメンの みせも おしえて！',
              romaji: 'Jaa, oishii raamen no mise mo oshiete!',
              tts: 'じゃあ、おいしい ラーメンの みせも おしえて！',
            },
            translation: {
              en: 'Then tell me a good ramen place too!',
              es: '¡Entonces dime también un buen lugar de ramen!',
            },
            tiles: [
              {
                id: 'jaa',
                jp: { ruby: 'じゃあ', kana: 'じゃあ', romaji: 'jaa' },
                role: 'expr',
                gloss: { en: 'well then', es: 'entonces' },
              },
              {
                id: 'oishii',
                jp: { ruby: 'おいしい', kana: 'おいしい', romaji: 'oishii' },
                role: 'adj',
                gloss: { en: 'delicious', es: 'rico' },
              },
              {
                id: 'raamenno',
                jp: { ruby: 'ラーメンの', kana: 'ラーメンの', romaji: 'raamen no' },
                role: 'noun',
                gloss: { en: 'ramen’s', es: 'de ramen' },
              },
              {
                id: 'misemo',
                jp: { ruby: '店[みせ]も', kana: 'みせも', romaji: 'mise mo' },
                role: 'noun',
                gloss: { en: 'shop too', es: 'local también' },
              },
              {
                id: 'oshiete',
                jp: { ruby: '教[おし]えて', kana: 'おしえて', romaji: 'oshiete' },
                role: 'verb',
                gloss: { en: 'tell me (plain)', es: 'dime (informal)' },
              },
              {
                id: 'kudasai-dist',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
            ],
            acceptedTileSequences: [['jaa', 'oishii', 'raamenno', 'misemo', 'oshiete']],
            rapportDelta: -1,
            culturalNote: {
              en: 'When someone softens a boundary with ちょっと〜くて…, continuing with a plain request like 教[おし]えて! feels pushy.',
              es: 'Cuando alguien marca un límite suave con ちょっと〜くて…, insistir con un pedido directo como 教[おし]えて! resulta invasivo.',
            },
            nextNodeId: 's1-n4-rest',
          },
        ],
      },

      's1-n4-descent': {
        id: 's1-n4-descent',
        stepNumber: 4,
        npcMood: 'warm',
        stageDirection: {
          en: 'The seatbelt chime rings softly as Tokyo’s shimmering bay lights appear below. Yuki writes a quick note on a napkin and smiles.',
          es: 'Suena la campanita del cinturón mientras brillan abajo las luces de la bahía de Tokio. Yuki anota algo rápido en una servilleta y sonríe.',
        },
        npcLine: {
          ruby: 'もうすぐ 着[つ]きますね！下北沢[しもきたざわ]に おすすめの ラーメン屋[や]さんが ありますよ。はい、メモです！',
          kana: 'もうすぐ つきますね！しもきたざわに おすすめの ラーメンやさんが ありますよ。はい、メモです！',
          romaji: 'Mou sugu tsukimasu ne! Shimokitazawa ni osusume no raamen-ya-san ga arimasu yo. Hai, memo desu!',
          tts: 'もうすぐ つきますね！しもきたざわに おすすめの ラーメンやさんが ありますよ。はい、メモです！',
        },
        npcTranslation: {
          en: 'We’re almost landing! There’s a ramen shop I recommend in Shimokitazawa. Here—I wrote it down for you!',
          es: '¡Ya casi aterrizamos! Hay un local de ramen en Shimokitazawa que te recomiendo muchísimo. ¡Toma, te lo anoté!',
        },
        prompt: {
          en: 'Wrap up warmly before landing in Tokyo.',
          es: 'Despídete con calidez antes de aterrizar en Tokio.',
        },
        choices: [
          {
            id: 's1-n4-descent-c1',
            intent: {
              en: 'Thank her warmly and promise to visit the ramen shop',
              es: 'Agradecerle con entusiasmo y decirle que sin falta vas a ir',
            },
            tone: 'warm',
            jp: {
              ruby: 'ありがとうございます！ぜひ 行[い]って みます！',
              kana: 'ありがとうございます！ぜひ いって みます！',
              romaji: 'Arigatou gozaimasu! Zehi itte mimasu!',
              tts: 'ありがとうございます！ぜひ いって みます！',
            },
            translation: {
              en: 'Thank you so much! I’ll definitely give it a try!',
              es: '¡Muchas gracias! ¡Sin falta voy a ir a probarlo!',
            },
            tiles: [
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとうございます', kana: 'ありがとうございます', romaji: 'arigatou gozaimasu' },
                role: 'expr',
                gloss: { en: 'thank you very much', es: 'muchas gracias' },
              },
              {
                id: 'zehi',
                jp: { ruby: 'ぜひ', kana: 'ぜひ', romaji: 'zehi' },
                role: 'expr',
                gloss: { en: 'by all means / definitely', es: 'sin falta / claro que sí' },
              },
              {
                id: 'itte',
                jp: { ruby: '行[い]って', kana: 'いって', romaji: 'itte' },
                role: 'verb',
                gloss: { en: 'go (te-form)', es: 'ir' },
              },
              {
                id: 'mimasu',
                jp: { ruby: 'みます', kana: 'みます', romaji: 'mimasu' },
                role: 'verb',
                gloss: { en: 'try doing', es: 'voy a probar' },
              },
              {
                id: 'kimasu-dist',
                jp: { ruby: '来[き]ます', kana: 'きます', romaji: 'kimasu' },
                role: 'verb',
                gloss: { en: 'come', es: 'vengo' },
              },
            ],
            acceptedTileSequences: [['arigatou', 'zehi', 'itte', 'mimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'ぜひ 行[い]ってみます ("I’ll definitely try going!") is the gold-standard warm response whenever a Japanese local recommends a spot.',
              es: 'ぜひ 行[い]ってみます ("¡Sin falta voy a ir a probarlo!") es la mejor respuesta cuando alguien en Japón te recomienda un lugar.',
            },
            nextNodeId: 's1-end-gold',
          },
          {
            id: 's1-n4-descent-c2',
            intent: {
              en: 'Give a polite, pleasant farewell before touchdown',
              es: 'Despedirte con cortesía y amabilidad antes del aterrizaje',
            },
            tone: 'polite',
            jp: {
              ruby: 'いろいろ ありがとう ございました！',
              kana: 'いろいろ ありがとう ございました！',
              romaji: 'Iroiro arigatou gozaimashita!',
              tts: 'いろいろ ありがとう ございました！',
            },
            translation: {
              en: 'Thank you so much for everything!',
              es: '¡Muchas gracias por todo!',
            },
            tiles: [
              {
                id: 'iroiro',
                jp: { ruby: 'いろいろ', kana: 'いろいろ', romaji: 'iroiro' },
                role: 'expr',
                gloss: { en: 'for various things', es: 'por todo' },
              },
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとう', kana: 'ありがとう', romaji: 'arigatou' },
                role: 'expr',
                gloss: { en: 'thank you', es: 'gracias' },
              },
              {
                id: 'gozaimashita',
                jp: { ruby: 'ございました', kana: 'ございました', romaji: 'gozaimashita' },
                role: 'expr',
                gloss: { en: 'polite past ending', es: 'cierre cortés pasado' },
              },
              {
                id: 'gozaimasu-dist',
                jp: { ruby: 'ございます', kana: 'ございます', romaji: 'gozaimasu' },
                role: 'expr',
                gloss: { en: 'polite present', es: 'cortés presente' },
              },
            ],
            acceptedTileSequences: [['iroiro', 'arigatou', 'gozaimashita']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Using past-tense ありがとうございました wraps up an entire shared moment—like a flight or meal—with graceful finality.',
              es: 'Usar ありがとうございました en pasado cierra un momento compartido completo —como un vuelo o una comida— con elegancia.',
            },
            nextNodeId: 's1-end-silver',
          },
        ],
      },

      's1-n4-rest': {
        id: 's1-n4-rest',
        stepNumber: 4,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Yuki gently slips her headphones over one ear and reaches for her eye mask, offering a polite half-smile.',
          es: 'Yuki se coloca suavemente los auriculares en un oído y toma su antifaz, dedicándote una media sonrisa cortés.',
        },
        npcLine: {
          ruby: 'ごめんなさい、もう すぐ 着[つ]くので、少し[すこし] 目[め]を 閉[と]じたいです。',
          kana: 'ごめんなさい、もう すぐ つくので、すこし めを とじたいです。',
          romaji: 'Gomen nasai, mou sugu tsuku node, sukoshi me o tojitai desu.',
          tts: 'ごめんなさい、もう すぐ つくので、すこし めを とじたいです。',
        },
        npcTranslation: {
          en: 'I’m sorry, since we’ll be landing soon, I’d like to close my eyes for a bit.',
          es: 'Disculpa, como ya casi aterrizamos, quiero cerrar los ojos un ratito.',
        },
        prompt: {
          en: 'How do you handle the final stretch of the flight?',
          es: '¿Cómo manejas el tramo final del vuelo?',
        },
        choices: [
          {
            id: 's1-n4-rest-c1',
            intent: {
              en: 'Apologize sincerely and give her quiet space',
              es: 'Disculparte sinceramente y darle espacio tranquilo',
            },
            tone: 'polite',
            jp: {
              ruby: 'あ、すみません！どうぞ 休[やす]んで ください。',
              kana: 'あ、すみません！どうぞ やすんで ください。',
              romaji: 'A, sumimasen! Douzo yasunde kudasai.',
              tts: 'あ、すみません！どうぞ やすんで ください。',
            },
            translation: {
              en: 'Oh, I’m sorry! Please go ahead and rest.',
              es: '¡Ah, perdón! Por favor, descansa tranquila.',
            },
            tiles: [
              {
                id: 'a-sumimasen',
                jp: { ruby: 'あ、すみません', kana: 'あ、すみません', romaji: 'a, sumimasen' },
                role: 'expr',
                gloss: { en: 'oh, sorry', es: 'ah, perdón' },
              },
              {
                id: 'douzo',
                jp: { ruby: 'どうぞ', kana: 'どうぞ', romaji: 'douzo' },
                role: 'expr',
                gloss: { en: 'please go ahead', es: 'adelante / por favor' },
              },
              {
                id: 'yasunde',
                jp: { ruby: '休[やす]んで', kana: 'やすんで', romaji: 'yasunde' },
                role: 'verb',
                gloss: { en: 'rest', es: 'descansa' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'nete-dist',
                jp: { ruby: '見[み]て', kana: 'みて', romaji: 'mite' },
                role: 'verb',
                gloss: { en: 'look', es: 'mira' },
              },
            ],
            acceptedTileSequences: [['a-sumimasen', 'douzo', 'yasunde', 'kudasai']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Stepping back gracefully with どうぞ休[やす]んでください saves face for both of you and keeps the landing atmosphere pleasant.',
              es: 'Dar un paso atrás con どうぞ休[やす]んでください cuida la comodidad de ambos y deja un ambiente amable para el aterrizaje.',
            },
            nextNodeId: 's1-end-silver',
          },
          {
            id: 's1-n4-rest-c2',
            intent: {
              en: 'Ask one last rushed question anyway',
              es: 'Hacer una última pregunta apurada de todas formas',
            },
            tone: 'direct',
            jp: {
              ruby: 'あと 一[ひと]つだけ、電車[でんしゃ]は 高い[たかい]？',
              kana: 'あと ひとつだけ、でんしゃは たかい？',
              romaji: 'Ato hitotsu dake, densha wa takai?',
              tts: 'あと ひとつだけ、でんしゃは たかい？',
            },
            translation: {
              en: 'Just one more thing—are the trains expensive?',
              es: 'Solo una cosa más, ¿son caros los trenes?',
            },
            tiles: [
              {
                id: 'ato',
                jp: { ruby: 'あと', kana: 'あと', romaji: 'ato' },
                role: 'expr',
                gloss: { en: 'more / left', es: 'más' },
              },
              {
                id: 'hitotsudake',
                jp: { ruby: '一[ひと]つだけ', kana: 'ひとつだけ', romaji: 'hitotsu dake' },
                role: 'expr',
                gloss: { en: 'just one', es: 'solo una' },
              },
              {
                id: 'denshawa',
                jp: { ruby: '電車[でんしゃ]は', kana: 'でんしゃは', romaji: 'densha wa' },
                role: 'noun',
                gloss: { en: 'trains (topic)', es: 'los trenes' },
              },
              {
                id: 'takai',
                jp: { ruby: '高[たか]い', kana: 'たかい', romaji: 'takai' },
                role: 'adj',
                gloss: { en: 'expensive (plain)', es: 'caros (informal)' },
              },
              {
                id: 'yasui-dist',
                jp: { ruby: '安[やす]い', kana: 'やすい', romaji: 'yasui' },
                role: 'adj',
                gloss: { en: 'cheap', es: 'baratos' },
              },
            ],
            acceptedTileSequences: [['ato', 'hitotsudake', 'denshawa', 'takai']],
            rapportDelta: -1,
            culturalNote: {
              en: 'In Japan, even a polite refusal stays soft—if you keep pressing past it, your seatmate will firmly yet politely end the chat.',
              es: 'En Japón incluso un rechazo claro se dice con suavidad; si sigues insistiendo, la otra persona cerrará la charla de forma educada pero firme.',
            },
            nextNodeId: 's1-end-detour',
          },
        ],
      },
    },
    endings: {
      's1-end-gold': {
        id: 's1-end-gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Sunset Seatmate & Secret Ramen Map',
          es: 'Amistad en las nubes y dato secreto de ramen',
        },
        stampLabel: {
          en: 'Skyline Connection',
          es: 'Conexión en el cielo',
        },
        closingLine: {
          ruby: '楽[たの]しい 時間[じかん]を ありがとう！東京[とうきょう]で いい 旅[たび]を して くださいね！',
          kana: 'たのしい じかんを ありがとう！とうきょうで いい たびを して くださいね！',
          romaji: 'Tanoshii jikan o arigatou! Toukyou de ii tabi o shite kudasai ne!',
          tts: 'たのしい じかんを ありがとう！とうきょうで いい たびを して くださいね！',
        },
        closingTranslation: {
          en: 'Thanks for such a lovely chat! Have an amazing trip in Tokyo!',
          es: '¡Gracias por una charla tan linda! ¡Que tengas un viaje increíble en Tokio!',
        },
        summary: {
          en: 'You broke the ice with genuine warmth and touched down in Tokyo with a hand-drawn Shimokitazawa ramen tip tucked into your passport.',
          es: 'Iniciaste la charla con verdadera calidez y aterrizaste en Tokio con el nombre de un local de ramen en Shimokitazawa anotado a mano junto a tu pasaporte.',
        },
        culturalTakeaway: {
          en: 'Softening openers with すみません and showing curiosity with ね and ぜひ 行[い]ってみます turns brief travel moments into memorable connections.',
          es: 'Suavizar el inicio con すみません y mostrar interés con ね y ぜひ 行[い]ってみます convierte encuentros breves de viaje en recuerdos inolvidables.',
        },
        xpReward: 120,
      },
      's1-end-silver': {
        id: 's1-end-silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Pleasant Flight Companions',
          es: 'Compañeros de vuelo agradables',
        },
        stampLabel: {
          en: 'Polite Traveler',
          es: 'Viajero cortés',
        },
        closingLine: {
          ruby: 'お気[き]を つけて！いい 旅行[りょこう]に なりますように。',
          kana: 'おきを つけて！いい りょこうに なりますように。',
          romaji: 'Oki o tsukete! Ii ryokou ni narimasu you ni.',
          tts: 'おきを つけて！いい りょこうに なりますように。',
        },
        closingTranslation: {
          en: 'Take care! I hope you have a wonderful trip.',
          es: '¡Cuídate mucho! Espero que tengas un excelente viaje.',
        },
        summary: {
          en: 'You kept the cabin atmosphere considerate and comfortable, parting ways at the jet bridge with friendly bows and good wishes.',
          es: 'Mantuviste un ambiente considerado y cómodo en la cabina, despidiéndote en la manga del avión con sonrisas amables y buenos deseos.',
        },
        culturalTakeaway: {
          en: 'Respecting personal space and closing with いろいろ ありがとうございました leaves an effortlessly polite impression in Japan.',
          es: 'Respetar el espacio personal y despedirte con いろいろ ありがとうございました siempre deja una impresión impecable en Japón.',
        },
        xpReward: 90,
      },
      's1-end-detour': {
        id: 's1-end-detour',
        tier: 'detour',
        npcMood: 'hesitant',
        title: {
          en: 'Polite Quiet Zone',
          es: 'Silencio cortés en la cabina',
        },
        stampLabel: {
          en: 'Air-Reading Lesson',
          es: 'Lección de tacto',
        },
        closingLine: {
          ruby: 'すみません、ちょっと 休[やす]みますね。',
          kana: 'すみません、ちょっと やすみますね。',
          romaji: 'Sumimasen, chotto yasumimasu ne.',
          tts: 'すみません、ちょっと やすみますね。',
        },
        closingTranslation: {
          en: 'Excuse me, I’m going to rest for a bit, okay?',
          es: 'Disculpa, voy a descansar un poquito, ¿sí?',
        },
        summary: {
          en: 'Yuki never raised her voice—she simply slipped on her eye mask with a gentle smile. The rest of the descent passes quietly as you reflect on Japanese softness cues.',
          es: 'Yuki nunca levantó la voz: simplemente se puso el antifaz con una sonrisa suave. El resto del descenso pasa en silencio mientras reflexionas sobre las señales sutiles del japonés.',
        },
        culturalTakeaway: {
          en: 'In Japan, ちょっと… is a gentle shield. Starting with すみません and matching the other person’s energy keeps conversations effortless.',
          es: 'En Japón, ちょっと… funciona como una pausa amable para marcar un límite. Empezar con すみません y respetar el ritmo de la otra persona hace que la charla fluya.',
        },
        xpReward: 60,
      },
    },
    keyPhrases: [
      {
        id: 's1-kp-1',
        jp: {
          ruby: 'すみません、ちょっと 通[とお]っても いいですか。',
          kana: 'すみません、ちょっと とおっても いいですか。',
          romaji: 'Sumimasen, chotto tootte mo ii desu ka.',
          tts: 'すみません、ちょっと とおっても いいですか。',
        },
        meaning: {
          en: 'Excuse me, may I slip past for a moment?',
          es: 'Disculpa, ¿puedo pasar un momentito?',
        },
        note: {
          en: 'Essential on airplanes, crowded trains, and narrow ramen counters.',
          es: 'Indispensable en aviones, trenes llenos y barras angostas de ramen.',
        },
      },
      {
        id: 's1-kp-2',
        jp: {
          ruby: 'アルゼンチンから 来[き]ました。',
          kana: 'アルゼンチンから きました。',
          romaji: 'Aruzenchin kara kimashita.',
          tts: 'アルゼンチンから きました。',
        },
        meaning: {
          en: 'I came from Argentina.',
          es: 'Vine desde Argentina.',
        },
        note: {
          en: 'Swap in any country or city before から 来[き]ました to introduce your hometown.',
          es: 'Cambia el país o ciudad antes de から 来[き]ました para decir de dónde vienes.',
        },
      },
      {
        id: 's1-kp-3',
        jp: {
          ruby: 'おいしい ラーメン屋[や]さんを 知[し]って いますか。',
          kana: 'おいしい ラーメンやさんを しって いますか。',
          romaji: 'Oishii raamen-ya-san o shitte imasu ka.',
          tts: 'おいしい ラーメンやさんを しって いますか。',
        },
        meaning: {
          en: 'Do you know a delicious ramen shop?',
          es: '¿Conoces algún buen local de ramen?',
        },
        note: {
          en: 'Use 知[し]っていますか (not 知[し]りますか) to ask locals for insider recommendations.',
          es: 'Usa 知[し]っていますか (no 知[し]りますか) para pedir recomendaciones locales.',
        },
      },
      {
        id: 's1-kp-4',
        jp: {
          ruby: 'ぜひ 行[い]って みます！',
          kana: 'ぜひ いって みます！',
          romaji: 'Zehi itte mimasu!',
          tts: 'ぜひ いって みます！',
        },
        meaning: {
          en: 'I’ll definitely give it a try!',
          es: '¡Sin falta voy a ir a probarlo!',
        },
        note: {
          en: 'て-form + みます means "try doing"—warm and natural after receiving a tip.',
          es: 'Forma て + みます significa "probar hacer algo"; suena muy cálido cuando te dan una recomendación.',
        },
      },
    ],
  },

  // =========================================================================
  // SCENARIO 2: Airport Train & IC Card Counter
  // =========================================================================
  {
    id: 'airport-train-counter',
    order: 2,
    category: 'transit',
    difficulty: 'survival',
    title: {
      en: 'First Train Into Tokyo',
      es: 'El primer tren hacia Tokio',
    },
    titleJp: {
      ruby: '空港[くうこう]の 切符[きっぷ] 売[う]り場[ば]',
      kana: 'くうこうの きっぷ うりば',
      romaji: 'Kuukou no kippu uriba',
      tts: 'くうこうの きっぷ うりば',
    },
    tagline: {
      en: 'Get your IC card or airport express ticket, confirm the platform, and head into the city.',
      es: 'Saca tu tarjeta IC o tu pasaje del expreso, confirma el andén y sal rumbo a la ciudad.',
    },
    location: {
      en: 'Tokyo Airport · JR & Express Counter',
      es: 'Aeropuerto de Tokio · Boletería JR y Expreso',
    },
    timeOfDay: {
      en: 'Early Evening · Just After Customs',
      es: 'Atardecer · Recién saliendo de aduana',
    },
    backgroundUrl: 'art/scene-airport-terminal.jpg',
    npc: {
      name: 'Satō',
      nameJp: {
        ruby: '佐藤[さとう]',
        kana: 'さとう',
        romaji: 'Satou',
      },
      role: {
        en: 'Calm airport rail ticket agent',
        es: 'Agente de boletería JR del aeropuerto',
      },
      voice: 'male',
      avatarEmoji: '🚆',
      accentColor: '#2E5A88',
    },
    startNodeId: 's2-n1',
    nodes: {
      's2-n1': {
        id: 's2-n1',
        stepNumber: 1,
        npcMood: 'neutral',
        stageDirection: {
          en: 'Luggage carts roll past glowing departure boards. Satō greets you calmly from behind the JR express counter.',
          es: 'Los carritos de equipaje pasan frente a los tableros luminosos de salidas. Satō te saluda con calma desde la ventanilla del expreso JR.',
        },
        npcLine: {
          ruby: 'いらっしゃいませ。どちらまで 行[い]かれますか。',
          kana: 'いらっしゃいませ。どちらまで いかれますか。',
          romaji: 'Irasshaimase. Dochira made ikaremasu ka.',
          tts: 'いらっしゃいませ。どちらまで いかれますか。',
        },
        npcTranslation: {
          en: 'Welcome. Where are you traveling to today?',
          es: 'Bienvenido. ¿Hasta dónde viaja hoy?',
        },
        prompt: {
          en: 'Tell the ticket agent where you need to go.',
          es: 'Indícale a Satō adónde necesitas ir.',
        },
        choices: [
          {
            id: 's2-n1-c1',
            intent: {
              en: 'Ask for an express ticket to Shinjuku',
              es: 'Pedir un boleto del tren expreso a Shinjuku',
            },
            tone: 'polite',
            jp: {
              ruby: '新宿[しんじゅく]まで 特急[とっきゅう]の 切符[きっぷ]を お願[ねが]いします。',
              kana: 'しんじゅくまで とっきゅうの きっぷを おねがいします。',
              romaji: 'Shinjuku made tokkyuu no kippu o onegaishimasu.',
              tts: 'しんじゅくまで とっきゅうの きっぷを おねがいします。',
            },
            translation: {
              en: 'An express ticket to Shinjuku, please.',
              es: 'Un boleto de tren expreso hasta Shinjuku, por favor.',
            },
            tiles: [
              {
                id: 'shinjuku',
                jp: { ruby: '新宿[しんじゅく]', kana: 'しんじゅく', romaji: 'Shinjuku' },
                role: 'noun',
                gloss: { en: 'Shinjuku', es: 'Shinjuku' },
              },
              {
                id: 'made',
                jp: { ruby: 'まで', kana: 'まで', romaji: 'made' },
                role: 'particle',
                gloss: { en: 'to / until', es: 'hasta' },
              },
              {
                id: 'tokkyuuno',
                jp: { ruby: '特急[とっきゅう]の', kana: 'とっきゅうの', romaji: 'tokkyuu no' },
                role: 'noun',
                gloss: { en: 'limited express’s', es: 'del expreso' },
              },
              {
                id: 'kippu',
                jp: { ruby: '切符[きっぷ]', kana: 'きっぷ', romaji: 'kippu' },
                role: 'noun',
                gloss: { en: 'ticket', es: 'boleto' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'kara-dist',
                jp: { ruby: 'から', kana: 'から', romaji: 'kara' },
                role: 'particle',
                gloss: { en: 'from', es: 'desde' },
              },
            ],
            acceptedTileSequences: [['shinjuku', 'made', 'tokkyuuno', 'kippu', 'o', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Naming your exact destination with [Station] + まで right away helps Japanese station staff pull up the fastest route in seconds.',
              es: 'Indicar tu destino exacto con [Estación] + まで desde el inicio permite al personal buscar la ruta más rápida en segundos.',
            },
            nextNodeId: 's2-n2-express',
          },
          {
            id: 's2-n1-c2',
            intent: {
              en: 'Say you are going to Shibuya and ask about an IC card',
              es: 'Decir que vas a Shibuya y preguntar por una tarjeta IC',
            },
            tone: 'polite',
            jp: {
              ruby: '渋谷[しぶや]へ 行[い]きたいです。ICカードは ありますか。',
              kana: 'しぶやへ いきたいです。アイシーカードは ありますか。',
              romaji: 'Shibuya e ikitai desu. Aishii kaado wa arimasu ka.',
              tts: '渋谷へ行きたいです。アイシーカードはありますか。',
            },
            translation: {
              en: 'I’d like to go to Shibuya. Do you have IC cards?',
              es: 'Quiero ir a Shibuya. ¿Tienen tarjetas IC?',
            },
            tiles: [
              {
                id: 'shibuya',
                jp: { ruby: '渋谷[しぶや]', kana: 'しぶや', romaji: 'Shibuya' },
                role: 'noun',
                gloss: { en: 'Shibuya', es: 'Shibuya' },
              },
              {
                id: 'e',
                jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
                role: 'particle',
                gloss: { en: 'toward (e)', es: 'hacia (e)' },
              },
              {
                id: 'ikitaidesu',
                jp: { ruby: '行[い]きたいです', kana: 'いきたいです', romaji: 'ikitai desu' },
                role: 'desire',
                gloss: { en: 'want to go', es: 'quiero ir' },
              },
              {
                id: 'iccard',
                jp: { ruby: 'ICカードは', kana: 'アイシーカードは', romaji: 'aishii kaado wa', tts: 'アイシーカードわ' },
                role: 'noun',
                gloss: { en: 'IC card (Suica/Pasmo)', es: 'tarjeta IC (Suica/Pasmo)' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'do you have?', es: '¿tienen?' },
              },
              {
                id: 'imasuka-dist',
                jp: { ruby: 'いますか', kana: 'いますか', romaji: 'imasu ka' },
                role: 'verb',
                gloss: { en: 'exist (animate)', es: 'hay (seres vivos)' },
              },
            ],
            acceptedTileSequences: [['shibuya', 'e', 'ikitaidesu', 'iccard', 'arimasuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'ICカード (Suica or Pasmo) works across Tokyo trains, subways, buses, and even convenience stores—great to ask for at the airport!',
              es: 'La ICカード (Suica o Pasmo) sirve en trenes, subtes, colectivos y hasta tiendas de conveniencia de Tokio; conviene pedirla en el aeropuerto.',
            },
            nextNodeId: 's2-n2-express',
          },
          {
            id: 's2-n1-c3',
            intent: {
              en: 'Give a vague request without naming your station',
              es: 'Hacer un pedido vago sin decir a qué estación vas',
            },
            tone: 'direct',
            jp: {
              ruby: 'すみません、電車[でんしゃ]の 切符[きっぷ]を ください。',
              kana: 'すみません、でんしゃの きっぷを ください。',
              romaji: 'Sumimasen, densha no kippu o kudasai.',
              tts: 'すみません、でんしゃの きっぷを ください。',
            },
            translation: {
              en: 'Excuse me, a train ticket please.',
              es: 'Disculpe, un boleto de tren, por favor.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
              {
                id: 'denshano',
                jp: { ruby: '電車[でんしゃ]の', kana: 'でんしゃの', romaji: 'densha no' },
                role: 'noun',
                gloss: { en: 'train’s', es: 'de tren' },
              },
              {
                id: 'kippu',
                jp: { ruby: '切符[きっぷ]', kana: 'きっぷ', romaji: 'kippu' },
                role: 'noun',
                gloss: { en: 'ticket', es: 'boleto' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'please give me', es: 'deme por favor' },
              },
              {
                id: 'ga-dist',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject (ga)', es: 'sujeto (ga)' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'denshano', 'kippu', 'o', 'kudasai']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Because Japanese train fares depend on exact distance and train class, asking just for "a train ticket" triggers a polite clarification loop.',
              es: 'Como las tarifas de tren en Japón dependen de la distancia y el tipo de tren, pedir solo "un boleto de tren" siempre requiere aclaraciones.',
            },
            nextNodeId: 's2-n2-clarify',
          },
        ],
      },

      's2-n2-express': {
        id: 's2-n2-express',
        stepNumber: 2,
        npcMood: 'warm',
        stageDirection: {
          en: 'Satō nods crisply and taps a clean bilingual route chart showing the airport limited express and regular lines.',
          es: 'Satō asiente con soltura y señala un mapa prolijo que compara el expreso del aeropuerto con las líneas comunes.',
        },
        npcLine: {
          ruby: 'かしこまりました。指定席[していせき]の 特急[とっきゅう]と、普通[ふつう]の 電車[でんしゃ]、どちらに なさいますか。',
          kana: 'かしこまりました。していせきの とっきゅうと、ふつうの でんしゃ、どちらに なさいますか。',
          romaji: 'Kashikomarimashita. Shiteiseki no tokkyuu to, futsuu no densha, dochira ni nasaimasu ka.',
          tts: 'かしこまりました。していせきの とっきゅうと、ふつうの でんしゃ、どちらに なさいますか。',
        },
        npcTranslation: {
          en: 'Certainly. Would you prefer the limited express with a reserved seat, or the regular train?',
          es: 'Con gusto. ¿Prefiere el tren expreso con asiento reservado o el tren común?',
        },
        prompt: {
          en: 'Choose between the reserved-seat express and the regular local train.',
          es: 'Elige entre el expreso con asiento reservado o el tren común.',
        },
        choices: [
          {
            id: 's2-n2-express-c1',
            intent: {
              en: 'Choose a reserved express seat and an IC card',
              es: 'Elegir asiento reservado en el expreso y una tarjeta IC',
            },
            tone: 'polite',
            jp: {
              ruby: '指定席[していせき]と ICカードを お願[ねが]いします。',
              kana: 'していせきと アイシーカードを おねがいします。',
              romaji: 'Shiteiseki to aishii kaado o onegaishimasu.',
              tts: 'していせきと アイシーカードを おねがいします。',
            },
            translation: {
              en: 'A reserved seat and an IC card, please.',
              es: 'Asiento reservado y una tarjeta IC, por favor.',
            },
            tiles: [
              {
                id: 'shiteiseki',
                jp: { ruby: '指定席[していせき]', kana: 'していせき', romaji: 'shiteiseki' },
                role: 'noun',
                gloss: { en: 'reserved seat', es: 'asiento reservado' },
              },
              {
                id: 'to',
                jp: { ruby: 'と', kana: 'と', romaji: 'to' },
                role: 'particle',
                gloss: { en: 'and', es: 'y' },
              },
              {
                id: 'iccard',
                jp: { ruby: 'ICカード', kana: 'アイシーカード', romaji: 'aishii kaado', tts: 'アイシーカード' },
                role: 'noun',
                gloss: { en: 'IC card', es: 'tarjeta IC' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'jiyuuseki-dist',
                jp: { ruby: '自由席[じゆうせき]', kana: 'じゆうせき', romaji: 'jiyuuseki' },
                role: 'noun',
                gloss: { en: 'unreserved seat', es: 'asiento libre' },
              },
            ],
            acceptedTileSequences: [['shiteiseki', 'to', 'iccard', 'o', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: '指定席[していせき] (reserved seat) guarantees luggage space and comfort on airport expresses like the Narita Express—no scrambling after a long flight.',
              es: '指定席[していせき] (asiento reservado) te asegura lugar para tu valija y comodidad en expresos como el Narita Express, ideal después de un vuelo largo.',
            },
            nextNodeId: 's2-n3-platform',
          },
          {
            id: 's2-n2-express-c2',
            intent: {
              en: 'Choose the regular train instead',
              es: 'Optar por el tren común',
            },
            tone: 'polite',
            jp: {
              ruby: '普通[ふつう]の 電車[でんしゃ]に します。',
              kana: 'ふつうの でんしゃに します。',
              romaji: 'Futsuu no densha ni shimasu.',
              tts: 'ふつうの でんしゃに します。',
            },
            translation: {
              en: 'I’ll go with the regular train.',
              es: 'Voy a ir en el tren común.',
            },
            tiles: [
              {
                id: 'futsuuno',
                jp: { ruby: '普通[ふつう]の', kana: 'ふつうの', romaji: 'futsuu no' },
                role: 'adj',
                gloss: { en: 'regular / local', es: 'común / local' },
              },
              {
                id: 'densha',
                jp: { ruby: '電車[でんしゃ]', kana: 'でんしゃ', romaji: 'densha' },
                role: 'noun',
                gloss: { en: 'train', es: 'tren' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'decision particle (ni)', es: 'partícula de elección (ni)' },
              },
              {
                id: 'shimasu',
                jp: { ruby: 'します', kana: 'します', romaji: 'shimasu' },
                role: 'verb',
                gloss: { en: 'decide on', es: 'elijo' },
              },
              {
                id: 'o-dist',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
            ],
            acceptedTileSequences: [['futsuuno', 'densha', 'ni', 'shimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: '[Option] + にします ("I’ll decide on…") is a Japanese superpower—use it at train counters, cafés, and restaurants alike.',
              es: '[Opción] + にします ("Me decido por…") es una fórmula comodín súper útil en boleterías, cafés y restaurantes de Japón.',
            },
            nextNodeId: 's2-n3-local',
          },
        ],
      },

      's2-n2-clarify': {
        id: 's2-n2-clarify',
        stepNumber: 2,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Satō smiles patiently and turns a large Tokyo transit map toward you on the counter.',
          es: 'Satō sonríe con paciencia y gira hacia ti un gran mapa de trenes de Tokio sobre el mostrador.',
        },
        npcLine: {
          ruby: '東京[とうきょう]は 駅[えき]が 多[おお]いので…新宿[しんじゅく]ですか、渋谷[しぶや]ですか。',
          kana: 'とうきょうは えきが おおいので…しんじゅくですか、しぶやですか。',
          romaji: 'Toukyou wa eki ga ooi node... Shinjuku desu ka, Shibuya desu ka.',
          tts: 'とうきょうは えきが おおいので、しんじゅくですか、しぶやですか。',
        },
        npcTranslation: {
          en: 'Since Tokyo has so many stations… are you headed to Shinjuku or Shibuya?',
          es: 'Como Tokio tiene tantas estaciones… ¿va a Shinjuku o a Shibuya?',
        },
        prompt: {
          en: 'Help Satō narrow down your destination.',
          es: 'Ayuda a Satō a precisar tu destino.',
        },
        choices: [
          {
            id: 's2-n2-clarify-c1',
            intent: {
              en: 'Apologize and clearly say Shinjuku Station',
              es: 'Disculparte y decir claramente que vas a la estación Shinjuku',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、新宿[しんじゅく]駅[えき]まで 行[い]きたいです。',
              kana: 'すみません、しんじゅくえきまで いきたいです。',
              romaji: 'Sumimasen, Shinjuku-eki made ikitai desu.',
              tts: 'すみません、しんじゅくえきまで いきたいです。',
            },
            translation: {
              en: 'Sorry about that—I want to go to Shinjuku Station.',
              es: 'Disculpe, quiero ir hasta la estación de Shinjuku.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'sorry', es: 'disculpe' },
              },
              {
                id: 'shinjukueki',
                jp: { ruby: '新宿[しんじゅく]駅[えき]', kana: 'しんじゅくえき', romaji: 'Shinjuku-eki' },
                role: 'noun',
                gloss: { en: 'Shinjuku Station', es: 'Estación Shinjuku' },
              },
              {
                id: 'made',
                jp: { ruby: 'まで', kana: 'まで', romaji: 'made' },
                role: 'particle',
                gloss: { en: 'to / until', es: 'hasta' },
              },
              {
                id: 'ikitaidesu',
                jp: { ruby: '行[い]きたいです', kana: 'いきたいです', romaji: 'ikitai desu' },
                role: 'desire',
                gloss: { en: 'want to go', es: 'quiero ir' },
              },
              {
                id: 'kara-dist',
                jp: { ruby: 'から', kana: 'から', romaji: 'kara' },
                role: 'particle',
                gloss: { en: 'from', es: 'desde' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'shinjukueki', 'made', 'ikitaidesu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Adding 駅[えき] (station) after a neighborhood name makes it crystal clear you’re talking about the rail stop.',
              es: 'Agregar 駅[えき] (estación) después del nombre del barrio deja clarísimo que hablas de la parada de tren.',
            },
            nextNodeId: 's2-n3-platform',
          },
          {
            id: 's2-n2-clarify-c2',
            intent: {
              en: 'Stay vague and just say "central Tokyo"',
              es: 'Seguir impreciso y decir solo "el centro de Tokio"',
            },
            tone: 'direct',
            jp: {
              ruby: 'えっと、東京[とうきょう]の 真[ま]ん中[なか]です。',
              kana: 'えっと、とうきょうの まんなかです。',
              romaji: 'Etto, Toukyou no mannaka desu.',
              tts: 'えっと、とうきょうの まんなかです。',
            },
            translation: {
              en: 'Um, the middle of Tokyo.',
              es: 'Mmm, el centro de Tokio.',
            },
            tiles: [
              {
                id: 'etto',
                jp: { ruby: 'えっと', kana: 'えっと', romaji: 'etto' },
                role: 'expr',
                gloss: { en: 'um', es: 'mmm / este' },
              },
              {
                id: 'toukyouno',
                jp: { ruby: '東京[とうきょう]の', kana: 'とうきょうの', romaji: 'Toukyou no' },
                role: 'noun',
                gloss: { en: 'Tokyo’s', es: 'de Tokio' },
              },
              {
                id: 'mannaka',
                jp: { ruby: '真[ま]ん中[なか]', kana: 'まんなか', romaji: 'mannaka' },
                role: 'noun',
                gloss: { en: 'center / middle', es: 'centro / medio' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'expr',
                gloss: { en: 'is', es: 'es' },
              },
              {
                id: 'ni-dist',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'in (ni)', es: 'en (ni)' },
              },
            ],
            acceptedTileSequences: [['etto', 'toukyouno', 'mannaka', 'desu']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Because Tokyo has multiple major hubs (Tokyo Station, Shinjuku, Shibuya, Ueno), staff can’t issue the right fare without a station name.',
              es: 'Como Tokio tiene varios centros grandes (Estación de Tokio, Shinjuku, Shibuya, Ueno), el agente necesita el nombre exacto de la estación.',
            },
            nextNodeId: 's2-n3-local',
          },
        ],
      },

      's2-n3-platform': {
        id: 's2-n3-platform',
        stepNumber: 3,
        npcMood: 'warm',
        stageDirection: {
          en: 'The ticket printer hums softly. Satō slips your express ticket and fresh IC card into a neat paper sleeve.',
          es: 'La impresora de boletos suena suavemente. Satō coloca tu boleto expreso y tu tarjeta IC nueva en un sobrecito de papel.',
        },
        npcLine: {
          ruby: 'はい、切符[きっぷ]と カードです。他[ほか]に ご質問[しつもん]は ありますか。',
          kana: 'はい、きっぷと カードです。ほかに ごしつもんは ありますか。',
          romaji: 'Hai, kippu to kaado desu. Hoka ni goshitsumon wa arimasu ka.',
          tts: 'はい、きっぷと カードです。ほかに ごしつもんは ありますか。',
        },
        npcTranslation: {
          en: 'Here are your ticket and card. Do you have any other questions?',
          es: 'Aquí tiene su boleto y su tarjeta. ¿Tiene alguna otra pregunta?',
        },
        prompt: {
          en: 'Confirm your boarding details before leaving the counter.',
          es: 'Confirma los detalles del embarque antes de irte de la ventanilla.',
        },
        choices: [
          {
            id: 's2-n3-platform-c1',
            intent: {
              en: 'Ask which platform the train leaves from',
              es: 'Preguntar desde qué andén sale el tren',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、何番線[なんばんせん]ですか。',
              kana: 'すみません、なんばんせんですか。',
              romaji: 'Sumimasen, nanbansen desu ka.',
              tts: 'すみません、なんばんせんですか。',
            },
            translation: {
              en: 'Excuse me, which platform is it?',
              es: 'Disculpe, ¿qué andén es?',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
              {
                id: 'nanbansen',
                jp: { ruby: '何番線[なんばんせん]', kana: 'なんばんせん', romaji: 'nanbansen' },
                role: 'noun',
                gloss: { en: 'which platform/track', es: 'qué andén' },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'expr',
                gloss: { en: 'is it?', es: '¿es?' },
              },
              {
                id: 'nanji-dist',
                jp: { ruby: '何時[なんじ]', kana: 'なんじ', romaji: 'nanji' },
                role: 'time',
                gloss: { en: 'what time', es: 'qué hora' },
              },
              {
                id: 'doko-dist',
                jp: { ruby: 'どこ', kana: 'どこ', romaji: 'doko' },
                role: 'noun',
                gloss: { en: 'where', es: 'dónde' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'nanbansen', 'desuka']],
            rapportDelta: 2,
            culturalNote: {
              en: '何番線[なんばんせん]ですか ("Which track/platform?") is one of the highest-value phrases in Japan—short, natural, and instantly understood.',
              es: '何番線[なんばんせん]ですか ("¿Qué andén es?") es una de las frases más útiles de todo Japón: corta, natural y entendida al instante.',
            },
            nextNodeId: 's2-n4-boarding',
          },
          {
            id: 's2-n3-platform-c2',
            intent: {
              en: 'Ask what time the next train departs',
              es: 'Preguntar a qué hora sale el próximo tren',
            },
            tone: 'polite',
            jp: {
              ruby: '次[つぎ]の 電車[でんしゃ]は 何時[なんじ]ですか。',
              kana: 'つぎの でんしゃは なんじですか。',
              romaji: 'Tsugi no densha wa nanji desu ka.',
              tts: 'つぎの でんしゃは なんじですか。',
            },
            translation: {
              en: 'What time is the next train?',
              es: '¿A qué hora sale el próximo tren?',
            },
            tiles: [
              {
                id: 'tsugino',
                jp: { ruby: '次[つぎ]の', kana: 'つぎの', romaji: 'tsugi no' },
                role: 'time',
                gloss: { en: 'next', es: 'próximo' },
              },
              {
                id: 'densha',
                jp: { ruby: '電車[でんしゃ]', kana: 'でんしゃ', romaji: 'densha' },
                role: 'noun',
                gloss: { en: 'train', es: 'tren' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic (wa)', es: 'tema (wa)' },
              },
              {
                id: 'nanji',
                jp: { ruby: '何時[なんじ]', kana: 'なんじ', romaji: 'nanji' },
                role: 'time',
                gloss: { en: 'what time', es: 'qué hora' },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'expr',
                gloss: { en: 'is it?', es: '¿es?' },
              },
              {
                id: 'ga-dist',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject (ga)', es: 'sujeto (ga)' },
              },
            ],
            acceptedTileSequences: [['tsugino', 'densha', 'wa', 'nanji', 'desuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Japanese trains leave down to the minute—confirming 次[つぎ]の電車[でんしゃ]は何時[なんじ]ですか keeps you relaxed while finding the escalator.',
              es: 'Los trenes japoneses salen con puntualidad de minuto exacto; confirmar 次[つぎ]の電車[でんしゃ]は何時[なんじ]ですか te da tranquilidad al buscar la escalera.',
            },
            nextNodeId: 's2-n4-boarding',
          },
        ],
      },

      's2-n3-local': {
        id: 's2-n3-local',
        stepNumber: 3,
        npcMood: 'neutral',
        stageDirection: {
          en: 'Satō calmly points toward the glowing ticket machines and regular commuter gate nearby.',
          es: 'Satō señala con calma hacia las máquinas expendedoras iluminadas y el molinete del tren común cercano.',
        },
        npcLine: {
          ruby: '普通[ふつう]の 電車[でんしゃ]でしたら、ICカードで 乗[の]れますよ。行[い]き先[さき]の 駅[えき]は 決[き]まって いますか。',
          kana: 'ふつうの でんしゃでしたら、アイシーカードで のれますよ。いきさきの えきは きまって いますか。',
          romaji: 'Futsuu no densha deshitara, aishii kaado de noremasu yo. Ikisaki no eki wa kimatte imasu ka.',
          tts: '普通の電車でしたら、アイシーカードで乗れますよ。いきさきの駅は決まっていますか。',
        },
        npcTranslation: {
          en: 'For regular trains, you can just tap an IC card. Do you know which destination station you’re headed to?',
          es: 'Para los trenes comunes, puede viajar simplemente con tarjeta IC. ¿Ya tiene definida la estación de destino?',
        },
        prompt: {
          en: 'Confirm your destination and platform for the local line.',
          es: 'Confirma tu destino y andén para la línea común.',
        },
        choices: [
          {
            id: 's2-n3-local-c1',
            intent: {
              en: 'Confirm Shibuya and ask which platform it uses',
              es: 'Confirmar Shibuya y preguntar qué andén corresponde',
            },
            tone: 'polite',
            jp: {
              ruby: 'はい、渋谷[しぶや]です。何番線[なんばんせん]ですか。',
              kana: 'はい、しぶやです。なんばんせんですか。',
              romaji: 'Hai, Shibuya desu. Nanbansen desu ka.',
              tts: 'はい、しぶやです。なんばんせんですか。',
            },
            translation: {
              en: 'Yes, Shibuya. Which platform is it?',
              es: 'Sí, Shibuya. ¿De qué andén sale?',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'shibuyadesu',
                jp: { ruby: '渋谷[しぶや]です', kana: 'しぶやです', romaji: 'Shibuya desu' },
                role: 'noun',
                gloss: { en: 'it’s Shibuya', es: 'es Shibuya' },
              },
              {
                id: 'nanbansen',
                jp: { ruby: '何番線[なんばんせん]', kana: 'なんばんせん', romaji: 'nanbansen' },
                role: 'noun',
                gloss: { en: 'which platform', es: 'qué andén' },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'expr',
                gloss: { en: 'is it?', es: '¿es?' },
              },
              {
                id: 'ikura-dist',
                jp: { ruby: 'いくら', kana: 'いくら', romaji: 'ikura' },
                role: 'expr',
                gloss: { en: 'how much', es: 'cuánto cuesta' },
              },
            ],
            acceptedTileSequences: [['hai', 'shibuyadesu', 'nanbansen', 'desuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Even if you start out unsure, confirming a concrete station name + 何番線[なんばんせん]ですか lets the agent guide you cleanly.',
              es: 'Incluso si empezaste con dudas, confirmar una estación concreta + 何番線[なんばんせん]ですか le permite al agente orientarte de inmediato.',
            },
            nextNodeId: 's2-n4-local',
          },
          {
            id: 's2-n3-local-c2',
            intent: {
              en: 'Say you aren’t sure yet and ask where the trains are',
              es: 'Decir que todavía no sabes y preguntar dónde están los trenes',
            },
            tone: 'direct',
            jp: {
              ruby: 'まだ わかりません。電車[でんしゃ]は どこですか。',
              kana: 'まだ わかりません。でんしゃは どこですか。',
              romaji: 'Mada wakarimasen. Densha wa doko desu ka.',
              tts: 'まだ わかりません。でんしゃは どこですか。',
            },
            translation: {
              en: 'I don’t know yet. Where are the trains?',
              es: 'Todavía no sé. ¿Dónde están los trenes?',
            },
            tiles: [
              {
                id: 'mada',
                jp: { ruby: 'まだ', kana: 'まだ', romaji: 'mada' },
                role: 'time',
                gloss: { en: 'not yet', es: 'todavía no' },
              },
              {
                id: 'wakarimasen',
                jp: { ruby: 'わかりません', kana: 'わかりません', romaji: 'wakarimasen' },
                role: 'verb',
                gloss: { en: 'don’t know', es: 'no sé' },
              },
              {
                id: 'denshawa',
                jp: { ruby: '電車[でんしゃ]は', kana: 'でんしゃは', romaji: 'densha wa' },
                role: 'noun',
                gloss: { en: 'the trains (topic)', es: 'los trenes' },
              },
              {
                id: 'dokodesuka',
                jp: { ruby: 'どこですか', kana: 'どこですか', romaji: 'doko desu ka' },
                role: 'expr',
                gloss: { en: 'where is it?', es: '¿dónde queda?' },
              },
              {
                id: 'mou-dist',
                jp: { ruby: 'もう', kana: 'もう', romaji: 'mou' },
                role: 'time',
                gloss: { en: 'already', es: 'ya' },
              },
            ],
            acceptedTileSequences: [['mada', 'wakarimasen', 'denshawa', 'dokodesuka']],
            rapportDelta: -1,
            culturalNote: {
              en: 'In big Tokyo airport terminals, JR and private rail lines sit in different wings—knowing your hotel’s nearest station saves lots of walking.',
              es: 'En los aeropuertos de Tokio, JR y las líneas privadas están en sectores distintos; saber la estación cercana a tu hotel ahorra muchas vueltas.',
            },
            nextNodeId: 's2-n4-local',
          },
        ],
      },

      's2-n4-boarding': {
        id: 's2-n4-boarding',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Satō circles Platform 1 and 6:15 PM in neat red ink on your ticket folder.',
          es: 'Satō marca con un círculo rojo el andén 1 y las 6:15 PM en el sobrecito de tu boleto.',
        },
        npcLine: {
          ruby: '一番線[いちばんせん]で、六時十五分[ろくじじゅうごふん] 発[はつ]です。あちらの エスカレーターを 下[お]りて くださいね。',
          kana: 'いちばんせんで、ろくじじゅうごふん はつです。あちらの エスカレーターを おりて くださいね。',
          romaji: 'Ichibansen de, rokuji juugofun hatsu desu. Achira no esukareetaa o orite kudasai ne.',
          tts: 'いちばんせんで、ろくじじゅうごふん はつです。あちらの エスカレーターを おりて くださいね。',
        },
        npcTranslation: {
          en: 'It’s Platform 1, departing at 6:15. Please go down that escalator over there.',
          es: 'Es el andén 1, sale a las 6:15. Baje por esa escalera mecánica de allá, por favor.',
        },
        prompt: {
          en: 'Confirm the details and wrap up at the counter.',
          es: 'Confirma los datos y despídete en la ventanilla.',
        },
        choices: [
          {
            id: 's2-n4-boarding-c1',
            intent: {
              en: 'Repeat Platform 1 and thank Satō warmly',
              es: 'Confirmar el andén 1 y agradecerle con calidez a Satō',
            },
            tone: 'warm',
            jp: {
              ruby: '一番線[いちばんせん]ですね！とても 助[たす]かりました。',
              kana: 'いちばんせんですね！とても たすかりました。',
              romaji: 'Ichibansen desu ne! Totemo tasukarimashita.',
              tts: 'いちばんせんですね！とても たすかりました。',
            },
            translation: {
              en: 'Platform 1, got it! You’ve been such a huge help!',
              es: '¡Andén 1, entendido! ¡Me ayudó muchísimo!',
            },
            tiles: [
              {
                id: 'ichibansen',
                jp: { ruby: '一番線[いちばんせん]', kana: 'いちばんせん', romaji: 'ichibansen' },
                role: 'noun',
                gloss: { en: 'Platform 1', es: 'Andén 1' },
              },
              {
                id: 'desune',
                jp: { ruby: 'ですね', kana: 'ですね', romaji: 'desu ne' },
                role: 'expr',
                gloss: { en: 'right / got it', es: '¿verdad? / entendido' },
              },
              {
                id: 'totemo',
                jp: { ruby: 'とても', kana: 'とても', romaji: 'totemo' },
                role: 'adj',
                gloss: { en: 'very / really', es: 'muchísimo' },
              },
              {
                id: 'tasukarimashita',
                jp: { ruby: '助[たす]かりました', kana: 'たすかりました', romaji: 'tasukarimashita' },
                role: 'verb',
                gloss: { en: 'was saved / big help', es: 'me salvó / me ayudó mucho' },
              },
              {
                id: 'sanbansen-dist',
                jp: { ruby: '三番線[さんばんせん]', kana: 'さんばんせん', romaji: 'sanbansen' },
                role: 'noun',
                gloss: { en: 'Platform 3', es: 'Andén 3' },
              },
            ],
            acceptedTileSequences: [['ichibansen', 'desune', 'totemo', 'tasukarimashita']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Echoing back key numbers (一番線[いちばんせん]ですね) + とても助[たす]かりました ("That really saved me!") delights Japanese staff and prevents mix-ups.',
              es: 'Repetir el dato clave (一番線[いちばんせん]ですね) + とても助[たす]かりました ("¡Me ayudó muchísimo!") alegra al personal y evita confusiones.',
            },
            nextNodeId: 's2-end-gold',
          },
          {
            id: 's2-n4-boarding-c2',
            intent: {
              en: 'Ask if switching to a cheaper regular train is better',
              es: 'Preguntar si conviene más cambiar a un tren común más económico',
            },
            tone: 'polite',
            jp: {
              ruby: '普通[ふつう]の 電車[でんしゃ]の ほうが 安[やす]いですか。',
              kana: 'ふつうの でんしゃの ほうが やすいですか。',
              romaji: 'Futsuu no densha no hou ga yasui desu ka.',
              tts: 'ふつうの でんしゃの ほうが やすいですか。',
            },
            translation: {
              en: 'Is the regular train cheaper?',
              es: '¿El tren común es más barato?',
            },
            tiles: [
              {
                id: 'futsuuno',
                jp: { ruby: '普通[ふつう]の', kana: 'ふつうの', romaji: 'futsuu no' },
                role: 'adj',
                gloss: { en: 'regular', es: 'común' },
              },
              {
                id: 'denshano',
                jp: { ruby: '電車[でんしゃ]の', kana: 'でんしゃの', romaji: 'densha no' },
                role: 'noun',
                gloss: { en: 'train’s', es: 'del tren' },
              },
              {
                id: 'houga',
                jp: { ruby: 'ほうが', kana: 'ほうが', romaji: 'hou ga' },
                role: 'expr',
                gloss: { en: 'is more (comparison)', es: 'es más (comparación)' },
              },
              {
                id: 'yasuidesuka',
                jp: { ruby: '安[やす]いですか', kana: 'やすいですか', romaji: 'yasui desu ka' },
                role: 'adj',
                gloss: { en: 'is it cheaper?', es: '¿es más barato?' },
              },
              {
                id: 'takaidesuka-dist',
                jp: { ruby: '高[たか]いですか', kana: 'たかいですか', romaji: 'takai desu ka' },
                role: 'adj',
                gloss: { en: 'is it expensive?', es: '¿es caro?' },
              },
            ],
            acceptedTileSequences: [['futsuuno', 'denshano', 'houga', 'yasuidesuka']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Using 〜のほうが (comparison) is super clear and natural; Japanese agents happily explain budget options without judgment.',
              es: 'Usar 〜のほうが para comparar es clarísimo y natural; los agentes en Japón explican opciones económicas con total amabilidad.',
            },
            nextNodeId: 's2-end-silver',
          },
        ],
      },

      's2-n4-local': {
        id: 's2-n4-local',
        stepNumber: 4,
        npcMood: 'neutral',
        stageDirection: {
          en: 'Satō patiently traces the commuter line on the handout map and underlines Platform 3.',
          es: 'Satō traza con paciencia la línea común en el folleto y subraya el andén 3.',
        },
        npcLine: {
          ruby: '普通[ふつう]電車[でんしゃ]は 三番線[さんばんせん]です。あちらの 案内[あんない]カウンターでも 路線[ろせん]を 確認[かくにん] できますよ。',
          kana: 'ふつうでんしゃは さんばんせんです。あちらの あんないカウンターでも ろせんを かくにん できますよ。',
          romaji: 'Futsuu densha wa sanbansen desu. Achira no annai kauntaa demo rosen o kakunin dekimasu yo.',
          tts: 'ふつうでんしゃは さんばんせんです。あちらの あんないカウンターでも ろせんを かくにん できますよ。',
        },
        npcTranslation: {
          en: 'Regular trains depart from Platform 3. You can also double-check your route at the information counter over there.',
          es: 'Los trenes comunes salen del andén 3. También puede verificar su recorrido en el mostrador de informes de allá.',
        },
        prompt: {
          en: 'Confirm your next step with Satō.',
          es: 'Confirma tu próximo paso con Satō.',
        },
        choices: [
          {
            id: 's2-n4-local-c1',
            intent: {
              en: 'Confirm Platform 3 and thank him cleanly',
              es: 'Confirmar el andén 3 y agradecerle con cortesía',
            },
            tone: 'polite',
            jp: {
              ruby: '三番線[さんばんせん]ですね。わかりました、ありがとうございます！',
              kana: 'さんばんせんですね。わかりました、ありがとうございます！',
              romaji: 'Sanbansen desu ne. Wakarimashita, arigatou gozaimasu!',
              tts: 'さんばんせんですね。わかりました、ありがとうございます！',
            },
            translation: {
              en: 'Platform 3, right? Understood, thank you very much!',
              es: 'Andén 3, ¿verdad? ¡Entendido, muchas gracias!',
            },
            tiles: [
              {
                id: 'sanbansen',
                jp: { ruby: '三番線[さんばんせん]', kana: 'さんばんせん', romaji: 'sanbansen' },
                role: 'noun',
                gloss: { en: 'Platform 3', es: 'Andén 3' },
              },
              {
                id: 'desune',
                jp: { ruby: 'ですね', kana: 'ですね', romaji: 'desu ne' },
                role: 'expr',
                gloss: { en: 'right?', es: '¿verdad?' },
              },
              {
                id: 'wakarimashita',
                jp: { ruby: 'わかりました', kana: 'わかりました', romaji: 'wakarimashita' },
                role: 'verb',
                gloss: { en: 'understood', es: 'entendido' },
              },
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとうございます', kana: 'ありがとうございます', romaji: 'arigatou gozaimasu' },
                role: 'expr',
                gloss: { en: 'thank you', es: 'muchas gracias' },
              },
              {
                id: 'wakarimasen-dist',
                jp: { ruby: 'わかりません', kana: 'わかりません', romaji: 'wakarimasen' },
                role: 'verb',
                gloss: { en: 'don’t understand', es: 'no entiendo' },
              },
            ],
            acceptedTileSequences: [['sanbansen', 'desune', 'wakarimashita', 'arigatou']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Closing with わかりました、ありがとうございます signals confidence so the agent knows you are all set to board.',
              es: 'Cerrar con わかりました、ありがとうございます transmite seguridad y le confirma al agente que ya sabes cómo seguir.',
            },
            nextNodeId: 's2-end-silver',
          },
          {
            id: 's2-n4-local-c2',
            intent: {
              en: 'Ask vaguely if this is even the right ticket counter',
              es: 'Preguntar vagamente si siquiera es la boletería correcta',
            },
            tone: 'direct',
            jp: {
              ruby: 'えっと、ここは 切符[きっぷ]の 場所[ばしょ]ですか。',
              kana: 'えっと、ここは きっぷの ばしょですか。',
              romaji: 'Etto, koko wa kippu no basho desu ka.',
              tts: 'えっと、ここは きっぷの ばしょですか。',
            },
            translation: {
              en: 'Um… is this the ticket place?',
              es: 'Mmm… ¿este es el lugar de los boletos?',
            },
            tiles: [
              {
                id: 'etto',
                jp: { ruby: 'えっと', kana: 'えっと', romaji: 'etto' },
                role: 'expr',
                gloss: { en: 'um', es: 'mmm' },
              },
              {
                id: 'kokowa',
                jp: { ruby: 'ここは', kana: 'ここは', romaji: 'koko wa' },
                role: 'noun',
                gloss: { en: 'here (topic)', es: 'aquí' },
              },
              {
                id: 'kippuno',
                jp: { ruby: '切符[きっぷ]の', kana: 'きっぷの', romaji: 'kippu no' },
                role: 'noun',
                gloss: { en: 'ticket’s', es: 'de boletos' },
              },
              {
                id: 'bashodesuka',
                jp: { ruby: '場所[ばしょ]ですか', kana: 'ばしょですか', romaji: 'basho desu ka' },
                role: 'noun',
                gloss: { en: 'is it the place?', es: '¿es el lugar?' },
              },
              {
                id: 'soko-dist',
                jp: { ruby: 'そこは', kana: 'そこは', romaji: 'soko wa' },
                role: 'noun',
                gloss: { en: 'there', es: 'ahí' },
              },
            ],
            acceptedTileSequences: [['etto', 'kokowa', 'kippuno', 'bashodesuka']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Japanese stations separate JR, private railways, and tourist info desks—having your station name ready prevents a gentle loop between counters.',
              es: 'Las estaciones japonesas separan JR, líneas privadas e informes turísticos; llevar anotada tu estación evita dar vueltas entre mostradores.',
            },
            nextNodeId: 's2-end-detour',
          },
        ],
      },
    },
    endings: {
      's2-end-gold': {
        id: 's2-end-gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Express Boarding Pro',
          es: 'Experto en el tren expreso',
        },
        stampLabel: {
          en: 'Smooth Arrival',
          es: 'Llegada impecable',
        },
        closingLine: {
          ruby: 'いってらっしゃいませ！東京[とうきょう]の 旅[たび]を お楽[たの]しみ ください。',
          kana: 'いってらっしゃいませ！とうきょうの たびを おたのしみ ください。',
          romaji: 'Itterasshaimase! Toukyou no tabi o otanoshimi kudasai.',
          tts: 'いってらっしゃいませ！とうきょうの たびを おたのしみ ください。',
        },
        closingTranslation: {
          en: 'Have a safe trip! Enjoy your time in Tokyo.',
          es: '¡Buen viaje! Disfrute su estadía en Tokio.',
        },
        summary: {
          en: 'With your fresh IC card tapped and reserved express seat confirmed on Platform 1, you glide smoothly toward Shinjuku ahead of schedule.',
          es: 'Con tu tarjeta IC nueva lista y tu asiento reservado confirmado en el andén 1, sales rumbo a Shinjuku con total tranquilidad.',
        },
        culturalTakeaway: {
          en: 'Leading with [Destination] + まで and confirming 何番線[なんばんせん]ですか ("Which platform?") makes navigating Japan’s busiest hubs effortless.',
          es: 'Empezar con [Destino] + まで y confirmar 何番線[なんばんせん]ですか ("¿Qué andén es?") vuelve facilísimo moverse por las estaciones más grandes de Japón.',
        },
        xpReward: 120,
      },
      's2-end-silver': {
        id: 's2-end-silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Savvy Local Line Rider',
          es: 'Al ritmo del tren común',
        },
        stampLabel: {
          en: 'Local Rail Clear',
          es: 'Tren común dominado',
        },
        closingLine: {
          ruby: 'はい、三番線[さんばんせん]へ どうぞ。お気[き]を つけて！',
          kana: 'はい、さんばんせんへ どうぞ。おきを つけて！',
          romaji: 'Hai, sanbansen e douzo. Oki o tsukete!',
          tts: 'はい、さんばんせんへ どうぞ。おきを つけて！',
        },
        closingTranslation: {
          en: 'Right this way to Platform 3. Safe travels!',
          es: 'Por aquí hacia el andén 3. ¡Buen viaje!',
        },
        summary: {
          en: 'You figured out the budget-friendly local line cleanly, grabbed an IC card, and boarded from Platform 3 like a seasoned commuter.',
          es: 'Resolviste con claridad la opción económica del tren común, sacaste tu tarjeta IC y subiste en el andén 3 como un viajero habitual.',
        },
        culturalTakeaway: {
          en: '普通電車[ふつうでんしゃ] (regular train) + ICカード is a reliable fallback whenever you want to save money or skip reserved-seat surcharges.',
          es: '普通電車[ふつうでんしゃ] (tren común) + ICカード es una alternativa confiable siempre que quieras ahorrar o evitar recargos de asiento reservado.',
        },
        xpReward: 90,
      },
      's2-end-detour': {
        id: 's2-end-detour',
        tier: 'detour',
        npcMood: 'hesitant',
        title: {
          en: 'The Terminal Counter Loop',
          es: 'De mostrador en mostrador',
        },
        stampLabel: {
          en: 'Station Map Lesson',
          es: 'Lección de estaciones',
        },
        closingLine: {
          ruby: 'まず 右手[みぎて]の 案内[あんない]カウンターで 行[い]き先[さき]を ご確認[かくにん] いただけますか。',
          kana: 'まず みぎての あんないカウンターで いきさきを ごかくにん いただけますか。',
          romaji: 'Mazu migite no annai kauntaa de ikisaki o gokakunin itadakemasu ka.',
          tts: 'まず みぎての あんないカウンターで いきさきを ごかくにん いただけますか。',
        },
        closingTranslation: {
          en: 'Could you first confirm your destination at the information counter on the right?',
          es: '¿Podría confirmar primero su destino en el mostrador de informes a la derecha?',
        },
        summary: {
          en: 'Satō bows politely and guides you to the information desk first—you spend an extra ten minutes confirming your hotel’s station before returning for your ticket.',
          es: 'Satō hace una reverencia amable y te orienta primero al mostrador de informes; pasas diez minutos confirmando la estación de tu hotel antes de volver por el boleto.',
        },
        culturalTakeaway: {
          en: 'In Japan, naming your exact station (新宿[しんじゅく]まで / 渋谷[しぶや]まで) turns a 10-minute clarification loop into a 30-second transaction.',
          es: 'En Japón, nombrar tu estación exacta (新宿[しんじゅく]まで / 渋谷[しぶや]まで) convierte una vuelta de diez minutos en un trámite de treinta segundos.',
        },
        xpReward: 60,
      },
    },
    keyPhrases: [
      {
        id: 's2-kp-1',
        jp: {
          ruby: '新宿[しんじゅく]まで 特急[とっきゅう]の 切符[きっぷ]を お願[ねが]いします。',
          kana: 'しんじゅくまで とっきゅうの きっぷを おねがいします。',
          romaji: 'Shinjuku made tokkyuu no kippu o onegaishimasu.',
          tts: 'しんじゅくまで とっきゅうの きっぷを おねがいします。',
        },
        meaning: {
          en: 'An express ticket to Shinjuku, please.',
          es: 'Un boleto de tren expreso hasta Shinjuku, por favor.',
        },
        note: {
          en: '[Station] + まで + 切符[きっぷ]をお願[ねが]いします works at every JR and Shinkansen counter.',
          es: '[Estación] + まで + 切符[きっぷ]をお願[ねが]いします sirve en cualquier boletería JR o de Shinkansen.',
        },
      },
      {
        id: 's2-kp-2',
        jp: {
          ruby: 'すみません、何番線[なんばんせん]ですか。',
          kana: 'すみません、なんばんせんですか。',
          romaji: 'Sumimasen, nanbansen desu ka.',
          tts: 'すみません、なんばんせんですか。',
        },
        meaning: {
          en: 'Excuse me, which platform is it?',
          es: 'Disculpe, ¿qué andén es?',
        },
        note: {
          en: '番線[ばんせん] (bansen) is the dedicated counter for train tracks and platforms.',
          es: '番線[ばんせん] (bansen) es el contador específico para andenes y vías de tren.',
        },
      },
      {
        id: 's2-kp-3',
        jp: {
          ruby: '次[つぎ]の 電車[でんしゃ]は 何時[なんじ]ですか。',
          kana: 'つぎの でんしゃは なんじですか。',
          romaji: 'Tsugi no densha wa nanji desu ka.',
          tts: 'つぎの でんしゃは なんじですか。',
        },
        meaning: {
          en: 'What time is the next train?',
          es: '¿A qué hora es el próximo tren?',
        },
        note: {
          en: 'Swap 電車[でんしゃ] for バス (bus) or 新幹線[しんかんせん] (Shinkansen) anywhere on your trip.',
          es: 'Cambia 電車[でんしゃ] por バス (bus) o 新幹線[しんかんせん] (Shinkansen) en cualquier tramo de tu viaje.',
        },
      },
      {
        id: 's2-kp-4',
        jp: {
          ruby: '普通[ふつう]の 電車[でんしゃ]に します。',
          kana: 'ふつうの でんしゃに します。',
          romaji: 'Futsuu no densha ni shimasu.',
          tts: 'ふつうの でんしゃに します。',
        },
        meaning: {
          en: 'I’ll take the regular train.',
          es: 'Voy a elegir el tren común.',
        },
        note: {
          en: '〜にします is the natural way to state your choice from options.',
          es: '〜にします es la forma natural de anunciar tu elección entre varias opciones.',
        },
      },
    ],
  },

  // =========================================================================
  // SCENARIO 3: Street Directions Near a Tokyo Station
  // =========================================================================
  {
    id: 'street-directions',
    order: 3,
    category: 'transit',
    difficulty: 'everyday',
    title: {
      en: 'Finding the Hidden Shrine',
      es: 'Buscando el santuario escondido',
    },
    titleJp: {
      ruby: '駅前[えきまえ]で 道[みち]を 聞[き]く',
      kana: 'えきまえで みちを きく',
      romaji: 'Ekimae de michi o kiku',
      tts: 'えきまえで みちを きく',
    },
    tagline: {
      en: 'Politely ask a Tokyo local for directions near the station plaza and figure out the best way there.',
      es: 'Pide indicaciones con cortesía a una vecina de Tokio cerca de la estación y encuentra la mejor manera de llegar.',
    },
    location: {
      en: 'Station East Exit Plaza',
      es: 'Plaza de la Salida Este',
    },
    timeOfDay: {
      en: 'Crisp Morning · 10:30 AM',
      es: 'Mañana fresca · 10:30 AM',
    },
    backgroundUrl: 'art/scene-station.jpg',
    npc: {
      name: 'Aoi',
      nameJp: {
        ruby: 'あおい',
        kana: 'あおい',
        romaji: 'Aoi',
      },
      role: {
        en: 'Kind Tokyo local near the station',
        es: 'Joven amable de Tokio cerca de la estación',
      },
      voice: 'female',
      avatarEmoji: '🗺️',
      accentColor: '#4A7C59',
    },
    startNodeId: 's3-n1',
    nodes: {
      's3-n1': {
        id: 's3-n1',
        stepNumber: 1,
        npcMood: 'neutral',
        stageDirection: {
          en: 'Sunlight hits the brick station plaza. Your map app spins in place; nearby, Aoi pauses by a crosswalk with a tote bag.',
          es: 'El sol ilumina la plaza de ladrillos frente a la estación. Tu mapa en el celular no termina de ubicarse; cerca del cruce, Aoi se detiene un momento con una bolsa de tela.',
        },
        npcLine: {
          ruby: '（信号[しんごう]を 待[ま]ちながら スマホを 見[み]ている）',
          kana: '（しんごうを まちながら スマホを みている）',
          romaji: '(Shingou o machinagara sumaho o mite iru)',
          tts: 'しんごうを まちながら スマホを みている',
        },
        npcTranslation: {
          en: '(Waiting at the crosswalk, glancing briefly at her phone.)',
          es: '(Esperando el semáforo mientras mira un segundo su celular.)',
        },
        prompt: {
          en: 'How do you get Aoi’s attention to ask for directions?',
          es: '¿Cómo llamas la atención de Aoi para pedirle indicaciones?',
        },
        choices: [
          {
            id: 's3-n1-c1',
            intent: {
              en: 'Stop her with the polite Japanese cushion phrase',
              es: 'Acercarte con la frase cortés japonesa ideal para desconocidos',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、ちょっと よろしいですか。',
              kana: 'すみません、ちょっと よろしいですか。',
              romaji: 'Sumimasen, chotto yoroshii desu ka.',
              tts: 'すみません、ちょっと よろしいですか。',
            },
            translation: {
              en: 'Excuse me, do you have a quick moment?',
              es: 'Disculpa, ¿tendrías un momentito?',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpa' },
              },
              {
                id: 'chotto',
                jp: { ruby: 'ちょっと', kana: 'ちょっと', romaji: 'chotto' },
                role: 'expr',
                gloss: { en: 'a little / brief', es: 'un momentito' },
              },
              {
                id: 'yoroshii',
                jp: { ruby: 'よろしい', kana: 'よろしい', romaji: 'yoroshii' },
                role: 'adj',
                gloss: { en: 'all right (polite)', es: 'está bien (cortés)' },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'expr',
                gloss: { en: 'is it?', es: '¿puede ser?' },
              },
              {
                id: 'iiyo-dist',
                jp: { ruby: 'いいよ', kana: 'いいよ', romaji: 'ii yo' },
                role: 'expr',
                gloss: { en: 'sure (casual)', es: 'sí (informal)' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'chotto', 'yoroshii', 'desuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'すみません、ちょっとよろしいですか is the gold-standard street opener in Japan—almost everyone stops and smiles when they hear it.',
              es: 'すみません、ちょっとよろしいですか es la frase de oro para hablarle a un desconocido en la calle en Japón; casi todo el mundo se detiene con una sonrisa.',
            },
            nextNodeId: 's3-n2-open',
          },
          {
            id: 's3-n1-c2',
            intent: {
              en: 'Excuse yourself politely and ask for directions directly',
              es: 'Disculparte con educación y pedir indicaciones directamente',
            },
            tone: 'warm',
            jp: {
              ruby: 'すみません、道[みち]を 教[おし]えて ください。',
              kana: 'すみません、みちを おしえて ください。',
              romaji: 'Sumimasen, michi o oshiete kudasai.',
              tts: 'すみません、みちを おしえて ください。',
            },
            translation: {
              en: 'Excuse me, could you please tell me the way?',
              es: 'Disculpa, ¿me podrías indicar el camino, por favor?',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpa' },
              },
              {
                id: 'michi',
                jp: { ruby: '道[みち]', kana: 'みち', romaji: 'michi' },
                role: 'noun',
                gloss: { en: 'way / road', es: 'camino / calle' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
              {
                id: 'oshiete',
                jp: { ruby: '教[おし]えて', kana: 'おしえて', romaji: 'oshiete' },
                role: 'verb',
                gloss: { en: 'tell / teach', es: 'indicar / decir' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'ni-dist',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'to / in (ni)', es: 'a / en (ni)' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'michi', 'o', 'oshiete', 'kudasai']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Leading with すみません + 教[おし]えてください is clear, respectful, and immediately lets the passerby know you just need quick directions.',
              es: 'Empezar con すみません + 教[おし]えてください es claro, respetuoso y le avisa enseguida a la persona que solo necesitas una indicación.',
            },
            nextNodeId: 's3-n2-open',
          },
          {
            id: 's3-n1-c3',
            intent: {
              en: 'Jump straight into a blunt question without saying excuse me',
              es: 'Hacer la pregunta de golpe sin decir "disculpa"',
            },
            tone: 'direct',
            jp: {
              ruby: 'ねえ、神社[じんじゃ]は どこ？',
              kana: 'ねえ、じんじゃは どこ？',
              romaji: 'Nee, jinja wa doko?',
              tts: 'ねえ、じんじゃは どこ？',
            },
            translation: {
              en: 'Hey, where’s the shrine?',
              es: 'Oye, ¿dónde está el santuario?',
            },
            tiles: [
              {
                id: 'nee',
                jp: { ruby: 'ねえ', kana: 'ねえ', romaji: 'nee' },
                role: 'expr',
                gloss: { en: 'hey (casual)', es: 'oye (informal)' },
              },
              {
                id: 'jinja',
                jp: { ruby: '神社[じんじゃ]', kana: 'じんじゃ', romaji: 'jinja' },
                role: 'noun',
                gloss: { en: 'shrine', es: 'santuario' },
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
                role: 'noun',
                gloss: { en: 'where', es: 'dónde' },
              },
              {
                id: 'dare-dist',
                jp: { ruby: 'だれ', kana: 'だれ', romaji: 'dare' },
                role: 'noun',
                gloss: { en: 'who', es: 'quién' },
              },
            ],
            acceptedTileSequences: [['nee', 'jinja', 'wa', 'doko']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Skipping すみません and using casual ねえ + plain どこ？ with a stranger on the street can startle them and trigger a hurried exit.',
              es: 'Saltarse すみません y usar ねえ + どこ？ en forma informal con un desconocido en la calle suele sorprenderlo y hacer que quiera seguir de largo.',
            },
            nextNodeId: 's3-n2-startled',
          },
        ],
      },

      's3-n2-open': {
        id: 's3-n2-open',
        stepNumber: 2,
        npcMood: 'warm',
        stageDirection: {
          en: 'Aoi looks up immediately, slips her phone into her pocket, and smiles kindly.',
          es: 'Aoi levanta la vista de inmediato, guarda su celular en el bolsillo y te sonríe con amabilidad.',
        },
        npcLine: {
          ruby: 'はい、どう しましたか。どちらへ 行[い]きたいですか。',
          kana: 'はい、どう しましたか。どちらへ いきたいですか。',
          romaji: 'Hai, dou shimashita ka. Dochira e ikitai desu ka.',
          tts: 'はい、どう しましたか。どちらへ いきたいですか。',
        },
        npcTranslation: {
          en: 'Yes, how can I help? Where would you like to go?',
          es: 'Sí, ¿en qué te ayudo? ¿Adónde quieres ir?',
        },
        prompt: {
          en: 'Ask Aoi how to reach your destination.',
          es: 'Pregúntale a Aoi cómo llegar a tu destino.',
        },
        choices: [
          {
            id: 's3-n2-open-c1',
            intent: {
              en: 'Ask how to get to the neighborhood shrine',
              es: 'Preguntar cómo llegar al santuario del barrio',
            },
            tone: 'polite',
            jp: {
              ruby: 'この 辺[あた]りに 神社[じんじゃ]は ありますか。',
              kana: 'この あたりに じんじゃは ありますか。',
              romaji: 'Kono atari ni jinja wa arimasu ka.',
              tts: 'この あたりに じんじゃは ありますか。',
            },
            translation: {
              en: 'Is there a shrine around here?',
              es: '¿Hay un santuario por esta zona?',
            },
            tiles: [
              {
                id: 'kono',
                jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
                role: 'adj',
                gloss: { en: 'this', es: 'esta' },
              },
              {
                id: 'atari',
                jp: { ruby: '辺[あた]り', kana: 'あたり', romaji: 'atari' },
                role: 'noun',
                gloss: { en: 'neighborhood / area', es: 'zona / alrededores' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'in (existence)', es: 'en (ubicación)' },
              },
              {
                id: 'jinjawa',
                jp: { ruby: '神社[じんじゃ]は', kana: 'じんじゃは', romaji: 'jinja wa' },
                role: 'noun',
                gloss: { en: 'shrine (topic)', es: 'santuario' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'is there?', es: '¿hay?' },
              },
              {
                id: 'de-dist',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'at (action)', es: 'en (acción)' },
              },
            ],
            acceptedTileSequences: [['kono', 'atari', 'ni', 'jinjawa', 'arimasuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'この辺[あた]りに〜はありますか ("Around here, is there…?") is a super natural Japanese way to ask about landmarks, cafés, or stations.',
              es: 'この辺[あた]りに〜はありますか ("¿Por esta zona hay…?") es una forma súper natural de preguntar por santuarios, cafés o estaciones.',
            },
            nextNodeId: 's3-n3-route',
          },
          {
            id: 's3-n2-open-c2',
            intent: {
              en: 'Ask how to reach the art museum',
              es: 'Preguntar cómo llegar al museo de arte',
            },
            tone: 'polite',
            jp: {
              ruby: '美術館[びじゅつかん]へ 行[い]きたいんですが、どこですか。',
              kana: 'びじゅつかんへ いきたいんですが、どこですか。',
              romaji: 'Bijutsukan e ikitai n desu ga, doko desu ka.',
              tts: 'びじゅつかんへ いきたいんですが、どこですか。',
            },
            translation: {
              en: 'I’d like to go to the art museum—where is it?',
              es: 'Quisiera ir al museo de arte, ¿dónde queda?',
            },
            tiles: [
              {
                id: 'bijutsukan',
                jp: { ruby: '美術館[びじゅつかん]', kana: 'びじゅつかん', romaji: 'bijutsukan' },
                role: 'noun',
                gloss: { en: 'art museum', es: 'museo de arte' },
              },
              {
                id: 'e',
                jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
                role: 'particle',
                gloss: { en: 'toward (e)', es: 'hacia (e)' },
              },
              {
                id: 'ikitaindesuga',
                jp: { ruby: '行[い]きたいんですが', kana: 'いきたいんですが', romaji: 'ikitai n desu ga' },
                role: 'desire',
                gloss: { en: 'I’d like to go, so…', es: 'quiero ir, pero…' },
              },
              {
                id: 'dokodesuka',
                jp: { ruby: 'どこですか', kana: 'どこですか', romaji: 'doko desu ka' },
                role: 'expr',
                gloss: { en: 'where is it?', es: '¿dónde queda?' },
              },
              {
                id: 'kara-dist',
                jp: { ruby: 'から', kana: 'から', romaji: 'kara' },
                role: 'particle',
                gloss: { en: 'from', es: 'desde' },
              },
            ],
            acceptedTileSequences: [['bijutsukan', 'e', 'ikitaindesuga', 'dokodesuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Adding 〜んですが ("I’m trying to…, so…") gives polite context before your question—classic everyday Japanese!',
              es: 'Agregar 〜んですが ("Quisiera…, así que…") da un contexto amable antes de tu pregunta; ¡es japonés cotidiano auténtico!',
            },
            nextNodeId: 's3-n3-route',
          },
          {
            id: 's3-n2-open-c3',
            intent: {
              en: 'Ask if there is a quiet café nearby',
              es: 'Preguntar si hay un café tranquilo cerca',
            },
            tone: 'warm',
            jp: {
              ruby: '近[ちか]くに 静[しず]かな カフェは ありますか。',
              kana: 'ちかくに しずかな カフェは ありますか。',
              romaji: 'Chikaku ni shizuka na kafe wa arimasu ka.',
              tts: 'ちかくに しずかな カフェは ありますか。',
            },
            translation: {
              en: 'Is there a quiet café nearby?',
              es: '¿Hay algún café tranquilo por aquí cerca?',
            },
            tiles: [
              {
                id: 'chikakuni',
                jp: { ruby: '近[ちか]くに', kana: 'ちかくに', romaji: 'chikaku ni' },
                role: 'noun',
                gloss: { en: 'nearby', es: 'cerca' },
              },
              {
                id: 'shizukana',
                jp: { ruby: '静[しず]かな', kana: 'しずかな', romaji: 'shizuka na' },
                role: 'adj',
                gloss: { en: 'quiet', es: 'tranquilo' },
              },
              {
                id: 'kafewa',
                jp: { ruby: 'カフェは', kana: 'カフェは', romaji: 'kafe wa' },
                role: 'noun',
                gloss: { en: 'café (topic)', es: 'un café' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'is there?', es: '¿hay?' },
              },
              {
                id: 'tooi-dist',
                jp: { ruby: '遠[とお]くに', kana: 'とおくに', romaji: 'tooku ni' },
                role: 'noun',
                gloss: { en: 'far away', es: 'lejos' },
              },
            ],
            acceptedTileSequences: [['chikakuni', 'shizukana', 'kafewa', 'arimasuka']],
            rapportDelta: 2,
            culturalNote: {
              en: '近[ちか]くに〜はありますか works for cafés, convenience stores, and pharmacies—keep it in your back pocket!',
              es: '近[ちか]くに〜はありますか sirve para cafés, tiendas de conveniencia y farmacias; ¡tenla siempre a mano!',
            },
            nextNodeId: 's3-n3-route',
          },
        ],
      },

      's3-n2-startled': {
        id: 's3-n2-startled',
        stepNumber: 2,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Aoi blinks, caught off guard by the sudden question, and glances briefly down at her watch.',
          es: 'Aoi parpadea, sorprendida por la pregunta tan repentina, y mira de reojo su reloj.',
        },
        npcLine: {
          ruby: 'えっ…あ、神社[じんじゃ]ですか。ちょっと わかりにくいかもしれません。',
          kana: 'えっ…あ、じんじゃですか。ちょっと わかりにくいかもしれません。',
          romaji: 'E... a, jinja desu ka. Chotto wakarinikui kamo shiremasen.',
          tts: 'えっ、あ、じんじゃですか。ちょっと わかりにくいかもしれません。',
        },
        npcTranslation: {
          en: 'Oh… ah, the shrine? It might be a little hard to find.',
          es: 'Eh… ah, ¿el santuario? Quizás sea un poco difícil de encontrar.',
        },
        prompt: {
          en: 'She seems caught off guard—how do you follow up?',
          es: 'Se quedó un poco sorprendida; ¿cómo sigues?',
        },
        choices: [
          {
            id: 's3-n2-startled-c1',
            intent: {
              en: 'Apologize warmly and ask politely for the way',
              es: 'Disculparte con amabilidad y pedir indicaciones con cortesía',
            },
            tone: 'polite',
            jp: {
              ruby: 'あ、すみません！道[みち]を 教[おし]えて いただけますか。',
              kana: 'あ、すみません！みちを おしえて いただけますか。',
              romaji: 'A, sumimasen! Michi o oshiete itadakemasu ka.',
              tts: 'あ、すみません！みちを おしえて いただけますか。',
            },
            translation: {
              en: 'Oh, I’m sorry! Could you possibly show me the way?',
              es: '¡Ah, disculpa! ¿Me podrías indicar el camino, por favor?',
            },
            tiles: [
              {
                id: 'a-sumimasen',
                jp: { ruby: 'あ、すみません', kana: 'あ、すみません', romaji: 'a, sumimasen' },
                role: 'expr',
                gloss: { en: 'oh, sorry', es: 'ah, disculpa' },
              },
              {
                id: 'michi',
                jp: { ruby: '道[みち]', kana: 'みち', romaji: 'michi' },
                role: 'noun',
                gloss: { en: 'way / directions', es: 'camino' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
              {
                id: 'oshiete',
                jp: { ruby: '教[おし]えて', kana: 'おしえて', romaji: 'oshiete' },
                role: 'verb',
                gloss: { en: 'tell / show', es: 'indicar' },
              },
              {
                id: 'itadakemasuka',
                jp: { ruby: 'いただけますか', kana: 'いただけますか', romaji: 'itadakemasu ka' },
                role: 'expr',
                gloss: { en: 'could you kindly?', es: '¿podrías amablemente?' },
              },
              {
                id: 'kureru-dist',
                jp: { ruby: 'くれる', kana: 'くれる', romaji: 'kureru' },
                role: 'verb',
                gloss: { en: 'do for me (casual)', es: 'hacerme (informal)' },
              },
            ],
            acceptedTileSequences: [['a-sumimasen', 'michi', 'o', 'oshiete', 'itadakemasuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Switching to 〜ていただけますか after a blunt start immediately melts tension and shows genuine courtesy.',
              es: 'Cambiar a 〜ていただけますか después de un arranque brusco disuelve la tensión al instante y demuestra mucha cortesía.',
            },
            nextNodeId: 's3-n3-route',
          },
          {
            id: 's3-n2-startled-c2',
            intent: {
              en: 'Point down the street impatiently',
              es: 'Señalar la calle con impaciencia',
            },
            tone: 'direct',
            jp: {
              ruby: 'こっちの 道[みち]？あっちの 道[みち]？',
              kana: 'こっちの みち？あっちの みち？',
              romaji: 'Kocchi no michi? Acchi no michi?',
              tts: 'こっちの みち？あっちの みち？',
            },
            translation: {
              en: 'This road? Or that road?',
              es: '¿Esta calle o aquella calle?',
            },
            tiles: [
              {
                id: 'kocchino',
                jp: { ruby: 'こっちの', kana: 'こっちの', romaji: 'kocchi no' },
                role: 'adj',
                gloss: { en: 'this way’s (casual)', es: 'de este lado (informal)' },
              },
              {
                id: 'michi1',
                jp: { ruby: '道[みち]', kana: 'みち', romaji: 'michi' },
                role: 'noun',
                gloss: { en: 'road', es: 'calle' },
              },
              {
                id: 'acchino',
                jp: { ruby: 'あっちの', kana: 'あっちの', romaji: 'acchi no' },
                role: 'adj',
                gloss: { en: 'that way’s (casual)', es: 'de aquel lado (informal)' },
              },
              {
                id: 'michi2',
                jp: { ruby: '道[みち]', kana: 'みち', romaji: 'michi' },
                role: 'noun',
                gloss: { en: 'road', es: 'calle' },
              },
              {
                id: 'dochira-dist',
                jp: { ruby: 'どちら', kana: 'どちら', romaji: 'dochira' },
                role: 'noun',
                gloss: { en: 'which way (polite)', es: 'cuál (cortés)' },
              },
            ],
            acceptedTileSequences: [['kocchino', 'michi1', 'acchino', 'michi2']],
            rapportDelta: -1,
            culturalNote: {
              en: 'こっち / あっち without です sounds impatient with a stranger—using こちらですか ("Is it this way?") feels much calmer.',
              es: 'Usar こっち / あっち sin です suena impaciente con un desconocido; decir こちらですか ("¿Es por aquí?") suena mucho más tranquilo.',
            },
            nextNodeId: 's3-n3-rushed',
          },
        ],
      },

      's3-n3-route': {
        id: 's3-n3-route',
        stepNumber: 3,
        npcMood: 'warm',
        stageDirection: {
          en: 'Aoi points cheerfully down a tree-lined street past a warm-smelling neighborhood bakery.',
          es: 'Aoi señala con una sonrisa una calle arbolada pasando una panadería de barrio con aroma a pan recién hecho.',
        },
        npcLine: {
          ruby: 'あ、それなら この 道[みち]を まっすぐ 行[い]って、二番目[にばんめ]の 角[かど]を 右[みぎ]です！',
          kana: 'あ、それなら この みちを まっすぐ いって、にばんめの かどを みぎです！',
          romaji: 'A, sore nara kono michi o massugu itte, nibanme no kado o migi desu!',
          tts: 'あ、それなら この みちを まっすぐ いって、にばんめの かどを みぎです！',
        },
        npcTranslation: {
          en: 'Oh, in that case, go straight down this street and turn right at the second corner!',
          es: '¡Ah, entonces sigue derecho por esta calle y dobla a la derecha en la segunda esquina!',
        },
        prompt: {
          en: 'Clarify how far it is or whether walking or the subway is better.',
          es: 'Pregunta a qué distancia queda o si conviene ir caminando o en subte.',
        },
        choices: [
          {
            id: 's3-n3-route-c1',
            intent: {
              en: 'Ask how long it takes on foot',
              es: 'Preguntar cuánto se tarda caminando',
            },
            tone: 'polite',
            jp: {
              ruby: '歩[ある]いて どのくらいですか。',
              kana: 'あるいて どのくらいですか。',
              romaji: 'Aruite dono kurai desu ka.',
              tts: 'あるいて どのくらいですか。',
            },
            translation: {
              en: 'About how long is it on foot?',
              es: '¿Cuánto se tarda más o menos caminando?',
            },
            tiles: [
              {
                id: 'aruite',
                jp: { ruby: '歩[ある]いて', kana: 'あるいて', romaji: 'aruite' },
                role: 'verb',
                gloss: { en: 'walking / on foot', es: 'caminando' },
              },
              {
                id: 'donokurai',
                jp: { ruby: 'どのくらい', kana: 'どのくらい', romaji: 'dono kurai' },
                role: 'time',
                gloss: { en: 'about how long', es: 'cuánto tiempo aprox.' },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'expr',
                gloss: { en: 'is it?', es: '¿es?' },
              },
              {
                id: 'ikura-dist',
                jp: { ruby: 'いくら', kana: 'いくら', romaji: 'ikura' },
                role: 'expr',
                gloss: { en: 'how much (price)', es: 'cuánto cuesta' },
              },
              {
                id: 'arukimasu-dist',
                jp: { ruby: '歩[ある]きます', kana: 'あるきます', romaji: 'arukimasu' },
                role: 'verb',
                gloss: { en: 'walk (masu-form)', es: 'camino' },
              },
            ],
            acceptedTileSequences: [['aruite', 'donokurai', 'desuka']],
            rapportDelta: 2,
            culturalNote: {
              en: '歩[ある]いてどのくらいですか is pure travel gold—short, natural, and essential when deciding between strolling Tokyo backstreets or hopping on a train.',
              es: '歩[ある]いてどのくらいですか vale oro al viajar: corta, natural e ideal para decidir entre caminar por las callecitas de Tokio o tomar el tren.',
            },
            nextNodeId: 's3-n4-walk',
          },
          {
            id: 's3-n3-route-c2',
            intent: {
              en: 'Ask whether walking or taking the subway is better',
              es: 'Preguntar si es mejor caminar o tomar el subte',
            },
            tone: 'polite',
            jp: {
              ruby: '地下鉄[ちかてつ]と 歩[ある]くの、どちらが いいですか。',
              kana: 'ちかてつと あるくの、どちらが いいですか。',
              romaji: 'Chikatetsu to aruku no, dochira ga ii desu ka.',
              tts: 'ちかてつと あるくの、どちらが いいですか。',
            },
            translation: {
              en: 'Between taking the subway and walking, which is better?',
              es: 'Entre tomar el subte y caminar, ¿cuál conviene más?',
            },
            tiles: [
              {
                id: 'chikatetsuto',
                jp: { ruby: '地下鉄[ちかてつ]と', kana: 'ちかてつと', romaji: 'chikatetsu to' },
                role: 'noun',
                gloss: { en: 'subway and', es: 'subte y' },
              },
              {
                id: 'arukuno',
                jp: { ruby: '歩[ある]くの', kana: 'あるくの', romaji: 'aruku no' },
                role: 'verb',
                gloss: { en: 'walking', es: 'caminar' },
              },
              {
                id: 'dochira',
                jp: { ruby: 'どちら', kana: 'どちら', romaji: 'dochira' },
                role: 'noun',
                gloss: { en: 'which of the two', es: 'cuál de los dos' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject (ga)', es: 'sujeto (ga)' },
              },
              {
                id: 'iidesuka',
                jp: { ruby: 'いいですか', kana: 'いいですか', romaji: 'ii desu ka' },
                role: 'adj',
                gloss: { en: 'is better?', es: '¿es mejor?' },
              },
              {
                id: 'nani-dist',
                jp: { ruby: '何[なに]', kana: 'なに', romaji: 'nani' },
                role: 'noun',
                gloss: { en: 'what', es: 'qué' },
              },
            ],
            acceptedTileSequences: [['chikatetsuto', 'arukuno', 'dochira', 'ga', 'iidesuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'A と B、どちらがいいですか ("Between A and B, which is better?") lets locals give you practical advice right away.',
              es: 'A と B、どちらがいいですか ("Entre A y B, ¿cuál conviene?") le facilita a la persona darte un consejo práctico al instante.',
            },
            nextNodeId: 's3-n4-walk',
          },
        ],
      },

      's3-n3-rushed': {
        id: 's3-n3-rushed',
        stepNumber: 3,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Aoi steps slightly back toward the crosswalk, giving a quick, polite gesture down the avenue.',
          es: 'Aoi da un pequeño paso hacia el cruce peatonal y señala rápido por la avenida con cortesía.',
        },
        npcLine: {
          ruby: 'えっと…まっすぐ 行[い]って、右[みぎ]です。すみません、ちょっと 急[いそ]いで いて…',
          kana: 'えっと…まっすぐ いって、みぎです。すみません、ちょっと いそいで いて…',
          romaji: 'Etto... massugu itte, migi desu. Sumimasen, chotto isoide ite...',
          tts: 'えっと、まっすぐ いって、みぎです。すみません、ちょっと いそいで いて。',
        },
        npcTranslation: {
          en: 'Um… go straight and turn right. Sorry, I’m in a bit of a hurry…',
          es: 'Mmm… sigue derecho y a la derecha. Disculpa, ando un poco apurada…',
        },
        prompt: {
          en: 'She is in a rush—how do you respond?',
          es: 'Ella anda apurada; ¿cómo reaccionas?',
        },
        choices: [
          {
            id: 's3-n3-rushed-c1',
            intent: {
              en: 'Apologize politely for taking her time',
              es: 'Disculparte con cortesía por haberla demorado',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません！お時間[じかん]を 取[と]って すみませんでした。',
              kana: 'すみません！おじかんを とって すみませんでした。',
              romaji: 'Sumimasen! Ojikan o totte sumimasen deshita.',
              tts: 'すみません！おじかんを とって すみませんでした。',
            },
            translation: {
              en: 'I’m sorry! Sorry for taking up your time.',
              es: '¡Perdón! Disculpa por haberte quitado tiempo.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me / sorry', es: 'perdón' },
              },
              {
                id: 'ojikano',
                jp: { ruby: 'お時間[じかん]を', kana: 'おじかんを', romaji: 'ojikan o' },
                role: 'time',
                gloss: { en: 'your time', es: 'tu tiempo' },
              },
              {
                id: 'totte',
                jp: { ruby: '取[と]って', kana: 'とって', romaji: 'totte' },
                role: 'verb',
                gloss: { en: 'taking', es: 'quitar' },
              },
              {
                id: 'sumimasendeshita',
                jp: { ruby: 'すみませんでした', kana: 'すみませんでした', romaji: 'sumimasen deshita' },
                role: 'expr',
                gloss: { en: 'I was sorry (polite past)', es: 'disculpa (pasado cortés)' },
              },
              {
                id: 'arigatou-dist',
                jp: { ruby: 'おはよう', kana: 'おはよう', romaji: 'ohayou' },
                role: 'expr',
                gloss: { en: 'morning (casual)', es: 'buen día (informal)' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'ojikano', 'totte', 'sumimasendeshita']],
            rapportDelta: 2,
            culturalNote: {
              en: 'お時間[じかん]を取[と]ってすみませんでした shows real Japanese awareness—acknowledging someone’s busy schedule instantly warms their tone.',
              es: 'お時間[じかん]を取[と]ってすみませんでした demuestra gran sensibilidad cultural; reconocer que alguien está apurado suaviza todo al instante.',
            },
            nextNodeId: 's3-n4-hurry',
          },
          {
            id: 's3-n3-rushed-c2',
            intent: {
              en: 'Fire one more blunt question without thanking her',
              es: 'Hacerle otra pregunta brusca sin darle las gracias',
            },
            tone: 'direct',
            jp: {
              ruby: '歩[ある]いて 何分[なんぷん]？遠[とお]い？',
              kana: 'あるいて なんぷん？とおい？',
              romaji: 'Aruite nanpun? Tooi?',
              tts: 'あるいて なんぷん？とおい？',
            },
            translation: {
              en: 'How many minutes walking? Far?',
              es: '¿Cuántos minutos caminando? ¿Es lejos?',
            },
            tiles: [
              {
                id: 'aruite',
                jp: { ruby: '歩[ある]いて', kana: 'あるいて', romaji: 'aruite' },
                role: 'verb',
                gloss: { en: 'walking', es: 'caminando' },
              },
              {
                id: 'nanpun',
                jp: { ruby: '何分[なんぷん]', kana: 'なんぷん', romaji: 'nanpun' },
                role: 'time',
                gloss: { en: 'how many minutes', es: 'cuántos minutos' },
              },
              {
                id: 'tooi',
                jp: { ruby: '遠[とお]い', kana: 'とおい', romaji: 'tooi' },
                role: 'adj',
                gloss: { en: 'far (plain)', es: 'lejos (informal)' },
              },
              {
                id: 'chikai-dist',
                jp: { ruby: '近[ちか]い', kana: 'ちかい', romaji: 'chikai' },
                role: 'adj',
                gloss: { en: 'near', es: 'cerca' },
              },
            ],
            acceptedTileSequences: [['aruite', 'nanpun', 'tooi']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Keeping up plain-form questions when someone already said ちょっと急[いそ]いでいて… pushes them to wrap up and hurry away.',
              es: 'Seguir con preguntas informales cuando alguien ya te avisó ちょっと急[いそ]いでいて… hace que quiera cerrar rápido e irse.',
            },
            nextNodeId: 's3-n4-hurry',
          },
        ],
      },

      's3-n4-walk': {
        id: 's3-n4-walk',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Aoi grins brightly as the crosswalk signal chimes green, gesturing toward the bakery corner ahead.',
          es: 'Aoi sonríe encantada mientras suena el semáforo en verde y señala la esquina de la panadería más adelante.',
        },
        npcLine: {
          ruby: '歩[ある]いて 七分[ななふん]ぐらいですよ！ちょうど 途中[とちゅう]まで 一緒[いっしょ]に 行[い]きましょうか。',
          kana: 'あるいて ななふんぐらいですよ！ちょうど とちゅうまで いっしょに いきましょうか。',
          romaji: 'Aruite nanafun gurai desu yo! Choudo tochuu made issho ni ikimashou ka.',
          tts: 'あるいて ななふんぐらいですよ！ちょうど とちゅうまで いっしょに いきましょうか。',
        },
        npcTranslation: {
          en: 'It’s only about a seven-minute walk! I’m heading that way anyway—shall we walk part of the way together?',
          es: '¡Son solo unos siete minutos caminando! Justo voy para ese lado, ¿te acompaño un tramo?',
        },
        prompt: {
          en: 'Respond warmly to Aoi’s kindness.',
          es: 'Responde con calidez a la amabilidad de Aoi.',
        },
        choices: [
          {
            id: 's3-n4-walk-c1',
            intent: {
              en: 'Accept gratefully and walk with her to the corner',
              es: 'Aceptar con gratitud y caminar con ella hasta la esquina',
            },
            tone: 'warm',
            jp: {
              ruby: '本当[ほんとう]ですか！よろしく お願[ねが]いします！',
              kana: 'ほんとうですか！よろしく おねがいします！',
              romaji: 'Hontou desu ka! Yoroshiku onegaishimasu!',
              tts: 'ほんとうですか！よろしく おねがいします！',
            },
            translation: {
              en: 'Really?! Yes, please—thank you so much!',
              es: '¿En serio? ¡Sí, por favor, muchas gracias!',
            },
            tiles: [
              {
                id: 'hontoudesuka',
                jp: { ruby: '本当[ほんとう]ですか', kana: 'ほんとうですか', romaji: 'hontou desu ka' },
                role: 'expr',
                gloss: { en: 'really?', es: '¿en serio?' },
              },
              {
                id: 'yoroshiku',
                jp: { ruby: 'よろしく', kana: 'よろしく', romaji: 'yoroshiku' },
                role: 'expr',
                gloss: { en: 'kindly / warmly', es: 'con mucho gusto' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please (in your care)', es: 'por favor / gracias de antemano' },
              },
              {
                id: 'iie-dist',
                jp: { ruby: 'いいえ', kana: 'いいえ', romaji: 'iie' },
                role: 'expr',
                gloss: { en: 'no', es: 'no' },
              },
            ],
            acceptedTileSequences: [['hontoudesuka', 'yoroshiku', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Many Tokyo locals genuinely love guiding polite travelers to the next corner—accepting warmly with 本当[ほんとう]ですか！よろしくお願[ねが]いします！ makes their day too.',
              es: 'A mucha gente en Tokio le encanta acompañar a un viajero amable hasta la esquina; aceptar con 本当[ほんとう]ですか！よろしくお願[ねが]いします！ también le alegra el día.',
            },
            nextNodeId: 's3-end-gold',
          },
          {
            id: 's3-n4-walk-c2',
            intent: {
              en: 'Thank her warmly and say you can find it easily from here',
              es: 'Agradecerle con calidez y decirle que desde aquí llegas bien',
            },
            tone: 'polite',
            jp: {
              ruby: 'ご親切[しんせつ]に ありがとうございます！大丈夫[だいじょうぶ]です。',
              kana: 'ごしんせつに ありがとうございます！だいじょうぶです。',
              romaji: 'Goshinsetsu ni arigatou gozaimasu! Daijoubu desu.',
              tts: 'ごしんせつに ありがとうございます！だいじょうぶです。',
            },
            translation: {
              en: 'Thank you for being so kind! I’ll be fine from here.',
              es: '¡Muchas gracias por tanta amabilidad! Desde aquí llego bien.',
            },
            tiles: [
              {
                id: 'goshinsetsu',
                jp: { ruby: 'ご親切[しんせつ]に', kana: 'ごしんせつに', romaji: 'goshinsetsu ni' },
                role: 'expr',
                gloss: { en: 'for your kindness', es: 'por tu amabilidad' },
              },
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとうございます', kana: 'ありがとうございます', romaji: 'arigatou gozaimasu' },
                role: 'expr',
                gloss: { en: 'thank you very much', es: 'muchas gracias' },
              },
              {
                id: 'daijoubu',
                jp: { ruby: '大丈夫[だいじょうぶ]です', kana: 'だいじょうぶです', romaji: 'daijoubu desu' },
                role: 'adj',
                gloss: { en: 'I’m all good / fine', es: 'así está bien / no hace falta' },
              },
              {
                id: 'dame-dist',
                jp: { ruby: 'だめです', kana: 'だめです', romaji: 'dame desu' },
                role: 'adj',
                gloss: { en: 'no good', es: 'no se puede' },
              },
            ],
            acceptedTileSequences: [['goshinsetsu', 'arigatou', 'daijoubu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'ご親切[しんせつ]にありがとうございます ("Thank you for your kindness") is a lovely, graceful way to decline extra trouble while keeping things warm.',
              es: 'ご親切[しんせつ]にありがとうございます ("Gracias por tu amabilidad") es una forma encantadora de agradecer sin dar más molestias y manteniendo toda la calidez.',
            },
            nextNodeId: 's3-end-silver',
          },
        ],
      },

      's3-n4-hurry': {
        id: 's3-n4-hurry',
        stepNumber: 4,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'The crosswalk light begins blinking. Aoi gives a quick polite nod and adjusts her bag strap.',
          es: 'La luz del semáforo empieza a parpadear. Aoi asiente rápido con educación y se acomoda la correa del bolso.',
        },
        npcLine: {
          ruby: '歩[ある]いて 七分[ななふん]ぐらいです。地図[ちず]アプリを 見[み]た ほうが わかりやすいですよ。',
          kana: 'あるいて ななふんぐらいです。ちずアプリを みた ほうが わかりやすいですよ。',
          romaji: 'Aruite nanafun gurai desu. Chizu apuri o mita hou ga wakariyasui desu yo.',
          tts: 'あるいて ななふんぐらいです。ちずアプリを みた ほうが わかりやすいですよ。',
        },
        npcTranslation: {
          en: 'About seven minutes on foot. Checking a map app might be easier to follow.',
          es: 'Son unos siete minutos caminando. Quizás te sea más fácil verlo en la app de mapas.',
        },
        prompt: {
          en: 'How do you part ways before the crosswalk closes?',
          es: '¿Cómo te despides antes de que cambie el semáforo?',
        },
        choices: [
          {
            id: 's3-n4-hurry-c1',
            intent: {
              en: 'Thank her sincerely and let her catch the green light',
              es: 'Agradecerle sinceramente y dejarla cruzar tranquila',
            },
            tone: 'polite',
            jp: {
              ruby: 'ありがとう ございました！お気[き]を つけて！',
              kana: 'ありがとう ございました！おきを つけて！',
              romaji: 'Arigatou gozaimashita! Oki o tsukete!',
              tts: 'ありがとう ございました！おきを つけて！',
            },
            translation: {
              en: 'Thank you very much! Take care!',
              es: '¡Muchas gracias! ¡Que te vaya bien!',
            },
            tiles: [
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとう', kana: 'ありがとう', romaji: 'arigatou' },
                role: 'expr',
                gloss: { en: 'thank you', es: 'gracias' },
              },
              {
                id: 'gozaimashita',
                jp: { ruby: 'ございました', kana: 'ございました', romaji: 'gozaimashita' },
                role: 'expr',
                gloss: { en: 'polite past ending', es: 'cierre cortés' },
              },
              {
                id: 'okiotsukete',
                jp: { ruby: 'お気[き]を つけて', kana: 'おきを つけて', romaji: 'oki o tsukete' },
                role: 'expr',
                gloss: { en: 'take care', es: 'cuídate / que te vaya bien' },
              },
              {
                id: 'sayounara-dist',
                jp: { ruby: 'さようなら', kana: 'さようなら', romaji: 'sayounara' },
                role: 'expr',
                gloss: { en: 'farewell (final)', es: 'adiós definitivo' },
              },
            ],
            acceptedTileSequences: [['arigatou', 'gozaimashita', 'okiotsukete']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Even a rushed encounter ends on a bright note with ありがとうございました！お気[き]をつけて！',
              es: 'Incluso un cruce apurado termina de la mejor manera cuando cierras con ありがとうございました！お気[き]をつけて！',
            },
            nextNodeId: 's3-end-silver',
          },
          {
            id: 's3-n4-hurry-c2',
            intent: {
              en: 'Mutter a casual "got it" and walk off without thanking her',
              es: 'Decir un "bueno, listo" informal y seguir sin agradecer',
            },
            tone: 'direct',
            jp: {
              ruby: 'わかった、じゃあね。',
              kana: 'わかった、じゃあね。',
              romaji: 'Wakatta, jaa ne.',
              tts: 'わかった、じゃあね。',
            },
            translation: {
              en: 'Got it, see ya.',
              es: 'Listo, nos vemos.',
            },
            tiles: [
              {
                id: 'wakatta',
                jp: { ruby: 'わかった', kana: 'わかった', romaji: 'wakatta' },
                role: 'verb',
                gloss: { en: 'got it (plain)', es: 'entendí (informal)' },
              },
              {
                id: 'jaa',
                jp: { ruby: 'じゃあ', kana: 'じゃあ', romaji: 'jaa' },
                role: 'expr',
                gloss: { en: 'well then', es: 'bueno' },
              },
              {
                id: 'ne',
                jp: { ruby: 'ね', kana: 'ね', romaji: 'ne' },
                role: 'particle',
                gloss: { en: 'casual ending', es: 'cierre informal' },
              },
              {
                id: 'wakarimashita-dist',
                jp: { ruby: 'わかりました', kana: 'わかりました', romaji: 'wakarimashita' },
                role: 'verb',
                gloss: { en: 'understood (polite)', es: 'entendido (cortés)' },
              },
            ],
            acceptedTileSequences: [['wakatta', 'jaa', 'ne']],
            rapportDelta: -1,
            culturalNote: {
              en: 'じゃあね is for close friends—with a stranger who paused to help you, even a quick ありがとうございます makes a huge difference.',
              es: 'じゃあね se usa solo entre amigos cercanos; con un desconocido que se detuvo a ayudarte, hasta un breve ありがとうございます cambia todo.',
            },
            nextNodeId: 's3-end-detour',
          },
        ],
      },
    },
    endings: {
      's3-end-gold': {
        id: 's3-end-gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Guided to the Bakery Corner',
          es: 'Camino compartido hasta la panadería',
        },
        stampLabel: {
          en: 'Local Kindness',
          es: 'Amabilidad local',
        },
        closingLine: {
          ruby: 'ほら、あの 赤[あか]い 鳥居[とりい]が 見[み]えますよ！気[き]を つけて 行[い]って くださいね。',
          kana: 'ほら、あの あかい とりいが みえますよ！きを つけて いって くださいね。',
          romaji: 'Hora, ano akai torii ga miemasu yo! Ki o tsukete itte kudasai ne.',
          tts: 'ほら、あの あかい とりいが みえますよ！きを つけて いって くださいね。',
        },
        closingTranslation: {
          en: 'Look, you can see that red torii gate right there! Have a wonderful visit!',
          es: '¡Mira, ya se ve aquel portal torii rojo! ¡Que disfrutes muchísimo el paseo!',
        },
        summary: {
          en: 'Aoi walks with you to the bakery corner, points out the vermilion shrine gate tucked behind cedar trees, and even tips you off to their melonpan.',
          es: 'Aoi camina contigo hasta la esquina de la panadería, te señala el portal rojo del santuario entre los cedros y hasta te recomienda el melonpan del lugar.',
        },
        culturalTakeaway: {
          en: 'Starting with すみません、ちょっとよろしいですか unlocks Japan’s legendary everyday kindness—people often go out of their way to guide you.',
          es: 'Empezar con すみません、ちょっとよろしいですか abre la puerta a la famosa amabilidad cotidiana de Japón; mucha gente incluso te acompaña un tramo.',
        },
        xpReward: 120,
      },
      's3-end-silver': {
        id: 's3-end-silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Clear Route Found',
          es: 'Rumbo claro hacia el santuario',
        },
        stampLabel: {
          en: 'Street Navigator',
          es: 'Navegante urbano',
        },
        closingLine: {
          ruby: 'はい！二番目[にばんめ]の 角[かど]を 右[みぎ]ですよ。楽[たの]しんで くださいね！',
          kana: 'はい！にばんめの かどを みぎですよ。たのしんで くださいね！',
          romaji: 'Hai! Nibanme no kado o migi desu yo. Tanoshinde kudasai ne!',
          tts: 'はい！にばんめの かどを みぎですよ。たのしんで くださいね！',
        },
        closingTranslation: {
          en: 'Yes! Right at the second corner. Enjoy your walk!',
          es: '¡Sí! A la derecha en la segunda esquina. ¡Que disfrutes el recorrido!',
        },
        summary: {
          en: 'With clear step-by-step directions and walking time confirmed, you stroll past the neighborhood bakery and spot your destination right on cue.',
          es: 'Con las indicaciones claras y el tiempo a pie confirmado, caminas pasando la panadería del barrio y encuentras tu destino sin dar una sola vuelta.',
        },
        culturalTakeaway: {
          en: 'Pairing clear landmark words (まっすぐ, 二番目[にばんめ]の角[かど]を右[みぎ]) with 歩[ある]いてどのくらいですか makes exploring Tokyo on foot effortless.',
          es: 'Combinar referencias claras (まっすぐ, 二番目[にばんめ]の角[かど]を右[みぎ]) con 歩[ある]いてどのくらいですか vuelve facilísimo recorrer Tokio a pie.',
        },
        xpReward: 90,
      },
      's3-end-detour': {
        id: 's3-end-detour',
        tier: 'detour',
        npcMood: 'hesitant',
        title: {
          en: 'Rushed Crosswalk Detour',
          es: 'Un rodeo apurado en el cruce',
        },
        stampLabel: {
          en: 'Cushion Phrase Lesson',
          es: 'Lección de cortesía callejera',
        },
        closingLine: {
          ruby: 'すみません、急[いそ]いで いるので 失礼[しつれい]しますね！',
          kana: 'すみません、いそいで いるので しつれいしますね！',
          romaji: 'Sumimasen, isoide iru node shitsurei shimasu ne!',
          tts: 'すみません、いそいで いるので しつれいしますね！',
        },
        closingTranslation: {
          en: 'Sorry, I’m in a hurry so I’ll excuse myself!',
          es: 'Disculpa, voy apurada así que con permiso.',
        },
        summary: {
          en: 'Aoi gives a quick polite bow and hurries across before the light turns red. You take an extra block’s detour before spotting the shrine gate on your own.',
          es: 'Aoi hace una reverencia rápida y cruza antes de que el semáforo cambie a rojo. Das una vuelta extra de una cuadra hasta encontrar el santuario por tu cuenta.',
        },
        culturalTakeaway: {
          en: 'In Japanese, a tiny cushion—すみません at the start and ありがとうございます at the end—completely transforms how strangers respond.',
          es: 'En japonés, un pequeño marco de cortesía —すみません al empezar y ありがとうございます al cerrar— transforma por completo la respuesta de la gente.',
        },
        xpReward: 60,
      },
    },
    keyPhrases: [
      {
        id: 's3-kp-1',
        jp: {
          ruby: 'すみません、ちょっと よろしいですか。',
          kana: 'すみません、ちょっと よろしいですか。',
          romaji: 'Sumimasen, chotto yoroshii desu ka.',
          tts: 'すみません、ちょっと よろしいですか。',
        },
        meaning: {
          en: 'Excuse me, do you have a quick moment?',
          es: 'Disculpa, ¿tendrías un momentito?',
        },
        note: {
          en: 'The safest, warmest opener for approaching strangers or staff anywhere in Japan.',
          es: 'La forma más segura y cálida de acercarte a un desconocido o empleado en Japón.',
        },
      },
      {
        id: 's3-kp-2',
        jp: {
          ruby: '歩[ある]いて どのくらいですか。',
          kana: 'あるいて どのくらいですか。',
          romaji: 'Aruite dono kurai desu ka.',
          tts: 'あるいて どのくらいですか。',
        },
        meaning: {
          en: 'About how long is it on foot?',
          es: '¿Cuánto se tarda más o menos caminando?',
        },
        note: {
          en: 'Use 歩[ある]いて (walking) or 電車[でんしゃ]で (by train) before どのくらいですか.',
          es: 'Usa 歩[ある]いて (caminando) o 電車[でんしゃ]で (en tren) antes de どのくらいですか.',
        },
      },
      {
        id: 's3-kp-3',
        jp: {
          ruby: 'この 辺[あた]りに 神社[じんじゃ]は ありますか。',
          kana: 'この あたりに じんじゃは ありますか。',
          romaji: 'Kono atari ni jinja wa arimasu ka.',
          tts: 'この あたりに じんじゃは ありますか。',
        },
        meaning: {
          en: 'Is there a shrine around here?',
          es: '¿Hay un santuario por esta zona?',
        },
        note: {
          en: 'Swap 神社[じんじゃ] for コンビニ (convenience store), 駅[えき] (station), or カフェ (café).',
          es: 'Cambia 神社[じんじゃ] por コンビニ (konbini), 駅[えき] (estación) o カフェ (café).',
        },
      },
      {
        id: 's3-kp-4',
        jp: {
          ruby: 'ご親切[しんせつ]に ありがとうございます！',
          kana: 'ごしんせつに ありがとうございます！',
          romaji: 'Goshinsetsu ni arigatou gozaimasu!',
          tts: 'ごしんせつに ありがとうございます！',
        },
        meaning: {
          en: 'Thank you for your kindness!',
          es: '¡Muchas gracias por tu amabilidad!',
        },
        note: {
          en: 'A heartfelt step up from plain ありがとう when someone truly helps you out.',
          es: 'Un agradecimiento mucho más sentido que un simple ありがとう cuando alguien te da una mano.',
        },
      },
    ],
  },

  // =========================================================================
  // SCENARIO 4: Hotel / Ryokan Early Check-In
  // =========================================================================
  {
    id: 'hotel-ryokan-checkin',
    order: 4,
    category: 'transit',
    difficulty: 'everyday',
    title: {
      en: 'Early Arrival at the Ryokan',
      es: 'Llegada temprana al ryokan',
    },
    titleJp: {
      ruby: '旅館[りょかん]の チェックイン',
      kana: 'りょかんの チェックイン',
      romaji: 'Ryokan no chekkuin',
      tts: 'りょかんの チェックイン',
    },
    tagline: {
      en: 'Arrive ahead of check-in, politely store your bags, and ask about inn amenities and local sentō.',
      es: 'Llega antes del horario de check-in, pide guardar tu equipaje con cortesía y pregunta por los servicios y baños termales del lugar.',
    },
    location: {
      en: 'Yanaka Maple Ryokan · Front Desk',
      es: 'Ryokan Yanaka Maple · Recepción',
    },
    timeOfDay: {
      en: 'Midday · 12:30 PM (Early Arrival)',
      es: 'Mediodía · 12:30 PM (llegada temprana)',
    },
    backgroundUrl: 'art/scene-japanese-home.jpg',
    npc: {
      name: 'Keiko',
      nameJp: {
        ruby: '恵子[けいこ]',
        kana: 'けいこ',
        romaji: 'Keiko',
      },
      role: {
        en: 'Gracious ryokan front-desk host',
        es: 'Anfitriona de recepción del ryokan',
      },
      voice: 'female',
      avatarEmoji: '🍵',
      accentColor: '#8B5A3C',
    },
    startNodeId: 's4-n1',
    nodes: {
      's4-n1': {
        id: 's4-n1',
        stepNumber: 1,
        npcMood: 'warm',
        stageDirection: {
          en: 'The wooden door slides open to the calm scent of tatami and cedar. Keiko bows gracefully behind the reception desk.',
          es: 'La puerta corrediza de madera se abre y te recibe un suave aroma a tatami y cedro. Keiko te saluda con una reverencia elegante desde la recepción.',
        },
        npcLine: {
          ruby: 'いらっしゃいませ。ご予約[よやく]の お客様[きゃくさま]でしょうか。',
          kana: 'いらっしゃいませ。ごよやくの おきゃくさまでしょうか。',
          romaji: 'Irasshaimase. Goyoyaku no okyakusama deshou ka.',
          tts: 'いらっしゃいませ。ごよやくの おきゃくさまでしょうか。',
        },
        npcTranslation: {
          en: 'Welcome. Do you have a reservation with us?',
          es: 'Bienvenido. ¿Tiene una reserva con nosotros?',
        },
        prompt: {
          en: 'Greet Keiko and explain that you have a reservation and arrived early.',
          es: 'Saluda a Keiko y explícale que tienes reserva y llegaste temprano.',
        },
        choices: [
          {
            id: 's4-n1-c1',
            intent: {
              en: 'Confirm your reservation politely and note you arrived early',
              es: 'Confirmar tu reserva con cortesía y avisar que llegaste temprano',
            },
            tone: 'polite',
            jp: {
              ruby: 'はい、予約[よやく]して います。ちょっと 早[はや]く 着[つ]きました。',
              kana: 'はい、よやくして います。ちょっと はやく つきました。',
              romaji: 'Hai, yoyaku shite imasu. Chotto hayaku tsukimashita.',
              tts: 'はい、予約しています。ちょっと早く着きました。',
            },
            translation: {
              en: 'Yes, I have a reservation. I arrived a little early.',
              es: 'Sí, tengo una reserva. Llegué un poquito temprano.',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'yoyakushite',
                jp: { ruby: '予約[よやく]して います', kana: 'よやくして います', romaji: 'yoyaku shite imasu' },
                role: 'verb',
                gloss: { en: 'have a reservation', es: 'tengo reserva' },
              },
              {
                id: 'chotto',
                jp: { ruby: 'ちょっと', kana: 'ちょっと', romaji: 'chotto' },
                role: 'expr',
                gloss: { en: 'a little', es: 'un poco' },
              },
              {
                id: 'hayaku',
                jp: { ruby: '早[はや]く', kana: 'はやく', romaji: 'hayaku' },
                role: 'adj',
                gloss: { en: 'early', es: 'temprano' },
              },
              {
                id: 'tsukimashita',
                jp: { ruby: '着[つ]きました', kana: 'つきました', romaji: 'tsukimashita' },
                role: 'verb',
                gloss: { en: 'arrived', es: 'llegué' },
              },
              {
                id: 'osoku-dist',
                jp: { ruby: '遅[おそ]く', kana: 'おそく', romaji: 'osoku' },
                role: 'adj',
                gloss: { en: 'late', es: 'tarde' },
              },
            ],
            acceptedTileSequences: [['hai', 'yoyakushite', 'chotto', 'hayaku', 'tsukimashita']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Acknowledging ちょっと早[はや]く着[つ]きました ("I arrived a bit early") shows thoughtful consideration for ryokan housekeeping schedules.',
              es: 'Aclarar ちょっと早[はや]く着[つ]きました ("Llegué un poquito temprano") muestra mucha consideración por los tiempos de preparación del ryokan.',
            },
            nextNodeId: 's4-n2-luggage',
          },
          {
            id: 's4-n1-c2',
            intent: {
              en: 'Greet warmly and confirm your two-night booking',
              es: 'Saludar con calidez y confirmar tu reserva de dos noches',
            },
            tone: 'warm',
            jp: {
              ruby: 'こんにちは！二泊[にはく]で 予約[よやく]して います。',
              kana: 'こんにちは！にはくで よやくして います。',
              romaji: 'Konnichiwa! Nihaku de yoyaku shite imasu.',
              tts: 'こんにちは！にはくで よやくして います。',
            },
            translation: {
              en: 'Hello! I have a reservation for two nights.',
              es: '¡Hola! Tengo una reserva por dos noches.',
            },
            tiles: [
              {
                id: 'konnichiwa',
                jp: { ruby: 'こんにちは', kana: 'こんにちは', romaji: 'konnichiwa' },
                role: 'expr',
                gloss: { en: 'hello', es: 'hola / buenas tardes' },
              },
              {
                id: 'nihaku',
                jp: { ruby: '二泊[にはく]', kana: 'にはく', romaji: 'nihaku' },
                role: 'time',
                gloss: { en: 'two nights (stay)', es: 'dos noches (estadía)' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'for / with (de)', es: 'por (de)' },
              },
              {
                id: 'yoyakushiteimasu',
                jp: { ruby: '予約[よやく]して います', kana: 'よやくして います', romaji: 'yoyaku shite imasu' },
                role: 'verb',
                gloss: { en: 'have reserved', es: 'tengo reservado' },
              },
              {
                id: 'ippaku-dist',
                jp: { ruby: '一泊[いっぱく]', kana: 'いっぱく', romaji: 'ippaku' },
                role: 'time',
                gloss: { en: 'one night', es: 'una noche' },
              },
            ],
            acceptedTileSequences: [['konnichiwa', 'nihaku', 'de', 'yoyakushiteimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: '泊[はく] (haku) is the counter for hotel nights (一泊[いっぱく] = 1 night, 二泊[にはく] = 2 nights)—hearing it brings an immediate impressed smile at any front desk.',
              es: '泊[はく] (haku) es el contador de noches de hotel (一泊[いっぱく] = 1 noche, 二泊[にはく] = 2 noches); usarlo siempre saca una sonrisa de admiración en recepción.',
            },
            nextNodeId: 's4-n2-luggage',
          },
          {
            id: 's4-n1-c3',
            intent: {
              en: 'Demand to enter your room immediately despite being early',
              es: 'Exigir entrar a tu habitación ahora mismo aunque sea temprano',
            },
            tone: 'direct',
            jp: {
              ruby: '早[はや]いけど、今[いま] 部屋[へや]に 入[はい]りたい。',
              kana: 'はやいけど、いま へやに はいりたい。',
              romaji: 'Hayai kedo, ima heya ni hairitai.',
              tts: '早いけど、いま部屋に入りたい。',
            },
            translation: {
              en: 'It’s early, but I want to get into my room now.',
              es: 'Es temprano, pero quiero entrar a la habitación ya.',
            },
            tiles: [
              {
                id: 'hayaikedo',
                jp: { ruby: '早[はや]いけど', kana: 'はやいけど', romaji: 'hayai kedo' },
                role: 'adj',
                gloss: { en: 'it’s early, but (plain)', es: 'es temprano, pero' },
              },
              {
                id: 'ima',
                jp: { ruby: '今[いま]', kana: 'いま', romaji: 'ima' },
                role: 'time',
                gloss: { en: 'now', es: 'ahora' },
              },
              {
                id: 'heya',
                jp: { ruby: '部屋[へや]', kana: 'へや', romaji: 'heya', tts: '部屋' },
                role: 'noun',
                gloss: { en: 'room', es: 'habitación' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'into (ni)', es: 'a / en (ni)' },
              },
              {
                id: 'hairitai',
                jp: { ruby: '入[はい]りたい', kana: 'はいりたい', romaji: 'hairitai' },
                role: 'desire',
                gloss: { en: 'want to enter (plain)', es: 'quiero entrar (informal)' },
              },
              {
                id: 'o-dist',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
            ],
            acceptedTileSequences: [['hayaikedo', 'ima', 'heya', 'ni', 'hairitai']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Japanese hotels and ryokan treat 3:00 PM check-in times with quiet precision; stating a plain demand without 〜てもいいですか feels abrupt.',
              es: 'Los hoteles y ryokan en Japón respetan mucho el horario de check-in de las 3:00 PM; exigir sin usar 〜てもいいですか suena demasiado brusco.',
            },
            nextNodeId: 's4-n2-boundary',
          },
        ],
      },

      's4-n2-luggage': {
        id: 's4-n2-luggage',
        stepNumber: 2,
        npcMood: 'warm',
        stageDirection: {
          en: 'Keiko checks the wooden guestbook with a gentle smile and confirms your reservation.',
          es: 'Keiko revisa el libro de reservas con una sonrisa serena y confirma tu estadía.',
        },
        npcLine: {
          ruby: '確認[かくにん] できました！チェックインは 三時[さんじ]から ですが、いかが なさいますか。',
          kana: 'かくにん できました！チェックインは さんじから ですが、いかが なさいますか。',
          romaji: 'Kakunin dekimashita! Chekkuin wa sanji kara desu ga, ikaga nasaimasu ka.',
          tts: 'かくにん できました！チェックインは さんじから ですが、いかが なさいますか。',
        },
        npcTranslation: {
          en: 'Your booking is confirmed! Check-in starts at 3:00 PM—how would you like to proceed?',
          es: '¡Reserva confirmada! El check-in comienza a las 3:00 PM; ¿qué le gustaría hacer mientras tanto?',
        },
        prompt: {
          en: 'Ask politely about storing your luggage or checking in early.',
          es: 'Pregunta con cortesía si puedes guardar tu equipaje o entrar antes.',
        },
        choices: [
          {
            id: 's4-n2-luggage-c1',
            intent: {
              en: 'Politely ask if you may leave your luggage here',
              es: 'Preguntar con cortesía si puedes dejar tu equipaje guardado',
            },
            tone: 'polite',
            jp: {
              ruby: '荷[に]物[もつ]を 預[あず]けても いいですか。',
              kana: 'にもつを あずけても いいですか。',
              romaji: 'Nimotsu o azukete mo ii desu ka.',
              tts: 'にもつを あずけても いいですか。',
            },
            translation: {
              en: 'May I leave my luggage here?',
              es: '¿Puedo dejar guardado mi equipaje?',
            },
            tiles: [
              {
                id: 'nimotsu',
                jp: { ruby: '荷[に]物[もつ]', kana: 'にもつ', romaji: 'nimotsu' },
                role: 'noun',
                gloss: { en: 'luggage / bags', es: 'equipaje' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
              {
                id: 'azuketemo',
                jp: { ruby: '預[あず]けても', kana: 'あずけても', romaji: 'azukete mo' },
                role: 'verb',
                gloss: { en: 'leave in care of', es: 'dejar a resguardo' },
              },
              {
                id: 'iidesuka',
                jp: { ruby: 'いいですか', kana: 'いいですか', romaji: 'ii desu ka' },
                role: 'expr',
                gloss: { en: 'may I / is it okay?', es: '¿está bien / puedo?' },
              },
              {
                id: 'azukemasu-dist',
                jp: { ruby: '預[あず]けます', kana: 'あずけます', romaji: 'azukemasu' },
                role: 'verb',
                gloss: { en: 'I will leave (direct)', es: 'dejo (directo)' },
              },
              {
                id: 'ni-dist',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'to / in (ni)', es: 'a / en (ni)' },
              },
            ],
            acceptedTileSequences: [['nimotsu', 'o', 'azuketemo', 'iidesuka']],
            rapportDelta: 2,
            culturalNote: {
              en: '荷物[にもつ]を預[あず]けてもいいですか is a Japan travel essential—almost every hotel and ryokan gladly stores bags before check-in and after checkout.',
              es: '荷物[にもつ]を預[あず]けてもいいですか es clave para viajar por Japón; casi todos los hoteles y ryokan guardan valijas con gusto antes del check-in y después del checkout.',
            },
            nextNodeId: 's4-n3-amenities',
          },
          {
            id: 's4-n2-luggage-c2',
            intent: {
              en: 'Politely ask whether early check-in is possible',
              es: 'Preguntar con educación si es posible hacer check-in antes',
            },
            tone: 'polite',
            jp: {
              ruby: '早[はや]めに チェックイン できますか。',
              kana: 'はやめに チェックイン できますか。',
              romaji: 'Hayame ni chekkuin dekimasu ka.',
              tts: 'はやめに チェックイン できますか。',
            },
            translation: {
              en: 'Would it be possible to check in a bit early?',
              es: '¿Sería posible hacer el check-in un poco antes?',
            },
            tiles: [
              {
                id: 'hayameni',
                jp: { ruby: '早[はや]めに', kana: 'はやめに', romaji: 'hayame ni' },
                role: 'time',
                gloss: { en: 'a bit early', es: 'un poco antes' },
              },
              {
                id: 'chekkuin',
                jp: { ruby: 'チェックイン', kana: 'チェックイン', romaji: 'chekkuin' },
                role: 'noun',
                gloss: { en: 'check-in', es: 'check-in' },
              },
              {
                id: 'dekimasuka',
                jp: { ruby: 'できますか', kana: 'できますか', romaji: 'dekimasu ka' },
                role: 'verb',
                gloss: { en: 'is it possible?', es: '¿se puede?' },
              },
              {
                id: 'shimasuka-dist',
                jp: { ruby: 'しますか', kana: 'しますか', romaji: 'shimasu ka' },
                role: 'verb',
                gloss: { en: 'do you do?', es: '¿haces?' },
              },
            ],
            acceptedTileSequences: [['hayameni', 'chekkuin', 'dekimasuka']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Framing the question with できますか ("is it possible?") gives the host graceful room to check housekeeping without feeling pressured.',
              es: 'Formular la pregunta con できますか ("¿es posible?") le da a la anfitriona espacio cómodo para revisar si la habitación ya está lista.',
            },
            nextNodeId: 's4-n3-amenities',
          },
        ],
      },

      's4-n2-boundary': {
        id: 's4-n2-boundary',
        stepNumber: 2,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Keiko keeps her poised, hospitable smile and gives a deep, graceful bow while holding firm on the 3:00 PM policy.',
          es: 'Keiko mantiene una sonrisa serena y hospitalaria y hace una reverencia elegante mientras sostiene con firmeza el horario de las 3:00 PM.',
        },
        npcLine: {
          ruby: '申し訳[もうしわけ] ございません。三時[さんじ]まで お部屋[へや]の 清掃中[せいそうちゅう]で ございます。',
          kana: 'もうしわけ ございません。さんじまで おへやの せいそうちゅうで ございます。',
          romaji: 'Moushiwake gozaimasen. Sanji made oheya no seisouchuu de gozaimasu.',
          tts: 'もうしわけ ございません。さんじまで おへやの せいそうちゅうで ございます。',
        },
        npcTranslation: {
          en: 'I sincerely apologize. Your room is being cleaned until 3:00 PM.',
          es: 'Le pido mil disculpas. La habitación se encuentra en preparación hasta las 3:00 PM.',
        },
        prompt: {
          en: 'Your room isn’t ready yet—how do you handle your suitcase?',
          es: 'Tu habitación todavía no está lista; ¿cómo manejas tu valija?',
        },
        choices: [
          {
            id: 's4-n2-boundary-c1',
            intent: {
              en: 'Soften right away and ask politely to store your luggage',
              es: 'Suavizar el tono enseguida y pedir permiso para guardar tu equipaje',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません！荷[に]物[もつ]を 預[あず]けても いいですか。',
              kana: 'すみません！にもつを あずけても いいですか。',
              romaji: 'Sumimasen! Nimotsu o azukete mo ii desu ka.',
              tts: 'すみません！にもつを あずけても いいですか。',
            },
            translation: {
              en: 'I’m sorry! May I leave my luggage here in the meantime?',
              es: '¡Disculpe! ¿Puedo dejar guardado mi equipaje mientras tanto?',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'sorry / excuse me', es: 'disculpe' },
              },
              {
                id: 'nimotsu',
                jp: { ruby: '荷[に]物[もつ]', kana: 'にもつ', romaji: 'nimotsu' },
                role: 'noun',
                gloss: { en: 'luggage', es: 'equipaje' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
              {
                id: 'azuketemo',
                jp: { ruby: '預[あず]けても', kana: 'あずけても', romaji: 'azukete mo' },
                role: 'verb',
                gloss: { en: 'leave in care of', es: 'dejar guardado' },
              },
              {
                id: 'iidesuka',
                jp: { ruby: 'いいですか', kana: 'いいですか', romaji: 'ii desu ka' },
                role: 'expr',
                gloss: { en: 'may I?', es: '¿puedo?' },
              },
              {
                id: 'ga-dist',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject (ga)', es: 'sujeto (ga)' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'nimotsu', 'o', 'azuketemo', 'iidesuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Switching to 〜てもいいですか immediately restores warmth—Japanese hospitality meets politeness with double warmth.',
              es: 'Pasar a 〜てもいいですか recupera la calidez al instante; la hospitalidad japonesa siempre responde a la cortesía con el doble de cariño.',
            },
            nextNodeId: 's4-n3-amenities',
          },
          {
            id: 's4-n2-boundary-c2',
            intent: {
              en: 'Just announce you’re leaving your bag there without asking',
              es: 'Anunciar directamente que vas a dejar tu valija ahí sin pedir permiso',
            },
            tone: 'direct',
            jp: {
              ruby: 'じゃあ、荷[に]物[もつ]を ここに 置[お]きます。',
              kana: 'じゃあ、にもつを ここに おきます。',
              romaji: 'Jaa, nimotsu o koko ni okimasu.',
              tts: 'じゃあ、にもつを ここに おきます。',
            },
            translation: {
              en: 'Fine, I’ll just leave my luggage here.',
              es: 'Bueno, entonces dejo mi equipaje aquí.',
            },
            tiles: [
              {
                id: 'jaa',
                jp: { ruby: 'じゃあ', kana: 'じゃあ', romaji: 'jaa' },
                role: 'expr',
                gloss: { en: 'well then', es: 'entonces' },
              },
              {
                id: 'nimotsu',
                jp: { ruby: '荷[に]物[もつ]', kana: 'にもつ', romaji: 'nimotsu' },
                role: 'noun',
                gloss: { en: 'luggage', es: 'equipaje' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
              {
                id: 'kokoni',
                jp: { ruby: 'ここに', kana: 'ここに', romaji: 'koko ni' },
                role: 'noun',
                gloss: { en: 'right here', es: 'aquí' },
              },
              {
                id: 'okimasu',
                jp: { ruby: '置[お]きます', kana: 'おきます', romaji: 'okimasu' },
                role: 'verb',
                gloss: { en: 'will put/leave', es: 'dejo' },
              },
              {
                id: 'okitemo-dist',
                jp: { ruby: '置[お]いても', kana: 'おいても', romaji: 'oite mo' },
                role: 'verb',
                gloss: { en: 'even if I put', es: 'si dejo' },
              },
            ],
            acceptedTileSequences: [['jaa', 'nimotsu', 'o', 'kokoni', 'okimasu']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Announcing ここに置[お]きます ("I’m putting it here") instead of asking 預[あず]けてもいいですか skips permission and puts front-desk staff into formal boundary mode.',
              es: 'Declarar ここに置[お]きます ("Lo dejo aquí") en vez de pedir permiso con 預[あず]けてもいいですか omite la cortesía y hace que recepción adopte un trato más distante y formal.',
            },
            nextNodeId: 's4-n3-formal',
          },
        ],
      },

      's4-n3-amenities': {
        id: 's4-n3-amenities',
        stepNumber: 3,
        npcMood: 'warm',
        stageDirection: {
          en: 'Keiko happily attaches a neat wooden luggage tag to your suitcase and wheels it carefully behind the desk.',
          es: 'Keiko coloca con alegría una etiqueta de madera en tu valija y la guarda con cuidado detrás del mostrador.',
        },
        npcLine: {
          ruby: 'もちろんです！大切[たいせつ]に お預[あず]かり いたします。館内[かんない]に ついて ご質問[しつもん]は ありますか。',
          kana: 'もちろんです！たいせつに おあずかり いたします。かんないに ついて ごしつもんは ありますか。',
          romaji: 'Mochiron desu! Taisetsu ni oazukari itashimasu. Kannai ni tsuite goshitsumon wa arimasu ka.',
          tts: 'もちろんです！たいせつに おあずかり いたします。かんないに ついて ごしつもんは ありますか。',
        },
        npcTranslation: {
          en: 'Of course! We’ll keep it safe for you. Do you have any questions about the ryokan?',
          es: '¡Por supuesto! Lo cuidaremos con mucho gusto. ¿Tiene alguna pregunta sobre el ryokan?',
        },
        prompt: {
          en: 'Ask Keiko about ryokan details like breakfast, onsen, or Wi-Fi.',
          es: 'Pregúntale a Keiko por detalles como el desayuno, el onsen o el Wi-Fi.',
        },
        choices: [
          {
            id: 's4-n3-amenities-c1',
            intent: {
              en: 'Ask about breakfast time and the nearby onsen',
              es: 'Preguntar por el horario del desayuno y el onsen cercano',
            },
            tone: 'warm',
            jp: {
              ruby: '朝[あさ]ご飯[はん]の 時間[じかん]と、近[ちか]くの 温泉[おんせん]を 教[おし]えて ください。',
              kana: 'あさごはんの じかんと、ちかくの おんせんを おしえて ください。',
              romaji: 'Asagohan no jikan to, chikaku no onsen o oshiete kudasai.',
              tts: 'あさごはんの じかんと、ちかくの おんせんを おしえて ください。',
            },
            translation: {
              en: 'Could you tell me the breakfast time and about the nearby hot spring?',
              es: '¿Me podría decir el horario del desayuno y contarme sobre el onsen cercano, por favor?',
            },
            tiles: [
              {
                id: 'asagohanno',
                jp: { ruby: '朝[あさ]ご飯[はん]の', kana: 'あさごはんの', romaji: 'asagohan no' },
                role: 'noun',
                gloss: { en: 'breakfast’s', es: 'del desayuno' },
              },
              {
                id: 'jikanto',
                jp: { ruby: '時間[じかん]と', kana: 'じかんと', romaji: 'jikan to' },
                role: 'time',
                gloss: { en: 'time and', es: 'horario y' },
              },
              {
                id: 'chikakuno',
                jp: { ruby: '近[ちか]くの', kana: 'ちかくの', romaji: 'chikaku no' },
                role: 'noun',
                gloss: { en: 'nearby', es: 'cercano' },
              },
              {
                id: 'onseno',
                jp: { ruby: '温泉[おんせん]を', kana: 'おんせんを', romaji: 'onsen o' },
                role: 'noun',
                gloss: { en: 'hot spring (object)', es: 'onsen / aguas termales' },
              },
              {
                id: 'oshietekudasai',
                jp: { ruby: '教[おし]えて ください', kana: 'おしえて ください', romaji: 'oshiete kudasai' },
                role: 'verb',
                gloss: { en: 'please tell me', es: 'dígame por favor' },
              },
              {
                id: 'bangohan-dist',
                jp: { ruby: '晩[ばん]ご飯[はん]の', kana: 'ばんごはんの', romaji: 'bangohan no' },
                role: 'noun',
                gloss: { en: 'dinner’s', es: 'de la cena' },
              },
            ],
            acceptedTileSequences: [['asagohanno', 'jikanto', 'chikakuno', 'onseno', 'oshietekudasai']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Ryokan hosts adore sharing bath etiquette (wash before soaking, keep towels out of the water) and morning breakfast details!',
              es: 'A los anfitriones de ryokan les encanta compartir la etiqueta del baño termal (ducharse antes de entrar y mantener la toalla fuera del agua) y el horario del desayuno.',
            },
            nextNodeId: 's4-n4-hospitality',
          },
          {
            id: 's4-n3-amenities-c2',
            intent: {
              en: 'Ask about the Wi-Fi password and checkout time',
              es: 'Preguntar por la contraseña del Wi-Fi y la hora de checkout',
            },
            tone: 'polite',
            jp: {
              ruby: 'Wi-Fiの パスワードと チェックアウトは 何時[なんじ]ですか。',
              kana: 'ワイファイの パスワードと チェックアウトは なんじですか。',
              romaji: 'Waifai no pasuwaado to chekkuauto wa nanji desu ka.',
              tts: 'ワイファイの パスワードと チェックアウトは なんじですか。',
            },
            translation: {
              en: 'What’s the Wi-Fi password, and what time is checkout?',
              es: '¿Cuál es la contraseña del Wi-Fi y a qué hora es el checkout?',
            },
            tiles: [
              {
                id: 'wifino',
                jp: { ruby: 'Wi-Fiの', kana: 'ワイファイの', romaji: 'waifai no', tts: 'ワイファイの' },
                role: 'noun',
                gloss: { en: 'Wi-Fi’s', es: 'del Wi-Fi' },
              },
              {
                id: 'pasuwaadoto',
                jp: { ruby: 'パスワードと', kana: 'パスワードと', romaji: 'pasuwaado to' },
                role: 'noun',
                gloss: { en: 'password and', es: 'contraseña y' },
              },
              {
                id: 'chekkuautowa',
                jp: { ruby: 'チェックアウトは', kana: 'チェックアウトは', romaji: 'chekkuauto wa' },
                role: 'noun',
                gloss: { en: 'checkout (topic)', es: 'el checkout' },
              },
              {
                id: 'nanjidesuka',
                jp: { ruby: '何時[なんじ]ですか', kana: 'なんじですか', romaji: 'nanji desu ka' },
                role: 'time',
                gloss: { en: 'what time is it?', es: '¿a qué hora es?' },
              },
              {
                id: 'nannichi-dist',
                jp: { ruby: '何日[なんにち]ですか', kana: 'なんにちですか', romaji: 'nannichi desu ka' },
                role: 'time',
                gloss: { en: 'what day is it?', es: '¿qué día es?' },
              },
            ],
            acceptedTileSequences: [['wifino', 'pasuwaadoto', 'chekkuautowa', 'nanjidesuka']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Pronounce Wi-Fi as ワイファイ (waifai) in Japan—asking about Wi-Fi and checkout upfront keeps your stay super smooth.',
              es: 'En Japón Wi-Fi se pronuncia ワイファイ (waifai); preguntar por el Wi-Fi y el checkout desde el inicio hace tu estadía comodísima.',
            },
            nextNodeId: 's4-n4-hospitality',
          },
        ],
      },

      's4-n3-formal': {
        id: 's4-n3-formal',
        stepNumber: 3,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Keiko steps smoothly from behind the counter, maintaining impeccable but slightly formal distance.',
          es: 'Keiko da un paso adelante desde la recepción, manteniendo una cordialidad impecable aunque algo más distante.',
        },
        npcLine: {
          ruby: '恐れ入[おそれい]りますが、荷[に]物[もつ]は フロントの 奥[おく]で お預[あず]かり いたします。お名前[なまえ]を よろしいですか。',
          kana: 'おそれいりますが、にもつは フロントの おくで おあずかり いたします。おなまえを よろしいですか。',
          romaji: 'Osoreirimasu ga, nimotsu wa furonto no oku de oazukari itashimasu. Onamae o yoroshii desu ka.',
          tts: 'おそれいりますが、にもつは フロントの おくで おあずかり いたします。おなまえを よろしいですか。',
        },
        npcTranslation: {
          en: 'Pardon me, we must store luggage behind the front desk. May I have your name, please?',
          es: 'Disculpe las molestias, pero debemos guardar el equipaje detrás de recepción. ¿Me podría indicar su nombre?',
        },
        prompt: {
          en: 'Keiko’s tone is very formal—how do you respond?',
          es: 'El tono de Keiko se volvió muy formal; ¿cómo respondes?',
        },
        choices: [
          {
            id: 's4-n3-formal-c1',
            intent: {
              en: 'Apologize politely and ask if returning at 5:00 PM is okay',
              es: 'Disculparte con cortesía y preguntar si puedes volver a las 5:00 PM',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、五時[ごじ]ごろ 戻[もど]っても いいですか。',
              kana: 'すみません、ごじごろ もどっても いいですか。',
              romaji: 'Sumimasen, goji goro modotte mo ii desu ka.',
              tts: 'すみません、ごじごろ もどっても いいですか。',
            },
            translation: {
              en: 'I’m sorry—may I come back around 5:00 PM?',
              es: 'Disculpe, ¿puedo volver alrededor de las 5:00 PM?',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'sorry / excuse me', es: 'disculpe' },
              },
              {
                id: 'gojigoro',
                jp: { ruby: '五時[ごじ]ごろ', kana: 'ごじごろ', romaji: 'goji goro' },
                role: 'time',
                gloss: { en: 'around 5 o’clock', es: 'alrededor de las 5' },
              },
              {
                id: 'modottemo',
                jp: { ruby: '戻[もど]っても', kana: 'もどっても', romaji: 'modotte mo' },
                role: 'verb',
                gloss: { en: 'return (te-mo)', es: 'volver' },
              },
              {
                id: 'iidesuka',
                jp: { ruby: 'いいですか', kana: 'いいですか', romaji: 'ii desu ka' },
                role: 'expr',
                gloss: { en: 'is it okay?', es: '¿está bien?' },
              },
              {
                id: 'modorimasu-dist',
                jp: { ruby: '戻[もど]ります', kana: 'もどります', romaji: 'modorimasu' },
                role: 'verb',
                gloss: { en: 'will return', es: 'vuelvo' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'gojigoro', 'modottemo', 'iidesuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Using 〜てもいいですか + ごろ ("around 5:00") shows consideration and immediately softens the formal distance.',
              es: 'Usar 〜てもいいですか + ごろ ("alrededor de las 5") demuestra consideración y suaviza al instante la distancia formal.',
            },
            nextNodeId: 's4-n4-evening',
          },
          {
            id: 's4-n3-formal-c2',
            intent: {
              en: 'Demand the Wi-Fi password briskly right now',
              es: 'Exigir la contraseña del Wi-Fi en tono cortante',
            },
            tone: 'direct',
            jp: {
              ruby: 'Wi-Fiの パスワードを すぐ ください。',
              kana: 'ワイファイの パスワードを すぐ ください。',
              romaji: 'Waifai no pasuwaado o sugu kudasai.',
              tts: 'ワイファイの パスワードを すぐ ください。',
            },
            translation: {
              en: 'Give me the Wi-Fi password right away.',
              es: 'Deme la contraseña del Wi-Fi enseguida.',
            },
            tiles: [
              {
                id: 'wifino',
                jp: { ruby: 'Wi-Fiの', kana: 'ワイファイの', romaji: 'waifai no', tts: 'ワイファイの' },
                role: 'noun',
                gloss: { en: 'Wi-Fi’s', es: 'del Wi-Fi' },
              },
              {
                id: 'pasuwaado',
                jp: { ruby: 'パスワード', kana: 'パスワード', romaji: 'pasuwaado' },
                role: 'noun',
                gloss: { en: 'password', es: 'contraseña' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object (o)', es: 'objeto (o)' },
              },
              {
                id: 'sugu',
                jp: { ruby: 'すぐ', kana: 'すぐ', romaji: 'sugu' },
                role: 'time',
                gloss: { en: 'right away', es: 'enseguida' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'give me', es: 'deme' },
              },
              {
                id: 'yukkuri-dist',
                jp: { ruby: 'ゆっくり', kana: 'ゆっくり', romaji: 'yukkuri' },
                role: 'expr',
                gloss: { en: 'slowly', es: 'despacio' },
              },
            ],
            acceptedTileSequences: [['wifino', 'pasuwaado', 'o', 'sugu', 'kudasai']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Adding すぐ ("immediately") to ください sounds like an order—in Japanese hospitality, polite pacing unlocks much better service.',
              es: 'Sumar すぐ ("enseguida") a ください suena como una orden; en la hospitalidad japonesa, pedir con calma siempre abre puertas y mejora la atención.',
            },
            nextNodeId: 's4-n4-evening',
          },
        ],
      },

      's4-n4-hospitality': {
        id: 's4-n4-hospitality',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Keiko pours steaming roasted green tea into a handmade ceramic cup and glances at the room-ready board with a bright smile.',
          es: 'Keiko sirve té verde tostado humeante en una taza de cerámica artesanal y mira el tablero de habitaciones con una gran sonrisa.',
        },
        npcLine: {
          ruby: '朝[あさ]ご飯[はん]は 七時半[しちじはん]からです。実[じつ]は お部屋[へや]が もうすぐ 空[あ]きますよ！お茶[ちゃ]を 飲[の]みながら お待[ま]ち いただけますか。',
          kana: 'あさごはんは しちじはんからです。じつは おへやが もうすぐ あきますよ！おちゃを のみながら おまち いただけますか。',
          romaji: 'Asagohan wa shichijihan kara desu. Jitsu wa oheya ga mou sugu akimasu yo! Ocha o nominagara omachi itadakemasu ka.',
          tts: 'あさごはんは しちじはんからです。じつは おへやが もうすぐ あきますよ！おちゃを のみながら おまち いただけますか。',
        },
        npcTranslation: {
          en: 'Breakfast starts at 7:30 AM. Actually, a nicer garden-view room will be ready very soon! Would you care to wait with some hot green tea?',
          es: 'El desayuno empieza a las 7:30 AM. ¡Justamente, una habitación con vista al jardín estará lista muy pronto! ¿Le gustaría esperar tomando un té verde caliente?',
        },
        prompt: {
          en: 'Accept Keiko’s warm hospitality or head out to explore first.',
          es: 'Acepta la hospitalidad de Keiko o sal primero a recorrer el barrio.',
        },
        choices: [
          {
            id: 's4-n4-hospitality-c1',
            intent: {
              en: 'Accept gratefully and ask for a neighborhood map too',
              es: 'Aceptar con gratitud y pedir también un mapa del barrio',
            },
            tone: 'warm',
            jp: {
              ruby: 'ありがとうございます！近[ちか]くの 地図[ちず]も いただけますか。',
              kana: 'ありがとうございます！ちかくの ちずも いただけますか。',
              romaji: 'Arigatou gozaimasu! Chikaku no chizu mo itadakemasu ka.',
              tts: 'ありがとうございます！ちかくの ちずも いただけますか。',
            },
            translation: {
              en: 'Thank you so much! Could I also have a map of the neighborhood?',
              es: '¡Muchas gracias! ¿También me podría dar un mapa del barrio?',
            },
            tiles: [
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとうございます', kana: 'ありがとうございます', romaji: 'arigatou gozaimasu' },
                role: 'expr',
                gloss: { en: 'thank you very much', es: 'muchas gracias' },
              },
              {
                id: 'chikakuno',
                jp: { ruby: '近[ちか]くの', kana: 'ちかくの', romaji: 'chikaku no' },
                role: 'noun',
                gloss: { en: 'nearby / local', es: 'del barrio / cercano' },
              },
              {
                id: 'chizumo',
                jp: { ruby: '地図[ちず]も', kana: 'ちずも', romaji: 'chizu mo' },
                role: 'noun',
                gloss: { en: 'a map too', es: 'un mapa también' },
              },
              {
                id: 'itadakemasuka',
                jp: { ruby: 'いただけますか', kana: 'いただけますか', romaji: 'itadakemasu ka' },
                role: 'verb',
                gloss: { en: 'may I receive?', es: '¿me podría dar?' },
              },
              {
                id: 'kudasai-dist',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'please give (direct)', es: 'deme (directo)' },
              },
            ],
            acceptedTileSequences: [['arigatou', 'chikakuno', 'chizumo', 'itadakemasuka']],
            rapportDelta: 2,
            culturalNote: {
              en: '〜をいただけますか ("May I kindly receive…?") is ultra-graceful at ryokan and hotels—hosts often respond with hidden neighborhood favorites.',
              es: '〜をいただけますか ("¿Me podría dar…?") suena muy refinado y cortés en hoteles y ryokan; suele animar al anfitrión a compartir sus rincones favoritos.',
            },
            nextNodeId: 's4-end-gold',
          },
          {
            id: 's4-n4-hospitality-c2',
            intent: {
              en: 'Thank her warmly and say you’ll explore first and return at 3:00',
              es: 'Agradecerle con amabilidad y avisar que saldrás a pasear y volverás a las 3',
            },
            tone: 'polite',
            jp: {
              ruby: 'ありがとうございます。三時[さんじ]ごろ また 戻[もど]ります。',
              kana: 'ありがとうございます。さんじごろ また もどります。',
              romaji: 'Arigatou gozaimasu. Sanji goro mata modorimasu.',
              tts: 'ありがとうございます。さんじごろ また もどります。',
            },
            translation: {
              en: 'Thank you very much. I’ll come back around 3:00 PM.',
              es: 'Muchas gracias. Volveré alrededor de las 3:00 PM.',
            },
            tiles: [
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとうございます', kana: 'ありがとうございます', romaji: 'arigatou gozaimasu' },
                role: 'expr',
                gloss: { en: 'thank you', es: 'muchas gracias' },
              },
              {
                id: 'sanjigoro',
                jp: { ruby: '三時[さんじ]ごろ', kana: 'さんじごろ', romaji: 'sanji goro' },
                role: 'time',
                gloss: { en: 'around 3 o’clock', es: 'alrededor de las 3' },
              },
              {
                id: 'mata',
                jp: { ruby: 'また', kana: 'また', romaji: 'mata' },
                role: 'expr',
                gloss: { en: 'again', es: 'de nuevo' },
              },
              {
                id: 'modorimasu',
                jp: { ruby: '戻[もど]ります', kana: 'もどります', romaji: 'modorimasu' },
                role: 'verb',
                gloss: { en: 'will return', es: 'volveré' },
              },
              {
                id: 'kaerimasu-dist',
                jp: { ruby: '帰[かえ]ります', kana: 'かえります', romaji: 'kaerimasu' },
                role: 'verb',
                gloss: { en: 'go home', es: 'me voy a casa' },
              },
            ],
            acceptedTileSequences: [['arigatou', 'sanjigoro', 'mata', 'modorimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Giving an approximate return time with 〜ごろ lets the ryokan prepare your room and welcome tea right on schedule.',
              es: 'Avisar una hora aproximada de regreso con 〜ごろ le permite al ryokan tener tu habitación y el té de bienvenida listos justo a tiempo.',
            },
            nextNodeId: 's4-end-silver',
          },
        ],
      },

      's4-n4-evening': {
        id: 's4-n4-evening',
        stepNumber: 4,
        npcMood: 'neutral',
        stageDirection: {
          en: 'Keiko hands you a neatly printed luggage claim card and a small sheet with the inn’s hours.',
          es: 'Keiko te entrega un comprobante prolijo de equipaje y una tarjetita con los horarios del ryokan.',
        },
        npcLine: {
          ruby: 'こちらが 預[あず]かり証[しょう]です。三時[さんじ]以降[いこう]に お戻[もど]り くださいませ。',
          kana: 'こちらが あずかりしょうです。さんじいこうに おもどり くださいませ。',
          romaji: 'Kochira ga azukarishou desu. Sanji ikou ni omodori kudasaimase.',
          tts: 'こちらが あずかりしょうです。さんじいこうに おもどり くださいませ。',
        },
        npcTranslation: {
          en: 'Here is your luggage claim tag. Please return anytime after 3:00 PM.',
          es: 'Aquí tiene su comprobante de equipaje. Por favor, regrese a partir de las 3:00 PM.',
        },
        prompt: {
          en: 'Wrap up your drop-off at the front desk.',
          es: 'Cierra la entrega del equipaje en recepción.',
        },
        choices: [
          {
            id: 's4-n4-evening-c1',
            intent: {
              en: 'Thank Keiko politely and confirm you’ll return smoothly later',
              es: 'Agradecerle con educación a Keiko y confirmar que volverás más tarde',
            },
            tone: 'polite',
            jp: {
              ruby: 'ありがとう ございました。夕方[ゆうがた]に また 戻[もど]ります。',
              kana: 'ありがとう ございました。ゆうがたに また もどります。',
              romaji: 'Arigatou gozaimashita. Yuugata ni mata modorimasu.',
              tts: 'ありがとう ございました。ゆうがたに また もどります。',
            },
            translation: {
              en: 'Thank you very much. I’ll be back in the evening.',
              es: 'Muchas gracias. Volveré al atardecer.',
            },
            tiles: [
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとう ございました', kana: 'ありがとう ございました', romaji: 'arigatou gozaimashita' },
                role: 'expr',
                gloss: { en: 'thank you very much', es: 'muchas gracias' },
              },
              {
                id: 'yuugatani',
                jp: { ruby: '夕方[ゆうがた]に', kana: 'ゆうがたに', romaji: 'yuugata ni' },
                role: 'time',
                gloss: { en: 'in the early evening', es: 'al atardecer / a la tarde' },
              },
              {
                id: 'mata',
                jp: { ruby: 'また', kana: 'また', romaji: 'mata' },
                role: 'expr',
                gloss: { en: 'again', es: 'nuevamente' },
              },
              {
                id: 'modorimasu',
                jp: { ruby: '戻[もど]ります', kana: 'もどります', romaji: 'modorimasu' },
                role: 'verb',
                gloss: { en: 'will return', es: 'volveré' },
              },
              {
                id: 'asa-dist',
                jp: { ruby: '朝[あさ]に', kana: 'あさに', romaji: 'asa ni' },
                role: 'time',
                gloss: { en: 'in the morning', es: 'a la mañana' },
              },
            ],
            acceptedTileSequences: [['arigatou', 'yuugatani', 'mata', 'modorimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Finishing politely with ありがとうございました smooths over any earlier stiffness so your evening check-in feels welcoming.',
              es: 'Cerrar con un ありがとうございました amable borra cualquier rigidez previa y asegura un recibimiento cálido al volver.',
            },
            nextNodeId: 's4-end-silver',
          },
          {
            id: 's4-n4-evening-c2',
            intent: {
              en: 'Tell her directly to hurry up and call you when it’s ready',
              es: 'Decirle directamente que se apure y te llame cuando esté lista',
            },
            tone: 'direct',
            jp: {
              ruby: '早[はや]く 準備[じゅんび]して 電話[でんわ]して ください。',
              kana: 'はやく じゅんびして でんわして ください。',
              romaji: 'Hayaku junbi shite denwa shite kudasai.',
              tts: 'はやく じゅんびして でんわして ください。',
            },
            translation: {
              en: 'Please hurry and get it ready, then call me.',
              es: 'Apúrese a prepararla y llámeme, por favor.',
            },
            tiles: [
              {
                id: 'hayaku',
                jp: { ruby: '早[はや]く', kana: 'はやく', romaji: 'hayaku' },
                role: 'adj',
                gloss: { en: 'quickly / hurry', es: 'rápido / apúrese' },
              },
              {
                id: 'junbishite',
                jp: { ruby: '準備[じゅんび]して', kana: 'じゅんびして', romaji: 'junbi shite' },
                role: 'verb',
                gloss: { en: 'prepare (te-form)', es: 'preparar' },
              },
              {
                id: 'denwashite',
                jp: { ruby: '電話[でんわ]して', kana: 'でんわして', romaji: 'denwa shite' },
                role: 'verb',
                gloss: { en: 'call (te-form)', es: 'llamar' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'matte-dist',
                jp: { ruby: '待[ま]って', kana: 'まって', romaji: 'matte' },
                role: 'verb',
                gloss: { en: 'wait', es: 'esperar' },
              },
            ],
            acceptedTileSequences: [['hayaku', 'junbishite', 'denwashite', 'kudasai']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Using 早[はや]く〜してください pushes too hard in Japanese hospitality—staff stay ultra-polite on the surface while firmly sticking to standard check-in rules.',
              es: 'Decir 早[はや]く〜してください presiona demasiado en la hospitalidad japonesa; el personal seguirá siendo impecablemente cortés pero mantendrá las reglas al pie de la letra.',
            },
            nextNodeId: 's4-end-detour',
          },
        ],
      },
    },
    endings: {
      's4-end-gold': {
        id: 's4-end-gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Tea Welcome & Garden-View Upgrade',
          es: 'Té de bienvenida y vista al jardín',
        },
        stampLabel: {
          en: 'Omotenashi Glow',
          es: 'Espíritu omotenashi',
        },
        closingLine: {
          ruby: 'お待[ま]たせ いたしました！お庭[にわ]の 見[み]える お部屋[へや]に ご案内[あんない] いたしますね。',
          kana: 'おまたせ いたしました！おにわの みえる おへやに ごあんない いたしますね。',
          romaji: 'Omatase itashimashita! Oniwa no mieru oheya ni goannai itashimasu ne.',
          tts: 'おまたせ いたしました！おにわの みえる おへやに ごあんない いたしますね。',
        },
        closingTranslation: {
          en: 'Thank you for waiting! Let me show you to a quiet room overlooking our garden.',
          es: '¡Gracias por esperar! Permítame acompañarlo a una habitación tranquila con vista al jardín.',
        },
        summary: {
          en: 'Over hot roasted green tea, Keiko hands you a hand-marked Yanaka sentō and bakery map—and upgrades you early into a sunlit garden-view tatami room.',
          es: 'Mientras disfrutas un té verde tostado caliente, Keiko te regala un mapa de Yanaka con su sentō y panadería favoritos marcados, y te adelanta el ingreso a una habitación de tatami con vista al jardín.',
        },
        culturalTakeaway: {
          en: 'Japanese omotenashi blooms when you ask with 〜てもいいですか and 〜をいただけますか—soft phrasing brings out extraordinary warmth.',
          es: 'El omotenashi japonés brilla cuando pides con 〜てもいいですか y 〜をいただけますか; la delicadeza en el trato despierta una hospitalidad inolvidable.',
        },
        xpReward: 120,
      },
      's4-end-silver': {
        id: 's4-end-silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Hands-Free Afternoon in Yanaka',
          es: 'Tarde sin valijas por Yanaka',
        },
        stampLabel: {
          en: 'Easy Check-In',
          es: 'Check-in tranquilo',
        },
        closingLine: {
          ruby: 'いってらっしゃいませ！お戻[もど]りを お待[ま]ち して おります。',
          kana: 'いってらっしゃいませ！おもどりを おまち して おります。',
          romaji: 'Itterasshaimase! Omodori o omachi shite orimasu.',
          tts: 'いってらっしゃいませ！おもどりを おまち して おります。',
        },
        closingTranslation: {
          en: 'Enjoy your stroll! We’ll look forward to welcoming you back.',
          es: '¡Disfrute su paseo! Lo esperamos a su regreso.',
        },
        summary: {
          en: 'With your suitcase safely tagged behind the desk, you explore Yanaka’s cat-lined alleys hands-free and return smoothly for check-in.',
          es: 'Con tu valija a resguardo en recepción, recorres libre de peso las callecitas de Yanaka y vuelves sin apuro para el check-in.',
        },
        culturalTakeaway: {
          en: 'Storing bags politely with 荷物[にもつ]を預[あず]けてもいいですか + giving your return time lets you maximize your first afternoon in Tokyo.',
          es: 'Guardar el equipaje con 荷物[にもつ]を預[あず]けてもいいですか y avisar a qué hora vuelves te permite aprovechar al máximo tu primera tarde en Tokio.',
        },
        xpReward: 90,
      },
      's4-end-detour': {
        id: 's4-end-detour',
        tier: 'detour',
        npcMood: 'hesitant',
        title: {
          en: 'Polite Front-Desk Boundary',
          es: 'Cordialidad impecable, reglas firmes',
        },
        stampLabel: {
          en: 'Permission Phrase Lesson',
          es: 'El valor de pedir permiso',
        },
        closingLine: {
          ruby: '恐れ入[おそれい]りますが、三時[さんじ]からの ご案内[あんない]と なります。よろしく お願[ねが]いいたします。',
          kana: 'おそれいりますが、さんじからの ごあんないと なります。よろしく おねがいいたします。',
          romaji: 'Osoreirimasu ga, sanji kara no goannai to narimasu. Yoroshiku onegai itashimasu.',
          tts: 'おそれいりますが、さんじからの ごあんないと なります。よろしく おねがいいたします。',
        },
        closingTranslation: {
          en: 'Pardon us, but rooms are strictly available from 3:00 PM onward. Thank you for your understanding.',
          es: 'Le pedimos disculpas, pero el ingreso a las habitaciones es estrictamente a partir de las 3:00 PM. Muchas gracias por su comprensión.',
        },
        summary: {
          en: 'Keiko’s tone stays velvet-smooth, yet her boundary is firm. You wait out the afternoon at a nearby café, realizing how much magic 〜てもいいですか holds in Japan.',
          es: 'El tono de Keiko sigue siendo impecable, pero su respuesta es firme. Esperas en un café cercano hasta las tres, notando cuánto cambia todo cuando preguntas con 〜てもいいですか.',
        },
        culturalTakeaway: {
          en: 'In Japan, 恐[おそ]れ入[い]りますが… ("I’m terribly sorry, but…") is the ultra-polite hotel way of saying no—asking permission with 〜てもいいですか keeps doors open.',
          es: 'En Japón, 恐[おそ]れ入[い]りますが… ("Lamento las molestias, pero…") es la forma ultraeducada de decir que no en un hotel; pedir permiso con 〜てもいいですか abre muchas más puertas.',
        },
        xpReward: 60,
      },
    },
    keyPhrases: [
      {
        id: 's4-kp-1',
        jp: {
          ruby: '荷[に]物[もつ]を 預[あず]けても いいですか。',
          kana: 'にもつを あずけても いいですか。',
          romaji: 'Nimotsu o azukete mo ii desu ka.',
          tts: 'にもつを あずけても いいですか。',
        },
        meaning: {
          en: 'May I leave my luggage here?',
          es: '¿Puedo dejar guardado mi equipaje?',
        },
        note: {
          en: 'Works before check-in AND after checkout at almost every hotel or ryokan in Japan.',
          es: 'Sirve tanto antes del check-in como después del checkout en casi cualquier hotel o ryokan.',
        },
      },
      {
        id: 's4-kp-2',
        jp: {
          ruby: '二泊[にはく]で 予約[よやく]して います。',
          kana: 'にはくで よやくして います。',
          romaji: 'Nihaku de yoyaku shite imasu.',
          tts: 'にはくで よやくして います。',
        },
        meaning: {
          en: 'I have a reservation for two nights.',
          es: 'Tengo una reserva por dos noches.',
        },
        note: {
          en: '泊[はく] (haku) counts nights stayed: 一泊[いっぱく] (1), 二泊[にはく] (2), 三泊[さんぱく] (3).',
          es: '泊[はく] (haku) cuenta noches de hospedaje: 一泊[いっぱく] (1), 二泊[にはく] (2), 三泊[さんぱく] (3).',
        },
      },
      {
        id: 's4-kp-3',
        jp: {
          ruby: 'Wi-Fiの パスワードと チェックアウトは 何時[なんじ]ですか。',
          kana: 'ワイファイの パスワードと チェックアウトは なんじですか。',
          romaji: 'Waifai no pasuwaado to chekkuauto wa nanji desu ka.',
          tts: 'ワイファイの パスワードと チェックアウトは なんじですか。',
        },
        meaning: {
          en: 'What’s the Wi-Fi password, and what time is checkout?',
          es: '¿Cuál es la contraseña del Wi-Fi y a qué hora es el checkout?',
        },
        note: {
          en: 'Handles the two most common hotel check-in questions in one smooth sentence.',
          es: 'Resuelve las dos dudas más frecuentes al llegar a un alojamiento en una sola frase.',
        },
      },
      {
        id: 's4-kp-4',
        jp: {
          ruby: '近[ちか]くの 地図[ちず]も いただけますか。',
          kana: 'ちかくの ちずも いただけますか。',
          romaji: 'Chikaku no chizu mo itadakemasu ka.',
          tts: 'ちかくの ちずも いただけますか。',
        },
        meaning: {
          en: 'Could I also have a map of the neighborhood?',
          es: '¿También me podría dar un mapa del barrio?',
        },
        note: {
          en: '〜をいただけますか is an extra-polite, gracious alternative to 〜をください.',
          es: '〜をいただけますか es una alternativa aún más elegante y amable que 〜をください.',
        },
      },
    ],
  },
];
