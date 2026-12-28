import type {
  BilingualText,
  GrammarPattern,
  JpPhrase,
  StoryAct,
  VocabItem,
} from '../types/game';

export const CHAPTER_14_ACTS: StoryAct[] = [
  // ==================== ACT 1: RAINY MORNING AT THE OFFICE ====================
  {
    id: 'act14-1-office',
    actNumber: 1,
    titleJp: {
      ruby: '第1幕[だいいちまく]：雨[あめ]の オフィス',
      kana: 'だいいちまく：あめの オフィス',
      romaji: 'Dai-ichimaku: Ame no ofisu',
      tts: 'だいいちまく、あめの オフィス',
    },
    title: {
      en: 'Act 1 · Rainy Morning at the Office',
      es: 'Acto 1 · Mañana de lluvia en la oficina',
    },
    timeOfDay: { en: 'Tuesday · 9:30 AM', es: 'Martes · 9:30 a. m.' },
    location: { en: 'Marunouchi Office · 2F', es: 'Oficina de Marunouchi · Piso 2' },
    characterId: 'haruka',
    backgroundUrl: '/art/scene-office-rain.jpg',
    introLine: {
      ruby: 'おはようございます！きょうは 雨[あめ]が 降[ふ]っていますね。2階[にかい]の オフィスは ちょっと 暑[あつ]いです。',
      kana: 'おはようございます！きょうは あめが ふっていますね。にかいの オフィスは ちょっと あついです。',
      romaji:
        'Ohayou gozaimasu! Kyou wa ame ga futte imasu ne. Nikai no ofisu wa chotto atsui desu.',
      tts: 'おはようございます！きょうは あめが ふっていますね。にかいの オフィスは ちょっと あついです。',
    },
    introTranslation: {
      en: "Good morning! It is raining today, isn't it? The 2nd-floor office feels a bit warm.",
      es: '¡Buenos días! Hoy está lloviendo, ¿verdad? Hace un poco de calor en la oficina del segundo piso.',
    },
    stampTitle: {
      en: 'Marunouchi Office Stamp',
      es: 'Sello: Oficina de Marunouchi',
    },
    diaryPostcard: {
      title: {
        en: 'Postcard 1 · Rainy Office Morning',
        es: 'Postal 1 · Mañana de lluvia en la oficina',
      },
      jp: {
        ruby: 'きょうは 朝[あさ]から 雨[あめ]が 降[ふ]っています。2階[にかい]の オフィスで はるかさんを 手伝[てつだ]いました。エアコンを つけました。それから、名前[なまえ]を 書[か]きました。',
        kana: 'きょうは あさから あめが ふっています。にかいの オフィスで はるかさんを てつだいました。エアコンを つけました。それから、なまえを かきました。',
        romaji:
          'Kyou wa asa kara ame ga futte imasu. Nikai no ofisu de Haruka-san o tetsudaimashita. Eakon o tsukemashita. Sorekara, namae o kakimashita.',
        tts: 'きょうは あさから あめが ふっています。にかいの オフィスで はるかさんを てつだいました。エアコンを つけました。それから、なまえを かきました。',
      },
      translation: {
        en: 'It has been raining since morning today. I helped Haruka at the 2nd-floor office. I turned on the air conditioner, and then I wrote my name.',
        es: 'Hoy está lloviendo desde la mañana. Ayudé a Haruka en la oficina del segundo piso. Encendí el aire acondicionado y después escribí mi nombre.',
      },
    },
    branchPoint: {
      id: 'branch-act14-1-help',
      prompt: {
        en: 'Haruka looks busy on this rainy morning! Choose how you want to offer help with 〜ましょうか:',
        es: '¡Haruka está muy ocupada en esta mañana lluviosa! Elige cómo ofrecerle ayuda con 〜ましょうか:',
      },
      promptJp: {
        ruby: 'きょうは ちょっと 忙[いそが]しいです……',
        kana: 'きょうは ちょっと いそがしいです……',
        romaji: 'Kyou wa chotto isogashii desu...',
      },
      options: [
        {
          id: 'ac',
          icon: '❄️',
          label: { en: 'Turn on the AC', es: 'Encender el aire acondicionado' },
          itemJp: {
            ruby: 'エアコンを つけましょうか',
            kana: 'エアコンを つけましょうか',
            romaji: 'eakon o tsukemashou ka',
          },
          keepsakeNote: {
            en: 'Keepsake: Office Remote — the room is cool and comfortable thanks to you!',
            es: 'Recuerdo: control del aire acondicionado. ¡La oficina quedó fresca y cómoda gracias a ti!',
          },
          challenge: {
            id: 'c14-branch-ac',
            chapter: 14,
            grammarTag: {
              en: 'V-ましょうか · Offer',
              es: 'V-ましょうか · Ofrecer ayuda',
            },
            desireBranchKey: 'ac',
            npcLine: {
              ruby: 'きょうは ちょっと 暑[あつ]いですね……',
              kana: 'きょうは ちょっと あついですね……',
              romaji: 'Kyou wa chotto atsui desu ne...',
            },
            npcTranslation: {
              en: 'It feels a bit warm today...',
              es: 'Hace un poco de calor hoy...',
            },
            prompt: {
              en: 'Offer politely: "Shall I turn on the air conditioner?"',
              es: 'Ofrécete amablemente: "¿Enciendo el aire acondicionado?"',
            },
            tiles: [
              {
                id: 'eakon',
                jp: { ruby: 'エアコン', kana: 'エアコン', romaji: 'eakon' },
                role: 'noun',
                gloss: { en: 'air conditioner', es: 'aire acondicionado' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'tsukemashouka',
                jp: {
                  ruby: 'つけましょうか',
                  kana: 'つけましょうか',
                  romaji: 'tsukemashou ka',
                },
                role: 'desire',
                gloss: { en: 'turn on (mashou ka)', es: 'encender (mashou ka)' },
              },
              {
                id: 'tsukemashou',
                jp: {
                  ruby: 'つけましょう',
                  kana: 'つけましょう',
                  romaji: 'tsukemashou',
                },
                role: 'desire',
                gloss: { en: 'turn on (mashou)', es: 'encender (mashou)' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
            ],
            acceptedTileSequences: [['eakon', 'o', 'tsukemashouka']],
            solution: {
              ruby: 'エアコンを つけましょうか。',
              kana: 'エアコンを つけましょうか。',
              romaji: 'Eakon o tsukemashou ka.',
            },
            grammarNote: {
              en: 'Use V(ます-stem) + ましょうか to politely offer to do something for someone ("Shall I...?").',
              es: 'Usa la raíz de la forma -masu + ましょうか para ofrecerte amablemente a hacer algo por alguien ("¿Quieres que...? / ¿Enciendo...?").',
            },
            mistakeHints: [
              {
                triggerTileId: 'tsukemashou',
                message: {
                  en: 'つけましょう means "Let\'s turn it on." Add か (つけましょうか) to offer help ("Shall I...?")!',
                  es: 'つけましょう significa "Encendámoslo". Agrega か (つけましょうか) para ofrecer tu ayuda ("¿Lo enciendo?").',
                },
              },
              {
                triggerTileId: 'ga',
                message: {
                  en: 'つけます is a transitive verb, so the appliance takes を (エアコンを)!',
                  es: 'つけます es un verbo transitivo, así que el aparato lleva を (エアコンを).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ええ、お願[ねが]いします！ありがとうございます！',
                kana: 'ええ、おねがいします！ありがとうございます！',
                romaji: 'Ee, onegai shimasu! Arigatou gozaimasu!',
              },
              translation: {
                en: 'Yes, please! Thank you very much!',
                es: '¡Sí, por favor! ¡Muchas gracias!',
              },
            },
          },
        },
        {
          id: 'copy',
          icon: '📄',
          label: { en: 'Make copies', es: 'Sacar copias' },
          itemJp: {
            ruby: 'コピーしましょうか',
            kana: 'コピーしましょうか',
            romaji: 'kopii shimashou ka',
          },
          keepsakeNote: {
            en: 'Keepsake: Crisp Meeting Handouts — Haruka finished prep ahead of schedule!',
            es: 'Recuerdo: copias listas. ¡Haruka terminó de preparar la reunión antes de tiempo!',
          },
          challenge: {
            id: 'c14-branch-copy',
            chapter: 14,
            grammarTag: {
              en: 'V-ましょうか · Offer',
              es: 'V-ましょうか · Ofrecer ayuda',
            },
            desireBranchKey: 'copy',
            npcLine: {
              ruby: '会議[かいぎ]の 前[まえ]に、これを コピーします。',
              kana: 'かいぎの まえに、これを コピーします。',
              romaji: 'Kaigi no mae ni, kore o kopii shimasu.',
            },
            npcTranslation: {
              en: 'Before the meeting, I am going to copy this.',
              es: 'Antes de la reunión, voy a fotocopiar esto.',
            },
            prompt: {
              en: 'Offer politely: "Shall I copy this?"',
              es: 'Ofrécete amablemente: "¿Fotocopio esto?"',
            },
            tiles: [
              {
                id: 'kore',
                jp: { ruby: 'これ', kana: 'これ', romaji: 'kore' },
                role: 'noun',
                gloss: { en: 'this', es: 'esto' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'kopiishimashouka',
                jp: {
                  ruby: 'コピーしましょうか',
                  kana: 'コピーしましょうか',
                  romaji: 'kopii shimashou ka',
                },
                role: 'desire',
                gloss: { en: 'copy (mashou ka)', es: 'fotocopiar (mashou ka)' },
              },
              {
                id: 'kopiishimashou',
                jp: {
                  ruby: 'コピーしましょう',
                  kana: 'コピーしましょう',
                  romaji: 'kopii shimashou',
                },
                role: 'desire',
                gloss: { en: 'copy (mashou)', es: 'fotocopiar (mashou)' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
            ],
            acceptedTileSequences: [['kore', 'o', 'kopiishimashouka']],
            solution: {
              ruby: 'これを コピーしましょうか。',
              kana: 'これを コピーしましょうか。',
              romaji: 'Kore o kopii shimashou ka.',
            },
            grammarNote: {
              en: 'コピーします (Group III) drops ます and adds ましょうか → コピーしましょうか ("Shall I copy it?").',
              es: 'En コピーします (Grupo III) se quita ます y se agrega ましょうか → コピーしましょうか ("¿Lo fotocopio?").',
            },
            mistakeHints: [
              {
                triggerTileId: 'kopiishimashou',
                message: {
                  en: 'Without か, コピーしましょう means "Let\'s copy." Add か to offer help: コピーしましょうか!',
                  es: 'Sin か, コピーしましょう significa "Fotocopiemos". Agrega か para ofrecer ayuda: コピーしましょうか.',
                },
              },
              {
                triggerTileId: 'ga',
                message: {
                  en: 'Mark the object you are copying with を (これを)!',
                  es: 'Marca lo que vas a fotocopiar con を (これを).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'すみません、お願[ねが]いします！ありがとうございます！',
                kana: 'すみません、おねがいします！ありがとうございます！',
                romaji: 'Sumimasen, onegai shimasu! Arigatou gozaimasu!',
              },
              translation: {
                en: 'Thank you so much, yes please!',
                es: '¡Mil gracias! ¡Sí, por favor!',
              },
            },
          },
        },
        {
          id: 'window',
          icon: '🪟',
          label: { en: 'Close the window', es: 'Cerrar la ventana' },
          itemJp: {
            ruby: '窓[まど]を 閉[し]めましょうか',
            kana: 'まどを しめましょうか',
            romaji: 'mado o shimemashou ka',
          },
          keepsakeNote: {
            en: 'Keepsake: Dry Window Sill — rain stays outside where it belongs!',
            es: 'Recuerdo: ventana cerrada. ¡La lluvia se quedó afuera y el escritorio está seco!',
          },
          challenge: {
            id: 'c14-branch-window',
            chapter: 14,
            grammarTag: {
              en: 'V-ましょうか · Offer',
              es: 'V-ましょうか · Ofrecer ayuda',
            },
            desireBranchKey: 'window',
            npcLine: {
              ruby: 'わあ、雨[あめ]が 窓[まど]から 入[はい]ります！',
              kana: 'わあ、あめが まどから はいります！',
              romaji: 'Waa, ame ga mado kara hairimasu!',
            },
            npcTranslation: {
              en: 'Whoa, rain is coming in through the window!',
              es: '¡Uy, está entrando lluvia por la ventana!',
            },
            prompt: {
              en: 'Offer politely: "Shall I close the window?"',
              es: 'Ofrécete amablemente: "¿Cierro la ventana?"',
            },
            tiles: [
              {
                id: 'mado',
                jp: { ruby: '窓[まど]', kana: 'まど', romaji: 'mado' },
                role: 'noun',
                gloss: { en: 'window', es: 'ventana' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'shimemashouka',
                jp: {
                  ruby: '閉[し]めましょうか',
                  kana: 'しめましょうか',
                  romaji: 'shimemashou ka',
                },
                role: 'desire',
                gloss: { en: 'close (mashou ka)', es: 'cerrar (mashou ka)' },
              },
              {
                id: 'shimemashou',
                jp: {
                  ruby: '閉[し]めましょう',
                  kana: 'しめましょう',
                  romaji: 'shimemashou',
                },
                role: 'desire',
                gloss: { en: 'close (mashou)', es: 'cerrar (mashou)' },
              },
              {
                id: 'akemashouka',
                jp: {
                  ruby: '開[あ]けましょうか',
                  kana: 'あけましょうか',
                  romaji: 'akemashou ka',
                },
                role: 'desire',
                gloss: { en: 'open (mashou ka)', es: 'abrir (mashou ka)' },
              },
            ],
            acceptedTileSequences: [['mado', 'o', 'shimemashouka']],
            solution: {
              ruby: '窓[まど]を 閉[し]めましょうか。',
              kana: 'まどを しめましょうか。',
              romaji: 'Mado o shimemashou ka.',
            },
            extraAcceptedInputs: ['まどをしめましょうか', '窓をしめましょうか'],
            grammarNote: {
              en: '閉めます (close, Group II) → 閉めましょうか ("Shall I close it?"). Opposite: 開けます (open).',
              es: '閉めます (cerrar, Grupo II) → 閉めましょうか ("¿La cierro?"). Lo opuesto es 開けます (abrir).',
            },
            mistakeHints: [
              {
                triggerTileId: 'shimemashou',
                message: {
                  en: 'Add か at the end to offer help: 閉めましょうか ("Shall I close it?")!',
                  es: 'Agrega か al final para ofrecer tu ayuda: 閉めましょうか ("¿La cierro?").',
                },
              },
              {
                triggerTileId: 'akemashouka',
                message: {
                  en: '開けます means "open"! To close the window, use 閉めましょうか.',
                  es: '開けます significa "abrir". Para cerrar la ventana, usa 閉めましょうか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ええ、お願[ねが]いします！ありがとうございます！',
                kana: 'ええ、おねがいします！ありがとうございます！',
                romaji: 'Ee, onegai shimasu! Arigatou gozaimasu!',
              },
              translation: {
                en: 'Yes, please! Thank you very much!',
                es: '¡Sí, por favor! ¡Muchas gracias!',
              },
            },
          },
        },
      ],
    },
    hotspots: [
      {
        id: 'hs14-window',
        x: 16,
        y: 50,
        label: { en: 'Rainy Window', es: 'Ventana con lluvia' },
        word: {
          ruby: '窓[まど]',
          kana: 'まど',
          romaji: 'mado',
        },
        example: {
          ruby: '雨[あめ]が 降[ふ]っていますから、窓[まど]を 閉[し]めて ください。',
          kana: 'あめが ふっていますから、まどを しめて ください。',
          romaji: 'Ame ga futte imasu kara, mado o shimete kudasai.',
        },
        exampleTranslation: {
          en: 'Because it is raining, please close the window.',
          es: 'Como está lloviendo, cierra la ventana, por favor.',
        },
        grammarTip: {
          en: '閉めます is a Group II verb, so simply drop ます and add て: 閉めて ください!',
          es: '閉めます es un verbo del Grupo II, así que solo quitas ます y agregas て: 閉めて ください.',
        },
      },
      {
        id: 'hs14-copier',
        x: 38,
        y: 66,
        label: { en: 'Office Copier', es: 'Fotocopiadora' },
        word: {
          ruby: 'コピーします',
          kana: 'コピーします',
          romaji: 'kopii shimasu',
        },
        example: {
          ruby: 'すみません、これを コピーして ください。',
          kana: 'すみません、これを コピーして ください。',
          romaji: 'Sumimasen, kore o kopii shite kudasai.',
        },
        exampleTranslation: {
          en: 'Excuse me, please make copies of this.',
          es: 'Disculpa, fotocopia esto, por favor.',
        },
        grammarTip: {
          en: 'All Group III します verbs simply change します → して: コピーします → コピーして ください!',
          es: 'Todos los verbos con します del Grupo III cambian します → して: コピーします → コピーして ください.',
        },
      },
      {
        id: 'hs14-ac',
        x: 84,
        y: 17,
        label: { en: 'Air Conditioner', es: 'Aire acondicionado' },
        word: {
          ruby: 'エアコン',
          kana: 'エアコン',
          romaji: 'eakon',
        },
        example: {
          ruby: '暑[あつ]いですから、エアコンを つけて ください。',
          kana: 'あついですから、エアコンを つけて ください。',
          romaji: 'Atsui desu kara, eakon o tsukete kudasai.',
        },
        exampleTranslation: {
          en: 'Because it is warm, please turn on the air conditioner.',
          es: 'Como hace calor, enciende el aire acondicionado, por favor.',
        },
        grammarTip: {
          en: 'つけます (Group II: turn on) → つけて ください. Its opposite is 消します (Group I: turn off) → 消して ください!',
          es: 'つけます (Grupo II: encender) → つけて ください. Su opuesto es 消します (Grupo I: apagar) → 消して ください.',
        },
        puzzle: {
          type: 'clue',
          prompt: {
            en: 'Read Haruka’s request carefully and pick the right office action:',
            es: 'Lee con atención lo que pide Haruka y elige la acción correcta en la oficina:',
          },
          promptJp: {
            ruby: 'オフィスは ちょっと 暑[あつ]いです。エアコンを つけて ください！',
            kana: 'オフィスは ちょっと あついです。エアコンを つけて ください！',
            romaji: 'Ofisu wa chotto atsui desu. Eakon o tsukete kudasai!',
          },
          options: [
            {
              id: 'ac-turn-on',
              label: { en: 'Turn on the AC', es: 'Encender el aire acondicionado' },
              jp: {
                ruby: 'エアコンを つけます',
                kana: 'エアコンを つけます',
                romaji: 'eakon o tsukemasu',
              },
              isCorrect: true,
              feedback: {
                en: 'Beep! Cool air fills the office — Haruka smiles with relief!',
                es: '¡Bip! Sale aire fresco por toda la oficina y Haruka sonríe aliviada.',
              },
            },
            {
              id: 'ac-turn-off',
              label: { en: 'Turn off the AC', es: 'Apagar el aire acondicionado' },
              jp: {
                ruby: 'エアコンを 消[け]します',
                kana: 'エアコンを けします',
                romaji: 'eakon o keshimasu',
              },
              isCorrect: false,
              feedback: {
                en: '消します means "turn off"! Haruka asked for つけて ください (turn on).',
                es: '消します significa "apagar". Haruka pidió つけて ください (encender).',
              },
            },
            {
              id: 'ac-open-window',
              label: { en: 'Open the window', es: 'Abrir la ventana' },
              jp: {
                ruby: '窓[まど]を 開[あ]けます',
                kana: 'まどを あけます',
                romaji: 'mado o akemasu',
              },
              isCorrect: false,
              feedback: {
                en: 'Careful — it is pouring rain outside! Listen for エアコンを つけて ください.',
                es: '¡Cuidado, afuera llueve fuerte! Fíjate en エアコンを つけて ください.',
              },
            },
          ],
          rewardStamp: {
            en: 'Cool Office Stamp',
            es: 'Sello: Oficina fresca',
          },
        },
      },
      {
        id: 'hs14-desk',
        x: 75,
        y: 72,
        label: { en: 'Notebook & Desk', es: 'Cuaderno y escritorio' },
        word: {
          ruby: '名前[なまえ]を 書[か]きます',
          kana: 'なまえを かきます',
          romaji: 'namae o kakimasu',
        },
        example: {
          ruby: 'ここに 名前[なまえ]を 書[か]いて ください。',
          kana: 'ここに なまえを かいて ください。',
          romaji: 'Koko ni namae o kaite kudasai.',
        },
        exampleTranslation: {
          en: 'Please write your name here.',
          es: 'Por favor, escribe tu nombre aquí.',
        },
        grammarTip: {
          en: '書きます (Group I, ending in き) changes き → いて: 書いて ください!',
          es: '書きます (Grupo I, termina en き) cambia き → いて: 書いて ください.',
        },
      },
    ],
    challenges: [
      {
        id: 'c14-1',
        chapter: 14,
        grammarTag: {
          en: 'V-ましょうか · Offer',
          es: 'V-ましょうか · Ofrecer ayuda',
        },
        npcLine: {
          ruby: 'きょうは ちょっと 暑[あつ]いですね……',
          kana: 'きょうは ちょっと あついですね……',
          romaji: 'Kyou wa chotto atsui desu ne...',
        },
        npcTranslation: {
          en: 'It feels a bit warm today...',
          es: 'Hace un poco de calor hoy...',
        },
        prompt: {
          en: 'Offer politely: "Shall I turn on the air conditioner?"',
          es: 'Ofrécete amablemente: "¿Enciendo el aire acondicionado?"',
        },
        tiles: [
          {
            id: 'eakon',
            jp: { ruby: 'エアコン', kana: 'エアコン', romaji: 'eakon' },
            role: 'noun',
            gloss: { en: 'air conditioner', es: 'aire acondicionado' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'tsukemashouka',
            jp: {
              ruby: 'つけましょうか',
              kana: 'つけましょうか',
              romaji: 'tsukemashou ka',
            },
            role: 'desire',
            gloss: { en: 'turn on (mashou ka)', es: 'encender (mashou ka)' },
          },
          {
            id: 'tsukemashou',
            jp: {
              ruby: 'つけましょう',
              kana: 'つけましょう',
              romaji: 'tsukemashou',
            },
            role: 'desire',
            gloss: { en: 'turn on (mashou)', es: 'encender (mashou)' },
          },
          {
            id: 'ga',
            jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
            role: 'particle',
            gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
          },
        ],
        acceptedTileSequences: [['eakon', 'o', 'tsukemashouka']],
        solution: {
          ruby: 'エアコンを つけましょうか。',
          kana: 'エアコンを つけましょうか。',
          romaji: 'Eakon o tsukemashou ka.',
        },
        grammarNote: {
          en: 'V(ます-stem) + ましょうか politely offers to do something for the listener ("Shall I...?").',
          es: 'La raíz de la forma -masu + ましょうか sirve para ofrecerte amablemente a hacer algo ("¿Quieres que...? / ¿Enciendo...?").',
        },
        mistakeHints: [
          {
            triggerTileId: 'tsukemashou',
            message: {
              en: 'つけましょう means "Let\'s turn it on." Add か (つけましょうか) to offer help!',
              es: 'つけましょう significa "Encendámoslo". Agrega か (つけましょうか) para ofrecer tu ayuda.',
            },
          },
          {
            triggerTileId: 'ga',
            message: {
              en: 'つけます takes direct object particle を (エアコンを)!',
              es: 'つけます lleva la partícula de objeto directo を (エアコンを).',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'ええ、お願[ねが]いします！ありがとうございます。',
            kana: 'ええ、おねがいします！ありがとうございます。',
            romaji: 'Ee, onegai shimasu! Arigatou gozaimasu.',
          },
          translation: {
            en: 'Yes, please! Thank you very much.',
            es: '¡Sí, por favor! Muchas gracias.',
          },
        },
      },
      {
        id: 'c14-2',
        chapter: 14,
        grammarTag: {
          en: 'V-て ください · Group I (き→いて)',
          es: 'V-て ください · Grupo I (き→いて)',
        },
        npcLine: {
          ruby: 'すみません、この 紙[かみ]に 何[なに]を 書[か]きますか。',
          kana: 'すみません、この かみに なにを かきますか。',
          romaji: 'Sumimasen, kono kami ni nani o kakimasu ka.',
          tts: 'すみません、この かみに なにを かきますか。',
        },
        npcTranslation: {
          en: 'Excuse me, what do I write on this paper?',
          es: 'Disculpa, ¿qué escribo en esta hoja?',
        },
        prompt: {
          en: 'Tell Haruka: "Please write your name here."',
          es: 'Dile a Haruka: "Por favor, escribe tu nombre aquí".',
        },
        tiles: [
          {
            id: 'kokoni',
            jp: { ruby: 'ここに', kana: 'ここに', romaji: 'koko ni' },
            role: 'expr',
            gloss: { en: 'here (landing spot)', es: 'aquí (lugar donde queda)' },
          },
          {
            id: 'namae',
            jp: { ruby: '名前[なまえ]', kana: 'なまえ', romaji: 'namae' },
            role: 'noun',
            gloss: { en: 'name', es: 'nombre' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'kaite',
            jp: { ruby: '書[か]いて', kana: 'かいて', romaji: 'kaite' },
            role: 'verb',
            gloss: { en: 'write (kaite)', es: 'escribir (kaite)' },
          },
          {
            id: 'kakitte',
            jp: { ruby: '書[か]きって', kana: 'かきって', romaji: 'kakitte' },
            role: 'verb',
            gloss: { en: 'write (kakitte)', es: 'escribir (kakitte)' },
          },
          {
            id: 'kudasai',
            jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
            role: 'desire',
            gloss: { en: 'please', es: 'por favor' },
          },
        ],
        acceptedTileSequences: [['kokoni', 'namae', 'o', 'kaite', 'kudasai']],
        solution: {
          ruby: 'ここに 名前[なまえ]を 書[か]いて ください。',
          kana: 'ここに なまえを かいて ください。',
          romaji: 'Koko ni namae o kaite kudasai.',
        },
        grammarNote: {
          en: 'Group I verbs ending in き change き → いて: 書きます → 書いて + ください ("Please write").',
          es: 'Los verbos del Grupo I que terminan en き cambian き → いて: 書きます → 書いて + ください ("Por favor, escribe").',
        },
        mistakeHints: [
          {
            triggerTileId: 'kakitte',
            message: {
              en: 'Watch the Group I き rule! Replace き with いて (never きって): 書きます → 書いて ください.',
              es: '¡Ojo con la regla del Grupo I en き! Cambia き por いて (nunca きって): 書きます → 書いて ください.',
            },
          },
          {
            pattern: ['namae', 'o', 'kokoni', 'kaite', 'kudasai'],
            message: {
              en: 'Put the spot first in natural order: ここに 名前を 書いて ください!',
              es: 'Pon primero el lugar para que suene natural: ここに 名前を 書いて ください.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'はい、わかりました！ボールペンで 書[か]きますね。',
            kana: 'はい、わかりました！ボールペンで かきますね。',
            romaji: 'Hai, wakarimashita! Boorupen de kakimasu ne.',
          },
          translation: {
            en: 'Got it! I will write it with a pen.',
            es: '¡Entendido! Lo escribo con lapicera.',
          },
        },
      },
      {
        id: 'c14-3',
        chapter: 14,
        grammarTag: {
          en: 'V-て ください · Group I (ち→って)',
          es: 'V-て ください · Grupo I (ち→って)',
        },
        npcLine: {
          ruby: 'あ、会議[かいぎ]の 時間[じかん]ですよ！今[いま] 行[い]きましょうか。',
          kana: 'あ、かいぎの じかんですよ！いま いきましょうか。',
          romaji: 'A, kaigi no jikan desu yo! Ima ikimashou ka.',
        },
        npcTranslation: {
          en: 'Oh, it is time for the meeting! Shall we go now?',
          es: '¡Ah, ya es hora de la reunión! ¿Vamos ahora?',
        },
        prompt: {
          en: 'Ask politely: "Excuse me, please wait a moment."',
          es: 'Pide amablemente: "Disculpa, espera un momento, por favor".',
        },
        tiles: [
          {
            id: 'sumimasen',
            jp: { ruby: 'すみません、', kana: 'すみません、', romaji: 'sumimasen,' },
            role: 'expr',
            gloss: { en: 'excuse me,', es: 'disculpa,' },
          },
          {
            id: 'chotto',
            jp: { ruby: 'ちょっと', kana: 'ちょっと', romaji: 'chotto' },
            role: 'expr',
            gloss: { en: 'a moment / a little', es: 'un momento' },
          },
          {
            id: 'matte',
            jp: { ruby: '待[ま]って', kana: 'まって', romaji: 'matte' },
            role: 'verb',
            gloss: { en: 'wait (matte)', es: 'esperar (matte)' },
          },
          {
            id: 'mate',
            jp: { ruby: '待[ま]て', kana: 'まて', romaji: 'mate' },
            role: 'verb',
            gloss: { en: 'wait (mate)', es: 'esperar (mate)' },
          },
          {
            id: 'kudasai',
            jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
            role: 'desire',
            gloss: { en: 'please', es: 'por favor' },
          },
        ],
        acceptedTileSequences: [['sumimasen', 'chotto', 'matte', 'kudasai']],
        solution: {
          ruby: 'すみません、ちょっと 待[ま]って ください。',
          kana: 'すみません、ちょっと まって ください。',
          romaji: 'Sumimasen, chotto matte kudasai.',
        },
        grammarNote: {
          en: '待ちます (Group I, ending in ち) replaces ち with small っ + て → 待って ください! Adding すみません makes requests warm and polite.',
          es: '待ちます (Grupo I, termina en ち) cambia ち por っ + て → 待って ください. Agregar すみません hace que el pedido suene más amable.',
        },
        mistakeHints: [
          {
            triggerTileId: 'mate',
            message: {
              en: 'Don\'t drop the small っ! 待ちます → 待って (with a double "t"), never 待て ください.',
              es: '¡No te olvides de la pequeña っ! 待ちます → 待って (con doble "t"), nunca 待て ください.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'いいですよ！ゆっくり どうぞ。',
            kana: 'いいですよ！ゆっくり どうぞ。',
            romaji: 'Ii desu yo! Yukkuri douzo.',
          },
          translation: {
            en: 'Of course! Take your time.',
            es: '¡Claro que sí! Sin apuro, tómate tu tiempo.',
          },
        },
      },
      {
        id: 'c14-4',
        chapter: 14,
        grammarTag: {
          en: '雨[あめ]が 降[ふ]っています · Weather',
          es: '雨[あめ]が 降[ふ]っています · Clima',
        },
        npcLine: {
          ruby: '外[そと]の 天気[てんき]は どう ですか。',
          kana: 'そとの てんきは どう ですか。',
          romaji: 'Soto no tenki wa dou desu ka.',
        },
        npcTranslation: {
          en: 'How is the weather outside?',
          es: '¿Cómo está el clima afuera?',
        },
        prompt: {
          en: 'Tell Haruka: "It is raining right now."',
          es: 'Dile a Haruka: "Está lloviendo ahora mismo".',
        },
        tiles: [
          {
            id: 'ima',
            jp: { ruby: '今[いま]、', kana: 'いま、', romaji: 'ima,' },
            role: 'time',
            gloss: { en: 'right now,', es: 'ahora,' },
          },
          {
            id: 'ame',
            jp: { ruby: '雨[あめ]', kana: 'あめ', romaji: 'ame' },
            role: 'noun',
            gloss: { en: 'rain', es: 'lluvia' },
          },
          {
            id: 'ga',
            jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
            role: 'particle',
            gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'futteimasu',
            jp: {
              ruby: '降[ふ]っています',
              kana: 'ふっています',
              romaji: 'futte imasu',
            },
            role: 'desire',
            gloss: { en: 'is falling (te imasu)', es: 'está cayendo (te imasu)' },
          },
          {
            id: 'furimasu',
            jp: { ruby: '降[ふ]ります', kana: 'ふります', romaji: 'furimasu' },
            role: 'verb',
            gloss: { en: 'falls / will fall (masu)', es: 'cae / lloverá (masu)' },
          },
        ],
        acceptedTileSequences: [['ima', 'ame', 'ga', 'futteimasu']],
        solution: {
          ruby: '今[いま]、雨[あめ]が 降[ふ]っています。',
          kana: 'いま、あめが ふっています。',
          romaji: 'Ima, ame ga futte imasu.',
        },
        grammarNote: {
          en: 'Describe weather happening right now with [Rain/Snow] + が + 降っています (降ります is Group I, り → って)!',
          es: 'Para decir que está lloviendo o nevando ahora, usa [Lluvia/Nieve] + が + 降っています (降ります es Grupo I, り → って).',
        },
        mistakeHints: [
          {
            triggerTileId: 'o',
            message: {
              en: 'Natural weather phenomena always mark the subject with が (雨が 降っています), never を!',
              es: 'Los fenómenos del clima siempre llevan が (雨が 降っています), ¡nunca を!',
            },
          },
          {
            triggerTileId: 'furimasu',
            message: {
              en: '降ります means "will rain (later)." For rain falling RIGHT NOW, use 降っています!',
              es: '降ります significa "lloverá (después)". Para lluvia que está cayendo AHORA, usa 降っています.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'そうですか。きょうは 傘[かさ]を 持[も]って 行[い]きましょうね。',
            kana: 'そうですか。きょうは かさを もって いきましょうね。',
            romaji: 'Sou desu ka. Kyou wa kasa o motte ikimashou ne.',
          },
          translation: {
            en: 'I see. Let us take an umbrella with us today!',
            es: '¿En serio? Hoy llevemos paraguas, ¿sí?',
          },
        },
      },
      {
        id: 'c14-5',
        chapter: 14,
        grammarTag: {
          en: 'V-て ください · Group II',
          es: 'V-て ください · Grupo II',
        },
        npcLine: {
          ruby: '雨[あめ]ですから、部屋[へや]の 中[なか]が ちょっと 暗[くら]いですね。',
          kana: 'あめですから、へやの なかが ちょっと くらいですね。',
          romaji: 'Ame desu kara, heya no naka ga chotto kurai desu ne.',
          tts: '雨ですから、部屋のなかがちょっと暗いですね。',
        },
        npcTranslation: {
          en: 'Because of the rain, it is a bit dark inside the room.',
          es: 'Con la lluvia, la sala está un poco oscura, ¿no?',
        },
        prompt: {
          en: 'Ask Haruka: "Please turn on the light."',
          es: 'Pídele a Haruka: "Por favor, enciende la luz".',
        },
        tiles: [
          {
            id: 'denki',
            jp: { ruby: '電気[でんき]', kana: 'でんき', romaji: 'denki' },
            role: 'noun',
            gloss: { en: 'light / electricity', es: 'luz / electricidad' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'tsukete',
            jp: { ruby: 'つけて', kana: 'つけて', romaji: 'tsukete' },
            role: 'verb',
            gloss: { en: 'turn on (tsukete)', es: 'encender (tsukete)' },
          },
          {
            id: 'tsukette',
            jp: { ruby: 'つけって', kana: 'つけって', romaji: 'tsukette' },
            role: 'verb',
            gloss: { en: 'turn on (tsukette)', es: 'encender (tsukette)' },
          },
          {
            id: 'keshite',
            jp: { ruby: '消[け]して', kana: 'けして', romaji: 'keshite' },
            role: 'verb',
            gloss: { en: 'turn off (keshite)', es: 'apagar (keshite)' },
          },
          {
            id: 'kudasai',
            jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
            role: 'desire',
            gloss: { en: 'please', es: 'por favor' },
          },
        ],
        acceptedTileSequences: [['denki', 'o', 'tsukete', 'kudasai']],
        solution: {
          ruby: '電気[でんき]を つけて ください。',
          kana: 'でんきを つけて ください。',
          romaji: 'Denki o tsukete kudasai.',
        },
        grammarNote: {
          en: 'つけます is a Group II verb (e-sound stem つけ), so just drop ます and add て: つけて ください (no small っ)!',
          es: 'つけます es un verbo del Grupo II (raíz en -e: つけ), así que solo cambias ます por て: つけて ください (sin っ).',
        },
        mistakeHints: [
          {
            triggerTileId: 'tsukette',
            message: {
              en: 'つけます is Group II — never insert a small っ! Just drop ます and add て → つけて ください.',
              es: 'つけます es del Grupo II: ¡nunca agregues っ! Solo quita ます y pon て → つけて ください.',
            },
          },
          {
            triggerTileId: 'keshite',
            message: {
              en: '消して means "turn off"! Since the room is dark, use つけて ください ("turn on").',
              es: '消して significa "apagar". Como está oscuro, usa つけて ください ("encender").',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'はい！あ、とても いいです！',
            kana: 'はい！あ、とても いいです！',
            romaji: 'Hai! A, totemo ii desu!',
          },
          translation: {
            en: 'Sure! Oh, much better!',
            es: '¡Listo! ¡Uy, qué bien se ve ahora!',
          },
        },
      },
    ],
  },

  // ==================== ACT 2: RAINY ALLEY & TAXI CORNER ====================
  {
    id: 'act14-2-alley',
    actNumber: 2,
    titleJp: {
      ruby: '第2幕[だいにまく]：雨[あめ]の 路地[ろじ]と タクシー',
      kana: 'だいにまく：あめの ろじと タクシー',
      romaji: 'Dai-nimaku: Ame no roji to takushii',
      tts: 'だいにまく、あめの ろじと タクシー',
    },
    title: {
      en: 'Act 2 · Rainy Alley & Taxi Corner',
      es: 'Acto 2 · Callejón bajo la lluvia y taxi',
    },
    timeOfDay: { en: 'Tuesday · 1:15 PM', es: 'Martes · 1:15 p. m.' },
    location: { en: 'Yanaka Rainy Corner', es: 'Esquina de Yanaka' },
    characterId: 'kenji',
    backgroundUrl: '/art/scene-rainy-alley.jpg',
    introLine: {
      ruby: 'わあ、雨[あめ]が 降[ふ]っていますね！荷物[にもつ]が 多[おお]いですから、駅[えき]まで タクシーで 行[い]きましょう。',
      kana: 'わあ、あめが ふっていますね！にもつが おおいですから、えきまで タクシーで いきましょう。',
      romaji:
        'Waa, ame ga futte imasu ne! Nimotsu ga ooi desu kara, eki made takushii de ikimashou.',
    },
    introTranslation: {
      en: 'Whoa, it is really raining! Since we have lots of bags, let us go to the station by taxi.',
      es: '¡Uy, está lloviendo fuerte! Como llevamos muchas bolsas, vayamos en taxi hasta la estación.',
    },
    stampTitle: {
      en: 'Yanaka Rainy Corner Stamp',
      es: 'Sello: Esquina de Yanaka',
    },
    diaryPostcard: {
      title: {
        en: 'Postcard 2 · Taxi in the Rain',
        es: 'Postal 2 · Taxi bajo la lluvia',
      },
      jp: {
        ruby: '昼[ひる]も 雨[あめ]が 降[ふ]っています。けんじさんと タクシーで 駅[えき]へ 行[い]きました。あの 信号[しんごう]を 右[みぎ]へ 曲[ま]がりました。けんじさんを 手伝[てつだ]いました。',
        kana: 'ひるも あめが ふっています。けんじさんと タクシーで えきへ いきました。あの しんごうを みぎへ まがりました。けんじさんを てつだいました。',
        romaji:
          'Hiru mo ame ga futte imasu. Kenji-san to takushii de eki e ikimashita. Ano shingou o migi e magarimashita. Kenji-san o tetsudaimashita.',
        tts: '昼も雨が降っています。けんじさんとタクシーで駅へ行きました。あの信号を右へ曲がりました。けんじさんを手伝いました。',
      },
      translation: {
        en: 'It is still raining at noon too. I went to the station with Kenji by taxi. We turned right at that traffic light, and I helped Kenji out.',
        es: 'Al mediodía también sigue lloviendo. Fui en taxi a la estación con Kenji. Doblamos a la derecha en ese semáforo y le di una mano a Kenji.',
      },
    },
    branchPoint: {
      id: 'branch-act14-2-help',
      prompt: {
        en: 'Kenji is juggling bags in the pouring rain! Pick how to offer a hand with 〜ましょうか:',
        es: '¡Kenji hace malabares con las bolsas bajo la lluvia! Elige cómo ofrecerle ayuda con 〜ましょうか:',
      },
      promptJp: {
        ruby: '荷物[にもつ]が たくさん あります。ちょっと 大変[たいへん]です！',
        kana: 'にもつが たくさん あります。ちょっと たいへんです！',
        romaji: 'Nimotsu ga takusan arimasu. Chotto taihen desu!',
      },
      options: [
        {
          id: 'bag',
          icon: '🛍️',
          label: { en: 'Carry his bag', es: 'Llevar su bolso' },
          itemJp: {
            ruby: '荷物[にもつ]を 持[も]ちましょうか',
            kana: 'にもつを もちましょうか',
            romaji: 'nimotsu o mochimashou ka',
          },
          keepsakeNote: {
            en: 'Keepsake: Warm Bakery Tote — carrying Kenji’s bag kept the bread dry!',
            es: 'Recuerdo: bolsa de panadería. ¡Llevarle el bolso a Kenji salvó el pan de la lluvia!',
          },
          challenge: {
            id: 'c14-branch-bag',
            chapter: 14,
            grammarTag: {
              en: 'V-ましょうか · Offer',
              es: 'V-ましょうか · Ofrecer ayuda',
            },
            desireBranchKey: 'bag',
            npcLine: {
              ruby: 'この 荷物[にもつ]は ちょっと 重[おも]いですね……',
              kana: 'この にもつは ちょっと おもいですね……',
              romaji: 'Kono nimotsu wa chotto omoi desu ne...',
            },
            npcTranslation: {
              en: 'This bag is a bit heavy...',
              es: 'Este bolso está un poco pesado...',
            },
            prompt: {
              en: 'Offer politely: "Shall I carry your bag?"',
              es: 'Ofrécete amablemente: "¿Te llevo el bolso?"',
            },
            tiles: [
              {
                id: 'nimotsu',
                jp: { ruby: '荷物[にもつ]', kana: 'にもつ', romaji: 'nimotsu' },
                role: 'noun',
                gloss: { en: 'bag / luggage', es: 'bolso / equipaje' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'mochimashouka',
                jp: {
                  ruby: '持[も]ちましょうか',
                  kana: 'もちましょうか',
                  romaji: 'mochimashou ka',
                },
                role: 'desire',
                gloss: { en: 'carry (mashou ka)', es: 'llevar (mashou ka)' },
              },
              {
                id: 'mochimashou',
                jp: {
                  ruby: '持[も]ちましょう',
                  kana: 'もちましょう',
                  romaji: 'mochimashou',
                },
                role: 'desire',
                gloss: { en: 'carry (mashou)', es: 'llevar (mashou)' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
            ],
            acceptedTileSequences: [['nimotsu', 'o', 'mochimashouka']],
            solution: {
              ruby: '荷物[にもつ]を 持[も]ちましょうか。',
              kana: 'にもつを もちましょうか。',
              romaji: 'Nimotsu o mochimashou ka.',
            },
            grammarNote: {
              en: 'Classic MNN Ch. 14 offer: 荷物を 持ちましょうか ("Shall I carry your luggage?").',
              es: 'Ofrecimiento clásico del Cap. 14: 荷物を 持ちましょうか ("¿Te llevo el equipaje / bolso?").',
            },
            mistakeHints: [
              {
                triggerTileId: 'mochimashou',
                message: {
                  en: 'Add か at the end to make a polite offer: 持ちましょうか ("Shall I carry it?")!',
                  es: 'Agrega か al final para ofrecer tu ayuda: 持ちましょうか ("¿Lo llevo yo?").',
                },
              },
              {
                triggerTileId: 'ga',
                message: {
                  en: '持ちます takes を for the thing you carry: 荷物を 持ちましょうか!',
                  es: '持ちます usa を para lo que llevas: 荷物を 持ちましょうか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'すみません、お願[ねが]いします！とても 親切[しんせつ]ですね。',
                kana: 'すみません、おねがいします！とても しんせつですね。',
                romaji: 'Sumimasen, onegai shimasu! Totemo shinsetsu desu ne.',
              },
              translation: {
                en: 'Thank you so much, yes please! You are so kind.',
                es: '¡Gracias, sí por favor! Qué amable eres.',
              },
            },
          },
        },
        {
          id: 'taxi',
          icon: '🚕',
          label: { en: 'Call a taxi', es: 'Llamar un taxi' },
          itemJp: {
            ruby: 'タクシーを 呼[よ]びましょうか',
            kana: 'タクシーを よびましょうか',
            romaji: 'takushii o yobimashou ka',
          },
          keepsakeNote: {
            en: 'Keepsake: Tokyo Taxi Receipt — you flagged down a cab right on the corner!',
            es: 'Recuerdo: recibo de taxi de Tokio. ¡Conseguiste un taxi justo en la esquina!',
          },
          challenge: {
            id: 'c14-branch-taxi',
            chapter: 14,
            grammarTag: {
              en: 'V-ましょうか · Offer',
              es: 'V-ましょうか · Ofrecer ayuda',
            },
            desireBranchKey: 'taxi',
            npcLine: {
              ruby: '雨[あめ]が 降[ふ]っていますから、駅[えき]まで 遠[とお]いですね。',
              kana: 'あめが ふっていますから、えきまで とおいですね。',
              romaji: 'Ame ga futte imasu kara, eki made tooi desu ne.',
            },
            npcTranslation: {
              en: 'With this rain, the station feels far.',
              es: 'Con esta lluvia, la estación queda lejos.',
            },
            prompt: {
              en: 'Offer politely: "Shall I call a taxi?"',
              es: 'Ofrécete amablemente: "¿Llamo un taxi?"',
            },
            tiles: [
              {
                id: 'takushii',
                jp: { ruby: 'タクシー', kana: 'タクシー', romaji: 'takushii' },
                role: 'noun',
                gloss: { en: 'taxi', es: 'taxi' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'yobimashouka',
                jp: {
                  ruby: '呼[よ]びましょうか',
                  kana: 'よびましょうか',
                  romaji: 'yobimashou ka',
                },
                role: 'desire',
                gloss: { en: 'call (mashou ka)', es: 'llamar (mashou ka)' },
              },
              {
                id: 'yobimashou',
                jp: {
                  ruby: '呼[よ]びましょう',
                  kana: 'よびましょう',
                  romaji: 'yobimashou',
                },
                role: 'desire',
                gloss: { en: 'call (mashou)', es: 'llamar (mashou)' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
            ],
            acceptedTileSequences: [['takushii', 'o', 'yobimashouka']],
            solution: {
              ruby: 'タクシーを 呼[よ]びましょうか。',
              kana: 'タクシーを よびましょうか。',
              romaji: 'Takushii o yobimashou ka.',
            },
            grammarNote: {
              en: '呼びます (to call, Group I) → 呼びましょうか ("Shall I call a taxi?"). Notice its て-form is 呼んで!',
              es: '呼びます (llamar, Grupo I) → 呼びましょうか ("¿Llamo un taxi?"). ¡Recuerda que su forma -te es 呼んで!',
            },
            mistakeHints: [
              {
                triggerTileId: 'yobimashou',
                message: {
                  en: 'Add か at the end to offer help: 呼びましょうか ("Shall I call one?")!',
                  es: 'Agrega か al final para ofrecerte a hacerlo: 呼びましょうか ("¿Llamo uno?").',
                },
              },
              {
                triggerTileId: 'ni',
                message: {
                  en: '呼びます takes を for what you call: タクシーを 呼びましょうか!',
                  es: '呼びます usa を con lo que llamas: タクシーを 呼びましょうか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ええ、お願[ねが]いします！あ、タクシーが 来[き]ましたよ！',
                kana: 'ええ、おねがいします！あ、タクシーが きましたよ！',
                romaji: 'Ee, onegai shimasu! A, takushii ga kimashita yo!',
              },
              translation: {
                en: 'Yes, please! Oh, a taxi just arrived!',
                es: '¡Sí, por favor! ¡Mira, ya llegó un taxi!',
              },
            },
          },
        },
        {
          id: 'umbrella',
          icon: '☂️',
          label: { en: 'Lend an umbrella', es: 'Prestar un paraguas' },
          itemJp: {
            ruby: '傘[かさ]を 貸[か]しましょうか',
            kana: 'かさを かしましょうか',
            romaji: 'kasa o kashimashou ka',
          },
          keepsakeNote: {
            en: 'Keepsake: Clear Vinyl Umbrella — a classic Tokyo rainy-day lifesaver!',
            es: 'Recuerdo: paraguas transparente. ¡El clásico salvavidas de Tokio en días de lluvia!',
          },
          challenge: {
            id: 'c14-branch-umbrella',
            chapter: 14,
            grammarTag: {
              en: 'V-ましょうか · Offer',
              es: 'V-ましょうか · Ofrecer ayuda',
            },
            desireBranchKey: 'umbrella',
            npcLine: {
              ruby: 'あれ、わたしの 傘[かさ]が ありません！',
              kana: 'あれ、わたしの かさが ありません！',
              romaji: 'Are, watashi no kasa ga arimasen!',
            },
            npcTranslation: {
              en: 'Oh no, I do not have my umbrella!',
              es: '¡Uy, no tengo mi paraguas!',
            },
            prompt: {
              en: 'Offer politely: "Shall I lend you an umbrella?"',
              es: 'Ofrécete amablemente: "¿Te presto un paraguas?"',
            },
            tiles: [
              {
                id: 'kasa',
                jp: { ruby: '傘[かさ]', kana: 'かさ', romaji: 'kasa' },
                role: 'noun',
                gloss: { en: 'umbrella', es: 'paraguas' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'kashimashouka',
                jp: {
                  ruby: '貸[か]しましょうか',
                  kana: 'かしましょうか',
                  romaji: 'kashimashou ka',
                },
                role: 'desire',
                gloss: { en: 'lend (mashou ka)', es: 'prestar (mashou ka)' },
              },
              {
                id: 'kashimashou',
                jp: {
                  ruby: '貸[か]しましょう',
                  kana: 'かしましょう',
                  romaji: 'kashimashou',
                },
                role: 'desire',
                gloss: { en: 'lend (mashou)', es: 'prestar (mashou)' },
              },
              {
                id: 'karimashouka',
                jp: {
                  ruby: '借[か]りましょうか',
                  kana: 'かりましょうか',
                  romaji: 'karimashou ka',
                },
                role: 'desire',
                gloss: { en: 'borrow (mashou ka)', es: 'pedir prestado (mashou ka)' },
              },
            ],
            acceptedTileSequences: [['kasa', 'o', 'kashimashouka']],
            solution: {
              ruby: '傘[かさ]を 貸[か]しましょうか。',
              kana: 'かさを かしましょうか。',
              romaji: 'Kasa o kashimashou ka.',
            },
            grammarNote: {
              en: '貸します (lend, Ch. 7) + ましょうか = 貸しましょうか ("Shall I lend you...?"). Don\'t mix it up with 借ります (borrow)!',
              es: '貸します (prestar, Cap. 7) + ましょうか = 貸しましょうか ("¿Te presto...?"). ¡No lo confundas con 借ります (pedir prestado)!',
            },
            mistakeHints: [
              {
                triggerTileId: 'kashimashou',
                message: {
                  en: 'Add か to turn it into a polite offer: 貸しましょうか!',
                  es: 'Agrega か para hacer un ofrecimiento amable: 貸しましょうか.',
                },
              },
              {
                triggerTileId: 'karimashouka',
                message: {
                  en: '借ります means "borrow." To LEND an umbrella, use 貸しましょうか!',
                  es: '借ります significa "pedir prestado". Para PRESTAR un paraguas, usa 貸しましょうか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'すみません、お願[ねが]いします！ありがとうございます！',
                kana: 'すみません、おねがいします！ありがとうございます！',
                romaji: 'Sumimasen, onegai shimasu! Arigatou gozaimasu!',
              },
              translation: {
                en: 'Thank you so much, yes please!',
                es: '¡Gracias, sí por favor!',
              },
            },
          },
        },
      ],
    },
    hotspots: [
      {
        id: 'hs14-taxi',
        x: 22,
        y: 68,
        label: { en: 'Tokyo Taxi', es: 'Taxi de Tokio' },
        word: {
          ruby: 'タクシー',
          kana: 'タクシー',
          romaji: 'takushii',
        },
        example: {
          ruby: 'すみません、ここで 止[と]めて ください。',
          kana: 'すみません、ここで とめて ください。',
          romaji: 'Sumimasen, koko de tomete kudasai.',
        },
        exampleTranslation: {
          en: 'Excuse me, please stop here.',
          es: 'Disculpe, deténgase aquí, por favor.',
        },
        grammarTip: {
          en: '止めます (Group II: stop a car) → 止めて ください. Use で to mark the spot where the driver stops!',
          es: '止めます (Grupo II: detener un auto) → 止めて ください. Usa で para indicar el lugar donde se detiene.',
        },
      },
      {
        id: 'hs14-signal',
        x: 52,
        y: 38,
        label: { en: 'Traffic Signal', es: 'Semáforo' },
        word: {
          ruby: '信号[しんごう]',
          kana: 'しんごう',
          romaji: 'shingou',
        },
        example: {
          ruby: 'あの 信号[しんごう]を 右[みぎ]へ 曲[ま]がって ください。',
          kana: 'あの しんごうを みぎへ まがって ください。',
          romaji: 'Ano shingou o migi e magatte kudasai.',
          tts: 'あの信号を右へ曲がってください。',
        },
        exampleTranslation: {
          en: 'Please turn right at that traffic light.',
          es: 'Por favor, doble a la derecha en ese semáforo.',
        },
        grammarTip: {
          en: '曲がります (Group I, り → って) → 曲がって ください. Mark the landmark you turn at with を (あの信号を) and the direction with へ (右へ)!',
          es: '曲がります (Grupo I, り → って) → 曲がって ください. El punto de referencia lleva を (あの信号を) y la dirección lleva へ (右へ).',
        },
        puzzle: {
          type: 'clue',
          prompt: {
            en: 'Kenji gives directions to the taxi driver! Pick the exact maneuver he asks for:',
            es: '¡Kenji le da indicaciones al taxista! Elige la maniobra exacta que pide:',
          },
          promptJp: {
            ruby: 'あの 信号[しんごう]を 右[みぎ]へ 曲[ま]がって ください！',
            kana: 'あの しんごうを みぎへ まがって ください！',
            romaji: 'Ano shingou o migi e magatte kudasai!',
            tts: 'あの信号を右へ曲がってください！',
          },
          options: [
            {
              id: 'sig-right',
              label: { en: 'Turn right at the signal', es: 'Doblar a la derecha en el semáforo' },
              jp: {
                ruby: '右[みぎ]へ 曲[ま]がります',
                kana: 'みぎへ まがります',
                romaji: 'migi e magarimasu',
                tts: '右へ曲がります',
              },
              isCorrect: true,
              feedback: {
                en: 'Right turn! The taxi glides smoothly toward the station.',
                es: '¡Giro a la derecha! El taxi avanza sin problemas hacia la estación.',
              },
            },
            {
              id: 'sig-left',
              label: { en: 'Turn left at the signal', es: 'Doblar a la izquierda en el semáforo' },
              jp: {
                ruby: '左[ひだり]へ 曲[ま]がります',
                kana: 'ひだりへ まがります',
                romaji: 'hidari e magarimasu',
                tts: '左へ曲がります',
              },
              isCorrect: false,
              feedback: {
                en: '左 (hidari) is left — Kenji said 右へ (migi e = to the right)!',
                es: '左 (hidari) es izquierda; Kenji dijo 右へ (migi e = a la derecha).',
              },
            },
            {
              id: 'sig-stop',
              label: { en: 'Stop before the signal', es: 'Detenerse antes del semáforo' },
              jp: {
                ruby: 'ここで 止[と]めます',
                kana: 'ここで とめます',
                romaji: 'koko de tomemasu',
              },
              isCorrect: false,
              feedback: {
                en: 'Not stopping yet! Listen for 右へ 曲がって ください (turn right).',
                es: '¡Todavía no nos detenemos! Fíjate en 右へ 曲がって ください (doblar a la derecha).',
              },
            },
          ],
          rewardStamp: {
            en: 'Tokyo Taxi Navigator Stamp',
            es: 'Sello: Guía de taxi en Tokio',
          },
        },
      },
      {
        id: 'hs14-door',
        x: 76,
        y: 52,
        label: { en: 'Bakery Door', es: 'Puerta de la panadería' },
        word: {
          ruby: 'ドアを 開[あ]けます',
          kana: 'ドアを あけます',
          romaji: 'doa o akemasu',
        },
        example: {
          ruby: 'すみません、ドアを 開[あ]けて ください。',
          kana: 'すみません、ドアを あけて ください。',
          romaji: 'Sumimasen, doa o akete kudasai.',
        },
        exampleTranslation: {
          en: 'Excuse me, please open the door.',
          es: 'Disculpa, abre la puerta, por favor.',
        },
        grammarTip: {
          en: '開けます (Group II) → 開けて ください. Opposite: 閉めます (Group II) → 閉めて ください!',
          es: '開けます (Grupo II) → 開けて ください. Lo opuesto: 閉めます (Grupo II) → 閉めて ください.',
        },
      },
      {
        id: 'hs14-umbrella',
        x: 81,
        y: 78,
        label: { en: 'Umbrella Stand', es: 'Paragüero' },
        word: {
          ruby: '傘[かさ]',
          kana: 'かさ',
          romaji: 'kasa',
        },
        example: {
          ruby: '雨[あめ]が 降[ふ]っていますから、傘[かさ]を 貸[か]しましょうか。',
          kana: 'あめが ふっていますから、かさを かしましょうか。',
          romaji: 'Ame ga futte imasu kara, kasa o kashimashou ka.',
        },
        exampleTranslation: {
          en: 'Because it is raining, shall I lend you an umbrella?',
          es: 'Como está lloviendo, ¿te presto un paraguas?',
        },
        grammarTip: {
          en: 'Combine Ch. 9 〜から (because) with Ch. 14 〜ています and 〜ましょうか for super natural offers!',
          es: 'Combina 〜から (porque, Cap. 9) con 〜ています y 〜ましょうか del Cap. 14 para sonar muy natural.',
        },
      },
    ],
    challenges: [
      {
        id: 'c14-6',
        chapter: 14,
        grammarTag: {
          en: 'V-て、V-て ください · Exception 行[い]って',
          es: 'V-て、V-て ください · Excepción 行[い]って',
        },
        npcLine: {
          ruby: '運転手[うんてんしゅ]さん：どちらまで 行[い]きますか。この 道[みち]で いいですか。',
          kana: 'うんてんしゅさん：どちらまで いきますか。この みちで いいですか。',
          romaji: 'Untenshu-san: Dochira made ikimasu ka. Kono michi de ii desu ka.',
        },
        npcTranslation: {
          en: 'Taxi driver: Where are we headed? Is this road okay?',
          es: 'Taxista: ¿Hasta dónde vamos? ¿Seguimos por esta calle?',
        },
        prompt: {
          en: 'Tell the driver: "Please go straight and turn right."',
          es: 'Dile al chofer: "Por favor, siga derecho y doble a la derecha".',
        },
        tiles: [
          {
            id: 'massugu',
            jp: { ruby: 'まっすぐ', kana: 'まっすぐ', romaji: 'massugu' },
            role: 'expr',
            gloss: { en: 'straight ahead', es: 'derecho / recto' },
          },
          {
            id: 'itte',
            jp: { ruby: '行[い]って、', kana: 'いって、', romaji: 'itte,' },
            role: 'verb',
            gloss: { en: 'go (itte)', es: 'ir (itte)' },
          },
          {
            id: 'ikite',
            jp: { ruby: '行[い]きて、', kana: 'いきて、', romaji: 'ikite,' },
            role: 'verb',
            gloss: { en: 'go (ikite)', es: 'ir (ikite)' },
          },
          {
            id: 'migi',
            jp: { ruby: '右[みぎ]', kana: 'みぎ', romaji: 'migi' },
            role: 'noun',
            gloss: { en: 'right', es: 'derecha' },
          },
          {
            id: 'e',
            jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
            role: 'particle',
            gloss: { en: 'particle (e)', es: 'partícula (e)' },
          },
          {
            id: 'de',
            jp: { ruby: 'で', kana: 'で', romaji: 'de' },
            role: 'particle',
            gloss: { en: 'particle (de)', es: 'partícula (de)' },
          },
          {
            id: 'magatte',
            jp: { ruby: '曲[ま]がって', kana: 'まがって', romaji: 'magatte' },
            role: 'verb',
            gloss: { en: 'turn (magatte)', es: 'doblar (magatte)' },
          },
          {
            id: 'kudasai',
            jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
            role: 'desire',
            gloss: { en: 'please', es: 'por favor' },
          },
        ],
        acceptedTileSequences: [['massugu', 'itte', 'migi', 'e', 'magatte', 'kudasai']],
        solution: {
          ruby: 'まっすぐ 行[い]って、右[みぎ]へ 曲[ま]がって ください。',
          kana: 'まっすぐ いって、みぎへ まがって ください。',
          romaji: 'Massugu itte, migi e magatte kudasai.',
          tts: 'まっすぐいって、右へ曲がってください。',
        },
        grammarNote: {
          en: 'Famous Group I exception! Even though 行きます ends in き, its て-form is 行って (never 行いて or 行きて). And pair directions with へ (右へ 曲がって)!',
          es: '¡Famosa excepción del Grupo I! Aunque 行きます termina en き, su forma -te es 行って (nunca 行いて ni 行きて). Y usa へ para la dirección del giro (右へ 曲がって).',
        },
        mistakeHints: [
          {
            triggerTileId: 'ikite',
            message: {
              en: 'Remember the #1 Group I exception: 行きます becomes 行って, never 行きて!',
              es: 'Recuerda la excepción más famosa del Grupo I: 行きます pasa a 行って, ¡nunca 行きて!',
            },
          },
          {
            triggerTileId: 'de',
            message: {
              en: 'Use direction particle へ with 曲がって (右へ 曲がって ください), not で!',
              es: 'Usa la partícula de dirección へ con 曲がって (右へ 曲がって ください), ¡no で!',
            },
          },
          {
            pattern: ['migi', 'e', 'magatte', 'massugu', 'itte', 'kudasai'],
            message: {
              en: 'Put the steps in order: first go straight (まっすぐ 行って、), then turn right (右へ 曲がって ください)!',
              es: 'Pon las indicaciones en orden: primero siga derecho (まっすぐ 行って、) y luego doble a la derecha (右へ 曲がって ください).',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'はい、まっすぐ 行[い]って、右[みぎ]ですね。わかりました！',
            kana: 'はい、まっすぐ いって、みぎですね。わかりました！',
            romaji: 'Hai, massugu itte, migi desu ne. Wakarimashita!',
          },
          translation: {
            en: 'Got it—straight ahead, then right!',
            es: 'Entendido: derecho y luego a la derecha.',
          },
        },
      },
      {
        id: 'c14-7',
        chapter: 14,
        grammarTag: {
          en: 'Place で + V-て ください',
          es: 'Lugar で + V-て ください',
        },
        npcLine: {
          ruby: 'もうすぐ 駅[えき]ですよ。どこで 止[と]めますか。',
          kana: 'もうすぐ えきですよ。どこで とめますか。',
          romaji: 'Mousugu eki desu yo. Doko de tomemasu ka.',
        },
        npcTranslation: {
          en: 'We are almost at the station! Where shall I stop?',
          es: 'Ya casi llegamos a la estación. ¿Dónde me detengo?',
        },
        prompt: {
          en: 'Tell the driver: "Please stop at that corner."',
          es: 'Dile al chofer: "Por favor, deténgase en esa esquina".',
        },
        tiles: [
          {
            id: 'ano',
            jp: { ruby: 'あの', kana: 'あの', romaji: 'ano' },
            role: 'adj',
            gloss: { en: 'that (over there)', es: 'esa (de allá)' },
          },
          {
            id: 'kado',
            jp: { ruby: '角[かど]', kana: 'かど', romaji: 'kado' },
            role: 'noun',
            gloss: { en: 'corner', es: 'esquina' },
          },
          {
            id: 'de',
            jp: { ruby: 'で', kana: 'で', romaji: 'de' },
            role: 'particle',
            gloss: { en: 'particle (de)', es: 'partícula (de)' },
          },
          {
            id: 'e',
            jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
            role: 'particle',
            gloss: { en: 'particle (e)', es: 'partícula (e)' },
          },
          {
            id: 'tomete',
            jp: { ruby: '止[と]めて', kana: 'とめて', romaji: 'tomete' },
            role: 'verb',
            gloss: { en: 'stop (tomete)', es: 'detener (tomete)' },
          },
          {
            id: 'tomette',
            jp: { ruby: '止[と]めって', kana: 'とめって', romaji: 'tomette' },
            role: 'verb',
            gloss: { en: 'stop (tomette)', es: 'detener (tomette)' },
          },
          {
            id: 'kudasai',
            jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
            role: 'desire',
            gloss: { en: 'please', es: 'por favor' },
          },
        ],
        acceptedTileSequences: [['ano', 'kado', 'de', 'tomete', 'kudasai']],
        solution: {
          ruby: 'あの 角[かど]で 止[と]めて ください。',
          kana: 'あの かどで とめて ください。',
          romaji: 'Ano kado de tomete kudasai.',
        },
        grammarNote: {
          en: '止めます (stop a vehicle) is Group II → 止めて ください. Use で to mark the spot where the action happens (あの角で)!',
          es: '止めます (detener un vehículo) es Grupo II → 止めて ください. Usa で para indicar el lugar donde ocurre la acción (あの角で).',
        },
        mistakeHints: [
          {
            triggerTileId: 'tomette',
            message: {
              en: '止めます is Group II (e-sound stem 止め) — no small っ! Drop ます and add て → 止めて ください.',
              es: '止めます es del Grupo II (raíz en -e: 止め): ¡sin っ! Solo quita ます y pon て → 止めて ください.',
            },
          },
          {
            triggerTileId: 'e',
            message: {
              en: 'Use で to mark the spot where the taxi stops (あの 角で 止めて ください), not へ!',
              es: 'Usa で para indicar el punto donde se detiene el taxi (あの 角で 止めて ください), no へ.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'はい、あの 角[かど]ですね。ここで 止[と]めますよ。',
            kana: 'はい、あの かどですね。ここで とめますよ。',
            romaji: 'Hai, ano kado desu ne. Koko de tomemasu yo.',
          },
          translation: {
            en: 'Right, that corner. Stopping right here!',
            es: 'Sí, en esa esquina. ¡Aquí me detengo!',
          },
        },
      },
      {
        id: 'c14-8',
        chapter: 14,
        grammarTag: {
          en: 'V-ましょうか · Offering Help',
          es: 'V-ましょうか · Ofrecer ayuda',
        },
        npcLine: {
          ruby: 'うわあ、パン屋[や]の 袋[ふくろ]が たくさん ありますね！',
          kana: 'うわあ、パンやの ふくろが たくさん ありますね！',
          romaji: 'Uwaa, pan-ya no fukuro ga takusan arimasu ne!',
        },
        npcTranslation: {
          en: 'Whoa, I have so many bakery bags!',
          es: '¡Uy, cuántas bolsas de la panadería tengo!',
        },
        prompt: {
          en: 'Offer kindly: "Kenji, shall I help too?"',
          es: 'Ofrécete con amabilidad: "Kenji, ¿te ayudo yo también?"',
        },
        tiles: [
          {
            id: 'kenjisan',
            jp: { ruby: 'けんじさん、', kana: 'けんじさん、', romaji: 'Kenji-san,' },
            role: 'noun',
            gloss: { en: 'Kenji,', es: 'Kenji,' },
          },
          {
            id: 'watashi',
            jp: { ruby: 'わたし', kana: 'わたし', romaji: 'watashi' },
            role: 'noun',
            gloss: { en: 'I', es: 'yo' },
          },
          {
            id: 'mo',
            jp: { ruby: 'も', kana: 'も', romaji: 'mo' },
            role: 'particle',
            gloss: { en: 'too / also (mo)', es: 'también (mo)' },
          },
          {
            id: 'tetsudaimashouka',
            jp: {
              ruby: '手伝[てつだ]いましょうか',
              kana: 'てつだいましょうか',
              romaji: 'tetsudaimashou ka',
            },
            role: 'desire',
            gloss: { en: 'help (mashou ka)', es: 'ayudar (mashou ka)' },
          },
          {
            id: 'tetsudaimashou',
            jp: {
              ruby: '手伝[てつだ]いましょう',
              kana: 'てつだいましょう',
              romaji: 'tetsudaimashou',
            },
            role: 'desire',
            gloss: { en: 'help (mashou)', es: 'ayudar (mashou)' },
          },
          {
            id: 'tetsudattekudasai',
            jp: {
              ruby: '手伝[てつだ]って ください',
              kana: 'てつだって ください',
              romaji: 'tetsudatte kudasai',
            },
            role: 'desire',
            gloss: { en: 'help (te kudasai)', es: 'ayudar (te kudasai)' },
          },
        ],
        acceptedTileSequences: [['kenjisan', 'watashi', 'mo', 'tetsudaimashouka']],
        solution: {
          ruby: 'けんじさん、わたしも 手伝[てつだ]いましょうか。',
          kana: 'けんじさん、わたしも てつだいましょうか。',
          romaji: 'Kenji-san, watashi mo tetsudaimashou ka.',
        },
        grammarNote: {
          en: '手伝いましょうか ("Shall I help?") is one of the warmest Ch. 14 phrases! The classic polite reply is すみません、お願いします ("Yes, please—thank you!").',
          es: '手伝いましょうか ("¿Te ayudo?") es una de las frases más útiles del Cap. 14. La respuesta amable clásica es すみません、お願いします ("¡Sí, por favor, muchas gracias!").',
        },
        mistakeHints: [
          {
            triggerTileId: 'tetsudaimashou',
            message: {
              en: '手伝いましょう means "Let\'s help." Add か (手伝いましょうか) when offering your own help!',
              es: '手伝いましょう significa "Ayudemos". Agrega か (手伝いましょうか) para ofrecer tu propia ayuda.',
            },
          },
          {
            triggerTileId: 'tetsudattekudasai',
            message: {
              en: '手伝って ください asks Kenji to help YOU! To offer YOUR help, use 手伝いましょうか.',
              es: '手伝って ください le pide a Kenji que te ayude a TI. Para ofrecer TU ayuda, usa 手伝いましょうか.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'すみません、お願[ねが]いします！本当[ほんとう]に ありがとうございます！',
            kana: 'すみません、おねがいします！ほんとうに ありがとうございます！',
            romaji: 'Sumimasen, onegai shimasu! Hontou ni arigatou gozaimasu!',
          },
          translation: {
            en: 'Oh, thank you so much—yes please!',
            es: '¡Sí, por favor! ¡Muchísimas gracias!',
          },
        },
      },
      {
        id: 'c14-9',
        chapter: 14,
        grammarTag: {
          en: 'V-て います · Ongoing Action',
          es: 'V-て います · Acción en curso',
        },
        npcLine: {
          ruby: 'あ、ここで 何[なに]を していますか。',
          kana: 'あ、ここで なにを していますか。',
          romaji: 'A, koko de nani o shite imasu ka.',
          tts: 'あ、ここで なにを していますか。',
        },
        npcTranslation: {
          en: 'Oh, what are you doing right here?',
          es: 'Ah, ¿qué estás haciendo aquí?',
        },
        prompt: {
          en: 'Answer Kenji: "Right now I am waiting for a friend."',
          es: 'Respóndele a Kenji: "Ahora estoy esperando a un amigo".',
        },
        tiles: [
          {
            id: 'ima',
            jp: { ruby: '今[いま]、', kana: 'いま、', romaji: 'ima,' },
            role: 'time',
            gloss: { en: 'right now,', es: 'ahora,' },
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
            id: 'ni',
            jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
            role: 'particle',
            gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
          },
          {
            id: 'matteimasu',
            jp: {
              ruby: '待[ま]っています',
              kana: 'まっています',
              romaji: 'matte imasu',
            },
            role: 'desire',
            gloss: { en: 'am waiting (matte imasu)', es: 'estoy esperando (matte imasu)' },
          },
          {
            id: 'mateimasu',
            jp: {
              ruby: '待[ま]ています',
              kana: 'まています',
              romaji: 'mate imasu',
            },
            role: 'desire',
            gloss: { en: 'am waiting (mate imasu)', es: 'estoy esperando (mate imasu)' },
          },
        ],
        acceptedTileSequences: [['ima', 'tomodachi', 'o', 'matteimasu']],
        solution: {
          ruby: '今[いま]、友達[ともだち]を 待[ま]っています。',
          kana: 'いま、ともだちを まっています。',
          romaji: 'Ima, tomodachi o matte imasu.',
        },
        grammarNote: {
          en: '待ちます takes を for the person you wait for (友達を) and becomes 待っています ("am waiting") because Group I ち → って!',
          es: '待ちます usa を para la persona que esperas (友達を) y pasa a 待っています ("estoy esperando") porque en el Grupo I ち → って.',
        },
        mistakeHints: [
          {
            triggerTileId: 'mateimasu',
            message: {
              en: 'Don\'t forget the small っ! 待ちます → 待って + います = 待っています.',
              es: '¡No olvides la pequeña っ! 待ちます → 待って + います = 待っています.',
            },
          },
          {
            triggerTileId: 'ni',
            message: {
              en: 'In Japanese, you wait [Person] を 待ちます — always を, never に!',
              es: 'En japonés, esperar a alguien lleva を (友達を 待っています), ¡nunca に!',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'あ、みかさんですか！もうすぐ 来[き]ますよ！',
            kana: 'あ、みかさんですか！もうすぐ きますよ！',
            romaji: 'A, Mika-san desu ka! Mousugu kimasu yo!',
          },
          translation: {
            en: 'Oh, Mika? She will be here any minute!',
            es: '¡Ah, a Mika! ¡Ya casi llega!',
          },
        },
      },
    ],
  },

  // ==================== ACT 3: RAINY EVENING KISSATEN ====================
  {
    id: 'act14-3-cafe',
    actNumber: 3,
    titleJp: {
      ruby: '第3幕[だいさんまく]：雨[あめ]の 夜[よる]の 喫茶店[きっさてん]',
      kana: 'だいさんまく：あめの よるの きっさてん',
      romaji: 'Dai-sanmaku: Ame no yoru no kissaten',
      tts: 'だいさんまく、あめの よるの きっさてん',
    },
    title: {
      en: 'Act 3 · Rainy Evening Kissaten',
      es: 'Acto 3 · Cafetería en la noche de lluvia',
    },
    timeOfDay: { en: 'Tuesday · 6:40 PM', es: 'Martes · 6:40 p. m.' },
    location: { en: 'Kagurazaka Kissaten', es: 'Cafetería de Kagurazaka' },
    characterId: 'mika',
    backgroundUrl: '/art/scene-evening-cafe.jpg',
    introLine: {
      ruby: 'こんばんは！外[そと]は まだ 雨[あめ]が 降[ふ]っていますね。ここで ゆっくり コーヒーを 飲[の]みましょう。',
      kana: 'こんばんは！そとは まだ あめが ふっていますね。ここで ゆっくり コーヒーを のみましょう。',
      romaji:
        'Konbanwa! Soto wa mada ame ga futte imasu ne. Koko de yukkuri koohii o nomimashou.',
    },
    introTranslation: {
      en: "Good evening! It is still raining outside, isn't it? Let's relax and have coffee here.",
      es: '¡Buenas noches! Todavía está lloviendo afuera, ¿no? Tomemos un café tranquilos aquí.',
    },
    stampTitle: {
      en: 'Kagurazaka Kissaten Stamp',
      es: 'Sello: Cafetería de Kagurazaka',
    },
    diaryPostcard: {
      title: {
        en: 'Postcard 3 · Warm Coffee in the Rain',
        es: 'Postal 3 · Café calentito bajo la lluvia',
      },
      jp: {
        ruby: '夜[よる]も まだ 雨[あめ]が 降[ふ]っています。みかさんと 喫茶店[きっさてん]で コーヒーを 飲[の]んでいます。みかさんの 写真[しゃしん]は とても きれいです。',
        kana: 'よるも まだ あめが ふっています。みかさんと きっさてんで コーヒーを のんでいます。みかさんの しゃしんは とても きれいです。',
        romaji:
          'Yoru mo mada ame ga futte imasu. Mika-san to kissaten de koohii o nonde imasu. Mika-san no shashin wa totemo kirei desu.',
      },
      translation: {
        en: 'It is still raining at night too. I am drinking coffee with Mika at a café. Mika’s photos are so beautiful.',
        es: 'De noche todavía sigue lloviendo. Estoy tomando café con Mika en una cafetería. Las fotos de Mika son hermosas.',
      },
    },
    hotspots: [
      {
        id: 'hs14-rain-window',
        x: 28,
        y: 42,
        label: { en: 'Rainy Arched Window', es: 'Ventana en arco bajo la lluvia' },
        word: {
          ruby: 'まだ 降[ふ]っています',
          kana: 'まだ ふっています',
          romaji: 'mada futte imasu',
        },
        example: {
          ruby: '外[そと]は まだ 雨[あめ]が 降[ふ]っています。',
          kana: 'そとは まだ あめが ふっています。',
          romaji: 'Soto wa mada ame ga futte imasu.',
        },
        exampleTranslation: {
          en: 'It is still raining outside.',
          es: 'Todavía está lloviendo afuera.',
        },
        grammarTip: {
          en: 'まだ (still) pairs naturally with V-ています to describe an ongoing state or weather!',
          es: 'まだ (todavía) combina perfecto con la forma -te + います para hablar de algo que sigue pasando.',
        },
      },
      {
        id: 'hs14-sugar',
        x: 30,
        y: 76,
        label: { en: 'Sugar & Salt', es: 'Azúcar y sal' },
        word: {
          ruby: 'さとう・塩[しお]',
          kana: 'さとう・しお',
          romaji: 'satou / shio',
        },
        example: {
          ruby: 'すみません、さとうを 取[と]って ください。',
          kana: 'すみません、さとうを とって ください。',
          romaji: 'Sumimasen, satou o totte kudasai.',
        },
        exampleTranslation: {
          en: 'Excuse me, please pass the sugar.',
          es: 'Disculpa, pásame el azúcar, por favor.',
        },
        grammarTip: {
          en: '取ります (pass / take, Group I) changes り → って: 取って ください!',
          es: '取ります (pasar / tomar, Grupo I) cambia り → って: 取って ください.',
        },
        puzzle: {
          type: 'clue',
          prompt: {
            en: 'Mika wants something for her coffee! Read her request and pass the right jar:',
            es: '¡Mika necesita algo para su café! Lee su pedido y pásale el frasco correcto:',
          },
          promptJp: {
            ruby: 'すみません、さとうを 取[と]って ください！',
            kana: 'すみません、さとうを とって ください！',
            romaji: 'Sumimasen, satou o totte kudasai!',
          },
          options: [
            {
              id: 'jar-sugar',
              label: { en: 'Sugar', es: 'Azúcar' },
              jp: { ruby: 'さとう', kana: 'さとう', romaji: 'satou' },
              isCorrect: true,
              feedback: {
                en: 'Perfect! Mika stirs a spoonful of sugar into her warm coffee.',
                es: '¡Perfecto! Mika le agrega una cucharadita de azúcar a su café calentito.',
              },
            },
            {
              id: 'jar-salt',
              label: { en: 'Salt', es: 'Sal' },
              jp: { ruby: '塩[しお]', kana: 'しお', romaji: 'shio' },
              isCorrect: false,
              feedback: {
                en: 'Whoa—salt in coffee?! 塩 (shio) is salt; Mika asked for さとう (sugar)!',
                es: '¡Uy, sal en el café no! 塩 (shio) es sal; Mika pidió さとう (azúcar).',
              },
            },
            {
              id: 'jar-shoyu',
              label: { en: 'Soy sauce', es: 'Salsa de soja' },
              jp: { ruby: 'しょうゆ', kana: 'しょうゆ', romaji: 'shouyu' },
              isCorrect: false,
              feedback: {
                en: 'しょうゆ is soy sauce! Look for さとう (sugar).',
                es: 'しょうゆ es salsa de soja. Busca さとう (azúcar).',
              },
            },
          ],
          rewardStamp: {
            en: 'Sweet Coffee Stamp',
            es: 'Sello: Café dulce',
          },
        },
      },
      {
        id: 'hs14-map',
        x: 62,
        y: 88,
        label: { en: 'Folded Map', es: 'Mapa doblado' },
        word: {
          ruby: '地図[ちず]',
          kana: 'ちず',
          romaji: 'chizu',
        },
        example: {
          ruby: 'すみません、その 地図[ちず]を 見[み]せて ください。',
          kana: 'すみません、その ちずを みせて ください。',
          romaji: 'Sumimasen, sono chizu o misete kudasai.',
        },
        exampleTranslation: {
          en: 'Excuse me, please show me that map.',
          es: 'Disculpa, muéstrame ese mapa, por favor.',
        },
        grammarTip: {
          en: '見せます (show, Group II) → 見せて ください! Don\'t confuse it with 見ます (look/watch → 見て ください).',
          es: '見せます (mostrar, Grupo II) → 見せて ください. No lo confundas con 見ます (ver/mirar → 見て ください).',
        },
      },
      {
        id: 'hs14-camera',
        x: 72,
        y: 78,
        label: { en: 'Vintage Camera', es: 'Cámara vintage' },
        word: {
          ruby: '写真[しゃしん]を 見[み]せます',
          kana: 'しゃしんを みせます',
          romaji: 'shashin o misemasu',
        },
        example: {
          ruby: 'きょうの 写真[しゃしん]を 見[み]せて ください。',
          kana: 'きょうの しゃしんを みせて ください。',
          romaji: 'Kyou no shashin o misete kudasai.',
        },
        exampleTranslation: {
          en: "Please show me today's photos.",
          es: 'Por favor, muéstrame las fotos de hoy.',
        },
        grammarTip: {
          en: 'Both 見せます (show) and 教えます (tell/teach) are Group II verbs: just swap ます for て ください!',
          es: 'Tanto 見せます (mostrar) como 教えます (decir/enseñar) son del Grupo II: solo cambias ます por て ください.',
        },
      },
    ],
    challenges: [
      {
        id: 'c14-10',
        chapter: 14,
        grammarTag: {
          en: 'V-て ください · Group I (り→って)',
          es: 'V-て ください · Grupo I (り→って)',
        },
        npcLine: {
          ruby: 'あ、サンドイッチが 来[き]ましたよ！テーブルの 上[うえ]に さとうと 塩[しお]が ありますよ。',
          kana: 'あ、サンドイッチが きましたよ！テーブルの うえに さとうと しおが ありますよ。',
          romaji: 'A, sandoicchi ga kimashita yo! Teeburu no ue ni satou to shio ga arimasu yo.',
        },
        npcTranslation: {
          en: 'Oh, the sandwiches are here! There is sugar and salt on the table.',
          es: '¡Ah, llegaron los sándwiches! Hay azúcar y sal sobre la mesa.',
        },
        prompt: {
          en: 'Ask Mika politely: "Excuse me, please pass the salt."',
          es: 'Pídele a Mika amablemente: "Disculpa, pásame la sal, por favor".',
        },
        tiles: [
          {
            id: 'sumimasen',
            jp: { ruby: 'すみません、', kana: 'すみません、', romaji: 'sumimasen,' },
            role: 'expr',
            gloss: { en: 'excuse me,', es: 'disculpa,' },
          },
          {
            id: 'shio',
            jp: { ruby: '塩[しお]', kana: 'しお', romaji: 'shio' },
            role: 'noun',
            gloss: { en: 'salt', es: 'sal' },
          },
          {
            id: 'satou',
            jp: { ruby: 'さとう', kana: 'さとう', romaji: 'satou' },
            role: 'noun',
            gloss: { en: 'sugar', es: 'azúcar' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'totte',
            jp: { ruby: '取[と]って', kana: 'とって', romaji: 'totte' },
            role: 'verb',
            gloss: { en: 'pass / take (totte)', es: 'pasar (totte)' },
          },
          {
            id: 'torite',
            jp: { ruby: '取[と]りて', kana: 'とりて', romaji: 'torite' },
            role: 'verb',
            gloss: { en: 'pass / take (torite)', es: 'pasar (torite)' },
          },
          {
            id: 'kudasai',
            jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
            role: 'desire',
            gloss: { en: 'please', es: 'por favor' },
          },
        ],
        acceptedTileSequences: [['sumimasen', 'shio', 'o', 'totte', 'kudasai']],
        solution: {
          ruby: 'すみません、塩[しお]を 取[と]って ください。',
          kana: 'すみません、しおを とって ください。',
          romaji: 'Sumimasen, shio o totte kudasai.',
        },
        extraAcceptedInputs: ['すみません塩をとってください', 'すみませんしおをとってください'],
        grammarNote: {
          en: '取ります (pass / take) is Group I ending in り, so り → って: 塩を 取って ください ("Please pass the salt").',
          es: '取ります (pasar / tomar) es del Grupo I terminado en り, así que り → って: 塩を 取って ください ("Pásame la sal, por favor").',
        },
        mistakeHints: [
          {
            triggerTileId: 'torite',
            message: {
              en: 'In Group I, stems ending in い・ち・り replace that syllable with って: 取ります → 取って (never 取りて)!',
              es: 'En el Grupo I, las raíces en い・ち・り cambian esa sílaba por って: 取ります → 取って (nunca 取りて).',
            },
          },
          {
            triggerTileId: 'satou',
            message: {
              en: 'さとう is sugar! For salt, use 塩 (しお).',
              es: 'さとう es azúcar. Para sal, usa 塩 (しお).',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'はい、どうぞ！',
            kana: 'はい、どうぞ！',
            romaji: 'Hai, douzo!',
          },
          translation: {
            en: 'Here you go!',
            es: '¡Claro, aquí tienes!',
          },
        },
      },
      {
        id: 'c14-11',
        chapter: 14,
        grammarTag: {
          en: 'V-て ください · Group II',
          es: 'V-て ください · Grupo II',
        },
        npcLine: {
          ruby: '今度[こんど] はがきを 送[おく]りたいです！',
          kana: 'こんど はがきを おくりたいです！',
          romaji: 'Kondo hagaki o okuritai desu!',
        },
        npcTranslation: {
          en: 'Next time I want to send you a postcard!',
          es: '¡La próxima vez quiero mandarte una postal!',
        },
        prompt: {
          en: 'Ask Mika: "Please tell me your address and phone number."',
          es: 'Pídele a Mika: "Por favor, dime tu dirección y tu número de teléfono".',
        },
        tiles: [
          {
            id: 'juusho',
            jp: { ruby: '住所[じゅうしょ]', kana: 'じゅうしょ', romaji: 'juusho' },
            role: 'noun',
            gloss: { en: 'address', es: 'dirección' },
          },
          {
            id: 'to',
            jp: { ruby: 'と', kana: 'と', romaji: 'to' },
            role: 'particle',
            gloss: { en: 'and (nouns)', es: 'y (sustantivos)' },
          },
          {
            id: 'denwabangou',
            jp: {
              ruby: '電話番号[でんわばんごう]',
              kana: 'でんわばんごう',
              romaji: 'denwa bangou',
            },
            role: 'noun',
            gloss: { en: 'phone number', es: 'número de teléfono' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'oshiete',
            jp: { ruby: '教[おし]えて', kana: 'おしえて', romaji: 'oshiete' },
            role: 'verb',
            gloss: { en: 'tell (oshiete)', es: 'decir / pasar (oshiete)' },
          },
          {
            id: 'oshiette',
            jp: { ruby: '教[おし]えって', kana: 'おしえって', romaji: 'oshiette' },
            role: 'verb',
            gloss: { en: 'tell (oshiette)', es: 'decir / pasar (oshiette)' },
          },
          {
            id: 'kudasai',
            jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
            role: 'desire',
            gloss: { en: 'please', es: 'por favor' },
          },
        ],
        acceptedTileSequences: [
          ['juusho', 'to', 'denwabangou', 'o', 'oshiete', 'kudasai'],
        ],
        solution: {
          ruby: '住所[じゅうしょ]と 電話番号[でんわばんごう]を 教[おし]えて ください。',
          kana: 'じゅうしょと でんわばんごうを おしえて ください。',
          romaji: 'Juusho to denwa bangou o oshiete kudasai.',
        },
        grammarNote: {
          en: '教えます means both "teach" and "tell (info like an address or phone number)". As a Group II verb, simply replace ます with て → 教えて ください!',
          es: '教えます significa "enseñar" y también "decir/pasar un dato" (dirección o teléfono). Como es Grupo II, solo cambia ます por て → 教えて ください.',
        },
        mistakeHints: [
          {
            triggerTileId: 'oshiette',
            message: {
              en: '教えます is Group II (e-sound stem 教え) — drop ます and add て directly: 教えて ください (no small っ)!',
              es: '教えます es del Grupo II (raíz en -e: 教え): quita ます y agrega て directamente: 教えて ください (sin っ).',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'いいですよ！今[いま] ノートに 書[か]きますね。',
            kana: 'いいですよ！いま ノートに かきますね。',
            romaji: 'Ii desu yo! Ima nooto ni kakimasu ne.',
          },
          translation: {
            en: 'Sure! I will write them in your notebook right now.',
            es: '¡Claro! Ahora mismo los anoto en tu cuaderno.',
          },
        },
      },
      {
        id: 'c14-12',
        chapter: 14,
        grammarTag: {
          en: 'V-て います · Group I (み→んで)',
          es: 'V-て います · Grupo I (み→んで)',
        },
        npcLine: {
          ruby: 'あ、はるかさんから メッセージです！「今[いま] 何[なに]を していますか」',
          kana: 'あ、はるかさんから メッセージです！「いま なにを していますか」',
          romaji: 'A, Haruka-san kara messeeji desu! "Ima nani o shite imasu ka."',
          tts: 'あ、はるかさんから メッセージです！いま なにを していますか。',
        },
        npcTranslation: {
          en: 'Oh, a message from Haruka! "What are you doing right now?"',
          es: '¡Ah, un mensaje de Haruka! "¿Qué están haciendo ahora?"',
        },
        prompt: {
          en: 'Reply: "Right now I am drinking coffee."',
          es: 'Responde: "Ahora estoy tomando café".',
        },
        tiles: [
          {
            id: 'ima',
            jp: { ruby: '今[いま]、', kana: 'いま、', romaji: 'ima,' },
            role: 'time',
            gloss: { en: 'right now,', es: 'ahora,' },
          },
          {
            id: 'koohii',
            jp: { ruby: 'コーヒー', kana: 'コーヒー', romaji: 'koohii' },
            role: 'noun',
            gloss: { en: 'coffee', es: 'café' },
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
            id: 'nondeimasu',
            jp: {
              ruby: '飲[の]んでいます',
              kana: 'のんでいます',
              romaji: 'nonde imasu',
            },
            role: 'desire',
            gloss: { en: 'am drinking (nonde)', es: 'estoy tomando (nonde)' },
          },
          {
            id: 'nomitteimasu',
            jp: {
              ruby: '飲[の]みっています',
              kana: 'のみっています',
              romaji: 'nomitte imasu',
            },
            role: 'desire',
            gloss: { en: 'am drinking (nomitte)', es: 'estoy tomando (nomitte)' },
          },
        ],
        acceptedTileSequences: [['ima', 'koohii', 'o', 'nondeimasu']],
        solution: {
          ruby: '今[いま]、コーヒーを 飲[の]んでいます。',
          kana: 'いま、コーヒーを のんでいます。',
          romaji: 'Ima, koohii o nonde imasu.',
        },
        grammarNote: {
          en: 'Group I verbs ending in み・び・に change to voiced んで: 飲みます → 飲んで + います = 飲んでいます ("am drinking")!',
          es: 'Los verbos del Grupo I terminados en み・び・に cambian a んで: 飲みます → 飲んで + います = 飲んでいます ("estoy tomando").',
        },
        mistakeHints: [
          {
            triggerTileId: 'nomitteimasu',
            message: {
              en: '飲みます ends in み before ます, so み → んで: 飲んでいます (never 飲みっています)!',
              es: '飲みます termina en み antes de ます, así que み → んで: 飲んでいます (nunca 飲みっています).',
            },
          },
          {
            triggerTileId: 'ga',
            message: {
              en: 'With 飲んでいます (unlike 飲みたいです in Ch. 13), the drink takes を: コーヒーを 飲んでいます!',
              es: 'Con 飲んでいます (a diferencia de 飲みたいです del Cap. 13), la bebida lleva を: コーヒーを 飲んでいます.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'あ、はるかさんから スタンプが 来[き]ましたよ！',
            kana: 'あ、はるかさんから スタンプが きましたよ！',
            romaji: 'A, Haruka-san kara sutanpu ga kimashita yo!',
          },
          translation: {
            en: 'Oh, Haruka just sent back a cute sticker!',
            es: '¡Mira, Haruka acaba de responder con un sticker!',
          },
        },
      },
      {
        id: 'c14-13',
        chapter: 14,
        grammarTag: {
          en: 'V-て います · Group I (し→して)',
          es: 'V-て います · Grupo I (し→して)',
        },
        npcLine: {
          ruby: 'あ、さっき けんじさんは どこに いましたか。',
          kana: 'あ、さっき けんじさんは どこに いましたか。',
          romaji: 'A, sakki Kenji-san wa doko ni imashita ka.',
        },
        npcTranslation: {
          en: 'Oh, where was Kenji a moment ago?',
          es: 'Ah, ¿dónde estaba Kenji hace un ratito?',
        },
        prompt: {
          en: 'Tell Mika: "Right now he is talking with his mother on the phone."',
          es: 'Dile a Mika: "Ahora está hablando por teléfono con su mamá".',
        },
        tiles: [
          {
            id: 'ima',
            jp: { ruby: '今[いま]、', kana: 'いま、', romaji: 'ima,' },
            role: 'time',
            gloss: { en: 'right now,', es: 'ahora,' },
          },
          {
            id: 'okaasan',
            jp: { ruby: 'お母[かあ]さんと', kana: 'おかあさんと', romaji: 'okaasan to' },
            role: 'noun',
            gloss: { en: 'with (his) mother', es: 'con su mamá' },
          },
          {
            id: 'denwa',
            jp: { ruby: '電話[でんわ]', kana: 'でんわ', romaji: 'denwa' },
            role: 'noun',
            gloss: { en: 'phone', es: 'teléfono' },
          },
          {
            id: 'de',
            jp: { ruby: 'で', kana: 'で', romaji: 'de' },
            role: 'particle',
            gloss: { en: 'by / on (de)', es: 'por (de)' },
          },
          {
            id: 'ni',
            jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
            role: 'particle',
            gloss: { en: 'at / to (ni)', es: 'en / a (ni)' },
          },
          {
            id: 'hanashiteimasu',
            jp: {
              ruby: '話[はな]しています',
              kana: 'はなしています',
              romaji: 'hanashite imasu',
            },
            role: 'desire',
            gloss: { en: 'is talking (hanashite)', es: 'está hablando (hanashite)' },
          },
          {
            id: 'hanashitteimasu',
            jp: {
              ruby: '話[はな]しっています',
              kana: 'はなしっています',
              romaji: 'hanashitte imasu',
            },
            role: 'desire',
            gloss: { en: 'is talking (hanashitte)', es: 'está hablando (hanashitte)' },
          },
        ],
        acceptedTileSequences: [['ima', 'okaasan', 'denwa', 'de', 'hanashiteimasu']],
        solution: {
          ruby: '今[いま]、お母[かあ]さんと 電話[でんわ]で 話[はな]しています。',
          kana: 'いま、おかあさんと でんわで はなしています。',
          romaji: 'Ima, okaasan to denwa de hanashite imasu.',
        },
        grammarNote: {
          en: 'Group I verbs ending in し simply keep し and add て: 話します → 話して + います = 話しています. And "on the phone" uses means particle で (電話で)!',
          es: 'Los verbos del Grupo I en し conservan し y solo agregan て: 話します → 話して + います = 話しています. Y "por teléfono" usa la partícula で (電話で).',
        },
        mistakeHints: [
          {
            triggerTileId: 'hanashitteimasu',
            message: {
              en: 'Group I verbs ending in し NEVER add a small っ: 話します → 話して います!',
              es: 'Los verbos del Grupo I en し NUNCA llevan っ: 話します → 話して います.',
            },
          },
          {
            triggerTileId: 'ni',
            message: {
              en: 'Use means/tool particle で for "by phone": 電話で 話しています!',
              es: 'Usa la partícula de medio で para "por teléfono": 電話で 話しています.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'そうですか！じゃあ、もう すこし 待[ま]ちましょうね。',
            kana: 'そうですか！じゃあ、もう すこし まちましょうね。',
            romaji: 'Sou desu ka! Jaa, mou sukoshi machimashou ne.',
          },
          translation: {
            en: 'I see! Then let us wait a little longer.',
            es: '¡Entiendo! Entonces esperemos un ratito más.',
          },
        },
      },
      {
        id: 'c14-14',
        chapter: 14,
        grammarTag: {
          en: 'V-て ください · Finale',
          es: 'V-て ください · Cierre',
        },
        npcLine: {
          ruby: 'きょう 雨[あめ]の 東京[とうきょう]の 写真[しゃしん]を 撮[と]りましたよ！とても きれいです。',
          kana: 'きょう あめの とうきょうの しゃしんを とりましたよ！とても きれいです。',
          romaji:
            'Kyou ame no Toukyou no shashin o torimashita yo! Totemo kirei desu.',
        },
        npcTranslation: {
          en: 'I took photos of rainy Tokyo today! They came out so pretty.',
          es: '¡Hoy saqué fotos de Tokio bajo la lluvia! Quedaron hermosas.',
        },
        prompt: {
          en: 'Finish the evening warmly: "Please show me those photos!"',
          es: 'Cierra la noche con calidez: "¡Por favor, muéstrame esas fotos!"',
        },
        tiles: [
          {
            id: 'sono',
            jp: { ruby: 'その', kana: 'その', romaji: 'sono' },
            role: 'adj',
            gloss: { en: 'those / that', es: 'esas / esa' },
          },
          {
            id: 'shashin',
            jp: { ruby: '写真[しゃしん]', kana: 'しゃしん', romaji: 'shashin' },
            role: 'noun',
            gloss: { en: 'photo(s)', es: 'foto(s)' },
          },
          {
            id: 'o',
            jp: { ruby: 'を', kana: 'を', romaji: 'o' },
            role: 'particle',
            gloss: { en: 'particle (o)', es: 'partícula (o)' },
          },
          {
            id: 'misete',
            jp: { ruby: '見[み]せて', kana: 'みせて', romaji: 'misete' },
            role: 'verb',
            gloss: { en: 'show (misete)', es: 'mostrar (misete)' },
          },
          {
            id: 'misette',
            jp: { ruby: '見[み]せって', kana: 'みせって', romaji: 'misette' },
            role: 'verb',
            gloss: { en: 'show (misette)', es: 'mostrar (misette)' },
          },
          {
            id: 'mite',
            jp: { ruby: '見[み]て', kana: 'みて', romaji: 'mite' },
            role: 'verb',
            gloss: { en: 'look / watch (mite)', es: 'ver / mirar (mite)' },
          },
          {
            id: 'kudasai',
            jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
            role: 'desire',
            gloss: { en: 'please', es: 'por favor' },
          },
        ],
        acceptedTileSequences: [['sono', 'shashin', 'o', 'misete', 'kudasai']],
        solution: {
          ruby: 'その 写真[しゃしん]を 見[み]せて ください。',
          kana: 'その しゃしんを みせて ください。',
          romaji: 'Sono shashin o misete kudasai.',
        },
        grammarNote: {
          en: 'Perfect wrap-up! 見せます (show, Group II) → 見せて ください ("Please show me"). Contrast with 見ます (watch/look) → 見て ください!',
          es: '¡Gran cierre! 見せます (mostrar, Grupo II) → 見せて ください ("Por favor, muéstrame"). Compáralo con 見ます (mirar/ver) → 見て ください.',
        },
        mistakeHints: [
          {
            triggerTileId: 'misette',
            message: {
              en: '見せます is Group II (stem 見せ) — just attach て with no small っ: 見せて ください!',
              es: '見せます es del Grupo II (raíz 見せ): solo agrega て sin っ: 見せて ください.',
            },
          },
          {
            triggerTileId: 'mite',
            message: {
              en: '見て ください means "Please look at it." To ask Mika to SHOW you the photo, use 見せて ください!',
              es: '見て ください significa "Por favor, mírala". Para pedirle a Mika que te la MUESTRE, usa 見せて ください.',
            },
          },
        ],
        successReaction: {
          jp: {
            ruby: 'はい、どうぞ！雨[あめ]の 日[ひ]の 東京[とうきょう]も とても すてきですね！',
            kana: 'はい、どうぞ！あめの ひの とうきょうも とても すてきですね！',
            romaji: 'Hai, douzo! Ame no hi no Toukyou mo totemo suteki desu ne!',
            tts: 'はい、どうぞ！あめの ひの とうきょうも とても すてきですね！',
          },
          translation: {
            en: 'Here you go! Rainy-day Tokyo is truly lovely too, isn’t it?',
            es: '¡Claro, mira! Tokio bajo la lluvia también es precioso, ¿verdad?',
          },
        },
      },
    ],
  },
];

export const ACT14_CLOSING_LINES: Record<
  string,
  { jp: JpPhrase; tr: BilingualText }
> = {
  'act14-1-office': {
    jp: {
      ruby: 'ありがとうございます！午後[ごご]は けんじさんと 駅[えき]へ 行[い]きましょう。',
      kana: 'ありがとうございます！ごごは けんじさんと えきへ いきましょう。',
      romaji: 'Arigatou gozaimasu! Gogo wa Kenji-san to eki e ikimashou.',
    },
    tr: {
      en: 'Thank you so much! This afternoon, let us head to the station with Kenji.',
      es: '¡Muchas gracias! Esta tarde vamos a la estación con Kenji.',
    },
  },
  'act14-2-alley': {
    jp: {
      ruby: 'おつかれさまでした！夜[よる]は 喫茶店[きっさてん]で ゆっくり コーヒーを 飲[の]みましょう。',
      kana: 'おつかれさまでした！よるは きっさてんで ゆっくり コーヒーを のみましょう。',
      romaji:
        'Otsukaresama deshita! Yoru wa kissaten de yukkuri koohii o nomimashou.',
    },
    tr: {
      en: 'Great job! Tonight, let us relax and drink coffee at the café.',
      es: '¡Excelente trabajo! Esta noche tomemos un café tranquilos en la cafetería.',
    },
  },
  'act14-3-cafe': {
    jp: {
      ruby: '雨[あめ]の 日[ひ]も とても 楽[たの]しかったですね！また いっしょに 話[はな]しましょうね。',
      kana: 'あめの ひも とても たのしかったですね！また いっしょに はなしましょうね。',
      romaji:
        'Ame no hi mo totemo tanoshikatta desu ne! Mata issho ni hanashimashou ne.',
      tts: '雨の日もとてもたのしかったですね！またいっしょに話しましょうね。',
    },
    tr: {
      en: 'Even a rainy day was truly wonderful! Let us chat together again soon.',
      es: '¡Incluso un día de lluvia estuvo increíble! Volvamos a charlar pronto.',
    },
  },
};

export const CH14_GRAMMAR_PATTERNS: GrammarPattern[] = [
  {
    id: 'gp14-te-rules',
    formula: 'V(ます形[けい]) → V(て形[けい])（I・II・III）',
    title: {
      en: 'て-Form Conjugation (Groups I, II & III)',
      es: 'Conjugación de la forma -te (Grupos I, II y III)',
    },
    explanation: {
      en: 'Group I: い・ち・り → って (待って), み・び・に → んで (飲んで), き → いて (書いて) [Exception: 行きます → 行って!], ぎ → いで (急いで), し → して (話して). Group II: drop ます + て (開けて). Group III: します → して, 来ます → 来て.',
      es: 'Grupo I: い・ち・り → って (待って), み・び・に → んで (飲んで), き → いて (書いて) [Excepción: 行きます → 行って], ぎ → いで (急いで), し → して (話して). Grupo II: quita ます + て (開けて). Grupo III: します → して, 来ます → 来て.',
    },
    example: {
      ruby: '待[ま]ちます → 待[ま]って ／ 書[か]きます → 書[か]いて ／ 行[い]きます → 行[い]って',
      kana: 'まちます → まって ／ かきます → かいて ／ いきます → いって',
      romaji: 'machimasu → matte / kakimasu → kaite / ikimasu → itte',
      tts: 'まちます、まって。かきます、かいて。いきます、いって。',
    },
    exampleTranslation: {
      en: 'wait → matte / write → kaite / go → itte (exception!)',
      es: 'esperar → matte / escribir → kaite / ir → itte (¡excepción!)',
    },
  },
  {
    id: 'gp14-kudasai',
    formula: 'V(て形[けい]) + ください',
    title: {
      en: 'Polite Requests ("Please do...")',
      es: 'Pedidos amables ("Por favor...")',
    },
    explanation: {
      en: 'Attach ください to the て-form of a verb to ask, instruct, or invite someone politely. Adding すみません at the start softens requests to strangers or colleagues.',
      es: 'Agrega ください a la forma -te de un verbo para pedir algo o dar una indicación de manera cortés. Agregar すみません al inicio suaviza el pedido.',
    },
    example: {
      ruby: 'ここに 名前[なまえ]を 書[か]いて ください。',
      kana: 'ここに なまえを かいて ください。',
      romaji: 'Koko ni namae o kaite kudasai.',
    },
    exampleTranslation: {
      en: 'Please write your name here.',
      es: 'Por favor, escribe tu nombre aquí.',
    },
  },
  {
    id: 'gp14-teimasu',
    formula: 'V(て形[けい]) + います',
    title: {
      en: 'Actions Happening Right Now',
      es: 'Acciones en curso (ahora mismo)',
    },
    explanation: {
      en: 'V(て-form) + います expresses an action in progress right now ("am / is / are doing"). Often paired with 今 (now) or まだ (still).',
      es: 'La forma -te + います expresa una acción que está ocurriendo en este momento ("estoy / está haciendo"). Suele ir con 今 (ahora) o まだ (todavía).',
    },
    example: {
      ruby: '今[いま]、母[はは]と 電話[でんわ]で 話[はな]しています。',
      kana: 'いま、ははと でんわで はなしています。',
      romaji: 'Ima, haha to denwa de hanashite imasu.',
    },
    exampleTranslation: {
      en: 'Right now I am talking with my mom on the phone.',
      es: 'Ahora estoy hablando por teléfono con mi mamá.',
    },
  },
  {
    id: 'gp14-mashouka',
    formula: 'V(ます形[けい]) + ましょうか',
    title: {
      en: 'Offering Help Politely ("Shall I...?")',
      es: 'Ofrecer ayuda amablemente ("¿Quieres que...?")',
    },
    explanation: {
      en: 'Attach ましょうか to the verb ます-stem to offer your help ("Shall I carry that?"). Accept warmly with ええ、お願いします or すみません、お願いします!',
      es: 'Agrega ましょうか a la raíz de la forma -masu para ofrecerte a ayudar ("¿Te llevo eso?"). Se acepta con ええ、お願いします o すみません、お願いします.',
    },
    example: {
      ruby: '荷物[にもつ]を 持[も]ちましょうか。— すみません、お願[ねが]いします。',
      kana: 'にもつを もちましょうか。— すみません、おねがいします。',
      romaji: 'Nimotsu o mochimashou ka. — Sumimasen, onegai shimasu.',
      tts: 'にもつを もちましょうか。すみません、おねがいします。',
    },
    exampleTranslation: {
      en: 'Shall I carry your bag? — Thank you, yes please.',
      es: '¿Te llevo el bolso? — ¡Sí, por favor, gracias!',
    },
  },
  {
    id: 'gp14-weather',
    formula: '雨[あめ]・雪[ゆき] が 降[ふ]っています',
    title: {
      en: 'Natural Phenomena with が',
      es: 'Fenómenos naturales con が',
    },
    explanation: {
      en: 'When describing weather or natural events you observe (rain falling, snow falling), mark the subject directly with particle が instead of は or を.',
      es: 'Al describir el clima o fenómenos naturales que observas (lluvia o nieve cayendo), marca el sujeto con la partícula が en lugar de は o を.',
    },
    example: {
      ruby: '外[そと]は まだ 雨[あめ]が 降[ふ]っています。',
      kana: 'そとは まだ あめが ふっています。',
      romaji: 'Soto wa mada ame ga futte imasu.',
    },
    exampleTranslation: {
      en: 'It is still raining outside.',
      es: 'Todavía está lloviendo afuera.',
    },
  },
  {
    id: 'gp14-directions',
    formula: '目印[めじるし] を 右[みぎ]・左[ひだり] へ 曲[ま]がって ください',
    title: {
      en: 'Taxi & Street Directions',
      es: 'Indicaciones para taxis y calles',
    },
    explanation: {
      en: 'Chain directions with て-form: まっすぐ 行って (go straight and...), mark the landmark with を (あの信号を), the turn direction with へ (右へ 曲がって), and the stopping spot with で (ここで 止めて ください).',
      es: 'Encadena indicaciones con la forma -te: まっすぐ 行って (sigue derecho y...), marca el punto de referencia con を (あの信号を), la dirección del giro con へ (右へ 曲がって) y el lugar donde detenerse con で (ここで 止めて ください).',
    },
    example: {
      ruby: 'まっすぐ 行[い]って、あの 信号[しんごう]を 右[みぎ]へ 曲[ま]がって ください。',
      kana: 'まっすぐ いって、あの しんごうを みぎへ まがって ください。',
      romaji: 'Massugu itte, ano shingou o migi e magatte kudasai.',
      tts: 'まっすぐいって、あの信号を右へ曲がってください。',
    },
    exampleTranslation: {
      en: 'Please go straight and turn right at that traffic light.',
      es: 'Por favor, siga derecho y doble a la derecha en ese semáforo.',
    },
  },
];

export const CH14_VOCAB_LIST: VocabItem[] = [
  {
    id: 'v14-1',
    jp: { ruby: 'つけます', kana: 'つけます', romaji: 'tsukemasu' },
    meaning: { en: 'to turn on (AC / light)', es: 'encender (aire / luz)' },
    tag: { en: 'Verb II', es: 'Verbo II' },
    verbGroup: 'II',
  },
  {
    id: 'v14-2',
    jp: { ruby: '消[け]します', kana: 'けします', romaji: 'keshimasu' },
    meaning: { en: 'to turn off', es: 'apagar' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v14-3',
    jp: { ruby: '開[あ]けます', kana: 'あけます', romaji: 'akemasu' },
    meaning: { en: 'to open', es: 'abrir' },
    tag: { en: 'Verb II', es: 'Verbo II' },
    verbGroup: 'II',
  },
  {
    id: 'v14-4',
    jp: { ruby: '閉[し]めます', kana: 'しめます', romaji: 'shimemasu' },
    meaning: { en: 'to close', es: 'cerrar' },
    tag: { en: 'Verb II', es: 'Verbo II' },
    verbGroup: 'II',
  },
  {
    id: 'v14-5',
    jp: { ruby: '急[いそ]ぎます', kana: 'いそぎます', romaji: 'isogimasu' },
    meaning: { en: 'to hurry', es: 'apurarse' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v14-6',
    jp: { ruby: '待[ま]ちます', kana: 'まちます', romaji: 'machimasu' },
    meaning: { en: 'to wait', es: 'esperar' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v14-7',
    jp: { ruby: '止[と]めます', kana: 'とめます', romaji: 'tomemasu' },
    meaning: { en: 'to stop / park', es: 'detener / estacionar' },
    tag: { en: 'Verb II', es: 'Verbo II' },
    verbGroup: 'II',
  },
  {
    id: 'v14-8',
    jp: { ruby: '曲[ま]がります', kana: 'まがります', romaji: 'magarimasu' },
    meaning: { en: 'to turn (right / left)', es: 'doblar / girar' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v14-9',
    jp: { ruby: '持[も]ちます', kana: 'もちます', romaji: 'mochimasu' },
    meaning: { en: 'to hold / carry', es: 'llevar / sostener' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v14-10',
    jp: { ruby: '取[と]ります', kana: 'とります', romaji: 'torimasu' },
    meaning: { en: 'to take / pass (salt)', es: 'pasar / tomar (la sal)' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v14-11',
    jp: { ruby: '手伝[てつだ]います', kana: 'てつだいます', romaji: 'tetsudaimasu' },
    meaning: { en: 'to help (with a task)', es: 'ayudar' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v14-12',
    jp: { ruby: '呼[よ]びます', kana: 'よびます', romaji: 'yobimasu' },
    meaning: { en: 'to call (a taxi / person)', es: 'llamar (un taxi / a alguien)' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v14-13',
    jp: { ruby: '話[はな]します', kana: 'はなします', romaji: 'hanashimasu' },
    meaning: { en: 'to speak / talk', es: 'hablar / conversar' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v14-14',
    jp: { ruby: '見[み]せます', kana: 'みせます', romaji: 'misemasu' },
    meaning: { en: 'to show', es: 'mostrar' },
    tag: { en: 'Verb II', es: 'Verbo II' },
    verbGroup: 'II',
  },
  {
    id: 'v14-15',
    jp: { ruby: '教[おし]えます', kana: 'おしえます', romaji: 'oshiemasu' },
    meaning: { en: 'to tell (an address) / teach', es: 'decir (un dato) / enseñar' },
    tag: { en: 'Verb II', es: 'Verbo II' },
    verbGroup: 'II',
  },
  {
    id: 'v14-16',
    jp: { ruby: '降[ふ]ります', kana: 'ふります', romaji: 'furimasu' },
    meaning: { en: 'to fall (rain / snow)', es: 'llover / nevar (caer)' },
    tag: { en: 'Verb I', es: 'Verbo I' },
    verbGroup: 'I',
  },
  {
    id: 'v14-17',
    jp: { ruby: 'コピーします', kana: 'コピーします', romaji: 'kopii shimasu' },
    meaning: { en: 'to make copies', es: 'fotocopiar' },
    tag: { en: 'Verb III', es: 'Verbo III' },
    verbGroup: 'III',
  },
  {
    id: 'v14-18',
    jp: { ruby: 'エアコン', kana: 'エアコン', romaji: 'eakon' },
    meaning: { en: 'air conditioner', es: 'aire acondicionado' },
    tag: { en: 'Noun', es: 'Sustantivo' },
  },
  {
    id: 'v14-19',
    jp: { ruby: '住所[じゅうしょ]', kana: 'じゅうしょ', romaji: 'juusho' },
    meaning: { en: 'address', es: 'dirección' },
    tag: { en: 'Noun', es: 'Sustantivo' },
  },
  {
    id: 'v14-20',
    jp: { ruby: '地図[ちず]', kana: 'ちず', romaji: 'chizu' },
    meaning: { en: 'map', es: 'mapa' },
    tag: { en: 'Noun', es: 'Sustantivo' },
  },
  {
    id: 'v14-21',
    jp: { ruby: '塩[しお]', kana: 'しお', romaji: 'shio' },
    meaning: { en: 'salt', es: 'sal' },
    tag: { en: 'Noun', es: 'Sustantivo' },
  },
  {
    id: 'v14-22',
    jp: { ruby: 'さとう', kana: 'さとう', romaji: 'satou' },
    meaning: { en: 'sugar', es: 'azúcar' },
    tag: { en: 'Noun', es: 'Sustantivo' },
  },
  {
    id: 'v14-23',
    jp: { ruby: '信号[しんごう]', kana: 'しんごう', romaji: 'shingou' },
    meaning: { en: 'traffic light / signal', es: 'semáforo' },
    tag: { en: 'Noun', es: 'Sustantivo' },
  },
  {
    id: 'v14-24',
    jp: { ruby: 'まっすぐ', kana: 'まっすぐ', romaji: 'massugu' },
    meaning: { en: 'straight ahead', es: 'derecho / recto' },
    tag: { en: 'Expr', es: 'Expresión' },
  },
];
