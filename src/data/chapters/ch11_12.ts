import type { ChapterModule } from '../../types/game';

export const CHAPTERS_11_12: ChapterModule[] = [
  // =========================================================================
  // CHAPTER 11: COUNTERS, QUANTITIES & DURATIONS (第11課)
  // =========================================================================
  {
    id: 11,
    unit: 'u3',
    title: {
      en: 'Ch. 11 · Counters & Durations',
      es: 'Cap. 11 · Contadores y duraciones',
    },
    grammarSummary: {
      en: 'Count items, people, machines, and flat objects (ひとつ〜とお, 〜人・〜台・〜枚), express frequency ([Period] に 〜回), ask travel durations (どのくらい かかりますか), and limit with だけ.',
      es: 'Cuenta objetos, personas, máquinas y cosas planas (ひとつ〜とお, 〜人・〜台・〜枚), expresa frecuencias ([Período] に 〜回), pregunta duraciones (どのくらい かかりますか) y limita con だけ.',
    },
    keyPattern: 'ひとつ・〜人[にん]・〜枚[まい] ／ 週[しゅう]に 〜回[かい] ／ どのくらい かかりますか',
    sceneTint: 'warm',
    acts: [
      {
        id: 'act11-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：はるかの 家[いえ]',
          kana: 'だいいちまく：はるかの いえ',
          romaji: 'Dai-ichimaku: Haruka no ie',
          tts: 'だいいちまく、はるかの いえ',
        },
        title: {
          en: "Act 1 · Lunch at Haruka's Home",
          es: 'Acto 1 · Almuerzo en casa de Haruka',
        },
        timeOfDay: {
          en: 'Saturday · 12:30 PM',
          es: 'Sábado · 12:30 p. m.',
        },
        location: {
          en: "Haruka's Family Home · Kitchen",
          es: 'Casa de la familia de Haruka · Cocina',
        },
        characterId: 'haruka',
        backgroundUrl: '/art/scene-japanese-home.jpg',
        introLine: {
          ruby: 'いらっしゃい！きょうは うちで 昼[ひる]ごはんを 食[た]べましょう。テーブルの 上[うえ]に みかんが よっつ ありますよ。',
          kana: 'いらっしゃい！きょうは うちで ひるごはんを たべましょう。テーブルの うえに みかんが よっつ ありますよ。',
          romaji:
            'Irasshai! Kyou wa uchi de hirugohan o tabemashou. Teeburu no ue ni mikan ga yottsu arimasu yo.',
          tts: 'いらっしゃい！きょうは うちで ひるごはんを たべましょう。テーブルの うえに みかんが よっつ ありますよ。',
        },
        introTranslation: {
          en: "Welcome in! Let's eat lunch at home today. There are four tangerines on the table!",
          es: '¡Pasa, bienvenido! Hoy almorcemos en casa. ¡Hay cuatro mandarinas sobre la mesa!',
        },
        stampTitle: {
          en: "Haruka's Kitchen Stamp",
          es: 'Sello: Cocina de Haruka',
        },
        diaryPostcard: {
          title: {
            en: "Postcard · Lunch at Haruka's Home",
            es: 'Postal · Almuerzo en casa de Haruka',
          },
          jp: {
            ruby: '土曜日[どようび]に はるかさんの 家[いえ]へ 行[い]きました。駅[えき]から バスで 15分[じゅうごふん] かかりました。はるかさんの 家族[かぞく]は 4人[よにん]です。テーブルの 上[うえ]に みかんが よっつ ありました。お皿[さら]も 5枚[ごまい] ありました。おいしい 昼[ひる]ごはんを たくさん 食[た]べました。',
            kana: 'どようびに はるかさんの いえへ いきました。えきから バスで じゅうごふん かかりました。はるかさんの かぞくは よにんです。テーブルの うえに みかんが よっつ ありました。おさらも ごまい ありました。おいしい ひるごはんを たくさん たべました。',
            romaji:
              'Doyoubi ni Haruka-san no ie e ikimashita. Eki kara basu de juugofun kakarimashita. Haruka-san no kazoku wa yonin desu. Teeburu no ue ni mikan ga yottsu arimashita. Osara mo gomai arimashita. Oishii hirugohan o takusan tabemashita.',
            tts: 'どようびに はるかさんの いえへ いきました。えきから バスで じゅうごふん かかりました。はるかさんの かぞくは よにんです。テーブルの うえに みかんが よっつ ありました。おさらも ごまい ありました。おいしい ひるごはんを たくさん たべました。',
          },
          translation: {
            en: "On Saturday I went to Haruka's house. It took 15 minutes by bus from the station. There are four people in Haruka's family. There were four tangerines on the table, and five plates too. We ate a big, delicious lunch.",
            es: 'El sábado fui a casa de Haruka. Tardé 15 minutos en bus desde la estación. En la familia de Haruka son cuatro personas. Había cuatro mandarinas sobre la mesa y también cinco platos. Disfrutamos un almuerzo abundante y delicioso.',
          },
        },
        hotspots: [
          {
            id: 'hs11-1',
            x: 67,
            y: 67,
            label: {
              en: 'Basket of Tangerines',
              es: 'Canasta de mandarinas',
            },
            word: {
              ruby: 'みかん・よっつ',
              kana: 'みかん・よっつ',
              romaji: 'mikan / yottsu',
              tts: 'みかん、よっつ',
            },
            example: {
              ruby: 'テーブルの 上[うえ]に みかんが よっつ あります。',
              kana: 'テーブルの うえに みかんが よっつ あります。',
              romaji: 'Teeburu no ue ni mikan ga yottsu arimasu.',
            },
            exampleTranslation: {
              en: 'There are four tangerines on the table.',
              es: 'Hay cuatro mandarinas sobre la mesa.',
            },
            grammarTip: {
              en: 'Native counters ひとつ〜とお count small round fruits and general items (1–10) and sit right after が/を with no extra particle!',
              es: 'Los contadores ひとつ〜とお cuentan frutas y objetos generales (1–10), y van justo después de が/を sin agregar otra partícula.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: "Check the woven basket on Haruka's table and choose the natural Japanese sentence for 'There are four tangerines':",
                es: 'Observa la canasta sobre la mesa de Haruka y elige la oración natural en japonés para "Hay cuatro mandarinas":',
              },
              promptJp: {
                ruby: 'みかんは いくつ ありますか。',
                kana: 'みかんは いくつ ありますか。',
                romaji: 'Mikan wa ikutsu arimasu ka.',
              },
              options: [
                {
                  id: 'mikan-yottsu',
                  label: {
                    en: 'Four tangerines (yottsu)',
                    es: 'Cuatro mandarinas (yottsu)',
                  },
                  jp: {
                    ruby: 'みかんが よっつ あります。',
                    kana: 'みかんが よっつ あります。',
                    romaji: 'Mikan ga yottsu arimasu.',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Spot on! よっつ (4) is the native counter for fruits and general items.',
                    es: '¡Exacto! よっつ (4) es el contador general para frutas y objetos.',
                  },
                },
                {
                  id: 'mikan-yonin',
                  label: {
                    en: 'Four tangerines (yonin)',
                    es: 'Cuatro mandarinas (yonin)',
                  },
                  jp: {
                    ruby: 'みかんが 4人[よにん] あります。',
                    kana: 'みかんが よにん あります。',
                    romaji: 'Mikan ga yonin arimasu.',
                    tts: 'みかんが よにん あります。',
                  },
                  isCorrect: false,
                  feedback: {
                    en: '4人 (よにん) counts people, not fruit! For tangerines, use よっつ.',
                    es: '4人 (よにん) sirve para contar personas, no frutas. Para mandarinas usa よっつ.',
                  },
                },
                {
                  id: 'mikan-yonmai',
                  label: {
                    en: 'Four tangerines (yonmai)',
                    es: 'Cuatro mandarinas (yonmai)',
                  },
                  jp: {
                    ruby: 'みかんが 4枚[よんまい] あります。',
                    kana: 'みかんが よんまい あります。',
                    romaji: 'Mikan ga yonmai arimasu.',
                    tts: 'みかんが よんまい あります。',
                  },
                  isCorrect: false,
                  feedback: {
                    en: '4枚 (よんまい) counts flat, thin items like plates or paper! Round fruits use よっつ.',
                    es: '4枚 (よんまい) cuenta cosas planas como platos o papel. Las mandarinas llevan よっつ.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Counter Pro Stamp',
                es: 'Sello: Maestro de contadores',
              },
            },
          },
          {
            id: 'hs11-2',
            x: 54,
            y: 31,
            label: {
              en: 'Kitchen Wall Calendar',
              es: 'Calendario de la cocina',
            },
            word: {
              ruby: '1週間[いっしゅうかん]に 2回[にかい]',
              kana: 'いっしゅうかんに にかい',
              romaji: 'isshuukan ni nikai',
              tts: 'いっしゅうかんに にかい',
            },
            example: {
              ruby: '1週間[いっしゅうかん]に 2回[にかい] スーパーへ 行[い]きます。',
              kana: 'いっしゅうかんに にかい スーパーへ いきます。',
              romaji: 'Isshuukan ni nikai suupaa e ikimasu.',
              tts: 'いっしゅうかんに にかい スーパーへ いきます。',
            },
            exampleTranslation: {
              en: 'I go to the supermarket twice a week.',
              es: 'Voy al supermercado dos veces por semana.',
            },
            grammarTip: {
              en: 'Use [Period] に 〜回 to express frequency ("twice a week", "once a month"). Here に marks the time frame!',
              es: 'Usa [Período] に 〜回 para expresar frecuencia ("dos veces por semana", "una vez al mes"). Aquí に marca el período.',
            },
          },
          {
            id: 'hs11-3',
            x: 92,
            y: 27,
            label: {
              en: 'Stacked Ceramic Plates',
              es: 'Platos apilados',
            },
            word: {
              ruby: 'お皿[さら]・5枚[ごまい]',
              kana: 'おさら・ごまい',
              romaji: 'osara / gomai',
              tts: 'おさら、ごまい',
            },
            example: {
              ruby: '棚[たな]の 中[なか]に 白[しろ]い お皿[さら]が 5枚[ごまい] あります。',
              kana: 'たなの なかに しろい おさらが ごまい あります。',
              romaji: 'Tana no naka ni shiroi osara ga gomai arimasu.',
              tts: 'たなの なかに しろい おさらが ごまい あります。',
            },
            exampleTranslation: {
              en: 'There are five white plates on the shelf.',
              es: 'Hay cinco platos blancos en la repisa.',
            },
            grammarTip: {
              en: 'Counter 〜枚 (まい) counts flat, thin objects: plates (お皿), paper (紙), stamps (切手), postcards (はがき), and shirts!',
              es: 'El contador 〜枚 (まい) cuenta objetos planos o delgados: platos (お皿), papel (紙), estampillas (切手), postales (はがき) y camisas.',
            },
          },
          {
            id: 'hs11-4',
            x: 84,
            y: 92,
            label: {
              en: 'Family Floor Cushions',
              es: 'Almohadones de piso del comedor',
            },
            word: {
              ruby: '家族[かぞく]・4人[よにん]',
              kana: 'かぞく・よにん',
              romaji: 'kazoku / yonin',
              tts: 'かぞく、よにん',
            },
            example: {
              ruby: 'わたしは 4人[よにん] 家族[かぞく]です。',
              kana: 'わたしは よにん かぞくです。',
              romaji: 'Watashi wa yonin kazoku desu.',
              tts: 'わたしは よにん かぞくです。',
            },
            exampleTranslation: {
              en: 'There are four people in my family.',
              es: 'Somos cuatro personas en mi familia.',
            },
            grammarTip: {
              en: 'Watch the irregular people counters: 1人 (ひとり), 2人 (ふたり), 3人 (さんにん), and 4人 (よにん — never しにん)!',
              es: 'Ojo con las lecturas irregulares para personas: 1人 (ひとり), 2人 (ふたり), 3人 (さんにん) y 4人 (よにん, nunca しにん).',
            },
          },
        ],
        challenges: [
          {
            id: 'c11-1',
            chapter: 11,
            grammarTag: {
              en: '〜人[にん] · People Counter',
              es: '〜人[にん] · Contador de personas',
            },
            npcLine: {
              ruby: 'うちは 4人[よにん] 家族[かぞく]です。兄弟[きょうだい]は 何人[なんにん] いますか。',
              kana: 'うちは よにん かぞくです。きょうだいは なんにん いますか。',
              romaji: 'Uchi wa yonin kazoku desu. Kyoudai wa nannin imasu ka.',
              tts: 'うちは よにん かぞくです。きょうだいは なんにん いますか。',
            },
            npcTranslation: {
              en: 'We are a family of four. How many siblings do you have?',
              es: 'En mi familia somos cuatro. ¿Cuántos hermanos tienes?',
            },
            prompt: {
              en: 'Answer Haruka: "I have two siblings."',
              es: 'Respóndele a Haruka: "Tengo dos hermanos."',
            },
            tiles: [
              {
                id: 'kyoudai',
                jp: { ruby: '兄弟[きょうだい]', kana: 'きょうだい', romaji: 'kyoudai' },
                role: 'noun',
                gloss: { en: 'siblings', es: 'hermanos' },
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
                id: 'futari',
                jp: {
                  ruby: '2人[ふたり]',
                  kana: 'ふたり',
                  romaji: 'futari',
                  tts: 'ふたり',
                },
                role: 'expr',
                gloss: { en: '2 (futari)', es: '2 (futari)' },
              },
              {
                id: 'futatsu',
                jp: { ruby: 'ふたつ', kana: 'ふたつ', romaji: 'futatsu' },
                role: 'expr',
                gloss: { en: '2 (futatsu)', es: '2 (futatsu)' },
              },
              {
                id: 'imasu',
                jp: { ruby: 'います', kana: 'います', romaji: 'imasu' },
                role: 'verb',
                gloss: { en: 'have / exist (imasu)', es: 'tengo / hay (imasu)' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'have / exist (arimasu)', es: 'tengo / hay (arimasu)' },
              },
            ],
            acceptedTileSequences: [['kyoudai', 'ga', 'futari', 'imasu']],
            solution: {
              ruby: '兄弟[きょうだい]が 2人[ふたり] います。',
              kana: 'きょうだいが ふたり います。',
              romaji: 'Kyoudai ga futari imasu.',
              tts: 'きょうだいが ふたり います。',
            },
            extraAcceptedInputs: [
              'きょうだいが二人います',
              '兄弟が二人います',
              '兄弟がふたりいます',
            ],
            grammarNote: {
              en: 'Count people with 〜人 (1人 ひとり, 2人 ふたり, 3人 さんにん, 4人 よにん) and pair living beings with が + います!',
              es: 'Cuenta personas con 〜人 (1人 ひとり, 2人 ふたり, 3人 さんにん, 4人 よにん) y usa が + います para seres vivos.',
            },
            mistakeHints: [
              {
                triggerTileId: 'futatsu',
                message: {
                  en: 'ふたつ counts general objects! For two people, always use the irregular reading 2人 (ふたり).',
                  es: 'ふたつ cuenta objetos generales. Para dos personas usa siempre la lectura irregular 2人 (ふたり).',
                },
              },
              {
                triggerTileId: 'arimasu',
                message: {
                  en: 'Siblings are people, so use います instead of あります!',
                  es: 'Los hermanos son personas, así que usa います en lugar de あります.',
                },
              },
              {
                triggerTileId: 'o',
                message: {
                  en: 'With います (have / exist), mark the noun with が (兄弟が), not を!',
                  es: 'Con います (tener / haber), marca el sustantivo con が (兄弟が), no con を.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いいですね！今度[こんど]、家族[かぞく]の 写真[しゃしん]を いっしょに 見[み]ましょう。',
                kana: 'いいですね！こんど、かぞくの しゃしんを いっしょに みましょう。',
                romaji:
                  'Ii desu ne! Kondo, kazoku no shashin o issho ni mimashou.',
              },
              translation: {
                en: "How lovely! Next time, let's look at family photos together.",
                es: '¡Qué bonito! La próxima vez veamos fotos de la familia juntos.',
              },
            },
          },
          {
            id: 'c11-2',
            chapter: 11,
            grammarTag: {
              en: '〜枚[まい] · Flat Counter',
              es: '〜枚[まい] · Contador de objetos planos',
            },
            npcLine: {
              ruby: 'うちには 自転車[じてんしゃ]が 2台[にだい] ありますよ。さっき 郵便局[ゆうびんきょく]で 何[なに]を 買[か]いましたか。',
              kana: 'うちには じてんしゃが にだい ありますよ。さっき ゆうびんきょくで なにを かいましたか。',
              romaji:
                'Uchi ni wa jitensha ga nidai arimasu yo. Sakki yuubinkyoku de nani o kaimashita ka.',
              tts: 'うちには じてんしゃが にだい ありますよ。さっき ゆうびんきょくで なにを かいましたか。',
            },
            npcTranslation: {
              en: 'We have two bicycles at home! By the way, what did you buy at the post office earlier?',
              es: '¡En casa tenemos dos bicicletas! Por cierto, ¿qué compraste hace rato en el correo?',
            },
            prompt: {
              en: 'Reply: "I bought three postcards."',
              es: 'Responde: "Compré tres postales."',
            },
            tiles: [
              {
                id: 'hagaki',
                jp: { ruby: 'はがき', kana: 'はがき', romaji: 'hagaki' },
                role: 'noun',
                gloss: { en: 'postcard', es: 'postal' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'sanmai',
                jp: {
                  ruby: '3枚[さんまい]',
                  kana: 'さんまい',
                  romaji: 'sanmai',
                  tts: 'さんまい',
                },
                role: 'expr',
                gloss: { en: '3 (mai)', es: '3 (mai)' },
              },
              {
                id: 'sandai',
                jp: {
                  ruby: '3台[さんだい]',
                  kana: 'さんだい',
                  romaji: 'sandai',
                  tts: 'さんだい',
                },
                role: 'expr',
                gloss: { en: '3 (dai)', es: '3 (dai)' },
              },
              {
                id: 'mittsu',
                jp: { ruby: 'みっつ', kana: 'みっつ', romaji: 'mittsu' },
                role: 'expr',
                gloss: { en: '3 (tsu)', es: '3 (tsu)' },
              },
              {
                id: 'kaimashita',
                jp: {
                  ruby: '買[か]いました',
                  kana: 'かいました',
                  romaji: 'kaimashita',
                },
                role: 'verb',
                gloss: { en: 'bought', es: 'compré' },
              },
            ],
            acceptedTileSequences: [['hagaki', 'o', 'sanmai', 'kaimashita']],
            solution: {
              ruby: 'はがきを 3枚[さんまい] 買[か]いました。',
              kana: 'はがきを さんまい かいました。',
              romaji: 'Hagaki o sanmai kaimashita.',
              tts: 'はがきを さんまい かいました。',
            },
            extraAcceptedInputs: [
              'はがきを三枚買いました',
              '葉書を3枚買いました',
              'はがきをさんまいかいました',
            ],
            grammarNote: {
              en: 'Use 〜枚 for flat items (postcards, stamps, plates, paper) and 〜台 for machines/vehicles (bicycles, cars, PCs). Place the counter after を!',
              es: 'Usa 〜枚 para cosas planas (postales, estampillas, platos, papel) y 〜台 para máquinas o vehículos (bicicletas, autos, computadoras). El contador va después de を.',
            },
            mistakeHints: [
              {
                triggerTileId: 'sandai',
                message: {
                  en: '3台 (さんだい) counts machines and vehicles like bicycles or cars! Flat postcards take 3枚 (さんまい).',
                  es: '3台 (さんだい) cuenta máquinas y vehículos como bicicletas o autos. Las postales planas llevan 3枚 (さんまい).',
                },
              },
              {
                triggerTileId: 'mittsu',
                message: {
                  en: 'Postcards are thin and flat, so use the specific flat-item counter 3枚 (さんまい) instead of みっつ!',
                  es: 'Las postales son delgadas y planas, así que usa el contador específico 3枚 (さんまい) en lugar de みっつ.',
                },
              },
              {
                pattern: ['sanmai', 'hagaki', 'o', 'kaimashita'],
                message: {
                  en: 'Place the counter right AFTER the noun and particle: はがきを 3枚 買いました!',
                  es: 'Coloca el contador justo DESPUÉS del sustantivo y su partícula: はがきを 3枚 買いました.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'すてきですね！日本[にほん]の はがきは とても きれいですよ。',
                kana: 'すてきですね！にほんの はがきは とても きれいですよ。',
                romaji: 'Suteki desu ne! Nihon no hagaki wa totemo kirei desu yo.',
                tts: 'すてきですね！にほんの はがきは とても きれいですよ。',
              },
              translation: {
                en: 'How nice! Japanese postcards are really pretty.',
                es: '¡Qué lindo! Las postales de Japón son muy bonitas.',
              },
            },
          },
          {
            id: 'c11-3',
            chapter: 11,
            grammarTag: {
              en: '期間[きかん] に 〜回[かい] · Frequency',
              es: '期間[きかん] に 〜回[かい] · Frecuencia',
            },
            npcLine: {
              ruby: '1か月[いっかげつ]に 何回[なんかい] 映画[えいが]を 見[み]ますか。',
              kana: 'いっかげつに なんかい えいがを みますか。',
              romaji: 'Ikkagetsu ni nankai eiga o mimasu ka.',
              tts: 'いっかげつに なんかい えいがを みますか。',
            },
            npcTranslation: {
              en: 'How many times a month do you watch movies?',
              es: '¿Cuántas veces al mes ves películas?',
            },
            prompt: {
              en: 'Answer Haruka: "I watch movies twice a month."',
              es: 'Respóndele a Haruka: "Veo películas dos veces al mes."',
            },
            tiles: [
              {
                id: 'ikkagetsu',
                jp: {
                  ruby: '1か月[いっかげつ]',
                  kana: 'いっかげつ',
                  romaji: 'ikkagetsu',
                  tts: 'いっかげつ',
                },
                role: 'time',
                gloss: { en: '1 month', es: '1 mes' },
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
                id: 'nikai',
                jp: {
                  ruby: '2回[にかい]',
                  kana: 'にかい',
                  romaji: 'nikai',
                  tts: 'にかい',
                },
                role: 'expr',
                gloss: { en: '2 times (kai)', es: '2 veces (kai)' },
              },
              {
                id: 'eiga',
                jp: { ruby: '映画[えいが]', kana: 'えいが', romaji: 'eiga' },
                role: 'noun',
                gloss: { en: 'movie(s)', es: 'película(s)' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'particle (o)', es: 'partícula (o)' },
              },
              {
                id: 'mimasu',
                jp: { ruby: '見[み]ます', kana: 'みます', romaji: 'mimasu' },
                role: 'verb',
                gloss: { en: 'watch', es: 'veo' },
              },
            ],
            acceptedTileSequences: [
              ['ikkagetsu', 'ni', 'nikai', 'eiga', 'o', 'mimasu'],
            ],
            solution: {
              ruby: '1か月[いっかげつ]に 2回[にかい] 映画[えいが]を 見[み]ます。',
              kana: 'いっかげつに にかい えいがを みます。',
              romaji: 'Ikkagetsu ni nikai eiga o mimasu.',
              tts: 'いっかげつに にかい えいがを みます。',
            },
            extraAcceptedInputs: [
              '一か月に二回映画を見ます',
              '1ヶ月に2回映画を見ます',
              '一ヶ月に二回映画を見ます',
              'いっかげつににかいえいがをみます',
            ],
            grammarNote: {
              en: 'State frequency with [Period] に 〜回: 1か月に 2回 (twice a month), 1週間に 3回 (three times a week).',
              es: 'Expresa frecuencia con [Período] に 〜回: 1か月に 2回 (dos veces al mes), 1週間に 3回 (tres veces por semana).',
            },
            mistakeHints: [
              {
                triggerTileId: 'de',
                message: {
                  en: 'Frequency always uses に after the time period ("per month"): 1か月に 2回, not で!',
                  es: 'La frecuencia siempre lleva に después del período ("al mes"): 1か月に 2回, no で.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、いいですね！わたしも 映画[えいが]が 大好[だいす]きです。',
                kana: 'わあ、いいですね！わたしも えいがが だいすきです。',
                romaji: 'Waa, ii desu ne! Watashi mo eiga ga daisuki desu.',
              },
              translation: {
                en: 'Whoa, that sounds great! I love movies too.',
                es: '¡Qué bueno! A mí también me encantan las películas.',
              },
            },
          },
          {
            id: 'c11-4',
            chapter: 11,
            grammarTag: {
              en: 'どのくらい かかりますか · Duration',
              es: 'どのくらい かかりますか · Duración',
            },
            npcLine: {
              ruby: 'わたしは 毎日[まいにち] ここから 電車[でんしゃ]で 会社[かいしゃ]へ 行[い]きます。',
              kana: 'わたしは まいにち ここから でんしゃで かいしゃへ いきます。',
              romaji: 'Watashi wa mainichi koko kara densha de kaisha e ikimasu.',
            },
            npcTranslation: {
              en: 'Every day I go from here to the office by train.',
              es: 'Todos los días voy desde aquí a la oficina en tren.',
            },
            prompt: {
              en: 'Ask Haruka: "How long does it take from here to the office?"',
              es: 'Pregúntale a Haruka: "¿Cuánto se tarda desde aquí hasta la oficina?"',
            },
            tiles: [
              {
                id: 'kokokara',
                jp: { ruby: 'ここから', kana: 'ここから', romaji: 'koko kara' },
                role: 'expr',
                gloss: { en: 'from here', es: 'desde aquí' },
              },
              {
                id: 'kaishamade',
                jp: {
                  ruby: '会社[かいしゃ]まで',
                  kana: 'かいしゃまで',
                  romaji: 'kaisha made',
                },
                role: 'noun',
                gloss: { en: 'to the office', es: 'hasta la oficina' },
              },
              {
                id: 'donokurai',
                jp: { ruby: 'どのくらい', kana: 'どのくらい', romaji: 'dono kurai' },
                role: 'expr',
                gloss: { en: 'how much / long (donokurai)', es: 'cuánto (donokurai)' },
              },
              {
                id: 'ikutsu',
                jp: { ruby: 'いくつ', kana: 'いくつ', romaji: 'ikutsu' },
                role: 'expr',
                gloss: { en: 'how much / many (ikutsu)', es: 'cuánto / cuántos (ikutsu)' },
              },
              {
                id: 'ikura',
                jp: { ruby: 'いくら', kana: 'いくら', romaji: 'ikura' },
                role: 'expr',
                gloss: { en: 'how much (ikura)', es: 'cuánto (ikura)' },
              },
              {
                id: 'kakarimasuka',
                jp: {
                  ruby: 'かかりますか',
                  kana: 'かかりますか',
                  romaji: 'kakarimasu ka',
                },
                role: 'verb',
                gloss: { en: 'does it take?', es: '¿tarda / toma?' },
              },
            ],
            acceptedTileSequences: [
              ['kokokara', 'kaishamade', 'donokurai', 'kakarimasuka'],
            ],
            solution: {
              ruby: 'ここから 会社[かいしゃ]まで どのくらい かかりますか。',
              kana: 'ここから かいしゃまで どのくらい かかりますか。',
              romaji: 'Koko kara kaisha made dono kurai kakarimasu ka.',
            },
            extraAcceptedInputs: [
              'ここから会社までどのぐらいかかりますか',
              'ここからかいしゃまでどのぐらいかかりますか',
              'koko kara kaisha made dono gurai kakarimasu ka',
            ],
            grammarNote: {
              en: 'Ask how long a trip or task takes with どのくらい かかりますか. Replies attach the duration directly before かかります with NO particle に!',
              es: 'Pregunta cuánto tarda un trayecto o actividad con どのくらい かかりますか. Al responder, la duración va directo antes de かかります, sin partícula に.',
            },
            mistakeHints: [
              {
                triggerTileId: 'ikutsu',
                message: {
                  en: 'いくつ asks "how many items?" (or age). To ask duration ("how long"), use どのくらい かかりますか!',
                  es: 'いくつ pregunta "¿cuántos objetos?" (o edad). Para preguntar cuánto tiempo tarda, usa どのくらい かかりますか.',
                },
              },
              {
                triggerTileId: 'ikura',
                message: {
                  en: 'いくら asks the price ("how much money?"). For travel time ("how long"), use どのくらい かかりますか!',
                  es: 'いくら pregunta el precio ("¿cuánto cuesta?"). Para preguntar duración, usa どのくらい かかりますか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '電車[でんしゃ]で 40分[よんじゅっぷん] ぐらい かかります。でも、本[ほん]を 読[よ]みますから、早[はや]いですよ。',
                kana: 'でんしゃで よんじゅっぷん ぐらい かかります。でも、ほんを よみますから、はやいですよ。',
                romaji:
                  'Densha de yonjuppun gurai kakarimasu. Demo, hon o yomimasu kara, hayai desu yo.',
                tts: 'でんしゃで よんじゅっぷん ぐらい かかります。でも、ほんを よみますから、はやいですよ。',
              },
              translation: {
                en: 'It takes about 40 minutes by train. But I read books on the way, so it goes by fast!',
                es: 'Se tarda unos 40 minutos en tren, pero como leo en el camino, se pasa rápido.',
              },
            },
          },
          {
            id: 'c11-5',
            chapter: 11,
            grammarTag: {
              en: '〜だけ · Only',
              es: '〜だけ · Solo',
            },
            npcLine: {
              ruby: '来週[らいしゅう]は 忙[いそが]しいですか。休[やす]みは 何曜日[なんようび]ですか。',
              kana: 'らいしゅうは いそがしいですか。やすみは なんようびですか。',
              romaji: 'Raishuu wa isogashii desu ka. Yasumi wa nanyoubi desu ka.',
              tts: 'らいしゅうは いそがしいですか。やすみは なんようびですか。',
            },
            npcTranslation: {
              en: 'Are you busy next week? Which day do you have off?',
              es: '¿Estás ocupado la próxima semana? ¿Qué día tienes libre?',
            },
            prompt: {
              en: 'Answer Haruka: "My day off is only Sunday."',
              es: 'Respóndele a Haruka: "Mi día libre es solo el domingo."',
            },
            tiles: [
              {
                id: 'yasumi',
                jp: { ruby: '休[やす]み', kana: 'やすみ', romaji: 'yasumi' },
                role: 'noun',
                gloss: { en: 'day off', es: 'día libre' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'nichiyoubi',
                jp: {
                  ruby: '日曜日[にちようび]',
                  kana: 'にちようび',
                  romaji: 'nichiyoubi',
                },
                role: 'time',
                gloss: { en: 'Sunday', es: 'domingo' },
              },
              {
                id: 'dake',
                jp: { ruby: 'だけ', kana: 'だけ', romaji: 'dake' },
                role: 'particle',
                gloss: { en: 'particle (dake)', es: 'partícula (dake)' },
              },
              {
                id: 'gurai',
                jp: { ruby: 'ぐらい', kana: 'ぐらい', romaji: 'gurai' },
                role: 'particle',
                gloss: { en: 'particle (gurai)', es: 'partícula (gurai)' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is', es: 'es' },
              },
            ],
            acceptedTileSequences: [['yasumi', 'wa', 'nichiyoubi', 'dake', 'desu']],
            solution: {
              ruby: '休[やす]みは 日曜日[にちようび] だけです。',
              kana: 'やすみは にちようび だけです。',
              romaji: 'Yasumi wa nichiyoubi dake desu.',
            },
            extraAcceptedInputs: [
              '休みは日曜だけです',
              'やすみはにちようびだけです',
            ],
            grammarNote: {
              en: 'Attach だけ ("only") right after a noun or quantity: 日曜日 だけです ("only Sunday"), りんごを ひとつ だけ ("only one apple").',
              es: 'Coloca だけ ("solo / solamente") justo después de un sustantivo o cantidad: 日曜日 だけです ("solo el domingo"), りんごを ひとつ だけ ("solo una manzana").',
            },
            mistakeHints: [
              {
                triggerTileId: 'gurai',
                message: {
                  en: 'ぐらい means "approximately" (for amounts/durations). To say "ONLY Sunday", use だけ → 日曜日 だけです!',
                  es: 'ぐらい significa "aproximadamente" (para cantidades o tiempo). Para decir "SOLO el domingo", usa だけ → 日曜日 だけです.',
                },
              },
              {
                triggerTileId: 'ni',
                message: {
                  en: 'No に is needed before です here! Attach だけ directly: 休みは 日曜日 だけです.',
                  es: 'Aquí no hace falta に antes de です. Une だけ directamente: 休みは 日曜日 だけです.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですか！じゃあ、日曜日[にちようび]に ゆっくり 休[やす]みましょうね。',
                kana: 'そうですか！じゃあ、にちようびに ゆっくり やすみましょうね。',
                romaji:
                  'Sou desu ka! Jaa, nichiyoubi ni yukkuri yasumimashou ne.',
              },
              translation: {
                en: 'I see! Then make sure to get plenty of rest on Sunday.',
                es: '¡Entiendo! Entonces aprovecha el domingo para descansar bien.',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act11-1': {
        jp: {
          ruby: 'きょうは ありがとう！また うちで いっしょに ごはんを 食[た]べましょうね。みかんを ふたつ どうぞ！',
          kana: 'きょうは ありがとう！また うちで いっしょに ごはんを たべましょうね。みかんを ふたつ どうぞ！',
          romaji:
            'Kyou wa arigatou! Mata uchi de issho ni gohan o tabemashou ne. Mikan o futatsu douzo!',
        },
        tr: {
          en: "Thanks for coming today! Let's eat together at my home again soon. Please take two tangerines with you!",
          es: '¡Gracias por venir hoy! Volvamos a comer juntos en casa pronto. ¡Llévate dos mandarinas!',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp11-counters',
        formula: 'N を・が ＋ ひとつ〜とお ／ 〜人[にん]・〜台[だい]・〜枚[まい]',
        title: {
          en: 'Counters & Placement in the Sentence',
          es: 'Contadores y su posición en la oración',
        },
        explanation: {
          en: 'Japanese pairs numbers with counters matching the shape or category: ひとつ〜とお (general 1–10, Q: いくつ), 〜人 (people: ひとり・ふたり・さんにん・よにん), 〜台 (machines/vehicles), and 〜枚 (flat items). Place the counter right after を or が with NO extra particle after it!',
          es: 'El japonés combina los números con contadores según la categoría: ひとつ〜とお (objetos generales 1–10, preg.: いくつ), 〜人 (personas: ひとり・ふたり・さんにん・よにん), 〜台 (máquinas/vehículos) y 〜枚 (cosas planas). El contador va justo después de を o が, sin otra partícula detrás.',
        },
        example: {
          ruby: 'はがきを 3枚[さんまい] 買[か]いました。自転車[じてんしゃ]が 2台[にだい] あります。',
          kana: 'はがきを さんまい かいました。じてんしゃが にだい あります。',
          romaji: 'Hagaki o sanmai kaimashita. Jitensha ga nidai arimasu.',
          tts: 'はがきを さんまい かいました。じてんしゃが にだい あります。',
        },
        exampleTranslation: {
          en: 'I bought three postcards. There are two bicycles.',
          es: 'Compré tres postales. Hay dos bicicletas.',
        },
      },
      {
        id: 'gp11-frequency',
        formula: '期間[きかん] に 〜回[かい] Vます',
        title: {
          en: 'Frequency ("[X] Times per [Period]")',
          es: 'Frecuencia ("X veces por período")',
        },
        explanation: {
          en: 'Use [Time Period] に [Number]回 to say how often you do something ("twice a month", "three times a week"). Ask with 何回 (なんかい).',
          es: 'Usa [Período] に [Número]回 para indicar con qué frecuencia haces algo ("dos veces al mes", "tres veces por semana"). Para preguntar, usa 何回 (なんかい).',
        },
        example: {
          ruby: '1か月[いっかげつ]に 2回[にかい] 映画[えいが]を 見[み]ます。',
          kana: 'いっかげつに にかい えいがを みます。',
          romaji: 'Ikkagetsu ni nikai eiga o mimasu.',
          tts: 'いっかげつに にかい えいがを みます。',
        },
        exampleTranslation: {
          en: 'I watch movies twice a month.',
          es: 'Veo películas dos veces al mes.',
        },
      },
      {
        id: 'gp11-duration',
        formula: 'どのくらい かかりますか ／ 期間[きかん]（ぐらい）かかります',
        title: {
          en: 'Durations & Time Needed (No に!)',
          es: 'Duraciones y tiempo necesario (¡sin に!)',
        },
        explanation: {
          en: 'Durations (〜時間, 〜分, 〜週間, 〜か月, 〜年) NEVER take particle に! Add ぐらい after a duration for "about / approximately", and use かかります for time or money required.',
          es: 'Las duraciones (〜時間, 〜分, 〜週間, 〜か月, 〜年) NUNCA llevan la partícula に. Agrega ぐらい detrás para decir "aproximadamente", y usa かかります para expresar cuánto tiempo o dinero toma algo.',
        },
        example: {
          ruby: '東京[とうきょう]から 大阪[おおさか]まで 新幹線[しんかんせん]で 2時間半[にじかんはん] かかります。',
          kana: 'とうきょうから おおさかまで しんかんせんで にじかんはん かかります。',
          romaji: 'Toukyou kara Oosaka made shinkansen de nijikanhan kakarimasu.',
          tts: 'とうきょうから おおさかまで しんかんせんで にじかんはん かかります。',
        },
        exampleTranslation: {
          en: 'It takes two and a half hours from Tokyo to Osaka by Shinkansen.',
          es: 'Se tarda dos horas y media de Tokio a Osaka en tren bala (Shinkansen).',
        },
      },
      {
        id: 'gp11-dake',
        formula: '数量[すうりょう]・名詞[めいし] ＋ だけ',
        title: {
          en: 'Limiting with だけ ("Only")',
          es: 'Limitar con だけ ("solo / solamente")',
        },
        explanation: {
          en: 'Place だけ directly after a counter, duration, or noun to mean "only / just". Before です, no extra particle is needed (日曜日 だけです).',
          es: 'Coloca だけ justo después de un contador, duración o sustantivo para expresar "solo / solamente". Delante de です no necesita ninguna otra partícula (日曜日 だけです).',
        },
        example: {
          ruby: '休[やす]みは 日曜日[にちようび] だけです。',
          kana: 'やすみは にちようび だけです。',
          romaji: 'Yasumi wa nichiyoubi dake desu.',
        },
        exampleTranslation: {
          en: 'My day off is only Sunday.',
          es: 'Mi día libre es solo el domingo.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v11-1',
        jp: { ruby: 'かかります', kana: 'かかります', romaji: 'kakarimasu' },
        meaning: { en: 'to take (time / money)', es: 'tardar / costar (tiempo o dinero)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v11-2',
        jp: { ruby: '休[やす]みます', kana: 'やすみます', romaji: 'yasumimasu' },
        meaning: { en: 'to take a day off / rest', es: 'descansar / tomarse el día' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v11-3',
        jp: {
          ruby: 'ひとつ・ふたつ・みっつ',
          kana: 'ひとつ・ふたつ・みっつ',
          romaji: 'hitotsu / futatsu / mittsu',
          tts: 'ひとつ、ふたつ、みっつ',
        },
        meaning: { en: '1, 2, 3 (general items)', es: '1, 2, 3 (objetos generales)' },
        tag: { en: 'Counter', es: 'Contador' },
      },
      {
        id: 'v11-4',
        jp: {
          ruby: 'よっつ・いつつ・むっつ',
          kana: 'よっつ・いつつ・むっつ',
          romaji: 'yottsu / itsutsu / muttsu',
          tts: 'よっつ、いつつ、むっつ',
        },
        meaning: { en: '4, 5, 6 (general items)', es: '4, 5, 6 (objetos generales)' },
        tag: { en: 'Counter', es: 'Contador' },
      },
      {
        id: 'v11-5',
        jp: { ruby: 'いくつ', kana: 'いくつ', romaji: 'ikutsu' },
        meaning: { en: 'how many (items) / how old', es: 'cuántos (objetos) / qué edad' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
      {
        id: 'v11-6',
        jp: {
          ruby: '1人[ひとり]・2人[ふたり]・4人[よにん]',
          kana: 'ひとり・ふたり・よにん',
          romaji: 'hitori / futari / yonin',
          tts: 'ひとり、ふたり、よにん',
        },
        meaning: { en: '1, 2, 4 people (irregular)', es: '1, 2, 4 personas (irregulares)' },
        tag: { en: 'Counter', es: 'Contador' },
      },
      {
        id: 'v11-7',
        jp: { ruby: '〜台[だい]', kana: '〜だい', romaji: '~dai', tts: 'だい' },
        meaning: {
          en: 'counter for machines & vehicles',
          es: 'contador de máquinas y vehículos',
        },
        tag: { en: 'Counter', es: 'Contador' },
      },
      {
        id: 'v11-8',
        jp: { ruby: '〜枚[まい]', kana: '〜まい', romaji: '~mai', tts: 'まい' },
        meaning: {
          en: 'counter for flat things (paper, plates)',
          es: 'contador de cosas planas (papel, platos)',
        },
        tag: { en: 'Counter', es: 'Contador' },
      },
      {
        id: 'v11-9',
        jp: { ruby: '〜回[かい]', kana: '〜かい', romaji: '~kai', tts: 'かい' },
        meaning: { en: 'counter for times / frequency', es: 'contador de veces / frecuencia' },
        tag: { en: 'Counter', es: 'Contador' },
      },
      {
        id: 'v11-10',
        jp: {
          ruby: '1週間[いっしゅうかん]',
          kana: 'いっしゅうかん',
          romaji: 'isshuukan',
          tts: 'いっしゅうかん',
        },
        meaning: { en: 'one week', es: 'una semana' },
        tag: { en: 'Time', es: 'Tiempo' },
      },
      {
        id: 'v11-11',
        jp: {
          ruby: '1か月[いっかげつ]',
          kana: 'いっかげつ',
          romaji: 'ikkagetsu',
          tts: 'いっかげつ',
        },
        meaning: { en: 'one month', es: 'un mes' },
        tag: { en: 'Time', es: 'Tiempo' },
      },
      {
        id: 'v11-12',
        jp: { ruby: 'どのくらい', kana: 'どのくらい', romaji: 'dono kurai' },
        meaning: { en: 'how long / how much', es: 'cuánto tiempo / cuánto' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
      {
        id: 'v11-13',
        jp: { ruby: 'だけ', kana: 'だけ', romaji: 'dake' },
        meaning: { en: 'only / just', es: 'solo / solamente' },
        tag: { en: 'Particle', es: 'Partícula' },
      },
      {
        id: 'v11-14',
        jp: {
          ruby: 'はがき・切手[きって]',
          kana: 'はがき・きって',
          romaji: 'hagaki / kitte',
          tts: 'はがき、きって',
        },
        meaning: { en: 'postcard / postage stamp', es: 'postal / estampilla' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
    ],
    completeTitle: {
      en: 'Chapter 11 Complete!',
      es: '¡Capítulo 11 completado!',
    },
    completeBody: {
      en: "You practiced Japanese counters (ひとつ〜とお, 〜人・〜台・〜枚), frequency ([Period] に 〜回), durations (どのくらい かかりますか), and だけ at Haruka's home.",
      es: 'Practicaste los contadores japoneses (ひとつ〜とお, 〜人・〜台・〜枚), la frecuencia ([Período] に 〜回), las duraciones (どのくらい かかりますか) y だけ en casa de Haruka.',
    },
  },

  // =========================================================================
  // CHAPTER 12: PAST ADJECTIVES/NOUNS & COMPARISONS (第12課)
  // =========================================================================
  {
    id: 12,
    unit: 'u3',
    title: {
      en: 'Ch. 12 · Past Adjectives & Comparisons',
      es: 'Cap. 12 · Adjetivos en pasado y comparaciones',
    },
    grammarSummary: {
      en: 'Describe past weather and experiences (〜でした・〜かったです), compare two options (より / どちらが / のほうが), and name favorites (〜の中で いちばん).',
      es: 'Describe recuerdos y clima en pasado (〜でした・〜かったです), compara dos opciones (より / どちらが / のほうが) y elige favoritos (〜の中で いちばん).',
    },
    keyPattern: '〜かったです ／ A は B より 形容詞[けいようし] ／ どちらが ／ いちばん',
    sceneTint: 'golden',
    acts: [
      {
        id: 'act12-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：夏祭[なつまつ]りの 夜[よる]',
          kana: 'だいいちまく：なつまつりの よる',
          romaji: 'Dai-ichimaku: Natsumatsuri no yoru',
          tts: 'だいいちまく、なつまつりの よる',
        },
        title: {
          en: 'Act 1 · Summer Festival Night',
          es: 'Acto 1 · Noche de festival de verano',
        },
        timeOfDay: {
          en: 'Sunday · 8:00 PM',
          es: 'Domingo · 8:00 p. m.',
        },
        location: {
          en: 'Shrine Grounds · Summer Festival',
          es: 'Santuario · Festival de verano',
        },
        characterId: 'mika',
        backgroundUrl: '/art/scene-festival-night.jpg',
        introLine: {
          ruby: 'わあ、花火[はなび]が とても きれいですね！きのうは 雨[あめ]でしたが、きょうは いい 天気[てんき]ですね。',
          kana: 'わあ、はなびが とても きれいですね！きのうは あめでしたが、きょうは いい てんきですね。',
          romaji:
            'Waa, hanabi ga totemo kirei desu ne! Kinou wa ame deshita ga, kyou wa ii tenki desu ne.',
          tts: 'わあ、はなびが とても きれいですね！きのうは あめでしたが、きょうは いい てんきですね。',
        },
        introTranslation: {
          en: "Whoa, the fireworks are so pretty! Yesterday it was rainy, but today's weather is wonderful, isn't it?",
          es: '¡Qué hermosos los fuegos artificiales! Ayer llovió, pero hoy hace muy buen tiempo, ¿verdad?',
        },
        stampTitle: {
          en: 'Summer Festival Stamp',
          es: 'Sello: Festival de verano',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard · Summer Festival Under the Fireworks',
            es: 'Postal · Festival de verano bajo los fuegos artificiales',
          },
          jp: {
            ruby: '日曜日[にちようび]の 夜[よる]、みかさんと 神社[じんじゃ]の お祭[まつ]りへ 行[い]きました。きのうは 雨[あめ]でしたが、きょうは 天気[てんき]が よかったです。かき氷[ごおり]は とても おいしかったです。今年[ことし]の 花火[はなび]は 去年[きょねん]より きれいでした。1年[いちねん]で 夏祭[なつまつ]りが いちばん 楽[たの]しかったです！',
            kana: 'にちようびの よる、みかさんと じんじゃの おまつりへ いきました。きのうは あめでしたが、きょうは てんきが よかったです。かきごおりは とても おいしかったです。ことしの はなびは きょねんより きれいでした。いちねんで なつまつりが いちばん たのしかったです！',
            romaji:
              'Nichiyoubi no yoru, Mika-san to jinja no omatsuri e ikimashita. Kinou wa ame deshita ga, kyou wa tenki ga yokatta desu. Kakigoori wa totemo oishikatta desu. Kotoshi no hanabi wa kyonen yori kirei deshita. Ichinen de natsumatsuri ga ichiban tanoshikatta desu!',
            tts: 'にちようびの よる、みかさんと じんじゃの おまつりへ いきました。きのうは あめでしたが、きょうは てんきが よかったです。かきごおりは とても おいしかったです。ことしの はなびは きょねんより きれいでした。いちねんで なつまつりが いちばん たのしかったです！',
          },
          translation: {
            en: "On Sunday night I went to the shrine festival with Mika. Yesterday it was rainy, but today the weather was great. The shaved ice was so delicious! This year's fireworks were prettier than last year's. Out of the whole year, the summer festival was the most fun!",
            es: 'El domingo por la noche fui al festival del santuario con Mika. Ayer llovió, pero hoy hizo un tiempo excelente. ¡El kakigori (hielo raspado) estuvo riquísimo! Los fuegos artificiales de este año fueron más lindos que los del año pasado. ¡De todo el año, el festival de verano fue lo más divertido!',
          },
        },
        hotspots: [
          {
            id: 'hs12-1',
            x: 32,
            y: 17,
            label: {
              en: 'Festival Fireworks',
              es: 'Fuegos artificiales',
            },
            word: {
              ruby: '花火[はなび]',
              kana: 'はなび',
              romaji: 'hanabi',
            },
            example: {
              ruby: '今年[ことし]の 花火[はなび]は 去年[きょねん]より きれいです。',
              kana: 'ことしの はなびは きょねんより きれいです。',
              romaji: 'Kotoshi no hanabi wa kyonen yori kirei desu.',
              tts: 'ことしの はなびは きょねんより きれいです。',
            },
            exampleTranslation: {
              en: "This year's fireworks are prettier than last year's.",
              es: 'Los fuegos artificiales de este año son más bonitos que los del año pasado.',
            },
            grammarTip: {
              en: 'Use A は B より [Adjective]です to compare two things: より works just like "than"!',
              es: 'Usa A は B より [Adjetivo]です para comparar dos cosas: より equivale a "que".',
            },
          },
          {
            id: 'hs12-2',
            x: 36,
            y: 73,
            label: {
              en: 'Shaved Ice Stall',
              es: 'Puesto de kakigori (hielo raspado)',
            },
            word: {
              ruby: 'かき氷[ごおり]',
              kana: 'かきごおり',
              romaji: 'kakigoori',
              tts: 'かきごおり',
            },
            example: {
              ruby: 'さっきの かき氷[ごおり]は とても おいしかったです！',
              kana: 'さっきの かきごおりは とても おいしかったです！',
              romaji: 'Sakki no kakigoori wa totemo oishikatta desu!',
              tts: 'さっきの かきごおりは とても おいしかったです！',
            },
            exampleTranslation: {
              en: 'The shaved ice from earlier was so delicious!',
              es: '¡El hielo raspado de hace un rato estuvo riquísimo!',
            },
            grammarTip: {
              en: 'い-adjectives form past tense by replacing final い with かったです: おいしい → おいしかったです!',
              es: 'Los adjetivos -い forman el pasado cambiando la い final por かったです: おいしい → おいしかったです.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Mika compares two festival snacks—hot takoyaki and icy kakigori. Pick the natural Japanese reply to her どちらが question:',
                es: 'Mika compara dos comidas clásicas del festival: el takoyaki caliente y el kakigori (hielo raspado) bien frío. Elige la respuesta natural a su pregunta con どちらが:',
              },
              promptJp: {
                ruby: 'たこ焼[や]きと かき氷[ごおり]と どちらが 冷[つめ]たいですか。',
                kana: 'たこやきと かきごおりと どちらが つめたいですか。',
                romaji: 'Takoyaki to kakigoori to dochira ga tsumetai desu ka.',
                tts: 'たこやきと かきごおりと どちらが つめたいですか。',
              },
              options: [
                {
                  id: 'snack-kakigoori',
                  label: {
                    en: 'Shaved ice is colder (no hou ga)',
                    es: 'El hielo raspado es más frío (no hou ga)',
                  },
                  jp: {
                    ruby: 'かき氷[ごおり]の ほうが 冷[つめ]たいです。',
                    kana: 'かきごおりの ほうが つめたいです。',
                    romaji: 'Kakigoori no hou ga tsumetai desu.',
                    tts: 'かきごおりの ほうが つめたいです。',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Nailed it! Always answer a どちらが question with [Choice] の ほうが [Adj]です.',
                    es: '¡Exacto! Las preguntas con どちらが siempre se responden con [Opción] の ほうが [Adj.]です.',
                  },
                },
                {
                  id: 'snack-ichiban',
                  label: {
                    en: 'Shaved ice is the coldest (ichiban)',
                    es: 'El hielo raspado es el más frío (ichiban)',
                  },
                  jp: {
                    ruby: 'かき氷[ごおり]が いちばん 冷[つめ]たいです。',
                    kana: 'かきごおりが いちばん つめたいです。',
                    romaji: 'Kakigoori ga ichiban tsumetai desu.',
                    tts: 'かきごおりが いちばん つめたいです。',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'いちばん is for choosing #1 out of 3 or more! Between 2 choices (どちらが), reply with 〜の ほうが.',
                    es: 'いちばん se usa para elegir entre 3 o más opciones. Entre 2 opciones (どちらが), responde con 〜の ほうが.',
                  },
                },
                {
                  id: 'snack-takoyaki',
                  label: {
                    en: 'Takoyaki is colder (no hou ga)',
                    es: 'El takoyaki es más frío (no hou ga)',
                  },
                  jp: {
                    ruby: 'たこ焼[や]きの ほうが 冷[つめ]たいです。',
                    kana: 'たこやきの ほうが つめたいです。',
                    romaji: 'Takoyaki no hou ga tsumetai desu.',
                    tts: 'たこやきの ほうが つめたいです。',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Careful—takoyaki comes piping hot off the griddle! Shaved ice (かき氷) is the cold one.',
                    es: '¡Cuidado! El takoyaki sale hirviendo de la plancha; el frío es el hielo raspado (かき氷).',
                  },
                },
              ],
              rewardStamp: {
                en: 'Festival Foodie Stamp',
                es: 'Sello: Sabores del festival',
              },
            },
          },
          {
            id: 'hs12-3',
            x: 16,
            y: 76,
            label: {
              en: 'Takoyaki Food Stall',
              es: 'Puesto de takoyaki',
            },
            word: {
              ruby: 'お祭[まつ]り・屋台[やたい]',
              kana: 'おまつり・やたい',
              romaji: 'omatsuri / yatai',
              tts: 'おまつり、やたい',
            },
            example: {
              ruby: 'きのうの お祭[まつ]りは とても にぎやかでした。',
              kana: 'きのうの おまつりは とても にぎやかでした。',
              romaji: 'Kinou no omatsuri wa totemo nigiyaka deshita.',
              tts: 'きのうの おまつりは とても にぎやかでした。',
            },
            exampleTranslation: {
              en: "Yesterday's festival was very lively.",
              es: 'El festival de ayer estuvo muy animado.',
            },
            grammarTip: {
              en: 'な-adjectives and nouns form past tense with でした (and past negative with じゃありませんでした): にぎやかでした!',
              es: 'Los adjetivos -な y los sustantivos forman el pasado con でした (y el pasado negativo con じゃありませんでした): にぎやかでした.',
            },
          },
          {
            id: 'hs12-4',
            x: 70,
            y: 47,
            label: {
              en: 'Hilltop Shrine Gate',
              es: 'Portal torii del santuario',
            },
            word: {
              ruby: '神社[じんじゃ]・いちばん',
              kana: 'じんじゃ・いちばん',
              romaji: 'jinja / ichiban',
              tts: 'じんじゃ、いちばん',
            },
            example: {
              ruby: 'この 町[まち]で この 神社[じんじゃ]が いちばん 有名[ゆうめい]です。',
              kana: 'この まちで この じんじゃが いちばん ゆうめいです。',
              romaji: 'Kono machi de kono jinja ga ichiban yuumei desu.',
              tts: 'この まちで この じんじゃが いちばん ゆうめいです。',
            },
            exampleTranslation: {
              en: 'In this town, this shrine is the most famous.',
              es: 'En este barrio, este santuario es el más famoso.',
            },
            grammarTip: {
              en: 'When the scope is a place or time span (この町で, 1年で), mark it directly with で, followed by [Item] が いちばん [Adj]です!',
              es: 'Cuando el grupo es un lugar o período de tiempo (この町で, 1年で), márcalo directo con で y luego [Elemento] が いちばん [Adj.]です.',
            },
          },
        ],
        challenges: [
          {
            id: 'c12-1',
            chapter: 12,
            grammarTag: {
              en: 'な-Adj じゃありませんでした · Past Negative',
              es: 'な-Adj. じゃありませんでした · Pasado negativo',
            },
            npcLine: {
              ruby: 'きのうの 夜[よる]、この 神社[じんじゃ]は 静[しず]かでしたか。',
              kana: 'きのうの よる、この じんじゃは しずかでしたか。',
              romaji: 'Kinou no yoru, kono jinja wa shizuka deshita ka.',
              tts: 'きのうの よる、この じんじゃは しずかでしたか。',
            },
            npcTranslation: {
              en: 'Was this shrine quiet last night?',
              es: '¿Estuvo tranquilo este santuario anoche?',
            },
            prompt: {
              en: 'Answer Mika: "No, it was not quiet."',
              es: 'Respóndele a Mika: "No, no estuvo tranquilo."',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ、', kana: 'いいえ、', romaji: 'iie,' },
                role: 'expr',
                gloss: { en: 'no,', es: 'no,' },
              },
              {
                id: 'shizuka',
                jp: { ruby: '静[しず]か', kana: 'しずか', romaji: 'shizuka' },
                role: 'adj',
                gloss: { en: 'quiet', es: 'tranquilo' },
              },
              {
                id: 'jaarimasendeshita',
                jp: {
                  ruby: 'じゃありませんでした',
                  kana: 'じゃありませんでした',
                  romaji: 'ja arimasen deshita',
                },
                role: 'desire',
                gloss: {
                  en: 'was not (ja arimasen deshita)',
                  es: 'no estuvo (ja arimasen deshita)',
                },
              },
              {
                id: 'kunakattadesu',
                jp: {
                  ruby: 'くなかったです',
                  kana: 'くなかったです',
                  romaji: 'kunakatta desu',
                },
                role: 'desire',
                gloss: {
                  en: 'was not (kunakatta)',
                  es: 'no estuvo (kunakatta)',
                },
              },
              {
                id: 'jaarimasen',
                jp: {
                  ruby: 'じゃありません',
                  kana: 'じゃありません',
                  romaji: 'ja arimasen',
                },
                role: 'desire',
                gloss: {
                  en: 'is not (ja arimasen)',
                  es: 'no está (ja arimasen)',
                },
              },
            ],
            acceptedTileSequences: [['iie', 'shizuka', 'jaarimasendeshita']],
            solution: {
              ruby: 'いいえ、静[しず]か じゃありませんでした。',
              kana: 'いいえ、しずか じゃありませんでした。',
              romaji: 'Iie, shizuka ja arimasen deshita.',
            },
            extraAcceptedInputs: [
              'いいえ、静かではありませんでした',
              'いいえ、しずかではありませんでした',
              'iie shizuka dewa arimasen deshita',
            ],
            grammarNote: {
              en: 'Nouns and な-adjectives negate the past with じゃありませんでした (or ではありませんでした): 静か じゃありませんでした.',
              es: 'Los sustantivos y adjetivos -な niegan el pasado con じゃありませんでした (o ではありませんでした): 静か じゃありませんでした.',
            },
            mistakeHints: [
              {
                triggerTileId: 'kunakattadesu',
                message: {
                  en: '静か is a な-adjective, so its past negative is じゃありませんでした (never くなかったです)!',
                  es: '静か es un adjetivo -な, así que su pasado negativo es じゃありませんでした (nunca くなかったです).',
                },
              },
              {
                triggerTileId: 'jaarimasen',
                message: {
                  en: 'じゃありません is present tense ("is not"). Add でした for the past: 静か じゃありませんでした!',
                  es: 'じゃありません está en presente ("no está"). Agrega でした para el pasado: 静か じゃありませんでした.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですよね！お祭[まつ]りの 夜[よる]は とても にぎやかでした。',
                kana: 'そうですよね！おまつりの よるは とても にぎやかでした。',
                romaji: 'Sou desu yo ne! Omatsuri no yoru wa totemo nigiyaka deshita.',
                tts: 'そうですよね！おまつりの よるは とても にぎやかでした。',
              },
              translation: {
                en: 'Right! The festival night was super lively.',
                es: '¡Claro! La noche del festival estuvo súper animada.',
              },
            },
          },
          {
            id: 'c12-2',
            chapter: 12,
            grammarTag: {
              en: 'い-Adj 〜くなかったです · Past Negative',
              es: 'い-Adj. 〜くなかったです · Pasado negativo',
            },
            npcLine: {
              ruby: '先週[せんしゅう] 北海道[ほっかいどう]へ 行[い]きましたね。北海道[ほっかいどう]は 暑[あつ]かったですか。',
              kana: 'せんしゅう ほっかいどうへ いきましたね。ほっかいどうは あつかったですか。',
              romaji:
                'Senshuu Hokkaidou e ikimashita ne. Hokkaidou wa atsukatta desu ka.',
              tts: 'せんしゅう ほっかいどうへ いきましたね。ほっかいどうは あつかったですか。',
            },
            npcTranslation: {
              en: 'You went to Hokkaido last week, right? Was Hokkaido hot?',
              es: 'La semana pasada fuiste a Hokkaido, ¿verdad? ¿Hizo calor allá?',
            },
            prompt: {
              en: 'Answer Mika: "No, it was not very hot."',
              es: 'Respóndele a Mika: "No, no hizo mucho calor."',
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
                gloss: { en: 'not very', es: 'no mucho' },
              },
              {
                id: 'atsukunakatta',
                jp: {
                  ruby: '暑[あつ]くなかったです',
                  kana: 'あつくなかったです',
                  romaji: 'atsukunakatta desu',
                },
                role: 'adj',
                gloss: {
                  en: 'was not hot (kunakatta)',
                  es: 'no hizo calor (kunakatta)',
                },
              },
              {
                id: 'atsukunaideshita',
                jp: {
                  ruby: '暑[あつ]くないでした',
                  kana: 'あつくないでした',
                  romaji: 'atsukunai deshita',
                },
                role: 'adj',
                gloss: {
                  en: 'was not hot (kunai deshita)',
                  es: 'no hizo calor (kunai deshita)',
                },
              },
              {
                id: 'atsukatta',
                jp: {
                  ruby: '暑[あつ]かったです',
                  kana: 'あつかったです',
                  romaji: 'atsukatta desu',
                },
                role: 'adj',
                gloss: { en: 'was hot (katta)', es: 'hizo calor (katta)' },
              },
            ],
            acceptedTileSequences: [['iie', 'amari', 'atsukunakatta']],
            solution: {
              ruby: 'いいえ、あまり 暑[あつ]くなかったです。',
              kana: 'いいえ、あまり あつくなかったです。',
              romaji: 'Iie, amari atsukunakatta desu.',
            },
            extraAcceptedInputs: [
              'いいえ、あまり暑くありませんでした',
              'いいえ、あまりあつくありませんでした',
              'iie amari atsuku arimasen deshita',
            ],
            grammarNote: {
              en: 'い-adjectives form past negative by dropping い and adding くなかったです (暑い → 暑くなかったです). Watch irregular いい → よかったです / よくなかったです!',
              es: 'Los adjetivos -い forman el pasado negativo cambiando い por くなかったです (暑い → 暑くなかったです). ¡Recuerda la excepción いい → よかったです / よくなかったです!',
            },
            mistakeHints: [
              {
                triggerTileId: 'atsukunaideshita',
                message: {
                  en: 'Never attach でした to 〜ない! Drop い and add くなかったです → 暑くなかったです.',
                  es: 'Nunca agregues でした después de 〜ない. Cambia い por くなかったです → 暑くなかったです.',
                },
              },
              {
                triggerTileId: 'atsukatta',
                message: {
                  en: '暑かったです means "was hot" (affirmative). Pair いいえ and あまり with past negative 暑くなかったです!',
                  es: '暑かったです es afirmativo ("hizo calor"). Con いいえ y あまり, usa el pasado negativo 暑くなかったです.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いいですね！北海道[ほっかいどう]の 夏[なつ]は 涼[すず]しいですから、天気[てんき]も よかったですよね！',
                kana: 'いいですね！ほっかいどうの なつは すずしいですから、てんきも よかったですよね！',
                romaji:
                  'Ii desu ne! Hokkaidou no natsu wa suzushii desu kara, tenki mo yokatta desu yo ne!',
                tts: 'いいですね！ほっかいどうの なつは すずしいですから、てんきも よかったですよね！',
              },
              translation: {
                en: 'How nice! Summer in Hokkaido is cool, so the weather must have been great too!',
                es: '¡Qué lindo! Como el verano en Hokkaido es fresco, seguro el clima también estuvo buenísimo.',
              },
            },
          },
          {
            id: 'c12-3',
            chapter: 12,
            grammarTag: {
              en: 'A は B より Adj · Comparison',
              es: 'A は B より Adj. · Comparación',
            },
            npcLine: {
              ruby: 'きょうは 人[ひと]が とても 多[おお]いですね！',
              kana: 'きょうは ひとが とても おおいですね！',
              romaji: 'Kyou wa hito ga totemo ooi desu ne!',
              tts: 'きょうは ひとが とても おおいですね！',
            },
            npcTranslation: {
              en: 'There are so many people here today!',
              es: '¡Hoy hay muchísima gente aquí!',
            },
            prompt: {
              en: 'Compare: "Today\'s festival is livelier than yesterday\'s."',
              es: 'Compara: "El festival de hoy está más animado que el de ayer."',
            },
            tiles: [
              {
                id: 'kyouno',
                jp: { ruby: 'きょうの', kana: 'きょうの', romaji: 'kyou no' },
                role: 'time',
                gloss: { en: "today's", es: 'de hoy' },
              },
              {
                id: 'omatsuri',
                jp: {
                  ruby: 'お祭[まつ]り',
                  kana: 'おまつり',
                  romaji: 'omatsuri',
                  tts: 'おまつり',
                },
                role: 'noun',
                gloss: { en: 'festival', es: 'festival' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'kinou',
                jp: { ruby: 'きのう', kana: 'きのう', romaji: 'kinou' },
                role: 'time',
                gloss: { en: 'yesterday', es: 'ayer' },
              },
              {
                id: 'yori',
                jp: { ruby: 'より', kana: 'より', romaji: 'yori' },
                role: 'particle',
                gloss: { en: 'particle (yori)', es: 'partícula (yori)' },
              },
              {
                id: 'kara',
                jp: { ruby: 'から', kana: 'から', romaji: 'kara' },
                role: 'particle',
                gloss: { en: 'particle (kara)', es: 'partícula (kara)' },
              },
              {
                id: 'nigiyaka',
                jp: {
                  ruby: 'にぎやかです',
                  kana: 'にぎやかです',
                  romaji: 'nigiyaka desu',
                },
                role: 'adj',
                gloss: { en: 'is lively', es: 'está animado' },
              },
            ],
            acceptedTileSequences: [
              ['kyouno', 'omatsuri', 'wa', 'kinou', 'yori', 'nigiyaka'],
            ],
            solution: {
              ruby: 'きょうの お祭[まつ]りは きのうより にぎやかです。',
              kana: 'きょうの おまつりは きのうより にぎやかです。',
              romaji: 'Kyou no omatsuri wa kinou yori nigiyaka desu.',
              tts: 'きょうの おまつりは きのうより にぎやかです。',
            },
            extraAcceptedInputs: [
              '今日のお祭りは昨日よりにぎやかです',
              'きょうのおまつりは昨日よりにぎやかです',
              'kyou no matsuri wa kinou yori nigiyaka desu',
            ],
            grammarNote: {
              en: 'Compare two things directly with A は B より [Adjective]です ("A is more [Adjective] than B").',
              es: 'Compara dos cosas directamente con A は B より [Adjetivo]です ("A es más [Adjetivo] que B").',
            },
            mistakeHints: [
              {
                triggerTileId: 'kara',
                message: {
                  en: 'から means "from" or "because". To compare two things ("than"), use より → きのうより!',
                  es: 'から significa "desde" o "porque". Para comparar ("que"), usa より → きのうより.',
                },
              },
              {
                pattern: ['kinou', 'wa', 'kyouno', 'omatsuri', 'yori', 'nigiyaka'],
                message: {
                  en: 'Put the livelier one first before は: きょうの お祭りは きのうより にぎやかです!',
                  es: 'Pon primero el que está más animado antes de は: きょうの お祭りは きのうより にぎやかです.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '本当[ほんとう]ですね！ちょうちんも たくさん ありますね。',
                kana: 'ほんとうですね！ちょうちんも たくさん ありますね。',
                romaji: 'Hontou desu ne! Chouchin mo takusan arimasu ne.',
                tts: 'ほんとうですね！ちょうちんも たくさん ありますね。',
              },
              translation: {
                en: 'It really is! There are so many glowing lanterns too.',
                es: '¡Es verdad! Además hay muchísimas linternas de papel encendidas.',
              },
            },
          },
          {
            id: 'c12-4',
            chapter: 12,
            grammarTag: {
              en: 'A と B と どちらが Adj · Choice of Two',
              es: 'A と B と どちらが Adj. · Elegir entre dos',
            },
            npcLine: {
              ruby: 'お祭[まつ]りは やっぱり 夏[なつ]が いいですよね！',
              kana: 'おまつりは やっぱり なつが いいですよね！',
              romaji: 'Omatsuri wa yappari natsu ga ii desu yo ne!',
              tts: 'おまつりは やっぱり なつが いいですよね！',
            },
            npcTranslation: {
              en: "Summer really is the best for festivals, isn't it?",
              es: 'El verano de verdad es ideal para los festivales, ¿verdad?',
            },
            prompt: {
              en: 'Ask Mika: "Between summer and winter, which do you like better?"',
              es: 'Pregúntale a Mika: "Entre el verano y el invierno, ¿cuál te gusta más?"',
            },
            tiles: [
              {
                id: 'natsu',
                jp: { ruby: '夏[なつ]と', kana: 'なつと', romaji: 'natsu to' },
                role: 'noun',
                gloss: { en: 'summer and', es: 'verano y' },
              },
              {
                id: 'fuyu',
                jp: { ruby: '冬[ふゆ]と', kana: 'ふゆと', romaji: 'fuyu to' },
                role: 'noun',
                gloss: { en: 'winter and', es: 'invierno y' },
              },
              {
                id: 'dochiraga',
                jp: { ruby: 'どちらが', kana: 'どちらが', romaji: 'dochira ga' },
                role: 'expr',
                gloss: { en: 'which (dochira ga)', es: 'cuál (dochira ga)' },
              },
              {
                id: 'dorega',
                jp: { ruby: 'どれが', kana: 'どれが', romaji: 'dore ga' },
                role: 'expr',
                gloss: { en: 'which (dore ga)', es: 'cuál (dore ga)' },
              },
              {
                id: 'yori',
                jp: { ruby: 'より', kana: 'より', romaji: 'yori' },
                role: 'particle',
                gloss: { en: 'particle (yori)', es: 'partícula (yori)' },
              },
              {
                id: 'sukidesuka',
                jp: {
                  ruby: '好[す]きですか',
                  kana: 'すきですか',
                  romaji: 'suki desu ka',
                },
                role: 'adj',
                gloss: { en: 'do you like?', es: '¿te gusta?' },
              },
            ],
            acceptedTileSequences: [['natsu', 'fuyu', 'dochiraga', 'sukidesuka']],
            solution: {
              ruby: '夏[なつ]と 冬[ふゆ]と どちらが 好[す]きですか。',
              kana: 'なつと ふゆと どちらが すきですか。',
              romaji: 'Natsu to fuyu to dochira ga suki desu ka.',
              tts: 'なつと ふゆと どちらが すきですか。',
            },
            extraAcceptedInputs: [
              '夏と冬とどっちが好きですか',
              'なつとふゆとどっちがすきですか',
              'natsu to fuyu to docchi ga suki desu ka',
            ],
            grammarNote: {
              en: 'Ask someone to compare two choices with A と B と どちらが [Adj]ですか. Always reply with [Choice] の ほうが [Adj]です!',
              es: 'Para pedirle a alguien que elija entre dos opciones usa A と B と どちらが [Adj.]ですか. Se responde siempre con [Opción] の ほうが [Adj.]です.',
            },
            mistakeHints: [
              {
                triggerTileId: 'dorega',
                message: {
                  en: 'Between TWO items, Japanese uses どちらが (never どれが, which is for 3 or more)!',
                  es: 'Cuando comparas DOS opciones, el japonés usa どちらが (nunca どれが, que es para 3 o más).',
                },
              },
              {
                triggerTileId: 'yori',
                message: {
                  en: 'Questions asking "which of the two?" use A と B と どちらが — no より needed!',
                  es: 'Para preguntar "¿cuál de los dos?", usa A と B と どちらが sin agregar より.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'うーん、夏[なつ]の ほうが 好[す]きです！花火[はなび]が ありますからね。',
                kana: 'うーん、なつの ほうが すきです！はなびが ありますからね。',
                romaji:
                  'Uun, natsu no hou ga suki desu! Hanabi ga arimasu kara ne.',
                tts: 'うーん、なつの ほうが すきです！はなびが ありますからね。',
              },
              translation: {
                en: 'Hmm, I like summer better! Because there are fireworks!',
                es: 'Mmm, ¡me gusta más el verano, porque hay fuegos artificiales!',
              },
            },
          },
          {
            id: 'c12-5',
            chapter: 12,
            grammarTag: {
              en: '〜の中[なか]で いちばん · Superlative',
              es: '〜の中[なか]で いちばん · Superlativo',
            },
            npcLine: {
              ruby: '日本[にほん] 料理[りょうり]の 中[なか]で 何[なに]が いちばん 好[す]きですか。',
              kana: 'にほん りょうりの なかで なにが いちばん すきですか。',
              romaji: 'Nihon ryouri no naka de nani ga ichiban suki desu ka.',
              tts: 'にほん りょうりの なかで なにが いちばん すきですか。',
            },
            npcTranslation: {
              en: 'Among Japanese dishes, what do you like the best?',
              es: 'De toda la comida japonesa, ¿qué es lo que más te gusta?',
            },
            prompt: {
              en: 'Answer Mika: "Among Japanese dishes, I like ramen the best."',
              es: 'Respóndele a Mika: "De la comida japonesa, el ramen es lo que más me gusta."',
            },
            tiles: [
              {
                id: 'nihonryouri',
                jp: {
                  ruby: '日本[にほん] 料理[りょうり]',
                  kana: 'にほん りょうり',
                  romaji: 'Nihon ryouri',
                  tts: 'にほん りょうり',
                },
                role: 'noun',
                gloss: { en: 'Japanese food', es: 'comida japonesa' },
              },
              {
                id: 'nonakade',
                jp: {
                  ruby: 'の 中[なか]で',
                  kana: 'の なかで',
                  romaji: 'no naka de',
                  tts: 'の なかで',
                },
                role: 'expr',
                gloss: { en: 'among', es: 'entre / de' },
              },
              {
                id: 'raamen',
                jp: { ruby: 'ラーメン', kana: 'ラーメン', romaji: 'raamen' },
                role: 'noun',
                gloss: { en: 'ramen', es: 'ramen' },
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
                id: 'ichiban',
                jp: { ruby: 'いちばん', kana: 'いちばん', romaji: 'ichiban' },
                role: 'expr',
                gloss: { en: 'most / #1 (ichiban)', es: 'el más / n.º 1 (ichiban)' },
              },
              {
                id: 'yori',
                jp: { ruby: 'より', kana: 'より', romaji: 'yori' },
                role: 'particle',
                gloss: { en: 'particle (yori)', es: 'partícula (yori)' },
              },
              {
                id: 'sukidesu',
                jp: {
                  ruby: '好[す]きです',
                  kana: 'すきです',
                  romaji: 'suki desu',
                },
                role: 'adj',
                gloss: { en: 'like', es: 'me gusta' },
              },
            ],
            acceptedTileSequences: [
              ['nihonryouri', 'nonakade', 'raamen', 'ga', 'ichiban', 'sukidesu'],
            ],
            solution: {
              ruby: '日本[にほん] 料理[りょうり]の 中[なか]で ラーメンが いちばん 好[す]きです。',
              kana: 'にほん りょうりの なかで ラーメンが いちばん すきです。',
              romaji: 'Nihon ryouri no naka de raamen ga ichiban suki desu.',
              tts: 'にほん りょうりの なかで ラーメンが いちばん すきです。',
            },
            extraAcceptedInputs: [
              '日本料理の中でラーメンが一番好きです',
              'にほんりょうりのなかでラーメンがいちばんすきです',
            ],
            grammarNote: {
              en: 'Name #1 out of a category with [Category] の中で [Item] が いちばん [Adj]です. (For places/time spans like 1年で or この町で, skip の中!)',
              es: 'Elige tu favorito de una categoría con [Categoría] の中で [Elemento] が いちばん [Adj.]です. (Con lugares o períodos como 1年で o この町で, omite の中.)',
            },
            mistakeHints: [
              {
                triggerTileId: 'wa',
                message: {
                  en: 'Mark the #1 favorite item with が before いちばん: ラーメンが いちばん 好きです!',
                  es: 'Marca el favorito con が antes de いちばん: ラーメンが いちばん 好きです.',
                },
              },
              {
                triggerTileId: 'yori',
                message: {
                  en: 'より only compares two things. For #1 out of a group ("the most"), use 〜の中で [Item] が いちばん!',
                  es: 'より solo compara dos opciones. Para destacar el favorito ("el más") dentro de un grupo, usa 〜の中で [Elemento] が いちばん.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、わたしも ラーメンが 大好[だいす]きです！今夜[こんや]は 本当[ほんとう]に 楽[たの]しかったですね！',
                kana: 'わあ、わたしも ラーメンが だいすきです！こんやは ほんとうに たのしかったですね！',
                romaji:
                  'Waa, watashi mo raamen ga daisuki desu! Konya wa hontou ni tanoshikatta desu ne!',
                tts: 'わあ、わたしも ラーメンが だいすきです！こんやは ほんとうに たのしかったですね！',
              },
              translation: {
                en: "Whoa, I love ramen too! Tonight was truly so much fun, wasn't it?",
                es: '¡A mí también me encanta el ramen! Esta noche de verdad estuvo increíble, ¿verdad?',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act12-1': {
        jp: {
          ruby: 'きょうの 夏祭[なつまつ]りは とても 楽[たの]しかったです！来年[らいねん]も また いっしょに 花火[はなび]を 見[み]ましょうね！',
          kana: 'きょうの なつまつりは とても たのしかったです！らいねんも また いっしょに はなびを みましょうね！',
          romaji:
            'Kyou no natsumatsuri wa totemo tanoshikatta desu! Rainen mo mata issho ni hanabi o mimashou ne!',
          tts: 'きょうの なつまつりは とても たのしかったです！らいねんも また いっしょに はなびを みましょうね！',
        },
        tr: {
          en: "Tonight's summer festival was so much fun! Let's watch the fireworks together again next year too!",
          es: '¡El festival de verano de hoy estuvo increíble! ¡Volvamos a ver los fuegos artificiales juntos el próximo año!',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp12-past-noun-na',
        formula: 'N・な形容詞[けいようし] ＋ でした ／ じゃありませんでした',
        title: {
          en: 'Past Tense: Nouns & な-Adjectives',
          es: 'Pasado: sustantivos y adjetivos -な',
        },
        explanation: {
          en: 'Nouns and な-adjectives change です → でした (affirmative past) and じゃありません → じゃありませんでした (negative past; also ではありませんでした).',
          es: 'Los sustantivos y adjetivos -な cambian です → でした (pasado afirmativo) y じゃありません → じゃありませんでした (pasado negativo; también ではありませんでした).',
        },
        example: {
          ruby: 'きのうは 雨[あめ]でした。神社[じんじゃ]は 静[しず]か じゃありませんでした。',
          kana: 'きのうは あめでした。じんじゃは しずか じゃありませんでした。',
          romaji: 'Kinou wa ame deshita. Jinja wa shizuka ja arimasen deshita.',
          tts: 'きのうは あめでした。じんじゃは しずか じゃありませんでした。',
        },
        exampleTranslation: {
          en: 'Yesterday it was rainy. The shrine was not quiet.',
          es: 'Ayer llovió. El santuario no estuvo tranquilo.',
        },
      },
      {
        id: 'gp12-past-i-adj',
        formula: 'い形容詞[けいようし] → 〜かったです ／ 〜くなかったです',
        title: {
          en: 'Past Tense: い-Adjectives (+ Irregular よかった)',
          es: 'Pasado: adjetivos -い (y la excepción よかった)',
        },
        explanation: {
          en: 'Drop the final い and add かったです (affirmative) or くなかったです (negative)—never 〜いでした or 〜ないでした! Exception: いい becomes よかったです / よくなかったです.',
          es: 'Quita la い final y agrega かったです (afirmativo) o くなかったです (negativo); nunca uses 〜いでした ni 〜ないでした. Excepción: いい cambia a よかったです / よくなかったです.',
        },
        example: {
          ruby: 'きのうは あまり 暑[あつ]くなかったです。天気[てんき]は よかったです。',
          kana: 'きのうは あまり あつくなかったです。てんきは よかったです。',
          romaji: 'Kinou wa amari atsukunakatta desu. Tenki wa yokatta desu.',
        },
        exampleTranslation: {
          en: 'Yesterday it was not very hot. The weather was great.',
          es: 'Ayer no hizo mucho calor. El clima estuvo excelente.',
        },
      },
      {
        id: 'gp12-compare-two',
        formula: 'A は B より 形容詞[けいようし] ／ A と B と どちらが 形容詞[けいようし]',
        title: {
          en: 'Comparing Two Things (より · どちらが · のほうが)',
          es: 'Comparar dos cosas (より · どちらが · のほうが)',
        },
        explanation: {
          en: 'State a direct comparison with A は B より [Adj]です ("A is more Adj than B"). Ask someone to pick between two options with A と B と どちらが [Adj]ですか, and answer with A の ほうが [Adj]です (or どちらも [Adj]です for "both").',
          es: 'Expresa una comparación directa con A は B より [Adj.]です ("A es más Adj. que B"). Pregunta entre dos opciones con A と B と どちらが [Adj.]ですか y responde con A の ほうが [Adj.]です (o どちらも [Adj.]です para "ambos").',
        },
        example: {
          ruby: '夏[なつ]と 冬[ふゆ]と どちらが 好[す]きですか。— 夏[なつ]の ほうが 好[す]きです。',
          kana: 'なつと ふゆと どちらが すきですか。— なつの ほうが すきです。',
          romaji: 'Natsu to fuyu to dochira ga suki desu ka. — Natsu no hou ga suki desu.',
          tts: 'なつと ふゆと どちらが すきですか。なつの ほうが すきです。',
        },
        exampleTranslation: {
          en: 'Between summer and winter, which do you like better? — I like summer better.',
          es: 'Entre el verano y el invierno, ¿cuál te gusta más? — Me gusta más el verano.',
        },
      },
      {
        id: 'gp12-superlative',
        formula: 'グループ の 中[なか]で ／ 場所[ばしょ]・時間[じかん] で 〜が いちばん 形容詞[けいようし]',
        title: {
          en: 'Superlatives ("The Most / #1")',
          es: 'Superlativos ("el más / favorito")',
        },
        explanation: {
          en: 'For #1 out of 3 or more items, use [Category] の中で (e.g. 日本料理の中で) or simply [Place/Time] で (e.g. 1年で, この町で), followed by [Item] が いちばん [Adj]です.',
          es: 'Para destacar el número uno entre 3 o más opciones, usa [Categoría] の中で (ej. 日本料理の中で) o simplemente [Lugar/Tiempo] で (ej. 1年で, この町で), seguido de [Elemento] が いちばん [Adj.]です.',
        },
        example: {
          ruby: '日本[にほん] 料理[りょうり]の 中[なか]で ラーメンが いちばん 好[す]きです。',
          kana: 'にほん りょうりの なかで ラーメンが いちばん すきです。',
          romaji: 'Nihon ryouri no naka de raamen ga ichiban suki desu.',
          tts: 'にほん りょうりの なかで ラーメンが いちばん すきです。',
        },
        exampleTranslation: {
          en: 'Among Japanese dishes, I like ramen the best.',
          es: 'De la comida japonesa, el ramen es lo que más me gusta.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v12-1',
        jp: {
          ruby: '簡単[かんたん]（な）',
          kana: 'かんたん（な）',
          romaji: 'kantan (na)',
          tts: 'かんたん',
        },
        meaning: { en: 'easy / simple', es: 'fácil / sencillo' },
        tag: { en: 'な-Adj', es: 'Adj. な' },
      },
      {
        id: 'v12-2',
        jp: { ruby: '近[ちか]い', kana: 'ちかい', romaji: 'chikai' },
        meaning: { en: 'near / close', es: 'cerca / cercano' },
        tag: { en: 'い-Adj', es: 'Adj. い' },
      },
      {
        id: 'v12-3',
        jp: { ruby: '遠[とお]い', kana: 'とおい', romaji: 'tooi' },
        meaning: { en: 'far', es: 'lejos / lejano' },
        tag: { en: 'い-Adj', es: 'Adj. い' },
      },
      {
        id: 'v12-4',
        jp: {
          ruby: '早[はや]い・速[はや]い',
          kana: 'はやい',
          romaji: 'hayai',
          tts: 'はやい',
        },
        meaning: { en: 'early / fast', es: 'temprano / rápido' },
        tag: { en: 'い-Adj', es: 'Adj. い' },
      },
      {
        id: 'v12-5',
        jp: { ruby: '遅[おそ]い', kana: 'おそい', romaji: 'osoi' },
        meaning: { en: 'late / slow', es: 'tarde / lento' },
        tag: { en: 'い-Adj', es: 'Adj. い' },
      },
      {
        id: 'v12-6',
        jp: { ruby: '多[おお]い', kana: 'おおい', romaji: 'ooi' },
        meaning: { en: 'many / crowded', es: 'muchos / concurrido' },
        tag: { en: 'い-Adj', es: 'Adj. い' },
      },
      {
        id: 'v12-7',
        jp: { ruby: '少[すく]ない', kana: 'すくない', romaji: 'sukunai' },
        meaning: { en: 'few / little', es: 'pocos / escaso' },
        tag: { en: 'い-Adj', es: 'Adj. い' },
      },
      {
        id: 'v12-8',
        jp: {
          ruby: 'あたたかい・涼[すず]しい',
          kana: 'あたたかい・すずしい',
          romaji: 'atatakai / suzushii',
          tts: 'あたたかい、すずしい',
        },
        meaning: { en: 'warm / cool (weather)', es: 'cálido / fresco (clima)' },
        tag: { en: 'い-Adj', es: 'Adj. い' },
      },
      {
        id: 'v12-9',
        jp: {
          ruby: '甘[あま]い・辛[から]い',
          kana: 'あまい・からい',
          romaji: 'amai / karai',
          tts: 'あまい、からい',
        },
        meaning: { en: 'sweet / spicy', es: 'dulce / picante' },
        tag: { en: 'い-Adj', es: 'Adj. い' },
      },
      {
        id: 'v12-10',
        jp: { ruby: '季節[きせつ]', kana: 'きせつ', romaji: 'kisetsu' },
        meaning: { en: 'season (of the year)', es: 'estación del año' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v12-11',
        jp: {
          ruby: '春[はる]・夏[なつ]・秋[あき]・冬[ふゆ]',
          kana: 'はる・なつ・あき・ふゆ',
          romaji: 'haru / natsu / aki / fuyu',
          tts: 'はる、なつ、あき、ふゆ',
        },
        meaning: {
          en: 'spring / summer / autumn / winter',
          es: 'primavera / verano / otoño / invierno',
        },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v12-12',
        jp: {
          ruby: '天気[てんき]・雨[あめ]・雪[ゆき]',
          kana: 'てんき・あめ・ゆき',
          romaji: 'tenki / ame / yuki',
          tts: 'てんき、あめ、ゆき',
        },
        meaning: {
          en: 'weather / rain / snow',
          es: 'clima / lluvia / nieve',
        },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v12-13',
        jp: {
          ruby: 'お祭[まつ]り・花火[はなび]',
          kana: 'おまつり・はなび',
          romaji: 'omatsuri / hanabi',
          tts: 'おまつり、はなび',
        },
        meaning: {
          en: 'festival / fireworks',
          es: 'festival / fuegos artificiales',
        },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v12-14',
        jp: {
          ruby: 'どちら・ずっと・いちばん',
          kana: 'どちら・ずっと・いちばん',
          romaji: 'dochira / zutto / ichiban',
          tts: 'どちら、ずっと、いちばん',
        },
        meaning: {
          en: 'which (of two) / by far / #1 most',
          es: 'cuál (de dos) / mucho más / el más',
        },
        tag: { en: 'Expr', es: 'Expresión' },
      },
    ],
    completeTitle: {
      en: 'Chapter 12 Complete!',
      es: '¡Capítulo 12 completado!',
    },
    completeBody: {
      en: 'You practiced past adjectives and nouns (〜でした・〜かったです), two-item comparisons (より・どちらが・のほうが), and superlatives (〜の中で いちばん) under the festival fireworks.',
      es: 'Practicaste adjetivos y sustantivos en pasado (〜でした・〜かったです), comparaciones entre dos opciones (より・どちらが・のほうが) y superlativos (〜の中で いちばん) bajo los fuegos artificiales del festival.',
    },
  },
];
