import type { ChapterModule } from '../../types/game';

export const CHAPTERS_06_10: ChapterModule[] = [
  // =========================================================================
  // CHAPTER 6 · TRANSITIVE VERBS & INVITATIONS (SHOTENGAI STREET · KENJI)
  // =========================================================================
  {
    id: 6,
    unit: 'u2',
    title: {
      en: 'Transitive Verbs & Invitations',
      es: 'Verbos transitivos e invitaciones',
    },
    grammarSummary: {
      en: 'Mark direct objects with を, action places with で, and invite friends warmly with V-ませんか and V-ましょう.',
      es: 'Marca objetos directos con を, el lugar de la acción con で e invita a tus amigos con calidez usando V-ませんか y V-ましょう.',
    },
    keyPattern: 'N を V-ます ／ 場所[ばしょ] で V-ます ／ V-ませんか・ましょう',
    sceneTint: 'warm',
    acts: [
      {
        id: 'act6-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：商店街[しょうてんがい]',
          kana: 'だいいちまく：しょうてんがい',
          romaji: 'Dai-ichimaku: Shoutengai',
          tts: 'だいいちまく、しょうてんがい',
        },
        title: {
          en: 'Act 1 · Stroll Down the Shotengai',
          es: 'Acto 1 · Paseo por la calle comercial',
        },
        timeOfDay: { en: 'Saturday · 12:30 PM', es: 'Sábado · 12:30 p. m.' },
        location: {
          en: 'Sakura-machi Shotengai',
          es: 'Calle comercial Sakura-machi',
        },
        characterId: 'kenji',
        backgroundUrl: '/art/scene-shotengai.jpg',
        introLine: {
          ruby: 'こんにちは！きょうは 土曜日[どようび]ですね。商店街[しょうてんがい]で 何[なに]を しますか。',
          kana: 'こんにちは！きょうは どようびですね。しょうてんがいで なにを しますか。',
          romaji:
            'Konnichiwa! Kyou wa doyoubi desu ne. Shoutengai de nani o shimasu ka.',
          tts: 'こんにちは！きょうは どようびですね。しょうてんがいで なにを しますか。',
        },
        introTranslation: {
          en: 'Hello! It is Saturday today, isn’t it? What are you going to do on the shopping street?',
          es: '¡Hola! Hoy es sábado, ¿verdad? ¿Qué vas a hacer en la calle comercial?',
        },
        stampTitle: {
          en: 'Shotengai Stroll Stamp',
          es: 'Sello: Paseo comercial',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard · Saturday in the Shotengai',
            es: 'Postal · Sábado en la calle comercial',
          },
          jp: {
            ruby: '土曜日[どようび]に けんじさんと 商店街[しょうてんがい]へ 行[い]きました。店[みせ]で ラーメンを 食[た]べました。それから、いっしょに コーヒーを 飲[の]みました。',
            kana: 'どようびに けんじさんと しょうてんがいへ いきました。みせで ラーメンを たべました。それから、いっしょに コーヒーを のみました。',
            romaji:
              'Doyoubi ni Kenji-san to shoutengai e ikimashita. Mise de raamen o tabemashita. Sorekara, issho ni koohii o nomimashita.',
          },
          translation: {
            en: 'On Saturday I went to the shopping street with Kenji. We ate ramen at a shop. After that, we drank coffee together.',
            es: 'El sábado fui a la calle comercial con Kenji. Comimos ramen en un local. Después, tomamos café juntos.',
          },
        },
        hotspots: [
          {
            id: 'hs6-1',
            x: 22,
            y: 62,
            label: { en: 'Steaming Ramen Counter', es: 'Barra de ramen humeante' },
            word: {
              ruby: 'ラーメン',
              kana: 'ラーメン',
              romaji: 'raamen',
            },
            example: {
              ruby: 'この 店[みせ]で ラーメンを 食[た]べます。',
              kana: 'この みせで ラーメンを たべます。',
              romaji: 'Kono mise de raamen o tabemasu.',
            },
            exampleTranslation: {
              en: 'I eat ramen at this shop.',
              es: 'Como ramen en este local.',
            },
            grammarTip: {
              en: 'Pair 場所 で (where the action happens) with N を (what you eat): この 店で ラーメンを 食べます.',
              es: 'Combina 場所 で (dónde ocurre la acción) con N を (qué comes): この 店で ラーメンを 食べます.',
            },
          },
          {
            id: 'hs6-2',
            x: 45,
            y: 61,
            label: { en: 'Vintage Camera Shop', es: 'Tienda de cámaras clásicas' },
            word: {
              ruby: '写真[しゃしん]を 撮[と]ります',
              kana: 'しゃしんを とります',
              romaji: 'shashin o torimasu',
            },
            example: {
              ruby: '商店街[しょうてんがい]で 写真[しゃしん]を 撮[と]りました。',
              kana: 'しょうてんがいで しゃしんを とりました。',
              romaji: 'Shoutengai de shashin o torimashita.',
            },
            exampleTranslation: {
              en: 'I took photos on the shopping street.',
              es: 'Saqué fotos en la calle comercial.',
            },
            grammarTip: {
              en: '撮ります (Group I) means "take (a photo)" and marks 写真 with を: 写真を 撮ります.',
              es: '撮ります (Grupo I) significa "sacar (una foto)" y marca 写真 con la partícula を: 写真を 撮ります.',
            },
          },
          {
            id: 'hs6-3',
            x: 53,
            y: 70,
            label: { en: 'Parked Bicycle', es: 'Bicicleta estacionada' },
            word: {
              ruby: '買[か]います',
              kana: 'かいます',
              romaji: 'kaimasu',
            },
            example: {
              ruby: '自転車[じてんしゃ]で 来[き]ました。ここで パンを 買[か]います。',
              kana: 'じてんしゃで きました。ここで パンを かいます。',
              romaji: 'Jitensha de kimashita. Koko de pan o kaimasu.',
            },
            exampleTranslation: {
              en: 'I came by bicycle. I buy bread here.',
              es: 'Vine en bicicleta. Aquí compro pan.',
            },
            grammarTip: {
              en: 'Notice で doing double duty! In Ch. 5 it marks transport (自転車で), and in Ch. 6 it marks the place of an action (ここで).',
              es: '¡Fíjate en el doble uso de で! En el Cap. 5 marca transporte (自転車で) y en el Cap. 6 el lugar de una acción (ここで).',
            },
          },
          {
            id: 'hs6-4',
            x: 89,
            y: 74,
            label: { en: 'Café Menu Board', es: 'Pizarrón del café' },
            word: {
              ruby: '飲[の]みませんか',
              kana: 'のみませんか',
              romaji: 'nomimasen ka',
            },
            example: {
              ruby: 'いっしょに コーヒーを 飲[の]みませんか。',
              kana: 'いっしょに コーヒーを のみませんか。',
              romaji: 'Issho ni koohii o nomimasen ka.',
            },
            exampleTranslation: {
              en: 'Won’t you drink coffee together?',
              es: '¿Quieres que tomemos un café juntos?',
            },
            grammarTip: {
              en: 'Invite someone politely with V-ませんか ("Won’t you...?") and accept warmly with ええ、V-ましょう ("Yes, let’s!").',
              es: 'Invita con cortesía usando V-ませんか ("¿Te animas a...?") y acepta con entusiasmo diciendo ええ、V-ましょう ("¡Sí, hagámoslo!").',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Kenji points to the café menu and invites you in. Choose the natural Ch. 6 reply:',
                es: 'Kenji señala el pizarrón del café y te invita a pasar. Elige la respuesta natural del Cap. 6:',
              },
              promptJp: {
                ruby: 'いっしょに コーヒーを 飲[の]みませんか。',
                kana: 'いっしょに コーヒーを のみませんか。',
                romaji: 'Issho ni koohii o nomimasen ka.',
              },
              options: [
                {
                  id: 'hs6-opt-mashou',
                  label: {
                    en: 'Yes, let’s have coffee!',
                    es: '¡Sí, tomemos café!',
                  },
                  jp: {
                    ruby: 'ええ、飲[の]みましょう！',
                    kana: 'ええ、のみましょう！',
                    romaji: 'Ee, nomimashou!',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Warm and natural! Answering V-ませんか with ええ、V-ましょう accepts an invitation enthusiastically.',
                    es: '¡Amable y natural! Responder a V-ませんか con ええ、V-ましょう acepta la invitación con entusiasmo.',
                  },
                },
                {
                  id: 'hs6-opt-masen',
                  label: {
                    en: 'Yes, I won’t drink!',
                    es: '¡Sí, no tomo!',
                  },
                  jp: {
                    ruby: 'ええ、飲[の]みません！',
                    kana: 'ええ、のみません！',
                    romaji: 'Ee, nomimasen!',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Watch out! 飲みません means "I do not drink." To accept V-ませんか, switch to 飲みましょう!',
                    es: '¡Ojo! 飲みません significa "no tomo". Para aceptar una invitación con V-ませんか, cambia a 飲みましょう.',
                  },
                },
                {
                  id: 'hs6-opt-ni',
                  label: {
                    en: 'Yes, I drink to coffee!',
                    es: '¡Sí, tomo en café!',
                  },
                  jp: {
                    ruby: 'ええ、コーヒーに 飲[の]みます！',
                    kana: 'ええ、コーヒーに のみます！',
                    romaji: 'Ee, koohii ni nomimasu!',
                  },
                  isCorrect: false,
                  feedback: {
                    en: '飲みます takes direct object particle を (コーヒーを), and 飲みましょう is the right form to accept an invitation!',
                    es: '飲みます lleva la partícula de objeto directo を (コーヒーを), y 飲みましょう es la forma adecuada para aceptar.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Shotengai Coffee Stamp',
                es: 'Sello: Café en la calle comercial',
              },
            },
          },
        ],
        challenges: [
          {
            id: 'c6-1',
            chapter: 6,
            grammarTag: {
              en: 'N を V-ます · Direct Object',
              es: 'N を V-ます · Objeto directo',
            },
            npcLine: {
              ruby: 'いつも 朝[あさ] 何[なに]を 食[た]べますか。',
              kana: 'いつも あさ なにを たべますか。',
              romaji: 'Itsumo asa nani o tabemasu ka.',
              tts: 'いつも あさ なにを たべますか。',
            },
            npcTranslation: {
              en: 'What do you usually eat in the morning?',
              es: '¿Qué comes normalmente por la mañana?',
            },
            prompt: {
              en: 'Answer Kenji: "I eat bread and eggs."',
              es: 'Respóndele a Kenji: "Como pan y huevos".',
            },
            tiles: [
              {
                id: 'pan',
                jp: { ruby: 'パン', kana: 'パン', romaji: 'pan' },
                role: 'noun',
                gloss: { en: 'bread', es: 'pan' },
              },
              {
                id: 'to',
                jp: { ruby: 'と', kana: 'と', romaji: 'to' },
                role: 'particle',
                gloss: { en: 'particle (to)', es: 'partícula (to)' },
              },
              {
                id: 'tamago',
                jp: { ruby: 'たまご', kana: 'たまご', romaji: 'tamago' },
                role: 'noun',
                gloss: { en: 'egg(s)', es: 'huevo(s)' },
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
                gloss: { en: 'eat (tabemasu)', es: 'comer (tabemasu)' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
            ],
            acceptedTileSequences: [
              ['pan', 'to', 'tamago', 'o', 'tabemasu'],
              ['tamago', 'to', 'pan', 'o', 'tabemasu'],
            ],
            solution: {
              ruby: 'パンと たまごを 食[た]べます。',
              kana: 'パンと たまごを たべます。',
              romaji: 'Pan to tamago o tabemasu.',
            },
            extraAcceptedInputs: [
              'パンと卵を食べます',
              'たまごとパンを食べます',
            ],
            grammarNote: {
              en: 'Transitive verbs like 食べます mark what you act on with particle を right after the object noun phrase (パンと たまごを).',
              es: 'Los verbos transitivos como 食べます marcan el objeto directo con la partícula を justo después del sustantivo (パンと たまごを).',
            },
            mistakeHints: [
              {
                triggerTileId: 'ga',
                message: {
                  en: '食べます is a transitive verb, so the food takes direct object particle を (パンと たまごを), not が!',
                  es: '食べます es un verbo transitivo, así que la comida lleva la partícula de objeto directo を (パンと たまごを), no が.',
                },
              },
              {
                triggerTileId: 'de',
                message: {
                  en: 'で marks a place of action, while を marks the direct object you eat: パンと たまごを 食べます.',
                  es: 'で marca el lugar de una acción, mientras que を marca lo que comes: パンと たまごを 食べます.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いいですね！わたしも パンを 食[た]べます。',
                kana: 'いいですね！わたしも パンを たべます。',
                romaji: 'Ii desu ne! Watashi mo pan o tabemasu.',
              },
              translation: {
                en: 'Nice! I eat bread too.',
                es: '¡Qué bien! Yo también como pan.',
              },
            },
          },
          {
            id: 'c6-2',
            chapter: 6,
            grammarTag: {
              en: '場所[ばしょ] で N を V-ました · Action Location',
              es: '場所[ばしょ] で N を V-ました · Lugar de la acción',
            },
            npcLine: {
              ruby: '昨日[きのう] どこで りんごを 買[か]いましたか。',
              kana: 'きのう どこで りんごを かいましたか。',
              romaji: 'Kinou doko de ringo o kaimashita ka.',
            },
            npcTranslation: {
              en: 'Where did you buy apples yesterday?',
              es: '¿Dónde compraste manzanas ayer?',
            },
            prompt: {
              en: 'Tell Kenji: "I bought apples at the supermarket."',
              es: 'Dile a Kenji: "Compré manzanas en el supermercado".',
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
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
              {
                id: 'ringo',
                jp: { ruby: 'りんご', kana: 'りんご', romaji: 'ringo' },
                role: 'noun',
                gloss: { en: 'apple(s)', es: 'manzana(s)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'kaimashita',
                jp: {
                  ruby: '買[か]いました',
                  kana: 'かいました',
                  romaji: 'kaimashita',
                },
                role: 'verb',
                gloss: { en: 'bought (kaimashita)', es: 'compré (kaimashita)' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'e',
                jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
                role: 'particle',
                gloss: { en: 'particle (e)', es: 'partícula (e)' },
              },
            ],
            acceptedTileSequences: [['suupaa', 'de', 'ringo', 'o', 'kaimashita']],
            solution: {
              ruby: 'スーパーで りんごを 買[か]いました。',
              kana: 'スーパーで りんごを かいました。',
              romaji: 'Suupaa de ringo o kaimashita.',
            },
            grammarNote: {
              en: 'Use particle で after a place to show WHERE an action happens (スーパーで 買いました). Contrast with へ for movement (スーパーへ 行きました).',
              es: 'Usa la partícula で después del lugar para indicar DÓNDE ocurre una acción (スーパーで 買いました), a diferencia de へ para movimiento (スーパーへ 行きました).',
            },
            mistakeHints: [
              {
                triggerTileId: 'ni',
                message: {
                  en: 'Where an action takes place (buying, eating, studying) takes で (スーパーで), not に!',
                  es: 'El lugar donde haces una acción (comprar, comer, estudiar) lleva で (スーパーで), no に.',
                },
              },
              {
                triggerTileId: 'e',
                message: {
                  en: 'へ is for going/coming (行きます・来ます). For buying AT the supermarket, use で (スーパーで)!',
                  es: 'へ se usa para ir o venir (行きます・来ます). Para comprar EN el supermercado, usa で (スーパーで).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'あ、駅[えき]の スーパーですね！',
                kana: 'あ、えきの スーパーですね！',
                romaji: 'A, eki no suupaa desu ne!',
              },
              translation: {
                en: 'Oh, the supermarket by the station!',
                es: '¡Ah, el supermercado de la estación!',
              },
            },
          },
          {
            id: 'c6-3',
            chapter: 6,
            grammarTag: {
              en: '場所[ばしょ] で 人[ひと] に 会[あ]います · Meeting Someone',
              es: '場所[ばしょ] で 人[ひと] に 会[あ]います · Encontrarse con alguien',
            },
            npcLine: {
              ruby: 'きょう 午後[ごご] 何[なに]を しますか。',
              kana: 'きょう ごご なにを しますか。',
              romaji: 'Kyou gogo nani o shimasu ka.',
              tts: 'きょう ごご なにを しますか。',
            },
            npcTranslation: {
              en: 'What are you going to do this afternoon?',
              es: '¿Qué vas a hacer hoy por la tarde?',
            },
            prompt: {
              en: 'Tell Kenji: "I will meet a friend at the station."',
              es: 'Dile a Kenji: "Voy a encontrarme con un amigo en la estación".',
            },
            tiles: [
              {
                id: 'eki',
                jp: { ruby: '駅[えき]', kana: 'えき', romaji: 'eki' },
                role: 'noun',
                gloss: { en: 'station', es: 'estación' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
              {
                id: 'tomodachi',
                jp: {
                  ruby: '友達[ともだち]',
                  kana: 'ともだち',
                  romaji: 'tomodachi',
                },
                role: 'noun',
                gloss: { en: 'friend', es: 'amigo / amiga' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'aimasu',
                jp: { ruby: '会[あ]います', kana: 'あいます', romaji: 'aimasu' },
                role: 'verb',
                gloss: { en: 'meet (aimasu)', es: 'encontrarse (aimasu)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'e',
                jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
                role: 'particle',
                gloss: { en: 'particle (e)', es: 'partícula (e)' },
              },
            ],
            acceptedTileSequences: [['eki', 'de', 'tomodachi', 'ni', 'aimasu']],
            solution: {
              ruby: '駅[えき]で 友達[ともだち]に 会[あ]います。',
              kana: 'えきで ともだちに あいます。',
              romaji: 'Eki de tomodachi ni aimasu.',
            },
            grammarNote: {
              en: 'Key Ch. 6 exception! The verb 会います ("meet") marks the person with particle に (友達に 会います), while the meeting place still takes で (駅で).',
              es: '¡Excepción clave del Cap. 6! El verbo 会います ("encontrarse con") marca a la persona con la partícula に (友達に 会います), mientras que el lugar lleva で (駅で).',
            },
            mistakeHints: [
              {
                triggerTileId: 'o',
                message: {
                  en: 'Watch out! 会います never takes を — mark the person you meet with に: 友達に 会います.',
                  es: '¡Cuidado! 会います nunca lleva を: marca a la persona con la partícula に (友達に 会います).',
                },
              },
              {
                triggerTileId: 'e',
                message: {
                  en: 'Use で for the place where you meet someone: 駅で 友達に 会います!',
                  es: 'Usa で para el lugar donde se encuentran: 駅で 友達に 会います.',
                },
              },
              {
                pattern: ['tomodachi', 'ni', 'eki', 'de', 'aimasu'],
                message: {
                  en: 'Place the action location first for the most natural rhythm: 駅で 友達に 会います.',
                  es: 'Pon primero el lugar para que suene más natural: 駅で 友達に 会います.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですか！映画[えいが]を 見[み]ますか。',
                kana: 'そうですか！えいがを みますか。',
                romaji: 'Sou desu ka! Eiga o mimasu ka.',
              },
              translation: {
                en: 'I see! Are you going to watch a movie?',
                es: '¡Qué bien! ¿Van a ver una película?',
              },
            },
          },
          {
            id: 'c6-4',
            chapter: 6,
            grammarTag: {
              en: 'V-ませんか · Polite Invitation',
              es: 'V-ませんか · Invitación cortés',
            },
            npcLine: {
              ruby: '今[いま] 12時半[じゅうにじはん]ですね！',
              kana: 'いま じゅうにじはんですね！',
              romaji: 'Ima juuniji-han desu ne!',
              tts: 'いま12時半ですね！',
            },
            npcTranslation: {
              en: 'It is 12:30 already!',
              es: '¡Ya son las 12:30!',
            },
            prompt: {
              en: 'Invite Kenji politely: "Won’t you eat ramen together?"',
              es: 'Invita amablemente a Kenji: "¿Quieres que comamos ramen juntos?"',
            },
            tiles: [
              {
                id: 'isshoni',
                jp: { ruby: 'いっしょに', kana: 'いっしょに', romaji: 'issho ni' },
                role: 'expr',
                gloss: { en: 'together', es: 'juntos' },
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
                id: 'tabemasenka',
                jp: {
                  ruby: '食[た]べませんか',
                  kana: 'たべませんか',
                  romaji: 'tabemasen ka',
                },
                role: 'verb',
                gloss: { en: 'eat (masen ka)', es: 'comer (masen ka)' },
              },
              {
                id: 'tabemashou',
                jp: {
                  ruby: '食[た]べましょう',
                  kana: 'たべましょう',
                  romaji: 'tabemashou',
                },
                role: 'verb',
                gloss: { en: 'eat (mashou)', es: 'comer (mashou)' },
              },
              {
                id: 'tabemasen',
                jp: {
                  ruby: '食[た]べません',
                  kana: 'たべません',
                  romaji: 'tabemasen',
                },
                role: 'verb',
                gloss: { en: 'eat (masen)', es: 'comer (masen)' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
            ],
            acceptedTileSequences: [
              ['isshoni', 'raamen', 'o', 'tabemasenka'],
              ['raamen', 'o', 'isshoni', 'tabemasenka'],
            ],
            solution: {
              ruby: 'いっしょに ラーメンを 食[た]べませんか。',
              kana: 'いっしょに ラーメンを たべませんか。',
              romaji: 'Issho ni raamen o tabemasen ka.',
            },
            grammarNote: {
              en: 'V-ませんか ("Won’t you...?") is the warm, polite way to invite someone while respecting their choice. Add いっしょに ("together") to make it extra friendly!',
              es: 'V-ませんか ("¿Te gustaría...? / ¿Quieres que...?") es la forma cortés de invitar a alguien respetando su decisión. Agrega いっしょに ("juntos") para que suene todavía más cercano.',
            },
            mistakeHints: [
              {
                triggerTileId: 'tabemashou',
                message: {
                  en: '食べましょう means "Let’s eat!" (a direct suggestion). For a polite invitation ("Won’t you...?"), use 食べませんか!',
                  es: '食べましょう significa "¡Comamos!" (una propuesta directa). Para invitar con cortesía ("¿Te gustaría...?"), usa 食べませんか.',
                },
              },
              {
                triggerTileId: 'tabemasen',
                message: {
                  en: 'Without か, 食べません just means "I don’t eat." Add か (食べませんか) to turn it into an invitation!',
                  es: 'Sin か, 食べません solo significa "no como". Agrega か (食べませんか) para convertirlo en una invitación.',
                },
              },
              {
                triggerTileId: 'ga',
                message: {
                  en: '食べます is transitive, so mark the ramen with を (ラーメンを)!',
                  es: '食べます es transitivo, así que marca el ramen con を (ラーメンを).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ええ、いいですね！食[た]べましょう！',
                kana: 'ええ、いいですね！たべましょう！',
                romaji: 'Ee, ii desu ne! Tabemashou!',
              },
              translation: {
                en: 'Yes, sounds great! Let’s eat!',
                es: '¡Sí, qué buena idea! ¡Comamos!',
              },
            },
          },
          {
            id: 'c6-5',
            chapter: 6,
            grammarTag: {
              en: 'V-ましょう · Accepting & Suggesting',
              es: 'V-ましょう · Aceptar y proponer',
            },
            npcLine: {
              ruby: 'それから、あの 店[みせ]で コーヒーを 飲[の]みませんか。',
              kana: 'それから、あの みせで コーヒーを のみませんか。',
              romaji: 'Sorekara, ano mise de koohii o nomimasen ka.',
            },
            npcTranslation: {
              en: 'After that, won’t you drink coffee at that shop?',
              es: 'Después, ¿te gustaría tomar un café en ese local?',
            },
            prompt: {
              en: 'Accept warmly: "Yes, let’s drink coffee together!"',
              es: 'Acepta con entusiasmo: "¡Sí, tomemos café juntos!"',
            },
            tiles: [
              {
                id: 'ee',
                jp: { ruby: 'ええ、', kana: 'ええ、', romaji: 'ee,' },
                role: 'expr',
                gloss: { en: 'yes,', es: 'sí,' },
              },
              {
                id: 'isshoni',
                jp: { ruby: 'いっしょに', kana: 'いっしょに', romaji: 'issho ni' },
                role: 'expr',
                gloss: { en: 'together', es: 'juntos' },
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
                id: 'nomimashou',
                jp: {
                  ruby: '飲[の]みましょう',
                  kana: 'のみましょう',
                  romaji: 'nomimashou',
                },
                role: 'verb',
                gloss: { en: 'drink (mashou)', es: 'tomar (mashou)' },
              },
              {
                id: 'nomimasenka',
                jp: {
                  ruby: '飲[の]みませんか',
                  kana: 'のみませんか',
                  romaji: 'nomimasen ka',
                },
                role: 'verb',
                gloss: { en: 'drink (masen ka)', es: 'tomar (masen ka)' },
              },
              {
                id: 'nomimasu',
                jp: { ruby: '飲[の]みます', kana: 'のみます', romaji: 'nomimasu' },
                role: 'verb',
                gloss: { en: 'drink (masu)', es: 'tomar (masu)' },
              },
            ],
            acceptedTileSequences: [
              ['ee', 'isshoni', 'koohii', 'o', 'nomimashou'],
              ['ee', 'koohii', 'o', 'isshoni', 'nomimashou'],
            ],
            solution: {
              ruby: 'ええ、いっしょに コーヒーを 飲[の]みましょう。',
              kana: 'ええ、いっしょに コーヒーを のみましょう。',
              romaji: 'Ee, issho ni koohii o nomimashou.',
            },
            grammarNote: {
              en: 'Replace ます with ましょう to suggest doing something together ("Let’s...!") or to cheerfully accept a V-ませんか invitation.',
              es: 'Cambia ます por ましょう para proponer hacer algo juntos ("¡Hagamos...!") o para aceptar con entusiasmo una invitación con V-ませんか.',
            },
            mistakeHints: [
              {
                triggerTileId: 'nomimasenka',
                message: {
                  en: 'Kenji already invited you with 飲みませんか! Reply with 飲みましょう ("Let’s drink!") to accept.',
                  es: 'Kenji ya te invitó con 飲みませんか. Responde con 飲みましょう ("¡Tomemos!") para aceptar.',
                },
              },
              {
                triggerTileId: 'nomimasu',
                message: {
                  en: '飲みます just states "I drink." Use 飲みましょう to say "Let’s drink together!"',
                  es: '飲みます solo dice "tomo". Usa 飲みましょう para decir "¡Tomemos juntos!".',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わかりました！じゃあ、あそこで ちょっと 休[やす]みましょう！',
                kana: 'わかりました！じゃあ、あそこで ちょっと やすみましょう！',
                romaji: 'Wakarimashita! Jaa, asoko de chotto yasumimashou!',
              },
              translation: {
                en: 'Great! Then let’s take a short break over there!',
                es: '¡Perfecto! ¡Entonces descansemos un ratito allá!',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act6-1': {
        jp: {
          ruby: 'きょうは ありがとうございました！また あした いっしょに ごはんを 食[た]べましょうね。',
          kana: 'きょうは ありがとうございました！また あした いっしょに ごはんを たべましょうね。',
          romaji:
            'Kyou wa arigatou gozaimashita! Mata ashita issho ni gohan o tabemashou ne.',
        },
        tr: {
          en: 'Thank you for today! Let’s eat together again tomorrow.',
          es: '¡Muchas gracias por lo de hoy! Comamos juntos de nuevo mañana.',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp6-1',
        formula: 'N を V(ます)',
        title: {
          en: 'Direct Object Particle を',
          es: 'Partícula de objeto directo を',
        },
        explanation: {
          en: 'Place を right after the noun that receives the action of a transitive verb (eating, drinking, reading, buying, taking photos). Written を, pronounced "o".',
          es: 'Coloca を justo después del sustantivo que recibe la acción de un verbo transitivo (comer, tomar, leer, comprar, sacar fotos). Se escribe を y se pronuncia "o".',
        },
        example: {
          ruby: 'わたしは 毎朝[まいあさ] コーヒーを 飲[の]みます。',
          kana: 'わたしは まいあさ コーヒーを のみます。',
          romaji: 'Watashi wa maiasa koohii o nomimasu.',
        },
        exampleTranslation: {
          en: 'I drink coffee every morning.',
          es: 'Tomo café todas las mañanas.',
        },
      },
      {
        id: 'gp6-2',
        formula: '場所[ばしょ] で V(ます)',
        title: {
          en: 'Action Location Particle で',
          es: 'Lugar de la acción con で',
        },
        explanation: {
          en: 'Use で after a place to show where an activity happens (eating, buying, reading, meeting). Note: the person you meet with 会います takes に (駅で 友達に 会います).',
          es: 'Usa で después de un lugar para señalar dónde ocurre una actividad (comer, comprar, leer, encontrarse con alguien). Ojo: la persona con la que te encuentras (会います) lleva la partícula に (駅で 友達に 会います).',
        },
        example: {
          ruby: 'スーパーで りんごを 買[か]いました。',
          kana: 'スーパーで りんごを かいました。',
          romaji: 'Suupaa de ringo o kaimashita.',
        },
        exampleTranslation: {
          en: 'I bought apples at the supermarket.',
          es: 'Compré manzanas en el supermercado.',
        },
      },
      {
        id: 'gp6-3',
        formula: 'V(ます形[けい]) + ませんか',
        title: {
          en: 'Polite Invitations ("Won’t you...?")',
          es: 'Invitaciones corteses ("¿Te gustaría...?")',
        },
        explanation: {
          en: 'Turn a verb into negative question form ませんか to invite someone politely without being pushy. Often paired with いっしょに ("together").',
          es: 'Usa la forma negativa interrogativa ませんか para invitar a alguien con cortesía sin presionar. Suele combinarse con いっしょに ("juntos").',
        },
        example: {
          ruby: 'いっしょに 映画[えいが]を 見[み]ませんか。',
          kana: 'いっしょに えいがを みませんか。',
          romaji: 'Issho ni eiga o mimasen ka.',
        },
        exampleTranslation: {
          en: 'Won’t you watch a movie together?',
          es: '¿Quieres que veamos una película juntos?',
        },
      },
      {
        id: 'gp6-4',
        formula: 'V(ます形[けい]) + ましょう',
        title: {
          en: 'Suggesting & Accepting ("Let’s...!")',
          es: 'Proponer y aceptar ("¡Hagamos...!")',
        },
        explanation: {
          en: 'Replace ます with ましょう to positively suggest doing something together ("Let’s take a break!") or to warmly accept a V-ませんか invitation.',
          es: 'Cambia ます por ましょう para proponer hacer algo juntos ("¡Descansemos un rato!") o para aceptar con entusiasmo una invitación con V-ませんか.',
        },
        example: {
          ruby: 'ちょっと 休[やす]みましょう。',
          kana: 'ちょっと やすみましょう。',
          romaji: 'Chotto yasumimashou.',
        },
        exampleTranslation: {
          en: 'Let’s take a short break.',
          es: 'Descansemos un ratito.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v6-1',
        jp: { ruby: '食[た]べます', kana: 'たべます', romaji: 'tabemasu' },
        meaning: { en: 'to eat', es: 'comer' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v6-2',
        jp: { ruby: '飲[の]みます', kana: 'のみます', romaji: 'nomimasu' },
        meaning: { en: 'to drink', es: 'tomar / beber' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v6-3',
        jp: { ruby: '見[み]ます', kana: 'みます', romaji: 'mimasu' },
        meaning: { en: 'to see / watch', es: 'ver / mirar' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v6-4',
        jp: { ruby: '聞[き]きます', kana: 'ききます', romaji: 'kikimasu' },
        meaning: { en: 'to listen / hear', es: 'escuchar / oír' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v6-5',
        jp: { ruby: '読[よ]みます', kana: 'よみます', romaji: 'yomimasu' },
        meaning: { en: 'to read', es: 'leer' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v6-6',
        jp: { ruby: '書[か]きます', kana: 'かきます', romaji: 'kakimasu' },
        meaning: { en: 'to write', es: 'escribir' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v6-7',
        jp: { ruby: '買[か]います', kana: 'かいます', romaji: 'kaimasu' },
        meaning: { en: 'to buy', es: 'comprar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v6-8',
        jp: { ruby: '撮[と]ります', kana: 'とります', romaji: 'torimasu' },
        meaning: { en: 'to take (a photo)', es: 'sacar / tomar (fotos)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v6-9',
        jp: { ruby: '会[あ]います', kana: 'あいます', romaji: 'aimasu' },
        meaning: { en: 'to meet (takes に)', es: 'encontrarse con (usa に)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v6-10',
        jp: { ruby: 'ごはん', kana: 'ごはん', romaji: 'gohan' },
        meaning: { en: 'meal / cooked rice', es: 'comida / arroz cocido' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v6-11',
        jp: { ruby: 'パン', kana: 'パン', romaji: 'pan' },
        meaning: { en: 'bread', es: 'pan' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v6-12',
        jp: { ruby: '写真[しゃしん]', kana: 'しゃしん', romaji: 'shashin' },
        meaning: { en: 'photograph', es: 'foto / fotografía' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v6-13',
        jp: { ruby: '店[みせ]', kana: 'みせ', romaji: 'mise' },
        meaning: { en: 'shop / store', es: 'tienda / local' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v6-14',
        jp: { ruby: 'いっしょに', kana: 'いっしょに', romaji: 'issho ni' },
        meaning: { en: 'together', es: 'juntos' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
    ],
    completeTitle: {
      en: 'Chapter 6 Complete!',
      es: '¡Capítulo 6 completado!',
    },
    completeBody: {
      en: 'You practiced direct objects with を, action places with で, and friendly invitations with V-ませんか and V-ましょう along the Shotengai.',
      es: 'Practicaste el objeto directo con を, el lugar de la acción con で y las invitaciones corteses con V-ませんか y V-ましょう por la calle comercial.',
    },
  },

  // =========================================================================
  // CHAPTER 7 · TOOLS & GIVING/RECEIVING (JAPANESE HOME · HARUKA)
  // =========================================================================
  {
    id: 7,
    unit: 'u2',
    title: {
      en: 'Tools, Languages & Giving/Receiving',
      es: 'Herramientas, idiomas y dar/recibir',
    },
    grammarSummary: {
      en: 'State tools and languages with で, give with 人に あげます, receive with 人に・から もらいます, and ask "already?" with もう V-ましたか.',
      es: 'Indica herramientas e idiomas con で, expresa dar con 人に あげます y recibir con 人に・から もらいます, y pregunta si ya hiciste algo con もう V-ましたか.',
    },
    keyPattern: '道具[どうぐ]・言語[げんご] で V ／ 人[ひと] に あげます ／ 人[ひと] に・から もらいます',
    sceneTint: 'warm',
    acts: [
      {
        id: 'act7-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：はるかさんの うち',
          kana: 'だいいちまく：はるかさんの うち',
          romaji: 'Dai-ichimaku: Haruka-san no uchi',
          tts: 'だいいちまく、はるかさんの うち',
        },
        title: {
          en: 'Act 1 · Lunch at Haruka’s Home',
          es: 'Acto 1 · Almuerzo en casa de Haruka',
        },
        timeOfDay: { en: 'Sunday · 1:00 PM', es: 'Domingo · 1:00 p. m.' },
        location: {
          en: 'Haruka’s Family Home · Yanaka',
          es: 'Casa de Haruka · Yanaka',
        },
        characterId: 'haruka',
        backgroundUrl: '/art/scene-japanese-home.jpg',
        introLine: {
          ruby: 'いらっしゃい！どうぞ。きょうは うちで 昼[ひる]ごはんを 食[た]べましょう。',
          kana: 'いらっしゃい！どうぞ。きょうは うちで ひるごはんを たべましょう。',
          romaji:
            'Irasshai! Douzo. Kyou wa uchi de hirugohan o tabemashou.',
        },
        introTranslation: {
          en: 'Welcome! Come right in. Today let’s eat lunch at home.',
          es: '¡Bienvenido! Pasa, adelante. Hoy almorcemos aquí en casa.',
        },
        stampTitle: {
          en: 'Yanaka Home Stamp',
          es: 'Sello: Casa en Yanaka',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard · Sunday Lunch in Yanaka',
            es: 'Postal · Almuerzo de domingo en Yanaka',
          },
          jp: {
            ruby: '日曜日[にちようび]に はるかさんの うちへ 行[い]きました。はしで 昼[ひる]ごはんを 食[た]べました。はるかさんに 花[はな]を あげました。はるかさんの お母[かあ]さんから お茶[ちゃ]を もらいました。',
            kana: 'にちようびに はるかさんの うちへ いきました。はしで ひるごはんを たべました。はるかさんに はなを あげました。はるかさんの おかあさんから おちゃを もらいました。',
            romaji:
              'Nichiyoubi ni Haruka-san no uchi e ikimashita. Hashi de hirugohan o tabemashita. Haruka-san ni hana o agemashita. Haruka-san no okaasan kara ocha o moraimashita.',
          },
          translation: {
            en: 'On Sunday I went to Haruka’s home. I ate lunch with chopsticks. I gave flowers to Haruka, and received green tea from her mother.',
            es: 'El domingo fui a la casa de Haruka. Almorcé con palillos. Le regalé flores a Haruka y recibí té verde de su mamá.',
          },
        },
        hotspots: [
          {
            id: 'hs7-1',
            x: 57,
            y: 78,
            label: { en: 'Wooden Chopsticks', es: 'Palillos de madera' },
            word: {
              ruby: 'はし',
              kana: 'はし',
              romaji: 'hashi',
            },
            example: {
              ruby: 'はしで ごはんを 食[た]べます。',
              kana: 'はしで ごはんを たべます。',
              romaji: 'Hashi de gohan o tabemasu.',
            },
            exampleTranslation: {
              en: 'I eat meals with chopsticks.',
              es: 'Como con palillos.',
            },
            grammarTip: {
              en: 'Mark the tool or instrument you use with particle で: はしで (with chopsticks), ナイフで (with a knife).',
              es: 'Marca la herramienta o utensilio con la partícula で: はしで (con palillos), ナイフで (con cuchillo).',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Haruka sets wooden chopsticks beside your rice bowl. Pick the natural Ch. 7 sentence for "I eat rice with chopsticks":',
                es: 'Haruka pone unos palillos junto a tu tazón de arroz. Elige la oración correcta del Cap. 7 para "Como arroz con palillos":',
              },
              promptJp: {
                ruby: '何[なに]で ごはんを 食[た]べますか。',
                kana: 'なにで ごはんを たべますか。',
                romaji: 'Nani de gohan o tabemasu ka.',
                tts: 'なにで ごはんを たべますか。',
              },
              options: [
                {
                  id: 'hs7-opt-de',
                  label: {
                    en: 'はしで ごはんを 食べます。',
                    es: 'はしで ごはんを 食べます。',
                  },
                  jp: {
                    ruby: 'はしで ごはんを 食[た]べます。',
                    kana: 'はしで ごはんを たべます。',
                    romaji: 'Hashi de gohan o tabemasu.',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Perfect! Tools and utensils take で (はしで), while the food takes を (ごはんを).',
                    es: '¡Perfecto! Las herramientas y utensilios llevan で (はしで), y la comida lleva を (ごはんを).',
                  },
                },
                {
                  id: 'hs7-opt-ni',
                  label: {
                    en: 'はしに ごはんを 食べます。',
                    es: 'はしに ごはんを 食べます。',
                  },
                  jp: {
                    ruby: 'はしに ごはんを 食[た]べます。',
                    kana: 'はしに ごはんを たべます。',
                    romaji: 'Hashi ni gohan o tabemasu.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'に marks recipients or specific times — tools like chopsticks always take で (はしで)!',
                    es: 'に marca destinatarios u horas exactas; los utensilios como los palillos siempre llevan で (はしで).',
                  },
                },
                {
                  id: 'hs7-opt-o',
                  label: {
                    en: 'はしを ごはんを 食べます。',
                    es: 'はしを ごはんを 食べます。',
                  },
                  jp: {
                    ruby: 'はしを ごはんを 食[た]べます。',
                    kana: 'はしを ごはんを たべます。',
                    romaji: 'Hashi o gohan o tabemasu.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Careful! を marks the food you eat (ごはんを), not the tool. Use で for the chopsticks: はしで!',
                    es: '¡Cuidado! を marca la comida (ごはんを), no el utensilio. Usa で para los palillos: はしで.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Chopstick Master Stamp',
                es: 'Sello: Maestro de los palillos',
              },
            },
          },
          {
            id: 'hs7-2',
            x: 76,
            y: 64,
            label: { en: 'Teapot & Cups', es: 'Tetera y tacitas' },
            word: {
              ruby: 'もう・まだ',
              kana: 'もう・まだ',
              romaji: 'mou / mada',
              tts: 'もう、まだ',
            },
            example: {
              ruby: 'もう お茶[ちゃ]を 飲[の]みましたか。— いいえ、まだです。',
              kana: 'もう おちゃを のみましたか。— いいえ、まだです。',
              romaji: 'Mou ocha o nomimashita ka. — Iie, mada desu.',
              tts: 'もう おちゃを のみましたか。いいえ、まだです。',
            },
            exampleTranslation: {
              en: 'Have you had tea yet? — No, not yet.',
              es: '¿Ya tomaste té? — No, todavía no.',
            },
            grammarTip: {
              en: 'To say "No, not yet" in answer to もう V-ましたか, always reply いいえ、まだです (not いいえ、飲みませんでした)!',
              es: 'Para responder "No, todavía no" a もう V-ましたか, di siempre いいえ、まだです (no いいえ、飲みませんでした).',
            },
          },
          {
            id: 'hs7-3',
            x: 73,
            y: 42,
            label: { en: 'Kitchen Utensils', es: 'Utensilios de cocina' },
            word: {
              ruby: 'スプーン',
              kana: 'スプーン',
              romaji: 'supuun',
            },
            example: {
              ruby: 'スプーンで カレーを 食[た]べます。',
              kana: 'スプーンで カレーを たべます。',
              romaji: 'Supuun de karee o tabemasu.',
            },
            exampleTranslation: {
              en: 'I eat curry with a spoon.',
              es: 'Como curry con cuchara.',
            },
            grammarTip: {
              en: 'Any utensil or tool works the same way: スプーンで (with a spoon), はさみで 切ります (cut with scissors).',
              es: 'Cualquier utensilio o herramienta sigue la misma regla: スプーンで (con cuchara), はさみで 切ります (cortar con tijeras).',
            },
          },
          {
            id: 'hs7-4',
            x: 20,
            y: 52,
            label: { en: 'Garden Flowers', es: 'Flores del jardín' },
            word: {
              ruby: '花[はな]',
              kana: 'はな',
              romaji: 'hana',
            },
            example: {
              ruby: '母[はは]に 花[はな]を あげました。',
              kana: 'ははに はなを あげました。',
              romaji: 'Haha ni hana o agemashita.',
            },
            exampleTranslation: {
              en: 'I gave flowers to my mother.',
              es: 'Le regalé flores a mi mamá.',
            },
            grammarTip: {
              en: 'With あげます ("give"), mark the recipient with に (母に) and the gift with を (花を).',
              es: 'Con あげます ("dar" o "regalar"), marca a quien recibe con に (母に) y lo que das con を (花を).',
            },
          },
        ],
        challenges: [
          {
            id: 'c7-1',
            chapter: 7,
            grammarTag: {
              en: '道具[どうぐ] で V · Tool / Utensil',
              es: '道具[どうぐ] で V · Herramienta / utensilio',
            },
            npcLine: {
              ruby: 'いつも 何[なに]で ごはんを 食[た]べますか。',
              kana: 'いつも なにで ごはんを たべますか。',
              romaji: 'Itsumo nani de gohan o tabemasu ka.',
              tts: 'いつも なにで ごはんを たべますか。',
            },
            npcTranslation: {
              en: 'What do you usually eat meals with?',
              es: '¿Con qué comes normalmente?',
            },
            prompt: {
              en: 'Tell Haruka: "I eat rice with chopsticks."',
              es: 'Dile a Haruka: "Como arroz con palillos".',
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
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
              {
                id: 'gohan',
                jp: { ruby: 'ごはん', kana: 'ごはん', romaji: 'gohan' },
                role: 'noun',
                gloss: { en: 'rice / meal', es: 'arroz / comida' },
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
                gloss: { en: 'eat (tabemasu)', es: 'comer (tabemasu)' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'to',
                jp: { ruby: 'と', kana: 'と', romaji: 'to' },
                role: 'particle',
                gloss: { en: 'particle (to)', es: 'partícula (to)' },
              },
            ],
            acceptedTileSequences: [['hashi', 'de', 'gohan', 'o', 'tabemasu']],
            solution: {
              ruby: 'はしで ごはんを 食[た]べます。',
              kana: 'はしで ごはんを たべます。',
              romaji: 'Hashi de gohan o tabemasu.',
            },
            grammarNote: {
              en: 'Particle で marks the tool or method used for an action: はしで 食べます ("eat with chopsticks"), パソコンで 書きます ("write on a computer").',
              es: 'La partícula で marca la herramienta o el medio de una acción: はしで 食べます ("comer con palillos"), パソコンで 書きます ("escribir en la computadora").',
            },
            mistakeHints: [
              {
                triggerTileId: 'to',
                message: {
                  en: 'と means "with (a person)"! For "with (a tool)", always use で: はしで ごはんを 食べます.',
                  es: 'と significa "con (una persona)". Para "con (una herramienta)", usa siempre で: はしで ごはんを 食べます.',
                },
              },
              {
                triggerTileId: 'ni',
                message: {
                  en: 'Use means particle で for utensils (はしで), not に!',
                  es: 'Usa la partícula de medio で para utensilios (はしで), no に.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いいですね！さあ、どうぞ！',
                kana: 'いいですね！さあ、どうぞ！',
                romaji: 'Ii desu ne! Saa, douzo!',
              },
              translation: {
                en: 'How nice! Go right ahead!',
                es: '¡Qué bien! ¡Adelante, sírvete!',
              },
            },
          },
          {
            id: 'c7-2',
            chapter: 7,
            grammarTag: {
              en: '言語[げんご] で 何[なん]ですか · Language Means',
              es: '言語[げんご] で 何[なん]ですか · Medio lingüístico',
            },
            npcLine: {
              ruby: 'わたしは 毎日[まいにち] 英語[えいご]を 勉強[べんきょう]します！',
              kana: 'わたしは まいにち えいごを べんきょうします！',
              romaji: 'Watashi wa mainichi eigo o benkyou shimasu!',
            },
            npcTranslation: {
              en: 'I study English every day!',
              es: '¡Yo estudio inglés todos los días!',
            },
            prompt: {
              en: 'Quiz Haruka: "What is ‘arigatou’ in English?"',
              es: 'Pon a prueba a Haruka: "¿Cómo se dice ‘arigatou’ en inglés?"',
            },
            tiles: [
              {
                id: 'arigatou',
                jp: {
                  ruby: '「ありがとう」',
                  kana: '「ありがとう」',
                  romaji: 'arigatou',
                  tts: 'ありがとう',
                },
                role: 'noun',
                gloss: { en: '“arigatou”', es: '“arigatou”' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'eigo',
                jp: { ruby: '英語[えいご]', kana: 'えいご', romaji: 'eigo' },
                role: 'noun',
                gloss: { en: 'English', es: 'inglés' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
              {
                id: 'nandesuka',
                jp: {
                  ruby: '何[なん]ですか',
                  kana: 'なんですか',
                  romaji: 'nan desu ka',
                  tts: 'なんですか',
                },
                role: 'expr',
                gloss: { en: 'what is it? (nan desu ka)', es: '¿qué es? (nan desu ka)' },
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
            ],
            acceptedTileSequences: [['arigatou', 'wa', 'eigo', 'de', 'nandesuka']],
            solution: {
              ruby: '「ありがとう」は 英語[えいご]で 何[なん]ですか。',
              kana: '「ありがとう」は えいごで なんですか。',
              romaji: '“Arigatou” wa eigo de nan desu ka.',
              tts: '「ありがとう」は英語でなんですか。',
            },
            grammarNote: {
              en: 'Languages count as tools/means too! Use 「Word」は [Language] で 何ですか (nan desu ka) to ask how to say a word in another language.',
              es: 'Los idiomas también cuentan como medios. Usa 「Palabra」は [Idioma] で 何ですか (nan desu ka) para preguntar cómo se dice algo en otro idioma.',
            },
            mistakeHints: [
              {
                triggerTileId: 'ni',
                message: {
                  en: 'To say "in English" (or "in Japanese"), use で (英語で), not に!',
                  es: 'Para decir "en inglés" (o "en japonés"), usa で (英語で), no に.',
                },
              },
              {
                triggerTileId: 'o',
                message: {
                  en: 'Mark the language with means particle で: 英語で 何ですか!',
                  es: 'Marca el idioma con la partícula de medio で: 英語で 何ですか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '「Thank you」ですね！わかりましたよ！',
                kana: '「サンキュー」ですね！わかりましたよ！',
                romaji: '“Thank you” desu ne! Wakarimashita yo!',
                tts: 'サンキューですね！わかりましたよ！',
              },
              translation: {
                en: 'It’s “Thank you”! I got it!',
                es: '¡Es “Thank you”! ¡Me la sé!',
              },
            },
          },
          {
            id: 'c7-3',
            chapter: 7,
            grammarTag: {
              en: '人[ひと] に N を あげます · Giving',
              es: '人[ひと] に N を あげます · Dar',
            },
            npcLine: {
              ruby: 'きょうは けんじさんの 誕生日[たんじょうび]ですね！',
              kana: 'きょうは けんじさんの たんじょうびですね！',
              romaji: 'Kyou wa Kenji-san no tanjoubi desu ne!',
            },
            npcTranslation: {
              en: 'Today is Kenji’s birthday, isn’t it!',
              es: 'Hoy es el cumpleaños de Kenji, ¿verdad?',
            },
            prompt: {
              en: 'Tell Haruka: "I gave Kenji a shirt."',
              es: 'Dile a Haruka: "Le regalé una camisa a Kenji".',
            },
            tiles: [
              {
                id: 'kenjisan',
                jp: { ruby: 'けんじさん', kana: 'けんじさん', romaji: 'Kenji-san' },
                role: 'noun',
                gloss: { en: 'Kenji', es: 'Kenji' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'shatsu',
                jp: { ruby: 'シャツ', kana: 'シャツ', romaji: 'shatsu' },
                role: 'noun',
                gloss: { en: 'shirt', es: 'camisa' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'agemashita',
                jp: {
                  ruby: 'あげました',
                  kana: 'あげました',
                  romaji: 'agemashita',
                },
                role: 'verb',
                gloss: { en: 'gave (agemashita)', es: 'regalé / di (agemashita)' },
              },
              {
                id: 'moraimashita',
                jp: {
                  ruby: 'もらいました',
                  kana: 'もらいました',
                  romaji: 'moraimashita',
                },
                role: 'verb',
                gloss: {
                  en: 'received (moraimashita)',
                  es: 'recibí (moraimashita)',
                },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
            ],
            acceptedTileSequences: [['kenjisan', 'ni', 'shatsu', 'o', 'agemashita']],
            solution: {
              ruby: 'けんじさんに シャツを あげました。',
              kana: 'けんじさんに シャツを あげました。',
              romaji: 'Kenji-san ni shatsu o agemashita.',
            },
            grammarNote: {
              en: 'With verbs of giving or doing something for someone (あげます, 貸します, 教えます, 送ります), mark the recipient with に and the item with を.',
              es: 'Con verbos que expresan dar o hacer algo hacia otra persona (あげます, 貸します, 教えます, 送ります), marca al destinatario con に y el objeto con を.',
            },
            mistakeHints: [
              {
                triggerTileId: 'moraimashita',
                message: {
                  en: 'もらいました means you RECEIVED the shirt! Since YOU gave it to Kenji, use あげました.',
                  es: 'もらいました significa que tú RECIBISTE la camisa. Como tú se la diste a Kenji, usa あげました.',
                },
              },
              {
                triggerTileId: 'de',
                message: {
                  en: 'Mark the person receiving the gift with に (けんじさんに), not で!',
                  es: 'Marca a la persona que recibe el regalo con に (けんじさんに), no con で.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、いいですね！わたしは けんじさんに 本[ほん]を あげました。',
                kana: 'わあ、いいですね！わたしは けんじさんに ほんを あげました。',
                romaji: 'Waa, ii desu ne! Watashi wa Kenji-san ni hon o agemashita.',
              },
              translation: {
                en: 'Oh, how nice! I gave Kenji a book.',
                es: '¡Qué buena idea! Yo le regalé un libro a Kenji.',
              },
            },
          },
          {
            id: 'c7-4',
            chapter: 7,
            grammarTag: {
              en: '人[ひと] から・に N を もらいます · Receiving',
              es: '人[ひと] から・に N を もらいます · Recibir',
            },
            npcLine: {
              ruby: 'わあ、その カメラは いつ 買[か]いましたか。',
              kana: 'わあ、その カメラは いつ かいましたか。',
              romaji: 'Waa, sono kamera wa itsu kaimashita ka.',
            },
            npcTranslation: {
              en: 'Whoa, when did you buy that camera?',
              es: '¡Qué linda cámara! ¿Cuándo la compraste?',
            },
            prompt: {
              en: 'Tell Haruka: "I received this camera from my father."',
              es: 'Dile a Haruka: "Recibí esta cámara de mi papá".',
            },
            tiles: [
              {
                id: 'chichi',
                jp: { ruby: '父[ちち]', kana: 'ちち', romaji: 'chichi' },
                role: 'noun',
                gloss: { en: '(my) father', es: '(mi) papá' },
              },
              {
                id: 'kara',
                jp: { ruby: 'から', kana: 'から', romaji: 'kara' },
                role: 'particle',
                gloss: { en: 'particle (kara)', es: 'partícula (kara)' },
              },
              {
                id: 'kono',
                jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
                role: 'adj',
                gloss: { en: 'this', es: 'esta' },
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
                id: 'moraimashita',
                jp: {
                  ruby: 'もらいました',
                  kana: 'もらいました',
                  romaji: 'moraimashita',
                },
                role: 'verb',
                gloss: {
                  en: 'received (moraimashita)',
                  es: 'recibí (moraimashita)',
                },
              },
              {
                id: 'agemashita',
                jp: {
                  ruby: 'あげました',
                  kana: 'あげました',
                  romaji: 'agemashita',
                },
                role: 'verb',
                gloss: { en: 'gave (agemashita)', es: 'di (agemashita)' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
            ],
            acceptedTileSequences: [
              ['chichi', 'kara', 'kono', 'kamera', 'o', 'moraimashita'],
            ],
            solution: {
              ruby: '父[ちち]から この カメラを もらいました。',
              kana: 'ちちから この カメラを もらいました。',
              romaji: 'Chichi kara kono kamera o moraimashita.',
            },
            extraAcceptedInputs: [
              '父にこのカメラをもらいました',
              'ちちにこのカメラをもらいました',
              'chichi ni kono kamera o moraimashita',
            ],
            grammarNote: {
              en: 'With もらいます ("receive"), 借ります ("borrow"), and 習います ("learn"), mark the giver with either から or に: 父から / 父に もらいました. (For institutions like a company or bank, use から.)',
              es: 'Con もらいます ("recibir"), 借ります ("pedir prestado") y 習います ("aprender"), marca a la persona de quien recibes con から o に: 父から / 父に もらいました. (Con instituciones como una empresa o un banco, usa から).',
            },
            mistakeHints: [
              {
                triggerTileId: 'agemashita',
                message: {
                  en: 'あげました means you GAVE it away! To say you RECEIVED the camera from your father, use もらいました.',
                  es: 'あげました significa que tú la DISTE. Para decir que RECIBISTE la cámara de tu papá, usa もらいました.',
                },
              },
              {
                triggerTileId: 'de',
                message: {
                  en: 'Use から (or に) to mark the person you received something from: 父から もらいました.',
                  es: 'Usa から (o に) para marcar de quién recibiste algo: 父から もらいました.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、お父[とう]さんから もらいましたか！いいですね！',
                kana: 'わあ、おとうさんから もらいましたか！いいですね！',
                romaji: 'Waa, otousan kara moraimashita ka! Ii desu ne!',
              },
              translation: {
                en: 'Oh, you got it from your dad! How wonderful!',
                es: '¡Ah, te la dio tu papá! ¡Qué lindo regalo!',
              },
            },
          },
          {
            id: 'c7-5',
            chapter: 7,
            grammarTag: {
              en: 'もう V-ましたか · Already?',
              es: 'もう V-ましたか · ¿Ya?',
            },
            npcLine: {
              ruby: 'あ、もう 1時[いちじ]ですね！',
              kana: 'あ、もう いちじですね！',
              romaji: 'A, mou ichiji desu ne!',
              tts: 'あ、もう いちじですね！',
            },
            npcTranslation: {
              en: 'Oh, it is already 1 o’clock!',
              es: '¡Uy, ya es la una!',
            },
            prompt: {
              en: 'Ask Haruka: "Have you eaten lunch yet?"',
              es: 'Pregúntale a Haruka: "¿Ya almorzaste?"',
            },
            tiles: [
              {
                id: 'mou',
                jp: { ruby: 'もう', kana: 'もう', romaji: 'mou' },
                role: 'time',
                gloss: { en: 'already (mou)', es: 'ya (mou)' },
              },
              {
                id: 'hirugohan',
                jp: {
                  ruby: '昼[ひる]ごはん',
                  kana: 'ひるごはん',
                  romaji: 'hirugohan',
                },
                role: 'noun',
                gloss: { en: 'lunch', es: 'almuerzo' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'tabemashitaka',
                jp: {
                  ruby: '食[た]べましたか',
                  kana: 'たべましたか',
                  romaji: 'tabemashita ka',
                },
                role: 'verb',
                gloss: { en: 'ate? (mashita ka)', es: '¿comiste? (mashita ka)' },
              },
              {
                id: 'tabemasuka',
                jp: {
                  ruby: '食[た]べますか',
                  kana: 'たべますか',
                  romaji: 'tabemasu ka',
                },
                role: 'verb',
                gloss: { en: 'eat? (masu ka)', es: '¿comes? (masu ka)' },
              },
              {
                id: 'mada',
                jp: { ruby: 'まだ', kana: 'まだ', romaji: 'mada' },
                role: 'time',
                gloss: { en: 'not yet (mada)', es: 'todavía no (mada)' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
            ],
            acceptedTileSequences: [['mou', 'hirugohan', 'o', 'tabemashitaka']],
            solution: {
              ruby: 'もう 昼[ひる]ごはんを 食[た]べましたか。',
              kana: 'もう ひるごはんを たべましたか。',
              romaji: 'Mou hirugohan o tabemashita ka.',
            },
            grammarNote: {
              en: 'もう V-ましたか asks "Have you already done V?" Answer はい、もう V-ました ("Yes, I already did") or いいえ、まだです ("No, not yet").',
              es: 'もう V-ましたか pregunta "¿Ya hiciste V?". Se responde はい、もう V-ました ("Sí, ya lo hice") o いいえ、まだです ("No, todavía no").',
            },
            mistakeHints: [
              {
                triggerTileId: 'tabemasuka',
                message: {
                  en: 'もう ("already") asks about a completed action, so always pair it with past tense ましたか (食べましたか)!',
                  es: 'もう ("ya") pregunta por una acción terminada, así que siempre va con el pasado ましたか (食べましたか).',
                },
              },
              {
                triggerTileId: 'mada',
                message: {
                  en: 'まだ is for answering "not yet" (いいえ、まだです). Use もう to ask "Have you already...?"!',
                  es: 'まだ sirve para responder "todavía no" (いいえ、まだです). Usa もう para preguntar "¿Ya...?".',
                },
              },
              {
                triggerTileId: 'ga',
                message: {
                  en: 'Mark the meal with direct object particle を: 昼ごはんを 食べましたか.',
                  es: 'Marca el almuerzo con la partícula de objeto directo を: 昼ごはんを 食べましたか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いいえ、まだです！これから いっしょに 食[た]べましょう！',
                kana: 'いいえ、まだです！これから いっしょに たべましょう！',
                romaji: 'Iie, mada desu! Korekara issho ni tabemashou!',
              },
              translation: {
                en: 'No, not yet! Let’s eat together right now!',
                es: '¡No, todavía no! ¡Almorcemos juntos ahora!',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act7-1': {
        jp: {
          ruby: 'きょうは ありがとうございました！また うちで いっしょに ごはんを 食[た]べましょうね。',
          kana: 'きょうは ありがとうございました！また うちで いっしょに ごはんを たべましょうね。',
          romaji:
            'Kyou wa arigatou gozaimashita! Mata uchi de issho ni gohan o tabemashou ne.',
        },
        tr: {
          en: 'Thank you for visiting today! Let’s share a meal at home again soon.',
          es: '¡Gracias por venir hoy! Volvamos a comer juntos en casa pronto.',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp7-1',
        formula: '道具[どうぐ]・言語[げんご] で V(ます)',
        title: {
          en: 'Tools, Means & Languages with で',
          es: 'Herramientas, medios e idiomas con で',
        },
        explanation: {
          en: 'Particle で marks the tool, device, or language used to do something: はしで 食べます (eat with chopsticks), 日本語で 書きます (write in Japanese).',
          es: 'La partícula で indica la herramienta, el aparato o el idioma que usas para hacer algo: はしで 食べます (comer con palillos), 日本語で 書きます (escribir en japonés).',
        },
        example: {
          ruby: 'パソコンで メールを 送[おく]りました。',
          kana: 'パソコンで メールを おくりました。',
          romaji: 'Pasokon de meeru o okurimashita.',
        },
        exampleTranslation: {
          en: 'I sent an email on my computer.',
          es: 'Mandé un correo en la computadora.',
        },
      },
      {
        id: 'gp7-2',
        formula: '人[ひと] に N を あげます・貸[か]します・教[おし]えます',
        title: {
          en: 'Giving to Someone with に',
          es: 'Dar, prestar o enseñar con に',
        },
        explanation: {
          en: 'With outward actions directed toward a person (あげます give, 貸します lend, 教えます teach, かけます call), mark the recipient with particle に.',
          es: 'Con acciones dirigidas hacia otra persona (あげます dar, 貸します prestar, 教えます enseñar, かけます llamar), marca al destinatario con la partícula に.',
        },
        example: {
          ruby: '友達[ともだち]に 日本語[にほんご]を 教[おし]えました。',
          kana: 'ともだちに にほんごを おしえました。',
          romaji: 'Tomodachi ni Nihongo o oshiemashita.',
          tts: 'ともだちに にほんごを おしえました。',
        },
        exampleTranslation: {
          en: 'I taught Japanese to my friend.',
          es: 'Le enseñé japonés a mi amigo.',
        },
      },
      {
        id: 'gp7-3',
        formula: '人[ひと] に・から N を もらいます・借[か]ります・習[なら]います',
        title: {
          en: 'Receiving from Someone with に / から',
          es: 'Recibir, pedir prestado o aprender con に / から',
        },
        explanation: {
          en: 'With inward actions (もらいます receive, 借ります borrow, 習います learn), mark the person with either に or から. When the source is a company, school, or bank, use から.',
          es: 'Con acciones que recibes de alguien (もらいます recibir, 借ります pedir prestado, 習います aprender), marca a la persona con に o から. Si el origen es una empresa, escuela o banco, usa から.',
        },
        example: {
          ruby: 'はるかさんに 辞書[じしょ]を 借[か]りました。',
          kana: 'はるかさんに じしょを かりました。',
          romaji: 'Haruka-san ni jisho o karimashita.',
        },
        exampleTranslation: {
          en: 'I borrowed a dictionary from Haruka.',
          es: 'Le pedí prestado un diccionario a Haruka.',
        },
      },
      {
        id: 'gp7-4',
        formula: 'もう V-ましたか ／ はい、もう V-ました ／ いいえ、まだです',
        title: {
          en: 'Asking "Already?" & Answering "Not Yet"',
          es: 'Preguntar "¿Ya...?" y responder "Todavía no"',
        },
        explanation: {
          en: 'もう + V-ましたか asks whether something has already been completed. For a negative answer, always say いいえ、まだです ("No, not yet") rather than V-ませんでした.',
          es: 'もう + V-ましたか pregunta si una acción ya se realizó. Para responder que no, di siempre いいえ、まだです ("No, todavía no") en lugar de V-ませんでした.',
        },
        example: {
          ruby: 'もう 切符[きっぷ]を 買[か]いましたか。— いいえ、まだです。',
          kana: 'もう きっぷを かいましたか。— いいえ、まだです。',
          romaji: 'Mou kippu o kaimashita ka. — Iie, mada desu.',
          tts: 'もう きっぷを かいましたか。いいえ、まだです。',
        },
        exampleTranslation: {
          en: 'Have you bought the ticket yet? — No, not yet.',
          es: '¿Ya compraste el boleto? — No, todavía no.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v7-1',
        jp: { ruby: 'あげます', kana: 'あげます', romaji: 'agemasu' },
        meaning: { en: 'to give', es: 'dar / regalar' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v7-2',
        jp: { ruby: 'もらいます', kana: 'もらいます', romaji: 'moraimasu' },
        meaning: { en: 'to receive', es: 'recibir' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v7-3',
        jp: { ruby: '貸[か]します', kana: 'かします', romaji: 'kashimasu' },
        meaning: { en: 'to lend', es: 'prestar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v7-4',
        jp: { ruby: '借[か]ります', kana: 'かります', romaji: 'karimasu' },
        meaning: { en: 'to borrow', es: 'pedir prestado' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v7-5',
        jp: { ruby: '教[おし]えます', kana: 'おしえます', romaji: 'oshiemasu' },
        meaning: { en: 'to teach', es: 'enseñar' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v7-6',
        jp: { ruby: '習[なら]います', kana: 'ならいます', romaji: 'naraimasu' },
        meaning: { en: 'to learn', es: 'aprender' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v7-7',
        jp: { ruby: '送[おく]ります', kana: 'おくります', romaji: 'okurimasu' },
        meaning: { en: 'to send', es: 'enviar / mandar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v7-8',
        jp: { ruby: '切[き]ります', kana: 'きります', romaji: 'kirimasu' },
        meaning: { en: 'to cut', es: 'cortar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v7-9',
        jp: { ruby: 'はし', kana: 'はし', romaji: 'hashi' },
        meaning: { en: 'chopsticks', es: 'palillos' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v7-10',
        jp: { ruby: 'パソコン', kana: 'パソコン', romaji: 'pasokon' },
        meaning: { en: 'personal computer', es: 'computadora' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v7-11',
        jp: { ruby: 'メール', kana: 'メール', romaji: 'meeru' },
        meaning: { en: 'email', es: 'correo electrónico' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v7-12',
        jp: { ruby: '花[はな]', kana: 'はな', romaji: 'hana' },
        meaning: { en: 'flower', es: 'flor' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v7-13',
        jp: { ruby: 'もう', kana: 'もう', romaji: 'mou' },
        meaning: { en: 'already', es: 'ya' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
      {
        id: 'v7-14',
        jp: { ruby: 'まだ', kana: 'まだ', romaji: 'mada' },
        meaning: { en: 'not yet / still', es: 'todavía (no)' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
    ],
    completeTitle: {
      en: 'Chapter 7 Complete!',
      es: '¡Capítulo 7 completado!',
    },
    completeBody: {
      en: 'You mastered tools and languages with で, giving and receiving with あげます・もらいます, and もう V-ましたか at Haruka’s home.',
      es: 'Dominaste las herramientas y los idiomas con で, dar y recibir con あげます y もらいます, y la forma もう V-ましたか en casa de Haruka.',
    },
  },

  // =========================================================================
  // CHAPTER 8 · い-ADJECTIVES & な-ADJECTIVES (KYOTO TEMPLE · MIKA)
  // =========================================================================
  {
    id: 8,
    unit: 'u2',
    title: {
      en: 'い-Adjectives & な-Adjectives',
      es: 'Adjetivos -い y adjetivos -な',
    },
    grammarSummary: {
      en: 'Describe people and places with い- and な-adjectives, ask impressions with どうですか and どんな N, and connect contrasts with 〜が、〜.',
      es: 'Describe personas y lugares con adjetivos -い y -な, pide opiniones con どうですか y どんな N, y expresa contrastes con 〜が、〜.',
    },
    keyPattern: 'い／くないです ・ な／じゃありません ・ どうですか ・ 〜が、〜',
    sceneTint: 'golden',
    acts: [
      {
        id: 'act8-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：京都[きょうと]の お寺[てら]',
          kana: 'だいいちまく：きょうとの おてら',
          romaji: 'Dai-ichimaku: Kyouto no otera',
          tts: 'だいいちまく、きょうとの おてら',
        },
        title: {
          en: 'Act 1 · Autumn Afternoon in Kyoto',
          es: 'Acto 1 · Tarde de otoño en Kioto',
        },
        timeOfDay: { en: 'Saturday · 3:30 PM', es: 'Sábado · 3:30 p. m.' },
        location: {
          en: 'Higashiyama Temple · Kyoto',
          es: 'Templo de Higashiyama · Kioto',
        },
        characterId: 'mika',
        backgroundUrl: '/art/scene-kyoto-temple.jpg',
        introLine: {
          ruby: 'わあ、ここは 京都[きょうと]の 有名[ゆうめい]な お寺[てら]ですね！とても 静[しず]かです。京都[きょうと]は どうですか。',
          kana: 'わあ、ここは きょうとの ゆうめいな おてらですね！とても しずかです。きょうとは どうですか。',
          romaji:
            'Waa, koko wa Kyouto no yuumei na otera desu ne! Totemo shizuka desu. Kyouto wa dou desu ka.',
        },
        introTranslation: {
          en: 'Whoa, this is a famous temple in Kyoto! It is so quiet. How do you find Kyoto?',
          es: '¡Mira, este es un templo famoso de Kioto! Es muy tranquilo. ¿Qué te parece Kioto?',
        },
        stampTitle: {
          en: 'Kyoto Pagoda Stamp',
          es: 'Sello: Pagoda de Kioto',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard · Golden Temple in Kyoto',
            es: 'Postal · Templo dorado en Kioto',
          },
          jp: {
            ruby: 'みかさんと 京都[きょうと]へ 行[い]きました。京都[きょうと]の お寺[てら]は 古[ふる]いですが、とても きれいです。庭[にわ]は 静[しず]かです。そして、京都[きょうと]の 食[た]べ物[もの]は おいしいです。',
            kana: 'みかさんと きょうとへ いきました。きょうとの おてらは ふるいですが、とても きれいです。にわは しずかです。そして、きょうとの たべものは おいしいです。',
            romaji:
              'Mika-san to Kyouto e ikimashita. Kyouto no otera wa furui desu ga, totemo kirei desu. Niwa wa shizuka desu. Soshite, Kyouto no tabemono wa oishii desu.',
          },
          translation: {
            en: 'I went to Kyoto with Mika. Kyoto’s temples are old, yet very beautiful. The garden is quiet. And Kyoto’s food is delicious.',
            es: 'Fui a Kioto con Mika. Los templos de Kioto son antiguos, pero muy lindos. El jardín es tranquilo. Además, la comida de Kioto es deliciosa.',
          },
        },
        hotspots: [
          {
            id: 'hs8-1',
            x: 64,
            y: 24,
            label: { en: 'Three-Story Pagoda', es: 'Pagoda de tres pisos' },
            word: {
              ruby: '有名[ゆうめい]な お寺[てら]',
              kana: 'ゆうめいな おてら',
              romaji: 'yuumei na otera',
            },
            example: {
              ruby: '京都[きょうと]の お寺[てら]は 古[ふる]いですが、とても きれいです。',
              kana: 'きょうとの おてらは ふるいですが、とても きれいです。',
              romaji: 'Kyouto no otera wa furui desu ga, totemo kirei desu.',
            },
            exampleTranslation: {
              en: 'Kyoto’s temples are old, but very beautiful.',
              es: 'Los templos de Kioto son antiguos, pero muy lindos.',
            },
            grammarTip: {
              en: '有名 (famous) ends in an "-i" sound, yet it is a な-adjective! Always link it to a noun with な: 有名な お寺.',
              es: '有名 (famoso) termina en sonido "i", pero es un adjetivo -な. Únelo siempre al sustantivo con な: 有名な お寺.',
            },
          },
          {
            id: 'hs8-2',
            x: 24,
            y: 78,
            label: { en: 'Koi Pond & Garden', es: 'Estanque de carpas koi y jardín' },
            word: {
              ruby: '静[しず]かな 庭[にわ]',
              kana: 'しずかな にわ',
              romaji: 'shizuka na niwa',
            },
            example: {
              ruby: 'この 庭[にわ]は とても 静[しず]かです。',
              kana: 'この にわは とても しずかです。',
              romaji: 'Kono niwa wa totemo shizuka desu.',
            },
            exampleTranslation: {
              en: 'This garden is very quiet.',
              es: 'Este jardín es muy tranquilo.',
            },
            grammarTip: {
              en: 'Keep な before a noun (静かな 庭), but drop な before です at the end of a sentence (庭は 静かです).',
              es: 'Conserva な antes de un sustantivo (静かな 庭), pero quita な antes de です al final de la oración (庭は 静かです).',
            },
          },
          {
            id: 'hs8-3',
            x: 43,
            y: 48,
            label: { en: 'Autumn Maple Tree', es: 'Arce de otoño' },
            word: {
              ruby: 'きれい',
              kana: 'きれい',
              romaji: 'kirei',
            },
            example: {
              ruby: 'あの 赤[あか]い 木[き]は とても きれいです。',
              kana: 'あの あかい きは とても きれいです。',
              romaji: 'Ano akai ki wa totemo kirei desu.',
            },
            exampleTranslation: {
              en: 'That red tree is very pretty.',
              es: 'Ese árbol rojo es muy lindo.',
            },
            grammarTip: {
              en: 'Watch the classic Ch. 8 trap! きれい looks like an い-adjective, but it is a な-adjective: きれいな 木, きれいじゃありません.',
              es: '¡Ojo con la trampa clásica del Cap. 8! きれい parece un adjetivo -い, pero es un adjetivo -な: きれいな 木, きれいじゃありません.',
            },
            puzzle: {
              type: 'camera',
              prompt: {
                en: 'Mika frames the autumn temple in her camera! Pick the grammatically correct caption for "It is a pretty temple":',
                es: '¡Mika encuadra el templo de otoño con su cámara! Elige el pie de foto correcto para "Es un templo lindo":',
              },
              promptJp: {
                ruby: 'どんな お寺[てら]ですか。',
                kana: 'どんな おてらですか。',
                romaji: 'Donna otera desu ka.',
              },
              options: [
                {
                  id: 'hs8-opt-na',
                  label: {
                    en: 'きれいな お寺です。',
                    es: 'きれいな お寺です。',
                  },
                  jp: {
                    ruby: 'きれいな お寺[てら]です。',
                    kana: 'きれいな おてらです。',
                    romaji: 'Kirei na otera desu.',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Click! Perfect shot! Even though きれい ends in い, it is a な-adjective and takes な before a noun.',
                    es: '¡Clic, foto perfecta! Aunque きれい termina en い, es un adjetivo -な y lleva な antes del sustantivo.',
                  },
                },
                {
                  id: 'hs8-opt-bare',
                  label: {
                    en: 'きれい お寺です。',
                    es: 'きれい お寺です。',
                  },
                  jp: {
                    ruby: 'きれい お寺[てら]です。',
                    kana: 'きれい おてらです。',
                    romaji: 'Kirei otera desu.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Tricky trap! きれい is a な-adjective, so it needs な right before お寺: きれいな お寺です.',
                    es: '¡Trampa clásica! きれい es un adjetivo -な, así que necesita な antes de お寺: きれいな お寺です.',
                  },
                },
                {
                  id: 'hs8-opt-kunai',
                  label: {
                    en: 'きれくない お寺です。',
                    es: 'きれくない お寺です。',
                  },
                  jp: {
                    ruby: 'きれくない お寺[てら]です。',
                    kana: 'きれくない おてらです。',
                    romaji: 'Kirekunai otera desu.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Remember: きれい is a な-adjective (negative: きれいじゃありません), never conjugated like an い-adjective!',
                    es: 'Recuerda: きれい es un adjetivo -な (negativo: きれいじゃありません); nunca se conjuga como adjetivo -い.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Autumn Lens Stamp',
                es: 'Sello: Lente de otoño',
              },
            },
          },
          {
            id: 'hs8-4',
            x: 81,
            y: 82,
            label: { en: 'Bamboo Water Basin', es: 'Fuente de bambú' },
            word: {
              ruby: '冷[つめ]たい',
              kana: 'つめたい',
              romaji: 'tsumetai',
            },
            example: {
              ruby: 'この 水[みず]は とても 冷[つめ]たいです。',
              kana: 'この みずは とても つめたいです。',
              romaji: 'Kono mizu wa totemo tsumetai desu.',
            },
            exampleTranslation: {
              en: 'This water is very cold.',
              es: 'Esta agua está muy fría.',
            },
            grammarTip: {
              en: 'Use 冷たい for cold things/drinks you touch (water, tea), and 寒い for cold weather or rooms!',
              es: 'Usa 冷たい para cosas o bebidas frías al tacto (agua, té), y 寒い para el clima o el ambiente frío.',
            },
          },
        ],
        challenges: [
          {
            id: 'c8-1',
            chapter: 8,
            grammarTag: {
              en: 'な形容詞[けいようし] + な + N · Noun Modifier',
              es: 'な形容詞[けいようし] + な + N · Modificador de sustantivo',
            },
            npcLine: {
              ruby: '京都[きょうと]は どんな 町[まち]ですか。',
              kana: 'きょうとは どんな まちですか。',
              romaji: 'Kyouto wa donna machi desu ka.',
            },
            npcTranslation: {
              en: 'What kind of town is Kyoto?',
              es: '¿Qué tipo de ciudad es Kioto?',
            },
            prompt: {
              en: 'Tell Mika: "Kyoto is a quiet town."',
              es: 'Dile a Mika: "Kioto es una ciudad tranquila".',
            },
            tiles: [
              {
                id: 'kyouto',
                jp: { ruby: '京都[きょうと]', kana: 'きょうと', romaji: 'Kyouto' },
                role: 'noun',
                gloss: { en: 'Kyoto', es: 'Kioto' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'shizukana',
                jp: {
                  ruby: '静[しず]かな',
                  kana: 'しずかな',
                  romaji: 'shizuka na',
                },
                role: 'adj',
                gloss: { en: 'quiet (shizuka na)', es: 'tranquila (shizuka na)' },
              },
              {
                id: 'machi',
                jp: { ruby: '町[まち]', kana: 'まち', romaji: 'machi' },
                role: 'noun',
                gloss: { en: 'town / city', es: 'ciudad / pueblo' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'expr',
                gloss: { en: 'is (desu)', es: 'es (desu)' },
              },
              {
                id: 'shizuka',
                jp: { ruby: '静[しず]か', kana: 'しずか', romaji: 'shizuka' },
                role: 'adj',
                gloss: { en: 'quiet (shizuka)', es: 'tranquila (shizuka)' },
              },
              {
                id: 'shizukano',
                jp: {
                  ruby: '静[しず]かの',
                  kana: 'しずかの',
                  romaji: 'shizuka no',
                },
                role: 'adj',
                gloss: { en: 'quiet (shizuka no)', es: 'tranquila (shizuka no)' },
              },
            ],
            acceptedTileSequences: [['kyouto', 'wa', 'shizukana', 'machi', 'desu']],
            solution: {
              ruby: '京都[きょうと]は 静[しず]かな 町[まち]です。',
              kana: 'きょうとは しずかな まちです。',
              romaji: 'Kyouto wa shizuka na machi desu.',
            },
            grammarNote: {
              en: 'When a な-adjective comes directly before a noun, keep な to connect them: 静かな 町 ("a quiet town").',
              es: 'Cuando un adjetivo -な va directamente antes de un sustantivo, conserva な para unirlos: 静かな 町 ("una ciudad tranquila").',
            },
            mistakeHints: [
              {
                triggerTileId: 'shizuka',
                message: {
                  en: 'Don’t forget な when placing a な-adjective before a noun: 静かな 町です!',
                  es: 'No olvides な cuando el adjetivo -な va antes de un sustantivo: 静かな 町です.',
                },
              },
              {
                triggerTileId: 'shizukano',
                message: {
                  en: 'の connects two nouns — な-adjectives link to nouns with な (静かな 町), never の!',
                  es: 'の conecta dos sustantivos; los adjetivos -な se unen al sustantivo con な (静かな 町), nunca con の.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですね！とても すてきな 所[ところ]ですね。',
                kana: 'そうですね！とても すてきな ところですね。',
                romaji: 'Sou desu ne! Totemo suteki na tokoro desu ne.',
                tts: 'そうですね！とても すてきな ところですね。',
              },
              translation: {
                en: 'That’s true! What a lovely place.',
                es: '¡Tienes razón! Es un lugar precioso.',
              },
            },
          },
          {
            id: 'c8-2',
            chapter: 8,
            grammarTag: {
              en: 'い形容詞[けいようし]（〜くないです）· Negative',
              es: 'い形容詞[けいようし]（〜くないです）· Negación',
            },
            npcLine: {
              ruby: 'きょうは 暑[あつ]いですか。',
              kana: 'きょうは あついですか。',
              romaji: 'Kyou wa atsui desu ka.',
            },
            npcTranslation: {
              en: 'Is it hot today?',
              es: '¿Hace calor hoy?',
            },
            prompt: {
              en: 'Answer Mika: "No, it is not very hot."',
              es: 'Respóndele a Mika: "No, no hace mucho calor".',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ、', kana: 'いいえ、', romaji: 'iie,' },
                role: 'expr',
                gloss: { en: 'no,', es: 'no,' },
              },
              {
                id: 'amari',
                jp: { ruby: 'あまり', kana: 'あまり', romaji: 'amari' },
                role: 'expr',
                gloss: { en: 'not very (amari)', es: 'no mucho (amari)' },
              },
              {
                id: 'atsukunaidesu',
                jp: {
                  ruby: '暑[あつ]くないです',
                  kana: 'あつくないです',
                  romaji: 'atsukunai desu',
                },
                role: 'adj',
                gloss: {
                  en: 'not hot (atsukunai desu)',
                  es: 'no hace calor (atsukunai desu)',
                },
              },
              {
                id: 'atsuijaarimasen',
                jp: {
                  ruby: '暑[あつ]いじゃありません',
                  kana: 'あついじゃありません',
                  romaji: 'atsui ja arimasen',
                },
                role: 'adj',
                gloss: {
                  en: 'not hot (atsui ja arimasen)',
                  es: 'no hace calor (atsui ja arimasen)',
                },
              },
              {
                id: 'totemo',
                jp: { ruby: 'とても', kana: 'とても', romaji: 'totemo' },
                role: 'expr',
                gloss: { en: 'very (totemo)', es: 'muy (totemo)' },
              },
              {
                id: 'atsuidesu',
                jp: {
                  ruby: '暑[あつ]いです',
                  kana: 'あついです',
                  romaji: 'atsui desu',
                },
                role: 'adj',
                gloss: { en: 'hot (atsui desu)', es: 'caluroso (atsui desu)' },
              },
            ],
            acceptedTileSequences: [['iie', 'amari', 'atsukunaidesu']],
            solution: {
              ruby: 'いいえ、あまり 暑[あつ]くないです。',
              kana: 'いいえ、あまり あつくないです。',
              romaji: 'Iie, amari atsukunai desu.',
            },
            extraAcceptedInputs: [
              'いいえ、あまり暑くありません',
              'いいえ、あまりあつくありません',
              'iie, amari atsuku arimasen',
            ],
            grammarNote: {
              en: 'To negate an い-adjective, replace the final い with くないです (暑い → 暑くないです). Pair あまり ("not very") only with negative endings! (Exception: いいです → よくないです.)',
              es: 'Para negar un adjetivo -い, cambia la い final por くないです (暑い → 暑くないです). Combina あまり ("no mucho") solo con formas negativas. (Excepción: いいです → よくないです).',
            },
            mistakeHints: [
              {
                triggerTileId: 'atsuijaarimasen',
                message: {
                  en: '暑い is an い-adjective! Never attach じゃありません — drop い and add くないです: 暑くないです.',
                  es: '暑い es un adjetivo -い. Nunca uses じゃありません: quita la い y agrega くないです (暑くないです).',
                },
              },
              {
                triggerTileId: 'totemo',
                message: {
                  en: 'とても pairs with affirmative sentences. For "not very" with a negative, use あまり!',
                  es: 'とても va con oraciones afirmativas. Para decir "no muy" o "no mucho" en negativo, usa あまり.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですね、とても いいですね！',
                kana: 'そうですね、とても いいですね！',
                romaji: 'Sou desu ne, totemo ii desu ne!',
              },
              translation: {
                en: 'Right, it feels really nice!',
                es: '¡Es verdad, está muy agradable!',
              },
            },
          },
          {
            id: 'c8-3',
            chapter: 8,
            grammarTag: {
              en: 'な形容詞[けいようし]（〜じゃありません）· Negative',
              es: 'な形容詞[けいようし]（〜じゃありません）· Negación',
            },
            npcLine: {
              ruby: 'この お寺[てら]は にぎやかですか。',
              kana: 'この おてらは にぎやかですか。',
              romaji: 'Kono otera wa nigiyaka desu ka.',
            },
            npcTranslation: {
              en: 'Is this temple lively and crowded?',
              es: '¿Este templo es bullicioso?',
            },
            prompt: {
              en: 'Answer Mika: "No, it is not lively."',
              es: 'Respóndele a Mika: "No, no es bullicioso".',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ、', kana: 'いいえ、', romaji: 'iie,' },
                role: 'expr',
                gloss: { en: 'no,', es: 'no,' },
              },
              {
                id: 'nigiyaka',
                jp: { ruby: 'にぎやか', kana: 'にぎやか', romaji: 'nigiyaka' },
                role: 'adj',
                gloss: { en: 'lively / bustling', es: 'bullicioso / animado' },
              },
              {
                id: 'jaarimasen',
                jp: {
                  ruby: 'じゃありません',
                  kana: 'じゃありません',
                  romaji: 'ja arimasen',
                },
                role: 'expr',
                gloss: { en: 'is not (ja arimasen)', es: 'no es (ja arimasen)' },
              },
              {
                id: 'kunaidesu',
                jp: {
                  ruby: 'くないです',
                  kana: 'くないです',
                  romaji: 'kunai desu',
                },
                role: 'expr',
                gloss: { en: 'is not (kunai desu)', es: 'no es (kunai desu)' },
              },
              {
                id: 'na',
                jp: { ruby: 'な', kana: 'な', romaji: 'na' },
                role: 'particle',
                gloss: { en: 'linker (na)', es: 'enlace (na)' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'expr',
                gloss: { en: 'is (desu)', es: 'es (desu)' },
              },
            ],
            acceptedTileSequences: [['iie', 'nigiyaka', 'jaarimasen']],
            solution: {
              ruby: 'いいえ、にぎやかじゃありません。',
              kana: 'いいえ、にぎやかじゃありません。',
              romaji: 'Iie, nigiyaka ja arimasen.',
            },
            extraAcceptedInputs: [
              'いいえ、にぎやかではありません',
              'iie, nigiyaka dewa arimasen',
            ],
            grammarNote: {
              en: 'な-adjectives conjugate just like nouns! Drop な and add じゃありません (or ではありません): にぎやかじゃありません.',
              es: 'Los adjetivos -な se conjugan igual que los sustantivos: quita な y agrega じゃありません (o ではありません): にぎやかじゃありません.',
            },
            mistakeHints: [
              {
                triggerTileId: 'kunaidesu',
                message: {
                  en: 'くないです is only for い-adjectives! にぎやか is a な-adjective, so negate it with じゃありません.',
                  es: 'くないです es solo para adjetivos -い. にぎやか es un adjetivo -な, así que se niega con じゃありません.',
                },
              },
              {
                triggerTileId: 'na',
                message: {
                  en: 'Only use な directly before a noun! Before じゃありません, drop な: にぎやかじゃありません.',
                  es: 'Solo usa な justo antes de un sustantivo. Antes de じゃありません, quita な: にぎやかじゃありません.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ええ、とても 静[しず]かですね！写真[しゃしん]を 撮[と]りましょう！',
                kana: 'ええ、とても しずかですね！しゃしんを とりましょう！',
                romaji: 'Ee, totemo shizuka desu ne! Shashin o torimashou!',
              },
              translation: {
                en: 'Yes, it’s so peaceful! Let’s take photos!',
                es: '¡Sí, es muy tranquilo! ¡Saquemos fotos!',
              },
            },
          },
          {
            id: 'c8-4',
            chapter: 8,
            grammarTag: {
              en: 'N は どうですか · Asking Impressions',
              es: 'N は どうですか · Pedir impresiones',
            },
            npcLine: {
              ruby: '京都[きょうと]で ラーメンと すしを 食[た]べましたよ！',
              kana: 'きょうとで ラーメンと すしを たべましたよ！',
              romaji: 'Kyouto de raamen to sushi o tabemashita yo!',
            },
            npcTranslation: {
              en: 'I ate ramen and sushi in Kyoto!',
              es: '¡Comí ramen y sushi en Kioto!',
            },
            prompt: {
              en: 'Ask Mika: "How is Japanese food?"',
              es: 'Pregúntale a Mika: "¿Qué te parece la comida japonesa?"',
            },
            tiles: [
              {
                id: 'nihonno',
                jp: {
                  ruby: '日本[にほん]の',
                  kana: 'にほんの',
                  romaji: 'Nihon no',
                  tts: 'にほんの',
                },
                role: 'noun',
                gloss: { en: 'Japanese / of Japan', es: 'de Japón / japonesa' },
              },
              {
                id: 'tabemono',
                jp: {
                  ruby: '食[た]べ物[もの]',
                  kana: 'たべもの',
                  romaji: 'tabemono',
                },
                role: 'noun',
                gloss: { en: 'food', es: 'comida' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'doudesuka',
                jp: {
                  ruby: 'どうですか',
                  kana: 'どうですか',
                  romaji: 'dou desu ka',
                },
                role: 'expr',
                gloss: { en: 'how is it? (dou desu ka)', es: '¿cómo es? / ¿qué te parece? (dou desu ka)' },
              },
              {
                id: 'donna',
                jp: { ruby: 'どんな', kana: 'どんな', romaji: 'donna' },
                role: 'adj',
                gloss: { en: 'what kind of (donna)', es: 'qué tipo de (donna)' },
              },
              {
                id: 'nandesuka',
                jp: {
                  ruby: '何[なん]ですか',
                  kana: 'なんですか',
                  romaji: 'nan desu ka',
                  tts: 'なんですか',
                },
                role: 'expr',
                gloss: { en: 'what is it? (nan desu ka)', es: '¿qué es? (nan desu ka)' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
            ],
            acceptedTileSequences: [['nihonno', 'tabemono', 'wa', 'doudesuka']],
            solution: {
              ruby: '日本[にほん]の 食[た]べ物[もの]は どうですか。',
              kana: 'にほんの たべものは どうですか。',
              romaji: 'Nihon no tabemono wa dou desu ka.',
              tts: 'にほんの たべものは どうですか。',
            },
            grammarNote: {
              en: 'Use N は どうですか ("How is N?") to ask someone’s opinion or impression. Contrast with どんな N ですか ("What kind of N is it?"), which always requires a noun right after どんな.',
              es: 'Usa N は どうですか ("¿Qué te parece N?" / "¿Cómo es N?") para pedir una opinión o impresión. Compáralo con どんな N ですか ("¿Qué tipo de N es?"), donde どんな siempre va seguido de un sustantivo.',
            },
            mistakeHints: [
              {
                triggerTileId: 'donna',
                message: {
                  en: 'どんな always needs a noun after it (どんな 食べ物ですか). To ask "How is it?", use どうですか!',
                  es: 'どんな siempre necesita un sustantivo después (どんな 食べ物ですか). Para preguntar "¿Qué te parece?" o "¿Cómo es?", usa どうですか.',
                },
              },
              {
                triggerTileId: 'nandesuka',
                message: {
                  en: '何ですか asks "What is it?". To ask someone’s impression ("How is it?"), use どうですか!',
                  es: '何ですか pregunta "¿Qué es?". Para pedir una opinión ("¿Qué te parece?"), usa どうですか.',
                },
              },
              {
                triggerTileId: 'ga',
                message: {
                  en: 'Mark the topic you are asking about with は: 日本の 食べ物は どうですか.',
                  es: 'Marca el tema por el que preguntas con は: 日本の 食べ物は どうですか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'とても おいしいですが、ちょっと 高[たか]いです！',
                kana: 'とても おいしいですが、ちょっと たかいです！',
                romaji: 'Totemo oishii desu ga, chotto takai desu!',
              },
              translation: {
                en: 'It is very delicious, though a little pricey!',
                es: '¡Es riquísima, aunque un poco cara!',
              },
            },
          },
          {
            id: 'c8-5',
            chapter: 8,
            grammarTag: {
              en: '〜が、〜 · Contrasting Qualities',
              es: '〜が、〜 · Contraste de cualidades',
            },
            npcLine: {
              ruby: 'この お寺[てら]は とても 古[ふる]いですね！どうですか。',
              kana: 'この おてらは とても ふるいですね！どうですか。',
              romaji: 'Kono otera wa totemo furui desu ne! Dou desu ka.',
            },
            npcTranslation: {
              en: 'This temple is very old, isn’t it? What do you think of it?',
              es: 'Este templo es muy antiguo, ¿verdad? ¿Qué te parece?',
            },
            prompt: {
              en: 'Tell Mika: "It is old, but very pretty."',
              es: 'Dile a Mika: "Es antiguo, pero muy lindo".',
            },
            tiles: [
              {
                id: 'furuidesuga',
                jp: {
                  ruby: '古[ふる]いですが、',
                  kana: 'ふるいですが、',
                  romaji: 'furui desu ga,',
                },
                role: 'adj',
                gloss: { en: 'old, but (desu ga,)', es: 'antiguo, pero (desu ga,)' },
              },
              {
                id: 'totemo',
                jp: { ruby: 'とても', kana: 'とても', romaji: 'totemo' },
                role: 'expr',
                gloss: { en: 'very (totemo)', es: 'muy (totemo)' },
              },
              {
                id: 'kireidesu',
                jp: {
                  ruby: 'きれいです',
                  kana: 'きれいです',
                  romaji: 'kirei desu',
                },
                role: 'adj',
                gloss: { en: 'pretty (kirei desu)', es: 'lindo (kirei desu)' },
              },
              {
                id: 'furuidesu',
                jp: {
                  ruby: '古[ふる]いです、',
                  kana: 'ふるいです、',
                  romaji: 'furui desu,',
                },
                role: 'adj',
                gloss: { en: 'old (furui desu,)', es: 'antiguo (furui desu,)' },
              },
              {
                id: 'amari',
                jp: { ruby: 'あまり', kana: 'あまり', romaji: 'amari' },
                role: 'expr',
                gloss: { en: 'not very (amari)', es: 'no muy (amari)' },
              },
              {
                id: 'kireinadesu',
                jp: {
                  ruby: 'きれいなです',
                  kana: 'きれいなです',
                  romaji: 'kirei na desu',
                },
                role: 'adj',
                gloss: {
                  en: 'pretty (kirei na desu)',
                  es: 'lindo (kirei na desu)',
                },
              },
            ],
            acceptedTileSequences: [['furuidesuga', 'totemo', 'kireidesu']],
            solution: {
              ruby: '古[ふる]いですが、とても きれいです。',
              kana: 'ふるいですが、とても きれいです。',
              romaji: 'Furui desu ga, totemo kirei desu.',
            },
            grammarNote: {
              en: 'Join two contrasting qualities smoothly with 〜が、〜 ("..., but ..."). Notice how きれい drops な before です: きれいです.',
              es: 'Une dos cualidades en contraste con 〜が、〜 ("..., pero ..."). Fíjate que きれい no lleva な antes de です: きれいです.',
            },
            mistakeHints: [
              {
                triggerTileId: 'kireinadesu',
                message: {
                  en: 'Never put な right before です! Drop な at the end of a sentence: きれいです.',
                  es: 'Nunca pongas な justo antes de です. Quita な al final de la oración: きれいです.',
                },
              },
              {
                triggerTileId: 'amari',
                message: {
                  en: 'あまり only goes with negative sentences. With affirmative きれいです, use とても!',
                  es: 'あまり solo va en oraciones negativas. Con el afirmativo きれいです, usa とても.',
                },
              },
              {
                triggerTileId: 'furuidesu',
                message: {
                  en: 'Use が ("but") to connect the contrast: 古いですが、とても きれいです!',
                  es: 'Usa が ("pero") para unir el contraste: 古いですが、とても きれいです.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ええ、本当[ほんとう]に きれいですね！',
                kana: 'ええ、ほんとうに きれいですね！',
                romaji: 'Ee, hontou ni kirei desu ne!',
              },
              translation: {
                en: 'Yes, it truly is beautiful!',
                es: '¡Sí, de verdad es hermoso!',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act8-1': {
        jp: {
          ruby: '京都[きょうと]は とても きれいですね！また いっしょに 写真[しゃしん]を 撮[と]りましょうね。',
          kana: 'きょうとは とても きれいですね！また いっしょに しゃしんを とりましょうね。',
          romaji:
            'Kyouto wa totemo kirei desu ne! Mata issho ni shashin o torimashou ne.',
        },
        tr: {
          en: 'Kyoto is so beautiful! Let’s take photos together again soon.',
          es: '¡Kioto es precioso! Volvamos a sacar fotos juntos pronto.',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp8-1',
        formula: 'い形容詞[けいようし]（〜いです ／ 〜くないです）',
        title: {
          en: 'い-Adjectives (Affirmative & Negative)',
          es: 'Adjetivos -い (afirmativo y negativo)',
        },
        explanation: {
          en: 'い-adjectives keep their final い before です. To make them negative, replace the final い with くないです (高い → 高くないです). Irregular exception: いいです → よくないです.',
          es: 'Los adjetivos -い conservan su い final antes de です. Para negarlos, cambia la い final por くないです (高い → 高くないです). Excepción irregular: いいです → よくないです.',
        },
        example: {
          ruby: 'きょうは あまり 寒[さむ]くないです。',
          kana: 'きょうは あまり さむくないです。',
          romaji: 'Kyou wa amari samukunai desu.',
        },
        exampleTranslation: {
          en: 'It is not very cold today.',
          es: 'Hoy no hace mucho frío.',
        },
      },
      {
        id: 'gp8-2',
        formula: 'な形容詞[けいようし]（〜です ／ 〜じゃありません）',
        title: {
          en: 'な-Adjectives (Affirmative & Negative)',
          es: 'Adjetivos -な (afirmativo y negativo)',
        },
        explanation: {
          en: 'At the end of a sentence, drop な and conjugate like a noun: 静かです / 静かじゃありません. Watch out for きれい (pretty) and 有名 (famous) — both are な-adjectives despite ending in "i"!',
          es: 'Al final de la oración, quita な y conjuga igual que un sustantivo: 静かです / 静かじゃありません. ¡Ojo con きれい (lindo/limpio) y 有名 (famoso): son adjetivos -な aunque terminen en sonido "i"!',
        },
        example: {
          ruby: 'この 町[まち]は にぎやかじゃありません。',
          kana: 'この まちは にぎやかじゃありません。',
          romaji: 'Kono machi wa nigiyaka ja arimasen.',
        },
        exampleTranslation: {
          en: 'This town is not lively.',
          es: 'Esta ciudad no es bulliciosa.',
        },
      },
      {
        id: 'gp8-3',
        formula: 'い形容詞[けいようし] + N ／ な形容詞[けいようし] + な + N',
        title: {
          en: 'Modifying Nouns with Adjectives',
          es: 'Modificar sustantivos con adjetivos',
        },
        explanation: {
          en: 'Place い-adjectives directly in front of a noun (古い お寺). For な-adjectives, keep な right between the adjective and the noun (きれいな 庭, 有名な 山).',
          es: 'Coloca los adjetivos -い directamente antes del sustantivo (古い お寺). Con los adjetivos -な, conserva な entre el adjetivo y el sustantivo (きれいな 庭, 有名な 山).',
        },
        example: {
          ruby: '奈良[なら]は 古[ふる]い 町[まち]です。静[しず]かな 所[ところ]です。',
          kana: 'ならは ふるい まちです。しずかな ところです。',
          romaji: 'Nara wa furui machi desu. Shizuka na tokoro desu.',
          tts: 'ならは ふるい まちです。しずかな ところです。',
        },
        exampleTranslation: {
          en: 'Nara is an old town. It is a quiet place.',
          es: 'Nara es una ciudad antigua. Es un lugar tranquilo.',
        },
      },
      {
        id: 'gp8-4',
        formula: 'どうですか ／ どんな N ／ 〜が、〜',
        title: {
          en: 'Impressions & Contrasts ("How is...?" / "..., but ...")',
          es: 'Opiniones y contrastes ("¿Qué te parece...?" / "..., pero ...")',
        },
        explanation: {
          en: 'Ask impressions with どうですか ("How is it?") or どんな N ですか ("What kind of N?"). Connect contrasting adjectives with 〜が、〜 ("..., but ..."), and pair とても with affirmatives vs あまり with negatives.',
          es: 'Pide opiniones con どうですか ("¿Qué te parece?" / "¿Cómo es?") o どんな N ですか ("¿Qué tipo de N es?"). Conecta contrastes con 〜が、〜 ("..., pero ...") y usa とても en afirmativo frente a あまり en negativo.',
        },
        example: {
          ruby: '日本[にほん]の 食[た]べ物[もの]は おいしいですが、高[たか]いです。',
          kana: 'にほんの たべものは おいしいですが、たかいです。',
          romaji: 'Nihon no tabemono wa oishii desu ga, takai desu.',
          tts: 'にほんの たべものは おいしいですが、たかいです。',
        },
        exampleTranslation: {
          en: 'Japanese food is delicious, but expensive.',
          es: 'La comida japonesa es deliciosa, pero cara.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v8-1',
        jp: { ruby: 'きれい', kana: 'きれい', romaji: 'kirei' },
        meaning: { en: 'pretty / clean', es: 'lindo / limpio' },
        tag: { en: 'な-Adj', es: 'Adj. -な' },
      },
      {
        id: 'v8-2',
        jp: { ruby: '静[しず]か', kana: 'しずか', romaji: 'shizuka' },
        meaning: { en: 'quiet / peaceful', es: 'tranquilo / silencioso' },
        tag: { en: 'な-Adj', es: 'Adj. -な' },
      },
      {
        id: 'v8-3',
        jp: { ruby: 'にぎやか', kana: 'にぎやか', romaji: 'nigiyaka' },
        meaning: { en: 'lively / bustling', es: 'animado / bullicioso' },
        tag: { en: 'な-Adj', es: 'Adj. -な' },
      },
      {
        id: 'v8-4',
        jp: { ruby: '有名[ゆうめい]', kana: 'ゆうめい', romaji: 'yuumei' },
        meaning: { en: 'famous', es: 'famoso' },
        tag: { en: 'な-Adj', es: 'Adj. -な' },
      },
      {
        id: 'v8-5',
        jp: { ruby: '親切[しんせつ]', kana: 'しんせつ', romaji: 'shinsetsu' },
        meaning: { en: 'kind / helpful', es: 'amable / atento' },
        tag: { en: 'な-Adj', es: 'Adj. -な' },
      },
      {
        id: 'v8-6',
        jp: { ruby: '大[おお]きい', kana: 'おおきい', romaji: 'ookii' },
        meaning: { en: 'big / large', es: 'grande' },
        tag: { en: 'い-Adj', es: 'Adj. -い' },
      },
      {
        id: 'v8-7',
        jp: { ruby: '新[あたら]しい', kana: 'あたらしい', romaji: 'atarashii' },
        meaning: { en: 'new', es: 'nuevo' },
        tag: { en: 'い-Adj', es: 'Adj. -い' },
      },
      {
        id: 'v8-8',
        jp: { ruby: '古[ふる]い', kana: 'ふるい', romaji: 'furui' },
        meaning: { en: 'old (things/places)', es: 'antiguo / viejo (cosas)' },
        tag: { en: 'い-Adj', es: 'Adj. -い' },
      },
      {
        id: 'v8-9',
        jp: { ruby: 'おいしい', kana: 'おいしい', romaji: 'oishii' },
        meaning: { en: 'delicious / tasty', es: 'delicioso / rico' },
        tag: { en: 'い-Adj', es: 'Adj. -い' },
      },
      {
        id: 'v8-10',
        jp: { ruby: '高[たか]い', kana: 'たかい', romaji: 'takai' },
        meaning: { en: 'expensive / tall', es: 'caro / alto' },
        tag: { en: 'い-Adj', es: 'Adj. -い' },
      },
      {
        id: 'v8-11',
        jp: { ruby: '冷[つめ]たい', kana: 'つめたい', romaji: 'tsumetai' },
        meaning: { en: 'cold (to the touch)', es: 'frío (al tacto)' },
        tag: { en: 'い-Adj', es: 'Adj. -い' },
      },
      {
        id: 'v8-12',
        jp: { ruby: 'とても', kana: 'とても', romaji: 'totemo' },
        meaning: { en: 'very', es: 'muy' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
      {
        id: 'v8-13',
        jp: { ruby: 'あまり', kana: 'あまり', romaji: 'amari' },
        meaning: { en: 'not very (+ negative)', es: 'no muy (+ negativo)' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
      {
        id: 'v8-14',
        jp: {
          ruby: '所[ところ]',
          kana: 'ところ',
          romaji: 'tokoro',
          tts: 'ところ',
        },
        meaning: { en: 'place', es: 'lugar' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
    ],
    completeTitle: {
      en: 'Chapter 8 Complete!',
      es: '¡Capítulo 8 completado!',
    },
    completeBody: {
      en: 'You mastered い- and な-adjectives, noun modification, どうですか, and 〜が、〜 contrasts during an autumn afternoon in Kyoto.',
      es: 'Dominaste los adjetivos -い y -な, cómo modifican sustantivos, どうですか y los contrastes con 〜が、〜 en una tarde de otoño en Kioto.',
    },
  },

  // =========================================================================
  // CHAPTER 9 · LIKES, SKILL & REASONS (EVENING KISSATEN · KENJI)
  // =========================================================================
  {
    id: 9,
    unit: 'u2',
    title: {
      en: 'Likes, Skill & Reasons',
      es: 'Gustos, habilidades y motivos',
    },
    grammarSummary: {
      en: 'Express tastes, skills, understanding, and possession with が, nuance degree with よく・だいたい・あまり・ぜんぜん, and give reasons with 〜から.',
      es: 'Expresa gustos, habilidades, comprensión y posesión con la partícula が, matiza el grado con よく・だいたい・あまり・ぜんぜん y explica motivos con 〜から.',
    },
    keyPattern: 'N が 好[す]き・上手[じょうず]・わかります・あります ／ 〜から',
    sceneTint: 'warm',
    acts: [
      {
        id: 'act9-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：夜[よる]の 喫茶店[きっさてん]',
          kana: 'だいいちまく：よるの きっさてん',
          romaji: 'Dai-ichimaku: Yoru no kissaten',
          tts: 'だいいちまく、よるの きっさてん',
        },
        title: {
          en: 'Act 1 · Evening Chat at the Kissaten',
          es: 'Acto 1 · Charla nocturna en la cafetería',
        },
        timeOfDay: { en: 'Friday · 7:30 PM', es: 'Viernes · 7:30 p. m.' },
        location: {
          en: 'Kissa Kohaku · Shimokitazawa',
          es: 'Cafetería Kohaku · Shimokitazawa',
        },
        characterId: 'kenji',
        backgroundUrl: '/art/scene-evening-cafe.jpg',
        introLine: {
          ruby: 'こんばんは！きょうは 寒[さむ]いですね。わたしは 音楽[おんがく]と コーヒーが とても 好[す]きです。どんな 飲[の]み物[もの]が 好[す]きですか。',
          kana: 'こんばんは！きょうは さむいですね。わたしは おんがくと コーヒーが とても すきです。どんな のみものが すきですか。',
          romaji:
            'Konbanwa! Kyou wa samui desu ne. Watashi wa ongaku to koohii ga totemo suki desu. Donna nomimono ga suki desu ka.',
        },
        introTranslation: {
          en: 'Good evening! It is cold today, isn’t it? I really like music and coffee. What kind of drinks do you like?',
          es: '¡Buenas noches! Hoy hace frío, ¿verdad? A mí me gustan mucho la música y el café. ¿Qué tipo de bebidas te gustan?',
        },
        stampTitle: {
          en: 'Kissa Kohaku Stamp',
          es: 'Sello: Cafetería Kohaku',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard · Coffee & Jazz Night',
            es: 'Postal · Noche de café y jazz',
          },
          jp: {
            ruby: '金曜日[きんようび]の 夜[よる]、けんじさんと 喫茶店[きっさてん]へ 行[い]きました。わたしは コーヒーと ジャズが 好[す]きです。けんじさんは 料理[りょうり]が とても 上手[じょうず]です。日本語[にほんご]が だいたい わかりますから、毎日[まいにち] 楽[たの]しいです。',
            kana: 'きんようびの よる、けんじさんと きっさてんへ いきました。わたしは コーヒーと ジャズが すきです。けんじさんは りょうりが とても じょうずです。にほんごが だいたい わかりますから、まいにち たのしいです。',
            romaji:
              'Kinyoubi no yoru, Kenji-san to kissaten e ikimashita. Watashi wa koohii to jazu ga suki desu. Kenji-san wa ryouri ga totemo jouzu desu. Nihongo ga daitai wakarimasu kara, mainichi tanoshii desu.',
            tts: 'きんようびの よる、けんじさんと きっさてんへ いきました。わたしは コーヒーと ジャズが すきです。けんじさんは りょうりが とても じょうずです。にほんごが だいたい わかりますから、まいにち たのしいです。',
          },
          translation: {
            en: 'On Friday night I went to the kissaten with Kenji. I like coffee and jazz. Kenji is very good at cooking. Because I mostly understand Japanese, every day is fun.',
            es: 'El viernes por la noche fui a la cafetería con Kenji. Me gustan el café y el jazz. Kenji cocina muy bien. Como entiendo la mayor parte del japonés, cada día es divertido.',
          },
        },
        hotspots: [
          {
            id: 'hs9-1',
            x: 26,
            y: 46,
            label: { en: 'Rainy Café Window', es: 'Ventana lluviosa de la cafetería' },
            word: {
              ruby: '〜から',
              kana: '〜から',
              romaji: '~ kara',
              tts: 'から',
            },
            example: {
              ruby: '寒[さむ]いですから、熱[あつ]い コーヒーを 飲[の]みます。',
              kana: 'さむいですから、あつい コーヒーを のみます。',
              romaji: 'Samui desu kara, atsui koohii o nomimasu.',
            },
            exampleTranslation: {
              en: 'Because it is cold, I drink hot coffee.',
              es: 'Como hace frío, tomo café caliente.',
            },
            grammarTip: {
              en: 'Put the reason clause FIRST and attach から to it: [Reason] から、[Result]!',
              es: 'Coloca la causa PRIMERO y agrégale から: [Causa] から、[Resultado].',
            },
          },
          {
            id: 'hs9-2',
            x: 44,
            y: 81,
            label: { en: 'Steaming Coffee Cup', es: 'Taza de café humeante' },
            word: {
              ruby: '好[す]き',
              kana: 'すき',
              romaji: 'suki',
            },
            example: {
              ruby: 'わたしは コーヒーが とても 好[す]きです。',
              kana: 'わたしは コーヒーが とても すきです。',
              romaji: 'Watashi wa koohii ga totemo suki desu.',
            },
            exampleTranslation: {
              en: 'I really like coffee.',
              es: 'Me gusta mucho el café.',
            },
            grammarTip: {
              en: '好き (like) and 嫌い (dislike) are な-adjectives that mark the object of feeling with が (never を)!',
              es: '好き (gustar) y 嫌い (no gustar) son adjetivos -な que marcan el objeto con la partícula が (nunca を).',
            },
          },
          {
            id: 'hs9-3',
            x: 73,
            y: 79,
            label: { en: 'Vintage Film Camera', es: 'Cámara analógica' },
            word: {
              ruby: '上手[じょうず]',
              kana: 'じょうず',
              romaji: 'jouzu',
              tts: 'じょうず',
            },
            example: {
              ruby: 'みかさんは 写真[しゃしん]が とても 上手[じょうず]です。',
              kana: 'みかさんは しゃしんが とても じょうずです。',
              romaji: 'Mika-san wa shashin ga totemo jouzu desu.',
            },
            exampleTranslation: {
              en: 'Mika is very good at photography.',
              es: 'Mika es muy buena en fotografía.',
            },
            grammarTip: {
              en: 'Use 上手です warmly to praise others (not yourself!) — and always mark the skill with particle が.',
              es: 'Usa 上手です con calidez para elogiar a otros (¡no a ti mismo!) y marca siempre la habilidad con la partícula が.',
            },
          },
          {
            id: 'hs9-4',
            x: 88,
            y: 29,
            label: { en: 'Menu Chalkboard', es: 'Menú en pizarrón' },
            word: {
              ruby: 'わかります',
              kana: 'わかります',
              romaji: 'wakarimasu',
            },
            example: {
              ruby: 'ひらがなは よく わかりますが、漢字[かんじ]は あまり わかりません。',
              kana: 'ひらがなは よく わかりますが、かんじは あまり わかりません。',
              romaji:
                'Hiragana wa yoku wakarimasu ga, kanji wa amari wakarimasen.',
            },
            exampleTranslation: {
              en: 'I understand hiragana well, but I do not understand kanji very well.',
              es: 'Entiendo bien el hiragana, pero no entiendo muy bien los kanji.',
            },
            grammarTip: {
              en: 'Match degree adverbs carefully: よく / だいたい / すこし take affirmative わかります, while あまり / ぜんぜん ALWAYS take negative わかりません!',
              es: 'Cuida la combinación de adverbios: よく / だいたい / すこし van con el afirmativo わかります, mientras que あまり / ぜんぜん SIEMPRE van con el negativo わかりません.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Kenji asks if you can read the kanji menu board. Pick the grammatically accurate Ch. 9 reply for "I don’t understand kanji very well":',
                es: 'Kenji te pregunta si puedes leer el menú en kanji. Elige la respuesta correcta del Cap. 9 para "No entiendo muy bien los kanji":',
              },
              promptJp: {
                ruby: '漢字[かんじ]が わかりますか。',
                kana: 'かんじが わかりますか。',
                romaji: 'Kanji ga wakarimasu ka.',
              },
              options: [
                {
                  id: 'hs9-opt-amari-neg',
                  label: {
                    en: '漢字が あまり わかりません。',
                    es: '漢字が あまり わかりません。',
                  },
                  jp: {
                    ruby: '漢字[かんじ]が あまり わかりません。',
                    kana: 'かんじが あまり わかりません。',
                    romaji: 'Kanji ga amari wakarimasen.',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Bullseye! わかります marks its target with が, and あまり always pairs with a negative verb (わかりません).',
                    es: '¡Exacto! わかります lleva が y あまり siempre se combina con el verbo en negativo (わかりません).',
                  },
                },
                {
                  id: 'hs9-opt-amari-pos',
                  label: {
                    en: '漢字が あまり わかります。',
                    es: '漢字が あまり わかります。',
                  },
                  jp: {
                    ruby: '漢字[かんじ]が あまり わかります。',
                    kana: 'かんじが あまり わかります。',
                    romaji: 'Kanji ga amari wakarimasu.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Careful! あまり cannot end with an affirmative verb — change わかります to わかりません!',
                    es: '¡Ojo! あまり no puede ir con un verbo afirmativo: cambia わかります por わかりません.',
                  },
                },
                {
                  id: 'hs9-opt-o-zenzen',
                  label: {
                    en: '漢字を ぜんぜん わかります。',
                    es: '漢字を ぜんぜん わかります。',
                  },
                  jp: {
                    ruby: '漢字[かんじ]を ぜんぜん わかります。',
                    kana: 'かんじを ぜんぜん わかります。',
                    romaji: 'Kanji o zenzen wakarimasu.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Two Ch. 9 rules! わかります takes が (not を), and ぜんぜん also requires negative わかりません.',
                    es: '¡Dos reglas del Cap. 9! わかります lleva が (no を), y ぜんぜん también exige el negativo わかりません.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Kissaten Regular Stamp',
                es: 'Sello: Habitué del café',
              },
            },
          },
        ],
        challenges: [
          {
            id: 'c9-1',
            chapter: 9,
            grammarTag: {
              en: 'N が 好[す]きです · Likes',
              es: 'N が 好[す]きです · Gustos',
            },
            npcLine: {
              ruby: 'どんな 音楽[おんがく]が 好[す]きですか。',
              kana: 'どんな おんがくが すきですか。',
              romaji: 'Donna ongaku ga suki desu ka.',
            },
            npcTranslation: {
              en: 'What kind of music do you like?',
              es: '¿Qué tipo de música te gusta?',
            },
            prompt: {
              en: 'Tell Kenji: "I like jazz."',
              es: 'Dile a Kenji: "Me gusta el jazz".',
            },
            tiles: [
              {
                id: 'watashiwa',
                jp: { ruby: 'わたしは', kana: 'わたしは', romaji: 'watashi wa' },
                role: 'noun',
                gloss: { en: 'I (topic)', es: 'yo (tema)' },
              },
              {
                id: 'jazu',
                jp: { ruby: 'ジャズ', kana: 'ジャズ', romaji: 'jazu' },
                role: 'noun',
                gloss: { en: 'jazz', es: 'jazz' },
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
                gloss: { en: 'like (suki desu)', es: 'gustar (suki desu)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'kiraidesu',
                jp: {
                  ruby: '嫌[きら]いです',
                  kana: 'きらいです',
                  romaji: 'kirai desu',
                },
                role: 'adj',
                gloss: { en: 'dislike (kirai desu)', es: 'no gustar (kirai desu)' },
              },
            ],
            acceptedTileSequences: [
              ['watashiwa', 'jazu', 'ga', 'sukidesu'],
              ['jazu', 'ga', 'sukidesu'],
            ],
            solution: {
              ruby: 'わたしは ジャズが 好[す]きです。',
              kana: 'わたしは ジャズが すきです。',
              romaji: 'Watashi wa jazu ga suki desu.',
            },
            grammarNote: {
              en: 'In Japanese, 好き (like) and 嫌い (dislike) are な-adjectives, so the thing you like takes particle が — never を!',
              es: 'En japonés, 好き (gustar) y 嫌い (no gustar) son adjetivos -な, por eso lo que te gusta o no te gusta lleva la partícula が y nunca を.',
            },
            mistakeHints: [
              {
                triggerTileId: 'o',
                message: {
                  en: '好きです is a な-adjective, not a transitive verb — mark jazz with が (ジャズが 好きです), not を!',
                  es: '好きです es un adjetivo -な, no un verbo transitivo: marca el jazz con が (ジャズが 好きです), no con を.',
                },
              },
              {
                triggerTileId: 'kiraidesu',
                message: {
                  en: '嫌いです means "dislike"! To say you LIKE jazz, choose 好きです.',
                  es: '嫌いです significa "no me gusta". Para decir que te GUSTA el jazz, elige 好きです.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わたしも ジャズが 好[す]きです！よく 聞[き]きますよ。',
                kana: 'わたしも ジャズが すきです！よく ききますよ。',
                romaji: 'Watashi mo jazu ga suki desu! Yoku kikimasu yo.',
              },
              translation: {
                en: 'I like jazz too! I listen to it often.',
                es: '¡A mí también me gusta el jazz! Lo escucho seguido.',
              },
            },
          },
          {
            id: 'c9-2',
            chapter: 9,
            grammarTag: {
              en: 'N が 上手[じょうず]です · Skill',
              es: 'N が 上手[じょうず]です · Habilidad',
            },
            npcLine: {
              ruby: 'はるかさんの 料理[りょうり]は とても おいしいですね！',
              kana: 'はるかさんの りょうりは とても おいしいですね！',
              romaji: 'Haruka-san no ryouri wa totemo oishii desu ne!',
            },
            npcTranslation: {
              en: 'Haruka’s cooking is so delicious, isn’t it!',
              es: 'La comida que prepara Haruka es riquísima, ¿verdad?',
            },
            prompt: {
              en: 'Agree with Kenji: "Yes, Haruka is good at cooking."',
              es: 'Coincide con Kenji: "Sí, Haruka es buena en la cocina".',
            },
            tiles: [
              {
                id: 'ee',
                jp: { ruby: 'ええ、', kana: 'ええ、', romaji: 'ee,' },
                role: 'expr',
                gloss: { en: 'yes,', es: 'sí,' },
              },
              {
                id: 'harukasanwa',
                jp: {
                  ruby: 'はるかさんは',
                  kana: 'はるかさんは',
                  romaji: 'Haruka-san wa',
                },
                role: 'noun',
                gloss: { en: 'Haruka (topic)', es: 'Haruka (tema)' },
              },
              {
                id: 'ryouri',
                jp: { ruby: '料理[りょうり]', kana: 'りょうり', romaji: 'ryouri' },
                role: 'noun',
                gloss: { en: 'cooking', es: 'cocina' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
              {
                id: 'jouzudesu',
                jp: {
                  ruby: '上手[じょうず]です',
                  kana: 'じょうずです',
                  romaji: 'jouzu desu',
                },
                role: 'adj',
                gloss: { en: 'good at (jouzu desu)', es: 'buena en (jouzu desu)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'hetadesu',
                jp: {
                  ruby: '下手[へた]です',
                  kana: 'へたです',
                  romaji: 'heta desu',
                  tts: 'へたです',
                },
                role: 'adj',
                gloss: { en: 'poor at (heta desu)', es: 'mala en (heta desu)' },
              },
            ],
            acceptedTileSequences: [
              ['ee', 'harukasanwa', 'ryouri', 'ga', 'jouzudesu'],
            ],
            solution: {
              ruby: 'ええ、はるかさんは 料理[りょうり]が 上手[じょうず]です。',
              kana: 'ええ、はるかさんは りょうりが じょうずです。',
              romaji: 'Ee, Haruka-san wa ryouri ga jouzu desu.',
            },
            grammarNote: {
              en: 'Skill adjectives 上手 (good at) and 下手 (poor at) mark the skill with particle が: 料理が 上手です.',
              es: 'Los adjetivos de habilidad 上手 (bueno en) y 下手 (malo en) marcan la actividad con la partícula が: 料理が 上手です.',
            },
            mistakeHints: [
              {
                triggerTileId: 'o',
                message: {
                  en: 'Just like 好きです, 上手です marks the skill with が (料理が 上手です), never を!',
                  es: 'Igual que 好きです, 上手です marca la habilidad con が (料理が 上手です), nunca con を.',
                },
              },
              {
                triggerTileId: 'hetadesu',
                message: {
                  en: '下手です means "poor at"! To praise Haruka’s cooking, use 上手です.',
                  es: '下手です significa "malo en". Para elogiar cómo cocina Haruka, usa 上手です.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わたしは 料理[りょうり]が あまり 上手[じょうず]じゃありません！',
                kana: 'わたしは りょうりが あまり じょうずじゃありません！',
                romaji: 'Watashi wa ryouri ga amari jouzu ja arimasen!',
              },
              translation: {
                en: 'I’m not very good at cooking myself!',
                es: '¡Yo en cambio no soy muy bueno cocinando!',
              },
            },
          },
          {
            id: 'c9-3',
            chapter: 9,
            grammarTag: {
              en: 'N が わかります · Degree Adverbs',
              es: 'N が わかります · Adverbios de grado',
            },
            npcLine: {
              ruby: '日本語[にほんご]が わかりますか。',
              kana: 'にほんごが わかりますか。',
              romaji: 'Nihongo ga wakarimasu ka.',
              tts: 'にほんごが わかりますか。',
            },
            npcTranslation: {
              en: 'Do you understand Japanese?',
              es: '¿Entiendes japonés?',
            },
            prompt: {
              en: 'Tell Kenji: "I mostly understand Japanese."',
              es: 'Dile a Kenji: "Entiendo la mayor parte del japonés".',
            },
            tiles: [
              {
                id: 'nihongo',
                jp: {
                  ruby: '日本語[にほんご]',
                  kana: 'にほんご',
                  romaji: 'Nihongo',
                  tts: 'にほんご',
                },
                role: 'noun',
                gloss: { en: 'Japanese', es: 'japonés' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
              {
                id: 'daitai',
                jp: { ruby: 'だいたい', kana: 'だいたい', romaji: 'daitai' },
                role: 'expr',
                gloss: { en: 'mostly (daitai)', es: 'la mayor parte (daitai)' },
              },
              {
                id: 'wakarimasu',
                jp: {
                  ruby: 'わかります',
                  kana: 'わかります',
                  romaji: 'wakarimasu',
                },
                role: 'verb',
                gloss: { en: 'understand (wakarimasu)', es: 'entender (wakarimasu)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'zenzen',
                jp: { ruby: 'ぜんぜん', kana: 'ぜんぜん', romaji: 'zenzen' },
                role: 'expr',
                gloss: { en: 'not at all (zenzen)', es: 'para nada (zenzen)' },
              },
            ],
            acceptedTileSequences: [
              ['nihongo', 'ga', 'daitai', 'wakarimasu'],
              ['daitai', 'nihongo', 'ga', 'wakarimasu'],
            ],
            solution: {
              ruby: '日本語[にほんご]が だいたい わかります。',
              kana: 'にほんごが だいたい わかります。',
              romaji: 'Nihongo ga daitai wakarimasu.',
              tts: 'にほんごが だいたい わかります。',
            },
            grammarNote: {
              en: 'わかります ("understand") always takes が (日本語が わかります). Place degree adverbs (よく, だいたい, すこし) right before the verb.',
              es: 'わかります ("entender") siempre lleva が (日本語が わかります). Coloca los adverbios de grado (よく, だいたい, すこし) justo antes del verbo.',
            },
            mistakeHints: [
              {
                triggerTileId: 'o',
                message: {
                  en: 'わかります takes particle が (日本語が わかります), never を!',
                  es: 'わかります lleva la partícula が (日本語が わかります), nunca を.',
                },
              },
              {
                triggerTileId: 'zenzen',
                message: {
                  en: 'ぜんぜん ("not at all") only pairs with negative わかりません! For "mostly", use だいたい.',
                  es: 'ぜんぜん ("para nada") solo va con el negativo わかりません. Para decir "la mayor parte" o "más o menos", usa だいたい.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、日本語[にほんご]が とても 上手[じょうず]ですね！',
                kana: 'わあ、にほんごが とても じょうずですね！',
                romaji: 'Waa, Nihongo ga totemo jouzu desu ne!',
                tts: 'わあ、にほんごが とても じょうずですね！',
              },
              translation: {
                en: 'Whoa, your Japanese is really good!',
                es: '¡Qué increíble, hablas muy bien japonés!',
              },
            },
          },
          {
            id: 'c9-4',
            chapter: 9,
            grammarTag: {
              en: 'N が ぜんぜん ありません · Possession',
              es: 'N が ぜんぜん ありません · Posesión',
            },
            npcLine: {
              ruby: 'あした いっしょに コンサートへ 行[い]きませんか。',
              kana: 'あした いっしょに コンサートへ いきませんか。',
              romaji: 'Ashita issho ni konsaato e ikimasen ka.',
            },
            npcTranslation: {
              en: 'Won’t you go to a concert together tomorrow?',
              es: '¿Quieres que vayamos juntos a un concierto mañana?',
            },
            prompt: {
              en: 'Decline politely: "Sorry, I don’t have time at all."',
              es: 'Rechaza la invitación con cortesía: "Lo siento, no tengo nada de tiempo".',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: {
                  ruby: 'すみません、',
                  kana: 'すみません、',
                  romaji: 'sumimasen,',
                },
                role: 'expr',
                gloss: { en: 'sorry,', es: 'lo siento,' },
              },
              {
                id: 'jikan',
                jp: { ruby: '時間[じかん]', kana: 'じかん', romaji: 'jikan' },
                role: 'noun',
                gloss: { en: 'time', es: 'tiempo' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
              {
                id: 'zenzen',
                jp: { ruby: 'ぜんぜん', kana: 'ぜんぜん', romaji: 'zenzen' },
                role: 'expr',
                gloss: { en: 'not at all (zenzen)', es: 'nada (zenzen)' },
              },
              {
                id: 'arimasen',
                jp: {
                  ruby: 'ありません',
                  kana: 'ありません',
                  romaji: 'arimasen',
                },
                role: 'verb',
                gloss: { en: 'do not have (arimasen)', es: 'no tener (arimasen)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'have (arimasu)', es: 'tener (arimasu)' },
              },
            ],
            acceptedTileSequences: [
              ['sumimasen', 'jikan', 'ga', 'zenzen', 'arimasen'],
            ],
            solution: {
              ruby: 'すみません、時間[じかん]が ぜんぜん ありません。',
              kana: 'すみません、じかんが ぜんぜん ありません。',
              romaji: 'Sumimasen, jikan ga zenzen arimasen.',
            },
            grammarNote: {
              en: 'Use N が あります / ありません to express having time, money, plans, or tickets. Remember: ぜんぜん ("not at all") MUST pair with a negative verb (ありません)!',
              es: 'Usa N が あります / ありません para decir si tienes tiempo, dinero, planes o boletos. Recuerda: ぜんぜん ("nada / para nada") SIEMPRE va con el verbo en negativo (ありません).',
            },
            mistakeHints: [
              {
                triggerTileId: 'arimasu',
                message: {
                  en: 'ぜんぜん ("not at all") requires negative ありません — never affirmative あります!',
                  es: 'ぜんぜん ("para nada") exige el negativo ありません, nunca el afirmativo あります.',
                },
              },
              {
                triggerTileId: 'o',
                message: {
                  en: 'With あります / ありません ("have"), mark the noun with が (時間が ありません), not を!',
                  es: 'Con あります / ありません ("tener"), marca el sustantivo con が (時間が ありません), no con を.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '残念[ざんねん]ですね！また 今度[こんど] お願[ねが]いします。',
                kana: 'ざんねんですね！また こんど おねがいします。',
                romaji: 'Zannen desu ne! Mata kondo onegai shimasu.',
              },
              translation: {
                en: 'That’s too bad! Let’s go next time.',
                es: '¡Qué lástima! Entonces la próxima vez.',
              },
            },
          },
          {
            id: 'c9-5',
            chapter: 9,
            grammarTag: {
              en: 'S1 から、S2 · Giving Reasons',
              es: 'S1 から、S2 · Dar motivos',
            },
            npcLine: {
              ruby: 'あ、もう 帰[かえ]りますか。どうしてですか。',
              kana: 'あ、もう かえりますか。どうしてですか。',
              romaji: 'A, mou kaerimasu ka. Doushite desu ka.',
            },
            npcTranslation: {
              en: 'Oh, are you heading home already? Why?',
              es: 'Ah, ¿ya te vas a casa? ¿Por qué?',
            },
            prompt: {
              en: 'Explain to Kenji: "Because I have plans tomorrow, I am going home early."',
              es: 'Explícale a Kenji: "Como mañana tengo un compromiso, me voy temprano a casa".',
            },
            tiles: [
              {
                id: 'ashita',
                jp: { ruby: 'あした', kana: 'あした', romaji: 'ashita' },
                role: 'time',
                gloss: { en: 'tomorrow', es: 'mañana' },
              },
              {
                id: 'yakusokuga',
                jp: {
                  ruby: '約束[やくそく]が',
                  kana: 'やくそくが',
                  romaji: 'yakusoku ga',
                },
                role: 'noun',
                gloss: {
                  en: 'plans / appointment (ga)',
                  es: 'compromiso / planes (ga)',
                },
              },
              {
                id: 'arimasukara',
                jp: {
                  ruby: 'ありますから、',
                  kana: 'ありますから、',
                  romaji: 'arimasu kara,',
                },
                role: 'verb',
                gloss: {
                  en: 'have, because (arimasu kara,)',
                  es: 'tengo, porque (arimasu kara,)',
                },
              },
              {
                id: 'hayaku',
                jp: { ruby: '早[はや]く', kana: 'はやく', romaji: 'hayaku' },
                role: 'expr',
                gloss: { en: 'early', es: 'temprano' },
              },
              {
                id: 'kaerimasu',
                jp: {
                  ruby: '帰[かえ]ります',
                  kana: 'かえります',
                  romaji: 'kaerimasu',
                },
                role: 'verb',
                gloss: { en: 'go home (kaerimasu)', es: 'volver a casa (kaerimasu)' },
              },
              {
                id: 'arimasuga',
                jp: {
                  ruby: 'ありますが、',
                  kana: 'ありますが、',
                  romaji: 'arimasu ga,',
                },
                role: 'verb',
                gloss: {
                  en: 'have, but (arimasu ga,)',
                  es: 'tengo, pero (arimasu ga,)',
                },
              },
              {
                id: 'yakusokuo',
                jp: {
                  ruby: '約束[やくそく]を',
                  kana: 'やくそくを',
                  romaji: 'yakusoku o',
                },
                role: 'noun',
                gloss: {
                  en: 'plans / appointment (o)',
                  es: 'compromiso / planes (o)',
                },
              },
            ],
            acceptedTileSequences: [
              ['ashita', 'yakusokuga', 'arimasukara', 'hayaku', 'kaerimasu'],
            ],
            solution: {
              ruby: 'あした 約束[やくそく]が ありますから、早[はや]く 帰[かえ]ります。',
              kana: 'あした やくそくが ありますから、はやく かえります。',
              romaji: 'Ashita yakusoku ga arimasu kara, hayaku kaerimasu.',
            },
            grammarNote: {
              en: 'State the reason first and connect it with から ("because"): [Reason] から、[Result]. Remember: が means "but", while から means "because"!',
              es: 'Di primero el motivo y conéctalo con から ("porque / como"): [Motivo] から、[Resultado]. Recuerda: が significa "pero", mientras que から indica la causa.',
            },
            mistakeHints: [
              {
                triggerTileId: 'arimasuga',
                message: {
                  en: 'が means "but" (contrast)! To explain a REASON ("because I have plans"), attach から: ありますから.',
                  es: 'が significa "pero" (contraste). Para dar una CAUSA ("porque tengo un compromiso"), usa から: ありますから.',
                },
              },
              {
                triggerTileId: 'yakusokuo',
                message: {
                  en: 'With あります ("have plans"), mark 約束 with が (約束が あります), not を!',
                  es: 'Con あります ("tener planes o un compromiso"), marca 約束 con が (約束が あります), no con を.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですか！じゃあ、また 今度[こんど] コーヒーを 飲[の]みましょうね。',
                kana: 'そうですか！じゃあ、また こんど コーヒーを のみましょうね。',
                romaji: 'Sou desu ka! Jaa, mata kondo koohii o nomimashou ne.',
              },
              translation: {
                en: 'I see! Well then, let’s have coffee together next time.',
                es: '¡Entiendo! Bueno, entonces tomemos café la próxima vez.',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act9-1': {
        jp: {
          ruby: 'きょうは とても 楽[たの]しいですね！また 今度[こんど] いっしょに コーヒーを 飲[の]みましょうね。',
          kana: 'きょうは とても たのしいですね！また こんど いっしょに コーヒーを のみましょうね。',
          romaji:
            'Kyou wa totemo tanoshii desu ne! Mata kondo issho ni koohii o nomimashou ne.',
        },
        tr: {
          en: 'Tonight is so much fun! Let’s share coffee together again next time.',
          es: '¡Qué linda noche! Volvamos a tomar café juntos la próxima vez.',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp9-1',
        formula: 'N が 好[す]き・嫌[きら]い・上手[じょうず]・下手[へた] です',
        title: {
          en: 'Likes & Skills with Particle が',
          es: 'Gustos y habilidades con la partícula が',
        },
        explanation: {
          en: '好き (like), 嫌い (dislike), 上手 (good at), and 下手 (poor at) are な-adjectives. Always mark the thing you like or are skilled at with が — never を.',
          es: '好き (gustar), 嫌い (no gustar), 上手 (bueno en) y 下手 (malo en) son adjetivos -な. Marca siempre lo que te gusta o dominas con が, nunca con を.',
        },
        example: {
          ruby: 'わたしは スポーツが 好[す]きです。テニスが 上手[じょうず]じゃありません。',
          kana: 'わたしは スポーツが すきです。テニスが じょうずじゃありません。',
          romaji: 'Watashi wa supootsu ga suki desu. Tenisu ga jouzu ja arimasen.',
        },
        exampleTranslation: {
          en: 'I like sports. I am not good at tennis.',
          es: 'Me gustan los deportes. No soy bueno jugando al tenis.',
        },
      },
      {
        id: 'gp9-2',
        formula: 'N が わかります ／ N が あります',
        title: {
          en: 'Understanding & Having with が',
          es: 'Entender y tener con が',
        },
        explanation: {
          en: 'Both わかります ("understand") and あります ("have time, money, tickets, plans") mark their object with particle が instead of を.',
          es: 'Tanto わかります ("entender") como あります ("tener tiempo, dinero, boletos o planes") marcan su objeto con la partícula が en lugar de を.',
        },
        example: {
          ruby: '英語[えいご]が すこし わかります。きょうは 時間[じかん]が あります。',
          kana: 'えいごが すこし わかります。きょうは じかんが あります。',
          romaji: 'Eigo ga sukoshi wakarimasu. Kyou wa jikan ga arimasu.',
        },
        exampleTranslation: {
          en: 'I understand English a little. I have time today.',
          es: 'Entiendo un poco de inglés. Hoy tengo tiempo.',
        },
      },
      {
        id: 'gp9-3',
        formula: 'よく・だいたい・すこし・あまり・ぜんぜん',
        title: {
          en: 'Degree Adverbs (Affirmative vs Negative)',
          es: 'Adverbios de grado (afirmativo vs. negativo)',
        },
        explanation: {
          en: 'With わかります: よく (well), だいたい (mostly), and すこし (a little) take affirmative verbs; あまり (not very) and ぜんぜん (not at all) ALWAYS require a negative verb! With あります, use たくさん (a lot) instead of よく.',
          es: 'Con わかります: よく (bien), だいたい (la mayor parte) y すこし (un poco) van en afirmativo; あまり (no mucho) y ぜんぜん (para nada) SIEMPRE exigen negativo. Con あります, usa たくさん (mucho) en lugar de よく.',
        },
        example: {
          ruby: '漢字[かんじ]が ぜんぜん わかりません。',
          kana: 'かんじが ぜんぜん わかりません。',
          romaji: 'Kanji ga zenzen wakarimasen.',
        },
        exampleTranslation: {
          en: 'I do not understand kanji at all.',
          es: 'No entiendo nada los kanji.',
        },
      },
      {
        id: 'gp9-4',
        formula: 'S1 から、S2 ／ どうしてですか',
        title: {
          en: 'Stating Reasons with から ("Because...")',
          es: 'Explicar motivos con から ("porque / como...")',
        },
        explanation: {
          en: 'Attach から to the reason sentence and follow it with the result: [Reason] から、[Result]. When answering どうしてですか ("Why?"), you can finish concisely with 〜からです.',
          es: 'Agrega から a la oración de causa y luego di el resultado: [Causa] から、[Resultado]. Al responder どうしてですか ("¿Por qué?"), puedes cerrar de forma breve con 〜からです.',
        },
        example: {
          ruby: '時間[じかん]が ありませんから、新聞[しんぶん]を 読[よ]みません。',
          kana: 'じかんが ありませんから、しんぶんを よみません。',
          romaji: 'Jikan ga arimasen kara, shinbun o yomimasen.',
        },
        exampleTranslation: {
          en: 'Because I do not have time, I do not read the newspaper.',
          es: 'Como no tengo tiempo, no leo el diario.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v9-1',
        jp: { ruby: 'わかります', kana: 'わかります', romaji: 'wakarimasu' },
        meaning: { en: 'to understand', es: 'entender / comprender' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v9-2',
        jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
        meaning: { en: 'to have (time / money)', es: 'tener (tiempo / dinero)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v9-3',
        jp: { ruby: '好[す]き', kana: 'すき', romaji: 'suki' },
        meaning: { en: 'to like / favorite', es: 'gustar / favorito' },
        tag: { en: 'な-Adj', es: 'Adj. -な' },
      },
      {
        id: 'v9-4',
        jp: { ruby: '嫌[きら]い', kana: 'きらい', romaji: 'kirai' },
        meaning: { en: 'to dislike', es: 'no gustar / desagradar' },
        tag: { en: 'な-Adj', es: 'Adj. -な' },
      },
      {
        id: 'v9-5',
        jp: {
          ruby: '上手[じょうず]',
          kana: 'じょうず',
          romaji: 'jouzu',
          tts: 'じょうず',
        },
        meaning: { en: 'good at / skillful', es: 'bueno en / hábil' },
        tag: { en: 'な-Adj', es: 'Adj. -な' },
      },
      {
        id: 'v9-6',
        jp: {
          ruby: '下手[へた]',
          kana: 'へた',
          romaji: 'heta',
          tts: 'へた',
        },
        meaning: { en: 'poor at / unskillful', es: 'malo en / poco hábil' },
        tag: { en: 'な-Adj', es: 'Adj. -な' },
      },
      {
        id: 'v9-7',
        jp: { ruby: '料理[りょうり]', kana: 'りょうり', romaji: 'ryouri' },
        meaning: { en: 'cooking / dish', es: 'cocina / plato' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v9-8',
        jp: { ruby: '音楽[おんがく]', kana: 'おんがく', romaji: 'ongaku' },
        meaning: { en: 'music', es: 'música' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v9-9',
        jp: { ruby: '時間[じかん]', kana: 'じかん', romaji: 'jikan' },
        meaning: { en: 'time', es: 'tiempo' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v9-10',
        jp: { ruby: '約束[やくそく]', kana: 'やくそく', romaji: 'yakusoku' },
        meaning: { en: 'plans / appointment / promise', es: 'compromiso / promesa' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v9-11',
        jp: { ruby: 'よく', kana: 'よく', romaji: 'yoku' },
        meaning: { en: 'well / often', es: 'bien / a menudo' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
      {
        id: 'v9-12',
        jp: { ruby: 'だいたい', kana: 'だいたい', romaji: 'daitai' },
        meaning: { en: 'mostly / roughly', es: 'en gran parte / más o menos' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
      {
        id: 'v9-13',
        jp: { ruby: 'ぜんぜん', kana: 'ぜんぜん', romaji: 'zenzen' },
        meaning: { en: 'not at all (+ negative)', es: 'para nada (+ negativo)' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
      {
        id: 'v9-14',
        jp: { ruby: 'どうして', kana: 'どうして', romaji: 'doushite' },
        meaning: { en: 'why', es: 'por qué' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
    ],
    completeTitle: {
      en: 'Chapter 9 Complete!',
      es: '¡Capítulo 9 completado!',
    },
    completeBody: {
      en: 'You practiced likes, skills, understanding, degree adverbs, and 〜から reasons over evening coffee with Kenji.',
      es: 'Practicaste gustos, habilidades, comprensión, adverbios de grado y motivos con 〜から tomando café por la noche con Kenji.',
    },
  },

  // =========================================================================
  // CHAPTER 10 · EXISTENCE & POSITIONS (TOKYO APARTMENT · HARUKA)
  // =========================================================================
  {
    id: 10,
    unit: 'u2',
    title: {
      en: 'Existence & Positions',
      es: 'Existencia y ubicaciones',
    },
    grammarSummary: {
      en: 'Distinguish living います vs non-living あります, locate things with に and position nouns (上・下・前・後ろ・右・左・中・外・隣・近く・間), and list examples with 〜や〜など.',
      es: 'Distingue います (seres vivos) y あります (objetos y lugares), ubica todo con に y los sustantivos de posición (上・下・前・後ろ・右・左・中・外・隣・近く・間) y da ejemplos con 〜や〜など.',
    },
    keyPattern: '場所[ばしょ] に N が います・あります ／ N の 上[うえ]・下[した]・隣[となり]・間[あいだ] ／ 〜や〜など',
    sceneTint: 'warm',
    acts: [
      {
        id: 'act10-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：東京[とうきょう]の アパート',
          kana: 'だいいちまく：とうきょうの アパート',
          romaji: 'Dai-ichimaku: Toukyou no apaato',
          tts: 'だいいちまく、とうきょうの アパート',
        },
        title: {
          en: 'Act 1 · Moving Into Your Tokyo Apartment',
          es: 'Acto 1 · Tu nuevo departamento en Tokio',
        },
        timeOfDay: { en: 'Sunday · 4:00 PM', es: 'Domingo · 4:00 p. m.' },
        location: {
          en: 'Sunlit Tatami Apartment · Kichijoji',
          es: 'Departamento con tatami · Kichijoji',
        },
        characterId: 'haruka',
        backgroundUrl: '/art/scene-apartment.jpg',
        introLine: {
          ruby: 'わあ、新[あたら]しい 部屋[へや]は とても きれいですね！机[つくえ]や 棚[たな]などが ありますね。かばんは どこに ありますか。',
          kana: 'わあ、あたらしい へやは とても きれいですね！つくえや たななどが ありますね。かばんは どこに ありますか。',
          romaji:
            'Waa, atarashii heya wa totemo kirei desu ne! Tsukue ya tana nado ga arimasu ne. Kaban wa doko ni arimasu ka.',
        },
        introTranslation: {
          en: 'Whoa, your new room is so clean and pretty! There are things like a desk and a shelf. Where is your bag?',
          es: '¡Mira qué linda y limpia es tu nueva habitación! Hay un escritorio, un estante y demás. ¿Dónde está tu mochila?',
        },
        stampTitle: {
          en: 'Kichijoji Room Stamp',
          es: 'Sello: Habitación en Kichijoji',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard · My Sunny Tokyo Room',
            es: 'Postal · Mi habitación soleada en Tokio',
          },
          jp: {
            ruby: 'きょう はるかさんが わたしの 部屋[へや]へ 来[き]ました。机[つくえ]の 上[うえ]に パソコンや 時計[とけい]などが あります。かばんは 棚[たな]の 隣[となり]に あります。アパートの 近[ちか]くに 公園[こうえん]が ありますから、とても 便利[べんり]です。',
            kana: 'きょう はるかさんが わたしの へやへ きました。つくえの うえに パソコンや とけいなどが あります。かばんは たなの となりに あります。アパートの ちかくに こうえんが ありますから、とても べんりです。',
            romaji:
              'Kyou Haruka-san ga watashi no heya e kimashita. Tsukue no ue ni pasokon ya tokei nado ga arimasu. Kaban wa tana no tonari ni arimasu. Apaato no chikaku ni kouen ga arimasu kara, totemo benri desu.',
            tts: 'きょうはるかさんがわたしの部屋へ来ました。机のうえにパソコンや時計などがあります。かばんは棚のとなりにあります。アパートの近くに公園がありますから、とても便利です。',
          },
          translation: {
            en: 'Today Haruka came to my room. On the desk there are things like a laptop and a clock. My bag is next to the shelf. Because there is a park near the apartment, it is very convenient.',
            es: 'Hoy Haruka vino a mi habitación. Sobre el escritorio hay cosas como una computadora y un reloj. Mi mochila está al lado del estante. Como hay un parque cerca del departamento, es muy práctico.',
          },
        },
        hotspots: [
          {
            id: 'hs10-1',
            x: 13,
            y: 77,
            label: { en: 'Backpack beside Shelf', es: 'Mochila junto al estante' },
            word: {
              ruby: '隣[となり]',
              kana: 'となり',
              romaji: 'tonari',
            },
            example: {
              ruby: 'かばんは 棚[たな]の 隣[となり]に あります。',
              kana: 'かばんは たなの となりに あります。',
              romaji: 'Kaban wa tana no tonari ni arimasu.',
            },
            exampleTranslation: {
              en: 'The bag is next to the shelf.',
              es: 'La mochila está al lado del estante.',
            },
            grammarTip: {
              en: 'Link reference object + position with の and mark the final spot with に: 棚の 隣に あります.',
              es: 'Une el objeto de referencia y la posición con の, y marca el lugar final con に: 棚の 隣に あります.',
            },
          },
          {
            id: 'hs10-2',
            x: 48,
            y: 76,
            label: { en: 'Low Table & Book', es: 'Mesita baja y libro' },
            word: {
              ruby: '上[うえ]',
              kana: 'うえ',
              romaji: 'ue',
              tts: 'うえ',
            },
            example: {
              ruby: 'テーブルの 上[うえ]に 本[ほん]や コーヒーなどが あります。',
              kana: 'テーブルの うえに ほんや コーヒーなどが あります。',
              romaji: 'Teeburu no ue ni hon ya koohii nado ga arimasu.',
              tts: 'テーブルの うえに ほんや コーヒーなどが あります。',
            },
            exampleTranslation: {
              en: 'On the table, there are things like a book and coffee.',
              es: 'Sobre la mesa hay cosas como un libro y café.',
            },
            grammarTip: {
              en: 'Use 〜や〜など to give representative examples without listing every single item ("A, B, and so on").',
              es: 'Usa 〜や〜など para dar ejemplos representativos sin enumerar absolutamente todo ("A, B y demás").',
            },
          },
          {
            id: 'hs10-3',
            x: 56,
            y: 56,
            label: { en: 'Sunny Balcony Outside', es: 'Balcón soleado en el exterior' },
            word: {
              ruby: '外[そと]',
              kana: 'そと',
              romaji: 'soto',
            },
            example: {
              ruby: '窓[まど]の 外[そと]に 花[はな]や 木[き]が あります。',
              kana: 'まどの そとに はなや きが あります。',
              romaji: 'Mado no soto ni hana ya ki ga arimasu.',
              tts: '窓のそとに花や木があります。',
            },
            exampleTranslation: {
              en: 'Outside the window, there are flowers and trees.',
              es: 'Afuera de la ventana hay flores y árboles.',
            },
            grammarTip: {
              en: 'Even though plants and trees grow, Japanese classifies them as inanimate (they don’t move on their own) — always use あります for 花 and 木!',
              es: 'Aunque las flores y los árboles son seres vivos, en japonés se usan con あります porque no se mueven por sí mismos.',
            },
          },
          {
            id: 'hs10-4',
            x: 85,
            y: 54,
            label: {
              en: 'Study Desk (Clock & Laptop)',
              es: 'Escritorio (reloj y computadora)',
            },
            word: {
              ruby: '左[ひだり]・右[みぎ]',
              kana: 'ひだり・みぎ',
              romaji: 'hidari / migi',
              tts: 'ひだり、みぎ',
            },
            example: {
              ruby: '時計[とけい]は パソコンの 左[ひだり]に あります。',
              kana: 'とけいは パソコンの ひだりに あります。',
              romaji: 'Tokei wa pasokon no hidari ni arimasu.',
            },
            exampleTranslation: {
              en: 'The clock is to the left of the laptop.',
              es: 'El reloj está a la izquierda de la computadora.',
            },
            grammarTip: {
              en: 'Start with N は when telling WHERE a specific item is located: 時計は パソコンの 左に あります.',
              es: 'Empieza con N は cuando indicas DÓNDE está un objeto concreto: 時計は パソコンの 左に あります.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Look closely at the wooden desk on the right! Which Ch. 10 sentence accurately describes where the alarm clock (時計) is?',
                es: '¡Mira bien el escritorio de madera a la derecha! ¿Qué oración del Cap. 10 describe exactamente dónde está el reloj despertador (時計)?',
              },
              promptJp: {
                ruby: '時計[とけい]は どこに ありますか。',
                kana: 'とけいは どこに ありますか。',
                romaji: 'Tokei wa doko ni arimasu ka.',
              },
              options: [
                {
                  id: 'hs10-opt-hidari-arimasu',
                  label: {
                    en: '時計は パソコンの 左に あります。',
                    es: '時計は パソコンの 左に あります。',
                  },
                  jp: {
                    ruby: '時計[とけい]は パソコンの 左[ひだり]に あります。',
                    kana: 'とけいは パソコンの ひだりに あります。',
                    romaji: 'Tokei wa pasokon no hidari ni arimasu.',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Sharp eyes! The clock sits to the left (左) of the laptop — and because it is an object, it uses あります!',
                    es: '¡Buen ojo! El reloj está a la izquierda (左) de la computadora y, como es un objeto, lleva あります.',
                  },
                },
                {
                  id: 'hs10-opt-shita',
                  label: {
                    en: '時計は パソコンの 下に あります。',
                    es: '時計は パソコンの 下に あります。',
                  },
                  jp: {
                    ruby: '時計[とけい]は パソコンの 下[した]に あります。',
                    kana: 'とけいは パソコンの したに あります。',
                    romaji: 'Tokei wa pasokon no shita ni arimasu.',
                    tts: 'とけいは パソコンの したに あります。',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Look again at the desk! 下 means "underneath." The clock is sitting to the LEFT (左) of the laptop.',
                    es: '¡Mira otra vez el escritorio! 下 significa "debajo". El reloj está a la IZQUIERDA (左) de la computadora.',
                  },
                },
                {
                  id: 'hs10-opt-imasu',
                  label: {
                    en: '時計は パソコンの 左に います。',
                    es: '時計は パソコンの 左に います。',
                  },
                  jp: {
                    ruby: '時計[とけい]は パソコンの 左[ひだり]に います。',
                    kana: 'とけいは パソコンの ひだりに います。',
                    romaji: 'Tokei wa pasokon no hidari ni imasu.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Watch the verb! います is only for living beings (people & animals). Objects like 時計 always take あります!',
                    es: '¡Ojo con el verbo! います es solo para seres vivos (personas y animales). Objetos como 時計 siempre llevan あります.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Room Explorer Stamp',
                es: 'Sello: Explorador de la habitación',
              },
            },
          },
        ],
        challenges: [
          {
            id: 'c10-1',
            chapter: 10,
            grammarTag: {
              en: '場所[ばしょ] に N が います · Animate Existence',
              es: '場所[ばしょ] に N が います · Existencia (seres vivos)',
            },
            npcLine: {
              ruby: 'あっ、窓[まど]の 外[そと]に 大[おお]きい 木[き]が ありますね！',
              kana: 'あっ、まどの そとに おおきい きが ありますね！',
              romaji: 'A, mado no soto ni ookii ki ga arimasu ne!',
            },
            npcTranslation: {
              en: 'Oh, there is a big tree outside the window!',
              es: '¡Mira, afuera de la ventana hay un árbol grande!',
            },
            prompt: {
              en: 'Point out to Haruka: "There is a cat under the tree."',
              es: 'Señálale a Haruka: "Hay un gato debajo del árbol".',
            },
            tiles: [
              {
                id: 'kino',
                jp: { ruby: '木[き]の', kana: 'きの', romaji: 'ki no' },
                role: 'noun',
                gloss: { en: 'tree’s', es: 'del árbol' },
              },
              {
                id: 'shita',
                jp: {
                  ruby: '下[した]',
                  kana: 'した',
                  romaji: 'shita',
                  tts: 'した',
                },
                role: 'noun',
                gloss: { en: 'under / below (shita)', es: 'debajo (shita)' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'neko',
                jp: { ruby: 'ねこ', kana: 'ねこ', romaji: 'neko' },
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
                gloss: { en: 'exist / be (imasu)', es: 'haber / estar (imasu)' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'exist / be (arimasu)', es: 'haber / estar (arimasu)' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
            ],
            acceptedTileSequences: [['kino', 'shita', 'ni', 'neko', 'ga', 'imasu']],
            solution: {
              ruby: '木[き]の 下[した]に ねこが います。',
              kana: 'きの したに ねこが います。',
              romaji: 'Ki no shita ni neko ga imasu.',
              tts: 'きの したに ねこが います。',
            },
            extraAcceptedInputs: ['木の下に猫がいます'],
            grammarNote: {
              en: 'Use 場所 に N が います when introducing a living being (person or animal) in a place: 木の 下に ねこが います.',
              es: 'Usa 場所 に N が います cuando presentas a un ser vivo (persona o animal) en un lugar: 木の 下に ねこが います.',
            },
            mistakeHints: [
              {
                triggerTileId: 'arimasu',
                message: {
                  en: 'A cat (ねこ) is a living animal! Always use います (never あります) for people and animals.',
                  es: 'Un gato (ねこ) es un animal vivo. Usa siempre います (nunca あります) para personas y animales.',
                },
              },
              {
                triggerTileId: 'de',
                message: {
                  en: 'With います / あります, the place where something exists takes particle に (木の 下に), not で!',
                  es: 'Con います / あります, el lugar donde algo existe o está lleva に (木の 下に), no で.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、本当[ほんとう]ですね！白[しろ]い ねこですね！',
                kana: 'わあ、ほんとうですね！しろい ねこですね！',
                romaji: 'Waa, hontou desu ne! Shiroi neko desu ne!',
              },
              translation: {
                en: 'Oh, it really is! It’s a white cat!',
                es: '¡Ah, es verdad! ¡Es un gato blanco!',
              },
            },
          },
          {
            id: 'c10-2',
            chapter: 10,
            grammarTag: {
              en: 'N は 場所[ばしょ] に あります · Where Is It?',
              es: 'N は 場所[ばしょ] に あります · ¿Dónde está?',
            },
            npcLine: {
              ruby: 'すみません、かばんは どこに ありますか。',
              kana: 'すみません、かばんは どこに ありますか。',
              romaji: 'Sumimasen, kaban wa doko ni arimasu ka.',
            },
            npcTranslation: {
              en: 'Excuse me, where is your bag?',
              es: 'Disculpa, ¿dónde está tu mochila?',
            },
            prompt: {
              en: 'Tell Haruka: "The bag is next to the shelf."',
              es: 'Dile a Haruka: "La mochila está al lado del estante".',
            },
            tiles: [
              {
                id: 'kaban',
                jp: { ruby: 'かばん', kana: 'かばん', romaji: 'kaban' },
                role: 'noun',
                gloss: { en: 'bag / backpack', es: 'mochila / bolso' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'tanano',
                jp: { ruby: '棚[たな]の', kana: 'たなの', romaji: 'tana no' },
                role: 'noun',
                gloss: { en: 'shelf’s', es: 'del estante' },
              },
              {
                id: 'tonari',
                jp: { ruby: '隣[となり]', kana: 'となり', romaji: 'tonari' },
                role: 'noun',
                gloss: { en: 'next to (tonari)', es: 'al lado (tonari)' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'exist / be (arimasu)', es: 'estar / haber (arimasu)' },
              },
              {
                id: 'imasu',
                jp: { ruby: 'います', kana: 'います', romaji: 'imasu' },
                role: 'verb',
                gloss: { en: 'exist / be (imasu)', es: 'estar / haber (imasu)' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
            ],
            acceptedTileSequences: [
              ['kaban', 'wa', 'tanano', 'tonari', 'ni', 'arimasu'],
            ],
            solution: {
              ruby: 'かばんは 棚[たな]の 隣[となり]に あります。',
              kana: 'かばんは たなの となりに あります。',
              romaji: 'Kaban wa tana no tonari ni arimasu.',
            },
            grammarNote: {
              en: 'When the object is already the topic (answering どこに ありますか), put it first with は: N は 場所 に あります.',
              es: 'Cuando el objeto ya es el tema (respondiendo a どこに ありますか), ponlo primero con は: N は 場所 に あります.',
            },
            mistakeHints: [
              {
                triggerTileId: 'imasu',
                message: {
                  en: 'A bag (かばん) is an inanimate object — always use あります (never います)!',
                  es: 'Una mochila (かばん) es un objeto inanimado: usa siempre あります (nunca います).',
                },
              },
              {
                triggerTileId: 'de',
                message: {
                  en: 'Location of existence takes particle に (棚の 隣に あります), not で!',
                  es: 'El lugar donde está algo lleva la partícula に (棚の 隣に あります), no で.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'あ、ありました！とても きれいな 棚[たな]ですね。',
                kana: 'あ、ありました！とても きれいな たなですね。',
                romaji: 'A, arimashita! Totemo kirei na tana desu ne.',
              },
              translation: {
                en: 'Oh, there it is! That is a really nice shelf.',
                es: '¡Ah, ahí está! ¡Qué lindo estante!',
              },
            },
          },
          {
            id: 'c10-3',
            chapter: 10,
            grammarTag: {
              en: '場所[ばしょ] に N1 や N2 など が あります · Examples',
              es: '場所[ばしょ] に N1 や N2 など が あります · Ejemplos',
            },
            npcLine: {
              ruby: '机[つくえ]の 上[うえ]に 何[なに]が ありますか。',
              kana: 'つくえの うえに なにが ありますか。',
              romaji: 'Tsukue no ue ni nani ga arimasu ka.',
              tts: 'つくえの うえに なにが ありますか。',
            },
            npcTranslation: {
              en: 'What is on top of the desk?',
              es: '¿Qué hay encima del escritorio?',
            },
            prompt: {
              en: 'Tell Haruka: "On the desk, there are things like a laptop and a clock."',
              es: 'Dile a Haruka: "Encima del escritorio hay cosas como una computadora y un reloj".',
            },
            tiles: [
              {
                id: 'tsukueno',
                jp: { ruby: '机[つくえ]の', kana: 'つくえの', romaji: 'tsukue no' },
                role: 'noun',
                gloss: { en: 'desk’s', es: 'del escritorio' },
              },
              {
                id: 'ueni',
                jp: {
                  ruby: '上[うえ]に',
                  kana: 'うえに',
                  romaji: 'ue ni',
                  tts: 'うえに',
                },
                role: 'noun',
                gloss: { en: 'on top of (ue ni)', es: 'encima de (ue ni)' },
              },
              {
                id: 'pasokon',
                jp: { ruby: 'パソコン', kana: 'パソコン', romaji: 'pasokon' },
                role: 'noun',
                gloss: { en: 'laptop / computer', es: 'computadora' },
              },
              {
                id: 'ya',
                jp: { ruby: 'や', kana: 'や', romaji: 'ya' },
                role: 'particle',
                gloss: { en: 'particle (ya)', es: 'partícula (ya)' },
              },
              {
                id: 'tokeinado',
                jp: {
                  ruby: '時計[とけい]など',
                  kana: 'とけいなど',
                  romaji: 'tokei nado',
                },
                role: 'noun',
                gloss: {
                  en: 'clock, etc. (tokei nado)',
                  es: 'reloj y demás (tokei nado)',
                },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'particle (ga)', es: 'partícula (ga)' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'exist / be (arimasu)', es: 'haber (arimasu)' },
              },
              {
                id: 'to',
                jp: { ruby: 'と', kana: 'と', romaji: 'to' },
                role: 'particle',
                gloss: { en: 'particle (to)', es: 'partícula (to)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
            ],
            acceptedTileSequences: [
              ['tsukueno', 'ueni', 'pasokon', 'ya', 'tokeinado', 'ga', 'arimasu'],
            ],
            solution: {
              ruby: '机[つくえ]の 上[うえ]に パソコンや 時計[とけい]などが あります。',
              kana: 'つくえの うえに パソコンや とけいなどが あります。',
              romaji: 'Tsukue no ue ni pasokon ya tokei nado ga arimasu.',
              tts: 'つくえの うえに パソコンや とけいなどが あります。',
            },
            grammarNote: {
              en: 'Use N1 や N2 など ("things like N1 and N2") to name representative items when other things are there too. Contrast with と, which lists EVERY item completely.',
              es: 'Usa N1 や N2 など ("cosas como N1 y N2") para mencionar algunos ejemplos cuando hay más objetos, a diferencia de と, que enumera la lista completa.',
            },
            mistakeHints: [
              {
                triggerTileId: 'to',
                message: {
                  en: 'と lists every item exhaustively. When naming examples with など ("things like..."), use や: パソコンや 時計など!',
                  es: 'と enumera todos los elementos sin excepción. Para dar ejemplos con など ("cosas como..."), usa や: パソコンや 時計など.',
                },
              },
              {
                triggerTileId: 'o',
                message: {
                  en: 'With あります ("there is"), mark what exists with particle が (時計などが あります), not を!',
                  es: 'Con あります ("hay"), marca lo que existe con la partícula が (時計などが あります), no con を.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'とても 便利[べんり]な 机[つくえ]ですね！',
                kana: 'とても べんりな つくえですね！',
                romaji: 'Totemo benri na tsukue desu ne!',
                tts: 'とても べんりな つくえですね！',
              },
              translation: {
                en: 'What a convenient study desk!',
                es: '¡Qué escritorio tan práctico!',
              },
            },
          },
          {
            id: 'c10-4',
            chapter: 10,
            grammarTag: {
              en: 'A と B の 間[あいだ] · Between A and B',
              es: 'A と B の 間[あいだ] · Entre A y B',
            },
            npcLine: {
              ruby: 'アパートの 近[ちか]くに 本屋[ほんや]が ありますか。どこに ありますか。',
              kana: 'アパートの ちかくに ほんやが ありますか。どこに ありますか。',
              romaji:
                'Apaato no chikaku ni honya ga arimasu ka. Doko ni arimasu ka.',
            },
            npcTranslation: {
              en: 'Is there a bookstore near your apartment? Where is it?',
              es: '¿Hay una librería cerca de tu departamento? ¿Dónde queda?',
            },
            prompt: {
              en: 'Tell Haruka: "The bookstore is between the station and the park."',
              es: 'Dile a Haruka: "La librería está entre la estación y el parque".',
            },
            tiles: [
              {
                id: 'honyawa',
                jp: { ruby: '本屋[ほんや]は', kana: 'ほんやは', romaji: 'honya wa' },
                role: 'noun',
                gloss: { en: 'bookstore (topic)', es: 'librería (tema)' },
              },
              {
                id: 'ekito',
                jp: { ruby: '駅[えき]と', kana: 'えきと', romaji: 'eki to' },
                role: 'noun',
                gloss: { en: 'station and (to)', es: 'estación y (to)' },
              },
              {
                id: 'kouenno',
                jp: {
                  ruby: '公園[こうえん]の',
                  kana: 'こうえんの',
                  romaji: 'kouen no',
                },
                role: 'noun',
                gloss: { en: 'park’s', es: 'del parque' },
              },
              {
                id: 'aidani',
                jp: { ruby: '間[あいだ]に', kana: 'あいだに', romaji: 'aida ni' },
                role: 'noun',
                gloss: { en: 'between (aida ni)', es: 'entre (aida ni)' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'exist / be (arimasu)', es: 'estar (arimasu)' },
              },
              {
                id: 'ekiya',
                jp: { ruby: '駅[えき]や', kana: 'えきや', romaji: 'eki ya' },
                role: 'noun',
                gloss: { en: 'station and (ya)', es: 'estación y (ya)' },
              },
              {
                id: 'maeni',
                jp: {
                  ruby: '前[まえ]に',
                  kana: 'まえに',
                  romaji: 'mae ni',
                  tts: 'まえに',
                },
                role: 'noun',
                gloss: { en: 'in front of (mae ni)', es: 'frente a (mae ni)' },
              },
              {
                id: 'imasu',
                jp: { ruby: 'います', kana: 'います', romaji: 'imasu' },
                role: 'verb',
                gloss: { en: 'exist / be (imasu)', es: 'estar (imasu)' },
              },
            ],
            acceptedTileSequences: [
              ['honyawa', 'ekito', 'kouenno', 'aidani', 'arimasu'],
            ],
            solution: {
              ruby: '本屋[ほんや]は 駅[えき]と 公園[こうえん]の 間[あいだ]に あります。',
              kana: 'ほんやは えきと こうえんの あいだに あります。',
              romaji: 'Honya wa eki to kouen no aida ni arimasu.',
              tts: '本屋は駅と公園のあいだにあります。',
            },
            extraAcceptedInputs: [
              '本屋は公園と駅の間にあります',
              'ほんやはこうえんとえきのあいだにあります',
              'honya wa kouen to eki no aida ni arimasu',
            ],
            grammarNote: {
              en: 'To say "between A and B", always link the two endpoints with と followed by の 間に: A と B の 間に あります.',
              es: 'Para decir "entre A y B", une siempre ambos puntos con と seguido de の 間に: A と B の 間に あります.',
            },
            mistakeHints: [
              {
                triggerTileId: 'ekiya',
                message: {
                  en: '"Between A and B" names two exact landmarks, so always connect them with と (駅と 公園の 間に), never や!',
                  es: '"Entre A y B" nombra dos puntos exactos, así que únelos siempre con と (駅と 公園の 間に), nunca con や.',
                },
              },
              {
                triggerTileId: 'maeni',
                message: {
                  en: '前に means "in front of." For "between A and B", use 間に: 駅と 公園の 間に!',
                  es: '前に significa "frente a". Para "entre A y B", usa 間に: 駅と 公園の 間に.',
                },
              },
              {
                triggerTileId: 'imasu',
                message: {
                  en: 'A bookstore (本屋) is a place/building, so use あります — not います!',
                  es: 'Una librería (本屋) es un lugar/edificio, así que usa あります, no います.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、とても 便利[べんり]な 所[ところ]ですね！',
                kana: 'わあ、とても べんりな ところですね！',
                romaji: 'Waa, totemo benri na tokoro desu ne!',
                tts: 'わあ、とても べんりな ところですね！',
              },
              translation: {
                en: 'Whoa, what a convenient neighborhood!',
                es: '¡Qué bueno, qué ubicación tan práctica!',
              },
            },
          },
          {
            id: 'c10-5',
            chapter: 10,
            grammarTag: {
              en: 'N は 場所[ばしょ] に います · Where Is Someone?',
              es: 'N は 場所[ばしょ] に います · ¿Dónde está alguien?',
            },
            npcLine: {
              ruby: 'あれ？けんじさんは 部屋[へや]の 中[なか]に いますか。',
              kana: 'あれ？けんじさんは へやの なかに いますか。',
              romaji: 'Are? Kenji-san wa heya no naka ni imasu ka.',
              tts: 'あれ？けんじさんは部屋のなかにいますか。',
            },
            npcTranslation: {
              en: 'Huh? Is Kenji inside the room?',
              es: '¿Eh? ¿Kenji está adentro de la habitación?',
            },
            prompt: {
              en: 'Tell Haruka: "No, Kenji is in front of the station."',
              es: 'Dile a Haruka: "No, Kenji está frente a la estación".',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ、', kana: 'いいえ、', romaji: 'iie,' },
                role: 'expr',
                gloss: { en: 'no,', es: 'no,' },
              },
              {
                id: 'kenjisanwa',
                jp: {
                  ruby: 'けんじさんは',
                  kana: 'けんじさんは',
                  romaji: 'Kenji-san wa',
                },
                role: 'noun',
                gloss: { en: 'Kenji (topic)', es: 'Kenji (tema)' },
              },
              {
                id: 'ekino',
                jp: { ruby: '駅[えき]の', kana: 'えきの', romaji: 'eki no' },
                role: 'noun',
                gloss: { en: 'station’s', es: 'de la estación' },
              },
              {
                id: 'maeni',
                jp: {
                  ruby: '前[まえ]に',
                  kana: 'まえに',
                  romaji: 'mae ni',
                  tts: 'まえに',
                },
                role: 'noun',
                gloss: { en: 'in front of (mae ni)', es: 'frente a (mae ni)' },
              },
              {
                id: 'imasu',
                jp: { ruby: 'います', kana: 'います', romaji: 'imasu' },
                role: 'verb',
                gloss: { en: 'be / exist (imasu)', es: 'estar (imasu)' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'be / exist (arimasu)', es: 'estar (arimasu)' },
              },
              {
                id: 'ushironi',
                jp: {
                  ruby: '後[うし]ろに',
                  kana: 'うしろに',
                  romaji: 'ushiro ni',
                },
                role: 'noun',
                gloss: { en: 'behind (ushiro ni)', es: 'detrás de (ushiro ni)' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
            ],
            acceptedTileSequences: [
              ['iie', 'kenjisanwa', 'ekino', 'maeni', 'imasu'],
            ],
            solution: {
              ruby: 'いいえ、けんじさんは 駅[えき]の 前[まえ]に います。',
              kana: 'いいえ、けんじさんは えきの まえに います。',
              romaji: 'Iie, Kenji-san wa eki no mae ni imasu.',
              tts: 'いいえ、けんじさんは えきの まえに います。',
            },
            grammarNote: {
              en: 'When telling where a person is, put them as the topic with は, specify the spot with N の [Position] に, and finish with animate います!',
              es: 'Al decir dónde está una persona, ponla como tema con は, indica el lugar con N の [Posición] に y cierra con います (el verbo para seres vivos).',
            },
            mistakeHints: [
              {
                triggerTileId: 'arimasu',
                message: {
                  en: 'Kenji is a person! Always use います (never あります) for people and animals.',
                  es: 'Kenji es una persona. Usa siempre います (nunca あります) para personas y animales.',
                },
              },
              {
                triggerTileId: 'ushironi',
                message: {
                  en: '後ろ means "behind." To say "in front of the station", use 前: 駅の 前に!',
                  es: '後ろ significa "detrás". Para decir "frente a la estación", usa 前: 駅の 前に.',
                },
              },
              {
                triggerTileId: 'de',
                message: {
                  en: 'Existence with います takes location particle に (already inside 前に), not で!',
                  es: 'El lugar con います lleva la partícula に (ya incluida en 前に), no で.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですか！じゃあ、これから 駅[えき]へ 行[い]きましょう！',
                kana: 'そうですか！じゃあ、これから えきへ いきましょう！',
                romaji: 'Sou desu ka! Jaa, korekara eki e ikimashou!',
              },
              translation: {
                en: 'I see! Well then, let’s head to the station now!',
                es: '¡Ah, entiendo! Bueno, entonces vamos a la estación ahora.',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act10-1': {
        jp: {
          ruby: '新[あたら]しい 部屋[へや]は とても 便利[べんり]ですね！また いっしょに お茶[ちゃ]を 飲[の]みましょうね。',
          kana: 'あたらしい へやは とても べんりですね！また いっしょに おちゃを のみましょうね。',
          romaji:
            'Atarashii heya wa totemo benri desu ne! Mata issho ni ocha o nomimashou ne.',
        },
        tr: {
          en: 'Your new apartment is so convenient! Let’s drink tea together again soon.',
          es: '¡Tu nuevo departamento es muy práctico! Volvamos a tomar té juntos pronto.',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp10-1',
        formula: 'N が います（人[ひと]・動物[どうぶつ]） ／ N が あります（物[もの]・場所[ばしょ]）',
        title: {
          en: 'Living います vs Non-Living あります',
          es: 'Seres vivos (います) vs. objetos y lugares (あります)',
        },
        explanation: {
          en: 'Use います (Group II) for things that move on their own — people and animals. Use あります (Group I) for objects, buildings, places, and plants (trees, flowers).',
          es: 'Usa います (Grupo II) para seres que se mueven por sí mismos: personas y animales. Usa あります (Grupo I) para objetos, edificios, lugares y plantas (árboles, flores).',
        },
        example: {
          ruby: 'あそこに 男[おとこ]の 人[ひと]が います。隣[となり]に コンビニが あります。',
          kana: 'あそこに おとこの ひとが います。となりに コンビニが あります。',
          romaji:
            'Asoko ni otoko no hito ga imasu. Tonari ni konbini ga arimasu.',
        },
        exampleTranslation: {
          en: 'There is a man over there. Next door there is a convenience store.',
          es: 'Allá hay un hombre. Al lado hay una tienda de conveniencia.',
        },
      },
      {
        id: 'gp10-2',
        formula: '場所[ばしょ] に N が います・あります ／ N は 場所[ばしょ] に います・あります',
        title: {
          en: '“There is N at Place” vs “N is at Place”',
          es: '“Hay N en un lugar” vs. “N está en un lugar”',
        },
        explanation: {
          en: 'Start with 場所 に N が when introducing what exists in a place. Start with N は 場所 に when answering where a known person or object is located. Both patterns mark the location with に!',
          es: 'Empieza con 場所 に N が cuando presentas qué hay en un lugar. Empieza con N は 場所 に cuando dices dónde está alguien o algo ya conocido. En ambos casos, el lugar lleva に.',
        },
        example: {
          ruby: '部屋[へや]に 机[つくえ]が あります。かばんは 棚[たな]の 隣[となり]に あります。',
          kana: 'へやに つくえが あります。かばんは たなの となりに あります。',
          romaji: 'Heya ni tsukue ga arimasu. Kaban wa tana no tonari ni arimasu.',
        },
        exampleTranslation: {
          en: 'There is a desk in the room. The bag is next to the shelf.',
          es: 'Hay un escritorio en la habitación. La mochila está al lado del estante.',
        },
      },
      {
        id: 'gp10-3',
        formula: 'N の 上[うえ]・下[した]・前[まえ]・後[うし]ろ・右[みぎ]・左[ひだり]・中[なか]・外[そと]・隣[となり]・近[ちか]く・間[あいだ]',
        title: {
          en: '11 Essential Position Nouns',
          es: '11 sustantivos esenciales de posición',
        },
        explanation: {
          en: 'Position words behave like nouns! Connect them with の: 上 (on/above), 下 (under), 前 (in front), 後ろ (behind), 右 (right), 左 (left), 中 (inside), 外 (outside), 隣 (next to), 近く (near), and A と B の 間 (between A and B).',
          es: 'Las palabras de posición funcionan como sustantivos y se unen con の: 上 (encima), 下 (debajo), 前 (enfrente), 後ろ (detrás), 右 (derecha), 左 (izquierda), 中 (adentro), 外 (afuera), 隣 (al lado), 近く (cerca) y A と B の 間 (entre A y B).',
        },
        example: {
          ruby: '本屋[ほんや]は 駅[えき]と 公園[こうえん]の 間[あいだ]に あります。',
          kana: 'ほんやは えきと こうえんの あいだに あります。',
          romaji: 'Honya wa eki to kouen no aida ni arimasu.',
          tts: '本屋は駅と公園のあいだにあります。',
        },
        exampleTranslation: {
          en: 'The bookstore is between the station and the park.',
          es: 'La librería está entre la estación y el parque.',
        },
      },
      {
        id: 'gp10-4',
        formula: 'N1 や N2 など',
        title: {
          en: 'Non-Exhaustive Examples (“A, B, and so on”)',
          es: 'Ejemplos no exhaustivos (“A, B y demás”)',
        },
        explanation: {
          en: 'While と lists every single item completely, や (often paired with など at the end) names a few representative examples out of a larger group.',
          es: 'Mientras と enumera todos los elementos sin dejar nada afuera, や (a menudo acompañado de など al final) menciona solo algunos ejemplos representativos.',
        },
        example: {
          ruby: '箱[はこ]の 中[なか]に 手紙[てがみ]や 写真[しゃしん]などが あります。',
          kana: 'はこの なかに てがみや しゃしんなどが あります。',
          romaji: 'Hako no naka ni tegami ya shashin nado ga arimasu.',
          tts: '箱のなかに手紙や写真などがあります。',
        },
        exampleTranslation: {
          en: 'Inside the box, there are things like letters and photos.',
          es: 'Adentro de la caja hay cosas como cartas y fotos.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v10-1',
        jp: { ruby: 'います', kana: 'います', romaji: 'imasu' },
        meaning: {
          en: 'to exist / be (people & animals)',
          es: 'estar / haber (personas y animales)',
        },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v10-2',
        jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
        meaning: {
          en: 'to exist / be (things & places)',
          es: 'estar / haber (cosas y lugares)',
        },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v10-3',
        jp: { ruby: '上[うえ]', kana: 'うえ', romaji: 'ue', tts: 'うえ' },
        meaning: { en: 'on / above / top', es: 'encima / arriba' },
        tag: { en: 'Position', es: 'Posición' },
      },
      {
        id: 'v10-4',
        jp: { ruby: '下[した]', kana: 'した', romaji: 'shita', tts: 'した' },
        meaning: { en: 'under / below', es: 'debajo / abajo' },
        tag: { en: 'Position', es: 'Posición' },
      },
      {
        id: 'v10-5',
        jp: { ruby: '前[まえ]', kana: 'まえ', romaji: 'mae', tts: 'まえ' },
        meaning: { en: 'in front of / front', es: 'enfrente / delante' },
        tag: { en: 'Position', es: 'Posición' },
      },
      {
        id: 'v10-6',
        jp: { ruby: '後[うし]ろ', kana: 'うしろ', romaji: 'ushiro' },
        meaning: { en: 'behind / back', es: 'detrás / atrás' },
        tag: { en: 'Position', es: 'Posición' },
      },
      {
        id: 'v10-7',
        jp: { ruby: '右[みぎ]', kana: 'みぎ', romaji: 'migi' },
        meaning: { en: 'right', es: 'derecha' },
        tag: { en: 'Position', es: 'Posición' },
      },
      {
        id: 'v10-8',
        jp: { ruby: '左[ひだり]', kana: 'ひだり', romaji: 'hidari' },
        meaning: { en: 'left', es: 'izquierda' },
        tag: { en: 'Position', es: 'Posición' },
      },
      {
        id: 'v10-9',
        jp: { ruby: '中[なか]', kana: 'なか', romaji: 'naka', tts: 'なか' },
        meaning: { en: 'inside / in', es: 'adentro / interior' },
        tag: { en: 'Position', es: 'Posición' },
      },
      {
        id: 'v10-10',
        jp: { ruby: '外[そと]', kana: 'そと', romaji: 'soto' },
        meaning: { en: 'outside', es: 'afuera / exterior' },
        tag: { en: 'Position', es: 'Posición' },
      },
      {
        id: 'v10-11',
        jp: { ruby: '隣[となり]', kana: 'となり', romaji: 'tonari' },
        meaning: { en: 'next to / beside', es: 'al lado / junto a' },
        tag: { en: 'Position', es: 'Posición' },
      },
      {
        id: 'v10-12',
        jp: { ruby: '近[ちか]く', kana: 'ちかく', romaji: 'chikaku' },
        meaning: { en: 'near / nearby', es: 'cerca' },
        tag: { en: 'Position', es: 'Posición' },
      },
      {
        id: 'v10-13',
        jp: { ruby: '間[あいだ]', kana: 'あいだ', romaji: 'aida' },
        meaning: { en: 'between / among', es: 'entre' },
        tag: { en: 'Position', es: 'Posición' },
      },
      {
        id: 'v10-14',
        jp: { ruby: '棚[たな]', kana: 'たな', romaji: 'tana' },
        meaning: { en: 'shelf / bookcase', es: 'estante / repisa' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
    ],
    completeTitle: {
      en: 'Chapter 10 Complete!',
      es: '¡Capítulo 10 completado!',
    },
    completeBody: {
      en: 'You mastered います vs あります, all 11 position nouns, and 〜や〜など examples while settling into your sunlit Tokyo apartment.',
      es: 'Dominaste います frente a あります, los 11 sustantivos de posición y los ejemplos con 〜や〜など mientras estrenabas tu departamento en Tokio.',
    },
  },
];
