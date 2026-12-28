import type {
  Ch14BridgeItem,
  GrammarPattern,
  StoryAct,
  VocabItem,
} from '../types/game';

export type { GrammarPattern as GrammarPatternRef };

export const CHAPTER_13_ACTS: StoryAct[] = [
  {
    id: 'act-1-station',
    actNumber: 1,
    titleJp: {
      ruby: '第1幕[だいいちまく]：駅[えき]の 前[まえ]',
      kana: 'だいいちまく：えきの まえ',
      romaji: 'Dai-ichimaku: Eki no mae',
      tts: 'だいいちまく、えきのまえ',
    },
    title: {
      en: 'Act 1 · Morning at the Station Plaza',
      es: 'Acto 1 · Mañana en la plaza de la estación',
    },
    timeOfDay: { en: 'Saturday · 10:00 AM', es: 'Sábado · 10:00 a. m.' },
    location: { en: 'Sakura-machi Station', es: 'Estación Sakura-machi' },
    characterId: 'haruka',
    backgroundUrl: '/art/scene-station.jpg',
    introLine: {
      ruby: 'おはようございます！きょうは いい 天気[てんき]ですね。どこか 行[い]きたいですか。',
      kana: 'おはようございます！きょうは いい てんきですね。どこか いきたいですか。',
      romaji: 'Ohayou gozaimasu! Kyou wa ii tenki desu ne. Dokoka ikitai desu ka.',
    },
    introTranslation: {
      en: 'Good morning! What lovely weather today. Do you want to go somewhere?',
      es: '¡Buenos días! Qué lindo día hace hoy. ¿Quieres ir a algún lugar?',
    },
    stampTitle: {
      en: 'Sakura-machi Station Stamp',
      es: 'Sello: Estación Sakura-machi',
    },
    diaryPostcard: {
      title: {
        en: 'Postcard 1 · Morning Breeze',
        es: 'Postal 1 · Brisa de la mañana',
      },
      jp: {
        ruby: 'きょうは いい 天気[てんき]でした。駅[えき]の 前[まえ]で はるかさんと 話[はな]しました。のどが かわきましたから、冷[つめ]たい お茶[ちゃ]を 飲[の]みました。',
        kana: 'きょうは いい てんきでした。えきの まえで はるかさんと はなしました。のどが かわきましたから、つめたい おちゃを のみました。',
        romaji:
          'Kyou wa ii tenki deshita. Eki no mae de Haruka-san to hanashimashita. Nodo ga kawakimashita kara, tsumetai ocha o nomimashita.',
        tts: 'きょうはいい天気でした。駅のまえではるかさんと話しました。のどがかわきましたから、冷たいお茶を飲みました。',
      },
      translation: {
        en: 'Today was lovely weather. I chatted with Haruka in front of the station. Because I was thirsty, I drank cold green tea.',
        es: 'Hoy hizo un día muy lindo. Charlé con Haruka frente a la estación. Como tenía sed, tomé té verde frío.',
      },
    },
    branchPoint: {
      id: 'branch-act1-desire',
      prompt: {
        en: 'Haruka asks what you wish for most today! Pick your personal Ch. 13 desire to carry with you:',
        es: '¡Haruka te pregunta qué es lo que más quieres hoy! Elige tu deseo del Cap. 13 para que te acompañe en el recorrido:',
      },
      promptJp: {
        ruby: 'きょう いちばん 何[なに]が ほしいですか。',
        kana: 'きょう いちばん なにが ほしいですか。',
        romaji: 'Kyou ichiban nani ga hoshii desu ka.',
        tts: 'きょう いちばん なにが ほしいですか。',
      },
      options: [
        {
          id: 'camera',
          icon: '📷',
          label: { en: 'Vintage Camera', es: 'Cámara vintage' },
          itemJp: {
            ruby: '新[あたら]しい カメラ',
            kana: 'あたらしい カメラ',
            romaji: 'atarashii kamera',
          },
          keepsakeNote: {
            en: 'Keepsake: Film Camera — ready for sunset sakura photos at Sumida Park!',
            es: 'Recuerdo: cámara analógica. ¡Lista para sacar fotos de los cerezos al atardecer en el parque Sumida!',
          },
          challenge: {
            id: 'c13-branch-camera',
            chapter: 13,
            grammarTag: 'N が ほしいです',
            desireBranchKey: 'camera',
            npcLine: {
              ruby: 'カメラですか！どんな カメラが ほしいですか。',
              kana: 'カメラですか！どんな カメラが ほしいですか。',
              romaji: 'Kamera desu ka! Donna kamera ga hoshii desu ka.',
            },
            npcTranslation: {
              en: 'A camera! What kind of camera do you want?',
              es: '¡Una cámara! ¿Qué tipo de cámara quieres?',
            },
            prompt: {
              en: 'Tell Haruka: "I want a new camera."',
              es: 'Dile a Haruka: "Quiero una cámara nueva".',
            },
            tiles: [
              {
                id: 'atarashii',
                jp: { ruby: '新[あたら]しい', kana: 'あたらしい', romaji: 'atarashii' },
                role: 'adj',
                gloss: { en: 'new', es: 'nuevo/a' },
              },
              {
                id: 'kamera',
                jp: { ruby: 'カメラ', kana: 'カメラ', romaji: 'kamera' },
                role: 'noun',
                gloss: { en: 'camera', es: 'cámara' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
              {
                id: 'hoshii',
                jp: { ruby: 'ほしいです', kana: 'ほしいです', romaji: 'hoshii desu' },
                role: 'desire',
                gloss: { en: 'want (a thing)', es: 'quiero (un objeto)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
            ],
            acceptedTileSequences: [['atarashii', 'kamera', 'ga', 'hoshii']],
            solution: {
              ruby: '新[あたら]しい カメラが ほしいです。',
              kana: 'あたらしい カメラが ほしいです。',
              romaji: 'Atarashii kamera ga hoshii desu.',
            },
            grammarNote: {
              en: 'Wanting a noun always uses [Noun] + が + ほしいです!',
              es: 'Para decir que quieres algo (un sustantivo), siempre se usa [Sustantivo] + が + ほしいです.',
            },
            mistakeHints: [
              {
                triggerTileId: 'o',
                message: {
                  en: 'ほしい is an い-adjective, so the thing you want takes が, never を!',
                  es: 'ほしい es un adjetivo -い, así que lo que quieres lleva が, ¡nunca を!',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'すてきですね！商店街[しょうてんがい]の カメラ屋[や]へ 行[い]きましょう！',
                kana: 'すてきですね！しょうてんがいの カメラやへ いきましょう！',
                romaji: 'Suteki desu ne! Shoutengai no kamera-ya e ikimashou!',
              },
              translation: {
                en: "How lovely! Let's go to the camera shop on the shopping street!",
                es: '¡Qué lindo! ¡Vamos a la tienda de cámaras en la calle comercial!',
              },
            },
          },
        },
        {
          id: 'bicycle',
          icon: '🚲',
          label: { en: 'City Bicycle', es: 'Bicicleta urbana' },
          itemJp: {
            ruby: '新[あたら]しい 自転車[じてんしゃ]',
            kana: 'あたらしい じてんしゃ',
            romaji: 'atarashii jitensha',
          },
          keepsakeNote: {
            en: 'Keepsake: Mint-Green Bicycle — ready to cruise along the Sumida River!',
            es: 'Recuerdo: bicicleta verde menta. ¡Lista para pasear junto al río Sumida!',
          },
          challenge: {
            id: 'c13-branch-bicycle',
            chapter: 13,
            grammarTag: 'N が ほしいです',
            desireBranchKey: 'bicycle',
            npcLine: {
              ruby: '自転車[じてんしゃ]ですか！春[はる]の 散歩[さんぽ]に いいですね。',
              kana: 'じてんしゃですか！はるの さんぽに いいですね。',
              romaji: 'Jitensha desu ka! Haru no sanpo ni ii desu ne.',
            },
            npcTranslation: {
              en: 'A bicycle! That is great for spring outings.',
              es: '¡Una bicicleta! Es genial para pasear en primavera.',
            },
            prompt: {
              en: 'Tell Haruka: "I want a new bicycle."',
              es: 'Dile a Haruka: "Quiero una bicicleta nueva".',
            },
            tiles: [
              {
                id: 'atarashii',
                jp: { ruby: '新[あたら]しい', kana: 'あたらしい', romaji: 'atarashii' },
                role: 'adj',
                gloss: { en: 'new', es: 'nuevo/a' },
              },
              {
                id: 'jitensha',
                jp: { ruby: '自転車[じてんしゃ]', kana: 'じてんしゃ', romaji: 'jitensha' },
                role: 'noun',
                gloss: { en: 'bicycle', es: 'bicicleta' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
              {
                id: 'hoshii',
                jp: { ruby: 'ほしいです', kana: 'ほしいです', romaji: 'hoshii desu' },
                role: 'desire',
                gloss: { en: 'want (a thing)', es: 'quiero (un objeto)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
            ],
            acceptedTileSequences: [['atarashii', 'jitensha', 'ga', 'hoshii']],
            solution: {
              ruby: '新[あたら]しい 自転車[じてんしゃ]が ほしいです。',
              kana: 'あたらしい じてんしゃが ほしいです。',
              romaji: 'Atarashii jitensha ga hoshii desu.',
            },
            grammarNote: {
              en: 'Use [Noun] + が + ほしいです to express wanting an object like a bicycle!',
              es: 'Usa [Sustantivo] + が + ほしいです para decir que quieres un objeto, como una bicicleta.',
            },
            mistakeHints: [
              {
                triggerTileId: 'o',
                message: {
                  en: 'Always mark the thing you want with が before ほしいです!',
                  es: '¡Marca siempre lo que quieres con が antes de ほしいです!',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いいですね！川[かわ]の 公園[こうえん]まで 自転車[じてんしゃ]で 行[い]きたいですね！',
                kana: 'いいですね！かわの こうえんまで じてんしゃで いきたいですね！',
                romaji: 'Ii desu ne! Kawa no kouen made jitensha de ikitai desu ne!',
              },
              translation: {
                en: 'Nice! Riding a bicycle all the way to the riverside park sounds great!',
                es: '¡Qué bueno! ¡Ir en bicicleta hasta el parque del río suena genial!',
              },
            },
          },
        },
        {
          id: 'headphones',
          icon: '🎧',
          label: { en: 'Headphones', es: 'Auriculares' },
          itemJp: {
            ruby: 'いい ヘッドホン',
            kana: 'いい ヘッドホン',
            romaji: 'ii heddohon',
          },
          keepsakeNote: {
            en: 'Keepsake: Retro Headphones — soundtrack for your Saturday walk!',
            es: 'Recuerdo: auriculares retro. ¡La banda sonora ideal para tu paseo de sábado!',
          },
          challenge: {
            id: 'c13-branch-headphones',
            chapter: 13,
            grammarTag: 'N が ほしいです',
            desireBranchKey: 'headphones',
            npcLine: {
              ruby: 'ヘッドホンですか！音楽[おんがく]が 好[す]きですね。',
              kana: 'ヘッドホンですか！おんがくが すきですね。',
              romaji: 'Heddohon desu ka! Ongaku ga suki desu ne.',
            },
            npcTranslation: {
              en: 'Headphones! You really love music.',
              es: '¡Auriculares! Se nota que te encanta la música.',
            },
            prompt: {
              en: 'Tell Haruka: "I want good headphones."',
              es: 'Dile a Haruka: "Quiero unos buenos auriculares".',
            },
            tiles: [
              {
                id: 'ii',
                jp: { ruby: 'いい', kana: 'いい', romaji: 'ii' },
                role: 'adj',
                gloss: { en: 'good', es: 'bueno/s' },
              },
              {
                id: 'heddohon',
                jp: { ruby: 'ヘッドホン', kana: 'ヘッドホン', romaji: 'heddohon' },
                role: 'noun',
                gloss: { en: 'headphones', es: 'auriculares' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
              {
                id: 'hoshii',
                jp: { ruby: 'ほしいです', kana: 'ほしいです', romaji: 'hoshii desu' },
                role: 'desire',
                gloss: { en: 'want (a thing)', es: 'quiero (un objeto)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
            ],
            acceptedTileSequences: [['ii', 'heddohon', 'ga', 'hoshii']],
            solution: {
              ruby: 'いい ヘッドホンが ほしいです。',
              kana: 'いい ヘッドホンが ほしいです。',
              romaji: 'Ii heddohon ga hoshii desu.',
            },
            grammarNote: {
              en: 'Pair an adjective + noun with が ほしいです: いい ヘッドホンが ほしいです!',
              es: 'Combina adjetivo + sustantivo con が ほしいです: いい ヘッドホンが ほしいです.',
            },
            mistakeHints: [
              {
                triggerTileId: 'o',
                message: {
                  en: 'With ほしいです, use particle が rather than を!',
                  es: 'Con ほしいです, ¡usa la partícula が en lugar de を!',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いいですね！電車[でんしゃ]の 中[なか]で 日本[にほん]の 音楽[おんがく]を 聞[き]きたいですね！',
                kana: 'いいですね！でんしゃの なかで にほんの おんがくを ききたいですね！',
                romaji: 'Ii desu ne! Densha no naka de Nihon no ongaku o kikitai desu ne!',
                tts: 'いいですね！でんしゃの なかで にほんの おんがくを ききたいですね！',
              },
              translation: {
                en: 'Nice! Listening to Japanese music on the train sounds awesome!',
                es: '¡Buenísimo! ¡Escuchar música japonesa en el tren suena genial!',
              },
            },
          },
        },
      ],
    },
    hotspots: [
      {
        id: 'hs-vending',
        x: 11,
        y: 66,
        label: { en: 'Vending Machine', es: 'Máquina expendedora' },
        word: {
          ruby: '冷[つめ]たい 飲[の]み物[もの]',
          kana: 'つめたい のみもの',
          romaji: 'tsumetai nomimono',
        },
        example: {
          ruby: 'のどが かわきましたから、冷[つめ]たい 水[みず]が ほしいです。',
          kana: 'のどが かわきましたから、つめたい みずが ほしいです。',
          romaji: 'Nodo ga kawakimashita kara, tsumetai mizu ga hoshii desu.',
        },
        exampleTranslation: {
          en: "I'm thirsty, so I want cold water.",
          es: 'Tengo sed, así que quiero agua fría.',
        },
        grammarTip: {
          en: 'のどが かわきました literally means "my throat dried" — used in past tense to mean "I am thirsty right now!"',
          es: 'のどが かわきました significa literalmente "se me secó la garganta", y se usa en pasado para decir "¡tengo sed ahora!".',
        },
        puzzle: {
          type: 'vending',
          prompt: {
            en: 'Haruka is thirsty! Read her craving and press the matching vending machine button:',
            es: '¡Haruka tiene sed! Lee lo que quiere tomar y toca el botón correcto de la máquina:',
          },
          promptJp: {
            ruby: 'のどが かわきました。冷[つめ]たい お茶[ちゃ]が 飲[の]みたいです！',
            kana: 'のどが かわきました。つめたい おちゃが のみたいです！',
            romaji: 'Nodo ga kawakimashita. Tsumetai ocha ga nomitai desu!',
          },
          options: [
            {
              id: 'vending-cold-tea',
              label: { en: 'Button 1', es: 'Botón 1' },
              jp: {
                ruby: '冷[つめ]たい お茶[ちゃ]',
                kana: 'つめたい おちゃ',
                romaji: 'tsumetai ocha',
              },
              isCorrect: true,
              feedback: {
                en: 'Clunk! An icy bottle of green tea drops out — Haruka smiles happily!',
                es: '¡Clonk! Cae una botella bien fría de té verde y Haruka sonríe feliz.',
              },
            },
            {
              id: 'vending-hot-coffee',
              label: { en: 'Button 2', es: 'Botón 2' },
              jp: {
                ruby: '温[あたた]かい コーヒー',
                kana: 'あたたかい コーヒー',
                romaji: 'atatakai koohii',
              },
              isCorrect: false,
              feedback: {
                en: 'Close, but Haruka asked for 冷たい お茶 (cold green tea), not hot coffee!',
                es: '¡Casi! Haruka pidió 冷たい お茶 (té verde frío), no café caliente.',
              },
            },
            {
              id: 'vending-hot-soup',
              label: { en: 'Button 3', es: 'Botón 3' },
              jp: {
                ruby: '温[あたた]かい スープ',
                kana: 'あたたかい スープ',
                romaji: 'atatakai suupu',
              },
              isCorrect: false,
              feedback: {
                en: 'Tempting on a winter day, but listen for 冷たい (cold) and お茶 (green tea)!',
                es: 'Suena tentador en invierno, pero fíjate en 冷たい (frío) y お茶 (té verde).',
              },
            },
          ],
          rewardStamp: {
            en: 'Station Refreshment Stamp',
            es: 'Sello: Bebida de la estación',
          },
        },
      },
      {
        id: 'hs-routemap',
        x: 28,
        y: 50,
        label: { en: 'Train Route Map', es: 'Mapa de trenes' },
        word: {
          ruby: '電車[でんしゃ]の 地図[ちず]',
          kana: 'でんしゃの ちず',
          romaji: 'densha no chizu',
        },
        example: {
          ruby: 'いつか 京都[きょうと]へ 行[い]きたいです。',
          kana: 'いつか きょうとへ いきたいです。',
          romaji: 'Itsuka Kyouto e ikitai desu.',
        },
        exampleTranslation: {
          en: 'I want to go to Kyoto someday.',
          es: 'Quiero ir a Kioto algún día.',
        },
        grammarTip: {
          en: 'Attach たいです to the verb ます-stem: 行きます → 行き + たいです = 行きたいです.',
          es: 'Agrega たいです a la raíz de la forma -masu: 行きます → 行き + たいです = 行きたいです.',
        },
      },
      {
        id: 'hs-train',
        x: 62,
        y: 52,
        label: { en: 'Local Train', es: 'Tren local' },
        word: {
          ruby: '電車[でんしゃ]',
          kana: 'でんしゃ',
          romaji: 'densha',
        },
        example: {
          ruby: '電車[でんしゃ]で 商店街[しょうてんがい]へ 買[か]い物[もの]に 行[い]きます。',
          kana: 'でんしゃで しょうてんがいへ かいものに いきます。',
          romaji: 'Densha de shoutengai e kaimono ni ikimasu.',
          tts: '電車で商店街へ買い物に行きます。',
        },
        exampleTranslation: {
          en: 'I go to the shopping street by train to shop.',
          es: 'Voy en tren a la calle comercial a hacer compras.',
        },
        grammarTip: {
          en: 'Notice Ch. 5 + Ch. 13 together: で (by train), へ (to place), に (purpose of going).',
          es: 'Mira cómo se juntan el Cap. 5 y el Cap. 13: で (en tren), へ (destino), に (propósito de ir).',
        },
      },
      {
        id: 'hs-bakery',
        x: 84,
        y: 63,
        label: { en: 'Bakery & Bicycles', es: 'Panadería y bicicletas' },
        word: {
          ruby: '自転車[じてんしゃ]',
          kana: 'じてんしゃ',
          romaji: 'jitensha',
        },
        example: {
          ruby: '新[あたら]しい 自転車[じてんしゃ]が ほしいです。',
          kana: 'あたらしい じてんしゃが ほしいです。',
          romaji: 'Atarashii jitensha ga hoshii desu.',
        },
        exampleTranslation: {
          en: 'I want a new bicycle.',
          es: 'Quiero una bicicleta nueva.',
        },
        grammarTip: {
          en: 'ほしいです is an い-adjective used for wanting NOUNS, and always takes particle が!',
          es: 'ほしいです es un adjetivo -い que se usa para querer SUSTANTIVOS y siempre lleva la partícula が.',
        },
      },
    ],
    challenges: [
      {
        id: 'c13-1',
        chapter: 13,
        grammarTag: 'N が ほしいです',
        npcLine: {
          ruby: '今[いま] いちばん 何[なに]が ほしいですか。',
          kana: 'いま いちばん なにが ほしいですか。',
          romaji: 'Ima ichiban nani ga hoshii desu ka.',
          tts: 'いま いちばん なにが ほしいですか。',
        },
        npcTranslation: {
          en: 'What do you want the most right now?',
          es: '¿Qué es lo que más quieres ahora mismo?',
        },
        prompt: {
          en: 'Tell Haruka: "I want a new camera."',
          es: 'Dile a Haruka: "Quiero una cámara nueva".',
        },
        tiles: [
          {
            id: 'atarashii',
            jp: { ruby: '新[あたら]しい', kana: 'あたらしい', romaji: 'atarashii' },
            role: 'adj',
            gloss: { en: 'new', es: 'nuevo/a' },
          },
          {
            id: 'kamera',
            jp: { ruby: 'カメラ', kana: 'カメラ', romaji: 'kamera' },
            role: 'noun',
            gloss: { en: 'camera', es: 'cámara' },
          },
          {
            id: 'ga',
            jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
            role: 'particle',
            gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
          },
          {
            id: 'hoshii',
            jp: { ruby: 'ほしいです', kana: 'ほしいです', romaji: 'hoshii desu' },
            role: 'desire',
            gloss: { en: 'want (a thing)', es: 'quiero (un objeto)' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'tai',
            jp: { ruby: 'たいです', kana: 'たいです', romaji: 'tai desu' },
            role: 'desire',
            gloss: { en: 'want to (verb)', es: 'quiero (hacer)' },
          },
        ],
        acceptedTileSequences: [['atarashii', 'kamera', 'ga', 'hoshii']],
        solution: {
          ruby: '新[あたら]しい カメラが ほしいです。',
          kana: 'あたらしい カメラが ほしいです。',
          romaji: 'Atarashii kamera ga hoshii desu.',
        },
        grammarNote: {
          en: 'Use [Noun] + が + ほしいです to express wanting a thing. Never use を or たいです directly after a noun!',
          es: 'Usa [Sustantivo] + が + ほしいです para decir que quieres un objeto. ¡Nunca uses を ni たいです directamente después de un sustantivo!',
        },
        mistakeHints: [
          {
            triggerTileId: 'o',
            message: {
              en: 'Careful! ほしい is an い-adjective, so the thing you want ALWAYS takes が, never を.',
              es: '¡Cuidado! ほしい es un adjetivo -い, así que lo que quieres SIEMPRE lleva が, nunca を.',
            },
          },
          {
            triggerTileId: 'tai',
            message: {
              en: 'たいです attaches to verbs (want to do). For nouns like カメラ, use ほしいです!',
              es: 'たいです se une a verbos (querer hacer algo). Para objetos como カメラ, usa ほしいです.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'いいですね！商店街[しょうてんがい]に いい カメラ屋[や]が ありますよ。',
            kana: 'いいですね！しょうてんがいに いい カメラやが ありますよ。',
            romaji: 'Ii desu ne! Shoutengai ni ii kamera-ya ga arimasu yo.',
          },
          translation: {
            en: "Nice! There's a great camera shop on the shopping street.",
            es: '¡Qué bueno! Hay una muy buena tienda de cámaras en la calle comercial.',
          },
        },
      },
      {
        id: 'c13-2',
        chapter: 13,
        grammarTag: 'なにか + V-たいです',
        npcLine: {
          ruby: 'ちょっと 暑[あつ]いですね。のどが かわきませんでしたか。',
          kana: 'ちょっと あついですね。のどが かわきませんでしたか。',
          romaji: 'Chotto atsui desu ne. Nodo ga kawakimasen deshita ka.',
        },
        npcTranslation: {
          en: "It's a bit warm, isn't it? Aren't you thirsty?",
          es: 'Hace un poco de calor, ¿no? ¿No te dio sed?',
        },
        prompt: {
          en: 'Say: "Yes, I want to drink something cold."',
          es: 'Di: "Sí, quiero tomar algo frío".',
        },
        tiles: [
          {
            id: 'hai',
            jp: { ruby: 'はい、', kana: 'はい、', romaji: 'hai,' },
            role: 'expr',
            gloss: { en: 'yes,', es: 'sí,' },
          },
          {
            id: 'nanika',
            jp: { ruby: 'なにか', kana: 'なにか', romaji: 'nanika' },
            role: 'noun',
            gloss: { en: 'something', es: 'algo' },
          },
          {
            id: 'tsumetai',
            jp: { ruby: '冷[つめ]たい もの', kana: 'つめたい もの', romaji: 'tsumetai mono' },
            role: 'noun',
            gloss: { en: 'cold thing', es: 'cosa fría' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'ga',
            jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
            role: 'particle',
            gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
          },
          {
            id: 'nomitai',
            jp: { ruby: '飲[の]みたいです', kana: 'のみたいです', romaji: 'nomitai desu' },
            role: 'desire',
            gloss: { en: 'want to drink', es: 'quiero tomar' },
          },
          {
            id: 'nomimasu',
            jp: { ruby: '飲[の]みます', kana: 'のみます', romaji: 'nomimasu' },
            role: 'verb',
            gloss: { en: 'drink (present)', es: 'tomar (presente)' },
          },
        ],
        acceptedTileSequences: [
          ['hai', 'nanika', 'tsumetai', 'o', 'nomitai'],
          ['hai', 'nanika', 'tsumetai', 'ga', 'nomitai'],
        ],
        solution: {
          ruby: 'はい、なにか 冷[つめ]たい ものを 飲[の]みたいです。',
          kana: 'はい、なにか つめたい ものを のみたいです。',
          romaji: 'Hai, nanika tsumetai mono o nomitai desu.',
        },
        extraAcceptedInputs: [
          'はいなにかつめたいものがのみたいです',
          'はい、なにか冷たいものが飲みたいです',
          'hai nanika tsumetai mono ga nomitai desu',
        ],
        grammarNote: {
          en: 'Verb ます-stem + たいです expresses "want to do". With transitive verbs + たい, BOTH を and が are correct in Minna no Nihongo!',
          es: 'La raíz de la forma -masu + たいです significa "querer hacer". Con verbos transitivos + たい, ¡tanto を como が son correctos en Minna no Nihongo!',
        },
        mistakeHints: [
          {
            triggerTileId: 'nomimasu',
            message: {
              en: 'Replace ます with たいです to express desire: 飲みます → 飲みたいです.',
              es: 'Cambia ます por たいです para expresar que quieres hacerlo: 飲みます → 飲みたいです.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'あそこの 自動販売機[じどうはんばいき]で お茶[ちゃ]を 買[か]いましょう！',
            kana: 'あそこの じどうはんばいきで おちゃを かいましょう！',
            romaji: 'Asoko no jidouhanbaiki de ocha o kaimashou!',
          },
          translation: {
            en: "Let's buy green tea at that vending machine over there!",
            es: '¡Compremos té verde en esa máquina expendedora de allá!',
          },
        },
      },
      {
        id: 'c13-3',
        chapter: 13,
        grammarTag: 'どこか + 暖[あたた]かい所[ところ]へ 行[い]きたいです',
        npcLine: {
          ruby: '次[つぎ]の 休[やす]みに 何[なに]を したいですか。',
          kana: 'つぎの やすみに なにを したいですか。',
          romaji: 'Tsugi no yasumi ni nani o shitai desu ka.',
          tts: 'つぎの やすみに なにを したいですか。',
        },
        npcTranslation: {
          en: 'What do you want to do on your next holiday?',
          es: '¿Qué quieres hacer en tus próximas vacaciones?',
        },
        prompt: {
          en: 'Say: "I want to go somewhere warm." (Tip: place へ right after 所!)',
          es: 'Di: "Quiero ir a algún lugar cálido". (Pista: ¡pon へ justo después de 所!)',
        },
        tiles: [
          {
            id: 'atatakai',
            jp: { ruby: '暖[あたた]かい', kana: 'あたたかい', romaji: 'atatakai' },
            role: 'adj',
            gloss: { en: 'warm', es: 'cálido' },
          },
          {
            id: 'dokoka',
            jp: { ruby: 'どこか', kana: 'どこか', romaji: 'dokoka' },
            role: 'noun',
            gloss: { en: 'somewhere', es: 'algún lugar' },
          },
          {
            id: 'tokoro',
            jp: { ruby: '所[ところ]', kana: 'ところ', romaji: 'tokoro', tts: 'ところ' },
            role: 'noun',
            gloss: { en: 'place', es: 'lugar' },
          },
          {
            id: 'e',
            jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
            role: 'particle',
            gloss: { en: 'to / toward (e)', es: 'hacia / a (e)' },
          },
          {
            id: 'ikitai',
            jp: { ruby: '行[い]きたいです', kana: 'いきたいです', romaji: 'ikitai desu' },
            role: 'desire',
            gloss: { en: 'want to go', es: 'quiero ir' },
          },
          {
            id: 'hoshii',
            jp: { ruby: 'ほしいです', kana: 'ほしいです', romaji: 'hoshii desu' },
            role: 'desire',
            gloss: { en: 'want (a thing)', es: 'quiero (un objeto)' },
          },
        ],
        acceptedTileSequences: [['dokoka', 'atatakai', 'tokoro', 'e', 'ikitai']],
        solution: {
          ruby: 'どこか 暖[あたた]かい 所[ところ]へ 行[い]きたいです。',
          kana: 'どこか あたたかい ところへ いきたいです。',
          romaji: 'Dokoka atatakai tokoro e ikitai desu.',
          tts: 'どこか あたたかい ところへ いきたいです。',
        },
        extraAcceptedInputs: [
          'どこかあたたかいところへいきたいです',
          'dokoka atatakai tokoro e ikitai desu',
        ],
        grammarNote: {
          en: 'When どこか stands alone, omit へ (どこか 行きたいです). When paired with a noun like 暖かい所 (a warm place), place へ right after 所!',
          es: 'Cuando どこか va solo, se omite へ (どこか 行きたいです). Cuando lo acompaña un sustantivo como 暖かい所 (un lugar cálido), pon へ justo después de 所.',
        },
        mistakeHints: [
          {
            triggerTileId: 'hoshii',
            message: {
              en: 'You want to DO an action (go), so use 行きたいです rather than ほしいです.',
              es: 'Quieres HACER una acción (ir), así que usa 行きたいです en lugar de ほしいです.',
            },
          },
          {
            pattern: ['dokoka', 'atatakai', 'tokoro', 'ikitai'],
            message: {
              en: 'Because 暖かい所 is a noun phrase ("a warm place"), include へ right after 所!',
              es: 'Como 暖かい所 funciona como sustantivo ("un lugar cálido"), ¡agrega へ justo después de 所!',
            },
          },
          {
            pattern: ['dokoka', 'e', 'atatakai', 'tokoro', 'ikitai'],
            message: {
              en: 'Place へ at the end of the destination noun phrase: どこか 暖かい 所へ 行きたいです!',
              es: 'Pon へ al final del destino: どこか 暖かい 所へ 行きたいです.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: '沖縄[おきなわ]なんて どうですか。海[うみ]が とても きれいですよ！',
            kana: 'おきなわなんて どうですか。うみが とても きれいですよ！',
            romaji: 'Okinawa nante dou desu ka. Umi ga totemo kirei desu yo!',
          },
          translation: {
            en: 'How about Okinawa? The ocean is super pretty there!',
            es: '¿Y qué tal Okinawa? ¡El mar allá es hermoso!',
          },
        },
      },
      {
        id: 'c13-4',
        chapter: 13,
        grammarTag: 'V-たくないです',
        npcLine: {
          ruby: 'もうすぐ お昼[ひる]ですね。きょうも 仕事[しごと]を したいですか。',
          kana: 'もうすぐ おひるですね。きょうも しごとを したいですか。',
          romaji: 'Mousugu ohiru desu ne. Kyou mo shigoto o shitai desu ka.',
        },
        npcTranslation: {
          en: "It's almost noon. Do you want to work today too?",
          es: 'Ya casi es mediodía. ¿Hoy también quieres trabajar?',
        },
        prompt: {
          en: 'Laugh and say: "No, today I don\'t want to work!"',
          es: 'Ríete y di: "No, ¡hoy no quiero trabajar!"',
        },
        tiles: [
          {
            id: 'iie',
            jp: { ruby: 'いいえ、', kana: 'いいえ、', romaji: 'iie,' },
            role: 'expr',
            gloss: { en: 'no,', es: 'no,' },
          },
          {
            id: 'kyouwa',
            jp: { ruby: 'きょうは', kana: 'きょうは', romaji: 'kyou wa' },
            role: 'time',
            gloss: { en: 'today (topic)', es: 'hoy (tema)' },
          },
          {
            id: 'hatarakitakunai',
            jp: { ruby: '働[はたら]きたくないです', kana: 'はたらきたくないです', romaji: 'hatarakitakunai desu' },
            role: 'desire',
            gloss: { en: "don't want to work", es: 'no quiero trabajar' },
          },
          {
            id: 'hatarakitai',
            jp: { ruby: '働[はたら]きたいです', kana: 'はたらきたいです', romaji: 'hatarakitai desu' },
            role: 'desire',
            gloss: { en: 'want to work', es: 'quiero trabajar' },
          },
          {
            id: 'hatarakimasen',
            jp: { ruby: '働[はたら]きません', kana: 'はたらきません', romaji: 'hatarakimasen' },
            role: 'verb',
            gloss: { en: "don't work", es: 'no trabajo' },
          },
        ],
        acceptedTileSequences: [['iie', 'kyouwa', 'hatarakitakunai']],
        solution: {
          ruby: 'いいえ、きょうは 働[はたら]きたくないです。',
          kana: 'いいえ、きょうは はたらきたくないです。',
          romaji: 'Iie, kyou wa hatarakitakunai desu.',
        },
        extraAcceptedInputs: [
          'いいえ、今日は働きたくないです',
          'いいえ、きょうは働きたくありません',
        ],
        grammarNote: {
          en: '〜たい conjugates exactly like an い-adjective! Drop the final い and add くないです (or くありません) for negative: 働きたい → 働きたくないです.',
          es: '〜たい se conjuga igual que un adjetivo -い. Quita la い final y agrega くないです (o くありません) para negar: 働きたい → 働きたくないです.',
        },
        mistakeHints: [
          {
            triggerTileId: 'hatarakimasen',
            message: {
              en: '働きません means "I do not work." For "I do not WANT to work", negate たい → たくないです!',
              es: '働きません significa "no trabajo". Para "no QUIERO trabajar", niega たい → たくないです.',
            },
          },
          {
            triggerTileId: 'hatarakitai',
            message: {
              en: '働きたいです is positive ("want to work"). Negate い → くないです: 働きたくないです!',
              es: '働きたいです es afirmativo ("quiero trabajar"). Niega い → くないです: 働きたくないです.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'ははは、わかります！休[やす]みの 日[ひ]ですからね。',
            kana: 'ははは、わかります！やすみの ひですからね。',
            romaji: 'Hahaha, wakarimasu! Yasumi no hi desu kara ne.',
            tts: 'ハハハ、わかります！休みの日ですからね。',
          },
          translation: {
            en: "Haha, I get it! After all, it's our day off.",
            es: '¡Jajaja, te entiendo! Al fin y al cabo es nuestro día libre.',
          },
        },
      },
      {
        id: 'c13-13',
        chapter: 13,
        grammarTag: 'N は／が ほしくないです',
        npcLine: {
          ruby: '東京[とうきょう]は 電車[でんしゃ]が 便利[べんり]ですね。車[くるま]が ほしいですか。',
          kana: 'とうきょうは でんしゃが べんりですね。くるまが ほしいですか。',
          romaji: 'Toukyou wa densha ga benri desu ne. Kuruma ga hoshii desu ka.',
        },
        npcTranslation: {
          en: 'Trains are so convenient in Tokyo. Do you want a car?',
          es: 'En Tokio los trenes son súper prácticos, ¿verdad? ¿Quieres un auto?',
        },
        prompt: {
          en: 'Reply: "No, I do not want a car."',
          es: 'Responde: "No, no quiero un auto".',
        },
        tiles: [
          {
            id: 'iie',
            jp: { ruby: 'いいえ、', kana: 'いいえ、', romaji: 'iie,' },
            role: 'expr',
            gloss: { en: 'no,', es: 'no,' },
          },
          {
            id: 'kuruma',
            jp: { ruby: '車[くるま]', kana: 'くるま', romaji: 'kuruma' },
            role: 'noun',
            gloss: { en: 'car', es: 'auto' },
          },
          {
            id: 'wa',
            jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
            role: 'particle',
            gloss: { en: 'topic / contrast (wa)', es: 'tema / contraste (wa)' },
          },
          {
            id: 'ga',
            jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
            role: 'particle',
            gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
          },
          {
            id: 'hoshikunai',
            jp: { ruby: 'ほしくないです', kana: 'ほしくないです', romaji: 'hoshikunai desu' },
            role: 'desire',
            gloss: { en: "don't want (kunai)", es: 'no quiero (kunai)' },
          },
          {
            id: 'hoshijya',
            jp: { ruby: 'ほしいじゃありません', kana: 'ほしいじゃありません', romaji: 'hoshii ja arimasen' },
            role: 'desire',
            gloss: { en: "don't want (ja arimasen)", es: 'no quiero (ja arimasen)' },
          },
        ],
        acceptedTileSequences: [
          ['iie', 'kuruma', 'wa', 'hoshikunai'],
          ['iie', 'kuruma', 'ga', 'hoshikunai'],
        ],
        solution: {
          ruby: 'いいえ、車[くるま]は ほしくないです。',
          kana: 'いいえ、くるまは ほしくないです。',
          romaji: 'Iie, kuruma wa hoshikunai desu.',
        },
        extraAcceptedInputs: [
          'いいえくるまがほしくないです',
          'いいえ、車はほしくありません',
          'iie kuruma ga hoshikunai desu',
        ],
        grammarNote: {
          en: 'ほしい is an い-adjective, so its negative is ほしくないです (or ほしくありません) — never ほしいじゃありません! In negative replies, は naturally replaces が for contrast (both are accepted here).',
          es: 'ほしい es un adjetivo -い, así que su negativo es ほしくないです (o ほしくありません), ¡nunca ほしいじゃありません! En respuestas negativas, は suele reemplazar a が por contraste (ambas opciones son válidas).',
        },
        mistakeHints: [
          {
            triggerTileId: 'hoshijya',
            message: {
              en: 'ほしい is an い-adjective, not a noun! Drop い and add くないです → ほしくないです.',
              es: 'ほしい es un adjetivo -い, no un sustantivo. Quita い y agrega くないです → ほしくないです.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'そうですね！さあ、電車[でんしゃ]で 商店街[しょうてんがい]へ 行[い]きましょう！',
            kana: 'そうですね！さあ、でんしゃで しょうてんがいへ いきましょう！',
            romaji: 'Sou desu ne! Saa, densha de shoutengai e ikimashou!',
          },
          translation: {
            en: "That's true! Come on, let's take the train to the shopping street!",
            es: '¡Es verdad! ¡Vamos en tren a la calle comercial!',
          },
        },
      },
    ],
  },
  {
    id: 'act-2-shotengai',
    actNumber: 2,
    titleJp: {
      ruby: '第2幕[だいにまく]：商店街[しょうてんがい]',
      kana: 'だいにまく：しょうてんがい',
      romaji: 'Dai-nimaku: Shoutengai',
      tts: 'だいにまく、しょうてんがい',
    },
    title: {
      en: 'Act 2 · Noon on the Shopping Street',
      es: 'Acto 2 · Mediodía en la calle comercial',
    },
    timeOfDay: { en: 'Saturday · 12:30 PM', es: 'Sábado · 12:30 p. m.' },
    location: { en: 'Yanaka Shotengai', es: 'Calle comercial Yanaka' },
    characterId: 'kenji',
    backgroundUrl: '/art/scene-shotengai.jpg',
    introLine: {
      ruby: 'おっ、こんにちは！この 商店街[しょうてんがい]へ 何[なに]を しに 来[き]ましたか。',
      kana: 'おっ、こんにちは！この しょうてんがいへ なにを しに きましたか。',
      romaji: 'O, konnichiwa! Kono shoutengai e nani o shi ni kimashita ka.',
      tts: 'おっ、こんにちは！この しょうてんがいへ なにを しに きましたか。',
    },
    introTranslation: {
      en: 'Oh, hello! What did you come to this shopping street to do?',
      es: '¡Hola! ¿Qué viniste a hacer a esta calle comercial?',
    },
    stampTitle: {
      en: 'Yanaka Shotengai Stamp',
      es: 'Sello: Calle comercial Yanaka',
    },
    diaryPostcard: {
      title: {
        en: 'Postcard 2 · Lanterns & Ramen',
        es: 'Postal 2 · Linternas de papel y ramen',
      },
      jp: {
        ruby: '昼[ひる]に けんじさんと 商店街[しょうてんがい]へ 買[か]い物[もの]に 行[い]きました。おなかが すきましたから、おいしい ラーメンを 食[た]べました。とても 楽[たの]しかったです。',
        kana: 'ひるに けんじさんと しょうてんがいへ かいものに いきました。おなかが すきましたから、おいしい ラーメンを たべました。とても たのしかったです。',
        romaji:
          'Hiru ni Kenji-san to shoutengai e kaimono ni ikimashita. Onaka ga sukimashita kara, oishii raamen o tabemashita. Totemo tanoshikatta desu.',
      },
      translation: {
        en: 'At noon I went shopping with Kenji on the shopping street. Because I was hungry, I ate delicious ramen. It was so much fun.',
        es: 'Al mediodía fui de compras con Kenji a la calle comercial. Como tenía hambre, comí un ramen delicioso. Fue muy divertido.',
      },
    },
    branchPoint: {
      id: 'branch-act2-lunch',
      prompt: {
        en: 'Lunchtime in Yanaka Shotengai! Pick what you want to eat with Kenji:',
        es: '¡Hora de almorzar en Yanaka! Elige qué quieres comer con Kenji:',
      },
      promptJp: {
        ruby: 'お昼[ひる]ごはんに 何[なに]を 食[た]べたいですか。',
        kana: 'おひるごはんに なにを たべたいですか。',
        romaji: 'Ohirugohan ni nani o tabetai desu ka.',
        tts: 'おひるごはんに なにを たべたいですか。',
      },
      options: [
        {
          id: 'ramen',
          icon: '🍜',
          label: { en: 'Soy-Sauce Ramen', es: 'Ramen de soja' },
          itemJp: { ruby: 'ラーメン', kana: 'ラーメン', romaji: 'raamen' },
          keepsakeNote: {
            en: 'Lunch Stamp: Steaming Soy-Sauce Ramen at Yanaka Ramen-ya!',
            es: 'Recuerdo del almuerzo: ramen de soja humeante en el local de Yanaka.',
          },
          challenge: {
            id: 'c13-branch-ramen',
            chapter: 13,
            grammarTag: 'V-たいです',
            desireBranchKey: 'ramen',
            npcLine: {
              ruby: 'ラーメンですか！おなかが すきましたね。',
              kana: 'ラーメンですか！おなかが すきましたね。',
              romaji: 'Raamen desu ka! Onaka ga sukimashita ne.',
            },
            npcTranslation: {
              en: 'Ramen! We really worked up an appetite.',
              es: '¡Ramen! Sí que nos dio hambre, ¿no?',
            },
            prompt: {
              en: 'Tell Kenji: "I want to eat ramen."',
              es: 'Dile a Kenji: "Quiero comer ramen".',
            },
            tiles: [
              {
                id: 'raamen',
                jp: { ruby: 'ラーメン', kana: 'ラーメン', romaji: 'raamen' },
                role: 'noun',
                gloss: { en: 'ramen', es: 'ramen' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
              {
                id: 'tabetai',
                jp: { ruby: '食[た]べたいです', kana: 'たべたいです', romaji: 'tabetai desu' },
                role: 'desire',
                gloss: { en: 'want to eat', es: 'quiero comer' },
              },
              {
                id: 'tabemasu',
                jp: { ruby: '食[た]べます', kana: 'たべます', romaji: 'tabemasu' },
                role: 'verb',
                gloss: { en: 'eat (present)', es: 'comer (presente)' },
              },
            ],
            acceptedTileSequences: [
              ['raamen', 'o', 'tabetai'],
              ['raamen', 'ga', 'tabetai'],
            ],
            solution: {
              ruby: 'ラーメンを 食[た]べたいです。',
              kana: 'ラーメンを たべたいです。',
              romaji: 'Raamen o tabetai desu.',
            },
            grammarNote: {
              en: '食べます → 食べ + たいです! Both ラーメンを食べたいです and ラーメンが食べたいです are valid.',
              es: '食べます → 食べ + たいです. Tanto ラーメンを食べたいです como ラーメンが食べたいです son válidos.',
            },
            mistakeHints: [
              {
                triggerTileId: 'tabemasu',
                message: {
                  en: 'Change ます to たいです to express desire: 食べます → 食べたいです!',
                  es: 'Cambia ます por たいです para decir que quieres comer: 食べます → 食べたいです.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'やった！あそこの ラーメン屋[や]へ 行[い]きましょう！',
                kana: 'やった！あそこの ラーメンやへ いきましょう！',
                romaji: 'Yatta! Asoko no raamen-ya e ikimashou!',
              },
              translation: {
                en: "Awesome! Let's head to that ramen shop over there!",
                es: '¡Genial! ¡Vamos a ese local de ramen de allá!',
              },
            },
          },
        },
        {
          id: 'parfait',
          icon: '🍵',
          label: { en: 'Matcha Parfait', es: 'Parfait de matcha' },
          itemJp: {
            ruby: '抹茶[まっちゃ]パフェ',
            kana: 'まっちゃパフェ',
            romaji: 'matcha pafe',
          },
          keepsakeNote: {
            en: 'Lunch Stamp: Sweet Matcha Parfait at the retro Kissaten!',
            es: 'Recuerdo del almuerzo: delicioso parfait de matcha en la cafetería retro.',
          },
          challenge: {
            id: 'c13-branch-parfait',
            chapter: 13,
            grammarTag: 'V-たいです',
            desireBranchKey: 'parfait',
            npcLine: {
              ruby: '抹茶[まっちゃ]パフェですか！喫茶店[きっさてん]に おいしい パフェが ありますよ。',
              kana: 'まっちゃパフェですか！きっさてんに おいしい パフェが ありますよ。',
              romaji: 'Matcha pafe desu ka! Kissaten ni oishii pafe ga arimasu yo.',
            },
            npcTranslation: {
              en: 'Matcha parfait! The retro café has a delicious parfait.',
              es: '¡Parfait de matcha! En la cafetería preparan uno riquísimo.',
            },
            prompt: {
              en: 'Tell Kenji: "I want to eat a matcha parfait."',
              es: 'Dile a Kenji: "Quiero comer un parfait de matcha".',
            },
            tiles: [
              {
                id: 'pafe',
                jp: { ruby: '抹茶[まっちゃ]パフェ', kana: 'まっちゃパフェ', romaji: 'matcha pafe' },
                role: 'noun',
                gloss: { en: 'matcha parfait', es: 'parfait de matcha' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
              {
                id: 'tabetai',
                jp: { ruby: '食[た]べたいです', kana: 'たべたいです', romaji: 'tabetai desu' },
                role: 'desire',
                gloss: { en: 'want to eat', es: 'quiero comer' },
              },
              {
                id: 'hoshii',
                jp: { ruby: 'ほしいです', kana: 'ほしいです', romaji: 'hoshii desu' },
                role: 'desire',
                gloss: { en: 'want (a thing)', es: 'quiero (un objeto)' },
              },
            ],
            acceptedTileSequences: [
              ['pafe', 'o', 'tabetai'],
              ['pafe', 'ga', 'tabetai'],
            ],
            solution: {
              ruby: '抹茶[まっちゃ]パフェを 食[た]べたいです。',
              kana: 'まっちゃパフェを たべたいです。',
              romaji: 'Matcha pafe o tabetai desu.',
            },
            grammarNote: {
              en: 'Use 食べたいです ("want to eat") with either を or が!',
              es: 'Usa 食べたいです ("quiero comer") con を o con が.',
            },
            mistakeHints: [
              {
                triggerTileId: 'hoshii',
                message: {
                  en: 'To say "want to EAT", use verb stem + たいです (食べたいです)!',
                  es: 'Para decir "quiero COMER", usa la raíz de la forma -masu + たいです (食べたいです).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いいですね！喫茶店[きっさてん]へ パフェを 食[た]べに 行[い]きましょう！',
                kana: 'いいですね！きっさてんへ パフェを たべに いきましょう！',
                romaji: 'Ii desu ne! Kissaten e pafe o tabe ni ikimashou!',
              },
              translation: {
                en: "Sounds great! Let's go to the café to eat parfaits!",
                es: '¡Buena idea! ¡Vamos a la cafetería a comer parfaits!',
              },
            },
          },
        },
        {
          id: 'curry',
          icon: '🍛',
          label: { en: 'Japanese Curry', es: 'Curry japonés' },
          itemJp: { ruby: 'カレー', kana: 'カレー', romaji: 'karee' },
          keepsakeNote: {
            en: 'Lunch Stamp: Cozy Homemade Curry from the Shotengai!',
            es: 'Recuerdo del almuerzo: curry casero en la calle comercial.',
          },
          challenge: {
            id: 'c13-branch-curry',
            chapter: 13,
            grammarTag: 'V-たいです',
            desireBranchKey: 'curry',
            npcLine: {
              ruby: 'カレーですか！あそこの 店[みせ]の カレーは とても 有名[ゆうめい]ですよ。',
              kana: 'カレーですか！あそこの みせの カレーは とても ゆうめいですよ。',
              romaji: 'Karee desu ka! Asoko no mise no karee wa totemo yuumei desu yo.',
            },
            npcTranslation: {
              en: "Curry! That shop's curry over there is really famous.",
              es: '¡Curry! El curry de ese local de allá es súper famoso.',
            },
            prompt: {
              en: 'Tell Kenji: "I want to eat curry."',
              es: 'Dile a Kenji: "Quiero comer curry".',
            },
            tiles: [
              {
                id: 'karee',
                jp: { ruby: 'カレー', kana: 'カレー', romaji: 'karee' },
                role: 'noun',
                gloss: { en: 'curry', es: 'curry' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
              {
                id: 'tabetai',
                jp: { ruby: '食[た]べたいです', kana: 'たべたいです', romaji: 'tabetai desu' },
                role: 'desire',
                gloss: { en: 'want to eat', es: 'quiero comer' },
              },
              {
                id: 'tabemasu',
                jp: { ruby: '食[た]べます', kana: 'たべます', romaji: 'tabemasu' },
                role: 'verb',
                gloss: { en: 'eat (present)', es: 'comer (presente)' },
              },
            ],
            acceptedTileSequences: [
              ['karee', 'o', 'tabetai'],
              ['karee', 'ga', 'tabetai'],
            ],
            solution: {
              ruby: 'カレーを 食[た]べたいです。',
              kana: 'カレーを たべたいです。',
              romaji: 'Karee o tabetai desu.',
            },
            grammarNote: {
              en: 'Both カレーを食べたいです and カレーが食べたいです are completely natural!',
              es: 'Tanto カレーを食べたいです como カレーが食べたいです suenan completamente naturales.',
            },
            mistakeHints: [
              {
                triggerTileId: 'tabemasu',
                message: {
                  en: 'Replace ます with たいです to express wanting to eat!',
                  es: '¡Cambia ます por たいです para expresar que quieres comer!',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そう しましょう！おいしい カレーを 食[た]べに 行[い]きましょう！',
                kana: 'そう しましょう！おいしい カレーを たべに いきましょう！',
                romaji: 'Sou shimashou! Oishii karee o tabe ni ikimashou!',
              },
              translation: {
                en: "Let's do that! Let's go eat delicious curry!",
                es: '¡Sí, buena idea! ¡Vamos a comer un curry delicioso!',
              },
            },
          },
        },
      ],
    },
    hotspots: [
      {
        id: 'hs-ramen',
        x: 19,
        y: 54,
        label: { en: 'Ramen Shop', es: 'Local de ramen' },
        word: {
          ruby: 'ラーメン屋[や]',
          kana: 'ラーメンや',
          romaji: 'raamen-ya',
        },
        example: {
          ruby: 'おなかが すきましたから、ラーメンを 食[た]べに 行[い]きます。',
          kana: 'おなかが すきましたから、ラーメンを たべに いきます。',
          romaji: 'Onaka ga sukimashita kara, raamen o tabe ni ikimasu.',
        },
        exampleTranslation: {
          en: "I'm hungry, so I'm going to eat ramen.",
          es: 'Tengo hambre, así que voy a comer ramen.',
        },
        grammarTip: {
          en: '食べます → 食べ + に 行きます (go in order to eat). The particle に marks the purpose of movement!',
          es: '食べます → 食べ + に 行きます (ir a comer). ¡La partícula に indica el propósito del viaje!',
        },
      },
      {
        id: 'hs-camerashop',
        x: 45,
        y: 59,
        label: { en: 'Vintage Camera Shop', es: 'Tienda de cámaras' },
        word: {
          ruby: 'カメラ屋[や]',
          kana: 'カメラや',
          romaji: 'kamera-ya',
        },
        example: {
          ruby: '商店街[しょうてんがい]へ カメラを 買[か]いに 来[き]ました。',
          kana: 'しょうてんがいへ カメラを かいに きました。',
          romaji: 'Shoutengai e kamera o kai ni kimashita.',
        },
        exampleTranslation: {
          en: 'I came to the shopping street to buy a camera.',
          es: 'Vine a la calle comercial a comprar una cámara.',
        },
        grammarTip: {
          en: '買います → 買い + に 来ました (came to buy). Works with 行きます, 来ます, and 帰ります!',
          es: '買います → 買い + に 来ました (vine a comprar). ¡Funciona con 行きます, 来ます y 帰ります!',
        },
        puzzle: {
          type: 'clue',
          prompt: {
            en: 'Shotengai Spatial Clue! Look at the street: the vintage camera shop sits right next to the ramen shop. Which Ch. 10 sentence matches?',
            es: '¡Pista de ubicación en la calle comercial! Mira la calle: la tienda de cámaras está justo al lado del local de ramen. ¿Qué oración del Cap. 10 es correcta?',
          },
          promptJp: {
            ruby: 'カメラ屋[や]は どこに ありますか。',
            kana: 'カメラやは どこに ありますか。',
            romaji: 'Kamera-ya wa doko ni arimasu ka.',
          },
          options: [
            {
              id: 'clue-tonari',
              label: {
                en: 'Clue A',
                es: 'Pista A',
              },
              jp: {
                ruby: 'ラーメン屋[や]の 隣[となり]に あります。',
                kana: 'ラーメンやの となりに あります。',
                romaji: 'Raamen-ya no tonari ni arimasu.',
              },
              isCorrect: true,
              feedback: {
                en: 'Spot on! 隣 (tonari = next to) + あります (for buildings & things) — you found it!',
                es: '¡Exacto! 隣 (tonari = al lado) + あります (para edificios y objetos). ¡La encontraste!',
              },
            },
            {
              id: 'clue-naka',
              label: {
                en: 'Clue B',
                es: 'Pista B',
              },
              jp: {
                ruby: 'ラーメン屋[や]の 中[なか]に います。',
                kana: 'ラーメンやの なかに います。',
                romaji: 'Raamen-ya no naka ni imasu.',
              },
              isCorrect: false,
              feedback: {
                en: 'Watch out! います is for living creatures, and 中 means "inside"!',
                es: '¡Cuidado! います es para seres vivos y 中 significa "adentro".',
              },
            },
            {
              id: 'clue-shita',
              label: {
                en: 'Clue C',
                es: 'Pista C',
              },
              jp: {
                ruby: 'ラーメン屋[や]の 下[した]に あります。',
                kana: 'ラーメンやの したに あります。',
                romaji: 'Raamen-ya no shita ni arimasu.',
                tts: 'ラーメンやの したに あります。',
              },
              isCorrect: false,
              feedback: {
                en: '下 means "under/below" — look for 隣 (next to)!',
                es: '下 significa "debajo". ¡Busca 隣 (al lado)!',
              },
            },
          ],
          rewardStamp: {
            en: 'Yanaka Navigator Stamp',
            es: 'Sello: Explorador de Yanaka',
          },
        },
      },
      {
        id: 'hs-lanterns',
        x: 35,
        y: 26,
        label: { en: 'Paper Lanterns', es: 'Linternas de papel' },
        word: {
          ruby: 'お祭[まつ]り',
          kana: 'おまつり',
          romaji: 'omatsuri',
        },
        example: {
          ruby: '夏[なつ]に 友達[ともだち]と お祭[まつ]りを 見[み]に 行[い]きたいです。',
          kana: 'なつに ともだちと おまつりを みに いきたいです。',
          romaji: 'Natsu ni tomodachi to omatsuri o mi ni ikitai desu.',
        },
        exampleTranslation: {
          en: 'In summer, I want to go see a festival with friends.',
          es: 'En verano quiero ir a ver un festival con amigos.',
        },
        grammarTip: {
          en: 'You can even combine purpose + desire: 見に行きます → 見に行きたいです (want to go to see)!',
          es: '¡Incluso puedes combinar propósito + deseo: 見に行きます → 見に行きたいです (quiero ir a ver)!',
        },
      },
      {
        id: 'hs-cafe',
        x: 84,
        y: 58,
        label: { en: 'Kissaten Café', es: 'Cafetería kissaten' },
        word: {
          ruby: '喫茶店[きっさてん]',
          kana: 'きっさてん',
          romaji: 'kissaten',
        },
        example: {
          ruby: '喫茶店[きっさてん]へ コーヒーを 飲[の]みに 行[い]きましょう。',
          kana: 'きっさてんへ コーヒーを のみに いきましょう。',
          romaji: 'Kissaten e koohii o nomi ni ikimashou.',
        },
        exampleTranslation: {
          en: "Let's go to the café to drink coffee.",
          es: 'Vamos a la cafetería a tomar café.',
        },
        grammarTip: {
          en: '喫茶店 (kissaten) is a classic Japanese retro coffee shop! Use purpose に with 行きます・来ます・帰ります (or say 喫茶店に 入りましょう for "let\'s enter the café").',
          es: '喫茶店 (kissaten) es una cafetería clásica japonesa. Usa la partícula に de propósito con 行きます・来ます・帰ります (o di 喫茶店に 入りましょう para "entremos a la cafetería").',
        },
      },
    ],
    challenges: [
      {
        id: 'c13-5',
        chapter: 13,
        grammarTag: {
          en: '場所[ばしょ]へ V-stem に 来[き]ました',
          es: '場所[ばしょ]へ raíz -masu に 来[き]ました',
        },
        npcLine: {
          ruby: '新[あたら]しい カメラが ほしいですか。',
          kana: 'あたらしい カメラが ほしいですか。',
          romaji: 'Atarashii kamera ga hoshii desu ka.',
        },
        npcTranslation: {
          en: 'Do you want a new camera?',
          es: '¿Quieres una cámara nueva?',
        },
        prompt: {
          en: 'Tell Kenji: "Yes, I came to the shopping street to buy a camera."',
          es: 'Dile a Kenji: "Sí, vine a la calle comercial a comprar una cámara".',
        },
        tiles: [
          {
            id: 'hai',
            jp: { ruby: 'はい、', kana: 'はい、', romaji: 'hai,' },
            role: 'expr',
            gloss: { en: 'yes,', es: 'sí,' },
          },
          {
            id: 'shoutengai',
            jp: { ruby: '商店街[しょうてんがい]', kana: 'しょうてんがい', romaji: 'shoutengai' },
            role: 'noun',
            gloss: { en: 'shopping street', es: 'calle comercial' },
          },
          {
            id: 'e',
            jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
            role: 'particle',
            gloss: { en: 'to / toward (e)', es: 'hacia / a (e)' },
          },
          {
            id: 'kamera',
            jp: { ruby: 'カメラ', kana: 'カメラ', romaji: 'kamera' },
            role: 'noun',
            gloss: { en: 'camera', es: 'cámara' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'kaini',
            jp: { ruby: '買[か]いに', kana: 'かいに', romaji: 'kai ni' },
            role: 'desire',
            gloss: { en: 'to buy (purpose)', es: 'a comprar (propósito)' },
          },
          {
            id: 'kimashita',
            jp: { ruby: '来[き]ました', kana: 'きました', romaji: 'kimashita' },
            role: 'verb',
            gloss: { en: 'came', es: 'vine' },
          },
          {
            id: 'de',
            jp: { ruby: 'で', kana: 'で', romaji: 'de' },
            role: 'particle',
            gloss: { en: 'at / by (de)', es: 'en / con (de)' },
          },
          {
            id: 'kaimasu',
            jp: { ruby: '買[か]います', kana: 'かいます', romaji: 'kaimasu' },
            role: 'verb',
            gloss: { en: 'buy (present)', es: 'comprar (presente)' },
          },
        ],
        acceptedTileSequences: [
          ['hai', 'shoutengai', 'e', 'kamera', 'o', 'kaini', 'kimashita'],
        ],
        solution: {
          ruby: 'はい、商店街[しょうてんがい]へ カメラを 買[か]いに 来[き]ました。',
          kana: 'はい、しょうてんがいへ カメラを かいに きました。',
          romaji: 'Hai, shoutengai e kamera o kai ni kimashita.',
        },
        grammarNote: {
          en: 'Pattern: [Place] へ [Object を + V-stem] に 行きます/来ます/帰ります. Notice how 買います shrinks to its stem 買い before に!',
          es: 'Estructura: [Lugar] へ [Objeto を + raíz de la forma -masu] に 行きます/来ます/帰ります. ¡Mira cómo 買います queda en su raíz 買い antes de に!',
        },
        mistakeHints: [
          {
            triggerTileId: 'de',
            message: {
              en: 'With motion verbs (行きます・来ます), use へ (direction), not で!',
              es: 'Con verbos de movimiento (行きます・来ます), usa へ (dirección), ¡no で!',
            },
          },
          {
            triggerTileId: 'kaimasu',
            message: {
              en: 'Drop ます before に! 買います → 買いに 来ました.',
              es: '¡Quita ます antes de に! 買います → 買いに 来ました.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'あの 店[みせ]は 安[やす]いですよ。そして、とても 親切[しんせつ]です！',
            kana: 'あの みせは やすいですよ。そして、とても しんせつです！',
            romaji: 'Ano mise wa yasui desu yo. Soshite, totemo shinsetsu desu!',
          },
          translation: {
            en: 'That shop is affordable! And they are super friendly too!',
            es: '¡Ese local tiene buenos precios! ¡Y además son súper amables!',
          },
        },
      },
      {
        id: 'c13-6',
        chapter: 13,
        grammarTag: 'おなかが すきましたから〜',
        npcLine: {
          ruby: 'もう 12時半[じゅうにじはん]ですね。おなかが すきませんでしたか。',
          kana: 'もう じゅうにじはんですね。おなかが すきませんでしたか。',
          romaji: 'Mou juuniji-han desu ne. Onaka ga sukimasen deshita ka.',
          tts: 'もう12時半ですね。おなかがすきませんでしたか。',
        },
        npcTranslation: {
          en: "It's already 12:30. Aren't you hungry?",
          es: 'Ya son las 12:30. ¿No te dio hambre?',
        },
        prompt: {
          en: 'Say: "Because I am hungry, I want to eat ramen."',
          es: 'Di: "Como tengo hambre, quiero comer ramen".',
        },
        tiles: [
          {
            id: 'onaka',
            jp: {
              ruby: 'おなかが すきましたから、',
              kana: 'おなかが すきましたから、',
              romaji: 'onaka ga sukimashita kara,',
            },
            role: 'expr',
            gloss: { en: "because I'm hungry", es: 'como tengo hambre' },
          },
          {
            id: 'raamen',
            jp: { ruby: 'ラーメン', kana: 'ラーメン', romaji: 'raamen' },
            role: 'noun',
            gloss: { en: 'ramen', es: 'ramen' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'ga',
            jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
            role: 'particle',
            gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
          },
          {
            id: 'tabetai',
            jp: { ruby: '食[た]べたいです', kana: 'たべたいです', romaji: 'tabetai desu' },
            role: 'desire',
            gloss: { en: 'want to eat', es: 'quiero comer' },
          },
          {
            id: 'hoshii',
            jp: { ruby: 'ほしいです', kana: 'ほしいです', romaji: 'hoshii desu' },
            role: 'desire',
            gloss: { en: 'want (a thing)', es: 'quiero (un objeto)' },
          },
        ],
        acceptedTileSequences: [
          ['onaka', 'raamen', 'o', 'tabetai'],
          ['onaka', 'raamen', 'ga', 'tabetai'],
        ],
        solution: {
          ruby: 'おなかが すきましたから、ラーメンを 食[た]べたいです。',
          kana: 'おなかが すきましたから、ラーメンを たべたいです。',
          romaji: 'Onaka ga sukimashita kara, raamen o tabetai desu.',
        },
        extraAcceptedInputs: [
          'おなかがすきましたからラーメンがたべたいです',
          'おなかがすきましたから、ラーメンが食べたいです',
          'onaka ga sukimashita kara raamen ga tabetai desu',
        ],
        grammarNote: {
          en: 'Great combo of Ch. 9 (〜から = because) + Ch. 13 (おなかが すきました + 食べたいです). Both ラーメンを食べたい and ラーメンが食べたい are accepted!',
          es: 'Gran combinación del Cap. 9 (〜から = como / porque) y el Cap. 13 (おなかが すきました + 食べたいです). ¡Tanto ラーメンを食べたい como ラーメンが食べたい son válidos!',
        },
        mistakeHints: [
          {
            triggerTileId: 'hoshii',
            message: {
              en: 'To say "want to EAT ramen", use the verb 食べたいです rather than ほしいです.',
              es: 'Para decir "quiero COMER ramen", usa el verbo 食べたいです en lugar de ほしいです.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'そう しましょう！あそこの 醤油[しょうゆ]ラーメンは とても おいしいですよ。',
            kana: 'そう しましょう！あそこの しょうゆラーメンは とても おいしいですよ。',
            romaji: 'Sou shimashou! Asoko no shouyu raamen wa totemo oishii desu yo.',
          },
          translation: {
            en: "Let's do that! Their soy-sauce ramen over there is super delicious!",
            es: '¡Sí, vamos! ¡El ramen de soja de allá está buenísimo!',
          },
        },
      },
      {
        id: 'c13-7',
        chapter: 13,
        grammarTag: {
          en: '場所[ばしょ]へ (Noun) に 行[い]きます',
          es: '場所[ばしょ]へ (Sustantivo) に 行[い]きます',
        },
        npcLine: {
          ruby: 'ラーメンは おいしかったですね！午後[ごご]は どこへ 行[い]きますか。',
          kana: 'ラーメンは おいしかったですね！ごごは どこへ いきますか。',
          romaji: 'Raamen wa oishikatta desu ne! Gogo wa doko e ikimasu ka.',
        },
        npcTranslation: {
          en: 'That ramen was delicious! Where are you going in the afternoon?',
          es: '¡Qué rico estuvo ese ramen! ¿Adónde vas por la tarde?',
        },
        prompt: {
          en: 'Say: "I am going to the department store for shopping." (Use noun 買い物!)',
          es: 'Di: "Voy de compras a la tienda departamental". (¡Usa el sustantivo 買い物!)',
        },
        tiles: [
          {
            id: 'depaato',
            jp: { ruby: 'デパート', kana: 'デパート', romaji: 'depaato' },
            role: 'noun',
            gloss: { en: 'department store', es: 'tienda departamental' },
          },
          {
            id: 'e',
            jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
            role: 'particle',
            gloss: { en: 'to / toward (e)', es: 'hacia / a (e)' },
          },
          {
            id: 'kaimono',
            jp: { ruby: '買[か]い物[もの]', kana: 'かいもの', romaji: 'kaimono' },
            role: 'noun',
            gloss: { en: 'shopping (noun)', es: 'compras (sust.)' },
          },
          {
            id: 'ni',
            jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
            role: 'particle',
            gloss: { en: 'for / purpose (ni)', es: 'propósito (ni)' },
          },
          {
            id: 'ikimasu',
            jp: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
            role: 'verb',
            gloss: { en: 'go', es: 'voy' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
        ],
        acceptedTileSequences: [['depaato', 'e', 'kaimono', 'ni', 'ikimasu']],
        solution: {
          ruby: 'デパートへ 買[か]い物[もの]に 行[い]きます。',
          kana: 'デパートへ かいものに いきます。',
          romaji: 'Depaato e kaimono ni ikimasu.',
        },
        grammarNote: {
          en: 'Action nouns (買い物, 勉強, 散歩, 花見, 食事) attach directly to に without needing し: 買い物に 行きます!',
          es: 'Los sustantivos de acción (買い物, 勉強, 散歩, 花見, 食事) van directamente con に sin necesitar し: 買い物に 行きます.',
        },
        mistakeHints: [
          {
            triggerTileId: 'o',
            message: {
              en: '買い物 is an action noun here, so attach に directly (買い物に行きます) — no を needed!',
              es: '買い物 funciona aquí como sustantivo, así que agrega に directamente (買い物に行きます), sin を.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'いいですね！夕方[ゆうがた]は 川[かわ]の 公園[こうえん]が きれいですよ。',
            kana: 'いいですね！ゆうがたは かわの こうえんが きれいですよ。',
            romaji: 'Ii desu ne! Yuugata wa kawa no kouen ga kirei desu yo.',
          },
          translation: {
            en: 'Sounds great! In the evening, the riverside park is gorgeous.',
            es: '¡Genial! Al atardecer el parque junto al río se ve hermoso.',
          },
        },
      },
      {
        id: 'c13-8',
        chapter: 13,
        grammarTag: '日本[にほん]へ 何[なん]の 勉強[べんきょう]に〜',
        npcLine: {
          ruby: 'そういえば、日本[にほん]へ 何[なん]の 勉強[べんきょう]に 来[き]ましたか。',
          kana: 'そういえば、にほんへ なんの べんきょうに きましたか。',
          romaji: 'Sou ieba, Nihon e nan no benkyou ni kimashita ka.',
          tts: 'そういえば、日本へなんの勉強に来ましたか。',
        },
        npcTranslation: {
          en: 'By the way, what did you come to Japan to study?',
          es: 'Por cierto, ¿qué viniste a estudiar a Japón?',
        },
        prompt: {
          en: 'Answer Kenji: "I came to study Japanese."',
          es: 'Respóndele a Kenji: "Vine a estudiar japonés".',
        },
        tiles: [
          {
            id: 'nihongo',
            jp: { ruby: '日本語[にほんご]', kana: 'にほんご', romaji: 'Nihongo', tts: 'にほんご' },
            role: 'noun',
            gloss: { en: 'Japanese', es: 'japonés' },
          },
          {
            id: 'no',
            jp: { ruby: 'の', kana: 'の', romaji: 'no' },
            role: 'particle',
            gloss: { en: 'of (no)', es: 'de (no)' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'benkyouni',
            jp: { ruby: '勉強[べんきょう]に', kana: 'べんきょうに', romaji: 'benkyou ni' },
            role: 'desire',
            gloss: { en: 'to study (noun+に)', es: 'a estudiar (sust.+に)' },
          },
          {
            id: 'benkyoushini',
            jp: { ruby: '勉強[べんきょう]しに', kana: 'べんきょうしに', romaji: 'benkyou shi ni' },
            role: 'desire',
            gloss: { en: 'to study (verb-stem+に)', es: 'a estudiar (verbo+に)' },
          },
          {
            id: 'kimashita',
            jp: { ruby: '来[き]ました', kana: 'きました', romaji: 'kimashita' },
            role: 'verb',
            gloss: { en: 'came', es: 'vine' },
          },
        ],
        acceptedTileSequences: [
          ['nihongo', 'no', 'benkyouni', 'kimashita'],
          ['nihongo', 'o', 'benkyoushini', 'kimashita'],
        ],
        solution: {
          ruby: '日本語[にほんご]の 勉強[べんきょう]に 来[き]ました。',
          kana: 'にほんごの べんきょうに きました。',
          romaji: 'Nihongo no benkyou ni kimashita.',
          tts: 'にほんごの べんきょうに きました。',
        },
        extraAcceptedInputs: [
          'にほんごをべんきょうしにきました',
          '日本語を勉強しに来ました',
          'nihongo o benkyou shi ni kimashita',
        ],
        grammarNote: {
          en: 'Look closely at the subtle MNN Ch. 13 pair! With noun 勉強に use の (日本語の 勉強に 来ました); with verb 勉強しに use を (日本語を 勉強しに 来ました). Both are accepted here!',
          es: '¡Presta atención a este par clave del Cap. 13! Con el sustantivo 勉強に se usa の (日本語の 勉強に 来ました); con el verbo 勉強しに se usa を (日本語を 勉強しに 来ました). ¡Ambos son válidos!',
        },
        mistakeHints: [
          {
            pattern: ['nihongo', 'o', 'benkyouni', 'kimashita'],
            message: {
              en: 'Watch the pair! 勉強に is a noun phrase, so use の (日本語の 勉強に) — or pair を with the verb stem 勉強しに (日本語を 勉強しに)!',
              es: '¡Ojo con la combinación! 勉強に funciona como sustantivo y lleva の (日本語の 勉強に); con を usa la forma verbal 勉強しに (日本語を 勉強しに).',
            },
          },
          {
            pattern: ['nihongo', 'no', 'benkyoushini', 'kimashita'],
            message: {
              en: 'Watch the pair! 勉強しに is a verb stem, so mark 日本語 with を (日本語を 勉強しに) — or switch to noun 勉強に with の!',
              es: '¡Ojo con la combinación! 勉強しに viene del verbo y lleva を (日本語を 勉強しに); con の usa el sustantivo 勉強に.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'すごいですね！もう とても 上手[じょうず]ですよ。',
            kana: 'すごいですね！もう とても じょうずですよ。',
            romaji: 'Sugoi desu ne! Mou totemo jouzu desu yo.',
          },
          translation: {
            en: "That's awesome! You're already so good!",
            es: '¡Qué genial! ¡Ya hablas muy bien!',
          },
        },
      },
      {
        id: 'c13-14',
        chapter: 13,
        grammarTag: '空港[くうこう]へ 友達[ともだち]を 迎[むか]えに 行[い]きます',
        npcLine: {
          ruby: 'あしたの 朝[あさ]、どこへ 行[い]きますか。',
          kana: 'あしたの あさ、どこへ いきますか。',
          romaji: 'Ashita no asa, doko e ikimasu ka.',
        },
        npcTranslation: {
          en: 'Where are you going tomorrow morning?',
          es: '¿Adónde vas mañana por la mañana?',
        },
        prompt: {
          en: 'Tell Kenji: "I am going to the airport to pick up a friend."',
          es: 'Dile a Kenji: "Voy al aeropuerto a buscar a un amigo".',
        },
        tiles: [
          {
            id: 'kuukou',
            jp: { ruby: '空港[くうこう]', kana: 'くうこう', romaji: 'kuukou' },
            role: 'noun',
            gloss: { en: 'airport', es: 'aeropuerto' },
          },
          {
            id: 'e',
            jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
            role: 'particle',
            gloss: { en: 'to / toward (e)', es: 'hacia / a (e)' },
          },
          {
            id: 'tomodachi',
            jp: { ruby: '友達[ともだち]', kana: 'ともだち', romaji: 'tomodachi' },
            role: 'noun',
            gloss: { en: 'friend', es: 'amigo/a' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'mukaeni',
            jp: { ruby: '迎[むか]えに', kana: 'むかえに', romaji: 'mukae ni' },
            role: 'desire',
            gloss: { en: 'to meet / pick up', es: 'a buscar / recibir' },
          },
          {
            id: 'ikimasu',
            jp: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
            role: 'verb',
            gloss: { en: 'go', es: 'voy' },
          },
          {
            id: 'mukaemasu',
            jp: { ruby: '迎[むか]えます', kana: 'むかえます', romaji: 'mukaemasu' },
            role: 'verb',
            gloss: { en: 'meet / welcome (pres.)', es: 'recibir / buscar (presente)' },
          },
          {
            id: 'ni',
            jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
            role: 'particle',
            gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
          },
        ],
        acceptedTileSequences: [
          ['kuukou', 'e', 'tomodachi', 'o', 'mukaeni', 'ikimasu'],
        ],
        solution: {
          ruby: '空港[くうこう]へ 友達[ともだち]を 迎[むか]えに 行[い]きます。',
          kana: 'くうこうへ ともだちを むかえに いきます。',
          romaji: 'Kuukou e tomodachi o mukae ni ikimasu.',
        },
        grammarNote: {
          en: '迎えます (Group II, "to go to meet / welcome / pick up") takes を for the person! Drop ます + に: 空港へ 友達を 迎えに 行きます.',
          es: '迎えます (Grupo II, "ir a buscar / recibir a alguien") lleva を para la persona. Quita ます + に: 空港へ 友達を 迎えに 行きます.',
        },
        mistakeHints: [
          {
            triggerTileId: 'mukaemasu',
            message: {
              en: 'Use the ます-stem + に before 行きます: 迎えます → 迎えに 行きます!',
              es: 'Usa la raíz de la forma -masu + に antes de 行きます: 迎えます → 迎えに 行きます.',
            },
          },
          {
            triggerTileId: 'ni',
            message: {
              en: '迎えます marks the person you pick up with を (友達を), not に!',
              es: '迎えます marca a la persona que vas a buscar con を (友達を), ¡no con に!',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'いいですね！気[き]を つけて、また 話[はな]しましょう！',
            kana: 'いいですね！きを つけて、また はなしましょう！',
            romaji: 'Ii desu ne! Ki o tsukete, mata hanashimashou!',
          },
          translation: {
            en: "How nice! Take care, and let's chat again soon!",
            es: '¡Qué bueno! ¡Cuídate y hablamos de nuevo pronto!',
          },
        },
      },
    ],
  },
  {
    id: 'act-3-park',
    actNumber: 3,
    titleJp: {
      ruby: '第3幕[だいさんまく]：川[かわ]の 公園[こうえん]',
      kana: 'だいさんまく：かわの こうえん',
      romaji: 'Dai-sanmaku: Kawa no kouen',
      tts: 'だいさんまく、かわのこうえん',
    },
    title: {
      en: 'Act 3 · Sunset at the Riverside Park',
      es: 'Acto 3 · Atardecer en el parque del río',
    },
    timeOfDay: { en: 'Saturday · 5:15 PM', es: 'Sábado · 5:15 p. m.' },
    location: { en: 'Sumida Riverside Park', es: 'Parque del río Sumida' },
    characterId: 'mika',
    backgroundUrl: '/art/scene-park.jpg',
    introLine: {
      ruby: 'あ、こんにちは！夕方[ゆうがた]の 桜[さくら]が とても きれいですね。きょうは いい 散歩[さんぽ]の 日[ひ]ですね！',
      kana: 'あ、こんにちは！ゆうがたの さくらが とても きれいですね。きょうは いい さんぽの ひですね！',
      romaji: 'A, konnichiwa! Yuugata no sakura ga totemo kirei desu ne. Kyou wa ii sanpo no hi desu ne!',
    },
    introTranslation: {
      en: 'Oh, hi! The cherry blossoms at sunset are so pretty. Today is a wonderful day for a walk!',
      es: '¡Hola! Qué lindos se ven los cerezos al atardecer. ¡Hoy es un día ideal para pasear por el parque!',
    },
    stampTitle: {
      en: 'Sumida Riverside Stamp',
      es: 'Sello: Parque del río Sumida',
    },
    diaryPostcard: {
      title: {
        en: 'Postcard 3 · Sunset Sakura',
        es: 'Postal 3 · Cerezos al atardecer',
      },
      jp: {
        ruby: '夕方[ゆうがた]に 川[かわ]の 公園[こうえん]へ 散歩[さんぽ]に 行[い]きました。みかさんと 桜[さくら]の 写真[しゃしん]を たくさん とりました。また いつか 友達[ともだち]と 来[き]たいです。',
        kana: 'ゆうがたに かわの こうえんへ さんぽに いきました。みかさんと さくらの しゃしんを たくさん とりました。また いつか ともだちと きたいです。',
        romaji:
          'Yuugata ni kawa no kouen e sanpo ni ikimashita. Mika-san to sakura no shashin o takusan torimashita. Mata itsuka tomodachi to kitai desu.',
      },
      translation: {
        en: 'In the evening I went to the riverside park for a walk. I took lots of cherry-blossom photos with Mika. I want to come again with friends someday.',
        es: 'Al atardecer fui a caminar al parque del río. Saqué muchas fotos de los cerezos con Mika. Quiero volver algún día con amigos.',
      },
    },
    hotspots: [
      {
        id: 'hs-stall',
        x: 12,
        y: 52,
        label: { en: 'Tea & Ice Cream Stall', es: 'Puesto de helado y té' },
        word: {
          ruby: '抹茶[まっちゃ]アイス',
          kana: 'まっちゃアイス',
          romaji: 'matcha aisu',
        },
        example: {
          ruby: 'あそこで 抹茶[まっちゃ]アイスを 買[か]いたいです。',
          kana: 'あそこで まっちゃアイスを かいたいです。',
          romaji: 'Asoko de matcha aisu o kaitai desu.',
        },
        exampleTranslation: {
          en: 'I want to buy matcha ice cream over there.',
          es: 'Quiero comprar helado de matcha allá.',
        },
        grammarTip: {
          en: 'Remember Ch. 6: で marks the place where an action takes place (buy AT that stall).',
          es: 'Recuerda el Cap. 6: で marca el lugar donde ocurre la acción (comprar EN ese puesto).',
        },
      },
      {
        id: 'hs-torii',
        x: 61,
        y: 39,
        label: { en: 'Shrine Torii Gate', es: 'Puerta torii del santuario' },
        word: {
          ruby: '神社[じんじゃ]',
          kana: 'じんじゃ',
          romaji: 'jinja',
        },
        example: {
          ruby: 'あした 神社[じんじゃ]へ 写真[しゃしん]を とりに 行[い]きます。',
          kana: 'あした じんじゃへ しゃしんを とりに いきます。',
          romaji: 'Ashita jinja e shashin o tori ni ikimasu.',
          tts: 'あした神社へ写真をとりにいきます。',
        },
        exampleTranslation: {
          en: 'Tomorrow I am going to the shrine to take photos.',
          es: 'Mañana voy al santuario a sacar fotos.',
        },
        grammarTip: {
          en: 'とります (take a photo) → とり + に 行きます = とりに 行きます.',
          es: 'とります (sacar fotos) → とり + に 行きます = とりに 行きます.',
        },
        puzzle: {
          type: 'camera',
          prompt: {
            en: "Mika's Camera Viewfinder! You framed the glowing sunset torii gate. Pick the grammatically accurate Ch. 13 photo caption:",
            es: '¡El visor de la cámara de Mika! Encuadraste la puerta torii al atardecer. Elige la descripción correcta del Cap. 13:',
          },
          promptJp: {
            ruby: 'きれいな 神社[じんじゃ]ですね！写真[しゃしん]の キャプションを 選[えら]びましょう。',
            kana: 'きれいな じんじゃですね！しゃしんの キャプションを えらびましょう。',
            romaji: 'Kirei na jinja desu ne! Shashin no kyapushon o erabimashou.',
          },
          options: [
            {
              id: 'cam-caption-good',
              label: {
                en: 'Caption A',
                es: 'Opción A',
              },
              jp: {
                ruby: '神社[じんじゃ]へ 写真[しゃしん]を とりに 来[き]ました。',
                kana: 'じんじゃへ しゃしんを とりに きました。',
                romaji: 'Jinja e shashin o tori ni kimashita.',
              },
              isCorrect: true,
              feedback: {
                en: 'Click! Golden-hour perfection — [Place] へ [Object を + V-stem] に 来ました!',
                es: '¡Clic! Una foto perfecta al atardecer: [Lugar] へ [Objeto を + raíz de la forma -masu] に 来ました.',
              },
            },
            {
              id: 'cam-caption-bad1',
              label: {
                en: 'Caption B',
                es: 'Opción B',
              },
              jp: {
                ruby: '神社[じんじゃ]で 写真[しゃしん]を とるに 行[い]きます。',
                kana: 'じんじゃで しゃしんを とるに いきます。',
                romaji: 'Jinja de shashin o toru ni ikimasu.',
              },
              isCorrect: false,
              feedback: {
                en: 'Two traps! Use へ (direction) and the ます-stem とり (not とる) before に.',
                es: '¡Dos trampas! Usa へ (dirección) y la raíz de la forma -masu とり (no とる) antes de に.',
              },
            },
            {
              id: 'cam-caption-bad2',
              label: {
                en: 'Caption C',
                es: 'Opción C',
              },
              jp: {
                ruby: '神社[じんじゃ]へ 写真[しゃしん]が ほしい 来[き]ました。',
                kana: 'じんじゃへ しゃしんが ほしい きました。',
                romaji: 'Jinja e shashin ga hoshii kimashita.',
              },
              isCorrect: false,
              feedback: {
                en: 'ほしい cannot attach directly to 来ました — use V-stem + に 来ました!',
                es: 'ほしい no puede ir directamente antes de 来ました: usa la raíz de la forma -masu + に 来ました.',
              },
            },
          ],
          rewardStamp: {
            en: 'Sumida Golden-Hour Stamp',
            es: 'Sello: Atardecer en Sumida',
          },
        },
      },
      {
        id: 'hs-bridge',
        x: 47,
        y: 57,
        label: { en: 'Stone Footbridge', es: 'Puente de piedra' },
        word: {
          ruby: '散歩[さんぽ]',
          kana: 'さんぽ',
          romaji: 'sanpo',
        },
        example: {
          ruby: '毎日[まいにち] 公園[こうえん]へ 散歩[さんぽ]に 行[い]きます。',
          kana: 'まいにち こうえんへ さんぽに いきます。',
          romaji: 'Mainichi kouen e sanpo ni ikimasu.',
        },
        exampleTranslation: {
          en: 'Every day I go to the park for a walk.',
          es: 'Todos los días voy al parque a caminar.',
        },
        grammarTip: {
          en: '散歩 (a walk) is a classic action noun: 散歩に行きます!',
          es: '散歩 (caminata / paseo) es un sustantivo de acción clásico: 散歩に行きます.',
        },
      },
      {
        id: 'hs-bench',
        x: 85,
        y: 74,
        label: { en: 'Sakura Park Bench', es: 'Banco bajo los cerezos' },
        word: {
          ruby: '休[やす]みます',
          kana: 'やすみます',
          romaji: 'yasumimasu',
        },
        example: {
          ruby: 'ちょっと つかれましたから、ここで 休[やす]みましょう。',
          kana: 'ちょっと つかれましたから、ここで やすみましょう。',
          romaji: 'Chotto tsukaremashita kara, koko de yasumimashou.',
        },
        exampleTranslation: {
          en: "I'm a little tired, so let's rest here.",
          es: 'Estoy un poco cansado/a, así que descansemos aquí.',
        },
        grammarTip: {
          en: 'つかれました (got tired) works just like おなかがすきました and のどがかわきました — past tense describes your current state!',
          es: 'つかれました (me cansé) funciona igual que おなかがすきました y のどがかわきました: ¡el pasado describe cómo te sientes ahora!',
        },
      },
    ],
    challenges: [
      {
        id: 'c13-9',
        chapter: 13,
        grammarTag: '公園[こうえん]へ 散歩[さんぽ]に 来[き]ました',
        npcLine: {
          ruby: 'きょうは たくさん 歩[ある]きましたか。',
          kana: 'きょうは たくさん あるきましたか。',
          romaji: 'Kyou wa takusan arukimashita ka.',
        },
        npcTranslation: {
          en: 'Did you walk a lot today?',
          es: '¿Caminaste mucho hoy?',
        },
        prompt: {
          en: 'Tell Mika: "Yes, I came to the park for a walk."',
          es: 'Dile a Mika: "Sí, vine al parque a pasear".',
        },
        tiles: [
          {
            id: 'hai',
            jp: { ruby: 'はい、', kana: 'はい、', romaji: 'hai,' },
            role: 'expr',
            gloss: { en: 'yes,', es: 'sí,' },
          },
          {
            id: 'kouen',
            jp: { ruby: '公園[こうえん]', kana: 'こうえん', romaji: 'kouen' },
            role: 'noun',
            gloss: { en: 'park', es: 'parque' },
          },
          {
            id: 'e',
            jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
            role: 'particle',
            gloss: { en: 'to / toward (e)', es: 'hacia / a (e)' },
          },
          {
            id: 'sanpo',
            jp: { ruby: '散歩[さんぽ]', kana: 'さんぽ', romaji: 'sanpo' },
            role: 'noun',
            gloss: { en: 'a walk', es: 'paseo / caminata' },
          },
          {
            id: 'ni',
            jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
            role: 'particle',
            gloss: { en: 'for / purpose (ni)', es: 'propósito (ni)' },
          },
          {
            id: 'kimashita',
            jp: { ruby: '来[き]ました', kana: 'きました', romaji: 'kimashita' },
            role: 'verb',
            gloss: { en: 'came', es: 'vine' },
          },
          {
            id: 'de',
            jp: { ruby: 'で', kana: 'で', romaji: 'de' },
            role: 'particle',
            gloss: { en: 'at / by (de)', es: 'en / con (de)' },
          },
        ],
        acceptedTileSequences: [['hai', 'kouen', 'e', 'sanpo', 'ni', 'kimashita']],
        solution: {
          ruby: 'はい、公園[こうえん]へ 散歩[さんぽ]に 来[き]ました。',
          kana: 'はい、こうえんへ さんぽに きました。',
          romaji: 'Hai, kouen e sanpo ni kimashita.',
        },
        grammarNote: {
          en: '公園へ 散歩に 来ました uses [Place] へ [Action Noun] に 来ました. Clean and natural!',
          es: '公園へ 散歩に 来ました usa [Lugar] へ [Sustantivo de acción] に 来ました. ¡Sencillo y natural!',
        },
        mistakeHints: [
          {
            triggerTileId: 'de',
            message: {
              en: 'Use へ with 来ました (came TO the park), not で.',
              es: 'Usa へ con 来ました (vine AL parque), no で.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: '夕方[ゆうがた]の 散歩[さんぽ]は 気持[きも]ちが いいですね！',
            kana: 'ゆうがたの さんぽは きもちが いいですね！',
            romaji: 'Yuugata no sanpo wa kimochi ga ii desu ne!',
          },
          translation: {
            en: 'An evening walk feels wonderful, doesn’t it!',
            es: 'Salir a caminar al atardecer se siente increíble, ¿verdad?',
          },
        },
      },
      {
        id: 'c13-10',
        chapter: 13,
        grammarTag: '友達[ともだち]と 場所[ばしょ]へ 〜に 行[い]きたい',
        npcLine: {
          ruby: '来週[らいしゅう]の 週末[しゅうまつ]、どこか 行[い]きたいですか。',
          kana: 'らいしゅうの しゅうまつ、どこか いきたいですか。',
          romaji: 'Raishuu no shuumatsu, dokoka ikitai desu ka.',
        },
        npcTranslation: {
          en: 'Do you want to go somewhere next weekend?',
          es: '¿Quieres ir a algún lugar el próximo fin de semana?',
        },
        prompt: {
          en: 'Say: "I want to go to Kyoto with friends to see cherry blossoms (花見)."',
          es: 'Di: "Quiero ir a Kioto con amigos a ver los cerezos (花見)".',
        },
        tiles: [
          {
            id: 'tomodachi',
            jp: { ruby: '友達[ともだち]と', kana: 'ともだちと', romaji: 'tomodachi to' },
            role: 'noun',
            gloss: { en: 'with friends', es: 'con amigos' },
          },
          {
            id: 'kyouto',
            jp: { ruby: '京都[きょうと]へ', kana: 'きょうとへ', romaji: 'Kyouto e' },
            role: 'noun',
            gloss: { en: 'to Kyoto', es: 'a Kioto' },
          },
          {
            id: 'hanami',
            jp: { ruby: '花見[はなみ]に', kana: 'はなみに', romaji: 'hanami ni' },
            role: 'desire',
            gloss: { en: 'for cherry-blossom viewing', es: 'a ver los cerezos' },
          },
          {
            id: 'ikitai',
            jp: { ruby: '行[い]きたいです', kana: 'いきたいです', romaji: 'ikitai desu' },
            role: 'desire',
            gloss: { en: 'want to go', es: 'quiero ir' },
          },
          {
            id: 'hoshii',
            jp: { ruby: 'ほしいです', kana: 'ほしいです', romaji: 'hoshii desu' },
            role: 'desire',
            gloss: { en: 'want (a thing)', es: 'quiero (un objeto)' },
          },
          {
            id: 'de',
            jp: { ruby: '京都[きょうと]で', kana: 'きょうとで', romaji: 'Kyouto de' },
            role: 'noun',
            gloss: { en: 'in Kyoto (at)', es: 'en Kioto (lugar)' },
          },
        ],
        acceptedTileSequences: [
          ['tomodachi', 'kyouto', 'hanami', 'ikitai'],
          ['kyouto', 'tomodachi', 'hanami', 'ikitai'],
        ],
        solution: {
          ruby: '友達[ともだち]と 京都[きょうと]へ 花見[はなみ]に 行[い]きたいです。',
          kana: 'ともだちと きょうとへ はなみに いきたいです。',
          romaji: 'Tomodachi to Kyouto e hanami ni ikitai desu.',
        },
        grammarNote: {
          en: 'Look how much you can express by Ch. 13! Companion (と) + Destination (へ) + Purpose (に) + Desire (行きたいです) all in one smooth sentence.',
          es: '¡Mira todo lo que ya puedes decir en el Cap. 13! Compañía (と) + Destino (へ) + Propósito (に) + Deseo (行きたいです) en una sola oración.',
        },
        mistakeHints: [
          {
            triggerTileId: 'de',
            message: {
              en: 'Since the main verb is 行きたい (want to go), mark Kyoto with へ, not で!',
              es: 'Como el verbo principal es 行きたい (querer ir), marca Kioto con へ, ¡no con で!',
            },
          },
          {
            triggerTileId: 'hoshii',
            message: {
              en: 'Wanting to DO an action (go to Kyoto) uses 行きたいです, not ほしいです!',
              es: 'Para querer HACER algo (ir a Kioto), usa 行きたいです, no ほしいです.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: '京都[きょうと]の 桜[さくら]！写真[しゃしん]を たくさん とりましょうね！',
            kana: 'きょうとの さくら！しゃしんを たくさん とりましょうね！',
            romaji: 'Kyouto no sakura! Shashin o takusan torimashou ne!',
          },
          translation: {
            en: "Kyoto cherry blossoms! Let's take lots of photos!",
            es: '¡Los cerezos de Kioto! ¡Saquemos muchísimas fotos!',
          },
        },
      },
      {
        id: 'c13-11',
        chapter: 13,
        grammarTag: 'つかれましたから + 休[やす]みましょう',
        npcLine: {
          ruby: 'あ、もう 夕方[ゆうがた]ですね。疲[つか]れませんでしたか。',
          kana: 'あ、もう ゆうがたですね。つかれませんでしたか。',
          romaji: 'A, mou yuugata desu ne. Tsukaremasen deshita ka.',
        },
        npcTranslation: {
          en: "Oh, it's already evening. Aren't you tired?",
          es: 'Uy, ya está atardeciendo. ¿No te cansaste?',
        },
        prompt: {
          en: 'Say: "I am tired, so let\'s rest a little here."',
          es: 'Di: "Estoy cansado/a, así que descansemos un poco aquí".',
        },
        tiles: [
          {
            id: 'tsukareta',
            jp: {
              ruby: '疲[つか]れましたから、',
              kana: 'つかれましたから、',
              romaji: 'tsukaremashita kara,',
            },
            role: 'expr',
            gloss: { en: "because I'm tired", es: 'porque estoy cansado/a' },
          },
          {
            id: 'kokode',
            jp: { ruby: 'ここで', kana: 'ここで', romaji: 'koko de' },
            role: 'noun',
            gloss: { en: 'here (at)', es: 'aquí (lugar)' },
          },
          {
            id: 'chotto',
            jp: { ruby: 'ちょっと', kana: 'ちょっと', romaji: 'chotto' },
            role: 'expr',
            gloss: { en: 'a little', es: 'un poco' },
          },
          {
            id: 'yasumimashou',
            jp: { ruby: '休[やす]みましょう', kana: 'やすみましょう', romaji: 'yasumimashou' },
            role: 'verb',
            gloss: { en: "let's rest", es: 'descansemos' },
          },
          {
            id: 'kokoe',
            jp: { ruby: 'ここへ', kana: 'ここへ', romaji: 'koko e' },
            role: 'noun',
            gloss: { en: 'to here (toward)', es: 'hacia aquí' },
          },
        ],
        acceptedTileSequences: [
          ['tsukareta', 'kokode', 'chotto', 'yasumimashou'],
          ['tsukareta', 'chotto', 'kokode', 'yasumimashou'],
        ],
        solution: {
          ruby: '疲[つか]れましたから、ここで ちょっと 休[やす]みましょう。',
          kana: 'つかれましたから、ここで ちょっと やすみましょう。',
          romaji: 'Tsukaremashita kara, koko de chotto yasumimashou.',
        },
        grammarNote: {
          en: '休みます is an action happening AT a spot, so use ここで (not ここへ). ちょっと makes suggestions sound warm and natural!',
          es: '休みます es una acción que ocurre EN un lugar, por eso lleva ここで (no ここへ). ¡ちょっと hace que la propuesta suene cálida y natural!',
        },
        mistakeHints: [
          {
            triggerTileId: 'kokoe',
            message: {
              en: '休む (to rest) happens AT a place, not toward a place — use ここで!',
              es: '休む (descansar) ocurre EN un lugar, no hacia un lugar: usa ここで.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'ええ、そう しましょう！あの ベンチで 休[やす]みましょう。',
            kana: 'ええ、そう しましょう！あの ベンチで やすみましょう。',
            romaji: 'Ee, sou shimashou! Ano benchi de yasumimashou.',
          },
          translation: {
            en: "Yes, let's do that! Let's rest on that bench.",
            es: '¡Sí, buena idea! Descansemos en ese banco.',
          },
        },
      },
      {
        id: 'c13-15',
        chapter: 13,
        grammarTag: {
          en: 'V-たかったです · Past Desire',
          es: 'V-たかったです · Deseo pasado',
        },
        npcLine: {
          ruby: 'わたしは ずっと いい カメラが ほしかったです。日本[にほん]の 桜[さくら]を 見[み]たかったですか。',
          kana: 'わたしは ずっと いい カメラが ほしかったです。にほんの さくらを みたかったですか。',
          romaji: 'Watashi wa zutto ii kamera ga hoshikatta desu. Nihon no sakura o mitakatta desu ka.',
          tts: 'わたしは ずっと いい カメラが ほしかったです。にほんの さくらを みたかったですか。',
        },
        npcTranslation: {
          en: 'I always wanted a nice camera. Did you want to see Japanese cherry blossoms?',
          es: 'Siempre quise una buena cámara. ¿Querías ver los cerezos de Japón?',
        },
        prompt: {
          en: 'Tell Mika: "Yes, I always wanted to see the cherry blossoms."',
          es: 'Dile a Mika: "Sí, siempre quise ver los cerezos".',
        },
        tiles: [
          {
            id: 'hai',
            jp: { ruby: 'はい、', kana: 'はい、', romaji: 'hai,' },
            role: 'expr',
            gloss: { en: 'yes,', es: 'sí,' },
          },
          {
            id: 'zutto',
            jp: { ruby: 'ずっと', kana: 'ずっと', romaji: 'zutto' },
            role: 'time',
            gloss: { en: 'always / for a long time', es: 'siempre / desde hace tiempo' },
          },
          {
            id: 'sakura',
            jp: { ruby: '桜[さくら]', kana: 'さくら', romaji: 'sakura' },
            role: 'noun',
            gloss: { en: 'cherry blossoms', es: 'cerezos' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'ga',
            jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
            role: 'particle',
            gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
          },
          {
            id: 'mitakatta',
            jp: { ruby: '見[み]たかったです', kana: 'みたかったです', romaji: 'mitakatta desu' },
            role: 'desire',
            gloss: { en: 'wanted to see (katta)', es: 'quería ver (katta)' },
          },
          {
            id: 'mitaideshita',
            jp: { ruby: '見[み]たいでした', kana: 'みたいでした', romaji: 'mitai deshita' },
            role: 'desire',
            gloss: { en: 'wanted to see (deshita)', es: 'quería ver (deshita)' },
          },
        ],
        acceptedTileSequences: [
          ['hai', 'zutto', 'sakura', 'o', 'mitakatta'],
          ['hai', 'zutto', 'sakura', 'ga', 'mitakatta'],
        ],
        solution: {
          ruby: 'はい、ずっと 桜[さくら]を 見[み]たかったです。',
          kana: 'はい、ずっと さくらを みたかったです。',
          romaji: 'Hai, zutto sakura o mitakatta desu.',
        },
        grammarNote: {
          en: 'Because both 〜たい and ほしい conjugate like い-adjectives, their past forms drop い and add かったです: 見たい → 見たかったです, ほしい → ほしかったです!',
          es: 'Como 〜たい y ほしい se conjugan como adjetivos -い, en pasado quitan い y agregan かったです: 見たい → 見たかったです, ほしい → ほしかったです.',
        },
        mistakeHints: [
          {
            triggerTileId: 'mitaideshita',
            message: {
              en: 'Never add でした directly to an い-adjective! Replace い with かったです → 見たかったです.',
              es: '¡Nunca agregues でした directamente a un adjetivo -い! Cambia い por かったです → 見たかったです.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'よかったですね！きょうの 桜[さくら]は とても きれいでしたね。',
            kana: 'よかったですね！きょうの さくらは とても きれいでしたね。',
            romaji: 'Yokatta desu ne! Kyou no sakura wa totemo kirei deshita ne.',
          },
          translation: {
            en: "I'm so glad! Today's cherry blossoms were truly gorgeous.",
            es: '¡Qué bueno! Los cerezos de hoy estuvieron hermosos, ¿no?',
          },
        },
      },
      {
        id: 'c13-12',
        chapter: 13,
        grammarTag: {
          en: 'ほしいです · Finale',
          es: 'ほしいです · Cierre',
        },
        npcLine: {
          ruby: 'きょうは 本当[ほんとう]に 楽[たの]しかったですね！最後[さいご]に、いま 何[なに]が いちばん ほしいですか。',
          kana: 'きょうは ほんとうに たのしかったですね！さいごに、いま なにが いちばん ほしいですか。',
          romaji: 'Kyou wa hontou ni tanoshikatta desu ne! Saigo ni, ima nani ga ichiban hoshii desu ka.',
          tts: '今日は、ほんとうにたのしかったですね！さいごに、いまなにがいちばんほしいですか。',
        },
        npcTranslation: {
          en: 'Today was truly fun! One last thing—what do you want most right now?',
          es: '¡Hoy estuvo súper divertido! Para terminar, ¿qué es lo que más quieres ahora?',
        },
        prompt: {
          en: 'Finish the day: "I want a long vacation!"',
          es: 'Cierra el día: "¡Quiero unas vacaciones largas!"',
        },
        tiles: [
          {
            id: 'nagai',
            jp: { ruby: '長[なが]い', kana: 'ながい', romaji: 'nagai' },
            role: 'adj',
            gloss: { en: 'long', es: 'largo/as' },
          },
          {
            id: 'yasumi',
            jp: { ruby: '休[やす]み', kana: 'やすみ', romaji: 'yasumi' },
            role: 'noun',
            gloss: { en: 'vacation / break', es: 'vacaciones' },
          },
          {
            id: 'ga',
            jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
            role: 'particle',
            gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
          },
          {
            id: 'hoshii',
            jp: { ruby: 'ほしいです', kana: 'ほしいです', romaji: 'hoshii desu' },
            role: 'desire',
            gloss: { en: 'want (a thing)', es: 'quiero (un objeto)' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'yasumitai',
            jp: { ruby: '休[やす]みたいです', kana: 'やすみたいです', romaji: 'yasumitai desu' },
            role: 'desire',
            gloss: { en: 'want to rest', es: 'quiero descansar' },
          },
        ],
        acceptedTileSequences: [['nagai', 'yasumi', 'ga', 'hoshii']],
        solution: {
          ruby: '長[なが]い 休[やす]みが ほしいです。',
          kana: 'ながい やすみが ほしいです。',
          romaji: 'Nagai yasumi ga hoshii desu.',
        },
        grammarNote: {
          en: 'Perfect wrap-up! 長い休み (long vacation) is a noun phrase, so it pairs with が ほしいです. (To use the verb instead, you would say ゆっくり 休みたいです.)',
          es: '¡Excelente cierre! 長い休み (vacaciones largas) es un sustantivo, así que va con が ほしいです. (Si usaras el verbo sería ゆっくり 休みたいです).',
        },
        mistakeHints: [
          {
            triggerTileId: 'o',
            message: {
              en: 'Always が before ほしいです!',
              es: '¡Siempre va が antes de ほしいです!',
            },
          },
          {
            triggerTileId: 'yasumitai',
            message: {
              en: 'You have the noun 長い休み (a long vacation) — pair a noun with が ほしいです!',
              es: 'Tienes el sustantivo 長い休み (vacaciones largas): combínalo con が ほしいです.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'あはは、わたしもです！また 一緒[いっしょ]に 出[で]かけましょうね！',
            kana: 'あはは、わたしもです！また いっしょに でかけましょうね！',
            romaji: 'Ahaha, watashi mo desu! Mata issho ni dekakemashou ne!',
            tts: 'アハハ、わたしもです！また一緒に出かけましょうね！',
          },
          translation: {
            en: "Haha, me too! Let's go out together again soon!",
            es: '¡Jajaja, yo también! ¡Salgamos juntos otra vez pronto!',
          },
        },
      },
    ],
  },
];

export const CH13_GRAMMAR_PATTERNS: GrammarPattern[] = [
  {
    id: 'gp-hoshii',
    formula: 'N が ほしいです',
    title: { en: 'Wanting a Thing (Noun)', es: 'Querer algo (sustantivo)' },
    explanation: {
      en: 'ほしい is an い-adjective used for objects or nouns you want. Always mark the desired noun with が (never を). Negative: ほしくないです; Past: ほしかったです.',
      es: 'ほしい es un adjetivo -い para objetos o cosas que quieres. Marca siempre el sustantivo con が (nunca を). Negativo: ほしくないです; pasado: ほしかったです.',
    },
    example: {
      ruby: 'わたしは 新[あたら]しい パソコンが ほしいです。',
      kana: 'わたしは あたらしい パソコンが ほしいです。',
      romaji: 'Watashi wa atarashii pasokon ga hoshii desu.',
    },
    exampleTranslation: {
      en: 'I want a new laptop.',
      es: 'Quiero una computadora nueva.',
    },
  },
  {
    id: 'gp-tai',
    formula: 'V(ます形[けい]) + たいです',
    title: { en: 'Wanting to Do Something', es: 'Querer hacer algo' },
    explanation: {
      en: 'Replace ます with たいです. Conjugates like an い-adjective (たくないです / たかったです / たくなかったです). The object particle を can optionally become が!',
      es: 'Cambia ます por たいです. Se conjuga como un adjetivo -い (たくないです / たかったです / たくなかったです). ¡La partícula を del objeto puede cambiarse opcionalmente por が!',
    },
    example: {
      ruby: '日本[にほん]で 寿司[すし]を 食[た]べたいです。',
      kana: 'にほんで すしを たべたいです。',
      romaji: 'Nihon de sushi o tabetai desu.',
      tts: 'にほんで すしを たべたいです。',
    },
    exampleTranslation: {
      en: 'I want to eat sushi in Japan.',
      es: 'Quiero comer sushi en Japón.',
    },
  },
  {
    id: 'gp-purpose',
    formula: '場所[ばしょ] へ V(ます形[けい]) / N に 行[い]きます・来[き]ます・帰[かえ]ります',
    title: { en: 'Going / Coming for a Purpose', es: 'Ir o venir con un propósito' },
    explanation: {
      en: 'Put the purpose before に using either a verb ます-stem (食べに, 迎えに) or an action noun (買い物に, 勉強に, 散歩に). Pairs ONLY with directional motion verbs: 行きます, 来ます, 帰ります.',
      es: 'Pon el propósito antes de に usando la raíz de la forma -masu (食べに, 迎えに) o un sustantivo de acción (買い物に, 勉強に, 散歩に). Se usa SOLO con verbos de movimiento: 行きます, 来ます, 帰ります.',
    },
    example: {
      ruby: '神戸[こうべ]へ インド料理[りょうり]を 食[た]べに 行[い]きます。',
      kana: 'こうべへ インドりょうりを たべに いきます。',
      romaji: 'Koube e Indo ryouri o tabe ni ikimasu.',
    },
    exampleTranslation: {
      en: 'I am going to Kobe to eat Indian food.',
      es: 'Voy a Kobe a comer comida india.',
    },
  },
  {
    id: 'gp-dokoka',
    formula: 'どこか / なにか（へ・を ×）',
    title: { en: 'Somewhere / Something', es: 'Algún lugar / Algo' },
    explanation: {
      en: 'After どこか (somewhere) and なにか (something), particles へ and を are usually omitted when standing alone: どこか 行きたいです / なにか 飲みませんか.',
      es: 'Después de どこか (algún lugar) y なにか (algo), las partículas へ y を suelen omitirse cuando van solos: どこか 行きたいです / なにか 飲みませんか.',
    },
    example: {
      ruby: '夏休[なつやす]みに どこか 行[い]きたいです。',
      kana: 'なつやすみに どこか いきたいです。',
      romaji: 'Natsuyasumi ni dokoka ikitai desu.',
    },
    exampleTranslation: {
      en: 'I want to go somewhere during summer vacation.',
      es: 'Quiero ir a algún lugar en las vacaciones de verano.',
    },
  },
  {
    id: 'gp-states',
    formula: 'おなかが すきました / のどが かわきました / つかれました',
    title: { en: 'Everyday Physical States', es: 'Estados físicos cotidianos' },
    explanation: {
      en: 'In Japanese, hungry / thirsty / tired describe a change that already happened, so you use past tense (〜ました / 〜ませんでしたか) to talk about how you feel right now!',
      es: 'En japonés, tener hambre, sed o cansancio describe un cambio que ya ocurrió; por eso se usa pasado (〜ました / 〜ませんでしたか) para hablar de cómo te sientes ahora.',
    },
    example: {
      ruby: 'のどが かわきましたから、水[みず]を 飲[の]みたいです。',
      kana: 'のどが かわきましたから、みずを のみたいです。',
      romaji: 'Nodo ga kawakimashita kara, mizu o nomitai desu.',
    },
    exampleTranslation: {
      en: "I'm thirsty, so I want to drink water.",
      es: 'Tengo sed, así que quiero tomar agua.',
    },
  },
  {
    id: 'gp-politeness',
    formula: 'わたしは ほしい・たい ／ いかがですか',
    title: {
      en: '1st-Person & Politeness Rule',
      es: 'Regla de 1.ª persona y cortesía',
    },
    explanation: {
      en: 'ほしい and 〜たい express YOUR OWN (1st-person) desires — or ask close equals directly. Never use them for a 3rd person ("Tanaka wants...") or to offer food/drink to guests or superiors; offer politely with いかがですか or 〜ませんか!',
      es: 'ほしい y 〜たい expresan TUS PROPIOS deseos (1.ª persona) o sirven para preguntar a amigos cercanos. Nunca los uses para una 3.ª persona ni para ofrecer comida o bebida a invitados o superiores: ofrece con いかがですか o 〜ませんか.',
    },
    example: {
      ruby: 'コーヒーは いかがですか。／ コーヒーを 飲[の]みませんか。',
      kana: 'コーヒーは いかがですか。／ コーヒーを のみませんか。',
      romaji: 'Koohii wa ikaga desu ka. / Koohii o nomimasen ka.',
      tts: 'コーヒーは いかがですか。コーヒーを のみませんか。',
    },
    exampleTranslation: {
      en: "Would you care for some coffee? / Won't you have some coffee?",
      es: '¿Le gustaría un café? / ¿No quiere tomar un café?',
    },
  },
];

export const CH13_VOCAB_LIST: VocabItem[] = [
  {
    id: 'v1',
    jp: { ruby: '遊[あそ]びます', kana: 'あそびます', romaji: 'asobimasu' },
    meaning: { en: 'to play / enjoy oneself', es: 'jugar / divertirse' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v2',
    jp: { ruby: '泳[およ]ぎます', kana: 'およぎます', romaji: 'oyogimasu' },
    meaning: { en: 'to swim', es: 'nadar' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v3',
    jp: { ruby: '入[はい]ります', kana: 'はいります', romaji: 'hairimasu' },
    meaning: { en: 'to enter (e.g. a café)', es: 'entrar (por ej., a un café)' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v4',
    jp: { ruby: '迎[むか]えます', kana: 'むかえます', romaji: 'mukaemasu' },
    meaning: { en: 'to go to meet / pick up', es: 'ir a buscar / recibir' },
    tag: { en: 'Verb II', es: 'Verbo II' },
    verbGroup: 'II',
  },
  {
    id: 'v5',
    jp: { ruby: '疲[つか]れます', kana: 'つかれます', romaji: 'tsukaremasu' },
    meaning: { en: 'to get tired', es: 'cansarse' },
    tag: { en: 'Verb II', es: 'Verbo II' },
    verbGroup: 'II',
  },
  {
    id: 'v6',
    jp: { ruby: '出[で]ます', kana: 'でます', romaji: 'demasu' },
    meaning: { en: 'to leave / exit (a café)', es: 'salir (de un café)' },
    tag: { en: 'Verb II', es: 'Verbo II' },
    verbGroup: 'II',
  },
  {
    id: 'v7',
    jp: { ruby: '結婚[けっこん]します', kana: 'けっこんします', romaji: 'kekkon shimasu' },
    meaning: { en: 'to marry', es: 'casarse' },
    tag: { en: 'Verb III', es: 'Verbo III' },
    verbGroup: 'III',
  },
  {
    id: 'v8',
    jp: { ruby: '買[か]い物[もの]します', kana: 'かいものします', romaji: 'kaimono shimasu' },
    meaning: { en: 'to do shopping', es: 'hacer compras' },
    tag: { en: 'Verb III', es: 'Verbo III' },
    verbGroup: 'III',
  },
  {
    id: 'v9',
    jp: { ruby: '食事[しょくじ]します', kana: 'しょくじします', romaji: 'shokuji shimasu' },
    meaning: { en: 'to have a meal', es: 'comer / almorzar / cenar' },
    tag: { en: 'Verb III', es: 'Verbo III' },
    verbGroup: 'III',
  },
  {
    id: 'v10',
    jp: { ruby: '散歩[さんぽ]します', kana: 'さんぽします', romaji: 'sanpo shimasu' },
    meaning: { en: 'to take a walk', es: 'pasear / caminar' },
    tag: { en: 'Verb III', es: 'Verbo III' },
    verbGroup: 'III',
  },
  {
    id: 'v11',
    jp: { ruby: '大変[たいへん]', kana: 'たいへん', romaji: 'taihen (na)', tts: 'たいへん' },
    meaning: { en: 'tough / hard', es: 'duro / difícil' },
    tag: { en: 'な-Adj', es: 'Adj. -な' },
  },
  {
    id: 'v12',
    jp: { ruby: 'ほしい', kana: 'ほしい', romaji: 'hoshii' },
    meaning: { en: 'want (a thing)', es: 'querer (algo)' },
    tag: { en: 'い-Adj', es: 'Adj. -い' },
  },
  {
    id: 'v13',
    jp: { ruby: '広[ひろ]い', kana: 'ひろい', romaji: 'hiroi' },
    meaning: { en: 'wide / spacious', es: 'amplio / espacioso' },
    tag: { en: 'い-Adj', es: 'Adj. -い' },
  },
  {
    id: 'v14',
    jp: { ruby: '狭[せま]い', kana: 'せまい', romaji: 'semai' },
    meaning: { en: 'narrow / cramped', es: 'angosto / pequeño' },
    tag: { en: 'い-Adj', es: 'Adj. -い' },
  },
  {
    id: 'v15',
    jp: { ruby: '喫茶店[きっさてん]', kana: 'きっさてん', romaji: 'kissaten' },
    meaning: { en: 'coffee shop / café', es: 'cafetería' },
    tag: { en: 'Noun', es: 'Sustantivo' },
  },
  {
    id: 'v16',
    jp: { ruby: '美術館[びじゅつかん]', kana: 'びじゅつかん', romaji: 'bijutsukan' },
    meaning: { en: 'art museum', es: 'museo de arte' },
    tag: { en: 'Noun', es: 'Sustantivo' },
  },
  {
    id: 'v17',
    jp: { ruby: '神社[じんじゃ]', kana: 'じんじゃ', romaji: 'jinja' },
    meaning: { en: 'Shinto shrine', es: 'santuario sintoísta' },
    tag: { en: 'Noun', es: 'Sustantivo' },
  },
  {
    id: 'v18',
    jp: { ruby: '休[やす]み', kana: 'やすみ', romaji: 'yasumi' },
    meaning: { en: 'holiday / break / day off', es: 'vacaciones / día libre' },
    tag: { en: 'Noun', es: 'Sustantivo' },
  },
  {
    id: 'v19',
    jp: { ruby: '週末[しゅうまつ]', kana: 'しゅうまつ', romaji: 'shuumatsu' },
    meaning: { en: 'weekend', es: 'fin de semana' },
    tag: { en: 'Noun', es: 'Sustantivo' },
  },
  {
    id: 'v20',
    jp: { ruby: 'おなかが すきました', kana: 'おなかが すきました', romaji: 'onaka ga sukimashita' },
    meaning: { en: "I'm hungry", es: 'tengo hambre' },
    tag: { en: 'Expr', es: 'Expresión' },
  },
  {
    id: 'v21',
    jp: { ruby: 'のどが かわきました', kana: 'のどが かわきました', romaji: 'nodo ga kawakimashita' },
    meaning: { en: "I'm thirsty", es: 'tengo sed' },
    tag: { en: 'Expr', es: 'Expresión' },
  },
  {
    id: 'v22',
    jp: { ruby: 'そう しましょう', kana: 'そう しましょう', romaji: 'sou shimashou' },
    meaning: { en: "Yes, let's do that", es: 'sí, hagamos eso / buena idea' },
    tag: { en: 'Expr', es: 'Expresión' },
  },
  {
    id: 'v23',
    jp: { ruby: '車[くるま]', kana: 'くるま', romaji: 'kuruma' },
    meaning: { en: 'car', es: 'auto' },
    tag: { en: 'Noun', es: 'Sustantivo' },
  },
];

export const CH14_BRIDGE_ITEMS: Ch14BridgeItem[] = [
  {
    id: 'br-1',
    verbGroup: 'I',
    masuForm: { ruby: '買[か]います', kana: 'かいます', romaji: 'kaimasu' },
    ch13Stem: { ruby: '買[か]い', kana: 'かい', romaji: 'kai' },
    ch14TeForm: { ruby: '買[か]って', kana: 'かって', romaji: 'katte' },
    meaning: { en: 'to buy', es: 'comprar' },
    rule: {
      en: 'Group I stems ending in い・ち・り replace that syllable with って (買い → 買って).',
      es: 'En el Grupo I, las raíces terminadas en い・ち・り cambian esa sílaba por って (買い → 買って).',
    },
  },
  {
    id: 'br-2',
    verbGroup: 'I',
    masuForm: { ruby: '入[はい]ります', kana: 'はいります', romaji: 'hairimasu' },
    ch13Stem: { ruby: '入[はい]り', kana: 'はいり', romaji: 'hairi' },
    ch14TeForm: { ruby: '入[はい]って', kana: 'はいって', romaji: 'haitte' },
    meaning: { en: 'to enter', es: 'entrar' },
    rule: {
      en: 'Group I stem ending in り → って (入り → 入って). Same rule as 帰ります → 帰って!',
      es: 'Raíz del Grupo I en り → って (入り → 入って). ¡La misma regla que 帰ります → 帰って!',
    },
  },
  {
    id: 'br-3',
    verbGroup: 'I',
    masuForm: { ruby: '遊[あそ]びます', kana: 'あそびます', romaji: 'asobimasu' },
    ch13Stem: { ruby: '遊[あそ]び', kana: 'あそび', romaji: 'asobi' },
    ch14TeForm: { ruby: '遊[あそ]んで', kana: 'あそんで', romaji: 'asonde' },
    meaning: { en: 'to play / hang out', es: 'jugar / pasear' },
    rule: {
      en: 'Group I stems ending in み・び・に change to んで (遊び → 遊んで, 飲み → 飲んで).',
      es: 'En el Grupo I, las raíces en み・び・に cambian a んで (遊び → 遊んで, 飲み → 飲んで).',
    },
  },
  {
    id: 'br-4',
    verbGroup: 'I',
    masuForm: { ruby: '書[か]きます', kana: 'かきます', romaji: 'kakimasu' },
    ch13Stem: { ruby: '書[か]き', kana: 'かき', romaji: 'kaki' },
    ch14TeForm: { ruby: '書[か]いて', kana: 'かいて', romaji: 'kaite' },
    meaning: { en: 'to write', es: 'escribir' },
    rule: {
      en: 'Group I stem き → いて (書き → 書いて). Famous single exception: 行きます → 行って!',
      es: 'Raíz del Grupo I en き → いて (書き → 書いて). Única excepción famosa: 行きます → 行って.',
    },
  },
  {
    id: 'br-5',
    verbGroup: 'I',
    masuForm: { ruby: '泳[およ]ぎます', kana: 'およぎます', romaji: 'oyogimasu' },
    ch13Stem: { ruby: '泳[およ]ぎ', kana: 'およぎ', romaji: 'oyogi' },
    ch14TeForm: { ruby: '泳[およ]いで', kana: 'およいで', romaji: 'oyoide' },
    meaning: { en: 'to swim', es: 'nadar' },
    rule: {
      en: 'Group I stem ぎ keeps its voiced mark and becomes いで (泳ぎ → 泳いで).',
      es: 'La raíz del Grupo I en ぎ conserva su sonoridad y pasa a いで (泳ぎ → 泳いで).',
    },
  },
  {
    id: 'br-6',
    verbGroup: 'I',
    masuForm: { ruby: '話[はな]します', kana: 'はなします', romaji: 'hanashimasu' },
    ch13Stem: { ruby: '話[はな]し', kana: 'はなし', romaji: 'hanashi' },
    ch14TeForm: { ruby: '話[はな]して', kana: 'はなして', romaji: 'hanashite' },
    meaning: { en: 'to speak / chat', es: 'hablar / charlar' },
    rule: {
      en: 'Group I stem し simply adds て (話し → 話して)!',
      es: 'La raíz del Grupo I en し simplemente agrega て (話し → 話して).',
    },
  },
  {
    id: 'br-7',
    verbGroup: 'II',
    masuForm: { ruby: '迎[むか]えます', kana: 'むかえます', romaji: 'mukaemasu' },
    ch13Stem: { ruby: '迎[むか]え', kana: 'むかえ', romaji: 'mukae' },
    ch14TeForm: { ruby: '迎[むか]えて', kana: 'むかえて', romaji: 'mukaete' },
    meaning: { en: 'to go to meet / pick up', es: 'ir a buscar / recibir' },
    rule: {
      en: 'Group II verbs (mostly e-sound stems + 見ます/起きます) are easiest: just attach て to the Ch. 13 stem (迎え → 迎えて)!',
      es: 'Los verbos del Grupo II (en su mayoría con raíz terminada en -e, más 見ます y 起きます) son los más fáciles: solo agrega て a la raíz de la forma -masu (迎え → 迎えて).',
    },
  },
  {
    id: 'br-8',
    verbGroup: 'III',
    masuForm: { ruby: '買[か]い物[もの]します', kana: 'かいものします', romaji: 'kaimono shimasu' },
    ch13Stem: { ruby: '買[か]い物[もの]し', kana: 'かいものし', romaji: 'kaimono shi' },
    ch14TeForm: { ruby: '買[か]い物[もの]して', kana: 'かいものして', romaji: 'kaimono shite' },
    meaning: { en: 'to shop', es: 'hacer compras' },
    rule: {
      en: 'Group III has only two irregulars: します → して and 来ます (きます) → 来て (きて) — just add て right onto the Ch. 13 stem!',
      es: 'El Grupo III solo tiene dos irregulares: します → して y 来ます (きます) → 来て (きて). ¡Solo agrega て a la raíz de la forma -masu!',
    },
  },
];
