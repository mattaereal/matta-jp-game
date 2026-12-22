import type { ChapterModule } from '../../types/game';

/**
 * Minna no Nihongo I — Chapters 15–19 Story & Study Modules.
 * - Ch. 15 (u3): Permission, Prohibition & Resultant States (Kyoto Temple · Mika)
 * - Ch. 16 (u4): Joining Sentences & Descriptions (Station Plaza · Haruka)
 * - Ch. 17 (u4): ない-Form, Obligations & Deadlines (Rainy Office · Haruka)
 * - Ch. 18 (u4): Dictionary Form, Abilities & Hobbies (Tokyo Apartment · Kenji)
 * - Ch. 19 (u4): た-Form, Experiences & Changes (Kyoto Temple · Mika)
 */
export const CHAPTERS_15_19: ChapterModule[] = [
  // ===========================================================================
  // CHAPTER 15 · PERMISSION, PROHIBITION & RESULTANT STATES
  // ===========================================================================
  {
    id: 15,
    unit: 'u3',
    title: {
      en: 'Permission, Rules & States',
      es: 'Permisos, reglas y estados',
    },
    grammarSummary: {
      en: 'Ask permission with V-ても いいですか, state prohibitions with V-ては いけません, and describe current life states with V-ています (live, know, own, be married).',
      es: 'Pide permiso con V-ても いいですか, expresa prohibiciones con V-ては いけません y describe estados actuales con V-ています (vivir, saber, tener, estar casado/a).',
    },
    keyPattern: 'V-ても いいですか ・ V-ては いけません ・ V-ています',
    sceneTint: 'golden',
    acts: [
      {
        id: 'act15-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：京都[きょうと]の お寺[てら]',
          kana: 'だいいちまく：きょうとの おてら',
          romaji: 'Dai-ichimaku: Kyouto no otera',
          tts: 'だいいちまく、きょうとの おてら',
        },
        title: {
          en: 'Act 1 · Quiet Morning at a Kyoto Temple',
          es: 'Acto 1 · Mañana tranquila en un templo de Kioto',
        },
        timeOfDay: { en: 'Saturday · 10:30 AM', es: 'Sábado · 10:30 a. m.' },
        location: { en: 'Kyoto Temple Garden', es: 'Jardín del templo de Kioto' },
        characterId: 'mika',
        backgroundUrl: '/art/scene-kyoto-temple.jpg',
        introLine: {
          ruby: 'わあ、京都[きょうと]の お寺[てら]は とても きれいですね！いっしょに お寺[てら]の ルールを 見[み]ましょう。',
          kana: 'わあ、きょうとの おてらは とても きれいですね！いっしょに おてらの ルールを みましょう。',
          romaji:
            'Waa, Kyouto no otera wa totemo kirei desu ne! Issho ni otera no ruuru o mimashou.',
        },
        introTranslation: {
          en: 'Whoa, this temple in Kyoto is so lovely! Let us check the temple rules together.',
          es: '¡Qué hermoso es este templo de Kioto! Revisemos juntos las reglas del lugar.',
        },
        stampTitle: {
          en: 'Kyoto Temple Etiquette Stamp',
          es: 'Sello: etiqueta en Kioto',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard · Golden Temple Rules',
            es: 'Postal · Reglas del templo dorado',
          },
          jp: {
            ruby: 'きょう みかさんと 京都[きょうと]の お寺[てら]へ 行[い]きました。庭[にわ]で 写真[しゃしん]を 撮[と]っても いいです。でも、ここで たばこを 吸[す]っては いけません。みかさんの 姉[あね]は 京都[きょうと]に 住[す]んでいます。いい カメラを 持[も]っています。',
            kana: 'きょう みかさんと きょうとの おてらへ いきました。にわで しゃしんを とっても いいです。でも、ここで たばこを すっては いけません。みかさんの あねは きょうとに すんでいます。いい カメラを もっています。',
            romaji:
              'Kyou Mika-san to Kyouto no otera e ikimashita. Niwa de shashin o tottemo ii desu. Demo, koko de tabako o sutte wa ikemasen. Mika-san no ane wa Kyouto ni sunde imasu. Ii kamera o motte imasu.',
            tts: 'きょう みかさんと きょうとの おてらへ いきました。にわで しゃしんを とっても いいです。でも、ここで たばこを すっては いけません。みかさんの あねは きょうとに すんでいます。いい カメラを もっています。',
          },
          translation: {
            en: 'Today I went to a temple in Kyoto with Mika. You may take photos in the garden, but you must not smoke here. Mika’s older sister lives in Kyoto and owns a great camera.',
            es: 'Hoy fui a un templo en Kioto con Mika. Se pueden sacar fotos en el jardín, pero aquí no se puede fumar. La hermana mayor de Mika vive en Kioto y tiene una cámara muy buena.',
          },
        },
        hotspots: [
          {
            id: 'hs15-1',
            x: 64,
            y: 24,
            label: { en: 'Vermilion Pagoda', es: 'Pagoda bermellón' },
            word: {
              ruby: '写真[しゃしん]を 撮[と]ります',
              kana: 'しゃしんを とります',
              romaji: 'shashin o torimasu',
            },
            example: {
              ruby: 'ここで 写真[しゃしん]を 撮[と]っても いいですか。',
              kana: 'ここで しゃしんを とっても いいですか。',
              romaji: 'Koko de shashin o tottemo ii desu ka.',
            },
            exampleTranslation: {
              en: 'May I take photos here?',
              es: '¿Puedo sacar fotos aquí?',
            },
            grammarTip: {
              en: 'Attach も いいですか to the て-form to ask permission politely: 撮って → 撮っても いいですか.',
              es: 'Agrega も いいですか a la forma -te para pedir permiso con cortesía: 撮って → 撮っても いいですか.',
            },
            puzzle: {
              type: 'camera',
              prompt: {
                en: 'Mika spots the vermilion pagoda and wants to ask the temple attendant for permission before clicking the shutter. Pick the right Japanese question:',
                es: 'Mika ve la pagoda bermellón y quiere pedirle permiso al encargado del templo antes de sacar la foto. Elige la pregunta correcta:',
              },
              promptJp: {
                ruby: 'すみません、ここで……',
                kana: 'すみません、ここで……',
                romaji: 'Sumimasen, koko de...',
              },
              options: [
                {
                  id: 'p15-ok',
                  label: {
                    en: 'Ask politely with ても いいですか',
                    es: 'Pedir permiso con ても いいですか',
                  },
                  jp: {
                    ruby: '写真[しゃしん]を 撮[と]っても いいですか。',
                    kana: 'しゃしんを とっても いいですか。',
                    romaji: 'Shashin o tottemo ii desu ka.',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Click! The attendant nods warmly: "ええ、いいですよ！" (Yes, go right ahead!)',
                    es: '¡Clic! El encargado asiente con una sonrisa: "ええ、いいですよ！" (¡Sí, adelante!)',
                  },
                },
                {
                  id: 'p15-forbid',
                  label: {
                    en: 'Use ては いけません',
                    es: 'Usar ては いけません',
                  },
                  jp: {
                    ruby: '写真[しゃしん]を 撮[と]っては いけません。',
                    kana: 'しゃしんを とっては いけません。',
                    romaji: 'Shashin o totte wa ikemasen.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'ては いけません prohibits an action ("must not"). To ask permission, use ても いいですか!',
                    es: 'ては いけません prohíbe una acción ("no se debe"). Para pedir permiso, usa ても いいですか.',
                  },
                },
                {
                  id: 'p15-nomo',
                  label: {
                    en: 'Use て いいですか (without も)',
                    es: 'Usar て いいですか (sin も)',
                  },
                  jp: {
                    ruby: '写真[しゃしん]を 撮[と]って いいですか。',
                    kana: 'しゃしんを とって いいですか。',
                    romaji: 'Shashin o totte ii desu ka.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'In polite textbook Japanese, keep particle も in the pattern: 撮っても いいですか!',
                    es: 'En japonés cortés estándar, no omitas la partícula も: 撮っても いいですか.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Pagoda Lens Stamp',
                es: 'Sello: lente de la pagoda',
              },
            },
          },
          {
            id: 'hs15-2',
            x: 78,
            y: 55,
            label: { en: 'Wooden Veranda', es: 'Galería de madera' },
            word: {
              ruby: '置[お]きます',
              kana: 'おきます',
              romaji: 'okimasu',
            },
            example: {
              ruby: 'ここに かばんを 置[お]いても いいですか。',
              kana: 'ここに かばんを おいても いいですか。',
              romaji: 'Koko ni kaban o oitemo ii desu ka.',
            },
            exampleTranslation: {
              en: 'May I put my bag here?',
              es: '¿Puedo dejar mi bolso aquí?',
            },
            grammarTip: {
              en: '置きます (Group I, き → いて) marks the resting spot with particle に: ここに 置いても いいですか.',
              es: '置きます (grupo I, き → いて) marca con la partícula に el lugar donde queda el objeto: ここに 置いても いいですか.',
            },
          },
          {
            id: 'hs15-3',
            x: 84,
            y: 76,
            label: { en: 'Stone Water Basin', es: 'Fuente de piedra' },
            word: {
              ruby: '水[みず]を 飲[の]んでは いけません',
              kana: 'みずを のんでは いけません',
              romaji: 'mizu o nonde wa ikemasen',
            },
            example: {
              ruby: 'この 水[みず]を 飲[の]んでは いけません。',
              kana: 'この みずを のんでは いけません。',
              romaji: 'Kono mizu o nonde wa ikemasen.',
            },
            exampleTranslation: {
              en: 'You must not drink this water.',
              es: 'No debes tomar esta agua.',
            },
            grammarTip: {
              en: 'When the て-form ends in で (飲んで), prohibition becomes では いけません: 飲んでは いけません.',
              es: 'Cuando la forma -te termina en で (飲んで), la prohibición se forma con では いけません: 飲んでは いけません.',
            },
          },
          {
            id: 'hs15-4',
            x: 24,
            y: 74,
            label: { en: 'Temple Koi Pond', es: 'Estanque de peces koi' },
            word: {
              ruby: '入[はい]っては いけません',
              kana: 'はいっては いけません',
              romaji: 'haitte wa ikemasen',
            },
            example: {
              ruby: 'ここに 魚[さかな]が いますから、入[はい]っては いけません。',
              kana: 'ここに さかなが いますから、はいっては いけません。',
              romaji: 'Koko ni sakana ga imasu kara, haitte wa ikemasen.',
            },
            exampleTranslation: {
              en: 'Because there are fish in here, you must not enter.',
              es: 'Como aquí hay peces, no está permitido entrar.',
            },
            grammarTip: {
              en: '入ります is a Group I verb (り → って), so its prohibition form is 入っては いけません.',
              es: '入ります es un verbo del grupo I (り → って), así que su forma de prohibición es 入っては いけません.',
            },
          },
        ],
        challenges: [
          {
            id: 'c15-1',
            chapter: 15,
            grammarTag: {
              en: 'V-ても いいですか · Permission',
              es: 'V-ても いいですか · Permiso',
            },
            npcLine: {
              ruby: 'この 庭[にわ]、とても すてきですね！カメラを 持[も]っていますか。',
              kana: 'この にわ、とても すてきですね！カメラを もっていますか。',
              romaji: 'Kono niwa, totemo suteki desu ne! Kamera o motte imasu ka.',
            },
            npcTranslation: {
              en: 'This garden is so lovely! Do you have your camera with you?',
              es: '¡Este jardín es precioso! ¿Traes tu cámara contigo?',
            },
            prompt: {
              en: 'Ask politely: "May I take photos here?"',
              es: 'Pregunta con cortesía: "¿Puedo sacar fotos aquí?"',
            },
            tiles: [
              {
                id: 'kokode',
                jp: { ruby: 'ここで', kana: 'ここで', romaji: 'koko de' },
                role: 'expr',
                gloss: { en: 'here (place of action)', es: 'aquí (lugar de acción)' },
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
                id: 'tottemo',
                jp: { ruby: '撮[と]っても', kana: 'とっても', romaji: 'tottemo' },
                role: 'verb',
                gloss: { en: 'take photo (tottemo)', es: 'sacar foto (tottemo)' },
              },
              {
                id: 'totte',
                jp: { ruby: '撮[と]って', kana: 'とって', romaji: 'totte' },
                role: 'verb',
                gloss: { en: 'take photo (totte)', es: 'sacar foto (totte)' },
              },
              {
                id: 'iidesuka',
                jp: { ruby: 'いいですか', kana: 'いいですか', romaji: 'ii desu ka' },
                role: 'desire',
                gloss: { en: 'is it okay?', es: '¿está bien?' },
              },
              {
                id: 'ikemasen',
                jp: { ruby: 'いけません', kana: 'いけません', romaji: 'ikemasen' },
                role: 'desire',
                gloss: { en: 'must not', es: 'no se debe' },
              },
            ],
            acceptedTileSequences: [
              ['kokode', 'shashin', 'o', 'tottemo', 'iidesuka'],
              ['shashin', 'o', 'kokode', 'tottemo', 'iidesuka'],
            ],
            solution: {
              ruby: 'ここで 写真[しゃしん]を 撮[と]っても いいですか。',
              kana: 'ここで しゃしんを とっても いいですか。',
              romaji: 'Koko de shashin o tottemo ii desu ka.',
            },
            grammarNote: {
              en: 'Use V(て-form) + も いいですか to ask for permission ("May I...?"). 撮ります (Group I) → 撮って + も いいですか.',
              es: 'Usa la forma -te + も いいですか para pedir permiso ("¿Puedo...?"). 撮ります (grupo I) → 撮って + も いいですか.',
            },
            mistakeHints: [
              {
                triggerTileId: 'totte',
                message: {
                  en: 'Don’t drop も! Permission requires V-て + も + いいですか: 撮っても いいですか.',
                  es: '¡No olvides も! Para pedir permiso necesitas la forma -te + も + いいですか (撮っても いいですか).',
                },
              },
              {
                triggerTileId: 'ikemasen',
                message: {
                  en: 'いけません states a prohibition ("must not"). To ask permission, finish with いいですか!',
                  es: 'いけません expresa prohibición ("no se debe"). Para pedir permiso, termina con いいですか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ええ、いいですよ！いっしょに 撮[と]りましょう。',
                kana: 'ええ、いいですよ！いっしょに とりましょう。',
                romaji: 'Ee, ii desu yo! Issho ni torimashou.',
              },
              translation: {
                en: 'Yes, you may! Let us take some together.',
                es: '¡Sí, claro! Saquemos fotos juntos.',
              },
            },
          },
          {
            id: 'c15-2',
            chapter: 15,
            grammarTag: {
              en: 'V-ては いけません · Prohibition',
              es: 'V-ては いけません · Prohibición',
            },
            npcLine: {
              ruby: 'あ、そこに ルールの マークが ありますね。何[なに]が だめですか。',
              kana: 'あ、そこに ルールの マークが ありますね。なにが だめですか。',
              romaji: 'A, soko ni ruuru no maaku ga arimasu ne. Nani ga dame desu ka.',
              tts: 'あ、そこに ルールの マークが ありますね。なにが だめですか。',
            },
            npcTranslation: {
              en: 'Oh, there is a rule sign over there. What is not allowed?',
              es: 'Ah, allá hay un cartel con las reglas. ¿Qué es lo que no está permitido?',
            },
            prompt: {
              en: 'State the temple rule clearly: "You must not smoke here."',
              es: 'Indica la regla del templo con claridad: "Aquí no se debe fumar."',
            },
            tiles: [
              {
                id: 'kokode',
                jp: { ruby: 'ここで', kana: 'ここで', romaji: 'koko de' },
                role: 'expr',
                gloss: { en: 'here (place of action)', es: 'aquí (lugar de acción)' },
              },
              {
                id: 'tabako',
                jp: { ruby: 'たばこ', kana: 'たばこ', romaji: 'tabako' },
                role: 'noun',
                gloss: { en: 'cigarette / tobacco', es: 'cigarrillo / tabaco' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'suttewa',
                jp: { ruby: '吸[す]っては', kana: 'すっては', romaji: 'sutte wa' },
                role: 'verb',
                gloss: { en: 'smoke (sutte wa)', es: 'fumar (sutte wa)' },
              },
              {
                id: 'suttemo',
                jp: { ruby: '吸[す]っても', kana: 'すっても', romaji: 'suttemo' },
                role: 'verb',
                gloss: { en: 'smoke (suttemo)', es: 'fumar (suttemo)' },
              },
              {
                id: 'suitewa',
                jp: { ruby: '吸[す]いては', kana: 'すいては', romaji: 'suite wa' },
                role: 'verb',
                gloss: { en: 'smoke (suite wa)', es: 'fumar (suite wa)' },
              },
              {
                id: 'ikemasen',
                jp: { ruby: 'いけません', kana: 'いけません', romaji: 'ikemasen' },
                role: 'desire',
                gloss: { en: 'must not', es: 'no se debe' },
              },
            ],
            acceptedTileSequences: [
              ['kokode', 'tabako', 'o', 'suttewa', 'ikemasen'],
              ['tabako', 'o', 'kokode', 'suttewa', 'ikemasen'],
            ],
            solution: {
              ruby: 'ここで たばこを 吸[す]っては いけません。',
              kana: 'ここで たばこを すっては いけません。',
              romaji: 'Koko de tabako o sutte wa ikemasen.',
            },
            grammarNote: {
              en: 'Prohibition uses V(て-form) + は いけません ("must not"). Note that 吸います ends in い (Group I), so its て-form is 吸って → 吸っては いけません.',
              es: 'La prohibición se construye con la forma -te + は いけません ("no se debe"). Recuerda que 吸います termina en い (grupo I), así que su forma -te es 吸って → 吸っては いけません.',
            },
            mistakeHints: [
              {
                triggerTileId: 'suttemo',
                message: {
                  en: 'Careful! Permission uses も (ても いい), while prohibition ALWAYS uses は: 吸っては いけません!',
                  es: '¡Ojo! El permiso usa も (ても いい), pero la prohibición SIEMPRE usa は: 吸っては いけません.',
                },
              },
              {
                triggerTileId: 'suitewa',
                message: {
                  en: '吸います is a Group I verb ending in い (い・ち・り → って): 吸って → 吸っては いけません!',
                  es: '吸います es un verbo del grupo I terminado en い (い・ち・り → って): 吸って → 吸っては いけません.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですね。木[き]の お寺[てら]ですから、気[き]を つけましょう。',
                kana: 'そうですね。きの おてらですから、きを つけましょう。',
                romaji: 'Sou desu ne. Ki no otera desu kara, ki o tsukemashou.',
              },
              translation: {
                en: 'That is right. It is a wooden temple, so let us be careful.',
                es: 'Tienes razón. Como es un templo de madera, tengamos mucho cuidado.',
              },
            },
          },
          {
            id: 'c15-3',
            chapter: 15,
            grammarTag: {
              en: 'V-ています · State (住[す]んでいます)',
              es: 'V-ています · Estado (住[す]んでいます)',
            },
            npcLine: {
              ruby: 'わたしの 姉[あね]は 京都[きょうと]に 住[す]んでいますよ。あなたは どこに 住[す]んでいますか。',
              kana: 'わたしの あねは きょうとに すんでいますよ。あなたは どこに すんでいますか。',
              romaji:
                'Watashi no ane wa Kyouto ni sunde imasu yo. Anata wa doko ni sunde imasu ka.',
            },
            npcTranslation: {
              en: 'My older sister lives in Kyoto. Where do you live?',
              es: 'Mi hermana mayor vive en Kioto. ¿Dónde vives tú?',
            },
            prompt: {
              en: 'Tell Mika: "I live in Tokyo."',
              es: 'Dile a Mika: "Vivo en Tokio."',
            },
            tiles: [
              {
                id: 'toukyou',
                jp: { ruby: '東京[とうきょう]', kana: 'とうきょう', romaji: 'Toukyou' },
                role: 'noun',
                gloss: { en: 'Tokyo', es: 'Tokio' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
              {
                id: 'sundeimasu',
                jp: {
                  ruby: '住[す]んでいます',
                  kana: 'すんでいます',
                  romaji: 'sunde imasu',
                },
                role: 'verb',
                gloss: { en: 'live (sunde imasu)', es: 'vivir (sunde imasu)' },
              },
              {
                id: 'sumimasu',
                jp: { ruby: '住[す]みます', kana: 'すみます', romaji: 'sumimasu' },
                role: 'verb',
                gloss: { en: 'live (sumimasu)', es: 'vivir (sumimasu)' },
              },
              {
                id: 'sunde',
                jp: { ruby: '住[す]んで', kana: 'すんで', romaji: 'sunde' },
                role: 'verb',
                gloss: { en: 'live (sunde)', es: 'vivir (sunde)' },
              },
            ],
            acceptedTileSequences: [['toukyou', 'ni', 'sundeimasu']],
            solution: {
              ruby: '東京[とうきょう]に 住[す]んでいます。',
              kana: 'とうきょうに すんでいます。',
              romaji: 'Toukyou ni sunde imasu.',
            },
            extraAcceptedInputs: ['わたしは東京に住んでいます', 'わたしはとうきょうにすんでいます'],
            grammarNote: {
              en: 'To state where you currently live, use the resultant state 住んでいます with location particle に (never で): 東京に 住んでいます.',
              es: 'Para decir dónde vives actualmente, usa el estado 住んでいます con la partícula に (nunca で): 東京に 住んでいます.',
            },
            mistakeHints: [
              {
                triggerTileId: 'de',
                message: {
                  en: '住んでいます takes particle に for the city or home where you reside: 東京に 住んでいます!',
                  es: '住んでいます siempre lleva la partícula に para indicar dónde vives: 東京に 住んでいます.',
                },
              },
              {
                triggerTileId: 'sumimasu',
                message: {
                  en: '住みます means "will move to / live in." To say where you currently live, use 住んでいます!',
                  es: '住みます indica futuro ("viviré / me mudaré"). Para decir dónde vives ahora, usa 住んでいます.',
                },
              },
              {
                triggerTileId: 'sunde',
                message: {
                  en: '住んで alone is incomplete — add います to finish the state verb: 住んでいます!',
                  es: '住んで solo queda incompleto; agrega います para completar el verbo de estado (住んでいます).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '東京[とうきょう]ですね！にぎやかで いい 町[まち]ですね。',
                kana: 'とうきょうですね！にぎやかで いい まちですね。',
                romaji: 'Toukyou desu ne! Nigiyaka de ii machi desu ne.',
              },
              translation: {
                en: 'Tokyo! What a lively, wonderful city.',
                es: '¡En Tokio! Qué ciudad tan animada y linda.',
              },
            },
          },
          {
            id: 'c15-4',
            chapter: 15,
            grammarTag: {
              en: '知[し]っています vs 知[し]りません',
              es: '知[し]っています vs. 知[し]りません',
            },
            npcLine: {
              ruby: 'すみません、この お寺[てら]の 電話番号[でんわばんごう]を 知[し]っていますか。',
              kana: 'すみません、この おてらの でんわばんごうを しっていますか。',
              romaji:
                'Sumimasen, kono otera no denwa bangou o shitte imasu ka.',
            },
            npcTranslation: {
              en: 'Excuse me, do you know this temple’s phone number?',
              es: 'Disculpa, ¿sabes el número de teléfono de este templo?',
            },
            prompt: {
              en: 'Reply politely: "No, I do not know."',
              es: 'Responde con cortesía: "No, yo no lo sé."',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ、', kana: 'いいえ、', romaji: 'iie,' },
                role: 'expr',
                gloss: { en: 'no,', es: 'no,' },
              },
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
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
              {
                id: 'shirimasen',
                jp: { ruby: '知[し]りません', kana: 'しりません', romaji: 'shirimasen' },
                role: 'verb',
                gloss: { en: 'not know (shirimasen)', es: 'no saber (shirimasen)' },
              },
              {
                id: 'shitteimasen',
                jp: {
                  ruby: '知[し]っていません',
                  kana: 'しっていません',
                  romaji: 'shitte imasen',
                },
                role: 'verb',
                gloss: { en: 'not know (shitte imasen)', es: 'no saber (shitte imasen)' },
              },
              {
                id: 'shitteimasu',
                jp: {
                  ruby: '知[し]っています',
                  kana: 'しっています',
                  romaji: 'shitte imasu',
                },
                role: 'verb',
                gloss: { en: 'know (shitte imasu)', es: 'saber (shitte imasu)' },
              },
            ],
            acceptedTileSequences: [
              ['iie', 'watashi', 'wa', 'shirimasen'],
              ['iie', 'shirimasen'],
            ],
            solution: {
              ruby: 'いいえ、わたしは 知[し]りません。',
              kana: 'いいえ、わたしは しりません。',
              romaji: 'Iie, watashi wa shirimasen.',
            },
            extraAcceptedInputs: ['いいえしりません', 'iie shirimasen'],
            grammarNote: {
              en: 'Watch this classic Ch. 15 exception: affirmative is 知っています ("I know"), but the negative is ALWAYS 知りません — never 知っていません!',
              es: '¡Ojo con esta clásica excepción del capítulo 15! En afirmativo es 知っています ("lo sé"), pero en negativo es SIEMPRE 知りません, nunca 知っていません.',
            },
            mistakeHints: [
              {
                triggerTileId: 'shitteimasen',
                message: {
                  en: 'Classic trap! Never say 知っていません — the negative of 知っています is always 知りません!',
                  es: '¡Clásica trampa! Nunca se dice 知っていません: el negativo de 知っています siempre es 知りません.',
                },
              },
              {
                triggerTileId: 'shitteimasu',
                message: {
                  en: '知っています means "I know." After いいえ, use the negative form 知りません!',
                  es: '知っています significa "lo sé" (o "lo conozco"). Después de いいえ, usa la forma negativa 知りません.',
                },
              },
              {
                triggerTileId: 'ga',
                message: {
                  en: 'Mark the topic わたし with は: いいえ、わたしは 知りません.',
                  es: 'Marca el tema わたし con は: いいえ、わたしは 知りません.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いいですよ！この 地図[ちず]に 電話番号[でんわばんごう]が ありますから。',
                kana: 'いいですよ！この ちずに でんわばんごうが ありますから。',
                romaji: 'Ii desu yo! Kono chizu ni denwa bangou ga arimasu kara.',
              },
              translation: {
                en: 'It is okay! The phone number is on this map.',
                es: '¡No hay problema! El número de teléfono está en este mapa.',
              },
            },
          },
          {
            id: 'c15-5',
            chapter: 15,
            grammarTag: {
              en: 'V-ています · State (結婚[けっこん]しています)',
              es: 'V-ています · Estado (結婚[けっこん]しています)',
            },
            npcLine: {
              ruby: 'ご家族[かぞく]は みんな お元気[げんき]ですか。お兄[にい]さんは もう 結婚[けっこん]していますか。',
              kana: 'ごかぞくは みんな おげんきですか。おにいさんは もう けっこんしていますか。',
              romaji:
                'Gokazoku wa minna ogenki desu ka. Onii-san wa mou kekkon shite imasu ka.',
            },
            npcTranslation: {
              en: 'Is everyone in your family well? Is your older brother already married?',
              es: '¿Todos en tu familia están bien? ¿Tu hermano mayor ya está casado?',
            },
            prompt: {
              en: 'Tell Mika: "Yes, my older brother is already married."',
              es: 'Cuéntale a Mika: "Sí, mi hermano mayor ya está casado."',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい、', kana: 'はい、', romaji: 'hai,' },
                role: 'expr',
                gloss: { en: 'yes,', es: 'sí,' },
              },
              {
                id: 'ani',
                jp: { ruby: '兄[あに]', kana: 'あに', romaji: 'ani' },
                role: 'noun',
                gloss: { en: 'my older brother', es: 'mi hermano mayor' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'mou',
                jp: { ruby: 'もう', kana: 'もう', romaji: 'mou' },
                role: 'time',
                gloss: { en: 'already', es: 'ya' },
              },
              {
                id: 'kekkonshiteimasu',
                jp: {
                  ruby: '結婚[けっこん]しています',
                  kana: 'けっこんしています',
                  romaji: 'kekkon shite imasu',
                },
                role: 'verb',
                gloss: { en: 'married (shite imasu)', es: 'casado (shite imasu)' },
              },
              {
                id: 'kekkonshimasu',
                jp: {
                  ruby: '結婚[けっこん]します',
                  kana: 'けっこんします',
                  romaji: 'kekkon shimasu',
                },
                role: 'verb',
                gloss: { en: 'marry (shimasu)', es: 'casarse (shimasu)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
            ],
            acceptedTileSequences: [['hai', 'ani', 'wa', 'mou', 'kekkonshiteimasu']],
            solution: {
              ruby: 'はい、兄[あに]は もう 結婚[けっこん]しています。',
              kana: 'はい、あには もう けっこんしています。',
              romaji: 'Hai, ani wa mou kekkon shite imasu.',
            },
            grammarNote: {
              en: 'Use 結婚しています (resultant state) to say someone IS married right now. Remember to use 兄 for your own older brother!',
              es: 'Usa 結婚しています (estado resultante) para decir que alguien ESTÁ casado actualmente. Recuerda usar 兄 para hablar de tu propio hermano mayor.',
            },
            mistakeHints: [
              {
                triggerTileId: 'kekkonshimasu',
                message: {
                  en: '結婚します means "will get married." To describe the current state "is married," use 結婚しています!',
                  es: '結婚します significa "se casará". Para expresar el estado actual "está casado", usa 結婚しています.',
                },
              },
              {
                triggerTileId: 'o',
                message: {
                  en: 'Mark the topic 兄 with particle は (never を): 兄は もう 結婚しています!',
                  es: 'Marca el tema 兄 con la partícula は (nunca を): 兄は もう 結婚しています.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、いいですね！わたしは まだ 独身[どくしん]です。',
                kana: 'わあ、いいですね！わたしは まだ どくしんです。',
                romaji: 'Waa, ii desu ne! Watashi wa mada dokushin desu.',
              },
              translation: {
                en: 'Oh, how nice! I am still single.',
                es: '¡Qué lindo! Yo todavía estoy soltera.',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act15-1': {
        jp: {
          ruby: 'きれいな 写真[しゃしん]を たくさん 撮[と]りましたね！また 京都[きょうと]へ 来[き]ましょう。',
          kana: 'きれいな しゃしんを たくさん とりましたね！また きょうとへ きましょう。',
          romaji:
            'Kirei na shashin o takusan torimashita ne! Mata Kyouto e kimashou.',
          tts: 'きれいな しゃしんを たくさん とりましたね！また きょうとへ きましょう。',
        },
        tr: {
          en: 'We took so many lovely photos! Let us come back to Kyoto again.',
          es: '¡Sacamos muchísimas fotos hermosas! Volvamos pronto a Kioto.',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp15-1',
        formula: 'V(て形[けい]) + も いいですか',
        title: {
          en: 'Asking & Granting Permission ("May I...?")',
          es: 'Pedir y dar permiso ("¿puedo...?")',
        },
        explanation: {
          en: 'Attach も いいですか to the て-form of a verb to ask permission politely. Grant permission with ええ、いいですよ or どうぞ.',
          es: 'Agrega も いいですか a la forma -te del verbo para pedir permiso con cortesía. Puedes dar permiso con ええ、いいですよ o どうぞ.',
        },
        example: {
          ruby: 'ここで 写真[しゃしん]を 撮[と]っても いいですか。— ええ、いいですよ。',
          kana: 'ここで しゃしんを とっても いいですか。— ええ、いいですよ。',
          romaji: 'Koko de shashin o tottemo ii desu ka. — Ee, ii desu yo.',
          tts: 'ここで しゃしんを とっても いいですか。ええ、いいですよ。',
        },
        exampleTranslation: {
          en: 'May I take photos here? — Yes, go ahead.',
          es: '¿Puedo sacar fotos aquí? — Sí, adelante.',
        },
      },
      {
        id: 'gp15-2',
        formula: 'V(て形[けい]) + は いけません',
        title: {
          en: 'Prohibition ("Must Not...")',
          es: 'Prohibición ("no se debe...")',
        },
        explanation: {
          en: 'Attach は いけません to the て-form to state a rule or prohibition. Never use も here — always は (pronounced wa).',
          es: 'Une は いけません a la forma -te para expresar una regla o prohibición. Nunca uses も aquí: siempre va は (pronunciado wa).',
        },
        example: {
          ruby: 'ここで たばこを 吸[す]っては いけません。',
          kana: 'ここで たばこを すっては いけません。',
          romaji: 'Koko de tabako o sutte wa ikemasen.',
        },
        exampleTranslation: {
          en: 'You must not smoke here.',
          es: 'Aquí no se debe fumar.',
        },
      },
      {
        id: 'gp15-3',
        formula: 'V(て形[けい]) + います（状態[じょうたい]）',
        title: {
          en: 'Resultant & Ongoing Life States',
          es: 'Estados resultantes y situaciones actuales',
        },
        explanation: {
          en: 'Beyond actions happening right now, V-ています also expresses continuing states resulting from past events: 住んでいます (live), 持っています (own/have), 結婚しています (be married), and 働いています (work at).',
          es: 'Además de acciones en curso, V-ています describe estados actuales que continúan en el tiempo: 住んでいます (vivir), 持っています (tener), 結婚しています (estar casado/a) y 働いています (trabajar en).',
        },
        example: {
          ruby: '姉[あね]は 大阪[おおさか]に 住[す]んでいます。いい カメラを 持[も]っています。',
          kana: 'あねは おおさかに すんでいます。いい カメラを もっています。',
          romaji: 'Ane wa Oosaka ni sunde imasu. Ii kamera o motte imasu.',
        },
        exampleTranslation: {
          en: 'My older sister lives in Osaka. She owns a great camera.',
          es: 'Mi hermana mayor vive en Osaka. Tiene una muy buena cámara.',
        },
      },
      {
        id: 'gp15-4',
        formula: '知[し]っています ／ 知[し]りません',
        title: {
          en: 'Knowing vs. Not Knowing (Special Negative)',
          es: 'Saber y no saber (negativo especial)',
        },
        explanation: {
          en: 'To say "I know," use the state form 知っています. However, its negative is NEVER 知っていません — always say 知りません ("I do not know")!',
          es: 'Para decir "lo sé", se usa la forma de estado 知っています. Sin embargo, su negativo NUNCA es 知っていません: siempre se dice 知りません ("no lo sé").',
        },
        example: {
          ruby: '田中[たなか]さんを 知[し]っていますか。— いいえ、知[し]りません。',
          kana: 'たなかさんを しっていますか。— いいえ、しりません。',
          romaji: 'Tanaka-san o shitte imasu ka. — Iie, shirimasen.',
          tts: 'たなかさんを しっていますか。いいえ、しりません。',
        },
        exampleTranslation: {
          en: 'Do you know Mr. Tanaka? — No, I do not.',
          es: '¿Conoces al señor Tanaka? — No, no lo conozco.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v15-1',
        jp: { ruby: '置[お]きます', kana: 'おきます', romaji: 'okimasu' },
        meaning: { en: 'to put / place', es: 'poner / colocar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v15-2',
        jp: { ruby: '作[つく]ります', kana: 'つくります', romaji: 'tsukurimasu' },
        meaning: { en: 'to make / produce', es: 'hacer / fabricar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v15-3',
        jp: { ruby: '売[う]ります', kana: 'うります', romaji: 'urimasu' },
        meaning: { en: 'to sell', es: 'vender' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v15-4',
        jp: { ruby: '知[し]ります', kana: 'しります', romaji: 'shirimasu' },
        meaning: { en: 'to get to know', es: 'saber / conocer' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v15-5',
        jp: { ruby: '住[す]みます', kana: 'すみます', romaji: 'sumimasu' },
        meaning: { en: 'to live / reside', es: 'vivir / residir' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v15-6',
        jp: {
          ruby: '研究[けんきゅう]します',
          kana: 'けんきゅうします',
          romaji: 'kenkyuu shimasu',
        },
        meaning: { en: 'to do research', es: 'investigar' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v15-7',
        jp: {
          ruby: '思[おも]い出[だ]します',
          kana: 'おもいだします',
          romaji: 'omoidashimasu',
        },
        meaning: { en: 'to remember / recall', es: 'recordar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v15-8',
        jp: { ruby: '資料[しりょう]', kana: 'しりょう', romaji: 'shiryou' },
        meaning: { en: 'documents / materials', es: 'documentos / material' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v15-9',
        jp: { ruby: 'カタログ', kana: 'カタログ', romaji: 'katarogu' },
        meaning: { en: 'catalog', es: 'catálogo' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v15-10',
        jp: {
          ruby: '時刻表[じこくひょう]',
          kana: 'じこくひょう',
          romaji: 'jikokuhyou',
        },
        meaning: { en: 'timetable / schedule', es: 'horario (de trenes / transporte)' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v15-11',
        jp: { ruby: '服[ふく]', kana: 'ふく', romaji: 'fuku' },
        meaning: { en: 'clothes', es: 'ropa' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v15-12',
        jp: { ruby: '製品[せいひん]', kana: 'せいひん', romaji: 'seihin' },
        meaning: { en: 'products', es: 'productos' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v15-13',
        jp: { ruby: '独身[どくしん]', kana: 'どくしん', romaji: 'dokushin' },
        meaning: { en: 'single / unmarried', es: 'soltero/a' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
    ],
    completeTitle: {
      en: 'Chapter 15 Episode Complete!',
      es: '¡Episodio del capítulo 15 completado!',
    },
    completeBody: {
      en: 'You practiced asking permission (ても いいですか), stating rules (ては いけません), and expressing life states (住んでいます・結婚しています・知りません) at a golden Kyoto temple.',
      es: 'Practicaste pedir permiso (ても いいですか), expresar reglas (ては いけません) y describir estados actuales (住んでいます・結婚しています・知りません) en un templo de Kioto.',
    },
  },

  // ===========================================================================
  // CHAPTER 16 · JOINING SENTENCES & DESCRIPTIONS
  // ===========================================================================
  {
    id: 16,
    unit: 'u4',
    title: {
      en: 'Chaining Actions & Descriptions',
      es: 'Encadenar acciones y descripciones',
    },
    grammarSummary: {
      en: 'Chain actions with V-て and V-てから, connect adjectives and nouns with くて / で, describe traits with N1 は N2 が Adj, and ask routes with どうやって.',
      es: 'Encadena acciones seguidas con V-て y V-てから, une adjetivos y sustantivos con くて / で, describe rasgos con N1 は N2 が Adj y pregunta cómo llegar con どうやって.',
    },
    keyPattern: {
      en: 'V1-て、V2 ・ V1-てから、V2 ・ Adj-くて / で',
      es: 'V1-て、V2 ・ V1-てから、V2 ・ Adj.-くて / で',
    },
    sceneTint: 'sakura',
    acts: [
      {
        id: 'act16-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：桜[さくら]の 駅[えき]の 広場[ひろば]',
          kana: 'だいいちまく：さくらの えきの ひろば',
          romaji: 'Dai-ichimaku: Sakura no eki no hiroba',
          tts: 'だいいちまく、さくらの えきの ひろば',
        },
        title: {
          en: 'Act 1 · Morning Commute at the Station Plaza',
          es: 'Acto 1 · Mañana en la plaza de la estación',
        },
        timeOfDay: { en: 'Monday · 8:45 AM', es: 'Lunes · 8:45 a. m.' },
        location: { en: 'Sakura-machi Station Plaza', es: 'Plaza de la estación Sakura-machi' },
        characterId: 'haruka',
        backgroundUrl: '/art/scene-station.jpg',
        introLine: {
          ruby: 'おはようございます！きょうは 電車[でんしゃ]に 乗[の]って、大学[だいがく]へ 見学[けんがく]に 行[い]きますね。駅[えき]の 地図[ちず]を いっしょに 見[み]ましょう。',
          kana: 'おはようございます！きょうは でんしゃに のって、だいがくへ けんがくに いきますね。えきの ちずを いっしょに みましょう。',
          romaji:
            'Ohayou gozaimasu! Kyou wa densha ni notte, daigaku e kengaku ni ikimasu ne. Eki no chizu o issho ni mimashou.',
          tts: 'おはようございます！きょうは でんしゃに のって、だいがくへ けんがくに いきますね。えきの ちずを いっしょに みましょう。',
        },
        introTranslation: {
          en: 'Good morning! Today we are taking the train to tour the university. Let us look at the station map together.',
          es: '¡Buenos días! Hoy vamos en tren a conocer la universidad. Miremos juntos el mapa de la estación.',
        },
        stampTitle: {
          en: 'Sakura Line Transit Stamp',
          es: 'Sello: línea Sakura',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard · Spring Train Transfers',
            es: 'Postal · Transbordos de primavera',
          },
          jp: {
            ruby: 'きょう 朝[あさ]、シャワーを 浴[あ]びてから、駅[えき]へ 行[い]きました。電車[でんしゃ]に 乗[の]って、新宿[しんじゅく]で 降[お]りました。駅[えき]の 喫茶店[きっさてん]は 静[しず]かで、明[あか]るいです。東京[とうきょう]は 人[ひと]が 多[おお]いですが、とても 便利[べんり]です。',
            kana: 'きょう あさ、シャワーを あびてから、えきへ いきました。でんしゃに のって、しんじゅくで おりました。えきの きっさてんは しずかで、あかるいです。とうきょうは ひとが おおいですが、とても べんりです。',
            romaji:
              'Kyou asa, shawaa o abite kara, eki e ikimashita. Densha ni notte, Shinjuku de orimashita. Eki no kissaten wa shizuka de, akarui desu. Toukyou wa hito ga ooi desu ga, totemo benri desu.',
            tts: 'きょう あさ、シャワーを あびてから、えきへ いきました。でんしゃに のって、しんじゅくで おりました。えきの きっさてんは しずかで、あかるいです。とうきょうは ひとが おおいですが、とても べんりです。',
          },
          translation: {
            en: 'This morning, after taking a shower, I went to the station. I got on the train and got off at Shinjuku. The station café is quiet and bright. Tokyo has many people, yet it is super convenient.',
            es: 'Esta mañana, después de ducharme, fui a la estación. Me subí al tren y me bajé en Shinjuku. La cafetería de la estación es tranquila y luminosa. Tokio tiene mucha gente, pero es muy práctico.',
          },
        },
        hotspots: [
          {
            id: 'hs16-1',
            x: 62,
            y: 52,
            label: { en: 'Green Commuter Train', es: 'Tren local verde' },
            word: {
              ruby: '乗[の]ります ／ 降[お]ります',
              kana: 'のります ／ おります',
              romaji: 'norimasu / orimasu',
              tts: 'のります、おります',
            },
            example: {
              ruby: 'ここで 電車[でんしゃ]に 乗[の]って、次[つぎ]の 駅[えき]で 降[お]ります。',
              kana: 'ここで でんしゃに のって、つぎの えきで おります。',
              romaji: 'Koko de densha ni notte, tsugi no eki de orimasu.',
              tts: 'ここで でんしゃに のって、つぎの えきで おります。',
            },
            exampleTranslation: {
              en: 'I get on the train here and get off at the next station.',
              es: 'Me subo al tren aquí y me bajo en la siguiente estación.',
            },
            grammarTip: {
              en: 'Remember the particle pair: board with に (電車に 乗ります) and step off a vehicle with を (電車を 降ります), or mark the station with で!',
              es: 'Recuerda el par de partículas: subirse usa に (電車に 乗ります) y bajarse del vehículo usa を (電車を 降ります), o で para la estación.',
            },
          },
          {
            id: 'hs16-2',
            x: 24,
            y: 60,
            label: { en: 'Station Route Map', es: 'Mapa de líneas' },
            word: {
              ruby: '乗[の]り換[か]えます',
              kana: 'のりかえます',
              romaji: 'norikaemasu',
            },
            example: {
              ruby: '東京駅[とうきょうえき]で 地下鉄[ちかてつ]に 乗[の]り換[か]えます。',
              kana: 'とうきょうえきで ちかてつに のりかえます。',
              romaji: 'Toukyou-eki de chikatetsu ni norikaemasu.',
              tts: 'とうきょうえきで ちかてつに のりかえます。',
            },
            exampleTranslation: {
              en: 'I transfer to the subway at Tokyo Station.',
              es: 'Hago transbordo al metro en la estación de Tokio.',
            },
            grammarTip: {
              en: '乗り換えます (Group II) uses で for the transfer station and に for the new train line you switch to.',
              es: '乗り換えます (grupo II) usa で para la estación donde haces el cambio y に para la línea a la que te pasas.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Read Haruka’s route note on the map board carefully and pick the matching step order:',
                es: 'Lee con atención la ruta que te explica Haruka en el mapa y elige el orden correcto:',
              },
              promptJp: {
                ruby: '電車[でんしゃ]に 乗[の]って、新宿[しんじゅく]で 乗[の]り換[か]えて、渋谷[しぶや]で 降[お]ります。',
                kana: 'でんしゃに のって、しんじゅくで のりかえて、しぶやで おります。',
                romaji:
                  'Densha ni notte, Shinjuku de norikaete, Shibuya de orimasu.',
                tts: 'でんしゃに のって、しんじゅくで のりかえて、しぶやで おります。',
              },
              options: [
                {
                  id: 'p16-ok',
                  label: {
                    en: 'Board train → Transfer at Shinjuku → Get off at Shibuya',
                    es: 'Subir al tren → Transbordar en Shinjuku → Bajar en Shibuya',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Spot on! Chaining て-forms lists each step in exact chronological order.',
                    es: '¡Exacto! Encadenar verbos en forma -te ordena cada paso cronológicamente.',
                  },
                },
                {
                  id: 'p16-rev',
                  label: {
                    en: 'Board at Shibuya → Transfer at Shinjuku → End at Sakura-machi',
                    es: 'Subir en Shibuya → Transbordar en Shinjuku → Llegar a Sakura-machi',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Watch the final verb! 渋谷で 降ります means you get OFF at Shibuya last.',
                    es: '¡Fíjate en el último verbo! 渋谷で 降ります indica que te bajas en Shibuya al final.',
                  },
                },
                {
                  id: 'p16-direct',
                  label: {
                    en: 'Direct train to Shibuya with no transfers',
                    es: 'Tren directo a Shibuya sin hacer transbordo',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Look at the middle step: 新宿で 乗り換えて means "transfer at Shinjuku"!',
                    es: 'Mira el paso del medio: 新宿で 乗り換えて significa "hacer transbordo en Shinjuku".',
                  },
                },
              ],
              rewardStamp: {
                en: 'Route Navigator Stamp',
                es: 'Sello: navegante de trenes',
              },
            },
          },
          {
            id: 'hs16-3',
            x: 12,
            y: 66,
            label: { en: 'Drink Vending Machine', es: 'Máquina expendedora' },
            word: {
              ruby: '入[い]れます ／ 押[お]します',
              kana: 'いれます ／ おします',
              romaji: 'iremasu / oshimasu',
              tts: 'いれます、おします',
            },
            example: {
              ruby: 'お金[かね]を 入[い]れて、ボタンを 押[お]して ください。',
              kana: 'おかねを いれて、ボタンを おして ください。',
              romaji: 'Okane o irete, botan o oshite kudasai.',
            },
            exampleTranslation: {
              en: 'Please insert money and press the button.',
              es: 'Por favor, introduce el dinero y presiona el botón.',
            },
            grammarTip: {
              en: '入れます (Group II: put in) → 入れて, and 押します (Group I: push) → 押して. Perfect for step-by-step instructions!',
              es: '入れます (grupo II: meter / introducir) → 入れて, y 押します (grupo I: presionar) → 押して. ¡Ideal para instrucciones paso a paso!',
            },
          },
          {
            id: 'hs16-4',
            x: 82,
            y: 68,
            label: { en: 'Corner Café & Bench', es: 'Cafetería de la esquina' },
            word: {
              ruby: '静[しず]かで、明[あか]るいです',
              kana: 'しずかで、あかるいです',
              romaji: 'shizuka de, akarui desu',
            },
            example: {
              ruby: 'この 喫茶店[きっさてん]は 静[しず]かで、明[あか]るいです。',
              kana: 'この きっさてんは しずかで、あかるいです。',
              romaji: 'Kono kissaten wa shizuka de, akarui desu.',
            },
            exampleTranslation: {
              en: 'This café is quiet and bright.',
              es: 'Esta cafetería es tranquila y luminosa.',
            },
            grammarTip: {
              en: 'Connect な-adjectives and nouns with で (静かで), and connect い-adjectives by replacing い with くて (明るくて).',
              es: 'Une adjetivos -な y sustantivos con で (静かで), y une adjetivos -い cambiando い por くて (明るくて).',
            },
          },
        ],
        challenges: [
          {
            id: 'c16-1',
            chapter: 16,
            grammarTag: {
              en: 'V1-て、V2 · Chaining Actions',
              es: 'V1-て、V2 · Encadenar acciones',
            },
            npcLine: {
              ruby: 'きょうの 電車[でんしゃ]の ルートを 確認[かくにん]しましょう！どう 行[い]きますか。',
              kana: 'きょうの でんしゃの ルートを かくにんしましょう！どう いきますか。',
              romaji: 'Kyou no densha no ruuto o kakunin shimashou! Dou ikimasu ka.',
            },
            npcTranslation: {
              en: 'Let us confirm today’s train route! How are we going?',
              es: '¡Confirmemos la ruta del tren de hoy! ¿Cómo vamos?',
            },
            prompt: {
              en: 'Describe the two steps: "I get on the train and get off at Shinjuku."',
              es: 'Describe los dos pasos: "Me subo al tren y me bajo en Shinjuku."',
            },
            tiles: [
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
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'notte',
                jp: {
                  ruby: '乗[の]って、',
                  kana: 'のって、',
                  romaji: 'notte,',
                  tts: 'のって',
                },
                role: 'verb',
                gloss: { en: 'get on (notte)', es: 'subir (notte)' },
              },
              {
                id: 'norimasu',
                jp: {
                  ruby: '乗[の]ります、',
                  kana: 'のります、',
                  romaji: 'norimasu,',
                  tts: 'のります',
                },
                role: 'verb',
                gloss: { en: 'get on (norimasu)', es: 'subir (norimasu)' },
              },
              {
                id: 'shinjukude',
                jp: {
                  ruby: '新宿[しんじゅく]で',
                  kana: 'しんじゅくで',
                  romaji: 'Shinjuku de',
                },
                role: 'expr',
                gloss: { en: 'at Shinjuku', es: 'en Shinjuku' },
              },
              {
                id: 'orimasu',
                jp: {
                  ruby: '降[お]ります',
                  kana: 'おります',
                  romaji: 'orimasu',
                  tts: 'おります',
                },
                role: 'verb',
                gloss: { en: 'get off', es: 'bajar' },
              },
            ],
            acceptedTileSequences: [['densha', 'ni', 'notte', 'shinjukude', 'orimasu']],
            solution: {
              ruby: '電車[でんしゃ]に 乗[の]って、新宿[しんじゅく]で 降[お]ります。',
              kana: 'でんしゃに のって、しんじゅくで おります。',
              romaji: 'Densha ni notte, Shinjuku de orimasu.',
              tts: 'でんしゃに のって、しんじゅくで おります。',
            },
            grammarNote: {
              en: 'Link sequential actions with て-form (V1-て、V2). Boarding uses に (電車に 乗って), and the final verb sets the tense of the whole sentence!',
              es: 'Une acciones seguidas con la forma -te (V1-て、V2). Subirse al transporte lleva に (電車に 乗って), y el último verbo define el tiempo de toda la oración.',
            },
            mistakeHints: [
              {
                triggerTileId: 'o',
                message: {
                  en: '乗ります marks the train you board with に, not を: 電車に 乗って!',
                  es: '乗ります marca el tren al que te subes con に, no con を: 電車に 乗って.',
                },
              },
              {
                triggerTileId: 'norimasu',
                message: {
                  en: 'To connect two actions in sequence, put the first verb into て-form: 乗って、新宿で 降ります!',
                  es: 'Para unir dos acciones seguidas, pasa el primer verbo a la forma -te: 乗って、新宿で 降ります.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ばっちりです！ちょうど 緑[みどり]の 電車[でんしゃ]が 来[き]ましたよ。',
                kana: 'ばっちりです！ちょうど みどりの でんしゃが きましたよ。',
                romaji: 'Bacchiri desu! Choudo midori no densha ga kimashita yo.',
                tts: 'ばっちりです！ちょうど みどりの でんしゃが きましたよ。',
              },
              translation: {
                en: 'Spot on! The green train has just arrived.',
                es: '¡Perfecto! Justo llegó el tren verde.',
              },
            },
          },
          {
            id: 'c16-2',
            chapter: 16,
            grammarTag: {
              en: 'V1-てから、V2 · After Doing',
              es: 'V1-てから、V2 · Después de hacer',
            },
            npcLine: {
              ruby: 'きょう うちへ 帰[かえ]って、何[なに]を しますか。',
              kana: 'きょう うちへ かえって、なにを しますか。',
              romaji: 'Kyou uchi e kaette, nani o shimasu ka.',
              tts: 'きょう うちへ かえって、なにを しますか。',
            },
            npcTranslation: {
              en: 'When you get home today, what will you do?',
              es: 'Cuando vuelvas a casa hoy, ¿qué vas a hacer?',
            },
            prompt: {
              en: 'Tell Haruka: "After taking a shower, I will eat dinner."',
              es: 'Cuéntale a Haruka: "Después de ducharme, voy a cenar."',
            },
            tiles: [
              {
                id: 'shawaa',
                jp: { ruby: 'シャワーを', kana: 'シャワーを', romaji: 'shawaa o' },
                role: 'noun',
                gloss: { en: 'shower (+ o)', es: 'ducha (+ o)' },
              },
              {
                id: 'abitekara',
                jp: {
                  ruby: '浴[あ]びてから、',
                  kana: 'あびてから、',
                  romaji: 'abite kara,',
                },
                role: 'verb',
                gloss: { en: 'take shower (abite kara)', es: 'ducharse (abite kara)' },
              },
              {
                id: 'abimasukara',
                jp: {
                  ruby: '浴[あ]びますから、',
                  kana: 'あびますから、',
                  romaji: 'abimasu kara,',
                },
                role: 'verb',
                gloss: { en: 'take shower (abimasu kara)', es: 'ducharse (abimasu kara)' },
              },
              {
                id: 'abittekara',
                jp: {
                  ruby: '浴[あ]びってから、',
                  kana: 'あびってから、',
                  romaji: 'abitte kara,',
                },
                role: 'verb',
                gloss: { en: 'take shower (abitte kara)', es: 'ducharse (abitte kara)' },
              },
              {
                id: 'bangohan',
                jp: {
                  ruby: '晩[ばん]ごはんを',
                  kana: 'ばんごはんを',
                  romaji: 'bangohan o',
                },
                role: 'noun',
                gloss: { en: 'dinner (+ o)', es: 'cena (+ o)' },
              },
              {
                id: 'tabemasu',
                jp: { ruby: '食[た]べます', kana: 'たべます', romaji: 'tabemasu' },
                role: 'verb',
                gloss: { en: 'eat', es: 'comer' },
              },
            ],
            acceptedTileSequences: [['shawaa', 'abitekara', 'bangohan', 'tabemasu']],
            solution: {
              ruby: 'シャワーを 浴[あ]びてから、晩[ばん]ごはんを 食[た]べます。',
              kana: 'シャワーを あびてから、ばんごはんを たべます。',
              romaji: 'Shawaa o abite kara, bangohan o tabemasu.',
            },
            grammarNote: {
              en: 'V1(て-form) + から、V2 emphasizes doing V2 right AFTER finishing V1. Remember 浴びます is a Group II verb (drop ます + てから)!',
              es: 'V1 (forma -te) + から、V2 enfatiza hacer V2 DESPUÉS de terminar V1. Recuerda que 浴びます es un verbo del grupo II (quita ます y agrega てから).',
            },
            mistakeHints: [
              {
                triggerTileId: 'abimasukara',
                message: {
                  en: '浴びますから means "because I take a shower." For "AFTER taking a shower," attach から to the て-form: 浴びてから!',
                  es: '浴びますから significa "porque me ducho". Para decir "DESPUÉS de ducharme", une から a la forma -te: 浴びてから.',
                },
              },
              {
                triggerTileId: 'abittekara',
                message: {
                  en: 'Watch out — 浴びます is a special Group II verb! Drop ます and add てから with no small っ: 浴びてから.',
                  es: '¡Ojo! 浴びます es un verbo especial del grupo II: quita ます y agrega てから sin っ (浴びてから).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'さっぱりして いいですね！ゆっくり 休[やす]んで ください。',
                kana: 'さっぱりして いいですね！ゆっくり やすんで ください。',
                romaji: 'Sappari shite ii desu ne! Yukkuri yasunde kudasai.',
              },
              translation: {
                en: 'How refreshing! Please get plenty of rest.',
                es: '¡Qué refrescante! Que descanses bien.',
              },
            },
          },
          {
            id: 'c16-3',
            chapter: 16,
            grammarTag: {
              en: 'い-Adj くて · Joining Adjectives',
              es: 'い-Adj. くて · Unir adjetivos',
            },
            npcLine: {
              ruby: 'この さくらまち駅[えき]は どうですか。',
              kana: 'この さくらまちえきは どうですか。',
              romaji: 'Kono Sakura-machi-eki wa dou desu ka.',
            },
            npcTranslation: {
              en: 'What do you think of this Sakura-machi Station?',
              es: '¿Qué te parece esta estación Sakura-machi?',
            },
            prompt: {
              en: 'Describe the station with two adjectives: "This station is new and clean."',
              es: 'Describe la estación con dos adjetivos: "Esta estación es nueva y limpia."',
            },
            tiles: [
              {
                id: 'kono',
                jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
                role: 'adj',
                gloss: { en: 'this', es: 'esta' },
              },
              {
                id: 'ekiwa',
                jp: { ruby: '駅[えき]は', kana: 'えきは', romaji: 'eki wa' },
                role: 'noun',
                gloss: { en: 'station (+ wa)', es: 'estación (+ wa)' },
              },
              {
                id: 'atarashikute',
                jp: {
                  ruby: '新[あたら]しくて、',
                  kana: 'あたらしくて、',
                  romaji: 'atarashikute,',
                },
                role: 'adj',
                gloss: { en: 'new (atarashikute)', es: 'nueva (atarashikute)' },
              },
              {
                id: 'atarashiide',
                jp: {
                  ruby: '新[あたら]しいで、',
                  kana: 'あたらしいで、',
                  romaji: 'atarashii de,',
                },
                role: 'adj',
                gloss: { en: 'new (atarashii de)', es: 'nueva (atarashii de)' },
              },
              {
                id: 'atarashiite',
                jp: {
                  ruby: '新[あたら]しいて、',
                  kana: 'あたらしいて、',
                  romaji: 'atarashiite,',
                },
                role: 'adj',
                gloss: { en: 'new (atarashiite)', es: 'nueva (atarashiite)' },
              },
              {
                id: 'kireidesu',
                jp: { ruby: 'きれいです', kana: 'きれいです', romaji: 'kirei desu' },
                role: 'adj',
                gloss: { en: 'clean / pretty', es: 'limpia / bonita' },
              },
            ],
            acceptedTileSequences: [['kono', 'ekiwa', 'atarashikute', 'kireidesu']],
            solution: {
              ruby: 'この 駅[えき]は 新[あたら]しくて、きれいです。',
              kana: 'この えきは あたらしくて、きれいです。',
              romaji: 'Kono eki wa atarashikute, kirei desu.',
            },
            grammarNote: {
              en: 'To join an い-adjective to another adjective, replace final い with くて: 新しい → 新しくて、きれいです.',
              es: 'Para unir un adjetivo -い con otro adjetivo, reemplaza la い final por くて: 新しい → 新しくて、きれいです.',
            },
            mistakeHints: [
              {
                triggerTileId: 'atarashiide',
                message: {
                  en: 'Use で for な-adjectives and nouns, NOT い-adjectives! Drop い and add くて: 新しくて.',
                  es: 'Usa で para adjetivos -な y sustantivos, no para adjetivos -い. Quita い y agrega くて: 新しくて.',
                },
              },
              {
                triggerTileId: 'atarashiite',
                message: {
                  en: 'For い-adjectives, drop the final い and add くて: 新しい → 新しくて!',
                  es: 'En los adjetivos -い, quita la い final y agrega くて: 新しい → 新しくて.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ほんとうですね！桜[さくら]も 咲[さ]いて、とても すてきです。',
                kana: 'ほんとうですね！さくらも さいて、とても すてきです。',
                romaji: 'Hontou desu ne! Sakura mo saite, totemo suteki desu.',
              },
              translation: {
                en: 'It really is! With the cherry blossoms blooming too, it looks lovely.',
                es: '¡Es verdad! Con los cerezos en flor se ve preciosa.',
              },
            },
          },
          {
            id: 'c16-4',
            chapter: 16,
            grammarTag: {
              en: 'N1 は N2 が Adj · Attributes',
              es: 'N1 は N2 が Adj. · Atributos',
            },
            npcLine: {
              ruby: '東京[とうきょう]は どんな 町[まち]ですか。',
              kana: 'とうきょうは どんな まちですか。',
              romaji: 'Toukyou wa donna machi desu ka.',
            },
            npcTranslation: {
              en: 'What kind of city is Tokyo?',
              es: '¿Qué tipo de ciudad es Tokio?',
            },
            prompt: {
              en: 'Describe a key feature of Tokyo: "Tokyo has many people."',
              es: 'Describe un rasgo de Tokio: "Tokio tiene mucha gente."',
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
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'hito',
                jp: { ruby: '人[ひと]', kana: 'ひと', romaji: 'hito' },
                role: 'noun',
                gloss: { en: 'people', es: 'gente / personas' },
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
                id: 'ooi',
                jp: { ruby: '多[おお]いです', kana: 'おおいです', romaji: 'ooi desu' },
                role: 'adj',
                gloss: { en: 'many (ooi)', es: 'muchos (ooi)' },
              },
              {
                id: 'ookii',
                jp: {
                  ruby: '大[おお]きいです',
                  kana: 'おおきいです',
                  romaji: 'ookii desu',
                },
                role: 'adj',
                gloss: { en: 'big (ookii)', es: 'grande (ookii)' },
              },
            ],
            acceptedTileSequences: [['toukyou', 'wa', 'hito', 'ga', 'ooi']],
            solution: {
              ruby: '東京[とうきょう]は 人[ひと]が 多[おお]いです。',
              kana: 'とうきょうは ひとが おおいです。',
              romaji: 'Toukyou wa hito ga ooi desu.',
            },
            grammarNote: {
              en: 'Use N1 は N2 が Adj to highlight a specific attribute of N1 (people, height, hair, food): 東京は 人が 多いです.',
              es: 'Usa N1 は N2 が Adj para describir un rasgo específico de N1 (gente, estatura, pelo, comida): 東京は 人が 多いです.',
            },
            mistakeHints: [
              {
                triggerTileId: 'o',
                message: {
                  en: 'In N1 は N2 が Adj, mark the attribute (人) with particle が, never を!',
                  es: 'En N1 は N2 が Adj, el rasgo (人) lleva la partícula が, nunca を.',
                },
              },
              {
                triggerTileId: 'ookii',
                message: {
                  en: '大きいです means "big." To say "many (people)," choose 多いです!',
                  es: '大きいです significa "grande". Para decir "mucha (gente)", elige 多いです.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですね！でも、おいしい 店[みせ]も 多[おお]いですよ。',
                kana: 'そうですね！でも、おいしい みせも おおいですよ。',
                romaji: 'Sou desu ne! Demo, oishii mise mo ooi desu yo.',
              },
              translation: {
                en: 'True! Though there are also lots of delicious restaurants.',
                es: '¡Es cierto! Aunque también hay muchísimos restaurantes muy ricos.',
              },
            },
          },
          {
            id: 'c16-5',
            chapter: 16,
            grammarTag: {
              en: 'どうやって · Asking "How?"',
              es: 'どうやって · Preguntar "¿cómo?"',
            },
            npcLine: {
              ruby: 'あ、午後[ごご]は 大学[だいがく]へ 行[い]きますね。何[なに]か 質問[しつもん]が ありますか。',
              kana: 'あ、ごごは だいがくへ いきますね。なにか しつもんが ありますか。',
              romaji: 'A, gogo wa daigaku e ikimasu ne. Nanika shitsumon ga arimasu ka.',
              tts: 'あ、ごごは だいがくへ いきますね。なにか しつもんが ありますか。',
            },
            npcTranslation: {
              en: 'Oh, this afternoon we are going to the university. Do you have any questions?',
              es: 'Ah, esta tarde vamos a la universidad. ¿Tienes alguna pregunta?',
            },
            prompt: {
              en: 'Ask Haruka: "How do you get to the university?"',
              es: 'Pregúntale a Haruka: "¿Cómo se llega a la universidad?"',
            },
            tiles: [
              {
                id: 'daigaku',
                jp: { ruby: '大学[だいがく]', kana: 'だいがく', romaji: 'daigaku' },
                role: 'noun',
                gloss: { en: 'university', es: 'universidad' },
              },
              {
                id: 'made',
                jp: { ruby: 'まで', kana: 'まで', romaji: 'made' },
                role: 'particle',
                gloss: { en: 'as far as / to', es: 'hasta / a' },
              },
              {
                id: 'douyatte',
                jp: { ruby: 'どうやって', kana: 'どうやって', romaji: 'douyatte' },
                role: 'expr',
                gloss: { en: 'how (douyatte)', es: 'cómo (douyatte)' },
              },
              {
                id: 'dou',
                jp: { ruby: 'どう', kana: 'どう', romaji: 'dou' },
                role: 'expr',
                gloss: { en: 'how (dou)', es: 'qué tal (dou)' },
              },
              {
                id: 'dokode',
                jp: { ruby: 'どこで', kana: 'どこで', romaji: 'doko de' },
                role: 'expr',
                gloss: { en: 'where (doko de)', es: 'dónde (doko de)' },
              },
              {
                id: 'ikimasuka',
                jp: {
                  ruby: '行[い]きますか',
                  kana: 'いきますか',
                  romaji: 'ikimasu ka',
                },
                role: 'verb',
                gloss: { en: 'do you go?', es: '¿vas / se va?' },
              },
            ],
            acceptedTileSequences: [
              ['daigaku', 'made', 'douyatte', 'ikimasuka'],
              ['douyatte', 'daigaku', 'made', 'ikimasuka'],
            ],
            solution: {
              ruby: '大学[だいがく]まで どうやって 行[い]きますか。',
              kana: 'だいがくまで どうやって いきますか。',
              romaji: 'Daigaku made douyatte ikimasu ka.',
            },
            grammarNote: {
              en: 'Use どうやって to ask the way, method, or route ("How do you get to / make / use...?").',
              es: 'Usa どうやって para preguntar el método, modo o ruta ("¿Cómo se llega / cómo se hace / cómo se usa...?").',
            },
            mistakeHints: [
              {
                triggerTileId: 'dou',
                message: {
                  en: 'どう asks for impressions ("How is it?"). To ask the route or method ("How do you get there?"), use どうやって!',
                  es: 'どう pide opiniones ("¿Qué tal es?"). Para preguntar el camino o el método ("¿Cómo se llega?"), usa どうやって.',
                },
              },
              {
                triggerTileId: 'dokode',
                message: {
                  en: 'どこで asks "where." Choose どうやって to ask "how"!',
                  es: 'どこで pregunta "dónde". Elige どうやって para preguntar "cómo".',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ここから バスに 乗[の]って、大学前[だいがくまえ]で 降[お]りますよ！',
                kana: 'ここから バスに のって、だいがくまえで おりますよ！',
                romaji: 'Koko kara basu ni notte, Daigakumae de orimasu yo!',
                tts: 'ここから バスに のって、だいがくまえで おりますよ！',
              },
              translation: {
                en: 'You take a bus from here and get off at Daigakumae!',
                es: '¡Tomas el bus desde aquí y te bajas en Daigakumae!',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act16-1': {
        jp: {
          ruby: '電車[でんしゃ]の 乗[の]り換[か]えも もう 大丈夫[だいじょうぶ]ですね！さあ、行[い]きましょう。',
          kana: 'でんしゃの のりかえも もう だいじょうぶですね！さあ、いきましょう。',
          romaji:
            'Densha no norikae mo mou daijoubu desu ne! Saa, ikimashou.',
        },
        tr: {
          en: 'You have train transfers totally down now! Come on, let us head out.',
          es: '¡Ya dominas los transbordos en tren! Bueno, ¡vamos!',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp16-1',
        formula: 'V1(て形[けい])、V2(て形[けい])、V3',
        title: {
          en: 'Listing Actions in Sequence',
          es: 'Encadenar acciones en secuencia',
        },
        explanation: {
          en: 'Connect two or more actions in chronological order by putting all verbs except the last into the て-form. The final verb decides the tense (present/past) of the entire sentence.',
          es: 'Une dos o más acciones en orden cronológico poniendo todos los verbos menos el último en forma -te. El verbo final define el tiempo (presente o pasado) de toda la oración.',
        },
        example: {
          ruby: '朝[あさ] ジョギングを して、シャワーを 浴[あ]びて、会社[かいしゃ]へ 行[い]きます。',
          kana: 'あさ ジョギングを して、シャワーを あびて、かいしゃへ いきます。',
          romaji: 'Asa jogingu o shite, shawaa o abite, kaisha e ikimasu.',
        },
        exampleTranslation: {
          en: 'In the morning I jog, take a shower, and go to the office.',
          es: 'Por la mañana salgo a correr, me ducho y voy a la oficina.',
        },
      },
      {
        id: 'gp16-2',
        formula: 'V1(て形[けい]) + から、V2',
        title: {
          en: '"After Doing V1, Do V2"',
          es: '"Después de hacer V1, hacer V2"',
        },
        explanation: {
          en: 'Attach から to a て-form verb to emphasize that V2 happens only after V1 is finished. Do not confuse it with V-ますから ("because").',
          es: 'Agrega から a un verbo en forma -te para enfatizar que V2 ocurre justo después de terminar V1. No lo confundas con V-ますから ("porque").',
        },
        example: {
          ruby: '仕事[しごと]が 終[お]わってから、友[とも]だちと 食事[しょくじ]します。',
          kana: 'しごとが おわってから、ともだちと しょくじします。',
          romaji: 'Shigoto ga owatte kara, tomodachi to shokuji shimasu.',
        },
        exampleTranslation: {
          en: 'After work finishes, I will have a meal with a friend.',
          es: 'Después de terminar el trabajo, voy a comer con un amigo.',
        },
      },
      {
        id: 'gp16-3',
        formula: 'い形容詞[けいようし](くて) ／ な形容詞[けいようし]・N + で',
        title: {
          en: 'Connecting Adjectives & Nouns',
          es: 'Unir adjetivos y sustantivos',
        },
        explanation: {
          en: 'To join two descriptions in one sentence: い-adjectives change final い → くて (いい → よくて); な-adjectives and nouns simply add で (静かで / 学生で).',
          es: 'Para unir dos descripciones en una sola oración, los adjetivos -い cambian la い final por くて (いい → よくて), mientras que los adjetivos -な y los sustantivos solo agregan で (静かで / 学生で).',
        },
        example: {
          ruby: 'はるかさんは 若[わか]くて、親切[しんせつ]で、頭[あたま]が いいです。',
          kana: 'はるかさんは わかくて、しんせつで、あたまが いいです。',
          romaji: 'Haruka-san wa wakakute, shinsetsu de, atama ga ii desu.',
        },
        exampleTranslation: {
          en: 'Haruka is young, kind, and smart.',
          es: 'Haruka es joven, amable e inteligente.',
        },
      },
      {
        id: 'gp16-4',
        formula: 'N1 は N2 が 形容詞[けいようし] ／ どうやって',
        title: {
          en: 'Describing Features & Asking "How?"',
          es: 'Describir rasgos y preguntar "¿cómo?"',
        },
        explanation: {
          en: 'Use N1 は N2 が Adj to highlight a feature of N1 (東京は 人が 多いです; みかさんは 髪が 長いです). Use どうやって to ask the way or procedure to do something.',
          es: 'Usa N1 は N2 が Adj para describir un rasgo de N1 (東京は 人が 多いです; みかさんは 髪が 長いです). Usa どうやって para preguntar cómo llegar o cómo hacer algo.',
        },
        example: {
          ruby: 'みかさんは 髪[かみ]が 長[なが]いです。駅[えき]まで どうやって 行[い]きますか。',
          kana: 'みかさんは かみが ながいです。えきまで どうやって いきますか。',
          romaji: 'Mika-san wa kami ga nagai desu. Eki made douyatte ikimasu ka.',
        },
        exampleTranslation: {
          en: 'Mika has long hair. How do you get to the station?',
          es: 'Mika tiene el pelo largo. ¿Cómo se llega a la estación?',
        },
      },
    ],
    vocabList: [
      {
        id: 'v16-1',
        jp: { ruby: '乗[の]ります', kana: 'のります', romaji: 'norimasu', tts: 'のります' },
        meaning: { en: 'to ride / get on (a train/bus)', es: 'subir a (un tren / bus)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v16-2',
        jp: { ruby: '降[お]ります', kana: 'おります', romaji: 'orimasu', tts: 'おります' },
        meaning: { en: 'to get off (a train/bus)', es: 'bajar de (un tren / bus)' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v16-3',
        jp: {
          ruby: '乗[の]り換[か]えます',
          kana: 'のりかえます',
          romaji: 'norikaemasu',
        },
        meaning: { en: 'to transfer (trains/lines)', es: 'hacer transbordo' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v16-4',
        jp: { ruby: '浴[あ]びます', kana: 'あびます', romaji: 'abimasu' },
        meaning: { en: 'to take (a shower)', es: 'ducharse / bañarse' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v16-5',
        jp: { ruby: '入[い]れます', kana: 'いれます', romaji: 'iremasu' },
        meaning: { en: 'to put in / insert', es: 'meter / introducir' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v16-6',
        jp: { ruby: '出[だ]します', kana: 'だします', romaji: 'dashimasu' },
        meaning: { en: 'to take out / withdraw', es: 'sacar / retirar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v16-7',
        jp: { ruby: '押[お]します', kana: 'おします', romaji: 'oshimasu' },
        meaning: { en: 'to push / press', es: 'presionar / empujar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v16-8',
        jp: { ruby: '若[わか]い', kana: 'わかい', romaji: 'wakai' },
        meaning: { en: 'young', es: 'joven' },
        tag: { en: 'い-Adj', es: 'Adj-い' },
      },
      {
        id: 'v16-9',
        jp: { ruby: '長[なが]い', kana: 'ながい', romaji: 'nagai' },
        meaning: { en: 'long', es: 'largo' },
        tag: { en: 'い-Adj', es: 'Adj-い' },
      },
      {
        id: 'v16-10',
        jp: { ruby: '明[あか]るい', kana: 'あかるい', romaji: 'akarui' },
        meaning: { en: 'bright / cheerful', es: 'luminoso / alegre' },
        tag: { en: 'い-Adj', es: 'Adj-い' },
      },
      {
        id: 'v16-11',
        jp: {
          ruby: '背[せ]が 高[たか]い',
          kana: 'せが たかい',
          romaji: 'se ga takai',
        },
        meaning: { en: 'tall (person)', es: 'alto/a (estatura)' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
      {
        id: 'v16-12',
        jp: {
          ruby: '頭[あたま]が いい',
          kana: 'あたまが いい',
          romaji: 'atama ga ii',
        },
        meaning: { en: 'smart / clever', es: 'inteligente' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
      {
        id: 'v16-13',
        jp: { ruby: 'どうやって', kana: 'どうやって', romaji: 'douyatte' },
        meaning: { en: 'how / by what way', es: 'cómo / de qué manera' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
    ],
    completeTitle: {
      en: 'Chapter 16 Episode Complete!',
      es: '¡Episodio del capítulo 16 completado!',
    },
    completeBody: {
      en: 'You connected sequential steps (て / てから), combined adjectives (くて / で), described traits (N1 は N2 が Adj), and asked routes with どうやって at Sakura-machi Station.',
      es: 'Encadenaste acciones seguidas (て / てから), uniste adjetivos (くて / で), describiste rasgos (N1 は N2 が Adj) y preguntaste rutas con どうやって en la estación Sakura-machi.',
    },
  },

  // ===========================================================================
  // CHAPTER 17 · ない-FORM, OBLIGATIONS & DEADLINES
  // ===========================================================================
  {
    id: 17,
    unit: 'u4',
    title: {
      en: 'ない-Form, Obligations & Deadlines',
      es: 'Forma -nai, obligaciones y plazos',
    },
    grammarSummary: {
      en: 'Build the ない-form to express "please don\'t" (ないで ください), "must" (なければ なりません), "don\'t have to" (なくても いいです), topic fronting (N は), and deadlines (〜までに).',
      es: 'Usa la forma -nai para decir "por favor no..." (ないで ください), "tengo que" (なければ なりません) y "no hace falta" (なくても いいです), destacar temas con は y fijar plazos con 〜までに.',
    },
    keyPattern: 'V-ないで ください ・ V-なければ なりません ・ V-なくても いいです',
    sceneTint: 'rain',
    acts: [
      {
        id: 'act17-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：雨[あめ]の オフィスと しめきり',
          kana: 'だいいちまく：あめの オフィスと しめきり',
          romaji: 'Dai-ichimaku: Ame no ofisu to shimekiri',
          tts: 'だいいちまく、あめの オフィスと しめきり',
        },
        title: {
          en: 'Act 1 · Rainy Office & Deadlines',
          es: 'Acto 1 · Oficina bajo la lluvia y plazos',
        },
        timeOfDay: { en: 'Thursday · 4:15 PM', es: 'Jueves · 4:15 p. m.' },
        location: { en: 'Marunouchi Office · 2F', es: 'Oficina de Marunouchi · Piso 2' },
        characterId: 'haruka',
        backgroundUrl: '/art/scene-office-rain.jpg',
        introLine: {
          ruby: '外[そと]は 雨[あめ]が 降[ふ]っていますね。きょうは 大切[たいせつ]な レポートの しめきりを 確認[かくにん]しましょう！無理[むり]を しないで くださいね。',
          kana: 'そとは あめが ふっていますね。きょうは たいせつな レポートの しめきりを かくにんしましょう！むりを しないで くださいね。',
          romaji:
            'Soto wa ame ga futte imasu ne. Kyou wa taisetsu na repooto no shimekiri o kakunin shimashou! Muri o shinaide kudasai ne.',
          tts: '外は雨が降っていますね。今日は、大切なレポートの締め切りを確認しましょう！無理をしないでくださいね。',
        },
        introTranslation: {
          en: 'It is raining outside, isn’t it? Today let us check the important report deadlines — and please do not overwork yourself!',
          es: 'Está lloviendo afuera, ¿verdad? Hoy revisemos los plazos de los informes importantes, ¡y por favor no te exijas de más!',
        },
        stampTitle: {
          en: 'Rainy Office Checklist Stamp',
          es: 'Sello: lista de oficina',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard · Friday Deadline Cleared',
            es: 'Postal · Plazo del viernes cumplido',
          },
          jp: {
            ruby: 'きょうも 雨[あめ]が 降[ふ]っています。金曜日[きんようび]までに レポートを 出[だ]さなければ なりません。でも、あした 会社[かいしゃ]へ 来[こ]なくても いいです。傘[かさ]を 持[も]って、うちへ 帰[かえ]りました。',
            kana: 'きょうも あめが ふっています。きんようびまでに レポートを ださなければ なりません。でも、あした かいしゃへ こなくても いいです。かさを もって、うちへ かえりました。',
            romaji:
              'Kyou mo ame ga futte imasu. Kinyoubi made ni repooto o dasanakereba narimasen. Demo, ashita kaisha e konakute mo ii desu. Kasa o motte, uchi e kaerimashita.',
            tts: 'きょうも あめが ふっています。きんようびまでに レポートを ださなければ なりません。でも、あした かいしゃへ こなくても いいです。かさを もって、うちへ かえりました。',
          },
          translation: {
            en: 'It is raining today too. I have to hand in the report by Friday. Still, I do not have to come to the office tomorrow. I took my umbrella and headed home.',
            es: 'Hoy también está lloviendo. Tengo que entregar el informe a más tardar el viernes. Igual, mañana no hace falta venir a la oficina. Tomé mi paraguas y volví a casa.',
          },
        },
        hotspots: [
          {
            id: 'hs17-1',
            x: 74,
            y: 40,
            label: { en: 'Wall Calendar', es: 'Calendario de pared' },
            word: {
              ruby: '金曜日[きんようび]までに',
              kana: 'きんようびまでに',
              romaji: 'kinyoubi made ni',
            },
            example: {
              ruby: '金曜日[きんようび]までに レポートを 出[だ]さなければ なりません。',
              kana: 'きんようびまでに レポートを ださなければ なりません。',
              romaji: 'Kinyoubi made ni repooto o dasanakereba narimasen.',
            },
            exampleTranslation: {
              en: 'I must hand in the report by Friday.',
              es: 'Tengo que entregar el informe a más tardar el viernes.',
            },
            grammarTip: {
              en: 'までに marks a deadline ("by [time]"), while まで marks a continuous endpoint ("until [time]").',
              es: 'までに marca una fecha límite ("a más tardar / para el..."), mientras que まで indica duración continua ("hasta").',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Read Haruka’s sticky note on the office calendar carefully and pick the true statement:',
                es: 'Lee con atención la nota de Haruka en el calendario de la oficina y elige la afirmación correcta:',
              },
              promptJp: {
                ruby: 'レポートは 金曜日[きんようび]までに 出[だ]さなければ なりません。土曜日[どようび]は 来[こ]なくても いいです。',
                kana: 'レポートは きんようびまでに ださなければ なりません。どようびは こなくても いいです。',
                romaji:
                  'Repooto wa kinyoubi made ni dasanakereba narimasen. Doyoubi wa konakute mo ii desu.',
                tts: 'レポートは きんようびまでに ださなければ なりません。どようびは こなくても いいです。',
              },
              options: [
                {
                  id: 'p17-ok',
                  label: {
                    en: 'Report due by Friday; no need to come Saturday',
                    es: 'Informe para el viernes; no hace falta venir el sábado',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Exactly! 出さなければ なりません = must submit, and 来なくても いいです = don’t have to come.',
                    es: '¡Exacto! 出さなければ なりません = hay que entregar, y 来なくても いいです = no hace falta venir.',
                  },
                },
                {
                  id: 'p17-no-submit',
                  label: {
                    en: 'Do not submit the report before Friday',
                    es: 'No entregar el informe antes del viernes',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Look closely: 出さなければ なりません means "MUST submit" (obligation), not "don’t submit"!',
                    es: 'Fíjate bien: 出さなければ なりません significa "HAY QUE entregar" (obligación), no prohibición.',
                  },
                },
                {
                  id: 'p17-sat',
                  label: {
                    en: 'Everyone must come to work on Saturday',
                    es: 'Todos tienen que venir a trabajar el sábado',
                  },
                  isCorrect: false,
                  feedback: {
                    en: '来[こ]なくても いいです means "you do NOT have to come" — enjoy your weekend!',
                    es: '来[こ]なくても いいです significa "NO hace falta venir": ¡disfruta tu fin de semana!',
                  },
                },
              ],
              rewardStamp: {
                en: 'Deadline Master Stamp',
                es: 'Sello: dominio de plazos',
              },
            },
          },
          {
            id: 'hs17-2',
            x: 75,
            y: 74,
            label: { en: 'Desk & Report', es: 'Escritorio e informe' },
            word: {
              ruby: '忘[わす]れないで ください',
              kana: 'わすれないで ください',
              romaji: 'wasurenaide kudasai',
            },
            example: {
              ruby: '大切[たいせつ]な かぎを 忘[わす]れないで ください。',
              kana: 'たいせつな かぎを わすれないで ください。',
              romaji: 'Taisetsu na kagi o wasurenaide kudasai.',
            },
            exampleTranslation: {
              en: 'Please do not forget your important key.',
              es: 'Por favor, no olvides esa llave, que es muy importante.',
            },
            grammarTip: {
              en: '忘れます is Group II, so drop ます and attach ないで ください ("please don’t forget").',
              es: '忘れます es del grupo II, así que quitas ます y agregas ないで ください ("por favor no olvides").',
            },
          },
          {
            id: 'hs17-3',
            x: 38,
            y: 64,
            label: { en: 'Office Copier', es: 'Fotocopiadora' },
            word: {
              ruby: '残業[ざんぎょう]しなくても いいです',
              kana: 'ざんぎょうしなくても いいです',
              romaji: 'zangyou shinakute mo ii desu',
            },
            example: {
              ruby: 'きょうは 残業[ざんぎょう]しなくても いいです。',
              kana: 'きょうは ざんぎょうしなくても いいです。',
              romaji: 'Kyou wa zangyou shinakute mo ii desu.',
            },
            exampleTranslation: {
              en: 'You do not have to work overtime today.',
              es: 'Hoy no tienes que hacer horas extras.',
            },
            grammarTip: {
              en: 'Group III します verbs become しない → しなくても いいです ("don’t have to do...").',
              es: 'Los verbos del grupo III con します pasan a しない → しなくても いいです ("no hace falta hacer...").',
            },
          },
          {
            id: 'hs17-4',
            x: 18,
            y: 48,
            label: { en: 'Rainy Window', es: 'Ventana con lluvia' },
            word: {
              ruby: '持[も]って 行[い]きます',
              kana: 'もって いきます',
              romaji: 'motte ikimasu',
              tts: 'もって いきます',
            },
            example: {
              ruby: '雨[あめ]ですから、傘[かさ]を 持[も]って 行[い]かなければ なりません。',
              kana: 'あめですから、かさを もって いかなければ なりません。',
              romaji: 'Ame desu kara, kasa o motte ikanakereba narimasen.',
              tts: 'あめですから、かさを もって いかなければ なりません。',
            },
            exampleTranslation: {
              en: 'Because it is raining, I have to take an umbrella.',
              es: 'Como está lloviendo, tengo que llevar paraguas.',
            },
            grammarTip: {
              en: '持って 行きます (take along) vs. 持って 来ます (bring here). In ない-form: 行きます → 行かない → 行かなければ なりません.',
              es: '持って 行きます (llevar consigo) frente a 持って 来ます (traer). En la forma -nai: 行きます → 行かない → 行かなければ なりません.',
            },
          },
        ],
        challenges: [
          {
            id: 'c17-1',
            chapter: 17,
            grammarTag: {
              en: 'V-ないで ください · Group II',
              es: 'V-ないで ください · Grupo II',
            },
            npcLine: {
              ruby: 'もう 帰[かえ]りますね。外[そと]は まだ 雨[あめ]が 降[ふ]っていますよ！',
              kana: 'もう かえりますね。そとは まだ あめが ふっていますよ！',
              romaji: 'Mou kaerimasu ne. Soto wa mada ame ga futte imasu yo!',
              tts: 'もう かえりますね。そとは まだ あめが ふっていますよ！',
            },
            npcTranslation: {
              en: 'Heading home already? It is still raining outside!',
              es: '¿Ya te vas? ¡Todavía sigue lloviendo afuera!',
            },
            prompt: {
              en: 'Remind politely: "Please do not forget your umbrella."',
              es: 'Recuérdalo amablemente: "Por favor, no olvides el paraguas."',
            },
            tiles: [
              {
                id: 'kasa',
                jp: { ruby: '傘[かさ]', kana: 'かさ', romaji: 'kasa', tts: 'かさ' },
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
                id: 'wasurenaide',
                jp: {
                  ruby: '忘[わす]れないで',
                  kana: 'わすれないで',
                  romaji: 'wasurenaide',
                },
                role: 'verb',
                gloss: { en: 'not forget (wasurenaide)', es: 'no olvidar (wasurenaide)' },
              },
              {
                id: 'wasurenakute',
                jp: {
                  ruby: '忘[わす]れなくて',
                  kana: 'わすれなくて',
                  romaji: 'wasurenakute',
                },
                role: 'verb',
                gloss: { en: 'not forget (wasurenakute)', es: 'no olvidar (wasurenakute)' },
              },
              {
                id: 'wasuranaide',
                jp: {
                  ruby: '忘[わす]らないで',
                  kana: 'わすらないで',
                  romaji: 'wasuranaide',
                },
                role: 'verb',
                gloss: { en: 'not forget (wasuranaide)', es: 'no olvidar (wasuranaide)' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'desire',
                gloss: { en: 'please', es: 'por favor' },
              },
            ],
            acceptedTileSequences: [['kasa', 'o', 'wasurenaide', 'kudasai']],
            solution: {
              ruby: '傘[かさ]を 忘[わす]れないで ください。',
              kana: 'かさを わすれないで ください。',
              romaji: 'Kasa o wasurenaide kudasai.',
              tts: 'かさを わすれないで ください。',
            },
            grammarNote: {
              en: 'To politely ask someone NOT to do something, use V(ない-form) + で ください. 忘れます (Group II) → 忘れない + で ください.',
              es: 'Para pedir amablemente que alguien NO haga algo, usa la forma -nai + で ください. 忘れます (grupo II) → 忘れない + で ください.',
            },
            mistakeHints: [
              {
                triggerTileId: 'wasurenakute',
                message: {
                  en: 'With ください, always use ないで (never なくて): 忘れないで ください!',
                  es: 'Antes de ください, usa siempre ないで (nunca なくて): 忘れないで ください.',
                },
              },
              {
                triggerTileId: 'wasuranaide',
                message: {
                  en: '忘れます is a Group II verb — just drop ます and add ないで: 忘れないで ください!',
                  es: '忘れます es un verbo del grupo II: solo quita ます y agrega ないで (忘れないで ください).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'あっ、ありがとう！危[あぶ]ない、机[つくえ]の 下[した]に ありました。',
                kana: 'あっ、ありがとう！あぶない、つくえの したに ありました。',
                romaji: 'A, arigatou! Abunai, tsukue no shita ni arimashita.',
                tts: 'あっ、ありがとう！あぶない、つくえの したに ありました。',
              },
              translation: {
                en: 'Oh, thank you! Close call — it was under the desk.',
                es: '¡Uy, gracias! Casi me lo olvido, estaba debajo del escritorio.',
              },
            },
          },
          {
            id: 'c17-2',
            chapter: 17,
            grammarTag: {
              en: 'Time までに · V-なければ なりません',
              es: 'Plazo までに · V-なければ なりません',
            },
            npcLine: {
              ruby: 'すみません、この レポートは いつまでに 出[だ]しますか。',
              kana: 'すみません、この レポートは いつまでに だしますか。',
              romaji: 'Sumimasen, kono repooto wa itsu made ni dashimasu ka.',
            },
            npcTranslation: {
              en: 'Excuse me, by when do we hand in this report?',
              es: 'Disculpa, ¿para cuándo hay que entregar este informe?',
            },
            prompt: {
              en: 'Tell Haruka: "We have to hand in the report by Friday."',
              es: 'Dile a Haruka: "Tenemos que entregar el informe a más tardar el viernes."',
            },
            tiles: [
              {
                id: 'kinyoubi',
                jp: {
                  ruby: '金曜日[きんようび]',
                  kana: 'きんようび',
                  romaji: 'kinyoubi',
                },
                role: 'time',
                gloss: { en: 'Friday', es: 'viernes' },
              },
              {
                id: 'madeni',
                jp: { ruby: 'までに', kana: 'までに', romaji: 'made ni' },
                role: 'particle',
                gloss: { en: 'by (made ni)', es: 'a más tardar (made ni)' },
              },
              {
                id: 'made',
                jp: { ruby: 'まで', kana: 'まで', romaji: 'made' },
                role: 'particle',
                gloss: { en: 'until (made)', es: 'hasta (made)' },
              },
              {
                id: 'repooto',
                jp: { ruby: 'レポートを', kana: 'レポートを', romaji: 'repooto o' },
                role: 'noun',
                gloss: { en: 'report (+ o)', es: 'informe (+ o)' },
              },
              {
                id: 'dasanakereba',
                jp: {
                  ruby: '出[だ]さなければ',
                  kana: 'ださなければ',
                  romaji: 'dasanakereba',
                },
                role: 'verb',
                gloss: { en: 'hand in (dasanakereba)', es: 'entregar (dasanakereba)' },
              },
              {
                id: 'dashinakereba',
                jp: {
                  ruby: '出[だ]しなければ',
                  kana: 'だしなければ',
                  romaji: 'dashinakereba',
                },
                role: 'verb',
                gloss: { en: 'hand in (dashinakereba)', es: 'entregar (dashinakereba)' },
              },
              {
                id: 'narimasen',
                jp: {
                  ruby: 'なりません',
                  kana: 'なりません',
                  romaji: 'narimasen',
                },
                role: 'desire',
                gloss: { en: 'must (narimasen)', es: 'deber (narimasen)' },
              },
            ],
            acceptedTileSequences: [
              ['kinyoubi', 'madeni', 'repooto', 'dasanakereba', 'narimasen'],
              ['repooto', 'kinyoubi', 'madeni', 'dasanakereba', 'narimasen'],
            ],
            solution: {
              ruby: '金曜日[きんようび]までに レポートを 出[だ]さなければ なりません。',
              kana: 'きんようびまでに レポートを ださなければ なりません。',
              romaji: 'Kinyoubi made ni repooto o dasanakereba narimasen.',
            },
            grammarNote: {
              en: 'Use [Time] までに for a deadline ("by Friday") and V(ない-stem) + なければ なりません for obligation ("must"). Group I 出します changes し → さ: 出さない → 出さなければ なりません.',
              es: 'Usa [Tiempo] までに para plazos límite ("para el viernes") y la forma -nai sin la い final + ければ なりません para obligación ("hay que"). En el grupo I, 出します cambia し → さ: 出さない → 出さなければ なりません.',
            },
            mistakeHints: [
              {
                triggerTileId: 'made',
                message: {
                  en: 'まで means "continuously until." For a deadline ("by Friday"), add に: 金曜日までに!',
                  es: 'まで significa "continuamente hasta". Para una fecha límite ("a más tardar el viernes"), agrega に: 金曜日までに.',
                },
              },
              {
                triggerTileId: 'dashinakereba',
                message: {
                  en: '出します is a Group I verb! Shift the い-row sound し to the あ-row sound さ: 出さない → 出さなければ なりません.',
                  es: '出します es del grupo I: cambia la sílaba し a la fila あ (さ) para formar 出さない → 出さなければ なりません.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わかりました！きょうの 午後[ごご]、いっしょに 確認[かくにん]しましょうね。',
                kana: 'わかりました！きょうの ごご、いっしょに かくにんしましょうね。',
                romaji: 'Wakarimashita! Kyou no gogo, issho ni kakunin shimashou ne.',
              },
              translation: {
                en: 'Got it! Let us review it together this afternoon.',
                es: '¡Entendido! Revisémoslo juntos esta tarde.',
              },
            },
          },
          {
            id: 'c17-3',
            chapter: 17,
            grammarTag: {
              en: 'V-なければ なりません · Group I (い→わ)',
              es: 'V-なければ なりません · Grupo I (い→わ)',
            },
            npcLine: {
              ruby: 'あ、この 電気[でんき]の お金[かね]は もう 払[はら]いましたか。',
              kana: 'あ、この でんきの おかねは もう はらいましたか。',
              romaji: 'A, kono denki no okane wa mou haraimashita ka.',
            },
            npcTranslation: {
              en: 'Oh, have you already paid the electricity bill?',
              es: 'Ah, ¿ya pagaste la cuenta de la luz?',
            },
            prompt: {
              en: 'Tell Haruka: "I have to pay the money today."',
              es: 'Dile a Haruka: "Hoy tengo que pagar el dinero."',
            },
            tiles: [
              {
                id: 'kyou',
                jp: { ruby: 'きょう', kana: 'きょう', romaji: 'kyou' },
                role: 'time',
                gloss: { en: 'today', es: 'hoy' },
              },
              {
                id: 'okane',
                jp: { ruby: 'お金[かね]', kana: 'おかね', romaji: 'okane' },
                role: 'noun',
                gloss: { en: 'money', es: 'dinero' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'harawanakereba',
                jp: {
                  ruby: '払[はら]わなければ',
                  kana: 'はらわなければ',
                  romaji: 'harawanakereba',
                },
                role: 'verb',
                gloss: { en: 'pay (harawanakereba)', es: 'pagar (harawanakereba)' },
              },
              {
                id: 'haraanakereba',
                jp: {
                  ruby: '払[はら]あなければ',
                  kana: 'はらあなければ',
                  romaji: 'haraanakereba',
                },
                role: 'verb',
                gloss: { en: 'pay (haraanakereba)', es: 'pagar (haraanakereba)' },
              },
              {
                id: 'harainakereba',
                jp: {
                  ruby: '払[はら]いなければ',
                  kana: 'はらいなければ',
                  romaji: 'harainakereba',
                },
                role: 'verb',
                gloss: { en: 'pay (harainakereba)', es: 'pagar (harainakereba)' },
              },
              {
                id: 'narimasen',
                jp: {
                  ruby: 'なりません',
                  kana: 'なりません',
                  romaji: 'narimasen',
                },
                role: 'desire',
                gloss: { en: 'must (narimasen)', es: 'deber (narimasen)' },
              },
            ],
            acceptedTileSequences: [
              ['kyou', 'okane', 'o', 'harawanakereba', 'narimasen'],
              ['okane', 'o', 'kyou', 'harawanakereba', 'narimasen'],
            ],
            solution: {
              ruby: 'きょう お金[かね]を 払[はら]わなければ なりません。',
              kana: 'きょう おかねを はらわなければ なりません。',
              romaji: 'Kyou okane o harawanakereba narimasen.',
            },
            grammarNote: {
              en: 'Special Group I rule: verbs ending in い before ます change い → わ (NOT あ!) in the ない-form: 払います → 払わない → 払わなければ なりません.',
              es: 'Regla clave del grupo I: los verbos terminados en い antes de ます cambian い → わ (¡NO あ!) en la forma -nai (払います → 払わない → 払わなければ なりません).',
            },
            mistakeHints: [
              {
                triggerTileId: 'haraanakereba',
                message: {
                  en: 'Watch the い → わ rule! Group I verbs ending in い shift to わ, never あ: 払わない → 払わなければ なりません.',
                  es: '¡Ojo con la regla い → わ! Los verbos del grupo I en い cambian a わ, nunca a あ: 払わない → 払わなければ なりません.',
                },
              },
              {
                triggerTileId: 'harainakereba',
                message: {
                  en: '払います is Group I, so い shifts to わ before ない: 払わなければ なりません!',
                  es: '払います es del grupo I, así que い cambia a わ antes de ない: 払わなければ なりません.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'コンビニでも いいですよ！帰[かえ]りに いっしょに 行[い]きましょうか。',
                kana: 'コンビニでも いいですよ！かえりに いっしょに いきましょうか。',
                romaji: 'Konbini demo ii desu yo! Kaeri ni issho ni ikimashou ka.',
              },
              translation: {
                en: 'A convenience store is fine too! Shall we go together on the way back?',
                es: '¡También se puede pagar en una tienda de conveniencia! ¿Vamos juntos a la vuelta?',
              },
            },
          },
          {
            id: 'c17-4',
            chapter: 17,
            grammarTag: {
              en: 'V-なくても いいです · Group III Irregular',
              es: 'V-なくても いいです · Grupo III irregular',
            },
            npcLine: {
              ruby: 'あしたは 休日[きゅうじつ]ですね。あしたも 会社[かいしゃ]へ 来[き]ますか。',
              kana: 'あしたは きゅうじつですね。あしたも かいしゃへ きますか。',
              romaji: 'Ashita wa kyuujitsu desu ne. Ashita mo kaisha e kimasu ka.',
              tts: 'あしたは きゅうじつですね。あしたも かいしゃへ きますか。',
            },
            npcTranslation: {
              en: 'Tomorrow is a holiday, right? Are you coming to the office tomorrow too?',
              es: 'Mañana es feriado, ¿verdad? ¿También vienes a la oficina mañana?',
            },
            prompt: {
              en: 'Reassure Haruka: "You do not have to come to the office tomorrow."',
              es: 'Tranquiliza a Haruka: "Mañana no hace falta venir a la oficina."',
            },
            tiles: [
              {
                id: 'ashita',
                jp: { ruby: 'あした', kana: 'あした', romaji: 'ashita' },
                role: 'time',
                gloss: { en: 'tomorrow', es: 'mañana' },
              },
              {
                id: 'kaishae',
                jp: {
                  ruby: '会社[かいしゃ]へ',
                  kana: 'かいしゃへ',
                  romaji: 'kaisha e',
                },
                role: 'noun',
                gloss: { en: 'to the office', es: 'a la oficina' },
              },
              {
                id: 'konakutemo',
                jp: {
                  ruby: '来[こ]なくても',
                  kana: 'こなくても',
                  romaji: 'konakute mo',
                  tts: 'こなくても',
                },
                role: 'verb',
                gloss: { en: 'not come (konakute mo)', es: 'no venir (konakute mo)' },
              },
              {
                id: 'kinakutemo',
                jp: {
                  ruby: '来[き]なくても',
                  kana: 'きなくても',
                  romaji: 'kinakute mo',
                  tts: 'きなくても',
                },
                role: 'verb',
                gloss: { en: 'not come (kinakute mo)', es: 'no venir (kinakute mo)' },
              },
              {
                id: 'konaide',
                jp: {
                  ruby: '来[こ]ないで',
                  kana: 'こないで',
                  romaji: 'konaide',
                  tts: 'こないで',
                },
                role: 'verb',
                gloss: { en: 'not come (konaide)', es: 'no venir (konaide)' },
              },
              {
                id: 'iidesu',
                jp: { ruby: 'いいです', kana: 'いいです', romaji: 'ii desu' },
                role: 'desire',
                gloss: { en: 'it is fine', es: 'está bien' },
              },
            ],
            acceptedTileSequences: [['ashita', 'kaishae', 'konakutemo', 'iidesu']],
            solution: {
              ruby: 'あした 会社[かいしゃ]へ 来[こ]なくても いいです。',
              kana: 'あした かいしゃへ こなくても いいです。',
              romaji: 'Ashita kaisha e konakute mo ii desu.',
              tts: 'あした かいしゃへ こなくても いいです。',
            },
            grammarNote: {
              en: 'V(ない-stem) + なくても いいです means "do not have to." Watch the Group III irregular reading: 来[き]ます → 来[こ]ない → 来[こ]なくても いいです!',
              es: 'La forma -nai sin la い final + くても いいです significa "no hace falta / no tienes que". ¡Ojo con el verbo irregular del grupo III! 来[き]ます → 来[こ]ない → 来[こ]なくても いいです.',
            },
            mistakeHints: [
              {
                triggerTileId: 'kinakutemo',
                message: {
                  en: 'Careful with the irregular Group III verb! 来[き]ます changes its reading to こ in ない-form: 来[こ]ない → 来[こ]なくても いいです!',
                  es: '¡Ojo con el verbo irregular del grupo III! 来[き]ます cambia su lectura a こ en la forma -nai: 来[こ]ない → 来[こ]なくても いいです.',
                },
              },
              {
                triggerTileId: 'konaide',
                message: {
                  en: '来ないで pairs with ください ("please don’t come"). For "you don’t have to come," use 来なくても いいです!',
                  es: '来ないで va con ください ("por favor no vengas"). Para "no hace falta que vengas", usa 来なくても いいです.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、うれしいです！うちで ゆっくり 休[やす]みますね。',
                kana: 'わあ、うれしいです！うちで ゆっくり やすみますね。',
                romaji: 'Waa, ureshii desu! Uchi de yukkuri yasumimasu ne.',
              },
              translation: {
                en: 'Yay, I am so glad! I will relax at home.',
                es: '¡Qué alegría! Voy a descansar tranquila en casa.',
              },
            },
          },
          {
            id: 'c17-5',
            chapter: 17,
            grammarTag: {
              en: 'N を → は · Topic Contrast',
              es: 'N を → は · Contraste de tema',
            },
            npcLine: {
              ruby: 'あ、この 荷物[にもつ]は ここに 置[お]きましょうか。',
              kana: 'あ、この にもつは ここに おきましょうか。',
              romaji: 'A, kono nimotsu wa koko ni okimashou ka.',
            },
            npcTranslation: {
              en: 'Oh, shall I put this luggage here?',
              es: 'Ah, ¿pongo este equipaje aquí?',
            },
            prompt: {
              en: 'Highlight the topic with は: "As for the luggage, please do not put it here."',
              es: 'Destaca el tema con は: "En cuanto al equipaje, por favor no lo pongas aquí."',
            },
            tiles: [
              {
                id: 'nimotsu',
                jp: { ruby: '荷物[にもつ]', kana: 'にもつ', romaji: 'nimotsu' },
                role: 'noun',
                gloss: { en: 'luggage / bag', es: 'equipaje / bulto' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'kokoni',
                jp: { ruby: 'ここに', kana: 'ここに', romaji: 'koko ni' },
                role: 'expr',
                gloss: { en: 'here (spot)', es: 'aquí (lugar)' },
              },
              {
                id: 'okanaide',
                jp: {
                  ruby: '置[お]かないで',
                  kana: 'おかないで',
                  romaji: 'okanaide',
                },
                role: 'verb',
                gloss: { en: 'not put (okanaide)', es: 'no poner (okanaide)' },
              },
              {
                id: 'okinaide',
                jp: {
                  ruby: '置[お]きないで',
                  kana: 'おきないで',
                  romaji: 'okinaide',
                },
                role: 'verb',
                gloss: { en: 'not put (okinaide)', es: 'no poner (okinaide)' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'desire',
                gloss: { en: 'please', es: 'por favor' },
              },
            ],
            acceptedTileSequences: [['nimotsu', 'wa', 'kokoni', 'okanaide', 'kudasai']],
            solution: {
              ruby: '荷物[にもつ]は ここに 置[お]かないで ください。',
              kana: 'にもつは ここに おかないで ください。',
              romaji: 'Nimotsu wa koko ni okanaide kudasai.',
            },
            grammarNote: {
              en: 'When fronting the direct object as the topic, particle は replaces を: 荷物は ここに 置かないで ください. And Group I 置きます changes き → か (置かない)!',
              es: 'Al poner el objeto directo al inicio como tema, la partícula は reemplaza a を: 荷物は ここに 置かないで ください. Además, en el grupo I, 置きます cambia き → か (置かない).',
            },
            mistakeHints: [
              {
                triggerTileId: 'o',
                message: {
                  en: 'When highlighting 荷物 at the start as the topic ("As for the luggage..."), replace を with は: 荷物は ここに!',
                  es: 'Al destacar 荷物 al principio como tema ("En cuanto al equipaje..."), reemplaza を por は: 荷物は ここに.',
                },
              },
              {
                triggerTileId: 'okinaide',
                message: {
                  en: '置きます is a Group I verb — shift き to か before ないで: 置かないで ください!',
                  es: '置きます es del grupo I: cambia き por か antes de ないで (置かないで ください).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'あっ、すみません！あちらの 棚[たな]の 上[うえ]に 置[お]きますね。',
                kana: 'あっ、すみません！あちらの たなの うえに おきますね。',
                romaji: 'A, sumimasen! Achira no tana no ue ni okimasu ne.',
              },
              translation: {
                en: 'Oh, sorry! I will put it up on that shelf over there.',
                es: '¡Uy, perdón! Lo dejo allá arriba, en ese estante.',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act17-1': {
        jp: {
          ruby: 'レポートも 終[お]わりましたね！おつかれさまでした。傘[かさ]を 忘[わす]れないで くださいね！',
          kana: 'レポートも おわりましたね！おつかれさまでした。かさを わすれないで くださいね！',
          romaji:
            'Repooto mo owarimashita ne! Otsukaresama deshita. Kasa o wasurenaide kudasai ne!',
          tts: 'レポートも おわりましたね！おつかれさまでした。かさを わすれないで くださいね！',
        },
        tr: {
          en: 'The report is finished too! Great work today. Please do not forget your umbrella!',
          es: '¡Ya terminamos el informe también! Excelente trabajo hoy. ¡Por favor, no olvides tu paraguas!',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp17-1',
        formula: 'V(ます形[けい]) → V(ない形[けい])',
        title: {
          en: 'Building the ない-Form (Groups I, II & III)',
          es: 'Cómo construir la forma -nai (grupos I, II y III)',
        },
        explanation: {
          en: 'Group I: shift the い-row syllable before ます to its あ-row partner + ない (書きます → 書かない, 出します → 出さない); special case い → わ (払います → 払わない). Group II: drop ます + ない (忘れます → 忘れない). Group III: します → しない, 来[き]ます → 来[こ]ない.',
          es: 'Grupo I: cambia la sílaba de la fila い antes de ます a su equivalente en la fila あ + ない (書きます → 書かない, 出します → 出さない); caso especial い → わ (払います → 払わない). Grupo II: quita ます + ない (忘れます → 忘れない). Grupo III: します → しない, 来[き]ます → 来[こ]ない.',
        },
        example: {
          ruby: '払[はら]います → 払[はら]わない ／ 忘[わす]れます → 忘[わす]れない ／ 来[き]ます → 来[こ]ない',
          kana: 'はらいます → はらわない ／ わすれます → わすれない ／ きます → こない',
          romaji: 'haraimasu → harawanai / wasuremasu → wasurenai / kimasu → konai',
          tts: 'はらいます、はらわない。わすれます、わすれない。きます、こない。',
        },
        exampleTranslation: {
          en: 'pay → harawanai / forget → wasurenai / come → konai',
          es: 'pagar → harawanai / olvidar → wasurenai / venir → konai',
        },
      },
      {
        id: 'gp17-2',
        formula: 'V(ない形[けい]) + で ください',
        title: {
          en: 'Polite Negative Requests ("Please Don’t...")',
          es: 'Pedidos negativos amables ("por favor no...")',
        },
        explanation: {
          en: 'Attach で ください to the ない-form to ask someone politely not to do something. Softer and more everyday than ては いけません.',
          es: 'Une で ください a la forma -nai para pedir con cortesía que alguien no haga algo. Es más suave y cotidiano que ては いけません.',
        },
        example: {
          ruby: '心配[しんぱい]しないで ください。すぐ 戻[もど]ります。',
          kana: 'しんぱいしないで ください。すぐ もどります。',
          romaji: 'Shinpai shinaide kudasai. Sugu modorimasu.',
        },
        exampleTranslation: {
          en: 'Please do not worry. I will be right back.',
          es: 'Por favor, no te preocupes. Vuelvo enseguida.',
        },
      },
      {
        id: 'gp17-3',
        formula: 'V(ない形[けい]) + なければ なりません ／ なくても いいです',
        title: {
          en: 'Obligation ("Must") vs. No Obligation ("Don’t Have To")',
          es: 'Obligación ("tener que") vs. falta de obligación ("no hace falta")',
        },
        explanation: {
          en: 'Drop the final い of the ない-form and attach ければ なりません for "must / have to" (出さなければ なりません), or attach くても いいです for "don’t have to" (来なくても いいです).',
          es: 'Quita la い final de la forma -nai y agrega ければ なりません para "tener que / deber" (出さなければ なりません), o くても いいです para "no hace falta" (来なくても いいです).',
        },
        example: {
          ruby: '薬[くすり]を 飲[の]まなければ なりませんが、きょうは 残業[ざんぎょう]しなくても いいです。',
          kana: 'くすりを のまなければ なりませんが、きょうは ざんぎょうしなくても いいです。',
          romaji:
            'Kusuri o nomanakereba narimasen ga, kyou wa zangyou shinakute mo ii desu.',
        },
        exampleTranslation: {
          en: 'I have to take my medicine, but I do not have to work overtime today.',
          es: 'Tengo que tomar el medicamento, pero hoy no hace falta hacer horas extras.',
        },
      },
      {
        id: 'gp17-4',
        formula: 'N は 〜 ／ 時間[じかん] までに',
        title: {
          en: 'Topic Fronting (を → は) & Deadlines (までに)',
          es: 'Destacar el tema (を → は) y plazos (までに)',
        },
        explanation: {
          en: 'Bring a direct object to the front as the topic by replacing を with は (荷物は ここに 置かないで ください). Mark a hard deadline with までに (金曜日までに).',
          es: 'Coloca un objeto directo al principio como tema reemplazando を por は (荷物は ここに 置かないで ください). Marca un plazo límite con までに (金曜日までに).',
        },
        example: {
          ruby: '本[ほん]は 土曜日[どようび]までに 返[かえ]さなければ なりません。',
          kana: 'ほんは どようびまでに かえさなければ なりません。',
          romaji: 'Hon wa doyoubi made ni kaesanakereba narimasen.',
        },
        exampleTranslation: {
          en: 'As for the book, I must return it by Saturday.',
          es: 'En cuanto al libro, tengo que devolverlo a más tardar el sábado.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v17-1',
        jp: { ruby: '覚[おぼ]えます', kana: 'おぼえます', romaji: 'oboemasu' },
        meaning: { en: 'to memorize', es: 'memorizar / recordar' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v17-2',
        jp: { ruby: '忘[わす]れます', kana: 'わすれます', romaji: 'wasuremasu' },
        meaning: { en: 'to forget', es: 'olvidar' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v17-3',
        jp: { ruby: 'なくします', kana: 'なくします', romaji: 'nakushimasu' },
        meaning: { en: 'to lose (an item)', es: 'perder (un objeto)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v17-4',
        jp: { ruby: '出[だ]します', kana: 'だします', romaji: 'dashimasu' },
        meaning: { en: 'to hand in / submit', es: 'entregar (un informe / trabajo)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v17-5',
        jp: { ruby: '払[はら]います', kana: 'はらいます', romaji: 'haraimasu' },
        meaning: { en: 'to pay', es: 'pagar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v17-6',
        jp: { ruby: '返[かえ]します', kana: 'かえします', romaji: 'kaeshimasu' },
        meaning: { en: 'to return / give back', es: 'devolver' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v17-7',
        jp: { ruby: '出[で]かけます', kana: 'でかけます', romaji: 'dekakemasu' },
        meaning: { en: 'to go out', es: 'salir (de casa)' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v17-8',
        jp: { ruby: '脱[ぬ]ぎます', kana: 'ぬぎます', romaji: 'nugimasu' },
        meaning: { en: 'to take off (shoes / clothes)', es: 'sacarse / quitarse (zapatos / ropa)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v17-9',
        jp: {
          ruby: '持[も]って 行[い]きます',
          kana: 'もって いきます',
          romaji: 'motte ikimasu',
          tts: 'もって いきます',
        },
        meaning: { en: 'to take along', es: 'llevar consigo' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v17-10',
        jp: {
          ruby: '心配[しんぱい]します',
          kana: 'しんぱいします',
          romaji: 'shinpai shimasu',
        },
        meaning: { en: 'to worry', es: 'preocuparse' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v17-11',
        jp: {
          ruby: '残業[ざんぎょう]します',
          kana: 'ざんぎょうします',
          romaji: 'zangyou shimasu',
        },
        meaning: { en: 'to work overtime', es: 'hacer horas extras' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v17-12',
        jp: { ruby: '大切[たいせつ]', kana: 'たいせつ', romaji: 'taisetsu' },
        meaning: { en: 'important / precious', es: 'importante / valioso' },
        tag: { en: 'な-Adj', es: 'Adj-な' },
      },
      {
        id: 'v17-13',
        jp: { ruby: '大丈夫[だいじょうぶ]', kana: 'だいじょうぶ', romaji: 'daijoubu' },
        meaning: { en: 'all right / fine', es: 'bien / sin problema' },
        tag: { en: 'な-Adj', es: 'Adj-な' },
      },
      {
        id: 'v17-14',
        jp: { ruby: 'レポート', kana: 'レポート', romaji: 'repooto' },
        meaning: { en: 'report', es: 'informe / reporte' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
    ],
    completeTitle: {
      en: 'Chapter 17 Episode Complete!',
      es: '¡Episodio del capítulo 17 completado!',
    },
    completeBody: {
      en: 'You mastered the ない-form across all three verb groups, polite negative requests (ないで ください), obligations (なければ なりません), optional tasks (なくても いいです), and までに deadlines.',
      es: 'Dominaste la forma -nai en los tres grupos verbales, pedidos negativos (ないで ください), obligaciones (なければ なりません), tareas opcionales (なくても いいです) y plazos con までに.',
    },
  },

  // ===========================================================================
  // CHAPTER 18 · DICTIONARY FORM, ABILITY & HOBBIES
  // ===========================================================================
  {
    id: 18,
    unit: 'u4',
    title: {
      en: 'Dictionary Form, Abilities & Hobbies',
      es: 'Forma diccionario, habilidades y pasatiempos',
    },
    grammarSummary: {
      en: 'Use the dictionary form to express abilities (V ことが できます / N が できます), share hobbies (趣味は V ことです), sequence time with まえに, and add nuance with なかなか and ぜひ.',
      es: 'Usa la forma diccionario para expresar habilidades (V ことが できます / N が できます), contar pasatiempos (趣味は V ことです), ubicar acciones con まえに y matizar con なかなか y ぜひ.',
    },
    keyPattern: 'V-辞書形[じしょけい] ことが できます ・ 趣味[しゅみ]は〜ことです ・ 〜まえに',
    sceneTint: 'warm',
    acts: [
      {
        id: 'act18-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：東京[とうきょう]の アパート',
          kana: 'だいいちまく：とうきょうの アパート',
          romaji: 'Dai-ichimaku: Toukyou no apaato',
          tts: 'だいいちまく、とうきょうの アパート',
        },
        title: {
          en: 'Act 1 · Golden Afternoon in a Tokyo Apartment',
          es: 'Acto 1 · Tarde dorada en el departamento de Tokio',
        },
        timeOfDay: { en: 'Sunday · 4:30 PM', es: 'Domingo · 4:30 p. m.' },
        location: { en: 'Tatami Apartment · Tokyo', es: 'Departamento con tatami · Tokio' },
        characterId: 'kenji',
        backgroundUrl: '/art/scene-apartment.jpg',
        introLine: {
          ruby: 'わあ、とても いい 部屋[へや]ですね！本[ほん]や 日記[にっき]が たくさん ありますね。趣味[しゅみ]の ことを ぜひ 教[おし]えて ください！',
          kana: 'わあ、とても いい へやですね！ほんや にっきが たくさん ありますね。しゅみの ことを ぜひ おしえて ください！',
          romaji:
            'Waa, totemo ii heya desu ne! Hon ya nikki ga takusan arimasu ne. Shumi no koto o zehi oshiete kudasai!',
        },
        introTranslation: {
          en: 'Whoa, what a cozy room! You have lots of books and diaries here. By all means, tell me about your hobbies!',
          es: '¡Qué cuarto tan acogedor! Tienes muchísimos libros y diarios. ¡Por favor, cuéntame cuáles son tus pasatiempos!',
        },
        stampTitle: {
          en: 'Tokyo Tatami Room Stamp',
          es: 'Sello: cuarto de tatami',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard · Hobbies & Evening Tea',
            es: 'Postal · Pasatiempos y té de la tarde',
          },
          jp: {
            ruby: 'きょう けんじさんが わたしの アパートへ 来[き]ました。わたしの 趣味[しゅみ]は 写真[しゃしん]を 撮[と]る ことです。少[すこ]し 漢字[かんじ]を 読[よ]む ことが できます。寝[ね]る まえに、毎日[まいにち] 日記[にっき]を 書[か]きます。今度[こんど] ぜひ けんじさんの カフェへ 行[い]きたいです。',
            kana: 'きょう けんじさんが わたしの アパートへ きました。わたしの しゅみは しゃしんを とる ことです。すこし かんじを よむ ことが できます。ねる まえに、まいにち にっきを かきます。こんど ぜひ けんじさんの カフェへ いきたいです。',
            romaji:
              'Kyou Kenji-san ga watashi no apaato e kimashita. Watashi no shumi wa shashin o toru koto desu. Sukoshi kanji o yomu koto ga dekimasu. Neru mae ni, mainichi nikki o kakimasu. Kondo zehi Kenji-san no kafe e ikitai desu.',
            tts: 'きょう けんじさんが わたしの アパートへ きました。わたしの しゅみは しゃしんを とる ことです。すこし かんじを よむ ことが できます。ねる まえに、まいにち にっきを かきます。こんど ぜひ けんじさんの カフェへ いきたいです。',
          },
          translation: {
            en: 'Kenji visited my apartment today. My hobby is taking photos, and I can read a bit of kanji. Before going to bed, I write in my diary every day. Next time I definitely want to visit Kenji’s café.',
            es: 'Hoy Kenji vino de visita a mi departamento. Mi pasatiempo es sacar fotos y puedo leer un poco de kanji. Antes de dormir, escribo en mi diario todos los días. La próxima vez sin falta quiero ir al café de Kenji.',
          },
        },
        hotspots: [
          {
            id: 'hs18-1',
            x: 20,
            y: 58,
            label: { en: 'Wooden Bookshelf', es: 'Estantería de madera' },
            word: {
              ruby: '集[あつ]めます',
              kana: 'あつめます',
              romaji: 'atsumemasu',
            },
            example: {
              ruby: 'わたしの 趣味[しゅみ]は 古[ふる]い 本[ほん]を 集[あつ]める ことです。',
              kana: 'わたしの しゅみは ふるい ほんを あつめる ことです。',
              romaji: 'Watashi no shumi wa furui hon o atsumeru koto desu.',
            },
            exampleTranslation: {
              en: 'My hobby is collecting old books.',
              es: 'Mi pasatiempo es coleccionar libros antiguos.',
            },
            grammarTip: {
              en: '集めます (Group II) becomes Dictionary Form 集める before ことです to turn the verb into a hobby noun phrase.',
              es: '集めます (grupo II) pasa a forma diccionario (集める) antes de ことです para expresar el pasatiempo como sustantivo.',
            },
          },
          {
            id: 'hs18-2',
            x: 48,
            y: 76,
            label: { en: 'Low Table & Diary', es: 'Mesa baja y diario' },
            word: {
              ruby: '日記[にっき]',
              kana: 'にっき',
              romaji: 'nikki',
            },
            example: {
              ruby: '寝[ね]る まえに、毎日[まいにち] 日記[にっき]を 書[か]きます。',
              kana: 'ねる まえに、まいにち にっきを かきます。',
              romaji: 'Neru mae ni, mainichi nikki o kakimasu.',
            },
            exampleTranslation: {
              en: 'Before going to bed, I write in my diary every day.',
              es: 'Antes de acostarme, escribo en mi diario todos los días.',
            },
            grammarTip: {
              en: 'Verbs before まえに ALWAYS stay in Dictionary Form (even when the main sentence is in the past!): 寝る まえに.',
              es: 'Los verbos antes de まえに SIEMPRE van en forma diccionario (¡aunque la oración principal esté en pasado!): 寝る まえに.',
            },
          },
          {
            id: 'hs18-3',
            x: 86,
            y: 55,
            label: { en: 'Laptop & Study Desk', es: 'Computadora y escritorio' },
            word: {
              ruby: '予約[よやく]します',
              kana: 'よやくします',
              romaji: 'yoyaku shimasu',
            },
            example: {
              ruby: 'パソコンで ホテルを 予約[よやく]する ことが できます。',
              kana: 'パソコンで ホテルを よやくする ことが できます。',
              romaji: 'Pasokon de hoteru o yoyaku suru koto ga dekimasu.',
            },
            exampleTranslation: {
              en: 'You can reserve a hotel on a computer.',
              es: 'Se puede reservar un hotel desde la computadora.',
            },
            grammarTip: {
              en: 'Group III します verbs become する in Dictionary Form: 予約します → 予約する ことが できます.',
              es: 'Los verbos del grupo III con します pasan a する en forma diccionario: 予約します → 予約する ことが できます.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Kenji quizzes you at the study desk! Which sentence correctly says "I can play the piano"?',
                es: '¡Kenji te pone a prueba en el escritorio! ¿Qué oración dice correctamente "Sé tocar el piano"?',
              },
              promptJp: {
                ruby: 'ピアノを …… ことが できます。',
                kana: 'ピアノを …… ことが できます。',
                romaji: 'Piano o ... koto ga dekimasu.',
              },
              options: [
                {
                  id: 'p18-ok',
                  label: {
                    en: 'Use Dictionary Form 弾く',
                    es: 'Usar forma diccionario 弾く',
                  },
                  jp: {
                    ruby: 'ピアノを 弾[ひ]く ことが できます。',
                    kana: 'ピアノを ひく ことが できます。',
                    romaji: 'Piano o hiku koto ga dekimasu.',
                    tts: 'ピアノを ひく ことが できます。',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Bravo! 弾きます (Group I, き → く) becomes 弾く right before ことが できます!',
                    es: '¡Bravo! 弾きます (grupo I, き → く) cambia a 弾く justo antes de ことが できます.',
                  },
                },
                {
                  id: 'p18-masu',
                  label: {
                    en: 'Keep ます-form 弾きます',
                    es: 'Dejar la forma -masu 弾きます',
                  },
                  jp: {
                    ruby: 'ピアノを 弾[ひ]きます ことが できます。',
                    kana: 'ピアノを ひきます ことが できます。',
                    romaji: 'Piano o hikimasu koto ga dekimasu.',
                    tts: 'ピアノを ひきます ことが できます。',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Never use ます before ことが できます! Shift 弾きます → Dictionary Form 弾く.',
                    es: 'Nunca uses ます antes de ことが できます. Cambia 弾きます → forma diccionario 弾く.',
                  },
                },
                {
                  id: 'p18-te',
                  label: {
                    en: 'Use て-form 弾いて',
                    es: 'Usar la forma -te 弾いて',
                  },
                  jp: {
                    ruby: 'ピアノを 弾[ひ]いて ことが できます。',
                    kana: 'ピアノを ひいて ことが できます。',
                    romaji: 'Piano o hiite koto ga dekimasu.',
                    tts: 'ピアノを ひいて ことが できます。',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'ことが できます takes the Dictionary Form (弾く), not the て-form (弾いて)!',
                    es: 'ことが できます lleva la forma diccionario (弾く), no la forma -te (弾いて).',
                  },
                },
              ],
              rewardStamp: {
                en: 'Dictionary Form Stamp',
                es: 'Sello: forma diccionario',
              },
            },
          },
          {
            id: 'hs18-4',
            x: 91,
            y: 36,
            label: { en: 'Wall Calendar', es: 'Calendario de pared' },
            word: {
              ruby: '1年[いちねん]まえに',
              kana: 'いちねんまえに',
              romaji: 'ichinen mae ni',
              tts: 'いちねん まえに',
            },
            example: {
              ruby: '1年[いちねん]まえに 東京[とうきょう]へ 来[き]ました。',
              kana: 'いちねんまえに とうきょうへ きました。',
              romaji: 'Ichinen mae ni Toukyou e kimashita.',
              tts: 'いちねん まえに とうきょうへ きました。',
            },
            exampleTranslation: {
              en: 'I came to Tokyo one year ago.',
              es: 'Vine a Tokio hace un año.',
            },
            grammarTip: {
              en: 'Attach まえに directly to a time duration with NO の (1年まえに = 1 year ago), while regular nouns take の (食事の まえに = before a meal)!',
              es: 'Une まえに directo a un período de tiempo SIN の (1年まえに = hace un año), mientras que los sustantivos comunes sí llevan の (食事の まえに = antes de comer).',
            },
          },
        ],
        challenges: [
          {
            id: 'c18-1',
            chapter: 18,
            grammarTag: {
              en: 'V-辞書形[じしょけい] ことが できます · Ability',
              es: 'V-辞書形[じしょけい] ことが できます · Habilidad',
            },
            npcLine: {
              ruby: '日本語[にほんご]の 本[ほん]が たくさん ありますね！漢字[かんじ]も 読[よ]みますか。',
              kana: 'にほんごの ほんが たくさん ありますね！かんじも よみますか。',
              romaji: 'Nihongo no hon ga takusan arimasu ne! Kanji mo yomimasu ka.',
              tts: 'にほんごの ほんが たくさん ありますね！かんじも よみますか。',
            },
            npcTranslation: {
              en: 'You have so many Japanese books! Do you read kanji too?',
              es: '¡Tienes muchísimos libros en japonés! ¿También lees kanji?',
            },
            prompt: {
              en: 'Tell Kenji: "I can read kanji."',
              es: 'Dile a Kenji: "Puedo leer kanji."',
            },
            tiles: [
              {
                id: 'kanji',
                jp: { ruby: '漢字[かんじ]', kana: 'かんじ', romaji: 'kanji' },
                role: 'noun',
                gloss: { en: 'kanji', es: 'kanji' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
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
                id: 'yonde',
                jp: { ruby: '読[よ]んで', kana: 'よんで', romaji: 'yonde' },
                role: 'verb',
                gloss: { en: 'read (yonde)', es: 'leer (yonde)' },
              },
              {
                id: 'kotoga',
                jp: { ruby: 'ことが', kana: 'ことが', romaji: 'koto ga' },
                role: 'particle',
                gloss: { en: 'nominalizer + ga', es: 'nominalizador + ga' },
              },
              {
                id: 'dekimasu',
                jp: { ruby: 'できます', kana: 'できます', romaji: 'dekimasu' },
                role: 'desire',
                gloss: { en: 'can / be able to', es: 'poder / saber hacer' },
              },
            ],
            acceptedTileSequences: [['kanji', 'o', 'yomu', 'kotoga', 'dekimasu']],
            solution: {
              ruby: '漢字[かんじ]を 読[よ]む ことが できます。',
              kana: 'かんじを よむ ことが できます。',
              romaji: 'Kanji o yomu koto ga dekimasu.',
            },
            grammarNote: {
              en: 'Express ability with V(Dictionary Form) + ことが できます. Group I 読みます shifts み → む: 読む ことが できます.',
              es: 'Expresa habilidad con V (forma diccionario) + ことが できます. En el grupo I, 読みます cambia み → む: 読む ことが できます.',
            },
            mistakeHints: [
              {
                triggerTileId: 'yomimasu',
                message: {
                  en: 'Convert 読みます to Dictionary Form before ことが できます: 読む ことが できます!',
                  es: 'Cambia 読みます a forma diccionario antes de ことが できます: 読む ことが できます.',
                },
              },
              {
                triggerTileId: 'yonde',
                message: {
                  en: 'Use the Dictionary Form (読む), not the て-form (読んで), before ことが できます!',
                  es: 'Usa la forma diccionario (読む), no la forma -te (読んで), antes de ことが できます.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'すごいですね！毎日[まいにち] 勉強[べんきょう]して いますね。',
                kana: 'すごいですね！まいにち べんきょうして いますね。',
                romaji: 'Sugoi desu ne! Mainichi benkyou shite imasu ne.',
              },
              translation: {
                en: 'That is awesome! You really study every day.',
                es: '¡Qué increíble! Se nota que estudias todos los días.',
              },
            },
          },
          {
            id: 'c18-2',
            chapter: 18,
            grammarTag: {
              en: 'N が できます · Ability with Noun',
              es: 'N が できます · Habilidad con sustantivo',
            },
            npcLine: {
              ruby: '今度[こんど] 車[くるま]で 海[うみ]へ 行[い]きましょうか。車[くるま]が ありますか。',
              kana: 'こんど くるまで うみへ いきましょうか。くるまが ありますか。',
              romaji: 'Kondo kuruma de umi e ikimashou ka. Kuruma ga arimasu ka.',
            },
            npcTranslation: {
              en: 'Shall we drive to the beach sometime? Do you have a car?',
              es: '¿Vamos algún día en auto a la playa? ¿Tienes auto?',
            },
            prompt: {
              en: 'Tell Kenji using a noun: "Yes, I can drive."',
              es: 'Dile a Kenji usando un sustantivo: "Sí, sé manejar."',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい、', kana: 'はい、', romaji: 'hai,' },
                role: 'expr',
                gloss: { en: 'yes,', es: 'sí,' },
              },
              {
                id: 'unten',
                jp: { ruby: '運転[うんてん]', kana: 'うんてん', romaji: 'unten' },
                role: 'noun',
                gloss: { en: 'driving', es: 'manejar / manejo' },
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
                id: 'kotoga',
                jp: { ruby: 'ことが', kana: 'ことが', romaji: 'koto ga' },
                role: 'particle',
                gloss: { en: 'nominalizer + ga', es: 'nominalizador + ga' },
              },
              {
                id: 'dekimasu',
                jp: { ruby: 'できます', kana: 'できます', romaji: 'dekimasu' },
                role: 'desire',
                gloss: { en: 'can / be able to', es: 'poder / saber hacer' },
              },
            ],
            acceptedTileSequences: [['hai', 'unten', 'ga', 'dekimasu']],
            solution: {
              ruby: 'はい、運転[うんてん]が できます。',
              kana: 'はい、うんてんが できます。',
              romaji: 'Hai, unten ga dekimasu.',
            },
            grammarNote: {
              en: 'With an action or skill noun (運転, 料理, 日本語, ピアノ), use N が できます directly — no こと needed!',
              es: 'Con un sustantivo de actividad o habilidad (運転, 料理, 日本語, ピアノ), usa N が できます directamente, sin necesidad de こと.',
            },
            mistakeHints: [
              {
                triggerTileId: 'o',
                message: {
                  en: 'できます always marks what you can do with particle が, never を: 運転が できます!',
                  es: 'できます siempre marca lo que sabes hacer con la partícula が, nunca con を: 運転が できます.',
                },
              },
              {
                triggerTileId: 'kotoga',
                message: {
                  en: '運転 is already a noun, so drop こと and attach が directly: 運転が できます!',
                  es: '運転 ya es un sustantivo, así que no agregues こと y une が directamente: 運転が できます.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'おお、すごい！ぜひ 今度[こんど] ドライブに 行[い]きましょう！',
                kana: 'おお、すごい！ぜひ こんど ドライブに いきましょう！',
                romaji: 'Oo, sugoi! Zehi kondo doraibu ni ikimashou!',
              },
              translation: {
                en: 'Oh, awesome! By all means, let us go for a drive next time!',
                es: '¡Qué genial! ¡La próxima salgamos a pasear en auto sin falta!',
              },
            },
          },
          {
            id: 'c18-3',
            chapter: 18,
            grammarTag: {
              en: '趣味[しゅみ]は V-辞書形[じしょけい] ことです · Hobbies',
              es: '趣味[しゅみ]は V-辞書形[じしょけい] ことです · Pasatiempos',
            },
            npcLine: {
              ruby: '棚[たな]に すてきな 写真[しゃしん]が たくさん ありますね！趣味[しゅみ]は 何[なん]ですか。',
              kana: 'たなに すてきな しゃしんが たくさん ありますね！しゅみは なんですか。',
              romaji:
                'Tana ni suteki na shashin ga takusan arimasu ne! Shumi wa nan desu ka.',
              tts: 'たなに すてきな しゃしんが たくさん ありますね！しゅみは なんですか。',
            },
            npcTranslation: {
              en: 'You have so many lovely photos on the shelf! What is your hobby?',
              es: '¡Tienes tantas fotos lindas en el estante! ¿Cuál es tu pasatiempo?',
            },
            prompt: {
              en: 'Tell Kenji: "My hobby is taking photos."',
              es: 'Cuéntale a Kenji: "Mi pasatiempo es sacar fotos."',
            },
            tiles: [
              {
                id: 'watashino',
                jp: { ruby: 'わたしの', kana: 'わたしの', romaji: 'watashi no' },
                role: 'noun',
                gloss: { en: 'my', es: 'mi' },
              },
              {
                id: 'shumiwa',
                jp: { ruby: '趣味[しゅみ]は', kana: 'しゅみは', romaji: 'shumi wa' },
                role: 'noun',
                gloss: { en: 'hobby (+ wa)', es: 'pasatiempo (+ wa)' },
              },
              {
                id: 'shashino',
                jp: {
                  ruby: '写真[しゃしん]を',
                  kana: 'しゃしんを',
                  romaji: 'shashin o',
                },
                role: 'noun',
                gloss: { en: 'photos (+ o)', es: 'fotos (+ o)' },
              },
              {
                id: 'toru',
                jp: { ruby: '撮[と]る', kana: 'とる', romaji: 'toru' },
                role: 'verb',
                gloss: { en: 'take photo (toru)', es: 'sacar foto (toru)' },
              },
              {
                id: 'torimasu',
                jp: { ruby: '撮[と]ります', kana: 'とります', romaji: 'torimasu' },
                role: 'verb',
                gloss: { en: 'take photo (torimasu)', es: 'sacar foto (torimasu)' },
              },
              {
                id: 'kotodesu',
                jp: { ruby: 'ことです', kana: 'ことです', romaji: 'koto desu' },
                role: 'desire',
                gloss: { en: 'is (doing...) [koto desu]', es: 'es (hacer...) [koto desu]' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is [desu]', es: 'es [desu]' },
              },
            ],
            acceptedTileSequences: [
              ['watashino', 'shumiwa', 'shashino', 'toru', 'kotodesu'],
              ['shumiwa', 'shashino', 'toru', 'kotodesu'],
            ],
            solution: {
              ruby: 'わたしの 趣味[しゅみ]は 写真[しゃしん]を 撮[と]る ことです。',
              kana: 'わたしの しゅみは しゃしんを とる ことです。',
              romaji: 'Watashi no shumi wa shashin o toru koto desu.',
            },
            grammarNote: {
              en: 'Describe a hobby with an action using 趣味は + V(Dictionary Form) + ことです: 撮ります → 撮る ことです.',
              es: 'Describe un pasatiempo con un verbo usando 趣味は + V (forma diccionario) + ことです: 撮ります → 撮る ことです.',
            },
            mistakeHints: [
              {
                triggerTileId: 'torimasu',
                message: {
                  en: 'Before ことです, convert 撮ります (Group I, り → る) into Dictionary Form: 撮る ことです!',
                  es: 'Antes de ことです, cambia 撮ります (grupo I, り → る) a forma diccionario: 撮る ことです.',
                },
              },
              {
                triggerTileId: 'desu',
                message: {
                  en: 'You cannot attach です directly to a verb! Use ことです to turn 写真を撮る into a noun phrase: 撮る ことです.',
                  es: 'No puedes poner です directamente después de un verbo; agrega ことです para sustantivarlo (撮る ことです).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いい 趣味[しゅみ]ですね！みかさんと 話[はなし]が 合[あ]いますね。',
                kana: 'いい しゅみですね！みかさんと はなしが あいますね。',
                romaji: 'Ii shumi desu ne! Mika-san to hanashi ga aimasu ne.',
              },
              translation: {
                en: 'What a great hobby! You and Mika have a lot to talk about.',
                es: '¡Qué lindo pasatiempo! Seguro que con Mika tienen mucho de qué hablar.',
              },
            },
          },
          {
            id: 'c18-4',
            chapter: 18,
            grammarTag: {
              en: 'V-辞書形[じしょけい] まえに · Before Doing',
              es: 'V-辞書形[じしょけい] まえに · Antes de hacer',
            },
            npcLine: {
              ruby: 'テーブルの 上[うえ]に ノートが ありますね。毎日[まいにち]、いつ 日記[にっき]を 書[か]きますか。',
              kana: 'テーブルの うえに ノートが ありますね。まいにち、いつ にっきを かきますか。',
              romaji:
                'Teeburu no ue ni nooto ga arimasu ne. Mainichi, itsu nikki o kakimasu ka.',
            },
            npcTranslation: {
              en: 'There is a notebook on the table. When do you write your diary each day?',
              es: 'Hay un cuaderno sobre la mesa. ¿Cuándo escribes en tu diario todos los días?',
            },
            prompt: {
              en: 'Answer Kenji: "Before going to bed, I write my diary."',
              es: 'Respóndele a Kenji: "Antes de acostarme, escribo en mi diario."',
            },
            tiles: [
              {
                id: 'neru',
                jp: { ruby: '寝[ね]る', kana: 'ねる', romaji: 'neru' },
                role: 'verb',
                gloss: { en: 'sleep (neru)', es: 'dormir (neru)' },
              },
              {
                id: 'nemasu',
                jp: { ruby: '寝[ね]ます', kana: 'ねます', romaji: 'nemasu' },
                role: 'verb',
                gloss: { en: 'sleep (nemasu)', es: 'dormir (nemasu)' },
              },
              {
                id: 'nete',
                jp: { ruby: '寝[ね]て', kana: 'ねて', romaji: 'nete' },
                role: 'verb',
                gloss: { en: 'sleep (nete)', es: 'dormir (nete)' },
              },
              {
                id: 'maeni',
                jp: { ruby: 'まえに、', kana: 'まえに、', romaji: 'mae ni,' },
                role: 'time',
                gloss: { en: 'before (mae ni)', es: 'antes de (mae ni)' },
              },
              {
                id: 'nomaeni',
                jp: { ruby: 'の まえに、', kana: 'の まえに、', romaji: 'no mae ni,' },
                role: 'time',
                gloss: { en: 'before (no mae ni)', es: 'antes de (no mae ni)' },
              },
              {
                id: 'nikkio',
                jp: { ruby: '日記[にっき]を', kana: 'にっきを', romaji: 'nikki o' },
                role: 'noun',
                gloss: { en: 'diary (+ o)', es: 'diario (+ o)' },
              },
              {
                id: 'kakimasu',
                jp: { ruby: '書[か]きます', kana: 'かきます', romaji: 'kakimasu' },
                role: 'verb',
                gloss: { en: 'write', es: 'escribir' },
              },
            ],
            acceptedTileSequences: [['neru', 'maeni', 'nikkio', 'kakimasu']],
            solution: {
              ruby: '寝[ね]る まえに、日記[にっき]を 書[か]きます。',
              kana: 'ねる まえに、にっきを かきます。',
              romaji: 'Neru mae ni, nikki o kakimasu.',
            },
            grammarNote: {
              en: 'To say "before doing V," attach まえに directly to the Dictionary Form (with NO の): 寝ます (Group II) → 寝る まえに. (Use の まえに only after nouns like 食事の まえに!)',
              es: 'Para decir "antes de hacer V", une まえに directamente a la forma diccionario (SIN の): 寝ます (grupo II) → 寝る まえに. (Usa の まえに solo después de sustantivos, como 食事の まえに).',
            },
            mistakeHints: [
              {
                triggerTileId: 'nemasu',
                message: {
                  en: 'Before まえに, switch the verb to Dictionary Form: 寝ます (Group II) → 寝る まえに!',
                  es: 'Antes de まえに, cambia el verbo a forma diccionario: 寝ます (grupo II) → 寝る まえに.',
                },
              },
              {
                triggerTileId: 'nete',
                message: {
                  en: 'て-form goes with から ("after"), while まえに ("before") takes Dictionary Form: 寝る まえに!',
                  es: 'La forma -te va con から ("después"), pero まえに ("antes") usa la forma diccionario: 寝る まえに.',
                },
              },
              {
                triggerTileId: 'nomaeni',
                message: {
                  en: 'Only nouns take の before まえに (食事の まえに). After a verb, connect まえに directly: 寝る まえに!',
                  es: 'Solo los sustantivos llevan の antes de まえに (食事の まえに). Después de un verbo, va directo: 寝る まえに.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '毎日[まいにち] 日本語[にほんご]で 書[か]いていますか。すてきな 習慣[しゅうかん]ですね！',
                kana: 'まいにち にほんごで かいていますか。すてきな しゅうかんですね！',
                romaji:
                  'Mainichi Nihongo de kaite imasu ka. Suteki na shuukan desu ne!',
                tts: 'まいにち にほんごで かいていますか。すてきな しゅうかんですね！',
              },
              translation: {
                en: 'Do you write it in Japanese every day? What a wonderful habit!',
                es: '¿Lo escribes en japonés todos los días? ¡Qué excelente hábito!',
              },
            },
          },
          {
            id: 'c18-5',
            chapter: 18,
            grammarTag: {
              en: 'なかなか + Negative · Not Easily',
              es: 'なかなか + Negación · No fácilmente',
            },
            npcLine: {
              ruby: '日本語[にほんご]の 勉強[べんきょう]は どうですか。漢字[かんじ]は 大丈夫[だいじょうぶ]ですか。',
              kana: 'にほんごの べんきょうは どうですか。かんじは だいじょうぶですか。',
              romaji: 'Nihongo no benkyou wa dou desu ka. Kanji wa daijoubu desu ka.',
              tts: 'にほんごの べんきょうは どうですか。かんじは だいじょうぶですか。',
            },
            npcTranslation: {
              en: 'How is your Japanese study going? Are you doing okay with kanji?',
              es: '¿Cómo va tu estudio de japonés? ¿Cómo te va con los kanji?',
            },
            prompt: {
              en: 'Answer honestly using なかなか: "I cannot easily memorize kanji."',
              es: 'Responde con sinceridad usando なかなか: "Me cuesta memorizar los kanji (no logro memorizarlos fácilmente)."',
            },
            tiles: [
              {
                id: 'nakanaka',
                jp: { ruby: 'なかなか', kana: 'なかなか', romaji: 'nakanaka' },
                role: 'expr',
                gloss: { en: 'not easily (+ neg)', es: 'no fácilmente (+ neg)' },
              },
              {
                id: 'kanjio',
                jp: { ruby: '漢字[かんじ]を', kana: 'かんじを', romaji: 'kanji o' },
                role: 'noun',
                gloss: { en: 'kanji (+ o)', es: 'kanji (+ o)' },
              },
              {
                id: 'oboeru',
                jp: { ruby: '覚[おぼ]える', kana: 'おぼえる', romaji: 'oboeru' },
                role: 'verb',
                gloss: { en: 'memorize (oboeru)', es: 'memorizar (oboeru)' },
              },
              {
                id: 'oboemasu',
                jp: { ruby: '覚[おぼ]えます', kana: 'おぼえます', romaji: 'oboemasu' },
                role: 'verb',
                gloss: { en: 'memorize (oboemasu)', es: 'memorizar (oboemasu)' },
              },
              {
                id: 'kotoga',
                jp: { ruby: 'ことが', kana: 'ことが', romaji: 'koto ga' },
                role: 'particle',
                gloss: { en: 'nominalizer + ga', es: 'nominalizador + ga' },
              },
              {
                id: 'dekimasen',
                jp: { ruby: 'できません', kana: 'できません', romaji: 'dekimasen' },
                role: 'desire',
                gloss: { en: 'cannot', es: 'no poder' },
              },
              {
                id: 'dekimasu',
                jp: { ruby: 'できます', kana: 'できます', romaji: 'dekimasu' },
                role: 'desire',
                gloss: { en: 'can', es: 'poder' },
              },
            ],
            acceptedTileSequences: [
              ['nakanaka', 'kanjio', 'oboeru', 'kotoga', 'dekimasen'],
              ['kanjio', 'nakanaka', 'oboeru', 'kotoga', 'dekimasen'],
            ],
            solution: {
              ruby: 'なかなか 漢字[かんじ]を 覚[おぼ]える ことが できません。',
              kana: 'なかなか かんじを おぼえる ことが できません。',
              romaji: 'Nakanaka kanji o oboeru koto ga dekimasen.',
            },
            grammarNote: {
              en: 'なかなか + negative verb expresses "not easily / not as quickly as hoped." Pair it with ことが できません and Dictionary Form 覚える (Group II)!',
              es: 'なかなか + verbo negativo expresa que algo "no se logra fácilmente / cuesta". Combínalo con ことが できません y la forma diccionario 覚える (grupo II).',
            },
            mistakeHints: [
              {
                triggerTileId: 'dekimasu',
                message: {
                  en: 'In this pattern, なかなか ALWAYS pairs with a NEGATIVE verb: なかなか … できません!',
                  es: 'En esta estructura, なかなか SIEMPRE va con un verbo NEGATIVO: なかなか … できません.',
                },
              },
              {
                triggerTileId: 'oboemasu',
                message: {
                  en: '覚えます (Group II) must switch to Dictionary Form 覚える before ことが できません!',
                  es: '覚えます (grupo II) debe pasar a forma diccionario (覚える) antes de ことが できません.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '大丈夫[だいじょうぶ]ですよ！今度[こんど] ぜひ わたしの カフェで いっしょに 勉強[べんきょう]しましょう！',
                kana: 'だいじょうぶですよ！こんど ぜひ わたしの カフェで いっしょに べんきょうしましょう！',
                romaji:
                  'Daijoubu desu yo! Kondo zehi watashi no kafe de issho ni benkyou shimashou!',
              },
              translation: {
                en: 'No worries! Next time, by all means let us study together at my café!',
                es: '¡No te preocupes! La próxima vez, sin falta estudiemos juntos en mi cafetería.',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act18-1': {
        jp: {
          ruby: 'きょうは とても 楽[たの]しかったです！今度[こんど] ぜひ わたしの 店[みせ]へ 遊[あそ]びに 来[き]て ください。',
          kana: 'きょうは とても たのしかったです！こんど ぜひ わたしの みせへ あそびに きて ください。',
          romaji:
            'Kyou wa totemo tanoshikatta desu! Kondo zehi watashi no mise e asobi ni kite kudasai.',
          tts: 'きょうは とても たのしかったです！こんど ぜひ わたしの みせへ あそびに きて ください。',
        },
        tr: {
          en: 'Today was so much fun! Next time, by all means please come visit my shop.',
          es: '¡Hoy la pasé increíble! La próxima vez ven sin falta a visitarme a mi local.',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp18-1',
        formula: 'V(ます形[けい]) → V(辞書形[じしょけい])',
        title: {
          en: 'Building the Dictionary Form (Groups I, II & III)',
          es: 'Cómo construir la forma diccionario (grupos I, II y III)',
        },
        explanation: {
          en: 'Group I: shift the い-row syllable before ます to its う-row partner (読みます → 読む, 弾きます → 弾く, 撮ります → 撮る). Group II: drop ます + る (覚えます → 覚える, 寝ます → 寝る). Group III: します → する, 来[き]ます → 来[く]る.',
          es: 'Grupo I: cambia la sílaba de la fila い antes de ます a su equivalente de la fila う (読みます → 読む, 弾きます → 弾く, 撮ります → 撮る). Grupo II: quita ます + る (覚えます → 覚える, 寝ます → 寝る). Grupo III: します → する, 来[き]ます → 来[く]る.',
        },
        example: {
          ruby: '弾[ひ]きます → 弾[ひ]く ／ 寝[ね]ます → 寝[ね]る ／ 来[き]ます → 来[く]る',
          kana: 'ひきます → ひく ／ ねます → ねる ／ きます → くる',
          romaji: 'hikimasu → hiku / nemasu → neru / kimasu → kuru',
          tts: 'ひきます、ひく。ねます、ねる。きます、くる。',
        },
        exampleTranslation: {
          en: 'play → hiku / sleep → neru / come → kuru',
          es: 'tocar → hiku / dormir → neru / venir → kuru',
        },
      },
      {
        id: 'gp18-2',
        formula: 'V(辞書形[じしょけい]) ことが できます ／ N が できます',
        title: {
          en: 'Expressing Ability & Possibility ("Can Do")',
          es: 'Expresar habilidad y posibilidad ("poder / saber hacer")',
        },
        explanation: {
          en: 'Nominalize a verb with ことが to express skill or possibility (漢字を 読む ことが できます). When using an activity noun directly (運転, 料理, ピアノ), skip こと and say N が できます.',
          es: 'Sustantiva un verbo con ことが para expresar habilidad o posibilidad (漢字を 読む ことが できます). Si usas un sustantivo directo (運転, 料理, ピアノ), omite こと y di N が できます.',
        },
        example: {
          ruby: 'ピアノを 弾[ひ]く ことが できます。料理[りょうり]も できます。',
          kana: 'ピアノを ひく ことが できます。りょうりも できます。',
          romaji: 'Piano o hiku koto ga dekimasu. Ryouri mo dekimasu.',
          tts: 'ピアノを ひく ことが できます。りょうりも できます。',
        },
        exampleTranslation: {
          en: 'I can play the piano. I can cook too.',
          es: 'Sé tocar el piano. También sé cocinar.',
        },
      },
      {
        id: 'gp18-3',
        formula: '趣味[しゅみ]は V(辞書形[じしょけい]) ことです',
        title: {
          en: 'Talking About Your Hobbies',
          es: 'Hablar de tus pasatiempos',
        },
        explanation: {
          en: 'Share an active hobby with 趣味は + V(Dictionary Form) + ことです ("My hobby is doing..."). For a single noun hobby, simply say 趣味は 映画です.',
          es: 'Comparte un pasatiempo con verbo usando 趣味は + V (forma diccionario) + ことです ("Mi pasatiempo es..."). Si es un solo sustantivo, basta con decir 趣味は 映画です.',
        },
        example: {
          ruby: 'わたしの 趣味[しゅみ]は 古[ふる]い カメラを 集[あつ]める ことです。',
          kana: 'わたしの しゅみは ふるい カメラを あつめる ことです。',
          romaji: 'Watashi no shumi wa furui kamera o atsumeru koto desu.',
        },
        exampleTranslation: {
          en: 'My hobby is collecting vintage cameras.',
          es: 'Mi pasatiempo es coleccionar cámaras antiguas.',
        },
      },
      {
        id: 'gp18-4',
        formula: 'V(辞書形[じしょけい]) ／ N の ／ 期間[きかん] + まえに ・ なかなか ・ ぜひ',
        title: {
          en: '"Before / Ago" (まえに) & Nuance Adverbs',
          es: '"Antes / hace" (まえに) y adverbios clave',
        },
        explanation: {
          en: 'Use まえに after a Dictionary Form verb (寝る まえに), after N + の (食事の まえに), or directly after a duration with NO の (1年まえに). Pair なかなか with a negative ("not easily"), and use ぜひ ("by all means") with desires or invitations.',
          es: 'Usa まえに tras verbo en forma diccionario (寝る まえに), tras N + の (食事の まえに) o directo tras una duración SIN の (1年まえに). Usa なかなか con negativo ("no fácilmente") y ぜひ ("sin falta / con mucho gusto") con deseos o invitaciones.',
        },
        example: {
          ruby: '食事[しょくじ]の まえに 手[て]を 洗[あら]います。ぜひ また 来[き]て ください！',
          kana: 'しょくじの まえに てを あらいます。ぜひ また きて ください！',
          romaji: 'Shokuji no mae ni te o araimasu. Zehi mata kite kudasai!',
          tts: 'しょくじの まえに てを あらいます。ぜひ また きて ください！',
        },
        exampleTranslation: {
          en: 'I wash my hands before meals. By all means, please come again!',
          es: 'Me lavo las manos antes de comer. ¡Por favor, vuelve sin falta!',
        },
      },
    ],
    vocabList: [
      {
        id: 'v18-1',
        jp: { ruby: 'できます', kana: 'できます', romaji: 'dekimasu' },
        meaning: { en: 'can / be able to', es: 'poder / saber hacer' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v18-2',
        jp: { ruby: '洗[あら]います', kana: 'あらいます', romaji: 'araimasu' },
        meaning: { en: 'to wash', es: 'lavar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v18-3',
        jp: { ruby: '弾[ひ]きます', kana: 'ひきます', romaji: 'hikimasu', tts: 'ひきます' },
        meaning: { en: 'to play (piano / guitar)', es: 'tocar (piano / guitarra)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v18-4',
        jp: { ruby: '歌[うた]います', kana: 'うたいます', romaji: 'utaimasu' },
        meaning: { en: 'to sing', es: 'cantar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v18-5',
        jp: { ruby: '集[あつ]めます', kana: 'あつめます', romaji: 'atsumemasu' },
        meaning: { en: 'to collect / gather', es: 'coleccionar / juntar' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v18-6',
        jp: { ruby: '捨[す]てます', kana: 'すてます', romaji: 'sutemasu' },
        meaning: { en: 'to throw away', es: 'tirar / botar' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v18-7',
        jp: {
          ruby: '運転[うんてん]します',
          kana: 'うんてんします',
          romaji: 'unten shimasu',
        },
        meaning: { en: 'to drive', es: 'manejar' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v18-8',
        jp: {
          ruby: '予約[よやく]します',
          kana: 'よやくします',
          romaji: 'yoyaku shimasu',
        },
        meaning: { en: 'to reserve / book', es: 'reservar' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v18-9',
        jp: { ruby: '趣味[しゅみ]', kana: 'しゅみ', romaji: 'shumi' },
        meaning: { en: 'hobby', es: 'pasatiempo' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v18-10',
        jp: { ruby: '日記[にっき]', kana: 'にっき', romaji: 'nikki' },
        meaning: { en: 'diary', es: 'diario personal' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v18-11',
        jp: { ruby: 'ピアノ', kana: 'ピアノ', romaji: 'piano' },
        meaning: { en: 'piano', es: 'piano' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v18-12',
        jp: { ruby: '現金[げんきん]', kana: 'げんきん', romaji: 'genkin' },
        meaning: { en: 'cash', es: 'dinero en efectivo' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v18-13',
        jp: { ruby: 'なかなか', kana: 'なかなか', romaji: 'nakanaka' },
        meaning: { en: 'not easily (+ negative)', es: 'no fácilmente (+ negativo)' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
      {
        id: 'v18-14',
        jp: { ruby: 'ぜひ', kana: 'ぜひ', romaji: 'zehi' },
        meaning: { en: 'by all means / definitely', es: 'sin falta / con mucho gusto' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
    ],
    completeTitle: {
      en: 'Chapter 18 Episode Complete!',
      es: '¡Episodio del capítulo 18 completado!',
    },
    completeBody: {
      en: 'You practiced the Dictionary Form to express abilities (ことが できます / N が できます), talk about hobbies (趣味は〜ことです), place events with まえに, and nuance sentences with なかなか and ぜひ.',
      es: 'Practicaste la forma diccionario para expresar habilidades (ことが できます / N が できます), contar pasatiempos (趣味は〜ことです), ordenar momentos con まえに y matizar con なかなか y ぜひ.',
    },
  },

  // ===========================================================================
  // CHAPTER 19 · た-FORM, EXPERIENCES & CHANGES
  // ===========================================================================
  {
    id: 19,
    unit: 'u4',
    title: {
      en: 'た-Form, Experiences & Changes',
      es: 'Forma -ta, experiencias y cambios',
    },
    grammarSummary: {
      en: 'Use the た-form to share past experiences (V-た ことが あります), list example activities (V-たり、V-たり します), and describe changes over time (い-Adj く / な-Adj に / N に なります).',
      es: 'Usa la forma -ta para contar experiencias pasadas (V-た ことが あります), dar ejemplos de actividades (V-たり、V-たり します) y describir cambios (adjetivos -い con く / adjetivos -な y sustantivos con に + なります).',
    },
    keyPattern: 'V-た ことが あります ・ V-たり、V-たり します ・ 〜なります',
    sceneTint: 'golden',
    acts: [
      {
        id: 'act19-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：秋[あき]の 京都[きょうと]と 思[おも]い出[で]',
          kana: 'だいいちまく：あきの きょうとと おもいで',
          romaji: 'Dai-ichimaku: Aki no Kyouto to omoide',
          tts: 'だいいちまく、あきの きょうとと おもいで',
        },
        title: {
          en: 'Act 1 · Autumn Memories in Kyoto',
          es: 'Acto 1 · Recuerdos de otoño en Kioto',
        },
        timeOfDay: { en: 'Sunday · 3:30 PM', es: 'Domingo · 3:30 p. m.' },
        location: { en: 'Autumn Temple Garden · Kyoto', es: 'Jardín de otoño · Kioto' },
        characterId: 'mika',
        backgroundUrl: '/art/scene-kyoto-temple.jpg',
        introLine: {
          ruby: '秋[あき]に なりましたね！京都[きょうと]の もみじは とても きれいです。きょうは 旅[たび]の 思[おも]い出[で]や 休日[きゅうじつ]の ことを 話[はな]しましょう！',
          kana: 'あきに なりましたね！きょうとの もみじは とても きれいです。きょうは たびの おもいでや きゅうじつの ことを はなしましょう！',
          romaji:
            'Aki ni narimashita ne! Kyouto no momiji wa totemo kirei desu. Kyou wa tabi no omoide ya kyuujitsu no koto o hanashimashou!',
        },
        introTranslation: {
          en: 'Autumn has arrived! Kyoto’s maple leaves are gorgeous. Today let us chat about travel memories and weekends!',
          es: '¡Ya llegó el otoño! Las hojas de arce en Kioto están preciosas. ¡Hoy hablemos sobre recuerdos de viajes y fines de semana!',
        },
        stampTitle: {
          en: 'Autumn Maple Memories Stamp',
          es: 'Sello: recuerdos de otoño',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard · Cool Autumn in Kyoto',
            es: 'Postal · Otoño fresco en Kioto',
          },
          jp: {
            ruby: 'もう 秋[あき]に なりました。だんだん 涼[すず]しく なりましたね。わたしは 一度[いちど] 富士山[ふじさん]に 登[のぼ]った ことが あります。京都[きょうと]では 散歩[さんぽ]したり、写真[しゃしん]を 撮[と]ったり しました。とても 元気[げんき]に なりました。',
            kana: 'もう あきに なりました。だんだん すずしく なりましたね。わたしは いちど ふじさんに のぼった ことが あります。きょうとでは さんぽしたり、しゃしんを とったり しました。とても げんきに なりました。',
            romaji:
              'Mou aki ni narimashita. Dandan suzushiku narimashita ne. Watashi wa ichido Fujisan ni nobotta koto ga arimasu. Kyouto dewa sanpo shitari, shashin o tottari shimashita. Totemo genki ni narimashita.',
            tts: 'もう あきに なりました。だんだん すずしく なりましたね。わたしは いちど ふじさんに のぼった ことが あります。きょうとでは さんぽしたり、しゃしんを とったり しました。とても げんきに なりました。',
          },
          translation: {
            en: 'Autumn has already arrived, and it has gradually become cool. I have climbed Mt. Fuji once. In Kyoto, I did things like take walks and take photos. I feel completely refreshed and energetic!',
            es: 'Ya llegó el otoño y poco a poco empezó a refrescar. Una vez subí al monte Fuji. En Kioto estuve paseando, sacando fotos y disfrutando. ¡Me siento con muchísima energía!',
          },
        },
        hotspots: [
          {
            id: 'hs19-1',
            x: 43,
            y: 48,
            label: { en: 'Golden Maple Tree', es: 'Arce dorado de otoño' },
            word: {
              ruby: '涼[すず]しく なります',
              kana: 'すずしく なります',
              romaji: 'suzushiku narimasu',
            },
            example: {
              ruby: '秋[あき]に なりました。だんだん 涼[すず]しく なりましたね。',
              kana: 'あきに なりました。だんだん すずしく なりましたね。',
              romaji: 'Aki ni narimashita. Dandan suzushiku narimashita ne.',
            },
            exampleTranslation: {
              en: 'Autumn has arrived. It has gradually become cool, hasn’t it?',
              es: 'Llegó el otoño. Poco a poco se fue poniendo fresco, ¿verdad?',
            },
            grammarTip: {
              en: 'Nouns take に なります (秋に なりました), while い-adjectives change い → く + なります (涼しく なりました)!',
              es: 'Los sustantivos llevan に なります (秋に なりました), mientras que los adjetivos -い cambian い → く + なります (涼しく なりました).',
            },
          },
          {
            id: 'hs19-2',
            x: 64,
            y: 24,
            label: { en: 'Autumn Temple Pagoda', es: 'Pagoda entre hojas de otoño' },
            word: {
              ruby: '登[のぼ]った ことが あります',
              kana: 'のぼった ことが あります',
              romaji: 'nobotta koto ga arimasu',
            },
            example: {
              ruby: '一度[いちど] 富士山[ふじさん]に 登[のぼ]った ことが あります。',
              kana: 'いちど ふじさんに のぼった ことが あります。',
              romaji: 'Ichido Fujisan ni nobotta koto ga arimasu.',
              tts: 'いちど ふじさんに のぼった ことが あります。',
            },
            exampleTranslation: {
              en: 'I have climbed Mt. Fuji once.',
              es: 'He subido al monte Fuji una vez.',
            },
            grammarTip: {
              en: 'The た-form follows the exact same sound-change rules as the て-form (just swap て→た / で→だ): 登って → 登った!',
              es: 'La forma -ta sigue exactamente las mismas reglas fonéticas que la forma -te (solo cambia て→た y で→だ): 登って → 登った.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Mika asks about your travel experiences in Japan! Choose the sentence that accurately says "I have stayed at a Japanese ryokan":',
                es: '¡Mika te pregunta por tus experiencias viajando en Japón! Elige la oración que dice correctamente "Me he hospedado en un ryokan japonés":',
              },
              promptJp: {
                ruby: '日本[にほん]の 旅館[りょかん]に …… ことが あります。',
                kana: 'にほんの りょかんに …… ことが あります。',
                romaji: 'Nihon no ryokan ni ... koto ga arimasu.',
                tts: 'にほんの りょかんに ことが あります。',
              },
              options: [
                {
                  id: 'p19-ok',
                  label: {
                    en: 'Use た-form 泊まった',
                    es: 'Usar la forma -ta 泊まった',
                  },
                  jp: {
                    ruby: '日本[にほん]の 旅館[りょかん]に 泊[と]まった ことが あります。',
                    kana: 'にほんの りょかんに とまった ことが あります。',
                    romaji: 'Nihon no ryokan ni tomatta koto ga arimasu.',
                    tts: 'にほんの りょかんに とまった ことが あります。',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Spot on! 泊まります (Group I, り → った) → 泊まった ことが あります!',
                    es: '¡Exacto! 泊まります (grupo I, り → った) → 泊まった ことが あります.',
                  },
                },
                {
                  id: 'p19-dict',
                  label: {
                    en: 'Use Dictionary Form 泊まる',
                    es: 'Usar la forma diccionario 泊まる',
                  },
                  jp: {
                    ruby: '日本[にほん]の 旅館[りょかん]に 泊[と]まる ことが あります。',
                    kana: 'にほんの りょかんに とまる ことが あります。',
                    romaji: 'Nihon no ryokan ni tomaru koto ga arimasu.',
                    tts: 'にほんの りょかんに とまる ことが あります。',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Dictionary Form + ことが あります means "sometimes do," NOT "have done"! Use た-form: 泊まった ことが あります.',
                    es: 'La forma diccionario + ことが あります significa "a veces ocurre", no experiencia pasada. Usa la forma -ta: 泊まった ことが あります.',
                  },
                },
                {
                  id: 'p19-badconj',
                  label: {
                    en: 'Use 泊まりた',
                    es: 'Usar 泊まりた',
                  },
                  jp: {
                    ruby: '日本[にほん]の 旅館[りょかん]に 泊[と]まりた ことが あります。',
                    kana: 'にほんの りょかんに とまりた ことが あります。',
                    romaji: 'Nihon no ryokan ni tomarita koto ga arimasu.',
                    tts: 'にほんの りょかんに とまりた ことが あります。',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Remember the Group I い・ち・り → った rule! 泊まります → 泊まった ことが あります.',
                    es: 'Recuerda la regla del grupo I い・ち・り → った: 泊まります → 泊まった ことが あります.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Travel Memories Stamp',
                es: 'Sello: recuerdos de viaje',
              },
            },
          },
          {
            id: 'hs19-3',
            x: 58,
            y: 80,
            label: { en: 'Stone Garden Path', es: 'Camino de piedra del jardín' },
            word: {
              ruby: '散歩[さんぽ]したり、撮[と]ったり',
              kana: 'さんぽしたり、とったり',
              romaji: 'sanpo shitari, tottari',
            },
            example: {
              ruby: '京都[きょうと]で 散歩[さんぽ]したり、写真[しゃしん]を 撮[と]ったり します。',
              kana: 'きょうとで さんぽしたり、しゃしんを とったり します。',
              romaji: 'Kyouto de sanpo shitari, shashin o tottari shimasu.',
            },
            exampleTranslation: {
              en: 'In Kyoto, I do things like go for walks and take photos.',
              es: 'En Kioto hago cosas como pasear y sacar fotos.',
            },
            grammarTip: {
              en: 'Build たり by simply adding り to the た-form (した → したり, 撮った → 撮ったり), and ALWAYS end the sentence with します / しました!',
              es: 'Construye la forma -tari agregando simplemente り a la forma -ta (した → したり, 撮った → 撮ったり), ¡y SIEMPRE cierra la oración con します o しました!',
            },
          },
          {
            id: 'hs19-4',
            x: 78,
            y: 55,
            label: { en: 'Quiet Temple Hall', es: 'Pabellón tranquilo del templo' },
            word: {
              ruby: '静[しず]かに なります',
              kana: 'しずかに なります',
              romaji: 'shizuka ni narimasu',
            },
            example: {
              ruby: '夕方[ゆうがた]は お寺[てら]が とても 静[しず]かに なります。',
              kana: 'ゆうがたは おてらが とても しずかに なります。',
              romaji: 'Yuugata wa otera ga totemo shizuka ni narimasu.',
            },
            exampleTranslation: {
              en: 'In the evening, the temple becomes very quiet.',
              es: 'Al atardecer, el templo se vuelve muy silencioso.',
            },
            grammarTip: {
              en: 'な-adjectives (静か, きれい, 元気) take に before なります: 静かに なります.',
              es: 'Los adjetivos -な (静か, きれい, 元気) llevan に antes de なります: 静かに なります.',
            },
          },
        ],
        challenges: [
          {
            id: 'c19-1',
            chapter: 19,
            grammarTag: {
              en: 'V-た ことが あります · Experience',
              es: 'V-た ことが あります · Experiencia',
            },
            npcLine: {
              ruby: 'きょうの 空[そら]は とても きれいですね！日本[にほん]の 山[やま]が 好[す]きですか。',
              kana: 'きょうの そらは とても きれいですね！にほんの やまが すきですか。',
              romaji: 'Kyou no sora wa totemo kirei desu ne! Nihon no yama ga suki desu ka.',
              tts: 'きょうの そらは とても きれいですね！にほんの やまが すきですか。',
            },
            npcTranslation: {
              en: 'Today’s sky is so pretty! Do you like mountains in Japan?',
              es: '¡El cielo de hoy está precioso! ¿Te gustan las montañas de Japón?',
            },
            prompt: {
              en: 'Share your experience with Mika: "I have climbed Mt. Fuji."',
              es: 'Comparte tu experiencia con Mika: "He subido al monte Fuji."',
            },
            tiles: [
              {
                id: 'fujisan',
                jp: { ruby: '富士山[ふじさん]', kana: 'ふじさん', romaji: 'Fujisan' },
                role: 'noun',
                gloss: { en: 'Mt. Fuji', es: 'monte Fuji' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'nobotta',
                jp: { ruby: '登[のぼ]った', kana: 'のぼった', romaji: 'nobotta' },
                role: 'verb',
                gloss: { en: 'climb (nobotta)', es: 'subir (nobotta)' },
              },
              {
                id: 'noboru',
                jp: { ruby: '登[のぼ]る', kana: 'のぼる', romaji: 'noboru' },
                role: 'verb',
                gloss: { en: 'climb (noboru)', es: 'subir (noboru)' },
              },
              {
                id: 'noborita',
                jp: { ruby: '登[のぼ]りた', kana: 'のぼりた', romaji: 'noborita' },
                role: 'verb',
                gloss: { en: 'climb (noborita)', es: 'subir (noborita)' },
              },
              {
                id: 'kotoga',
                jp: { ruby: 'ことが', kana: 'ことが', romaji: 'koto ga' },
                role: 'particle',
                gloss: { en: 'nominalizer + ga', es: 'nominalizador + ga' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'desire',
                gloss: { en: 'have (experience)', es: 'haber / tener (experiencia)' },
              },
            ],
            acceptedTileSequences: [['fujisan', 'ni', 'nobotta', 'kotoga', 'arimasu']],
            solution: {
              ruby: '富士山[ふじさん]に 登[のぼ]った ことが あります。',
              kana: 'ふじさんに のぼった ことが あります。',
              romaji: 'Fujisan ni nobotta koto ga arimasu.',
            },
            grammarNote: {
              en: 'Use V(た-form) + ことが あります to talk about life experiences ("have done"). 登ります (Group I, り → った) marks the mountain with に: 富士山に 登った ことが あります.',
              es: 'Usa V (forma -ta) + ことが あります para contar experiencias pasadas ("he hecho"). 登ります (grupo I, り → った) marca la montaña con に: 富士山に 登った ことが あります.',
            },
            mistakeHints: [
              {
                triggerTileId: 'noboru',
                message: {
                  en: 'For past experiences ("have climbed"), use the た-form (登った), not the Dictionary Form (登る)!',
                  es: 'Para experiencias pasadas ("he subido"), usa la forma -ta (登った), no la forma diccionario (登る).',
                },
              },
              {
                triggerTileId: 'noborita',
                message: {
                  en: '登ります is Group I ending in り, so り changes to った (just like て-form 登って → 登った)!',
                  es: '登ります es del grupo I terminado en り, así que り cambia a った (igual que en la forma -te: 登って → 登った).',
                },
              },
              {
                triggerTileId: 'o',
                message: {
                  en: '登ります marks the mountain you climb with に: 富士山に 登った ことが あります!',
                  es: '登ります marca la montaña que subes con に: 富士山に 登った ことが あります.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、すごい！山[やま]の 上[うえ]は とても きれいでしたか。',
                kana: 'わあ、すごい！やまの うえは とても きれいでしたか。',
                romaji: 'Waa, sugoi! Yama no ue wa totemo kirei deshita ka.',
              },
              translation: {
                en: 'Whoa, amazing! Was it really beautiful at the top of the mountain?',
                es: '¡Qué increíble! ¿Era muy linda la cima de la montaña?',
              },
            },
          },
          {
            id: 'c19-2',
            chapter: 19,
            grammarTag: {
              en: 'V-た ことが ありません · Never Experienced',
              es: 'V-た ことが ありません · Nunca haber hecho',
            },
            npcLine: {
              ruby: '日本[にほん]で すもうを 見[み]た ことが ありますか。',
              kana: 'にほんで すもうを みた ことが ありますか。',
              romaji: 'Nihon de sumou o mita koto ga arimasu ka.',
              tts: 'にほんで すもうを みた ことが ありますか。',
            },
            npcTranslation: {
              en: 'Have you ever watched sumo in Japan?',
              es: '¿Alguna vez has visto sumo en Japón?',
            },
            prompt: {
              en: 'Reply politely: "No, I have never seen it even once."',
              es: 'Responde con cortesía: "No, nunca lo he visto ni una vez."',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ、', kana: 'いいえ、', romaji: 'iie,' },
                role: 'expr',
                gloss: { en: 'no,', es: 'no,' },
              },
              {
                id: 'ichidomo',
                jp: {
                  ruby: '一度[いちど]も',
                  kana: 'いちども',
                  romaji: 'ichido mo',
                  tts: 'いちども',
                },
                role: 'expr',
                gloss: { en: 'not even once', es: 'ni una sola vez' },
              },
              {
                id: 'mita',
                jp: { ruby: '見[み]た', kana: 'みた', romaji: 'mita' },
                role: 'verb',
                gloss: { en: 'see (mita)', es: 'ver (mita)' },
              },
              {
                id: 'mimashita',
                jp: { ruby: '見[み]ました', kana: 'みました', romaji: 'mimashita' },
                role: 'verb',
                gloss: { en: 'see (mimashita)', es: 'ver (mimashita)' },
              },
              {
                id: 'kotoga',
                jp: { ruby: 'ことが', kana: 'ことが', romaji: 'koto ga' },
                role: 'particle',
                gloss: { en: 'nominalizer + ga', es: 'nominalizador + ga' },
              },
              {
                id: 'arimasen',
                jp: { ruby: 'ありません', kana: 'ありません', romaji: 'arimasen' },
                role: 'desire',
                gloss: { en: 'have not', es: 'no haber' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'desire',
                gloss: { en: 'have', es: 'haber' },
              },
            ],
            acceptedTileSequences: [['iie', 'ichidomo', 'mita', 'kotoga', 'arimasen']],
            solution: {
              ruby: 'いいえ、一度[いちど]も 見[み]た ことが ありません。',
              kana: 'いいえ、いちども みた ことが ありません。',
              romaji: 'Iie, ichido mo mita koto ga arimasen.',
              tts: 'いいえ、いちども みた ことが ありません。',
            },
            grammarNote: {
              en: 'Say "have never done" with V(た-form) + ことが ありません. Adding 一度も ("not even once") emphasizes zero times and always pairs with negative ありません.',
              es: 'Para decir "nunca he hecho", usa V (forma -ta) + ことが ありません. Agregar 一度も ("ni una sola vez") enfatiza que nunca ocurrió y siempre va con ありません.',
            },
            mistakeHints: [
              {
                triggerTileId: 'mimashita',
                message: {
                  en: 'Use the plain た-form (見た), never polite ました, right before ことが ありません!',
                  es: 'Usa la forma -ta (見た), nunca la forma cortés ました, justo antes de ことが ありません.',
                },
              },
              {
                triggerTileId: 'arimasu',
                message: {
                  en: 'After いいえ and 一度も ("not even once"), end with the negative ありません!',
                  es: 'Después de いいえ e 一度も ("ni una vez"), termina con el negativo ありません.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わたしもです！今度[こんど] ぜひ いっしょに 見[み]に 行[い]きましょうね。',
                kana: 'わたしもです！こんど ぜひ いっしょに みに いきましょうね。',
                romaji: 'Watashi mo desu! Kondo zehi issho ni mi ni ikimashou ne.',
              },
              translation: {
                en: 'Me neither! Next time let us definitely go watch it together.',
                es: '¡Yo tampoco! La próxima vez vayamos sin falta a verlo juntos.',
              },
            },
          },
          {
            id: 'c19-3',
            chapter: 19,
            grammarTag: {
              en: 'V-たり、V-たり します · Example Activities',
              es: 'V-たり、V-たり します · Ejemplos de actividades',
            },
            npcLine: {
              ruby: '日曜日[にちようび]は いつも 何[なに]を しますか。',
              kana: 'にちようびは いつも なにを しますか。',
              romaji: 'Nichiyoubi wa itsumo nani o shimasu ka.',
              tts: 'にちようびは いつも なにを しますか。',
            },
            npcTranslation: {
              en: 'What do you usually do on Sundays?',
              es: '¿Qué haces normalmente los domingos?',
            },
            prompt: {
              en: 'Give example activities: "On Sundays, I do things like take walks and take photos."',
              es: 'Menciona actividades de ejemplo: "Los domingos hago cosas como pasear y sacar fotos."',
            },
            tiles: [
              {
                id: 'nichiyoubiwa',
                jp: {
                  ruby: '日曜日[にちようび]は',
                  kana: 'にちようびは',
                  romaji: 'nichiyoubi wa',
                },
                role: 'time',
                gloss: { en: 'on Sundays (+ wa)', es: 'los domingos (+ wa)' },
              },
              {
                id: 'sanposhitari',
                jp: {
                  ruby: '散歩[さんぽ]したり、',
                  kana: 'さんぽしたり、',
                  romaji: 'sanpo shitari,',
                },
                role: 'verb',
                gloss: { en: 'take walks (shitari)', es: 'pasear (shitari)' },
              },
              {
                id: 'sanposhite',
                jp: {
                  ruby: '散歩[さんぽ]して、',
                  kana: 'さんぽして、',
                  romaji: 'sanpo shite,',
                },
                role: 'verb',
                gloss: { en: 'take walks (shite)', es: 'pasear (shite)' },
              },
              {
                id: 'shashino',
                jp: {
                  ruby: '写真[しゃしん]を',
                  kana: 'しゃしんを',
                  romaji: 'shashin o',
                },
                role: 'noun',
                gloss: { en: 'photos (+ o)', es: 'fotos (+ o)' },
              },
              {
                id: 'tottari',
                jp: { ruby: '撮[と]ったり', kana: 'とったり', romaji: 'tottari' },
                role: 'verb',
                gloss: { en: 'take photos (tottari)', es: 'sacar fotos (tottari)' },
              },
              {
                id: 'shimasu',
                jp: { ruby: 'します', kana: 'します', romaji: 'shimasu' },
                role: 'desire',
                gloss: { en: 'do (shimasu)', es: 'hacer (shimasu)' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is (desu)', es: 'es (desu)' },
              },
            ],
            acceptedTileSequences: [
              ['nichiyoubiwa', 'sanposhitari', 'shashino', 'tottari', 'shimasu'],
            ],
            solution: {
              ruby: '日曜日[にちようび]は 散歩[さんぽ]したり、写真[しゃしん]を 撮[と]ったり します。',
              kana: 'にちようびは さんぽしたり、しゃしんを とったり します。',
              romaji: 'Nichiyoubi wa sanpo shitari, shashin o tottari shimasu.',
            },
            grammarNote: {
              en: 'List representative activities in no fixed order with V1-たり、V2-たり します. Remember EVERY 〜たり list MUST finish with します (or しました), NEVER です!',
              es: 'Enumera actividades de ejemplo sin orden fijo con V1-たり、V2-たり します. Recuerda que TODA lista con 〜たり SIEMPRE termina con します (o しました), ¡NUNCA con です!',
            },
            mistakeHints: [
              {
                triggerTileId: 'desu',
                message: {
                  en: 'Classic Ch. 19 trap! 〜たり、〜たり ALWAYS ends with します (or しました), never です!',
                  es: '¡Clásica trampa del capítulo 19! 〜たり、〜たり SIEMPRE termina en します (o しました), nunca en です.',
                },
              },
              {
                triggerTileId: 'sanposhite',
                message: {
                  en: 'To list example activities ("do things like..."), put BOTH verbs in たり-form: 散歩したり、写真を撮ったり します!',
                  es: 'Para dar ejemplos de actividades ("hacer cosas como..."), pon AMBOS verbos en forma -tari: 散歩したり、写真を撮ったり します.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'すてきな 日曜日[にちようび]ですね！わたしも よく 公園[こうえん]を 散歩[さんぽ]します。',
                kana: 'すてきな にちようびですね！わたしも よく こうえんを さんぽします。',
                romaji:
                  'Suteki na nichiyoubi desu ne! Watashi mo yoku kouen o sanpo shimasu.',
              },
              translation: {
                en: 'What a lovely Sunday! I often walk in the park too.',
                es: '¡Qué lindo domingo! Yo también salgo seguido a caminar por el parque.',
              },
            },
          },
          {
            id: 'c19-4',
            chapter: 19,
            grammarTag: {
              en: 'い-Adj く なります · Gradual Change',
              es: 'い-Adj. く なります · Cambio gradual',
            },
            npcLine: {
              ruby: 'もう 10月[じゅうがつ]ですね。最近[さいきん]、天気[てんき]は どうですか。',
              kana: 'もう じゅうがつですね。さいきん、てんきは どうですか。',
              romaji: 'Mou juugatsu desu ne. Saikin, tenki wa dou desu ka.',
              tts: 'もう じゅうがつですね。さいきん、てんきは どうですか。',
            },
            npcTranslation: {
              en: 'It is already October, isn’t it? How has the weather been lately?',
              es: 'Ya estamos en octubre, ¿verdad? ¿Cómo ha estado el clima últimamente?',
            },
            prompt: {
              en: 'Describe the seasonal shift: "It has gradually become cool."',
              es: 'Describe el cambio de estación: "Poco a poco se puso fresco."',
            },
            tiles: [
              {
                id: 'dandan',
                jp: { ruby: 'だんだん', kana: 'だんだん', romaji: 'dandan' },
                role: 'expr',
                gloss: { en: 'gradually', es: 'poco a poco' },
              },
              {
                id: 'suzushiku',
                jp: { ruby: '涼[すず]しく', kana: 'すずしく', romaji: 'suzushiku' },
                role: 'adj',
                gloss: { en: 'cool (suzushiku)', es: 'fresco (suzushiku)' },
              },
              {
                id: 'suzushini',
                jp: { ruby: '涼[すず]しに', kana: 'すずしに', romaji: 'suzushi ni' },
                role: 'adj',
                gloss: { en: 'cool (suzushi ni)', es: 'fresco (suzushi ni)' },
              },
              {
                id: 'suzushiiku',
                jp: { ruby: '涼[すず]しいく', kana: 'すずしいく', romaji: 'suzushiiku' },
                role: 'adj',
                gloss: { en: 'cool (suzushiiku)', es: 'fresco (suzushiiku)' },
              },
              {
                id: 'narimashita',
                jp: { ruby: 'なりました', kana: 'なりました', romaji: 'narimashita' },
                role: 'verb',
                gloss: { en: 'became', es: 'se puso / se volvió' },
              },
              {
                id: 'arimashita',
                jp: { ruby: 'ありました', kana: 'ありました', romaji: 'arimashita' },
                role: 'verb',
                gloss: { en: 'there was', es: 'hubo' },
              },
            ],
            acceptedTileSequences: [['dandan', 'suzushiku', 'narimashita']],
            solution: {
              ruby: 'だんだん 涼[すず]しく なりました。',
              kana: 'だんだん すずしく なりました。',
              romaji: 'Dandan suzushiku narimashita.',
            },
            grammarNote: {
              en: 'With an い-adjective, replace the final い with く before なります ("become"): 涼しい → 涼しく なりました.',
              es: 'Con un adjetivo -い, cambia la い final por く antes de なります ("volverse / ponerse"): 涼しい → 涼しく なりました.',
            },
            mistakeHints: [
              {
                triggerTileId: 'suzushini',
                message: {
                  en: '涼しい is an い-adjective, so change final い to く (never に): 涼しく なりました!',
                  es: '涼しい es un adjetivo -い, así que cambia la い final por く (nunca に): 涼しく なりました.',
                },
              },
              {
                triggerTileId: 'suzushiiku',
                message: {
                  en: 'Drop the final い of 涼しい before adding く: 涼しく なりました!',
                  es: 'Quita la い final de 涼しい antes de agregar く: 涼しく なりました.',
                },
              },
              {
                triggerTileId: 'arimashita',
                message: {
                  en: 'Use なりました ("became") to express a change of state!',
                  es: 'Usa なりました ("se volvió / se puso") para expresar un cambio de estado.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですね！散歩[さんぽ]に いちばん いい 季節[きせつ]ですね。',
                kana: 'そうですね！さんぽに いちばん いい きせつですね。',
                romaji: 'Sou desu ne! Sanpo ni ichiban ii kisetsu desu ne.',
              },
              translation: {
                en: 'Indeed! It is the very best season for walking.',
                es: '¡Así es! Es la mejor temporada del año para salir a caminar.',
              },
            },
          },
          {
            id: 'c19-5',
            chapter: 19,
            grammarTag: {
              en: 'な-Adj に なります · Becoming',
              es: 'な-Adj. に なります · Convertirse en',
            },
            npcLine: {
              ruby: '先週[せんしゅう]は 病気[びょうき]でしたね。体[からだ]の 調子[ちょうし]は もう 大丈夫[だいじょうぶ]ですか。',
              kana: 'せんしゅうは びょうきでしたね。からだの ちょうしは もう だいじょうぶですか。',
              romaji:
                'Senshuu wa byouki deshita ne. Karada no choushi wa mou daijoubu desu ka.',
            },
            npcTranslation: {
              en: 'You were sick last week, weren’t you? Are you feeling okay now?',
              es: 'Estuviste enfermo/a la semana pasada, ¿verdad? ¿Ya te sientes bien?',
            },
            prompt: {
              en: 'Reassure Mika warmly: "Yes, I have already become healthy (recovered)!"',
              es: 'Tranquiliza a Mika con calidez: "¡Sí, ya me recuperé (ya estoy bien)!"',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい、', kana: 'はい、', romaji: 'hai,' },
                role: 'expr',
                gloss: { en: 'yes,', es: 'sí,' },
              },
              {
                id: 'mou',
                jp: { ruby: 'もう', kana: 'もう', romaji: 'mou' },
                role: 'time',
                gloss: { en: 'already', es: 'ya' },
              },
              {
                id: 'genkini',
                jp: { ruby: '元気[げんき]に', kana: 'げんきに', romaji: 'genki ni' },
                role: 'adj',
                gloss: { en: 'healthy (genki ni)', es: 'bien / con energía (genki ni)' },
              },
              {
                id: 'genkiku',
                jp: { ruby: '元気[げんき]く', kana: 'げんきく', romaji: 'genkiku' },
                role: 'adj',
                gloss: { en: 'healthy (genkiku)', es: 'bien / con energía (genkiku)' },
              },
              {
                id: 'genkina',
                jp: { ruby: '元気[げんき]な', kana: 'げんきな', romaji: 'genki na' },
                role: 'adj',
                gloss: { en: 'healthy (genki na)', es: 'bien / con energía (genki na)' },
              },
              {
                id: 'narimashita',
                jp: { ruby: 'なりました', kana: 'なりました', romaji: 'narimashita' },
                role: 'verb',
                gloss: { en: 'became', es: 'me puse / me volví' },
              },
            ],
            acceptedTileSequences: [['hai', 'mou', 'genkini', 'narimashita']],
            solution: {
              ruby: 'はい、もう 元気[げんき]に なりました。',
              kana: 'はい、もう げんきに なりました。',
              romaji: 'Hai, mou genki ni narimashita.',
            },
            grammarNote: {
              en: 'With な-adjectives (元気, 静か, 上手) and nouns (秋, 医者), attach に before なります: 元気に なりました!',
              es: 'Con adjetivos -な (元気, 静か, 上手) y sustantivos (秋, 医者), agrega に antes de なります: 元気に なりました.',
            },
            mistakeHints: [
              {
                triggerTileId: 'genkiku',
                message: {
                  en: '元気 is a な-adjective (not an い-adjective), so it takes に before なります: 元気に なりました!',
                  es: '元気 es un adjetivo -な (no un adjetivo -い), así que lleva に antes de なります: 元気に なりました.',
                },
              },
              {
                triggerTileId: 'genkina',
                message: {
                  en: 'Before なります, replace な with に: 元気に なりました!',
                  es: 'Antes de なります, cambia な por に: 元気に なりました.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'よかったですね！これから 京都[きょうと]で おいしい お茶[ちゃ]を 飲[の]みましょう。',
                kana: 'よかったですね！これから きょうとで おいしい おちゃを のみましょう。',
                romaji:
                  'Yokatta desu ne! Korekara Kyouto de oishii ocha o nomimashou.',
              },
              translation: {
                en: 'I am so glad! Let us drink delicious tea in Kyoto next.',
                es: '¡Qué alegría! Vamos ahora a tomar un té riquísimo aquí en Kioto.',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act19-1': {
        jp: {
          ruby: '秋[あき]の 京都[きょうと]は とても すてきでしたね！また いろいろな 所[ところ]へ 行[い]きましょう。',
          kana: 'あきの きょうとは とても すてきでしたね！また いろいろな ところへ いきましょう。',
          romaji:
            'Aki no Kyouto wa totemo suteki deshita ne! Mata iroiro na tokoro e ikimashou.',
          tts: 'あきの きょうとは とても すてきでしたね！また いろいろな ところへ いきましょう。',
        },
        tr: {
          en: 'Autumn in Kyoto was truly wonderful! Let us visit many more places together.',
          es: '¡El otoño en Kioto estuvo hermoso! Recorramos muchos lugares más juntos.',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp19-1',
        formula: 'V(ます形[けい]) → V(た形[けい])',
        title: {
          en: 'Building the た-Form (Mirrors the て-Form!)',
          es: 'Cómo construir la forma -ta (¡igual que la forma -te!)',
        },
        explanation: {
          en: 'The た-form uses the exact same conjugation rules as the て-form — simply replace て with た and で with だ! (登って → 登った, 飲んで → 飲んだ, 行って → 行った, 見て → 見た, して → した, 来[き]て → 来[き]た).',
          es: 'La forma -ta sigue exactamente las mismas reglas que la forma -te: ¡solo cambia て por た y で por だ! (登って → 登った, 飲んで → 飲んだ, 行って → 行った, 見て → 見た, して → した, 来[き]て → 来[き]た).',
        },
        example: {
          ruby: '登[のぼ]ります → 登[のぼ]った ／ 飲[の]みます → 飲[の]んだ ／ 行[い]きます → 行[い]った',
          kana: 'のぼります → のぼった ／ のみます → のんだ ／ いきます → いった',
          romaji: 'noborimasu → nobotta / nomimasu → nonda / ikimasu → itta',
          tts: 'のぼります、のぼった。のみます、のんだ。いきます、いった。',
        },
        exampleTranslation: {
          en: 'climb → nobotta / drink → nonda / go → itta',
          es: 'subir → nobotta / tomar → nonda / ir → itta',
        },
      },
      {
        id: 'gp19-2',
        formula: 'V(た形[けい]) + ことが あります',
        title: {
          en: 'Sharing Life Experiences ("Have Done")',
          es: 'Contar experiencias pasadas ("haber hecho")',
        },
        explanation: {
          en: 'Attach ことが あります to the た-form to talk about something you have experienced at least once. Negate with ことが ありません (often paired with 一度も "not even once").',
          es: 'Une ことが あります a la forma -ta para hablar de algo que has vivido alguna vez. Se niega con ことが ありません (a menudo con 一度も, "ni una sola vez").',
        },
        example: {
          ruby: '富士山[ふじさん]に 登[のぼ]った ことが あります。でも、すもうは 見[み]た ことが ありません。',
          kana: 'ふじさんに のぼった ことが あります。でも、すもうは みた ことが ありません。',
          romaji:
            'Fujisan ni nobotta koto ga arimasu. Demo, sumou wa mita koto ga arimasen.',
        },
        exampleTranslation: {
          en: 'I have climbed Mt. Fuji, but I have never watched sumo.',
          es: 'He subido al monte Fuji, pero nunca he visto sumo.',
        },
      },
      {
        id: 'gp19-3',
        formula: 'V1(たり)、V2(たり) + します',
        title: {
          en: 'Listing Representative Activities ("Do Things Like...")',
          es: 'Enumerar actividades de ejemplo ("hacer cosas como...")',
        },
        explanation: {
          en: 'Add り to the た-form of each example verb (散歩した → 散歩したり) and ALWAYS finish the sentence with します / しました (never です). The final します sets the tense!',
          es: 'Agrega り a la forma -ta de cada verbo de ejemplo (散歩した → 散歩したり) y SIEMPRE cierra la oración con します o しました (nunca です). Ese します final marca el tiempo verbal.',
        },
        example: {
          ruby: '休日[きゅうじつ]は 掃除[そうじ]したり、洗濯[せんたく]したり します。',
          kana: 'きゅうじつは そうじしたり、せんたくしたり します。',
          romaji: 'Kyuujitsu wa souji shitari, sentaku shitari shimasu.',
        },
        exampleTranslation: {
          en: 'On days off, I do things like clean and do laundry.',
          es: 'En mis días libres hago cosas como limpiar y lavar la ropa.',
        },
      },
      {
        id: 'gp19-4',
        formula: 'い形容詞[けいようし](く) ／ な形容詞[けいようし]・N + に なります',
        title: {
          en: 'Describing Changes ("Become...")',
          es: 'Describir cambios ("volverse / ponerse...")',
        },
        explanation: {
          en: 'Express natural transitions over time with なります: い-adjectives replace い with く (涼しく なります; いい → よく なります), while な-adjectives and nouns attach に (元気に なります / 秋に なります).',
          es: 'Expresa cambios con el tiempo usando なります: los adjetivos -い cambian い por く (涼しく なります; いい → よく なります), mientras que los adjetivos -な y los sustantivos llevan に (元気に なります / 秋に なります).',
        },
        example: {
          ruby: '秋[あき]に なって、だんだん 涼[すず]しく なりました。日本語[にほんご]も 上手[じょうず]に なりました。',
          kana: 'あきに なって、だんだん すずしく なりました。にほんごも じょうずに なりました。',
          romaji:
            'Aki ni natte, dandan suzushiku narimashita. Nihongo mo jouzu ni narimashita.',
          tts: 'あきに なって、だんだん すずしく なりました。にほんごも じょうずに なりました。',
        },
        exampleTranslation: {
          en: 'Autumn came and it gradually became cool. My Japanese got better too.',
          es: 'Llegó el otoño y poco a poco se puso fresco. Mi japonés también mejoró.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v19-1',
        jp: { ruby: '登[のぼ]ります', kana: 'のぼります', romaji: 'noborimasu' },
        meaning: { en: 'to climb (a mountain)', es: 'subir / escalar (una montaña)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v19-2',
        jp: {
          ruby: '泊[と]まります',
          kana: 'とまります',
          romaji: 'tomarimasu',
          tts: 'とまります',
        },
        meaning: { en: 'to stay overnight (at a hotel)', es: 'hospedarse / pasar la noche' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v19-3',
        jp: {
          ruby: '掃除[そうじ]します',
          kana: 'そうじします',
          romaji: 'souji shimasu',
        },
        meaning: { en: 'to clean (a room)', es: 'limpiar' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v19-4',
        jp: {
          ruby: '洗濯[せんたく]します',
          kana: 'せんたくします',
          romaji: 'sentaku shimasu',
        },
        meaning: { en: 'to do laundry', es: 'lavar la ropa' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v19-5',
        jp: {
          ruby: '練習[れんしゅう]します',
          kana: 'れんしゅうします',
          romaji: 'renshuu shimasu',
        },
        meaning: { en: 'to practice', es: 'practicar' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v19-6',
        jp: { ruby: 'なります', kana: 'なります', romaji: 'narimasu' },
        meaning: { en: 'to become', es: 'volverse / ponerse / llegar a ser' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v19-7',
        jp: { ruby: '眠[ねむ]い', kana: 'ねむい', romaji: 'nemui' },
        meaning: { en: 'sleepy', es: 'con sueño' },
        tag: { en: 'い-Adj', es: 'Adj-い' },
      },
      {
        id: 'v19-8',
        jp: { ruby: '強[つよ]い', kana: 'つよい', romaji: 'tsuyoi' },
        meaning: { en: 'strong', es: 'fuerte' },
        tag: { en: 'い-Adj', es: 'Adj-い' },
      },
      {
        id: 'v19-9',
        jp: { ruby: '弱[よわ]い', kana: 'よわい', romaji: 'yowai' },
        meaning: { en: 'weak', es: 'débil' },
        tag: { en: 'い-Adj', es: 'Adj-い' },
      },
      {
        id: 'v19-10',
        jp: { ruby: '調子[ちょうし]', kana: 'ちょうし', romaji: 'choushi' },
        meaning: { en: 'condition / state', es: 'estado (físico / de salud) / condición' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v19-11',
        jp: { ruby: 'ゴルフ', kana: 'ゴルフ', romaji: 'gorufu' },
        meaning: { en: 'golf', es: 'golf' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v19-12',
        jp: { ruby: 'すもう', kana: 'すもう', romaji: 'sumou' },
        meaning: { en: 'sumo wrestling', es: 'lucha de sumo' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v19-13',
        jp: { ruby: '一度[いちど]', kana: 'いちど', romaji: 'ichido', tts: 'いちど' },
        meaning: { en: 'once / one time', es: 'una vez' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
      {
        id: 'v19-14',
        jp: { ruby: 'だんだん', kana: 'だんだん', romaji: 'dandan' },
        meaning: { en: 'gradually', es: 'poco a poco' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
    ],
    completeTitle: {
      en: 'Chapter 19 Episode Complete!',
      es: '¡Episodio del capítulo 19 completado!',
    },
    completeBody: {
      en: 'You mastered the た-form to share life experiences (た ことが あります), list example activities (たり、たり します), and describe seasonal and personal changes (く / に なります) in autumn Kyoto.',
      es: 'Dominaste la forma -ta para contar experiencias pasadas (た ことが あります), dar ejemplos de actividades (たり、たり します) y describir cambios personales y de estación (く / に なります) en el otoño de Kioto.',
    },
  },
];
