import type { ChapterModule } from '../../types/game';

/**
 * Minna no Nihongo I — Chapters 20–25 (Unit 5: Graduation Finale!)
 * Covers Casual/Plain Style, Opinions & Quotes, Relative Clauses,
 * 〜とき & 〜と Conditionals, Giving & Receiving Favors, and 〜たら / 〜ても.
 */
export const CHAPTERS_20_25: ChapterModule[] = [
  // =========================================================================
  // CHAPTER 20 — Casual / Plain Style (普通形)
  // =========================================================================
  {
    id: 20,
    unit: 'u5',
    title: {
      en: 'Ch. 20 · Casual & Plain Style',
      es: 'Cap. 20 · Estilo informal y forma llana',
    },
    grammarSummary: {
      en: 'Speak naturally with close friends using plain forms (普通形), rising-tone questions without か/だ, うん/ううん, and casual けど.',
      es: 'Habla con naturalidad con tus amigos usando la forma llana (普通形), preguntas sin か ni だ, うん/ううん y el conector informal けど.',
    },
    keyPattern: {
      en: '普通形[ふつうけい]（V・いAdj・なAdj・N）',
      es: '普通形[ふつうけい]（V・い-Adj.・な-Adj.・N）',
    },
    sceneTint: 'warm',
    acts: [
      {
        id: 'act20-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：夜[よる]の 喫茶店[きっさてん]で カジュアルトーク',
          kana: 'だいいちまく：よるの きっさてんで カジュアルトーク',
          romaji: 'Dai-ichimaku: Yoru no kissaten de kajuaru tooku',
          tts: 'だいいちまく、よるの きっさてんで カジュアルトーク',
        },
        title: {
          en: 'Act 1 · Casual Talk at the Evening Kissaten',
          es: 'Acto 1 · Charla informal en la cafetería de noche',
        },
        timeOfDay: { en: 'Friday · 7:15 PM', es: 'Viernes · 19:15' },
        location: { en: 'Kichijoji Evening Kissaten', es: 'Cafetería nocturna en Kichijoji' },
        characterId: 'kenji',
        backgroundUrl: '/art/scene-evening-cafe.jpg',
        introLine: {
          ruby: 'おつかれ！きょうは 友達[ともだち]どうしだから、普通形[ふつうけい]で 話[はな]さない？コーヒー、飲[の]む？',
          kana: 'おつかれ！きょうは ともだちどうしだから、ふつうけいで はなさない？コーヒー、のむ？',
          romaji:
            'Otsukare! Kyou wa tomodachi doushi dakara, futsuukei de hanasanai? Koohii, nomu?',
          tts: 'おつかれ！きょうは ともだちどうしだから、ふつうけいで はなさない？コーヒー、のむ？',
        },
        introTranslation: {
          en: 'Good work today! Since we are close friends, let’s talk in plain casual style tonight. Want some coffee?',
          es: '¡Qué día el de hoy! Como somos amigos, ¿hablamos en estilo informal esta noche? ¿Quieres un café?',
        },
        stampTitle: {
          en: 'Kissaten Regular Stamp',
          es: 'Sello · Cliente habitual de la cafetería',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard 20 · Rainy Evening Coffee Chat',
            es: 'Postal 20 · Café y charla en una noche de lluvia',
          },
          jp: {
            ruby: '金曜日[きんようび]の 夜[よる]、喫茶店[きっさてん]で けんじくんと 話[はな]した。東京[とうきょう]の 生活[せいかつ]は 忙[いそが]しいけど、とても 楽[たの]しい。普通形[ふつうけい]で 話[はな]す ことが できて、うれしかった。',
            kana: 'きんようびの よる、きっさてんで けんじくんと はなした。とうきょうの せいかつは いそがしいけど、とても たのしい。ふつうけいで はなす ことが できて、うれしかった。',
            romaji:
              'Kinyoubi no yoru, kissaten de Kenji-kun to hanashita. Toukyou no seikatsu wa isogashii kedo, totemo tanoshii. Futsuukei de hanasu koto ga dekite, ureshikatta.',
            tts: 'きんようびの よる、きっさてんで けんじくんと はなした。とうきょうの せいかつは いそがしいけど、とても たのしい。ふつうけいで はなす ことが できて、うれしかった。',
          },
          translation: {
            en: 'On Friday night I chatted with Kenji at the kissaten. Life in Tokyo is busy, but super fun. I was happy I could speak in plain style.',
            es: 'El viernes por la noche charlé con Kenji en la cafetería. La vida en Tokio es agitada, pero muy divertida. Me puso muy feliz poder hablar en estilo informal.',
          },
        },
        hotspots: [
          {
            id: 'hs20-1',
            x: 45,
            y: 78,
            label: { en: 'Steaming Coffee', es: 'Café humeante' },
            word: {
              ruby: 'コーヒーを 飲[の]む',
              kana: 'コーヒーを のむ',
              romaji: 'koohii o nomu',
            },
            example: {
              ruby: 'コーヒー 飲[の]む？ — うん、飲[の]む！',
              kana: 'コーヒー のむ？ — うん、のむ！',
              romaji: 'Koohii nomu? — Un, nomu!',
              tts: 'コーヒー のむ？うん、のむ！',
            },
            exampleTranslation: {
              en: 'Want some coffee? — Yeah, I’ll have some!',
              es: '¿Quieres café? — ¡Sí, claro!',
            },
            grammarTip: {
              en: 'In casual conversation, particles like を or は are often dropped when the meaning is clear, and questions use rising intonation without か.',
              es: 'En conversaciones informales, partículas como を o は suelen omitirse si el sentido queda claro, y las preguntas se hacen subiendo la entonación sin usar か.',
            },
          },
          {
            id: 'hs20-2',
            x: 73,
            y: 79,
            label: { en: 'Film Camera', es: 'Cámara analógica' },
            word: {
              ruby: 'カメラ',
              kana: 'カメラ',
              romaji: 'kamera',
            },
            example: {
              ruby: 'その カメラ、すてきだね！いつ 買[か]ったの？',
              kana: 'その カメラ、すてきだね！いつ かったの？',
              romaji: 'Sono kamera, suteki da ne! Itsu katta no?',
              tts: 'その カメラ、すてきだね！いつ かったの？',
            },
            exampleTranslation: {
              en: 'That camera is awesome! When did you buy it?',
              es: '¡Qué linda esa cámara! ¿Cuándo la compraste?',
            },
            grammarTip: {
              en: 'Plain past 買いました → 買った! Adding ね or よ softens plain-style statements so they sound warm and friendly.',
              es: 'El pasado en forma llana de 買いました es 買った. Agregar ね o よ suaviza la frase para que suene cálida y cercana.',
            },
          },
          {
            id: 'hs20-3',
            x: 62,
            y: 89,
            label: { en: 'Folded Tokyo Map', es: 'Mapa de Tokio' },
            word: {
              ruby: '地図[ちず]',
              kana: 'ちず',
              romaji: 'chizu',
            },
            example: {
              ruby: 'あした 横浜[よこはま]へ 行[い]く？地図[ちず] 持[も]ってる？',
              kana: 'あした よこはまへ いく？ちず もってる？',
              romaji: 'Ashita Yokohama e iku? Chizu motteru?',
              tts: 'あした よこはまへ いく？ちず もってる？',
            },
            exampleTranslation: {
              en: 'Going to Yokohama tomorrow? Do you have a map?',
              es: '¿Vas a Yokohama mañana? ¿Tienes un mapa?',
            },
            grammarTip: {
              en: 'In everyday casual speech, い in V-ている is often shortened to V-てる: 持っている → 持ってる!',
              es: 'En el habla cotidiana informal, la い de V-ている suele acortarse a V-てる: 持っている → 持ってる.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Kenji taps the map on the table and asks casually. Choose the natural casual reply:',
                es: 'Kenji señala el mapa en la mesa y te pregunta en confianza. Elige la respuesta informal natural:',
              },
              promptJp: {
                ruby: 'あした 暇[ひま]？ 横浜[よこはま]へ 行[い]かない？',
                kana: 'あした ひま？ よこはまへ いかない？',
                romaji: 'Ashita hima? Yokohama e ikanai?',
                tts: 'あした ひま？ よこはまへ いかない？',
              },
              options: [
                {
                  id: 'ch20-opt-1',
                  label: {
                    en: 'Yeah, let’s go! What time shall we meet?',
                    es: '¡Sí, voy! ¿A qué hora nos vemos?',
                  },
                  jp: {
                    ruby: 'うん、行[い]く！何時[なんじ]に 会[あ]う？',
                    kana: 'うん、いく！なんじに あう？',
                    romaji: 'Un, iku! Nanji ni au?',
                    tts: 'うん、いく！なんじに あう？',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Spot on! Casual うん pairs smoothly with plain verbs 行く and 会う.',
                    es: '¡Excelente! El informal うん combina perfecto con los verbos en forma llana 行く y 会う.',
                  },
                },
                {
                  id: 'ch20-opt-2',
                  label: {
                    en: 'Yeah, I will go (polite ます).',
                    es: 'Sí, iré (con ます cortés).',
                  },
                  jp: {
                    ruby: 'うん、行[い]きます。',
                    kana: 'うん、いきます。',
                    romaji: 'Un, ikimasu.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Watch the speech level! Mixing casual うん with polite 行きます sounds mismatched.',
                    es: '¡Cuida el registro! Mezclar el informal うん con el cortés 行きます no combina.',
                  },
                },
                {
                  id: 'ch20-opt-3',
                  label: {
                    en: 'No, I am free.',
                    es: 'No, estoy libre.',
                  },
                  jp: {
                    ruby: 'ううん、暇[ひま]だ。',
                    kana: 'ううん、ひまだ。',
                    romaji: 'Uun, hima da.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Careful! ううん means "no" (two u’s), which contradicts 暇だ ("I’m free")!',
                    es: '¡Ojo! ううん significa "no" (con doble u), así que contradice a 暇だ ("estoy libre").',
                  },
                },
              ],
              rewardStamp: {
                en: 'Casual Chat Pro Stamp',
                es: 'Sello · Experto en charla informal',
              },
            },
          },
          {
            id: 'hs20-4',
            x: 28,
            y: 42,
            label: { en: 'Rainy Arched Window', es: 'Ventana arqueada con lluvia' },
            word: {
              ruby: '雨[あめ]が 降[ふ]ってる',
              kana: 'あめが ふってる',
              romaji: 'ame ga futteru',
              tts: 'あめが ふってる',
            },
            example: {
              ruby: '外[そと]、まだ 雨[あめ]が 降[ふ]ってるね。どうしたの？',
              kana: 'そと、まだ あめが ふってるね。どうしたの？',
              romaji: 'Soto, mada ame ga futteru ne. Doushita no?',
              tts: 'そと、まだ あめが ふってるね。どうしたの？',
            },
            exampleTranslation: {
              en: 'It’s still raining outside, huh. What’s wrong?',
              es: 'Todavía está lloviendo afuera, ¿no? ¿Qué pasó?',
            },
            grammarTip: {
              en: 'どうしましたか becomes どうしたの？ in casual Japanese — warm and caring among friends.',
              es: 'どうしましたか pasa a ser どうしたの？ en japonés informal: suena cercano y atento entre amigos.',
            },
          },
        ],
        challenges: [
          {
            id: 'c20-1',
            chapter: 20,
            grammarTag: '普通形[ふつうけい] · ううん／まだ 〜ていない',
            npcLine: {
              ruby: 'あ、もう 7時[しちじ]だね。晩[ばん]ごはん、もう 食[た]べた？',
              kana: 'あ、もう しちじだね。ばんごはん、もう たべた？',
              romaji: 'A, mou shichiji da ne. Bangohan, mou tabeta?',
              tts: 'あ、もう しちじだね。ばんごはん、もう たべた？',
            },
            npcTranslation: {
              en: 'Oh, it’s already 7 o’clock. Have you eaten dinner yet?',
              es: 'Ah, ya son las 7. ¿Ya cenaste?',
            },
            prompt: {
              en: 'Answer Kenji casually: "No, I haven’t eaten yet."',
              es: 'Respóndele a Kenji en estilo informal: "No, todavía no cené."',
            },
            tiles: [
              {
                id: 'uun',
                jp: { ruby: 'ううん、', kana: 'ううん、', romaji: 'uun,' },
                role: 'expr',
                gloss: { en: 'no (uun)', es: 'no (uun)' },
              },
              {
                id: 'un',
                jp: { ruby: 'うん、', kana: 'うん、', romaji: 'un,' },
                role: 'expr',
                gloss: { en: 'yes (un)', es: 'sí (un)' },
              },
              {
                id: 'mada',
                jp: { ruby: 'まだ', kana: 'まだ', romaji: 'mada' },
                role: 'time',
                gloss: { en: 'not yet / still', es: 'todavía' },
              },
              {
                id: 'tabeteinai',
                jp: {
                  ruby: '食[た]べていない',
                  kana: 'たべていない',
                  romaji: 'tabete inai',
                },
                role: 'verb',
                gloss: { en: 'eat (tabete inai)', es: 'comer (tabete inai)' },
              },
              {
                id: 'tabemasendeshita',
                jp: {
                  ruby: '食[た]べませんでした',
                  kana: 'たべませんでした',
                  romaji: 'tabemasen deshita',
                },
                role: 'verb',
                gloss: { en: 'eat (tabemasen deshita)', es: 'comer (tabemasen deshita)' },
              },
              {
                id: 'tabenakatta',
                jp: {
                  ruby: '食[た]べなかった',
                  kana: 'たべなかった',
                  romaji: 'tabenakatta',
                },
                role: 'verb',
                gloss: { en: 'eat (tabenakatta)', es: 'comer (tabenakatta)' },
              },
            ],
            acceptedTileSequences: [['uun', 'mada', 'tabeteinai']],
            solution: {
              ruby: 'ううん、まだ 食[た]べていない。',
              kana: 'ううん、まだ たべていない。',
              romaji: 'Uun, mada tabete inai.',
              tts: 'ううん、まだ たべていない。',
            },
            extraAcceptedInputs: ['ううんまだ食べてない', 'ううんまだたべてない', 'uun mada tabetenai'],
            grammarNote: {
              en: 'In casual Japanese, いいえ becomes ううん (two beats: u-un), and まだ 食べていません ("haven’t eaten yet") shifts to plain まだ 食べていない.',
              es: 'En japonés informal, いいえ pasa a ser ううん (alargado), y まだ 食べていません ("todavía no comí") cambia a la forma llana まだ 食べていない.',
            },
            mistakeHints: [
              {
                triggerTileId: 'un',
                message: {
                  en: 'うん means "yes"! For casual "no", use ううん.',
                  es: 'うん significa "sí". Para decir "no" en estilo informal, usa ううん.',
                },
              },
              {
                triggerTileId: 'tabemasendeshita',
                message: {
                  en: '食べませんでした is polite style! Match Kenji’s casual tone with 食べていない.',
                  es: '食べませんでした es estilo cortés. Sigue el tono informal de Kenji con 食べていない.',
                },
              },
              {
                triggerTileId: 'tabenakatta',
                message: {
                  en: 'With まだ ("not yet"), Japanese uses the state 〜ていない (食べていない), not simple past 食べなかった.',
                  es: 'Con まだ ("todavía no"), en japonés se usa el estado 〜ていない (食べていない), no el pasado simple 食べなかった.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'じゃあ、この あと 一緒[いっしょ]に ラーメン 食[た]べに 行[い]く？',
                kana: 'じゃあ、この あと いっしょに ラーメン たべに いく？',
                romaji: 'Jaa, kono ato issho ni raamen tabe ni iku?',
                tts: 'じゃあ、この あと いっしょに ラーメン たべに いく？',
              },
              translation: {
                en: 'Then want to go get ramen together after this?',
                es: 'Entonces, ¿vamos a comer ramen juntos después de esto?',
              },
            },
          },
          {
            id: 'c20-2',
            chapter: 20,
            grammarTag: '普通形[ふつうけい] · 動詞[どうし]の質問[しつもん]',
            npcLine: {
              ruby: '来週[らいしゅう]の 日曜日[にちようび]、横浜[よこはま]へ 行[い]くよ。',
              kana: 'らいしゅうの にちようび、よこはまへ いくよ。',
              romaji: 'Raishuu no nichiyoubi, Yokohama e iku yo.',
              tts: 'らいしゅうの にちようび、よこはまへ いくよ。',
            },
            npcTranslation: {
              en: 'Next Sunday, I’m going to Yokohama.',
              es: 'El próximo domingo voy a Yokohama.',
            },
            prompt: {
              en: 'Ask Kenji casually: "Are you going by train?"',
              es: 'Pregúntale a Kenji en confianza: "¿Vas en tren?"',
            },
            tiles: [
              {
                id: 'densha',
                jp: { ruby: '電車[でんしゃ]', kana: 'でんしゃ', romaji: 'densha' },
                role: 'noun',
                gloss: { en: 'train', es: 'tren' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'iku-q',
                jp: { ruby: '行[い]く？', kana: 'いく？', romaji: 'iku?' },
                role: 'verb',
                gloss: { en: 'go (iku?)', es: 'ir (iku?)' },
              },
              {
                id: 'ikuka',
                jp: { ruby: '行[い]くか？', kana: 'いくか？', romaji: 'iku ka?' },
                role: 'verb',
                gloss: { en: 'go (iku ka?)', es: 'ir (iku ka?)' },
              },
              {
                id: 'ikimasuka',
                jp: { ruby: '行[い]きますか？', kana: 'いきますか？', romaji: 'ikimasu ka?' },
                role: 'verb',
                gloss: { en: 'go (ikimasu ka?)', es: 'ir (ikimasu ka?)' },
              },
            ],
            acceptedTileSequences: [['densha', 'de', 'iku-q']],
            solution: {
              ruby: '電車[でんしゃ]で 行[い]く？',
              kana: 'でんしゃで いく？',
              romaji: 'Densha de iku?',
              tts: 'でんしゃで いく？',
            },
            grammarNote: {
              en: 'Casual questions drop the particle か and simply raise the pitch at the end: 行きますか → 行く？ Adding か after a plain verb can sound abrupt or blunt.',
              es: 'Las preguntas informales omiten か y solo suben la entonación al final: 行きますか → 行く？ Agregar か después de un verbo en forma llana puede sonar brusco.',
            },
            mistakeHints: [
              {
                triggerTileId: 'ikuka',
                message: {
                  en: 'In friendly casual questions, drop か and use rising intonation: 行く？',
                  es: 'En preguntas informales entre amigos, omite か y sube la entonación: 行く？',
                },
              },
              {
                triggerTileId: 'ikimasuka',
                message: {
                  en: '行きますか is polite form! Switch to the plain dictionary form 行く？',
                  es: '行きますか es forma cortés. Cambia a la forma diccionario: 行く？',
                },
              },
              {
                triggerTileId: 'ni',
                message: {
                  en: 'Use means-of-transport particle で (電車で), not に!',
                  es: 'Usa la partícula de medio de transporte で (電車で), no に.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'うん、電車[でんしゃ]で 行[い]くよ。早[はや]くて 便利[べんり]だからね！',
                kana: 'うん、でんしゃで いくよ。はやくて べんりだからね！',
                romaji: 'Un, densha de iku yo. Hayakute benri dakara ne!',
                tts: 'うん、でんしゃで いくよ。はやくて べんりだからね！',
              },
              translation: {
                en: 'Yeah, I’m taking the train. It’s fast and convenient!',
                es: 'Sí, voy en tren. ¡Es rápido y práctico!',
              },
            },
          },
          {
            id: 'c20-3',
            chapter: 20,
            grammarTag: '普通形[ふつうけい] · な形容詞[けいようし]の質問[しつもん] (だ省略[しょうりゃく])',
            npcLine: {
              ruby: '今週[こんしゅう]は 仕事[しごと]が ちょっと 忙[いそが]しかったよ。',
              kana: 'こんしゅうは しごとが ちょっと いそがしかったよ。',
              romaji: 'Konshuu wa shigoto ga chotto isogashikatta yo.',
            },
            npcTranslation: {
              en: 'Work was a bit busy this week.',
              es: 'Esta semana el trabajo estuvo un poco agitado.',
            },
            prompt: {
              en: 'Ask Kenji casually: "Hey, are you free tomorrow afternoon?"',
              es: 'Pregúntale en confianza: "Oye, ¿estás libre mañana por la tarde?"',
            },
            tiles: [
              {
                id: 'nee',
                jp: { ruby: 'ねえ、', kana: 'ねえ、', romaji: 'nee,' },
                role: 'expr',
                gloss: { en: 'hey,', es: 'oye,' },
              },
              {
                id: 'ashitano',
                jp: { ruby: 'あしたの', kana: 'あしたの', romaji: 'ashita no' },
                role: 'time',
                gloss: { en: "tomorrow's", es: 'de mañana' },
              },
              {
                id: 'gogo',
                jp: { ruby: '午後[ごご]、', kana: 'ごご、', romaji: 'gogo,' },
                role: 'time',
                gloss: { en: 'afternoon,', es: 'tarde,' },
              },
              {
                id: 'hima-q',
                jp: { ruby: '暇[ひま]？', kana: 'ひま？', romaji: 'hima?' },
                role: 'adj',
                gloss: { en: 'free (hima?)', es: 'libre (hima?)' },
              },
              {
                id: 'himada-q',
                jp: { ruby: '暇[ひま]だ？', kana: 'ひまだ？', romaji: 'hima da?' },
                role: 'adj',
                gloss: { en: 'free (hima da?)', es: 'libre (hima da?)' },
              },
              {
                id: 'himadesuka',
                jp: { ruby: '暇[ひま]ですか？', kana: 'ひまですか？', romaji: 'hima desu ka?' },
                role: 'adj',
                gloss: { en: 'free (hima desu ka?)', es: 'libre (hima desu ka?)' },
              },
            ],
            acceptedTileSequences: [['nee', 'ashitano', 'gogo', 'hima-q']],
            solution: {
              ruby: 'ねえ、あしたの 午後[ごご]、暇[ひま]？',
              kana: 'ねえ、あしたの ごご、ひま？',
              romaji: 'Nee, ashita no gogo, hima?',
              tts: 'ねえ、あしたの ごご、ひま？',
            },
            grammarNote: {
              en: 'In casual questions with nouns or な-adjectives, ALWAYS drop BOTH だ and か: 暇ですか → 暇？ (never 暇だ？).',
              es: 'En preguntas informales con sustantivos o adjetivos -na, SIEMPRE se omiten tanto だ como か: 暇ですか → 暇？ (nunca 暇だ？).',
            },
            mistakeHints: [
              {
                triggerTileId: 'himada-q',
                message: {
                  en: 'Drop だ in casual questions with な-adjectives and nouns! Say 暇？, not 暇だ？.',
                  es: 'Omite だ en preguntas informales con adjetivos -na y sustantivos: di 暇？, no 暇だ？.',
                },
              },
              {
                triggerTileId: 'himadesuka',
                message: {
                  en: '暇ですか is polite style! Among friends, simply ask 暇？',
                  es: '暇ですか es estilo cortés. Entre amigos, pregunta simplemente 暇？',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'うん、あしたの 午後[ごご]は 暇[ひま]だよ！どこかへ 遊[あそ]びに 行[い]かない？',
                kana: 'うん、あしたの ごごは ひまだよ！どこかへ あそびに いかない？',
                romaji: 'Un, ashita no gogo wa hima da yo! Doko ka e asobi ni ikanai?',
                tts: 'うん、あしたの ごごは ひまだよ！どこかへ あそびに いかない？',
              },
              translation: {
                en: 'Yeah, I’m free tomorrow afternoon! Want to go hang out somewhere?',
                es: '¡Sí, mañana por la tarde estoy libre! ¿Vamos a pasear a algún lado?',
              },
            },
          },
          {
            id: 'c20-4',
            chapter: 20,
            grammarTag: '普通形[ふつうけい] · い形容詞[けいようし] + けど',
            npcLine: {
              ruby: '東京[とうきょう]の 生活[せいかつ]は どう？もう 慣[な]れた？',
              kana: 'とうきょうの せいかつは どう？もう なれた？',
              romaji: 'Toukyou no seikatsu wa dou? Mou nareta?',
              tts: 'とうきょうの せいかつは どう？もう なれた？',
            },
            npcTranslation: {
              en: 'How’s life in Tokyo? Have you gotten used to it?',
              es: '¿Qué tal la vida en Tokio? ¿Ya te acostumbraste?',
            },
            prompt: {
              en: 'Reply casually: "It’s busy, but it’s fun!"',
              es: 'Responde en estilo informal: "¡Es agitada, pero divertida!"',
            },
            tiles: [
              {
                id: 'isogashii',
                jp: { ruby: '忙[いそが]しい', kana: 'いそがしい', romaji: 'isogashii' },
                role: 'adj',
                gloss: { en: 'busy (isogashii)', es: 'ocupado / agitado (isogashii)' },
              },
              {
                id: 'isogashiidesu',
                jp: { ruby: '忙[いそが]しいです', kana: 'いそがしいです', romaji: 'isogashii desu' },
                role: 'adj',
                gloss: { en: 'busy (isogashii desu)', es: 'ocupado (isogashii desu)' },
              },
              {
                id: 'kedo',
                jp: { ruby: 'けど、', kana: 'けど、', romaji: 'kedo,' },
                role: 'particle',
                gloss: { en: 'but (casual)', es: 'pero (informal)' },
              },
              {
                id: 'tanoshii',
                jp: { ruby: '楽[たの]しい', kana: 'たのしい', romaji: 'tanoshii' },
                role: 'adj',
                gloss: { en: 'fun (tanoshii)', es: 'divertido (tanoshii)' },
              },
              {
                id: 'tanoshiida',
                jp: { ruby: '楽[たの]しいだ', kana: 'たのしいだ', romaji: 'tanoshii da' },
                role: 'adj',
                gloss: { en: 'fun (tanoshii da)', es: 'divertido (tanoshii da)' },
              },
              {
                id: 'yo',
                jp: { ruby: 'よ', kana: 'よ', romaji: 'yo' },
                role: 'particle',
                gloss: { en: 'sentence-ending (yo)', es: 'partícula final (yo)' },
              },
            ],
            acceptedTileSequences: [['isogashii', 'kedo', 'tanoshii', 'yo']],
            solution: {
              ruby: '忙[いそが]しいけど、楽[たの]しいよ。',
              kana: 'いそがしいけど、たのしいよ。',
              romaji: 'Isogashii kedo, tanoshii yo.',
            },
            grammarNote: {
              en: 'Plain い-adjectives simply drop です — NEVER add だ (楽しい, NOT 楽しいだ)! And casual けど connects contrasting ideas ("but").',
              es: 'Los adjetivos -i en forma llana simplemente omiten です: ¡NUNCA llevan だ (楽しい, NO 楽しいだ)! Y けど une ideas que contrastan ("pero").',
            },
            mistakeHints: [
              {
                triggerTileId: 'tanoshiida',
                message: {
                  en: 'Never attach だ to an い-adjective! Simply drop です: 楽しいよ.',
                  es: '¡Nunca agregues だ a un adjetivo -i! Solo omite です: 楽しいよ.',
                },
              },
              {
                triggerTileId: 'isogashiidesu',
                message: {
                  en: 'Keep both halves casual! Use plain 忙しい before けど.',
                  es: 'Mantén ambas partes en estilo informal: usa la forma llana 忙しい antes de けど.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'よかった！どんどん 日本語[にほんご]も 上手[じょうず]に なったね！',
                kana: 'よかった！どんどん にほんごも じょうずに なったね！',
                romaji: 'Yokatta! Dondon Nihongo mo jouzu ni natta ne!',
                tts: 'よかった！どんどん にほんごも じょうずに なったね！',
              },
              translation: {
                en: 'Awesome! Your Japanese has gotten so good too!',
                es: '¡Qué bueno! ¡Y tu japonés también mejoró muchísimo!',
              },
            },
          },
          {
            id: 'c20-5',
            chapter: 20,
            grammarTag: '普通形[ふつうけい] · な形容詞[けいようし]の過去[かこ] (だった)',
            npcLine: {
              ruby: '先月[せんげつ]、京都[きょうと]へ 行[い]った？お寺[てら]は どうだった？',
              kana: 'せんげつ、きょうとへ いった？おてらは どうだった？',
              romaji: 'Sengetsu, Kyouto e itta? Otera wa dou datta?',
              tts: 'せんげつ、きょうとへ いった？おてらは どうだった？',
            },
            npcTranslation: {
              en: 'Did you go to Kyoto last month? How were the temples?',
              es: '¿Fuiste a Kioto el mes pasado? ¿Qué tal estuvieron los templos?',
            },
            prompt: {
              en: 'Reply casually: "Yes, they were very quiet and beautiful!"',
              es: 'Responde en estilo informal: "¡Sí, eran muy tranquilos y hermosos!"',
            },
            tiles: [
              {
                id: 'un',
                jp: { ruby: 'うん、', kana: 'うん、', romaji: 'un,' },
                role: 'expr',
                gloss: { en: 'yes (un)', es: 'sí (un)' },
              },
              {
                id: 'uun',
                jp: { ruby: 'ううん、', kana: 'ううん、', romaji: 'uun,' },
                role: 'expr',
                gloss: { en: 'no (uun)', es: 'no (uun)' },
              },
              {
                id: 'totemo',
                jp: { ruby: 'とても', kana: 'とても', romaji: 'totemo' },
                role: 'expr',
                gloss: { en: 'very', es: 'muy' },
              },
              {
                id: 'shizukade',
                jp: { ruby: '静[しず]かで', kana: 'しずかで', romaji: 'shizuka de' },
                role: 'adj',
                gloss: { en: 'quiet and', es: 'tranquilos y' },
              },
              {
                id: 'kireidattayo',
                jp: { ruby: 'きれいだったよ', kana: 'きれいだったよ', romaji: 'kirei datta yo' },
                role: 'adj',
                gloss: { en: 'beautiful (datta yo)', es: 'hermosos (datta yo)' },
              },
              {
                id: 'kireideshita',
                jp: { ruby: 'きれいでした', kana: 'きれいでした', romaji: 'kirei deshita' },
                role: 'adj',
                gloss: { en: 'beautiful (deshita)', es: 'hermosos (deshita)' },
              },
            ],
            acceptedTileSequences: [['un', 'totemo', 'shizukade', 'kireidattayo']],
            solution: {
              ruby: 'うん、とても 静[しず]かで きれいだったよ。',
              kana: 'うん、とても しずかで きれいだったよ。',
              romaji: 'Un, totemo shizuka de kirei datta yo.',
            },
            grammarNote: {
              en: 'The plain past of な-adjectives and nouns changes でした → だった: きれいでした → きれいだったよ! Remember きれい is a な-adjective.',
              es: 'El pasado en forma llana de los adjetivos -na y sustantivos cambia でした por だった: きれいでした → きれいだったよ. Recuerda que きれい es un adjetivo -na.',
            },
            mistakeHints: [
              {
                triggerTileId: 'kireideshita',
                message: {
                  en: 'きれいでした is polite past! Use plain past きれいだったよ with friends.',
                  es: 'きれいでした es pasado cortés. Usa el pasado en forma llana きれいだったよ entre amigos.',
                },
              },
              {
                triggerTileId: 'uun',
                message: {
                  en: 'ううん means "no"! Use うん for casual "yes".',
                  es: 'ううん significa "no". Usa うん para decir "sí" en tono informal.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いいなあ！今度[こんど]、京都[きょうと]の 写真[しゃしん]も 見[み]せてね！',
                kana: 'いいなあ！こんど、きょうとの しゃしんも みせてね！',
                romaji: 'Ii naa! Kondo, Kyouto no shashin mo misete ne!',
                tts: 'いいなあ！こんど、きょうとの しゃしんも みせてね！',
              },
              translation: {
                en: 'Sounds amazing! Show me your Kyoto photos next time too!',
                es: '¡Qué bueno! ¡La próxima muéstrame también tus fotos de Kioto!',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act20-1': {
        jp: {
          ruby: 'きょうは たくさん 話[はな]して 楽[たの]しかったよ！気[き]を つけて 帰[かえ]ってね！',
          kana: 'きょうは たくさん はなして たのしかったよ！きを つけて かえってね！',
          romaji: 'Kyou wa takusan hanashite tanoshikatta yo! Ki o tsukete kaette ne!',
          tts: 'きょうは たくさん はなして たのしかったよ！きを つけて かえってね！',
        },
        tr: {
          en: 'It was so fun chatting tonight! Get home safely!',
          es: '¡Estuvo genial charlar tanto esta noche! ¡Vuelve con cuidado a casa!',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp20-1',
        formula: {
          en: 'V・いAdj・なAdj・N → 普通形[ふつうけい]',
          es: 'V・い-Adj.・な-Adj.・N → 普通形[ふつうけい]',
        },
        title: {
          en: 'Polite Style vs. Plain Style (普通形)',
          es: 'Estilo cortés vs. estilo informal (普通形)',
        },
        explanation: {
          en: 'Plain forms are used with close friends and family—and also inside advanced grammar patterns from Ch. 21 onward! Verbs use 辞書形 / ない / た / なかった; い-adjectives drop です; な-adjectives & nouns replace です with だ / じゃない / だった / じゃなかった.',
          es: 'La forma llana se usa con amigos y familia, ¡y también dentro de las estructuras más avanzadas a partir del Cap. 21! Verbos: forma diccionario / -nai / -ta / -nakatta; los adjetivos -i omiten です; los adjetivos -na y los sustantivos usan だ / じゃない / だった / じゃなかった.',
        },
        example: {
          ruby: '行[い]きます → 行[い]く ／ 高[たか]いです → 高[たか]い ／ 暇[ひま]です → 暇[ひま]だ',
          kana: 'いきます → いく ／ たかいです → たかい ／ ひまです → ひまだ',
          romaji: 'ikimasu → iku / takai desu → takai / hima desu → hima da',
          tts: 'いきます、いく。たかいです、たかい。ひまです、ひまだ。',
        },
        exampleTranslation: {
          en: 'go → iku / expensive → takai / free → hima da',
          es: 'ir → iku / caro → takai / libre → hima da',
        },
      },
      {
        id: 'gp20-2',
        formula: '普通形[ふつうけい]？（「か」「だ」の省略[しょうりゃく]）',
        title: {
          en: 'Casual Questions (Drop か and だ)',
          es: 'Preguntas informales (sin か ni だ)',
        },
        explanation: {
          en: 'To ask a casual question, omit か and raise your intonation at the end. For nouns and な-adjectives, omit だ as well (あした 暇？, not 暇だ？).',
          es: 'Para preguntar en estilo informal, omite か y sube la entonación al final. Con sustantivos y adjetivos -na, omite también だ (あした 暇？, nunca 暇だ？).',
        },
        example: {
          ruby: 'コーヒー 飲[の]む？ ／ あした 暇[ひま]？',
          kana: 'コーヒー のむ？ ／ あした ひま？',
          romaji: 'Koohii nomu? / Ashita hima?',
          tts: 'コーヒー のむ？あした ひま？',
        },
        exampleTranslation: {
          en: 'Want coffee? / Are you free tomorrow?',
          es: '¿Quieres café? / ¿Estás libre mañana?',
        },
      },
      {
        id: 'gp20-3',
        formula: 'うん ／ ううん ・ は／を の省略[しょうりゃく]',
        title: {
          en: 'Casual Yes/No & Dropping Particles',
          es: 'Sí/no informal y omisión de partículas',
        },
        explanation: {
          en: 'Use うん for "yes" and ううん for "no". In natural friend talk, obvious particles (は, を, へ) are often left out, and V-ている frequently shortens to V-てる.',
          es: 'Usa うん para "sí" y ううん para "no". En conversaciones informales, las partículas evidentes (は, を, へ) suelen omitirse, y V-ている a menudo se acorta a V-てる.',
        },
        example: {
          ruby: '晩[ばん]ごはん 食[た]べた？ — ううん、まだ 食[た]べていない。',
          kana: 'ばんごはん たべた？ — ううん、まだ たべていない。',
          romaji: 'Bangohan tabeta? — Uun, mada tabete inai.',
          tts: 'ばんごはん たべた？ううん、まだ たべていない。',
        },
        exampleTranslation: {
          en: 'Did you eat dinner? — No, I haven’t eaten yet.',
          es: '¿Ya cenaste? — No, todavía no cené.',
        },
      },
      {
        id: 'gp20-4',
        formula: '普通形[ふつうけい] + けど、〜',
        title: {
          en: 'Casual Contrast with けど ("but")',
          es: 'Contraste informal con けど ("pero")',
        },
        explanation: {
          en: 'In spoken Japanese, けど replaces polite が to connect contrasting clauses naturally ("is busy, but fun").',
          es: 'En el japonés hablado, けど reemplaza a が para unir ideas que contrastan con naturalidad ("es agitada, pero divertida").',
        },
        example: {
          ruby: '東京[とうきょう]の 生活[せいかつ]は 忙[いそが]しいけど、楽[たの]しいよ。',
          kana: 'とうきょうの せいかつは いそがしいけど、たのしいよ。',
          romaji: 'Toukyou no seikatsu wa isogashii kedo, tanoshii yo.',
        },
        exampleTranslation: {
          en: 'Life in Tokyo is busy, but it’s fun!',
          es: 'La vida en Tokio es agitada, ¡pero es divertida!',
        },
      },
    ],
    vocabList: [
      {
        id: 'v20-1',
        jp: { ruby: '要[い]ります', kana: 'いります', romaji: 'irimasu' },
        meaning: { en: 'to need / require', es: 'necesitar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v20-2',
        jp: { ruby: '調[しら]べます', kana: 'しらべます', romaji: 'shirabemasu' },
        meaning: { en: 'to check / look up / investigate', es: 'averiguar / buscar información / investigar' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v20-3',
        jp: { ruby: '修理[しゅうり]します', kana: 'しゅうりします', romaji: 'shuuri shimasu' },
        meaning: { en: 'to repair / fix', es: 'reparar / arreglar' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v20-4',
        jp: { ruby: '僕[ぼく]', kana: 'ぼく', romaji: 'boku' },
        meaning: { en: 'I (casual male pronoun)', es: 'yo (informal masculino)' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v20-5',
        jp: { ruby: '君[きみ]', kana: 'きみ', romaji: 'kimi' },
        meaning: { en: 'you (casual)', es: 'tú (informal)' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v20-6',
        jp: { ruby: '〜くん', kana: '〜くん', romaji: '~kun' },
        meaning: { en: 'friendly suffix for boys / male peers', es: 'sufijo cercano (para amigos / chicos)' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
      {
        id: 'v20-7',
        jp: { ruby: 'うん', kana: 'うん', romaji: 'un' },
        meaning: { en: 'yes / yeah (casual)', es: 'sí / ajá (informal)' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
      {
        id: 'v20-8',
        jp: { ruby: 'ううん', kana: 'ううん', romaji: 'uun' },
        meaning: { en: 'no / nope (casual)', es: 'no (informal)' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
      {
        id: 'v20-9',
        jp: { ruby: '物価[ぶっか]', kana: 'ぶっか', romaji: 'bukka' },
        meaning: { en: 'prices / cost of living', es: 'precios / costo de vida' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v20-10',
        jp: { ruby: '着物[きもの]', kana: 'きもの', romaji: 'kimono', tts: 'きもの' },
        meaning: { en: 'kimono', es: 'kimono' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v20-11',
        jp: { ruby: 'ビザ', kana: 'ビザ', romaji: 'biza' },
        meaning: { en: 'visa', es: 'visa' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v20-12',
        jp: { ruby: '初[はじ]め', kana: 'はじめ', romaji: 'hajime' },
        meaning: { en: 'the beginning', es: 'el comienzo / principio' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v20-13',
        jp: { ruby: '終[お]わり', kana: 'おわり', romaji: 'owari' },
        meaning: { en: 'the end', es: 'el final' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v20-14',
        jp: { ruby: 'どうしたの', kana: 'どうしたの', romaji: 'doushita no' },
        meaning: { en: 'what’s wrong? / what happened? (casual)', es: '¿qué pasó? / ¿qué te pasa? (informal)' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
    ],
    completeTitle: {
      en: 'Chapter 20 Clear · Plain Style Unlocked!',
      es: '¡Capítulo 20 completado · Estilo informal dominado!',
    },
    completeBody: {
      en: 'You can now switch naturally between polite and casual Japanese—and plain forms unlock every remaining chapter of Minna no Nihongo I!',
      es: 'Ya puedes alternar con naturalidad entre el japonés cortés y el informal, ¡y la forma llana te abre la puerta a todos los capítulos finales de Minna no Nihongo I!',
    },
  },

  // =========================================================================
  // CHAPTER 21 — Opinions, Quotes & Confirmation (と思います・と言います・でしょう？)
  // =========================================================================
  {
    id: 21,
    unit: 'u5',
    title: {
      en: 'Ch. 21 · Opinions, Quotes & Confirmation',
      es: 'Cap. 21 · Opiniones, citas y confirmación',
    },
    grammarSummary: {
      en: 'Express opinions and guesses with 普通形 と 思います, quote speech with 〜と 言います, confirm with でしょう？, and introduce topics with 〜について.',
      es: 'Expresa opiniones y suposiciones con 普通形 と 思います, cita lo que dijo alguien con 〜と 言います, pide confirmación con でしょう？ e introduce temas con 〜について.',
    },
    keyPattern: '普通形[ふつうけい] と 思[おも]います・と言[い]います・でしょう？',
    sceneTint: 'rain',
    acts: [
      {
        id: 'act21-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：雨[あめ]の オフィスで 意見交換[いけんこうかん]',
          kana: 'だいいちまく：あめの オフィスで いけんこうかん',
          romaji: 'Dai-ichimaku: Ame no ofisu de iken koukan',
          tts: 'だいいちまく、あめの オフィスで いけんこうかん',
        },
        title: {
          en: 'Act 1 · Sharing Opinions at the Rainy Office',
          es: 'Acto 1 · Compartiendo opiniones en la oficina en un día de lluvia',
        },
        timeOfDay: { en: 'Thursday · 3:00 PM', es: 'Jueves · 15:00' },
        location: { en: 'Marunouchi Office · 2F', es: 'Oficina en Marunouchi · Piso 2' },
        characterId: 'haruka',
        backgroundUrl: '/art/scene-office-rain.jpg',
        introLine: {
          ruby: 'ちょっと 休[やす]みましょうか。お茶[ちゃ]でも 飲[の]みませんか。きょうは いろいろな ことについて 話[はな]しましょう！',
          kana: 'ちょっと やすみましょうか。おちゃでも のみませんか。きょうは いろいろな ことについて はなしましょう！',
          romaji:
            'Chotto yasumimashou ka. Ocha demo nomimasen ka. Kyou wa iroiro na koto ni tsuite hanashimashou!',
          tts: 'ちょっと やすみましょうか。おちゃでも のみませんか。きょうは いろいろな ことについて はなしましょう！',
        },
        introTranslation: {
          en: 'Shall we take a little break? How about having some tea or something? Let’s talk about all kinds of topics today!',
          es: '¿Tomamos un pequeño descanso? ¿Quieres un té o algo así? ¡Hoy conversemos sobre varios temas!',
        },
        stampTitle: {
          en: 'Office Opinion Stamp',
          es: 'Sello · Opiniones en la oficina',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard 21 · Afternoon Tea & Opinions',
            es: 'Postal 21 · Té de la tarde y opiniones',
          },
          jp: {
            ruby: '午後[ごご]、オフィスで はるかさんと 東京[とうきょう]の 生活[せいかつ]について 話[はな]しました。東京[とうきょう]は とても 便利[べんり]だと 思[おも]います。みかさんは 来週[らいしゅう] 京都[きょうと]へ 行[い]くと 言[い]いました。',
            kana: 'ごご、オフィスで はるかさんと とうきょうの せいかつについて はなしました。とうきょうは とても べんりだと おもいます。みかさんは らいしゅう きょうとへ いくと いいました。',
            romaji:
              'Gogo, ofisu de Haruka-san to Toukyou no seikatsu ni tsuite hanashimashita. Toukyou wa totemo benri da to omoimasu. Mika-san wa raishuu Kyouto e iku to iimashita.',
            tts: 'ごご、オフィスで はるかさんと とうきょうの せいかつについて はなしました。とうきょうは とても べんりだと おもいます。みかさんは らいしゅう きょうとへ いくと いいました。',
          },
          translation: {
            en: 'In the afternoon I talked with Haruka at the office about life in Tokyo. I think Tokyo is very convenient. Mika said she is going to Kyoto next week.',
            es: 'Por la tarde conversé con Haruka en la oficina sobre la vida en Tokio. Creo que Tokio es muy práctico. Mika dijo que la semana que viene irá a Kioto.',
          },
        },
        hotspots: [
          {
            id: 'hs21-1',
            x: 16,
            y: 48,
            label: { en: 'Rainy Office Window', es: 'Ventana bajo la lluvia' },
            word: {
              ruby: '天気[てんき]',
              kana: 'てんき',
              romaji: 'tenki',
            },
            example: {
              ruby: 'あしたも 雨[あめ]が 降[ふ]ると 思[おも]います。',
              kana: 'あしたも あめが ふると おもいます。',
              romaji: 'Ashita mo ame ga furu to omoimasu.',
              tts: 'あしたも あめが ふると おもいます。',
            },
            exampleTranslation: {
              en: 'I think it will rain tomorrow too.',
              es: 'Creo que mañana también va a llover.',
            },
            grammarTip: {
              en: 'Always place the PLAIN form before と 思います (降る と 思います, never 降ります と 思います).',
              es: 'Coloca siempre la forma LLANA antes de と 思います (降る と 思います, nunca 降ります と 思います).',
            },
          },
          {
            id: 'hs21-2',
            x: 38,
            y: 63,
            label: { en: 'Office Copier', es: 'Fotocopiadora' },
            word: {
              ruby: '便利[べんり]だと 言[い]いました',
              kana: 'べんりだと いいました',
              romaji: 'benri da to iimashita',
            },
            example: {
              ruby: '部長[ぶちょう]は この コピー機[き]が とても 便利[べんり]だと 言[い]いました。',
              kana: 'ぶちょうは この コピーきが とても べんりだと いいました。',
              romaji: 'Buchou wa kono kopiiki ga totemo benri da to iimashita.',
              tts: 'ぶちょうは この コピーきが とても べんりだと いいました。',
            },
            exampleTranslation: {
              en: 'The department manager said this copier is very convenient.',
              es: 'El jefe de departamento dijo que esta fotocopiadora es muy práctica.',
            },
            grammarTip: {
              en: 'Indirect quotes use plain form + と 言いました. Remember な-adjectives and nouns keep だ before と!',
              es: 'Las citas indirectas con と usan forma llana + と 言いました. Recuerda que los adjetivos -na y los sustantivos mantienen だ antes de と.',
            },
          },
          {
            id: 'hs21-3',
            x: 73,
            y: 38,
            label: { en: 'Wall Schedule Calendar', es: 'Calendario de pared' },
            word: {
              ruby: '会議[かいぎ]が あります',
              kana: 'かいぎが あります',
              romaji: 'kaigi ga arimasu',
            },
            example: {
              ruby: '来週[らいしゅう]、大阪[おおさか]で 大切[たいせつ]な 会議[かいぎ]が あります。',
              kana: 'らいしゅう、おおさかで たいせつな かいぎが あります。',
              romaji: 'Raishuu, Oosaka de taisetsu na kaigi ga arimasu.',
              tts: 'らいしゅう、おおさかで たいせつな かいぎが あります。',
            },
            exampleTranslation: {
              en: 'Next week there is an important meeting held in Osaka.',
              es: 'La semana que viene hay una reunión importante en Osaka.',
            },
            grammarTip: {
              en: 'When あります means an event is held (meeting, festival, concert), mark the venue with で (大阪で 会議が あります)!',
              es: 'Cuando あります indica que se realiza un evento (reunión, festival, concierto), marca el lugar con で (大阪で 会議が あります).',
            },
          },
          {
            id: 'hs21-4',
            x: 87,
            y: 77,
            label: { en: 'Steaming Green Tea', es: 'Té verde humeante' },
            word: {
              ruby: 'お茶[ちゃ]でも',
              kana: 'おちゃでも',
              romaji: 'ocha demo',
            },
            example: {
              ruby: 'ちょっと 疲[つか]れましたね。お茶[ちゃ]でも 飲[の]みませんか。',
              kana: 'ちょっと つかれましたね。おちゃでも のみませんか。',
              romaji: 'Chotto tsukaremashita ne. Ocha demo nomimasen ka.',
              tts: 'ちょっと つかれましたね。おちゃでも のみませんか。',
            },
            exampleTranslation: {
              en: 'We’re a bit tired, aren’t we? How about some tea or something?',
              es: 'Estamos un poco cansados, ¿no? ¿Tomamos un té o algo así?',
            },
            grammarTip: {
              en: 'Noun + でも in invitations gently offers one example ("tea or something") without sounding pushy.',
              es: 'Sustantivo + でも en invitaciones propone un ejemplo con suavidad ("un té o algo así") sin presionar.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Haruka points to the warm teacup and invites you. What nuance does でも add here?',
                es: 'Haruka señala la taza de té caliente y te invita. ¿Qué matiz agrega でも aquí?',
              },
              promptJp: {
                ruby: 'ちょっと 休[やす]みましょう。お茶[ちゃ]でも 飲[の]みませんか。',
                kana: 'ちょっと やすみましょう。おちゃでも のみませんか。',
                romaji: 'Chotto yasumimashou. Ocha demo nomimasen ka.',
                tts: 'ちょっと やすみましょう。おちゃでも のみませんか。',
              },
              options: [
                {
                  id: 'ch21-opt-1',
                  label: {
                    en: 'Soft suggestion: "tea or something"',
                    es: 'Sugerencia suave: "un té o algo así"',
                  },
                  jp: {
                    ruby: 'お茶[ちゃ]でも 飲[の]みませんか',
                    kana: 'おちゃでも のみませんか',
                    romaji: 'ocha demo nomimasen ka',
                    tts: 'おちゃでも のみませんか',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Exactly right! N + でも politely gives a light example when making suggestions.',
                    es: '¡Exacto! Sustantivo + でも da un ejemplo suave y amable al hacer una sugerencia.',
                  },
                },
                {
                  id: 'ch21-opt-2',
                  label: {
                    en: 'Strict limit: "only tea, nothing else"',
                    es: 'Límite estricto: "solo té y nada más"',
                  },
                  jp: {
                    ruby: 'お茶[ちゃ]だけ',
                    kana: 'おちゃだけ',
                    romaji: 'ocha dake',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'That would be だけ ("only"). でも keeps the invitation relaxed and open!',
                    es: 'Eso sería だけ ("solamente"). En cambio, でも mantiene la invitación relajada y abierta.',
                  },
                },
                {
                  id: 'ch21-opt-3',
                  label: {
                    en: 'Tool or method: "using tea"',
                    es: 'Herramienta o medio: "usando té"',
                  },
                  jp: {
                    ruby: 'お茶[ちゃ]で',
                    kana: 'おちゃで',
                    romaji: 'ocha de',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'で alone marks a tool/means, while でも in invitations means "something like ~"!',
                    es: 'で solo marca un medio o herramienta, mientras que でも en invitaciones significa "algo como ~".',
                  },
                },
              ],
              rewardStamp: {
                en: 'Tea Break Diplomat Stamp',
                es: 'Sello · Pausa para el té',
              },
            },
          },
        ],
        challenges: [
          {
            id: 'c21-1',
            chapter: 21,
            grammarTag: '普通形[ふつうけい] と 思[おも]います · 推量[すいりょう]',
            npcLine: {
              ruby: 'きょうは ずっと 雨[あめ]ですね。あしたの 天気[てんき]は どうですか。',
              kana: 'きょうは ずっと あめですね。あしたの てんきは どうですか。',
              romaji: 'Kyou wa zutto ame desu ne. Ashita no tenki wa dou desu ka.',
              tts: 'きょうは ずっと あめですね。あしたの てんきは どうですか。',
            },
            npcTranslation: {
              en: 'It has been raining all day today. What do you think tomorrow’s weather will be?',
              es: 'Hoy estuvo lloviendo todo el día. ¿Cómo crees que estará el clima mañana?',
            },
            prompt: {
              en: 'Share your guess: "I think it will rain tomorrow too."',
              es: 'Comparte tu suposición: "Creo que mañana también va a llover."',
            },
            tiles: [
              {
                id: 'ashitamo',
                jp: { ruby: 'あしたも', kana: 'あしたも', romaji: 'ashita mo' },
                role: 'time',
                gloss: { en: 'tomorrow too', es: 'mañana también' },
              },
              {
                id: 'ame',
                jp: { ruby: '雨[あめ]', kana: 'あめ', romaji: 'ame', tts: 'あめ' },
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
                id: 'furu',
                jp: { ruby: '降[ふ]る', kana: 'ふる', romaji: 'furu', tts: 'ふる' },
                role: 'verb',
                gloss: { en: 'fall / rain (furu)', es: 'llover (furu)' },
              },
              {
                id: 'furimasu',
                jp: { ruby: '降[ふ]ります', kana: 'ふります', romaji: 'furimasu', tts: 'ふります' },
                role: 'verb',
                gloss: { en: 'fall / rain (furimasu)', es: 'llover (furimasu)' },
              },
              {
                id: 'toomoimasu',
                jp: { ruby: 'と 思[おも]います', kana: 'と おもいます', romaji: 'to omoimasu' },
                role: 'desire',
                gloss: { en: 'I think that', es: 'creo que' },
              },
            ],
            acceptedTileSequences: [['ashitamo', 'ame', 'ga', 'furu', 'toomoimasu']],
            solution: {
              ruby: 'あしたも 雨[あめ]が 降[ふ]ると 思[おも]います。',
              kana: 'あしたも あめが ふると おもいます。',
              romaji: 'Ashita mo ame ga furu to omoimasu.',
              tts: 'あしたも あめが ふると おもいます。',
            },
            grammarNote: {
              en: 'Use [Plain Form] + と 思います to express a guess or opinion ("I think..."). Never use polite ます before と 思います!',
              es: 'Usa [forma llana] + と 思います para expresar una suposición u opinión ("Creo que..."). ¡Nunca pongas ます antes de と 思います!',
            },
            mistakeHints: [
              {
                triggerTileId: 'furimasu',
                message: {
                  en: 'Before と 思います, always switch the verb to plain form: 降ります → 降ると 思います!',
                  es: 'Antes de と 思います, pasa siempre el verbo a forma llana: 降ります → 降ると 思います.',
                },
              },
              {
                triggerTileId: 'o',
                message: {
                  en: 'Weather subjects always take particle が: 雨が 降る!',
                  es: 'Los fenómenos del clima siempre llevan la partícula が: 雨が 降る.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですか。じゃあ、あしたも 傘[かさ]を 持[も]って 来[き]ますね！',
                kana: 'そうですか。じゃあ、あしたも かさを もって きますね！',
                romaji: 'Sou desu ka. Jaa, ashita mo kasa o motte kimasu ne!',
                tts: 'そうですか。じゃあ、あしたも かさを もって きますね！',
              },
              translation: {
                en: 'I see. Then I’ll bring my umbrella tomorrow too!',
                es: 'Entiendo. ¡Entonces mañana también voy a traer mi paraguas!',
              },
            },
          },
          {
            id: 'c21-2',
            chapter: 21,
            grammarTag: 'な形容詞[けいようし] だ + と 思[おも]います',
            npcLine: {
              ruby: '東京[とうきょう]の 生活[せいかつ]について どう 思[おも]いますか。',
              kana: 'とうきょうの せいかつについて どう おもいますか。',
              romaji: 'Toukyou no seikatsu ni tsuite dou omoimasu ka.',
              tts: 'とうきょうの せいかつについて どう おもいますか。',
            },
            npcTranslation: {
              en: 'What do you think about life in Tokyo?',
              es: '¿Qué opinas sobre la vida en Tokio?',
            },
            prompt: {
              en: 'Give your opinion: "I think Tokyo is very convenient."',
              es: 'Da tu opinión: "Creo que Tokio es muy práctico."',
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
                id: 'totemo',
                jp: { ruby: 'とても', kana: 'とても', romaji: 'totemo' },
                role: 'expr',
                gloss: { en: 'very', es: 'muy' },
              },
              {
                id: 'benrida',
                jp: { ruby: '便利[べんり]だ', kana: 'べんりだ', romaji: 'benri da' },
                role: 'adj',
                gloss: { en: 'convenient (benri da)', es: 'práctico (benri da)' },
              },
              {
                id: 'benri',
                jp: { ruby: '便利[べんり]', kana: 'べんり', romaji: 'benri' },
                role: 'adj',
                gloss: { en: 'convenient (benri)', es: 'práctico (benri)' },
              },
              {
                id: 'benridesu',
                jp: { ruby: '便利[べんり]です', kana: 'べんりです', romaji: 'benri desu' },
                role: 'adj',
                gloss: { en: 'convenient (benri desu)', es: 'práctico (benri desu)' },
              },
              {
                id: 'toomoimasu',
                jp: { ruby: 'と 思[おも]います', kana: 'と おもいます', romaji: 'to omoimasu' },
                role: 'desire',
                gloss: { en: 'I think that', es: 'creo que' },
              },
            ],
            acceptedTileSequences: [['toukyou', 'wa', 'totemo', 'benrida', 'toomoimasu']],
            solution: {
              ruby: '東京[とうきょう]は とても 便利[べんり]だと 思[おも]います。',
              kana: 'とうきょうは とても べんりだと おもいます。',
              romaji: 'Toukyou wa totemo benri da to omoimasu.',
            },
            grammarNote: {
              en: 'Nouns and な-adjectives MUST keep だ before と 思います: 便利だと 思います (NOT 便利と 思います, NOT 便利ですと 思います).',
              es: 'Los sustantivos y los adjetivos -na DEBEN llevar だ antes de と 思います: 便利だと 思います (nunca 便利と 思います ni 便利ですと 思います).',
            },
            mistakeHints: [
              {
                triggerTileId: 'benri',
                message: {
                  en: 'Don’t forget だ! With な-adjectives and nouns, keep だ before と 思います: 便利だと 思います.',
                  es: '¡No olvides だ! Con adjetivos -na y sustantivos, conserva だ antes de と 思います: 便利だと 思います.',
                },
              },
              {
                triggerTileId: 'benridesu',
                message: {
                  en: 'Replace polite です with plain だ before と 思います: 便利だと 思います!',
                  es: 'Cambia el cortés です por la forma llana だ antes de と 思います: 便利だと 思います.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わたしも そう 思[おも]います！電車[でんしゃ]が とても 便利[べんり]ですからね。',
                kana: 'わたしも そう おもいます！でんしゃが とても べんりですからね。',
                romaji: 'Watashi mo sou omoimasu! Densha ga totemo benri desu kara ne.',
                tts: 'わたしも そう おもいます！でんしゃが とても べんりですからね。',
              },
              translation: {
                en: 'I think so too! The trains are so convenient.',
                es: '¡Yo también pienso lo mismo! Los trenes son súper prácticos.',
              },
            },
          },
          {
            id: 'c21-3',
            chapter: 21,
            grammarTag: '〜ない と 思[おも]います · 否定[ひてい]の推量[すいりょう]',
            npcLine: {
              ruby: 'けんじさんは きょう オフィスへ 来[き]ますか。',
              kana: 'けんじさんは きょう オフィスへ きますか。',
              romaji: 'Kenji-san wa kyou ofisu e kimasu ka.',
              tts: 'けんじさんは きょう オフィスへ きますか。',
            },
            npcTranslation: {
              en: 'Is Kenji coming to the office today?',
              es: '¿Kenji viene hoy a la oficina?',
            },
            prompt: {
              en: 'Say: "I don’t think Kenji will come today."',
              es: 'Di: "No creo que Kenji venga hoy."',
            },
            tiles: [
              {
                id: 'kenjisanwa',
                jp: { ruby: 'けんじさんは', kana: 'けんじさんは', romaji: 'Kenji-san wa' },
                role: 'noun',
                gloss: { en: 'Kenji (topic)', es: 'Kenji (tema)' },
              },
              {
                id: 'kyou',
                jp: { ruby: 'きょう', kana: 'きょう', romaji: 'kyou' },
                role: 'time',
                gloss: { en: 'today', es: 'hoy' },
              },
              {
                id: 'konai',
                jp: { ruby: '来[こ]ない', kana: 'こない', romaji: 'konai', tts: 'こない' },
                role: 'verb',
                gloss: { en: 'come (konai)', es: 'venir (konai)' },
              },
              {
                id: 'kinai',
                jp: { ruby: '来[き]ない', kana: 'きない', romaji: 'kinai', tts: 'きない' },
                role: 'verb',
                gloss: { en: 'come (kinai)', es: 'venir (kinai)' },
              },
              {
                id: 'toomoimasu',
                jp: { ruby: 'と 思[おも]います', kana: 'と おもいます', romaji: 'to omoimasu' },
                role: 'desire',
                gloss: { en: 'think (to omoimasu)', es: 'creer (to omoimasu)' },
              },
              {
                id: 'toomoimasen',
                jp: { ruby: 'と 思[おも]いません', kana: 'と おもいません', romaji: 'to omoimasen' },
                role: 'desire',
                gloss: { en: 'think (to omoimasen)', es: 'creer (to omoimasen)' },
              },
            ],
            acceptedTileSequences: [['kenjisanwa', 'kyou', 'konai', 'toomoimasu']],
            solution: {
              ruby: 'けんじさんは きょう 来[こ]ないと 思[おも]います。',
              kana: 'けんじさんは きょう こないと おもいます。',
              romaji: 'Kenji-san wa kyou konai to omoimasu.',
              tts: 'けんじさんは きょう こないと おもいます。',
            },
            grammarNote: {
              en: 'In Japanese, "I don’t think X" negates the INSIDE clause, not 思います: [X-ない] + と 思います! Also watch Group III irregular 来ます → 来ない (こない).',
              es: 'En japonés, "no creo que X" niega la cláusula INTERNA, no 思います: [forma -nai] + と 思います. ¡Y ojo con el irregular 来ます → 来ない (こない)!',
            },
            mistakeHints: [
              {
                triggerTileId: 'toomoimasen',
                message: {
                  en: 'Negate the verb BEFORE と, keeping と 思います affirmative: 来ないと 思います!',
                  es: 'Niega el verbo ANTES de と y deja と 思います en afirmativo: 来ないと 思います.',
                },
              },
              {
                triggerTileId: 'kinai',
                message: {
                  en: 'Watch the irregular Group III verb 来ます! Its ない-form is read こない (来ない), never きない.',
                  es: '¡Ojo con el verbo irregular 来ます! Su forma -nai se lee こない (来ない), nunca きない.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わかりました。じゃあ、あとで メールを 送[おく]りますね。',
                kana: 'わかりました。じゃあ、あとで メールを おくりますね。',
                romaji: 'Wakarimashita. Jaa, ato de meeru o okurimasu ne.',
              },
              translation: {
                en: 'Got it. Then I’ll send him an email later.',
                es: 'Entendido. Entonces le mando un correo más tarde.',
              },
            },
          },
          {
            id: 'c21-4',
            chapter: 21,
            grammarTag: '普通形[ふつうけい] と 言[い]いました · 間接引用[かんせついんよう]',
            npcLine: {
              ruby: 'さっき みかさんから 電話[でんわ]が ありましたね。何[なん]と 言[い]いましたか。',
              kana: 'さっき みかさんから でんわが ありましたね。なんと いいましたか。',
              romaji: 'Sakki Mika-san kara denwa ga arimashita ne. Nan to iimashita ka.',
              tts: 'さっき みかさんから でんわが ありましたね。なんと いいましたか。',
            },
            npcTranslation: {
              en: 'Mika called just now, didn’t she? What did she say?',
              es: 'Recién llamó Mika, ¿verdad? ¿Qué dijo?',
            },
            prompt: {
              en: 'Report what Mika said: "Mika said she will go to Kyoto next week."',
              es: 'Cuenta lo que dijo Mika: "Mika dijo que la semana que viene irá a Kioto."',
            },
            tiles: [
              {
                id: 'mikasanwa',
                jp: { ruby: 'みかさんは', kana: 'みかさんは', romaji: 'Mika-san wa' },
                role: 'noun',
                gloss: { en: 'Mika (topic)', es: 'Mika (tema)' },
              },
              {
                id: 'raishuu',
                jp: { ruby: '来週[らいしゅう]', kana: 'らいしゅう', romaji: 'raishuu' },
                role: 'time',
                gloss: { en: 'next week', es: 'la próxima semana' },
              },
              {
                id: 'kyoutoe',
                jp: { ruby: '京都[きょうと]へ', kana: 'きょうとへ', romaji: 'Kyouto e' },
                role: 'noun',
                gloss: { en: 'to Kyoto', es: 'a Kioto' },
              },
              {
                id: 'iku',
                jp: { ruby: '行[い]く', kana: 'いく', romaji: 'iku' },
                role: 'verb',
                gloss: { en: 'go (iku)', es: 'ir (iku)' },
              },
              {
                id: 'ikimasu',
                jp: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
                role: 'verb',
                gloss: { en: 'go (ikimasu)', es: 'ir (ikimasu)' },
              },
              {
                id: 'toiimashita',
                jp: { ruby: 'と 言[い]いました', kana: 'と いいました', romaji: 'to iimashita' },
                role: 'verb',
                gloss: { en: 'said that', es: 'dijo que' },
              },
              {
                id: 'toomoimashita',
                jp: { ruby: 'と 思[おも]いました', kana: 'と おもいました', romaji: 'to omoimashita' },
                role: 'desire',
                gloss: { en: 'thought that', es: 'pensó que' },
              },
            ],
            acceptedTileSequences: [['mikasanwa', 'raishuu', 'kyoutoe', 'iku', 'toiimashita']],
            solution: {
              ruby: 'みかさんは 来週[らいしゅう] 京都[きょうと]へ 行[い]くと 言[い]いました。',
              kana: 'みかさんは らいしゅう きょうとへ いくと いいました。',
              romaji: 'Mika-san wa raishuu Kyouto e iku to iimashita.',
            },
            grammarNote: {
              en: 'Report what someone said with [Plain Form] + と 言いました ("said that..."). Direct quotes keep 「...」, while indirect quotes use plain form!',
              es: 'Cuenta lo que alguien dijo con [forma llana] + と 言いました ("dijo que..."). Las citas directas usan 「...», y las indirectas van en forma llana.',
            },
            mistakeHints: [
              {
                triggerTileId: 'ikimasu',
                message: {
                  en: 'For an indirect quote without quotation marks, use plain form 行くと 言いました!',
                  es: 'En una cita indirecta (sin comillas), usa la forma llana: 行くと 言いました.',
                },
              },
              {
                triggerTileId: 'toomoimashita',
                message: {
                  en: '思いました means "thought". To report what Mika SAID, use 言いました!',
                  es: '思いました significa "pensó". Para contar lo que Mika DIJO, usa 言いました.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、いいですね！すてきな 写真[しゃしん]を たくさん 撮[と]るでしょうね！',
                kana: 'わあ、いいですね！すてきな しゃしんを たくさん とるでしょうね！',
                romaji: 'Waa, ii desu ne! Suteki na shashin o takusan toru deshou ne!',
              },
              translation: {
                en: 'Oh, how nice! I bet she’ll take lots of lovely photos!',
                es: '¡Qué genial! Seguro va a sacar muchísimas fotos preciosas.',
              },
            },
          },
          {
            id: 'c21-5',
            chapter: 21,
            grammarTag: '普通形[ふつうけい] でしょう？ · 確認[かくにん]',
            npcLine: {
              ruby: 'やっと 金曜日[きんようび]が 終[お]わりますね！',
              kana: 'やっと きんようびが おわりますね！',
              romaji: 'Yatto kinyoubi ga owarimasu ne!',
            },
            npcTranslation: {
              en: 'Friday is finally wrapping up!',
              es: '¡Por fin está terminando el viernes!',
            },
            prompt: {
              en: 'Confirm warmly with Haruka: "Haruka, tomorrow is your day off, right?"',
              es: 'Confirma con Haruka: "Haruka, mañana tienes el día libre, ¿verdad?"',
            },
            tiles: [
              {
                id: 'harukasan',
                jp: { ruby: 'はるかさん、', kana: 'はるかさん、', romaji: 'Haruka-san,' },
                role: 'noun',
                gloss: { en: 'Haruka,', es: 'Haruka,' },
              },
              {
                id: 'ashitawa',
                jp: { ruby: 'あしたは', kana: 'あしたは', romaji: 'ashita wa' },
                role: 'time',
                gloss: { en: 'tomorrow (topic)', es: 'mañana (tema)' },
              },
              {
                id: 'yasumi',
                jp: { ruby: '休[やす]み', kana: 'やすみ', romaji: 'yasumi' },
                role: 'noun',
                gloss: { en: 'day off (yasumi)', es: 'día libre (yasumi)' },
              },
              {
                id: 'yasumida',
                jp: { ruby: '休[やす]みだ', kana: 'やすみだ', romaji: 'yasumi da' },
                role: 'noun',
                gloss: { en: 'day off (yasumi da)', es: 'día libre (yasumi da)' },
              },
              {
                id: 'yasumidesu',
                jp: { ruby: '休[やす]みです', kana: 'やすみです', romaji: 'yasumi desu' },
                role: 'noun',
                gloss: { en: 'day off (yasumi desu)', es: 'día libre (yasumi desu)' },
              },
              {
                id: 'deshou-q',
                jp: { ruby: 'でしょう？', kana: 'でしょう？', romaji: 'deshou?' },
                role: 'desire',
                gloss: { en: "right? / isn't it?", es: '¿verdad? / ¿cierto?' },
              },
            ],
            acceptedTileSequences: [['harukasan', 'ashitawa', 'yasumi', 'deshou-q']],
            solution: {
              ruby: 'はるかさん、あしたは 休[やす]みでしょう？',
              kana: 'はるかさん、あしたは やすみでしょう？',
              romaji: 'Haruka-san, ashita wa yasumi deshou?',
            },
            grammarNote: {
              en: 'Use [Plain Form] + でしょう？ with rising pitch to seek agreement ("...right?"). Crucial contrast: unlike と 思います, nouns and な-adjectives DROP だ before でしょう？ (休みでしょう？)!',
              es: 'Usa [forma llana] + でしょう？ con entonación ascendente para confirmar ("...¿verdad?"). Contraste clave: a diferencia de と 思います, los sustantivos y adjetivos -na OMITEN だ antes de でしょう？ (休みでしょう？).',
            },
            mistakeHints: [
              {
                triggerTileId: 'yasumida',
                message: {
                  en: 'Drop だ before でしょう？! Say 休みでしょう？ (whereas と 思います keeps だ).',
                  es: '¡Omite だ antes de でしょう？! Di 休みでしょう？ (a diferencia de と 思います, que sí lleva だ).',
                },
              },
              {
                triggerTileId: 'yasumidesu',
                message: {
                  en: 'Never put です right before でしょう？ — attach でしょう？ directly to 休み!',
                  es: 'Nunca pongas です antes de でしょう？: une でしょう？ directo a 休み.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ええ、そうです！あしたは うちで ゆっくり 休[やす]みますよ。',
                kana: 'ええ、そうです！あしたは うちで ゆっくり やすみますよ。',
                romaji: 'Ee, sou desu! Ashita wa uchi de yukkuri yasumimasu yo.',
              },
              translation: {
                en: 'Yes, that’s right! Tomorrow I’ll take it easy at home.',
                es: '¡Sí, exacto! Mañana voy a descansar tranquila en casa.',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act21-1': {
        jp: {
          ruby: 'たのしい お茶[ちゃ]の 時間[じかん]でした！また いろいろな ことについて 話[はな]しましょうね。',
          kana: 'たのしい おちゃの じかんでした！また いろいろな ことについて はなしましょうね。',
          romaji: 'Tanoshii ocha no jikan deshita! Mata iroiro na koto ni tsuite hanashimashou ne.',
          tts: 'たのしい おちゃの じかんでした！また いろいろな ことについて はなしましょうね。',
        },
        tr: {
          en: 'That was such a lovely tea break! Let’s share our thoughts again soon.',
          es: '¡Qué linda pausa para el té! Volvamos a charlar sobre mil cosas pronto.',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp21-1',
        formula: '普通形[ふつうけい] + と 思[おも]います',
        title: {
          en: 'Opinions & Conjecture ("I think that...")',
          es: 'Opiniones y suposiciones ("Creo que...")',
        },
        explanation: {
          en: 'Attach と 思います to a plain-form clause. Keep だ for nouns and な-adjectives (便利だと 思います). For negative opinions ("I don’t think..."), negate the inner verb: 来ないと 思います.',
          es: 'Une と 思います a una cláusula en forma llana. Conserva だ con sustantivos y adjetivos -na (便利だと 思います). Para "no creo que...", niega el verbo interno: 来ないと 思います.',
        },
        example: {
          ruby: 'あしたも 雨[あめ]が 降[ふ]ると 思[おも]います。',
          kana: 'あしたも あめが ふると おもいます。',
          romaji: 'Ashita mo ame ga furu to omoimasu.',
          tts: 'あしたも あめが ふると おもいます。',
        },
        exampleTranslation: {
          en: 'I think it will rain tomorrow too.',
          es: 'Creo que mañana también va a llover.',
        },
      },
      {
        id: 'gp21-2',
        formula: '「〜」／ 普通形[ふつうけい] + と 言[い]います',
        title: {
          en: 'Direct & Indirect Quotations ("...said that...")',
          es: 'Citas directas e indirectas con と ("...dijo que...")',
        },
        explanation: {
          en: 'Quote exact words inside 「...」 + と 言います, or report indirectly using Plain Form + と 言いました.',
          es: 'Cita palabras textuales entre 「...」 + と 言います, o cuéntalas de manera indirecta usando forma llana + と 言いました.',
        },
        example: {
          ruby: 'みかさんは 来週[らいしゅう] 京都[きょうと]へ 行[い]くと 言[い]いました。',
          kana: 'みかさんは らいしゅう きょうとへ いくと いいました。',
          romaji: 'Mika-san wa raishuu Kyouto e iku to iimashita.',
        },
        exampleTranslation: {
          en: 'Mika said she will go to Kyoto next week.',
          es: 'Mika dijo que la semana que viene irá a Kioto.',
        },
      },
      {
        id: 'gp21-3',
        formula: '普通形[ふつうけい]（だ省略[しょうりゃく]）+ でしょう？',
        title: {
          en: 'Seeking Confirmation ("...right?")',
          es: 'Pedir confirmación ("...¿verdad?")',
        },
        explanation: {
          en: 'Use でしょう？ with rising intonation when you expect the listener to agree. Nouns and な-adjectives DROP だ before でしょう？ (休みでしょう？).',
          es: 'Usa でしょう？ con entonación ascendente cuando esperas que la otra persona esté de acuerdo. Los sustantivos y adjetivos -na OMITEN だ antes de でしょう？ (休みでしょう？).',
        },
        example: {
          ruby: 'あしたは 休[やす]みでしょう？',
          kana: 'あしたは やすみでしょう？',
          romaji: 'Ashita wa yasumi deshou?',
        },
        exampleTranslation: {
          en: 'Tomorrow is a day off, right?',
          es: 'Mañana es día libre, ¿verdad?',
        },
      },
      {
        id: 'gp21-4',
        formula: 'N について ／ 場所[ばしょ] で イベント が あります',
        title: {
          en: 'Topics with について & Events with で',
          es: 'Temas con について y eventos con で',
        },
        explanation: {
          en: 'N について means "about N" (日本の 文化について どう 思いますか). When an event takes place at a venue, mark the venue with で: 大阪で 会議が あります.',
          es: 'N について significa "sobre / acerca de N" (日本の 文化について どう 思いますか). Cuando ocurre un evento en un lugar, marca el lugar con で: 大阪で 会議が あります.',
        },
        example: {
          ruby: '東京[とうきょう]の 生活[せいかつ]について どう 思[おも]いますか。',
          kana: 'とうきょうの せいかつについて どう おもいますか。',
          romaji: 'Toukyou no seikatsu ni tsuite dou omoimasu ka.',
        },
        exampleTranslation: {
          en: 'What do you think about life in Tokyo?',
          es: '¿Qué opinas sobre la vida en Tokio?',
        },
      },
    ],
    vocabList: [
      {
        id: 'v21-1',
        jp: { ruby: '思[おも]います', kana: 'おもいます', romaji: 'omoimasu' },
        meaning: { en: 'to think', es: 'pensar / creer' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v21-2',
        jp: { ruby: '言[い]います', kana: 'いいます', romaji: 'iimasu' },
        meaning: { en: 'to say', es: 'decir' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v21-3',
        jp: { ruby: '勝[か]ちます', kana: 'かちます', romaji: 'kachimasu' },
        meaning: { en: 'to win', es: 'ganar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v21-4',
        jp: { ruby: '負[ま]けます', kana: 'まけます', romaji: 'makemasu' },
        meaning: { en: 'to lose / be beaten', es: 'perder' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v21-5',
        jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
        meaning: { en: 'to be held / take place (event)', es: 'realizarse / tener lugar (un evento)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v21-6',
        jp: { ruby: '役[やく]に 立[た]ちます', kana: 'やくに たちます', romaji: 'yaku ni tachimasu' },
        meaning: { en: 'to be useful', es: 'ser útil' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v21-7',
        jp: { ruby: '意見[いけん]', kana: 'いけん', romaji: 'iken', tts: 'いけん' },
        meaning: { en: 'opinion', es: 'opinión' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v21-8',
        jp: { ruby: '話[はなし]', kana: 'はなし', romaji: 'hanashi' },
        meaning: { en: 'talk / story / speech', es: 'charla / historia' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v21-9',
        jp: { ruby: '会議[かいぎ]', kana: 'かいぎ', romaji: 'kaigi' },
        meaning: { en: 'meeting / conference', es: 'reunión / conferencia' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v21-10',
        jp: { ruby: 'ニュース', kana: 'ニュース', romaji: 'nyuusu' },
        meaning: { en: 'news', es: 'noticias' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v21-11',
        jp: { ruby: 'デザイン', kana: 'デザイン', romaji: 'dezain' },
        meaning: { en: 'design', es: 'diseño' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v21-12',
        jp: { ruby: '交通[こうつう]', kana: 'こうつう', romaji: 'koutsuu' },
        meaning: { en: 'transportation / traffic', es: 'transporte / tránsito' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v21-13',
        jp: { ruby: '〜について', kana: '〜について', romaji: '~ni tsuite' },
        meaning: { en: 'about / concerning ~', es: 'sobre / acerca de ~' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
      {
        id: 'v21-14',
        jp: { ruby: 'たぶん', kana: 'たぶん', romaji: 'tabun' },
        meaning: { en: 'probably / maybe', es: 'probablemente / tal vez' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
    ],
    completeTitle: {
      en: 'Chapter 21 Clear · Opinions & Quotes Mastered!',
      es: '¡Capítulo 21 completado · Opiniones y citas dominadas!',
    },
    completeBody: {
      en: 'You can now share predictions, express thoughtful opinions, quote what friends said, and confirm details naturally with でしょう？!',
      es: 'Ya puedes hacer predicciones, compartir tus opiniones, citar lo que dijeron tus amigos y confirmar detalles con naturalidad usando でしょう？',
    },
  },

  // =========================================================================
  // CHAPTER 22 — Noun Modification / Relative Clauses ([普通形] + N)
  // =========================================================================
  {
    id: 22,
    unit: 'u5',
    title: {
      en: 'Ch. 22 · Relative Clauses & Clothes',
      es: 'Cap. 22 · Cláusulas relativas y ropa',
    },
    grammarSummary: {
      en: 'Modify nouns with full plain-form clauses ([普通形] + N), use が for subjects inside clauses, express plans with V-辞書形 時間・約束・用事 が あります, and master wearing verbs.',
      es: 'Describe sustantivos con oraciones modificadoras en forma llana ([普通形] + N), usa が para el sujeto interno, expresa planes con V-辞書形 時間・約束・用事 が あります y domina los verbos para vestirse.',
    },
    keyPattern: '(普通形[ふつうけい]) + N ／ V-辞書形[じしょけい] 約束[やくそく]・時間[じかん]',
    sceneTint: 'warm',
    acts: [
      {
        id: 'act22-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：デパートで 買[か]い物[もの]と 人探[ひとさが]し',
          kana: 'だいいちまく：デパートで かいものと ひとさがし',
          romaji: 'Dai-ichimaku: Depaato de kaimono to hitosagashi',
          tts: 'だいいちまく、デパートで かいものと ひとさがし',
        },
        title: {
          en: 'Act 1 · Shopping & Spotting Friends at the Department Store',
          es: 'Acto 1 · De compras en la tienda departamental',
        },
        timeOfDay: { en: 'Saturday · 2:10 PM', es: 'Sábado · 14:10' },
        location: { en: 'Ginza Department Store · 1F Atrium', es: 'Tienda departamental de Ginza · Planta baja' },
        characterId: 'mika',
        backgroundUrl: '/art/scene-department-store.jpg',
        introLine: {
          ruby: 'わあ、この デパートは とても きれいですね！あ、さっき 撮[と]った 写真[しゃしん]を 見[み]て ください！それから、けんじさんも 探[さが]しましょう。',
          kana: 'わあ、この デパートは とても きれいですね！あ、さっき とった しゃしんを みて ください！それから、けんじさんも さがしましょう。',
          romaji:
            'Waa, kono depaato wa totemo kirei desu ne! A, sakki totta shashin o mite kudasai! Sorekara, Kenji-san mo sagashimashou.',
          tts: 'わあ、この デパートは とても きれいですね！あ、さっき とった しゃしんを みて ください！それから、けんじさんも さがしましょう。',
        },
        introTranslation: {
          en: 'Whoa, this department store is so gorgeous! Oh, please look at the photo I took earlier! And let’s look for Kenji too.',
          es: '¡Guau, qué hermosa es esta tienda departamental! Ah, ¡mira la foto que saqué recién! Y después busquemos a Kenji también.',
        },
        stampTitle: {
          en: 'Ginza Atrium Stamp',
          es: 'Sello · Galería de Ginza',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard 22 · Afternoon at the Department Store',
            es: 'Postal 22 · Tarde en la tienda departamental',
          },
          jp: {
            ruby: '土曜日[どようび]に みかさんと デパートへ 行[い]きました。めがねを かけている けんじさんに 会[あ]いました。これは みかさんが 撮[と]った 写真[しゃしん]です。きのう 買[か]った コートも とても 温[あたた]かいです。',
            kana: 'どようびに みかさんと デパートへ いきました。めがねを かけている けんじさんに あいました。これは みかさんが とった しゃしんです。きのう かった コートも とても あたたかいです。',
            romaji:
              'Doyoubi ni Mika-san to depaato e ikimashita. Megane o kakete iru Kenji-san ni aimashita. Kore wa Mika-san ga totta shashin desu. Kinou katta kooto mo totemo atatakai desu.',
            tts: 'どようびに みかさんと デパートへ いきました。めがねを かけている けんじさんに あいました。これは みかさんが とった しゃしんです。きのう かった コートも とても あたたかいです。',
          },
          translation: {
            en: 'On Saturday I went to the department store with Mika. We met Kenji, who was wearing glasses. This is the photo Mika took. The coat I bought yesterday is super warm too.',
            es: 'El sábado fui a la tienda departamental con Mika. Nos encontramos con Kenji, que llevaba lentes puestos. Esta es la foto que sacó Mika. El abrigo que compré ayer también abriga muchísimo.',
          },
        },
        hotspots: [
          {
            id: 'hs22-1',
            x: 10,
            y: 55,
            label: { en: 'Leather Bags Shelf', es: 'Estante de bolsos de cuero' },
            word: {
              ruby: 'きのう 買[か]った かばん',
              kana: 'きのう かった かばん',
              romaji: 'kinou katta kaban',
            },
            example: {
              ruby: 'これは わたしが きのう 買[か]った かばんです。',
              kana: 'これは わたしが きのう かった かばんです。',
              romaji: 'Kore wa watashi ga kinou katta kaban desu.',
            },
            exampleTranslation: {
              en: 'This is the bag that I bought yesterday.',
              es: 'Este es el bolso que compré ayer.',
            },
            grammarTip: {
              en: 'In Japanese, the modifying clause always comes BEFORE the noun—no "that/which" word needed: [わたしが きのう 買った] かばん!',
              es: 'En japonés, la cláusula relativa siempre va ANTES del sustantivo, sin usar "que": [わたしが きのう 買った] かばん.',
            },
          },
          {
            id: 'hs22-2',
            x: 24,
            y: 77,
            label: { en: 'Accessories Showcase', es: 'Vitrina de accesorios' },
            word: {
              ruby: 'めがねを かけます',
              kana: 'めがねを かけます',
              romaji: 'megane o kakemasu',
            },
            example: {
              ruby: 'めがねを かけている 人[ひと]は けんじさんです。',
              kana: 'めがねを かけている ひとは けんじさんです。',
              romaji: 'Megane o kakete iru hito wa Kenji-san desu.',
              tts: 'めがねを かけている ひとは けんじさんです。',
            },
            exampleTranslation: {
              en: 'The person wearing glasses is Kenji.',
              es: 'La persona que lleva lentes es Kenji.',
            },
            grammarTip: {
              en: 'Japanese chooses different "wear" verbs by body area: 着ます (tops/coats), はきます (pants/shoes), かぶります (hats), かけます (glasses)!',
              es: 'En japonés el verbo "ponerse/llevar" cambia según la parte del cuerpo: 着ます (parte superior), はきます (pantalón/zapatos), かぶります (sombrero), かけます (lentes).',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Mika quizzes you on Japanese wearing verbs! Which verb goes with glasses (めがね)?',
                es: '¡Mika te pone a prueba con los verbos para vestirse! ¿Qué verbo se usa con lentes (めがね)?',
              },
              promptJp: {
                ruby: '「めがね」は どの 動詞[どうし]を 使[つか]いますか。',
                kana: '「めがね」は どの どうしを つかいますか。',
                romaji: '"Megane" wa dono doushi o tsukaimasu ka.',
                tts: 'めがねは どの どうしを つかいますか。',
              },
              options: [
                {
                  id: 'ch22-opt-1',
                  label: { en: 'かけます (wear glasses)', es: 'かけます (ponerse lentes)' },
                  jp: {
                    ruby: 'めがねを かけます',
                    kana: 'めがねを かけます',
                    romaji: 'megane o kakemasu',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Bingo! Glasses hook onto your ears/nose, so Japanese always uses めがねを かけます.',
                    es: '¡Exacto! Los lentes se apoyan sobre la nariz y las orejas, así que en japonés siempre es めがねを かけます.',
                  },
                },
                {
                  id: 'ch22-opt-2',
                  label: { en: '着[き]ます (wear tops/coats)', es: '着[き]ます (ponerse prendas superiores)' },
                  jp: {
                    ruby: 'シャツを 着[き]ます',
                    kana: 'シャツを きます',
                    romaji: 'shatsu o kimasu',
                    tts: 'シャツを きます',
                  },
                  isCorrect: false,
                  feedback: {
                    en: '着ます is for upper-body clothes like shirts, sweaters, and coats—not glasses!',
                    es: '着ます se usa para prendas superiores como camisas, suéteres y abrigos, no para lentes.',
                  },
                },
                {
                  id: 'ch22-opt-3',
                  label: { en: 'かぶります (wear hats)', es: 'かぶります (ponerse sombrero/gorra)' },
                  jp: {
                    ruby: '帽子[ぼうし]を かぶります',
                    kana: 'ぼうしを かぶります',
                    romaji: 'boushi o kaburimasu',
                    tts: 'ぼうしを かぶります',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'かぶります is for things that cover your head like hats (帽子), not glasses!',
                    es: 'かぶります se usa para cosas que cubren la cabeza como gorras o sombreros (帽子), no para lentes.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Tokyo Stylist Stamp',
                es: 'Sello · Estilo de Tokio',
              },
            },
          },
          {
            id: 'hs22-3',
            x: 42,
            y: 68,
            label: { en: 'Apparel Rack', es: 'Perchero de ropa' },
            word: {
              ruby: 'シャツを 着[き]ます',
              kana: 'シャツを きます',
              romaji: 'shatsu o kimasu',
              tts: 'シャツを きます',
            },
            example: {
              ruby: '白[しろ]い シャツを 着[き]ている 人[ひと]は はるかさんです。',
              kana: 'しろい シャツを きている ひとは はるかさんです。',
              romaji: 'Shiroi shatsu o kite iru hito wa Haruka-san desu.',
              tts: 'しろい シャツを きている ひとは はるかさんです。',
            },
            exampleTranslation: {
              en: 'The person wearing a white shirt is Haruka.',
              es: 'La persona que lleva puesta una camisa blanca es Haruka.',
            },
            grammarTip: {
              en: 'Use the state 〜ている (着ている / はいている) to describe what someone is currently wearing!',
              es: 'Usa el estado 〜ている (着ている / はいている) para describir lo que alguien lleva puesto en este momento.',
            },
          },
          {
            id: 'hs22-4',
            x: 84,
            y: 83,
            label: { en: 'Ribboned Gift Boxes', es: 'Cajas de regalo con moño' },
            word: {
              ruby: 'プレゼント',
              kana: 'プレゼント',
              romaji: 'purezento',
            },
            example: {
              ruby: 'これは はるかさんに あげる プレゼントです。',
              kana: 'これは はるかさんに あげる プレゼントです。',
              romaji: 'Kore wa Haruka-san ni ageru purezento desu.',
            },
            exampleTranslation: {
              en: 'This is the present I’m going to give Haruka.',
              es: 'Este es el regalo que le voy a dar a Haruka.',
            },
            grammarTip: {
              en: 'Use plain non-past (あげる) before a noun for future actions ("the gift I will give").',
              es: 'Usa la forma diccionario (あげる) antes de un sustantivo para acciones futuras ("el regalo que daré").',
            },
          },
        ],
        challenges: [
          {
            id: 'c22-1',
            chapter: 22,
            grammarTag: '(普通形[ふつうけい]) + N · 節[せつ]の主語[しゅご]は が',
            npcLine: {
              ruby: 'わあ、この きれいな 写真[しゃしん]を 見[み]て ください！',
              kana: 'わあ、この きれいな しゃしんを みて ください！',
              romaji: 'Waa, kono kirei na shashin o mite kudasai!',
            },
            npcTranslation: {
              en: 'Whoa, please look at this gorgeous photo!',
              es: '¡Guau, mira esta foto tan bonita!',
            },
            prompt: {
              en: 'Say: "This is the photo that Mika took."',
              es: 'Di: "Esta es la foto que sacó Mika."',
            },
            tiles: [
              {
                id: 'korewa',
                jp: { ruby: 'これは', kana: 'これは', romaji: 'kore wa' },
                role: 'noun',
                gloss: { en: 'this (topic)', es: 'esta (tema)' },
              },
              {
                id: 'mikasan',
                jp: { ruby: 'みかさん', kana: 'みかさん', romaji: 'Mika-san' },
                role: 'noun',
                gloss: { en: 'Mika', es: 'Mika' },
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
                id: 'totta',
                jp: { ruby: '撮[と]った', kana: 'とった', romaji: 'totta' },
                role: 'verb',
                gloss: { en: 'take photo (totta)', es: 'sacar foto (totta)' },
              },
              {
                id: 'torimashita',
                jp: { ruby: '撮[と]りました', kana: 'とりました', romaji: 'torimashita' },
                role: 'verb',
                gloss: { en: 'take photo (torimashita)', es: 'sacar foto (torimashita)' },
              },
              {
                id: 'shashindesu',
                jp: { ruby: '写真[しゃしん]です', kana: 'しゃしんです', romaji: 'shashin desu' },
                role: 'noun',
                gloss: { en: 'is a photo', es: 'es una foto' },
              },
            ],
            acceptedTileSequences: [['korewa', 'mikasan', 'ga', 'totta', 'shashindesu']],
            solution: {
              ruby: 'これは みかさんが 撮[と]った 写真[しゃしん]です。',
              kana: 'これは みかさんが とった しゃしんです。',
              romaji: 'Kore wa Mika-san ga totta shashin desu.',
            },
            grammarNote: {
              en: 'Inside a noun-modifying clause, ALWAYS use plain form (撮った) and mark the subject with が (NEVER は): みかさんが 撮った 写真!',
              es: 'Dentro de una oración modificadora, usa SIEMPRE la forma llana (撮った) y marca el sujeto con が (NUNCA は): みかさんが 撮った 写真.',
            },
            mistakeHints: [
              {
                triggerTileId: 'wa',
                message: {
                  en: 'Inside a relative clause modifying 写真, the subject MUST take が (みかさんが), never は!',
                  es: 'Dentro de una cláusula relativa que modifica a 写真, el sujeto DEBE llevar が (みかさんが), nunca は.',
                },
              },
              {
                triggerTileId: 'torimashita',
                message: {
                  en: 'Never use polite ました before a noun! Use plain past 撮った 写真です.',
                  es: 'Nunca pongas el cortés ました antes de un sustantivo: usa la forma -ta (撮った 写真です).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'はい！先月[せんげつ] 京都[きょうと]で 撮[と]った 写真[しゃしん]ですよ！',
                kana: 'はい！せんげつ きょうとで とった しゃしんですよ！',
                romaji: 'Hai! Sengetsu Kyouto de totta shashin desu yo!',
              },
              translation: {
                en: 'Yes! That’s the photo I took in Kyoto last month!',
                es: '¡Sí! ¡Es la foto que saqué en Kioto el mes pasado!',
              },
            },
          },
          {
            id: 'c22-2',
            chapter: 22,
            grammarTag: '(V-ている) + 人[ひと] · 服装動詞[ふくそうどうし]',
            npcLine: {
              ruby: 'あ、けんじさんは どこに いますか。',
              kana: 'あ、けんじさんは どこに いますか。',
              romaji: 'A, Kenji-san wa doko ni imasu ka.',
            },
            npcTranslation: {
              en: 'Oh, where is Kenji?',
              es: 'Ah, ¿dónde está Kenji?',
            },
            prompt: {
              en: 'Point him out: "The person wearing glasses is Kenji."',
              es: 'Señálalo: "La persona que lleva lentes es Kenji."',
            },
            tiles: [
              {
                id: 'meganeo',
                jp: { ruby: 'めがねを', kana: 'めがねを', romaji: 'megane o' },
                role: 'noun',
                gloss: { en: 'glasses (obj.)', es: 'lentes (obj.)' },
              },
              {
                id: 'kaketeiru',
                jp: { ruby: 'かけている', kana: 'かけている', romaji: 'kakete iru' },
                role: 'verb',
                gloss: { en: 'wearing (kakete iru)', es: 'llevando (kakete iru)' },
              },
              {
                id: 'kaketeimasu',
                jp: { ruby: 'かけています', kana: 'かけています', romaji: 'kakete imasu' },
                role: 'verb',
                gloss: { en: 'wearing (kakete imasu)', es: 'llevando (kakete imasu)' },
              },
              {
                id: 'kiteiru',
                jp: { ruby: '着[き]ている', kana: 'きている', romaji: 'kite iru', tts: 'きている' },
                role: 'verb',
                gloss: { en: 'wearing (kite iru)', es: 'llevando (kite iru)' },
              },
              {
                id: 'hitowa',
                jp: { ruby: '人[ひと]は', kana: 'ひとは', romaji: 'hito wa', tts: 'ひとは' },
                role: 'noun',
                gloss: { en: 'person (topic)', es: 'persona (tema)' },
              },
              {
                id: 'kenjisandesu',
                jp: { ruby: 'けんじさんです', kana: 'けんじさんです', romaji: 'Kenji-san desu' },
                role: 'noun',
                gloss: { en: 'is Kenji', es: 'es Kenji' },
              },
            ],
            acceptedTileSequences: [['meganeo', 'kaketeiru', 'hitowa', 'kenjisandesu']],
            solution: {
              ruby: 'めがねを かけている 人[ひと]は けんじさんです。',
              kana: 'めがねを かけている ひとは けんじさんです。',
              romaji: 'Megane o kakete iru hito wa Kenji-san desu.',
              tts: 'めがねを かけている ひとは けんじさんです。',
            },
            grammarNote: {
              en: 'Describe people by what they wear using [Item を V-ている] + 人. Glasses always take かけます → かけている 人!',
              es: 'Describe a alguien por lo que lleva puesto usando [Prenda を V-ている] + 人. Los lentes siempre van con かけます → かけている 人.',
            },
            mistakeHints: [
              {
                triggerTileId: 'kiteiru',
                message: {
                  en: '着ています is for shirts/jackets! Glasses always use かけます → かけている 人.',
                  es: '着ています es para camisas o abrigos. Los lentes siempre usan かけます → かけている 人.',
                },
              },
              {
                triggerTileId: 'kaketeimasu',
                message: {
                  en: 'Use plain form かけている right before the noun 人, not polite かけています!',
                  es: 'Usa la forma llana かけている justo antes del sustantivo 人, no el cortés かけています.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'あ、ほんとうだ！あそこに いますね！けんじさーん！',
                kana: 'あ、ほんとうだ！あそこに いますね！けんじさーん！',
                romaji: 'A, hontou da! Asoko ni imasu ne! Kenji-saan!',
                tts: 'あ、ほんとうだ！あそこに いますね！けんじさーん！',
              },
              translation: {
                en: 'Oh, you’re right! He’s right over there! Kenjiii!',
                es: '¡Ah, es verdad! ¡Ahí está! ¡Kenjiii!',
              },
            },
          },
          {
            id: 'c22-3',
            chapter: 22,
            grammarTag: '(普通形[ふつうけい]) + N が ほしいです',
            npcLine: {
              ruby: '将来[しょうらい]、どんな うちが ほしいですか。',
              kana: 'しょうらい、どんな うちが ほしいですか。',
              romaji: 'Shourai, donna uchi ga hoshii desu ka.',
            },
            npcTranslation: {
              en: 'In the future, what kind of home do you want?',
              es: 'En el futuro, ¿qué tipo de casa te gustaría tener?',
            },
            prompt: {
              en: 'Answer: "I want a house that has a garden."',
              es: 'Responde: "Quiero una casa que tenga jardín."',
            },
            tiles: [
              {
                id: 'niwaga',
                jp: { ruby: '庭[にわ]が', kana: 'にわが', romaji: 'niwa ga' },
                role: 'noun',
                gloss: { en: 'garden (subj.)', es: 'jardín (suj.)' },
              },
              {
                id: 'aru',
                jp: { ruby: 'ある', kana: 'ある', romaji: 'aru' },
                role: 'verb',
                gloss: { en: 'exist / have (aru)', es: 'haber / tener (aru)' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'exist / have (arimasu)', es: 'haber / tener (arimasu)' },
              },
              {
                id: 'iru',
                jp: { ruby: 'いる', kana: 'いる', romaji: 'iru' },
                role: 'verb',
                gloss: { en: 'exist (iru)', es: 'haber / estar (iru)' },
              },
              {
                id: 'uchiga',
                jp: { ruby: 'うちが', kana: 'うちが', romaji: 'uchi ga' },
                role: 'noun',
                gloss: { en: 'house (uchi ga)', es: 'casa (uchi ga)' },
              },
              {
                id: 'uchio',
                jp: { ruby: 'うちを', kana: 'うちを', romaji: 'uchi o' },
                role: 'noun',
                gloss: { en: 'house (uchi o)', es: 'casa (uchi o)' },
              },
              {
                id: 'hoshiidesu',
                jp: { ruby: 'ほしいです', kana: 'ほしいです', romaji: 'hoshii desu' },
                role: 'desire',
                gloss: { en: 'want', es: 'quiero' },
              },
            ],
            acceptedTileSequences: [['niwaga', 'aru', 'uchiga', 'hoshiidesu']],
            solution: {
              ruby: '庭[にわ]が ある うちが ほしいです。',
              kana: 'にわが ある うちが ほしいです。',
              romaji: 'Niwa ga aru uchi ga hoshii desu.',
            },
            grammarNote: {
              en: 'Combine Ch. 22 relative clauses ([庭が ある] うち) with Ch. 13 desire (N が ほしいです)! Remember inanimate things like a garden take ある, not いる.',
              es: 'Combina las cláusulas relativas del Cap. 22 ([庭が ある] うち) con el deseo del Cap. 13 (N が ほしいです). Recuerda que lo inanimado (como un jardín) lleva ある, no いる.',
            },
            mistakeHints: [
              {
                triggerTileId: 'arimasu',
                message: {
                  en: 'Switch あります to plain form ある before the noun うち: 庭が ある うち!',
                  es: 'Cambia あります a forma llana ある antes del sustantivo うち: 庭が ある うち.',
                },
              },
              {
                triggerTileId: 'uchio',
                message: {
                  en: 'ほしいです always marks the wanted noun with が (うちが ほしいです), never を!',
                  es: 'ほしいです siempre marca lo deseado con が (うちが ほしいです), nunca con を.',
                },
              },
              {
                triggerTileId: 'iru',
                message: {
                  en: 'A garden is inanimate, so use ある (not いる): 庭が ある うち!',
                  es: 'Un jardín es inanimado, así que usa ある (no いる): 庭が ある うち.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、すてきですね！花[はな]が たくさん ある 庭[にわ]は いいですよね！',
                kana: 'わあ、すてきですね！はなが たくさん ある にわは いいですよね！',
                romaji: 'Waa, suteki desu ne! Hana ga takusan aru niwa wa ii desu yo ne!',
              },
              translation: {
                en: 'Oh, how lovely! A garden full of flowers sounds wonderful!',
                es: '¡Qué lindo! ¡Un jardín lleno de flores sería una maravilla!',
              },
            },
          },
          {
            id: 'c22-4',
            chapter: 22,
            grammarTag: '(V-た) + N · 過去[かこ]の修飾[しゅうしょく]',
            npcLine: {
              ruby: 'あ、その コート、とても すてきですね！',
              kana: 'あ、その コート、とても すてきですね！',
              romaji: 'A, sono kooto, totemo suteki desu ne!',
              tts: 'あ、その コート、とても すてきですね！',
            },
            npcTranslation: {
              en: 'Oh, that coat looks so lovely!',
              es: '¡Ah, ese abrigo está precioso!',
            },
            prompt: {
              en: 'Say: "It’s the coat I bought at the department store yesterday."',
              es: 'Di: "Es el abrigo que compré ayer en la tienda departamental."',
            },
            tiles: [
              {
                id: 'kinou',
                jp: { ruby: 'きのう', kana: 'きのう', romaji: 'kinou' },
                role: 'time',
                gloss: { en: 'yesterday', es: 'ayer' },
              },
              {
                id: 'depaatode',
                jp: { ruby: 'デパートで', kana: 'デパートで', romaji: 'depaato de' },
                role: 'noun',
                gloss: { en: 'at the department store', es: 'en la tienda departamental' },
              },
              {
                id: 'katta',
                jp: { ruby: '買[か]った', kana: 'かった', romaji: 'katta' },
                role: 'verb',
                gloss: { en: 'buy (katta)', es: 'comprar (katta)' },
              },
              {
                id: 'kaimashita',
                jp: { ruby: '買[か]いました', kana: 'かいました', romaji: 'kaimashita' },
                role: 'verb',
                gloss: { en: 'buy (kaimashita)', es: 'comprar (kaimashita)' },
              },
              {
                id: 'kau',
                jp: { ruby: '買[か]う', kana: 'かう', romaji: 'kau' },
                role: 'verb',
                gloss: { en: 'buy (kau)', es: 'comprar (kau)' },
              },
              {
                id: 'kootodesu',
                jp: { ruby: 'コートです', kana: 'コートです', romaji: 'kooto desu' },
                role: 'noun',
                gloss: { en: 'is a coat', es: 'es un abrigo' },
              },
            ],
            acceptedTileSequences: [
              ['kinou', 'depaatode', 'katta', 'kootodesu'],
              ['depaatode', 'kinou', 'katta', 'kootodesu'],
            ],
            solution: {
              ruby: 'きのう デパートで 買[か]った コートです。',
              kana: 'きのう デパートで かった コートです。',
              romaji: 'Kinou depaato de katta kooto desu.',
            },
            grammarNote: {
              en: 'Put the entire past event right in front of コート using plain た-form: [きのう デパートで 買った] コートです.',
              es: 'Coloca toda la acción pasada justo delante de コート usando la forma -ta: [きのう デパートで 買った] コートです.',
            },
            mistakeHints: [
              {
                triggerTileId: 'kaimashita',
                message: {
                  en: 'Use plain past 買った (not polite 買いました) when modifying a noun!',
                  es: 'Usa la forma -ta (買った), no el cortés 買いました, al modificar un sustantivo.',
                },
              },
              {
                triggerTileId: 'kau',
                message: {
                  en: 'You already bought it yesterday (きのう), so use past tense 買った!',
                  es: 'Ya lo compraste ayer (きのう), así que usa el pasado 買った.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いい 買[か]い物[もの]を しましたね！とても 温[あたた]かいですね。',
                kana: 'いい かいものを しましたね！とても あたたかいですね。',
                romaji: 'Ii kaimono o shimashita ne! Totemo atatakai desu ne.',
                tts: 'いい かいものを しましたね！とても あたたかいですね。',
              },
              translation: {
                en: 'What a great find! It looks so warm.',
                es: '¡Hiciste una gran compra! Se ve súper abrigado.',
              },
            },
          },
          {
            id: 'c22-5',
            chapter: 22,
            grammarTag: 'V-辞書形[じしょけい] + 約束[やくそく]・時間[じかん] が あります',
            npcLine: {
              ruby: 'この あと、一緒[いっしょ]に ケーキを 食[た]べませんか。',
              kana: 'この あと、いっしょに ケーキを たべませんか。',
              romaji: 'Kono ato, issho ni keeki o tabemasen ka.',
            },
            npcTranslation: {
              en: 'Would you like to eat cake together after this?',
              es: '¿Vamos a comer pastel juntos después de esto?',
            },
            prompt: {
              en: 'Decline politely: "Sorry, I have an appointment to meet a friend."',
              es: 'Rechaza amablemente: "Disculpa, tengo el compromiso de ver a un amigo."',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません、', kana: 'すみません、', romaji: 'sumimasen,' },
                role: 'expr',
                gloss: { en: 'sorry,', es: 'disculpa,' },
              },
              {
                id: 'tomodachini',
                jp: { ruby: '友達[ともだち]に', kana: 'ともだちに', romaji: 'tomodachi ni' },
                role: 'noun',
                gloss: { en: 'a friend (ni)', es: 'a un amigo (ni)' },
              },
              {
                id: 'au',
                jp: { ruby: '会[あ]う', kana: 'あう', romaji: 'au' },
                role: 'verb',
                gloss: { en: 'meet (au)', es: 'ver / reunirse (au)' },
              },
              {
                id: 'aimasu',
                jp: { ruby: '会[あ]います', kana: 'あいます', romaji: 'aimasu' },
                role: 'verb',
                gloss: { en: 'meet (aimasu)', es: 'ver / reunirse (aimasu)' },
              },
              {
                id: 'atta',
                jp: { ruby: '会[あ]った', kana: 'あった', romaji: 'atta' },
                role: 'verb',
                gloss: { en: 'meet (atta)', es: 'ver / reunirse (atta)' },
              },
              {
                id: 'yakusokuga',
                jp: { ruby: '約束[やくそく]が', kana: 'やくそくが', romaji: 'yakusoku ga' },
                role: 'noun',
                gloss: { en: 'appointment (ga)', es: 'compromiso / cita (ga)' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'have / exist', es: 'tengo / hay' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'tomodachini', 'au', 'yakusokuga', 'arimasu']],
            solution: {
              ruby: 'すみません、友達[ともだち]に 会[あ]う 約束[やくそく]が あります。',
              kana: 'すみません、ともだちに あう やくそくが あります。',
              romaji: 'Sumimasen, tomodachi ni au yakusoku ga arimasu.',
            },
            grammarNote: {
              en: 'Express time, errands, or appointments using [V-辞書形] + 時間 / 用事 / 約束 が あります! Always use the dictionary form (会う 約束) for upcoming plans.',
              es: 'Expresa tiempo, asuntos pendientes o compromisos con [forma diccionario] + 時間 / 用事 / 約束 が あります. Usa siempre la forma diccionario (会う 約束) para planes futuros.',
            },
            mistakeHints: [
              {
                triggerTileId: 'aimasu',
                message: {
                  en: 'Use the dictionary form 会う before the noun 約束, never polite 会います!',
                  es: 'Usa la forma diccionario 会う antes del sustantivo 約束, nunca el cortés 会います.',
                },
              },
              {
                triggerTileId: 'atta',
                message: {
                  en: 'The appointment is coming up, not in the past—use dictionary form 会う 約束!',
                  es: 'El compromiso es a futuro, todavía no pasó: usa la forma diccionario 会う 約束.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですか！じゃあ、また 今度[こんど] 一緒[いっしょ]に 食[た]べましょうね！',
                kana: 'そうですか！じゃあ、また こんど いっしょに たべましょうね！',
                romaji: 'Sou desu ka! Jaa, mata kondo issho ni tabemashou ne!',
              },
              translation: {
                en: 'I see! Then let’s eat cake together next time!',
                es: '¡Entiendo! ¡Entonces vamos a comer pastel juntos la próxima vez!',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act22-1': {
        jp: {
          ruby: 'きょうは デパートで けんじさんにも 会[あ]って、とても 楽[たの]しかったですね！',
          kana: 'きょうは デパートで けんじさんにも あって、とても たのしかったですね！',
          romaji: 'Kyou wa depaato de Kenji-san ni mo atte, totemo tanoshikatta desu ne!',
          tts: '今日は、デパートでけんじさんにもあって、とてもたのしかったですね！',
        },
        tr: {
          en: 'We ran into Kenji at the department store too—today was so much fun!',
          es: '¡Además nos encontramos con Kenji en la tienda departamental! ¡Hoy estuvo genial!',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp22-1',
        formula: '(普通形[ふつうけい]) + N',
        title: {
          en: 'Noun Modification (Relative Clauses)',
          es: 'Oraciones modificadoras (cláusulas relativas)',
        },
        explanation: {
          en: 'Any plain-form clause can sit directly in front of a noun to describe it—no "who/which/that" word is used in Japanese. For な-adjectives keep な, and for nouns use の.',
          es: 'Cualquier cláusula en forma llana puede ir directamente delante de un sustantivo para describirlo, sin usar "que" ni "quien". Con adjetivos -na se agrega な y con sustantivos, の.',
        },
        example: {
          ruby: 'きのう デパートで 買[か]った コートです。',
          kana: 'きのう デパートで かった コートです。',
          romaji: 'Kinou depaato de katta kooto desu.',
        },
        exampleTranslation: {
          en: 'It is the coat I bought at the department store yesterday.',
          es: 'Es el abrigo que compré ayer en la tienda departamental.',
        },
      },
      {
        id: 'gp22-2',
        formula: '(N が + 普通形[ふつうけい]) + N',
        title: {
          en: 'Subject Particle が Inside Clauses',
          es: 'El sujeto interno lleva が (nunca は)',
        },
        explanation: {
          en: 'When a modifying clause has its own subject ("the photo THAT MIKA took"), replace は with が inside the clause: みかさんが 撮った 写真.',
          es: 'Cuando la cláusula relativa tiene su propio sujeto ("la foto QUE sacó MIKA"), cambia は por が dentro de la cláusula: みかさんが 撮った 写真.',
        },
        example: {
          ruby: 'これは みかさんが 撮[と]った 写真[しゃしん]です。',
          kana: 'これは みかさんが とった しゃしんです。',
          romaji: 'Kore wa Mika-san ga totta shashin desu.',
        },
        exampleTranslation: {
          en: 'This is the photo that Mika took.',
          es: 'Esta es la foto que sacó Mika.',
        },
      },
      {
        id: 'gp22-3',
        formula: 'V-辞書形[じしょけい] + 時間[じかん]・約束[やくそく]・用事[ようじ] が あります',
        title: {
          en: 'Having Time, Plans, or Errands',
          es: 'Tener tiempo, compromisos o asuntos pendientes',
        },
        explanation: {
          en: 'Attach 時間 (time), 約束 (promise/appointment), or 用事 (errand) directly after a dictionary-form verb to say what you have time or a plan to do.',
          es: 'Coloca 時間 (tiempo), 約束 (cita / compromiso) o 用事 (asunto pendiente) justo después de un verbo en forma diccionario para expresar qué plan o tiempo tienes.',
        },
        example: {
          ruby: '友達[ともだち]に 会[あ]う 約束[やくそく]が あります。',
          kana: 'ともだちに あう やくそくが あります。',
          romaji: 'Tomodachi ni au yakusoku ga arimasu.',
        },
        exampleTranslation: {
          en: 'I have an appointment to meet a friend.',
          es: 'Tengo el compromiso de ver a un amigo.',
        },
      },
      {
        id: 'gp22-4',
        formula: '着[き]ます・はきます・かぶります・かけます',
        title: {
          en: 'Japanese Verbs for Wearing Clothes',
          es: 'Verbos japoneses para vestirse',
        },
        explanation: {
          en: '着ます (Group II): shirts, coats, kimono. はきます (Group I): pants, skirts, shoes, socks. かぶります (Group I): hats. かけます (Group II): glasses. Use 〜ている for currently wearing!',
          es: '着ます (Grupo II): camisas, abrigos, kimono. はきます (Grupo I): pantalones, faldas, zapatos, medias / calcetines. かぶります (Grupo I): sombreros y gorras. かけます (Grupo II): lentes. ¡Usa 〜ている para "llevar puesto"!',
        },
        example: {
          ruby: 'めがねを かけている 人[ひと]は けんじさんです。',
          kana: 'めがねを かけている ひとは けんじさんです。',
          romaji: 'Megane o kakete iru hito wa Kenji-san desu.',
          tts: 'めがねを かけている ひとは けんじさんです。',
        },
        exampleTranslation: {
          en: 'The person wearing glasses is Kenji.',
          es: 'La persona que lleva lentes es Kenji.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v22-1',
        jp: { ruby: '着[き]ます', kana: 'きます', romaji: 'kimasu', tts: 'きます' },
        meaning: { en: 'to wear (shirt / coat / upper body)', es: 'ponerse / vestir (camisa / abrigo)' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v22-2',
        jp: { ruby: 'はきます', kana: 'はきます', romaji: 'hakimasu' },
        meaning: { en: 'to wear (shoes / pants / skirt)', es: 'ponerse (zapatos / pantalón / falda)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v22-3',
        jp: { ruby: 'かぶります', kana: 'かぶります', romaji: 'kaburimasu' },
        meaning: { en: 'to wear (hat / cap)', es: 'ponerse (sombrero / gorra)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v22-4',
        jp: { ruby: 'かけます', kana: 'かけます', romaji: 'kakemasu' },
        meaning: { en: 'to wear (glasses)', es: 'ponerse (lentes)' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v22-5',
        jp: { ruby: '生[う]まれます', kana: 'うまれます', romaji: 'umaremasu' },
        meaning: { en: 'to be born', es: 'nacer' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v22-6',
        jp: { ruby: 'コート', kana: 'コート', romaji: 'kooto' },
        meaning: { en: 'coat', es: 'abrigo' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v22-7',
        jp: { ruby: 'スーツ', kana: 'スーツ', romaji: 'suutsu' },
        meaning: { en: 'suit', es: 'traje' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v22-8',
        jp: { ruby: 'セーター', kana: 'セーター', romaji: 'seetaa' },
        meaning: { en: 'sweater', es: 'suéter' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v22-9',
        jp: { ruby: '帽子[ぼうし]', kana: 'ぼうし', romaji: 'boushi', tts: 'ぼうし' },
        meaning: { en: 'hat / cap', es: 'sombrero / gorra' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v22-10',
        jp: { ruby: 'めがね', kana: 'めがね', romaji: 'megane' },
        meaning: { en: 'glasses', es: 'lentes / anteojos' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v22-11',
        jp: { ruby: '約束[やくそく]', kana: 'やくそく', romaji: 'yakusoku' },
        meaning: { en: 'promise / appointment', es: 'promesa / cita / compromiso' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v22-12',
        jp: { ruby: '用事[ようじ]', kana: 'ようじ', romaji: 'youji' },
        meaning: { en: 'errand / business to take care of', es: 'asunto pendiente / diligencia' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v22-13',
        jp: { ruby: '庭[にわ]', kana: 'にわ', romaji: 'niwa' },
        meaning: { en: 'garden / yard', es: 'jardín' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v22-14',
        jp: { ruby: '家賃[やちん]', kana: 'やちん', romaji: 'yachin' },
        meaning: { en: 'rent', es: 'alquiler / renta' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
    ],
    completeTitle: {
      en: 'Chapter 22 Clear · Relative Clauses Mastered!',
      es: '¡Capítulo 22 completado · Cláusulas relativas dominadas!',
    },
    completeBody: {
      en: 'You can now build rich, descriptive Japanese noun phrases—from pointing out friends by what they wear to explaining plans and errands!',
      es: 'Ya puedes construir descripciones completas en japonés: desde señalar amigos por su ropa hasta explicar tus compromisos y planes.',
    },
  },

  // =========================================================================
  // CHAPTER 23 — 〜とき & Natural Conditionals 〜と
  // =========================================================================
  {
    id: 23,
    unit: 'u5',
    title: {
      en: 'Ch. 23 · "When" (〜とき) & Natural "If/When" (〜と)',
      es: 'Cap. 23 · "Cuando" (〜とき) y condicional natural (〜と)',
    },
    grammarSummary: {
      en: 'Connect time situations with 〜とき (V / い-adj / な-adj な / N の) and describe automatic results, machines, and street directions with V-辞書形 と、〜.',
      es: 'Conecta momentos con 〜とき (V / adj. -i / adj. -na + な / sust. + の) y explica resultados automáticos, máquinas y direcciones con V-辞書形 と、〜.',
    },
    keyPattern: '〜とき ／ V-辞書形[じしょけい] と、〜',
    sceneTint: 'rain',
    acts: [
      {
        id: 'act23-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：雨[あめ]の 路地[ろじ]で 道案内[みちあんない]と 自販機[じはんき]',
          kana: 'だいいちまく：あめの ろじで みちあんないと じはんき',
          romaji: 'Dai-ichimaku: Ame no roji de michiannai to jihanki',
          tts: 'だいいちまく、あめの ろじで みちあんないと じはんき',
        },
        title: {
          en: 'Act 1 · Directions & Machines in the Rainy Alley',
          es: 'Acto 1 · Direcciones y máquinas en el callejón lluvioso',
        },
        timeOfDay: { en: 'Sunday · 4:20 PM', es: 'Domingo · 16:20' },
        location: { en: 'Yanaka Rainy Bakery Street', es: 'Calle de la panadería bajo la lluvia (Yanaka)' },
        characterId: 'kenji',
        backgroundUrl: '/art/scene-rainy-alley.jpg',
        introLine: {
          ruby: '雨[あめ]の とき、この 路地[ろじ]は とても 静[しず]かですね！あ、あの 赤[あか]い 自動販売機[じどうはんばいき]の 使[つか]い方[かた]が わかりますか。',
          kana: 'あめの とき、この ろじは とても しずかですね！あ、あの あかい じどうはんばいきの つかいかたが わかりますか。',
          romaji:
            'Ame no toki, kono roji wa totemo shizuka desu ne! A, ano akai jidouhanbaiki no tsukaikata ga wakarimasu ka.',
          tts: 'あめの とき、この ろじは とても しずかですね！あ、あの あかい じどうはんばいきの つかいかたが わかりますか。',
        },
        introTranslation: {
          en: 'When it rains, this alley is so quiet, isn’t it? Oh, do you know how to use that red vending machine?',
          es: 'Cuando llueve, este callejón es muy tranquilo, ¿verdad? Oye, ¿sabes cómo se usa esa máquina expendedora roja?',
        },
        stampTitle: {
          en: 'Yanaka Navigator Stamp',
          es: 'Sello · Navegante de Yanaka',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard 23 · Rainy Corner Navigation',
            es: 'Postal 23 · Orientación en la esquina lluviosa',
          },
          jp: {
            ruby: '雨[あめ]の とき、よく バスで 駅[えき]へ 行[い]きます。きょう けんじさんと 歩[ある]きました。この 角[かど]を 右[みぎ]へ 曲[ま]がると、おいしい パン屋[や]が あります。ボタンを 押[お]すと、すぐ おつりが 出[で]ました！',
            kana: 'あめの とき、よく バスで えきへ いきます。きょう けんじさんと あるきました。この かどを みぎへ まがると、おいしい パンやが あります。ボタンを おすと、すぐ おつりが でました！',
            romaji:
              'Ame no toki, yoku basu de eki e ikimasu. Kyou Kenji-san to arukimashita. Kono kado o migi e magaru to, oishii panya ga arimasu. Botan o osu to, sugu otsuri ga demashita!',
            tts: 'あめの とき、よく バスで えきへ いきます。きょう けんじさんと あるきました。この かどを みぎへ まがると、おいしい パンやが あります。ボタンを おすと、すぐ おつりが でました！',
          },
          translation: {
            en: 'When it rains, I often go to the station by bus. Today I walked with Kenji. When you turn right at this corner, there is a delicious bakery. When you press the button, change comes right out!',
            es: 'Cuando llueve, suelo ir en bus a la estación. Hoy caminé con Kenji. Al doblar a la derecha en esta esquina, hay una panadería riquísima. ¡Al apretar el botón, el cambio salió enseguida!',
          },
        },
        hotspots: [
          {
            id: 'hs23-1',
            x: 59,
            y: 55,
            label: { en: 'Red Vending Machine', es: 'Máquina expendedora roja' },
            word: {
              ruby: 'ボタンを 押[お]します',
              kana: 'ボタンを おします',
              romaji: 'botan o oshimasu',
              tts: 'ボタンを おします',
            },
            example: {
              ruby: 'この ボタンを 押[お]すと、おつりが 出[で]ます。',
              kana: 'この ボタンを おすと、おつりが でます。',
              romaji: 'Kono botan o osu to, otsuri ga demasu.',
              tts: 'この ボタンを おすと、おつりが でます。',
            },
            exampleTranslation: {
              en: 'When you press this button, change comes out.',
              es: 'Cuando aprietas este botón, sale el cambio.',
            },
            grammarTip: {
              en: 'V-辞書形 + と describes an automatic, guaranteed result—perfect for explaining how machines work!',
              es: 'Forma diccionario + と expresa un resultado automático y seguro: ¡ideal para explicar cómo funcionan las máquinas!',
            },
            puzzle: {
              type: 'vending',
              prompt: {
                en: 'Read the label on the red vending machine carefully. What happens when you press this button?',
                es: 'Lee con atención el aviso de la máquina expendedora roja. ¿Qué pasa al apretar este botón?',
              },
              promptJp: {
                ruby: 'お金[かね]を 入[い]れて、この ボタンを 押[お]すと、おつりが 出[で]ます。',
                kana: 'おかねを いれて、この ボタンを おすと、おつりが でます。',
                romaji: 'Okane o irete, kono botan o osu to, otsuri ga demasu.',
                tts: 'おかねを いれて、この ボタンを おすと、おつりが でます。',
              },
              options: [
                {
                  id: 'ch23-opt-1',
                  label: { en: 'Change comes out', es: 'Sale el cambio (vuelto)' },
                  jp: {
                    ruby: 'おつりが 出[で]ます',
                    kana: 'おつりが でます',
                    romaji: 'otsuri ga demasu',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Clink! Coins drop into the tray—おつりが 出ます means "change comes out"!',
                    es: '¡Clinc! Caen las monedas en la ranura: おつりが 出ます significa "sale el cambio".',
                  },
                },
                {
                  id: 'ch23-opt-2',
                  label: { en: 'A train ticket comes out', es: 'Sale un boleto de tren' },
                  jp: {
                    ruby: '切符[きっぷ]が 出[で]ます',
                    kana: 'きっぷが でます',
                    romaji: 'kippu ga demasu',
                  },
                  isCorrect: false,
                  feedback: {
                    en: '切符 means ticket! Look closely at the word おつり ("change").',
                    es: '切符 significa boleto. Fíjate bien en la palabra おつり ("cambio / vuelto").',
                  },
                },
                {
                  id: 'ch23-opt-3',
                  label: { en: 'The machine breaks down', es: 'La máquina se descompone' },
                  jp: {
                    ruby: '故障[こしょう]します',
                    kana: 'こしょうします',
                    romaji: 'koshou shimasu',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'No worries, the machine works fine! おつりが 出ます means change comes out.',
                    es: '¡No te preocupes, la máquina funciona bien! おつりが 出ます significa que sale el cambio.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Vending Machine Pro Stamp',
                es: 'Sello · Experto en expendedoras',
              },
            },
          },
          {
            id: 'hs23-2',
            x: 50,
            y: 41,
            label: { en: 'Pedestrian Signal & Crosswalk', es: 'Semáforo peatonal y cruce' },
            word: {
              ruby: '道[みち]を 渡[わた]ります',
              kana: 'みちを わたります',
              romaji: 'michi o watarimasu',
              tts: 'みちを わたります',
            },
            example: {
              ruby: '信号[しんごう]が 青[あお]の とき、道[みち]を 渡[わた]ります。',
              kana: 'しんごうが あおの とき、みちを わたります。',
              romaji: 'Shingou ga ao no toki, michi o watarimasu.',
              tts: 'しんごうが あおの とき、みちを わたります。',
            },
            exampleTranslation: {
              en: 'When the traffic light is green, I cross the street.',
              es: 'Cuando el semáforo está en verde, cruzo la calle.',
            },
            grammarTip: {
              en: 'Movement across or along a path (road, bridge, crosswalk) takes を: 道を 渡ります / 橋を 渡ります!',
              es: 'Cruzar o recorrer un camino (calle, puente, cruce) lleva を: 道を 渡ります / 橋を 渡ります.',
            },
          },
          {
            id: 'hs23-3',
            x: 84,
            y: 53,
            label: { en: 'Warm Corner Bakery', es: 'Panadería de la esquina' },
            word: {
              ruby: '角[かど]を 曲[ま]がると',
              kana: 'かどを まがると',
              romaji: 'kado o magaru to',
            },
            example: {
              ruby: 'この 角[かど]を 右[みぎ]へ 曲[ま]がると、パン屋[や]が あります。',
              kana: 'この かどを みぎへ まがると、パンやが あります。',
              romaji: 'Kono kado o migi e magaru to, panya ga arimasu.',
            },
            exampleTranslation: {
              en: 'If you turn right at this corner, there is a bakery.',
              es: 'Si doblas a la derecha en esta esquina, hay una panadería.',
            },
            grammarTip: {
              en: 'V-辞書形 + と is the #1 pattern for Japanese street directions: まっすぐ 行くと〜 / 右へ 曲がると〜!',
              es: 'Forma diccionario + と es la estructura más usada para dar direcciones en japonés: まっすぐ 行くと〜 / 右へ 曲がると〜.',
            },
          },
          {
            id: 'hs23-4',
            x: 24,
            y: 71,
            label: { en: 'Green Tokyo Taxi', es: 'Taxi verde de Tokio' },
            word: {
              ruby: '雨[あめ]の とき',
              kana: 'あめの とき',
              romaji: 'ame no toki',
              tts: 'あめの とき',
            },
            example: {
              ruby: '雨[あめ]の とき、よく タクシーに 乗[の]ります。',
              kana: 'あめの とき、よく タクシーに のります。',
              romaji: 'Ame no toki, yoku takushii ni norimasu.',
              tts: 'あめの とき、よく タクシーに のります。',
            },
            exampleTranslation: {
              en: 'When it rains, I often take a taxi.',
              es: 'Cuando llueve, muchas veces tomo un taxi.',
            },
            grammarTip: {
              en: 'Nouns connect to とき with の (雨の とき, 子供の とき), while な-adjectives use な (暇な とき)!',
              es: 'Los sustantivos se unen a とき con の (雨の とき, 子供の とき), mientras que los adjetivos -na usan な (暇な とき).',
            },
          },
        ],
        challenges: [
          {
            id: 'c23-1',
            chapter: 23,
            grammarTag: 'N の とき · 時[とき]を表[あらわ]す節[せつ]',
            npcLine: {
              ruby: 'きょうは 雨[あめ]ですね。いつも どうやって 会社[かいしゃ]へ 行[い]きますか。',
              kana: 'きょうは あめですね。いつも どうやって かいしゃへ いきますか。',
              romaji: 'Kyou wa ame desu ne. Itsumo douyatte kaisha e ikimasu ka.',
              tts: 'きょうは あめですね。いつも どうやって かいしゃへ いきますか。',
            },
            npcTranslation: {
              en: 'It’s raining today. How do you usually go to work?',
              es: 'Hoy está lloviendo. ¿Cómo vas normalmente al trabajo?',
            },
            prompt: {
              en: 'Say: "When it’s rainy, I go by bus."',
              es: 'Di: "Cuando llueve, voy en bus."',
            },
            tiles: [
              {
                id: 'ame',
                jp: { ruby: '雨[あめ]', kana: 'あめ', romaji: 'ame', tts: 'あめ' },
                role: 'noun',
                gloss: { en: 'rain', es: 'lluvia' },
              },
              {
                id: 'no',
                jp: { ruby: 'の', kana: 'の', romaji: 'no' },
                role: 'particle',
                gloss: { en: 'particle (no)', es: 'partícula (no)' },
              },
              {
                id: 'na',
                jp: { ruby: 'な', kana: 'な', romaji: 'na' },
                role: 'particle',
                gloss: { en: 'particle (na)', es: 'partícula (na)' },
              },
              {
                id: 'da',
                jp: { ruby: 'だ', kana: 'だ', romaji: 'da' },
                role: 'particle',
                gloss: { en: 'copula (da)', es: 'cópula (da)' },
              },
              {
                id: 'toki',
                jp: { ruby: 'とき、', kana: 'とき、', romaji: 'toki,' },
                role: 'time',
                gloss: { en: 'when', es: 'cuando' },
              },
              {
                id: 'basude',
                jp: { ruby: 'バスで', kana: 'バスで', romaji: 'basu de' },
                role: 'noun',
                gloss: { en: 'by bus', es: 'en bus' },
              },
              {
                id: 'ikimasu',
                jp: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
                role: 'verb',
                gloss: { en: 'go', es: 'voy' },
              },
            ],
            acceptedTileSequences: [['ame', 'no', 'toki', 'basude', 'ikimasu']],
            solution: {
              ruby: '雨[あめ]の とき、バスで 行[い]きます。',
              kana: 'あめの とき、バスで いきます。',
              romaji: 'Ame no toki, basu de ikimasu.',
              tts: 'あめの とき、バスで いきます。',
            },
            grammarNote: {
              en: 'Because とき ("time/when") is a noun, another noun connects to it with の: 雨の とき ("when it is rainy").',
              es: 'Como とき ("momento/cuando") funciona como sustantivo, otro sustantivo se conecta con の: 雨の とき ("cuando llueve").',
            },
            mistakeHints: [
              {
                triggerTileId: 'na',
                message: {
                  en: 'な is for な-adjectives (暇な とき). 雨 is a noun, so link it with の: 雨の とき!',
                  es: 'な es para adjetivos -na (暇な とき). 雨 es un sustantivo, así que únelo con の: 雨の とき.',
                },
              },
              {
                triggerTileId: 'da',
                message: {
                  en: 'Never put だ directly before とき! Nouns take の: 雨の とき.',
                  es: 'Nunca pongas だ justo antes de とき. Los sustantivos llevan の: 雨の とき.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですか！バスは とても 便利[べんり]ですね。',
                kana: 'そうですか！バスは とても べんりですね。',
                romaji: 'Sou desu ka! Basu wa totemo benri desu ne.',
                tts: 'そうですか！バスは とても べんりですね。',
              },
              translation: {
                en: 'I see! The bus is super convenient!',
                es: '¡Entiendo! El bus es muy práctico.',
              },
            },
          },
          {
            id: 'c23-2',
            chapter: 23,
            grammarTag: 'な形容詞[けいようし] な + とき',
            npcLine: {
              ruby: '週末[しゅうまつ]は いつも 何[なに]を していますか。',
              kana: 'しゅうまつは いつも なにを していますか。',
              romaji: 'Shuumatsu wa itsumo nani o shite imasu ka.',
              tts: 'しゅうまつは いつも なにを していますか。',
            },
            npcTranslation: {
              en: 'What do you usually do on weekends?',
              es: '¿Qué haces normalmente los fines de semana?',
            },
            prompt: {
              en: 'Answer: "When I’m free, I read books at a café."',
              es: 'Responde: "Cuando tengo tiempo libre, leo libros en la cafetería."',
            },
            tiles: [
              {
                id: 'himana',
                jp: { ruby: '暇[ひま]な', kana: 'ひまな', romaji: 'hima na' },
                role: 'adj',
                gloss: { en: 'free (hima na)', es: 'libre (hima na)' },
              },
              {
                id: 'himano',
                jp: { ruby: '暇[ひま]の', kana: 'ひまの', romaji: 'hima no' },
                role: 'adj',
                gloss: { en: 'free (hima no)', es: 'libre (hima no)' },
              },
              {
                id: 'hima',
                jp: { ruby: '暇[ひま]', kana: 'ひま', romaji: 'hima' },
                role: 'adj',
                gloss: { en: 'free (hima)', es: 'libre (hima)' },
              },
              {
                id: 'toki',
                jp: { ruby: 'とき、', kana: 'とき、', romaji: 'toki,' },
                role: 'time',
                gloss: { en: 'when', es: 'cuando' },
              },
              {
                id: 'kissatende',
                jp: { ruby: '喫茶店[きっさてん]で', kana: 'きっさてんで', romaji: 'kissaten de' },
                role: 'noun',
                gloss: { en: 'at a café', es: 'en la cafetería' },
              },
              {
                id: 'hono',
                jp: { ruby: '本[ほん]を', kana: 'ほんを', romaji: 'hon o' },
                role: 'noun',
                gloss: { en: 'books (obj.)', es: 'libros (obj.)' },
              },
              {
                id: 'yomimasu',
                jp: { ruby: '読[よ]みます', kana: 'よみます', romaji: 'yomimasu' },
                role: 'verb',
                gloss: { en: 'read', es: 'leo' },
              },
            ],
            acceptedTileSequences: [['himana', 'toki', 'kissatende', 'hono', 'yomimasu']],
            solution: {
              ruby: '暇[ひま]な とき、喫茶店[きっさてん]で 本[ほん]を 読[よ]みます。',
              kana: 'ひまな とき、きっさてんで ほんを よみます。',
              romaji: 'Hima na toki, kissaten de hon o yomimasu.',
            },
            grammarNote: {
              en: 'な-adjectives keep な right before とき: 暇な とき ("when free"). Contrast with nouns (雨の とき) and い-adjectives (忙しい とき)!',
              es: 'Los adjetivos -na llevan な antes de とき: 暇な とき ("cuando estoy libre"). Compáralo con los sustantivos (雨の とき) y los adjetivos -i (忙しい とき).',
            },
            mistakeHints: [
              {
                triggerTileId: 'himano',
                message: {
                  en: '暇 is a な-adjective, so connect it to とき with な (暇な とき), not の!',
                  es: '暇 es un adjetivo -na, así que únelo a とき con な (暇な とき), no con の.',
                },
              },
              {
                triggerTileId: 'hima',
                message: {
                  en: 'Don’t drop な! な-adjectives need な before the noun とき: 暇な とき.',
                  es: '¡No omitas な! Los adjetivos -na necesitan な antes de とき: 暇な とき.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いいですね！ぼくも 喫茶店[きっさてん]で 本[ほん]を 読[よ]む ことが 好[す]きですよ！',
                kana: 'いいですね！ぼくも きっさてんで ほんを よむ ことが すきですよ！',
                romaji: 'Ii desu ne! Boku mo kissaten de hon o yomu koto ga suki desu yo!',
                tts: 'いいですね！ぼくも きっさてんで ほんを よむ ことが すきですよ！',
              },
              translation: {
                en: 'How nice! I love reading books at a café too!',
                es: '¡Qué buen plan! A mí también me encanta leer libros en una cafetería.',
              },
            },
          },
          {
            id: 'c23-3',
            chapter: 23,
            grammarTag: 'V-辞書形[じしょけい] とき · 動作[どうさ]の前[まえ]',
            npcLine: {
              ruby: '図書館[としょかん]で 本[ほん]を 借[か]りたいですが、何[なに]が 要[い]りますか。',
              kana: 'としょかんで ほんを かりたいですが、なにが いりますか。',
              romaji: 'Toshokan de hon o karitai desu ga, nani ga irimasu ka.',
              tts: 'としょかんで ほんを かりたいですが、なにが いりますか。',
            },
            npcTranslation: {
              en: 'I want to borrow a book at the library—what do I need?',
              es: 'Quiero pedir prestado un libro en la biblioteca, ¿qué necesito?',
            },
            prompt: {
              en: 'Say: "When you borrow a book, you need a card."',
              es: 'Di: "Cuando pides prestado un libro, necesitas una tarjeta."',
            },
            tiles: [
              {
                id: 'hono',
                jp: { ruby: '本[ほん]を', kana: 'ほんを', romaji: 'hon o' },
                role: 'noun',
                gloss: { en: 'book (obj.)', es: 'libro (obj.)' },
              },
              {
                id: 'kariru',
                jp: { ruby: '借[か]りる', kana: 'かりる', romaji: 'kariru' },
                role: 'verb',
                gloss: { en: 'borrow (kariru)', es: 'pedir prestado (kariru)' },
              },
              {
                id: 'karimasu',
                jp: { ruby: '借[か]ります', kana: 'かります', romaji: 'karimasu' },
                role: 'verb',
                gloss: { en: 'borrow (karimasu)', es: 'pedir prestado (karimasu)' },
              },
              {
                id: 'karita',
                jp: { ruby: '借[か]りた', kana: 'かりた', romaji: 'karita' },
                role: 'verb',
                gloss: { en: 'borrow (karita)', es: 'pedir prestado (karita)' },
              },
              {
                id: 'toki',
                jp: { ruby: 'とき、', kana: 'とき、', romaji: 'toki,' },
                role: 'time',
                gloss: { en: 'when', es: 'cuando' },
              },
              {
                id: 'kaadoga',
                jp: { ruby: 'カードが', kana: 'カードが', romaji: 'kaado ga' },
                role: 'noun',
                gloss: { en: 'card (subj.)', es: 'tarjeta (suj.)' },
              },
              {
                id: 'irimasu',
                jp: { ruby: '要[い]ります', kana: 'いります', romaji: 'irimasu' },
                role: 'verb',
                gloss: { en: 'need', es: 'necesitar' },
              },
            ],
            acceptedTileSequences: [['hono', 'kariru', 'toki', 'kaadoga', 'irimasu']],
            solution: {
              ruby: '本[ほん]を 借[か]りる とき、カードが 要[い]ります。',
              kana: 'ほんを かりる とき、カードが いります。',
              romaji: 'Hon o kariru toki, kaado ga irimasu.',
            },
            grammarNote: {
              en: 'V-辞書形 とき means before/at the time of doing V (you need the card to borrow the book). V-た とき means AFTER finishing V!',
              es: 'Forma diccionario + とき indica antes o al momento de hacer la acción (necesitas la tarjeta para pedir el libro). Forma -ta + とき significa DESPUÉS de haber terminado la acción.',
            },
            mistakeHints: [
              {
                triggerTileId: 'karimasu',
                message: {
                  en: 'Use plain dictionary form 借りる before とき, never polite 借ります!',
                  es: 'Usa la forma diccionario 借りる antes de とき, nunca el cortés 借ります.',
                },
              },
              {
                triggerTileId: 'karita',
                message: {
                  en: '借りた とき would mean AFTER already borrowing it! Use dictionary form 借りる とき.',
                  es: '借りた とき significaría DESPUÉS de ya haberlo pedido prestado. Usa la forma diccionario 借りる とき.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ありがとう！カードは もう 持[も]っていますから、安心[あんしん]です！',
                kana: 'ありがとう！カードは もう もっていますから、あんしんです！',
                romaji: 'Arigatou! Kaado wa mou motte imasu kara, anshin desu!',
              },
              translation: {
                en: 'Thanks! I already have my card, so I’m all set!',
                es: '¡Gracias! Ya tengo mi tarjeta, así que sin problema.',
              },
            },
          },
          {
            id: 'c23-4',
            chapter: 23,
            grammarTag: 'V-辞書形[じしょけい] と · 機械[きかい]の操作[そうさ]',
            npcLine: {
              ruby: 'あれ、おつりが 出[で]ませんよ。どう しますか。',
              kana: 'あれ、おつりが でませんよ。どう しますか。',
              romaji: 'Are, otsuri ga demasen yo. Dou shimasu ka.',
            },
            npcTranslation: {
              en: 'Huh, the change isn’t coming out. What do I do?',
              es: 'Qué raro, no sale el cambio. ¿Qué hago?',
            },
            prompt: {
              en: 'Explain how the machine works: "When you press this button, change comes out."',
              es: 'Explica cómo funciona la máquina: "Cuando presionas este botón, sale el cambio."',
            },
            tiles: [
              {
                id: 'kono',
                jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
                role: 'adj',
                gloss: { en: 'this (+ noun)', es: 'este (+ sust.)' },
              },
              {
                id: 'botano',
                jp: { ruby: 'ボタンを', kana: 'ボタンを', romaji: 'botan o' },
                role: 'noun',
                gloss: { en: 'button (obj.)', es: 'botón (obj.)' },
              },
              {
                id: 'osu',
                jp: { ruby: '押[お]す', kana: 'おす', romaji: 'osu', tts: 'おす' },
                role: 'verb',
                gloss: { en: 'press (osu)', es: 'presionar (osu)' },
              },
              {
                id: 'oshimasu',
                jp: { ruby: '押[お]します', kana: 'おします', romaji: 'oshimasu', tts: 'おします' },
                role: 'verb',
                gloss: { en: 'press (oshimasu)', es: 'presionar (oshimasu)' },
              },
              {
                id: 'oshita',
                jp: { ruby: '押[お]した', kana: 'おした', romaji: 'oshita', tts: 'おした' },
                role: 'verb',
                gloss: { en: 'press (oshita)', es: 'presionar (oshita)' },
              },
              {
                id: 'to',
                jp: { ruby: 'と、', kana: 'と、', romaji: 'to,' },
                role: 'particle',
                gloss: { en: 'whenever / then (to)', es: 'al hacer / entonces (to)' },
              },
              {
                id: 'otsuriga',
                jp: { ruby: 'おつりが', kana: 'おつりが', romaji: 'otsuri ga' },
                role: 'noun',
                gloss: { en: 'change (subj.)', es: 'cambio (suj.)' },
              },
              {
                id: 'demasu',
                jp: { ruby: '出[で]ます', kana: 'でます', romaji: 'demasu' },
                role: 'verb',
                gloss: { en: 'comes out', es: 'sale' },
              },
            ],
            acceptedTileSequences: [['kono', 'botano', 'osu', 'to', 'otsuriga', 'demasu']],
            solution: {
              ruby: 'この ボタンを 押[お]すと、おつりが 出[で]ます。',
              kana: 'この ボタンを おすと、おつりが でます。',
              romaji: 'Kono botan o osu to, otsuri ga demasu.',
              tts: 'この ボタンを おすと、おつりが でます。',
            },
            grammarNote: {
              en: 'Use [V-辞書形] + と、〜 for automatic cause-and-effect results like pressing buttons or turning dials. Never use past tense or ます before と!',
              es: 'Usa [forma diccionario] + と、〜 para efectos automáticos como presionar botones o girar perillas. ¡Nunca uses pasado ni ます antes de と!',
            },
            mistakeHints: [
              {
                triggerTileId: 'oshimasu',
                message: {
                  en: 'Always use dictionary form before conditional と: 押すと (not 押しますと)!',
                  es: 'Usa siempre la forma diccionario antes del condicional と: 押すと (no 押しますと).',
                },
              },
              {
                triggerTileId: 'oshita',
                message: {
                  en: 'Never use past た-form before と! Conditional と always takes dictionary form 押すと.',
                  es: 'Nunca uses la forma -ta antes de と: el condicional と siempre lleva forma diccionario (押すと).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'おお、本当[ほんとう]だ！100円[ひゃくえん] 出[で]ました！ありがとう！',
                kana: 'おお、ほんとうだ！ひゃくえん でました！ありがとう！',
                romaji: 'Oo, hontou da! Hyaku-en demashita! Arigatou!',
                tts: 'おお、ほんとうだ！ひゃくえん でました！ありがとう！',
              },
              translation: {
                en: 'Whoa, it worked! 100 yen came out! Thanks!',
                es: '¡Oh, es verdad! ¡Salieron 100 yenes! ¡Gracias!',
              },
            },
          },
          {
            id: 'c23-5',
            chapter: 23,
            grammarTag: 'V-辞書形[じしょけい] と · 道案内[みちあんない]',
            npcLine: {
              ruby: 'すみません、ここから 駅[えき]へ どうやって 行[い]きますか。',
              kana: 'すみません、ここから えきへ どうやって いきますか。',
              romaji: 'Sumimasen, koko kara eki e douyatte ikimasu ka.',
            },
            npcTranslation: {
              en: 'Excuse me, how do I get to the station from here?',
              es: 'Disculpa, ¿cómo llego a la estación desde aquí?',
            },
            prompt: {
              en: 'Give clear directions: "If you go straight, the station is on the left."',
              es: 'Da indicaciones claras: "Si sigues derecho, la estación está a la izquierda."',
            },
            tiles: [
              {
                id: 'massugu',
                jp: { ruby: 'まっすぐ', kana: 'まっすぐ', romaji: 'massugu' },
                role: 'expr',
                gloss: { en: 'straight ahead', es: 'derecho' },
              },
              {
                id: 'iku',
                jp: { ruby: '行[い]く', kana: 'いく', romaji: 'iku' },
                role: 'verb',
                gloss: { en: 'go (iku)', es: 'ir (iku)' },
              },
              {
                id: 'ikimasu',
                jp: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
                role: 'verb',
                gloss: { en: 'go (ikimasu)', es: 'ir (ikimasu)' },
              },
              {
                id: 'itta',
                jp: { ruby: '行[い]った', kana: 'いった', romaji: 'itta' },
                role: 'verb',
                gloss: { en: 'go (itta)', es: 'ir (itta)' },
              },
              {
                id: 'to',
                jp: { ruby: 'と、', kana: 'と、', romaji: 'to,' },
                role: 'particle',
                gloss: { en: 'if / when (to)', es: 'si / al ir (to)' },
              },
              {
                id: 'hidarini',
                jp: { ruby: '左[ひだり]に', kana: 'ひだりに', romaji: 'hidari ni' },
                role: 'noun',
                gloss: { en: 'on the left', es: 'a la izquierda' },
              },
              {
                id: 'ekiga',
                jp: { ruby: '駅[えき]が', kana: 'えきが', romaji: 'eki ga' },
                role: 'noun',
                gloss: { en: 'station (subj.)', es: 'estación (suj.)' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'is / exists', es: 'está / hay' },
              },
            ],
            acceptedTileSequences: [['massugu', 'iku', 'to', 'hidarini', 'ekiga', 'arimasu']],
            solution: {
              ruby: 'まっすぐ 行[い]くと、左[ひだり]に 駅[えき]が あります。',
              kana: 'まっすぐ いくと、ひだりに えきが あります。',
              romaji: 'Massugu iku to, hidari ni eki ga arimasu.',
            },
            grammarNote: {
              en: 'In street directions, V-辞書形 + と states what you will inevitably find ("Go straight, and on the left there’s the station"). Remember: never follow と with a request like ください!',
              es: 'Al dar direcciones, [forma diccionario] + と indica lo que encontrarás seguro ("Si sigues derecho, a la izquierda está la estación"). Recuerda: nunca pongas un pedido como ください después de と.',
            },
            mistakeHints: [
              {
                triggerTileId: 'itta',
                message: {
                  en: 'Use dictionary form 行くと (not past 行ったと) before conditional と!',
                  es: 'Usa la forma diccionario 行くと (no el pasado 行ったと) antes de と.',
                },
              },
              {
                triggerTileId: 'ikimasu',
                message: {
                  en: 'Switch 行きます to plain dictionary form before と: まっすぐ 行くと!',
                  es: 'Cambia 行きます a forma diccionario antes de と: まっすぐ 行くと.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'とても わかりやすい 道案内[みちあんない]ですね！ばっちりです！',
                kana: 'とても わかりやすい みちあんないですね！ばっちりです！',
                romaji: 'Totemo wakariyasui michiannai desu ne! Bacchiri desu!',
                tts: 'とても わかりやすい みちあんないですね！ばっちりです！',
              },
              translation: {
                en: 'What crystal-clear directions! Spot on!',
                es: '¡Qué indicaciones tan claras! ¡De diez!',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act23-1': {
        jp: {
          ruby: 'もう 東京[とうきょう]の 道[みち]も 自動販売機[じどうはんばいき]も ばっちりですね！また 歩[ある]きましょう。',
          kana: 'もう とうきょうの みちも じどうはんばいきも ばっちりですね！また あるきましょう。',
          romaji: 'Mou Toukyou no michi mo jidouhanbaiki mo bacchiri desu ne! Mata arukimashou.',
          tts: 'もう とうきょうの みちも じどうはんばいきも ばっちりですね！また あるきましょう。',
        },
        tr: {
          en: 'You’ve mastered Tokyo streets and vending machines! Let’s stroll again soon.',
          es: '¡Ya dominas tanto las calles de Tokio como las máquinas expendedoras! Volvamos a caminar pronto.',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp23-1',
        formula: {
          en: 'V(辞書[じしょ]・ない・た) ／ いAdj ／ なAdj な ／ N の + とき',
          es: 'V(辞書[じしょ]・ない・た) ／ い-Adj. ／ な-Adj. な ／ N の + とき',
        },
        title: {
          en: '"When ..." Clauses with とき',
          es: 'Cláusulas de "cuando..." con とき',
        },
        explanation: {
          en: 'Connect plain verbs or い-adjectives directly to とき, keep な for な-adjectives (暇な とき), and use の for nouns (雨の とき, 子供の とき).',
          es: 'Une verbos en forma llana o adjetivos -i directamente a とき; usa な con adjetivos -na (暇な とき) y の con sustantivos (雨の とき, 子供の とき).',
        },
        example: {
          ruby: '雨[あめ]の とき、バスで 行[い]きます。／ 暇[ひま]な とき、本[ほん]を 読[よ]みます。',
          kana: 'あめの とき、バスで いきます。／ ひまな とき、ほんを よみます。',
          romaji: 'Ame no toki, basu de ikimasu. / Hima na toki, hon o yomimasu.',
          tts: 'あめの とき、バスで いきます。ひまな とき、ほんを よみます。',
        },
        exampleTranslation: {
          en: 'When it rains, I go by bus. / When I’m free, I read books.',
          es: 'Cuando llueve, voy en bus. / Cuando tengo tiempo libre, leo libros.',
        },
      },
      {
        id: 'gp23-2',
        formula: 'V-辞書形[じしょけい] とき vs. V-た とき',
        title: {
          en: 'Before vs. After with とき',
          es: 'Antes vs. después con とき',
        },
        explanation: {
          en: 'V-辞書形 とき expresses before/during the action (本を 借りる とき = when borrowing a book). V-た とき expresses AFTER the action is completed (日本へ 行った とき = once in Japan).',
          es: 'Forma diccionario + とき indica antes o durante la acción (本を 借りる とき = al pedir prestado un libro). Forma -ta + とき indica DESPUÉS de completarla (日本へ 行った とき = cuando llegué / estuve en Japón).',
        },
        example: {
          ruby: '本[ほん]を 借[か]りる とき、カードが 要[い]ります。',
          kana: 'ほんを かりる とき、カードが いります。',
          romaji: 'Hon o kariru toki, kaado ga irimasu.',
        },
        exampleTranslation: {
          en: 'When borrowing a book, you need a card.',
          es: 'Al pedir prestado un libro, necesitas una tarjeta.',
        },
      },
      {
        id: 'gp23-3',
        formula: 'V-辞書形[じしょけい] + と、〜（機械[きかい]・道案内[みちあんない]・自然現象[しぜんげんしょう]）',
        title: {
          en: 'Automatic Results & Directions with 〜と',
          es: 'Resultados automáticos y direcciones con 〜と',
        },
        explanation: {
          en: 'V-辞書形 + と states an inevitable result (pressing a button, turning a corner, changing seasons). The second half CANNOT contain a wish, invitation, or request (ください / ましょう)!',
          es: 'Forma diccionario + と expresa una consecuencia automática o inevitable (presionar un botón, doblar una esquina, un cambio de estación). ¡La segunda parte NO puede llevar pedidos ni invitaciones (ください / ましょう)!',
        },
        example: {
          ruby: 'この ボタンを 押[お]すと、おつりが 出[で]ます。',
          kana: 'この ボタンを おすと、おつりが でます。',
          romaji: 'Kono botan o osu to, otsuri ga demasu.',
          tts: 'この ボタンを おすと、おつりが でます。',
        },
        exampleTranslation: {
          en: 'When you press this button, change comes out.',
          es: 'Cuando presionas este botón, sale el cambio.',
        },
      },
      {
        id: 'gp23-4',
        formula: '道[みち]・橋[はし]・交差点[こうさてん] を 渡[わた]ります・歩[ある]きます・曲[ま]がります',
        title: {
          en: 'Motion Paths Marked with を',
          es: 'Recorridos y cruces marcados con を',
        },
        explanation: {
          en: 'Mark roads, bridges, intersections, and parks that you walk along or cross with を: 道を 渡ります (cross the street), 右へ 曲がります (turn right).',
          es: 'Marca con を las calles, puentes, cruces o parques que atraviesas o recorres: 道を 渡ります (cruzar la calle), 角を 曲がります (doblar la esquina).',
        },
        example: {
          ruby: 'まっすぐ 行[い]くと、左[ひだり]に 駅[えき]が あります。',
          kana: 'まっすぐ いくと、ひだりに えきが あります。',
          romaji: 'Massugu iku to, hidari ni eki ga arimasu.',
        },
        exampleTranslation: {
          en: 'If you go straight, the station is on the left.',
          es: 'Si sigues derecho, la estación está a la izquierda.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v23-1',
        jp: { ruby: '聞[き]きます', kana: 'ききます', romaji: 'kikimasu' },
        meaning: { en: 'to ask (a teacher / directions)', es: 'preguntar (a alguien)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v23-2',
        jp: { ruby: '回[まわ]します', kana: 'まわします', romaji: 'mawashimasu', tts: 'まわします' },
        meaning: { en: 'to turn / rotate (a dial)', es: 'girar (una perilla)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v23-3',
        jp: { ruby: '引[ひ]きます', kana: 'ひきます', romaji: 'hikimasu' },
        meaning: { en: 'to pull', es: 'tirar / jalar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v23-4',
        jp: { ruby: '変[か]えます', kana: 'かえます', romaji: 'kaemasu' },
        meaning: { en: 'to change (something)', es: 'cambiar (algo)' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v23-5',
        jp: { ruby: '触[さわ]ります', kana: 'さわります', romaji: 'sawarimasu' },
        meaning: { en: 'to touch (a door / button)', es: 'tocar (una puerta / botón)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v23-6',
        jp: { ruby: '出[で]ます', kana: 'でます', romaji: 'demasu' },
        meaning: { en: 'to come out (change / sound)', es: 'salir (cambio / sonido)' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v23-7',
        jp: { ruby: '歩[ある]きます', kana: 'あるきます', romaji: 'arukimasu' },
        meaning: { en: 'to walk', es: 'caminar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v23-8',
        jp: { ruby: '渡[わた]ります', kana: 'わたります', romaji: 'watarimasu', tts: 'わたります' },
        meaning: { en: 'to cross (a street / bridge)', es: 'cruzar (una calle / puente)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v23-9',
        jp: { ruby: '押[お]します', kana: 'おします', romaji: 'oshimasu', tts: 'おします' },
        meaning: { en: 'to push / press (a button)', es: 'presionar / empujar (un botón)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v23-10',
        jp: { ruby: 'おつり', kana: 'おつり', romaji: 'otsuri' },
        meaning: { en: 'change (money returned)', es: 'cambio / vuelto' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v23-11',
        jp: { ruby: 'ボタン', kana: 'ボタン', romaji: 'botan' },
        meaning: { en: 'button', es: 'botón' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v23-12',
        jp: { ruby: '交差点[こうさてん]', kana: 'こうさてん', romaji: 'kousaten' },
        meaning: { en: 'intersection / crossroads', es: 'cruce / intersección' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v23-13',
        jp: { ruby: '角[かど]', kana: 'かど', romaji: 'kado' },
        meaning: { en: 'corner', es: 'esquina' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v23-14',
        jp: { ruby: '橋[はし]', kana: 'はし', romaji: 'hashi', tts: 'はし' },
        meaning: { en: 'bridge', es: 'puente' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
    ],
    completeTitle: {
      en: 'Chapter 23 Clear · Time & Natural Conditionals Unlocked!',
      es: '¡Capítulo 23 completado · 〜とき y 〜と dominados!',
    },
    completeBody: {
      en: 'You can now frame exact moments with 〜とき and give effortless directions and machine explanations using V-辞書形 と!',
      es: 'Ya puedes situar momentos exactos con 〜とき y dar indicaciones de calles o máquinas con total fluidez usando V-辞書形 と.',
    },
  },

  // =========================================================================
  // CHAPTER 24 — Giving & Receiving Favors (くれます・てあげます・てもらいます・てくれます)
  // =========================================================================
  {
    id: 24,
    unit: 'u5',
    title: {
      en: 'Ch. 24 · Giving & Receiving Favors',
      es: 'Cap. 24 · Dar y recibir favores',
    },
    grammarSummary: {
      en: 'Master Japanese empathy perspective with くれます (give to me), V-て あげます (do for someone), V-て もらいます (have someone do), and V-て くれます (someone kindly does for me).',
      es: 'Domina la perspectiva japonesa de gratitud al dar y recibir con くれます (me da), V-て あげます (hago un favor), V-て もらいます (recibo un favor) y V-て くれます (alguien hace un favor por mí).',
    },
    keyPattern: 'くれます ／ V-て あげます・もらいます・くれます',
    sceneTint: 'warm',
    acts: [
      {
        id: 'act24-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：はるかさんの うちで 感謝[かんしゃ]の 晩[ばん]ごはん',
          kana: 'だいいちまく：はるかさんの うちで かんしゃの ばんごはん',
          romaji: 'Dai-ichimaku: Haruka-san no uchi de kansha no bangohan',
          tts: 'だいいちまく、はるかさんの うちで かんしゃの ばんごはん',
        },
        title: {
          en: 'Act 1 · A Grateful Home-Cooked Dinner at Haruka’s',
          es: 'Acto 1 · Cena casera de gratitud en casa de Haruka',
        },
        timeOfDay: { en: 'Sunday · 6:00 PM', es: 'Domingo · 18:00' },
        location: { en: 'Haruka’s Japanese Home', es: 'Casa japonesa de Haruka' },
        characterId: 'haruka',
        backgroundUrl: '/art/scene-japanese-home.jpg',
        introLine: {
          ruby: 'いらっしゃい！きょうは 晩[ばん]ごはんを 作[つく]りましたよ。ゆっくり 座[すわ]って くださいね！あ、すてきな カップを 持[も]って 来[き]ましたね。',
          kana: 'いらっしゃい！きょうは ばんごはんを つくりましたよ。ゆっくり すわって くださいね！あ、すてきな カップを もって きましたね。',
          romaji:
            'Irasshai! Kyou wa bangohan o tsukurimashita yo. Yukkuri suwatte kudasai ne! A, suteki na kappu o motte kimashita ne.',
          tts: 'いらっしゃい！きょうは ばんごはんを つくりましたよ。ゆっくり すわって くださいね！あ、すてきな カップを もって きましたね。',
        },
        introTranslation: {
          en: 'Welcome! I cooked dinner today—please make yourself comfortable! Oh, you brought such a lovely cup!',
          es: '¡Adelante! Hoy preparé la cena, ¡siéntate como en tu casa! Ah, ¡qué taza tan linda trajiste!',
        },
        stampTitle: {
          en: 'Warm Hospitality Stamp',
          es: 'Sello · Hospitalidad japonesa',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard 24 · Warmth & Gratitude at Home',
            es: 'Postal 24 · Calidez y gratitud en casa',
          },
          jp: {
            ruby: 'はるかさんが おいしい 晩[ばん]ごはんを 作[つく]って くれました。日本[にほん]に 来[き]てから、友達[ともだち]が いろいろ 手伝[てつだ]って くれました。先生[せんせい]にも 漢字[かんじ]を 教[おし]えて もらいました。みんな、ありがとう！',
            kana: 'はるかさんが おいしい ばんごはんを つくって くれました。にほんに きてから、ともだちが いろいろ てつだって くれました。せんせいにも かんじを おしえて もらいました。みんな、ありがとう！',
            romaji:
              'Haruka-san ga oishii bangohan o tsukutte kuremashita. Nihon ni kite kara, tomodachi ga iroiro tetsudatte kuremashita. Sensei ni mo kanji o oshiete moraimashita. Minna, arigatou!',
            tts: 'はるかさんが おいしい ばんごはんを つくって くれました。にほんに きてから、ともだちが いろいろ てつだって くれました。せんせいにも かんじを おしえて もらいました。みんな、ありがとう！',
          },
          translation: {
            en: 'Haruka kindly cooked a delicious dinner for me. Since coming to Japan, my friends have helped me with so many things. My teacher taught me kanji too. Thank you, everyone!',
            es: 'Haruka me preparó una cena deliciosa. Desde que llegué a Japón, mis amigos me ayudaron con muchísimas cosas. Mi profesora también me enseñó kanji. ¡Gracias a todos!',
          },
        },
        hotspots: [
          {
            id: 'hs24-1',
            x: 22,
            y: 54,
            label: { en: 'Veranda & Hydrangea Garden', es: 'Galería y jardín con hortensias' },
            word: {
              ruby: '案内[あんない]して くれます',
              kana: 'あんないして くれます',
              romaji: 'annai shite kuremasu',
            },
            example: {
              ruby: 'はるかさんが きれいな 庭[にわ]を 案内[あんない]して くれました。',
              kana: 'はるかさんが きれいな にわを あんないして くれました。',
              romaji: 'Haruka-san ga kirei na niwa o annai shite kuremashita.',
            },
            exampleTranslation: {
              en: 'Haruka kindly showed me around her lovely garden.',
              es: 'Haruka me mostró con mucho gusto su hermoso jardín.',
            },
            grammarTip: {
              en: 'V-て くれます expresses heartfelt gratitude when someone does something kindly for YOU (subject = the generous doer + が)!',
              es: 'V-て くれます expresa gratitud cuando alguien hace algo amablemente por TI (sujeto = quien hace el favor + が).',
            },
          },
          {
            id: 'hs24-2',
            x: 35,
            y: 25,
            label: { en: 'Glass Wind Chime', es: 'Campanilla de viento' },
            word: {
              ruby: 'お土産[みやげ]を くれます',
              kana: 'おみやげを くれます',
              romaji: 'omiyage o kuremasu',
              tts: 'おみやげを くれます',
            },
            example: {
              ruby: 'けんじさんが 京都[きょうと]の お土産[みやげ]を くれました。',
              kana: 'けんじさんが きょうとの おみやげを くれました。',
              romaji: 'Kenji-san ga Kyouto no omiyage o kuremashita.',
              tts: 'けんじさんが きょうとの おみやげを くれました。',
            },
            exampleTranslation: {
              en: 'Kenji gave me a souvenir from Kyoto.',
              es: 'Kenji me regaló un recuerdo de Kioto.',
            },
            grammarTip: {
              en: 'Use くれます (NEVER あげます) whenever someone gives something to YOU or your family!',
              es: 'Usa くれます (NUNCA あげます) siempre que alguien te dé algo a TI o a tu familia.',
            },
          },
          {
            id: 'hs24-3',
            x: 66,
            y: 34,
            label: { en: 'Home Kitchen & Pans', es: 'Cocina casera y sartenes' },
            word: {
              ruby: '作[つく]って くれました',
              kana: 'つくって くれました',
              romaji: 'tsukutte kuremashita',
            },
            example: {
              ruby: 'はるかさんが 晩[ばん]ごはんを 作[つく]って くれました。',
              kana: 'はるかさんが ばんごはんを つくって くれました。',
              romaji: 'Haruka-san ga bangohan o tsukutte kuremashita.',
            },
            exampleTranslation: {
              en: 'Haruka cooked dinner for me.',
              es: 'Haruka preparó la cena para mí.',
            },
            grammarTip: {
              en: 'Watch who is the subject! はるかさんが 〜て くれました = Haruka did it for me. わたしは はるかさんに 〜て もらいました = I received the favor from Haruka.',
              es: '¡Fíjate en el sujeto! はるかさんが 〜て くれました = Haruka lo hizo por mí. わたしは はるかさんに 〜て もらいました = yo recibí ese favor de Haruka.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Haruka spent the afternoon cooking dinner for you! Choose the Japanese sentence with the right perspective:',
                es: '¡Haruka pasó la tarde cocinando la cena para ti! Elige la oración japonesa con la perspectiva correcta:',
              },
              promptJp: {
                ruby: '「はるかさんが わたしに 晩[ばん]ごはんを 作[つく]った」',
                kana: '「はるかさんが わたしに ばんごはんを つくった」',
                romaji: '“Haruka-san ga watashi ni bangohan o tsukutta”',
                tts: 'はるかさんが わたしに ばんごはんを つくった',
              },
              options: [
                {
                  id: 'ch24-opt-1',
                  label: {
                    en: 'はるかさんが 作って くれました',
                    es: 'はるかさんが 作って くれました',
                  },
                  jp: {
                    ruby: 'はるかさんが 晩[ばん]ごはんを 作[つく]って くれました。',
                    kana: 'はるかさんが ばんごはんを つくって くれました。',
                    romaji: 'Haruka-san ga bangohan o tsukutte kuremashita.',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Warm and exact! When someone else is the subject doing a favor FOR YOU, always use V-て くれました.',
                    es: '¡Cálido y exacto! Cuando otra persona es el sujeto y hace un favor POR TI, usa siempre V-て くれました.',
                  },
                },
                {
                  id: 'ch24-opt-2',
                  label: {
                    en: 'はるかさんが 作って あげました',
                    es: 'はるかさんが 作って あげました',
                  },
                  jp: {
                    ruby: 'はるかさんが 晩[ばん]ごはんを 作[つく]って あげました。',
                    kana: 'はるかさんが ばんごはんを つくって あげました。',
                    romaji: 'Haruka-san ga bangohan o tsukutte agemashita.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Careful! あげました cannot be used when YOU are the receiver—switch to くれました!',
                    es: '¡Cuidado! あげました no se puede usar cuando TÚ eres quien recibe el favor: cambia a くれました.',
                  },
                },
                {
                  id: 'ch24-opt-3',
                  label: {
                    en: 'はるかさんが 作って もらいました',
                    es: 'はるかさんが 作って もらいました',
                  },
                  jp: {
                    ruby: 'はるかさんが 晩[ばん]ごはんを 作[つく]って もらいました。',
                    kana: 'はるかさんが ばんごはんを つくって もらいました。',
                    romaji: 'Haruka-san ga bangohan o tsukutte moraimashita.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'With はるかさんが as subject, もらいました would mean someone ELSE cooked for Haruka!',
                    es: 'Con はるかさんが como sujeto, もらいました significaría que OTRA persona le cocinó a Haruka.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Gratitude Perspective Stamp',
                es: 'Sello · Perspectiva de gratitud',
              },
            },
          },
          {
            id: 'hs24-4',
            x: 65,
            y: 74,
            label: { en: 'Chabudai Dinner Table', es: 'Mesa japonesa con cena casera' },
            word: {
              ruby: '教[おし]えて もらいます',
              kana: 'おしえて もらいます',
              romaji: 'oshiete moraimasu',
            },
            example: {
              ruby: 'わたしは はるかさんに 日本料理[にほんりょうり]を 教[おし]えて もらいました。',
              kana: 'わたしは はるかさんに にほんりょうりを おしえて もらいました。',
              romaji: 'Watashi wa Haruka-san ni Nihon ryouri o oshiete moraimashita.',
              tts: 'わたしは はるかさんに にほんりょうりを おしえて もらいました。',
            },
            exampleTranslation: {
              en: 'I had Haruka teach me Japanese cooking.',
              es: 'Haruka me enseñó cocina japonesa (recibí ese favor de ella).',
            },
            grammarTip: {
              en: 'With V-て もらいます, the receiver (わたしは) is the topic, and the helpful person takes particle に!',
              es: 'Con V-て もらいます, quien recibe el favor (わたしは) es el tema, y la persona que ayudó lleva la partícula に.',
            },
          },
        ],
        challenges: [
          {
            id: 'c24-1',
            chapter: 24,
            grammarTag: 'くれます · わたしへの贈[おく]り物[もの]',
            npcLine: {
              ruby: 'わあ、すてきな カップですね！どこで 買[か]いましたか。',
              kana: 'わあ、すてきな カップですね！どこで かいましたか。',
              romaji: 'Waa, suteki na kappu desu ne! Doko de kaimashita ka.',
            },
            npcTranslation: {
              en: 'Whoa, what a lovely cup! Where did you buy it?',
              es: '¡Guau, qué taza tan linda! ¿Dónde la compraste?',
            },
            prompt: {
              en: 'Say: "Mika gave this to me for my birthday."',
              es: 'Di: "Mika me regaló esto en mi cumpleaños."',
            },
            tiles: [
              {
                id: 'mikasanga',
                jp: { ruby: 'みかさんが', kana: 'みかさんが', romaji: 'Mika-san ga' },
                role: 'noun',
                gloss: { en: 'Mika (subj.)', es: 'Mika (suj.)' },
              },
              {
                id: 'tanjoubini',
                jp: { ruby: '誕生日[たんじょうび]に', kana: 'たんじょうびに', romaji: 'tanjoubi ni' },
                role: 'time',
                gloss: { en: 'on my birthday', es: 'en mi cumpleaños' },
              },
              {
                id: 'koreo',
                jp: { ruby: 'これを', kana: 'これを', romaji: 'kore o' },
                role: 'noun',
                gloss: { en: 'this (obj.)', es: 'esto (obj.)' },
              },
              {
                id: 'kuremashita',
                jp: { ruby: 'くれました', kana: 'くれました', romaji: 'kuremashita' },
                role: 'verb',
                gloss: { en: 'gave (kuremashita)', es: 'dio (kuremashita)' },
              },
              {
                id: 'agemashita',
                jp: { ruby: 'あげました', kana: 'あげました', romaji: 'agemashita' },
                role: 'verb',
                gloss: { en: 'gave (agemashita)', es: 'dio (agemashita)' },
              },
              {
                id: 'moraimashita',
                jp: { ruby: 'もらいました', kana: 'もらいました', romaji: 'moraimashita' },
                role: 'verb',
                gloss: { en: 'received (moraimashita)', es: 'recibió (moraimashita)' },
              },
            ],
            acceptedTileSequences: [
              ['mikasanga', 'tanjoubini', 'koreo', 'kuremashita'],
              ['mikasanga', 'koreo', 'tanjoubini', 'kuremashita'],
            ],
            solution: {
              ruby: 'みかさんが 誕生日[たんじょうび]に これを くれました。',
              kana: 'みかさんが たんじょうびに これを くれました。',
              romaji: 'Mika-san ga tanjoubi ni kore o kuremashita.',
            },
            grammarNote: {
              en: 'When someone gives something to YOU (or your family), always use くれます (NEVER あげます): みかさんが くれました!',
              es: 'Cuando alguien te regala o da algo a TI (o a tu familia), usa siempre くれます (NUNCA あげます): みかさんが くれました.',
            },
            mistakeHints: [
              {
                triggerTileId: 'agemashita',
                message: {
                  en: 'あげました is for giving TO OTHERS, never to yourself! Use くれました when someone gives to you.',
                  es: 'あげました es para dar a OTROS, nunca hacia ti. Usa くれました cuando alguien te da algo.',
                },
              },
              {
                triggerTileId: 'moraimashita',
                message: {
                  en: 'With みかさんが as the subject, もらいました would mean Mika received it! Use くれました.',
                  es: 'Con みかさんが como sujeto, もらいました significaría que Mika lo recibió. Usa くれました.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'まあ、やさしいですね！色[いろ]も とても きれいですね。',
                kana: 'まあ、やさしいですね！いろも とても きれいですね。',
                romaji: 'Maa, yasashii desu ne! Iro mo totemo kirei desu ne.',
              },
              translation: {
                en: 'Oh, how sweet of her! The color is gorgeous too.',
                es: '¡Ay, qué lindo detalle! El color también está hermoso.',
              },
            },
          },
          {
            id: 'c24-2',
            chapter: 24,
            grammarTag: 'V-て くれます · 親切[しんせつ]な行為[こうい]',
            npcLine: {
              ruby: '東京[とうきょう]の 引[ひ]っ越[こ]しは 大変[たいへん]でしたか。',
              kana: 'とうきょうの ひっこしは たいへんでしたか。',
              romaji: 'Toukyou no hikkoshi wa taihen deshita ka.',
              tts: 'とうきょうの ひっこしは たいへんでしたか。',
            },
            npcTranslation: {
              en: 'Was moving into your Tokyo place tough?',
              es: '¿Fue difícil tu mudanza en Tokio?',
            },
            prompt: {
              en: 'Say gratefully: "Kenji helped me with the move."',
              es: 'Di con gratitud: "Kenji me ayudó con la mudanza."',
            },
            tiles: [
              {
                id: 'kenjisanga',
                jp: { ruby: 'けんじさんが', kana: 'けんじさんが', romaji: 'Kenji-san ga' },
                role: 'noun',
                gloss: { en: 'Kenji (subj.)', es: 'Kenji (suj.)' },
              },
              {
                id: 'hikkoshio',
                jp: { ruby: '引[ひ]っ越[こ]しを', kana: 'ひっこしを', romaji: 'hikkoshi o', tts: 'ひっこしを' },
                role: 'noun',
                gloss: { en: 'moving house (obj.)', es: 'la mudanza (obj.)' },
              },
              {
                id: 'tetsudatte',
                jp: { ruby: '手伝[てつだ]って', kana: 'てつだって', romaji: 'tetsudatte' },
                role: 'verb',
                gloss: { en: 'help (te-form)', es: 'ayudar (forma -te)' },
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
            acceptedTileSequences: [['kenjisanga', 'hikkoshio', 'tetsudatte', 'kuremashita']],
            solution: {
              ruby: 'けんじさんが 引[ひ]っ越[こ]しを 手伝[てつだ]って くれました。',
              kana: 'けんじさんが ひっこしを てつだって くれました。',
              romaji: 'Kenji-san ga hikkoshi o tetsudatte kuremashita.',
              tts: 'けんじさんが ひっこしを てつだって くれました。',
            },
            grammarNote: {
              en: '[Helper が] + V-て くれました highlights the kindness of someone doing a favor for you ("Kenji kindly helped me").',
              es: '[Quien ayuda が] + V-て くれました resalta la amabilidad de alguien al hacer un favor por ti ("Kenji tuvo la gentileza de ayudarme").',
            },
            mistakeHints: [
              {
                triggerTileId: 'agemashita',
                message: {
                  en: 'Since Kenji helped YOU, never use あげました—use 手伝って くれました!',
                  es: 'Como Kenji te ayudó a TI, nunca uses あげました: usa 手伝って くれました.',
                },
              },
              {
                triggerTileId: 'moraimashita',
                message: {
                  en: 'Because けんじさんが is the subject, use くれました (not もらいました)!',
                  es: 'Como けんじさんが es el sujeto, usa くれました (no もらいました).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'けんじさんは いつも 親切[しんせつ]ですね！本当[ほんとう]に よかったですね。',
                kana: 'けんじさんは いつも しんせつですね！ほんとうに よかったですね。',
                romaji: 'Kenji-san wa itsumo shinsetsu desu ne! Hontou ni yokatta desu ne.',
                tts: 'けんじさんは いつも しんせつですね！ほんとうに よかったですね。',
              },
              translation: {
                en: 'Kenji is always so kind! That must have been such a relief.',
                es: '¡Kenji siempre es tan amable! Qué gran alivio.',
              },
            },
          },
          {
            id: 'c24-3',
            chapter: 24,
            grammarTag: 'V-て もらいます · 恩恵[おんけい]を受[う]ける',
            npcLine: {
              ruby: '漢字[かんじ]が とても 上手[じょうず]に なりましたね！',
              kana: 'かんじが とても じょうずに なりましたね！',
              romaji: 'Kanji ga totemo jouzu ni narimashita ne!',
              tts: 'かんじが とても じょうずに なりましたね！',
            },
            npcTranslation: {
              en: 'You’ve gotten so good at kanji!',
              es: '¡Mejoraste muchísimo con los kanji!',
            },
            prompt: {
              en: 'Say: "I had my teacher teach me kanji."',
              es: 'Di: "Mi profesora me enseñó kanji (recibí su ayuda)."',
            },
            tiles: [
              {
                id: 'watashiwa',
                jp: { ruby: 'わたしは', kana: 'わたしは', romaji: 'watashi wa' },
                role: 'noun',
                gloss: { en: 'I (topic)', es: 'yo (tema)' },
              },
              {
                id: 'senseini',
                jp: { ruby: '先生[せんせい]に', kana: 'せんせいに', romaji: 'sensei ni' },
                role: 'noun',
                gloss: { en: 'from teacher (ni)', es: 'de la profesora (ni)' },
              },
              {
                id: 'kanjio',
                jp: { ruby: '漢字[かんじ]を', kana: 'かんじを', romaji: 'kanji o' },
                role: 'noun',
                gloss: { en: 'kanji (obj.)', es: 'kanji (obj.)' },
              },
              {
                id: 'oshiete',
                jp: { ruby: '教[おし]えて', kana: 'おしえて', romaji: 'oshiete' },
                role: 'verb',
                gloss: { en: 'teach (te-form)', es: 'enseñar (forma -te)' },
              },
              {
                id: 'moraimashita',
                jp: { ruby: 'もらいました', kana: 'もらいました', romaji: 'moraimashita' },
                role: 'verb',
                gloss: { en: 'received (moraimashita)', es: 'recibí (moraimashita)' },
              },
              {
                id: 'kuremashita',
                jp: { ruby: 'くれました', kana: 'くれました', romaji: 'kuremashita' },
                role: 'verb',
                gloss: { en: 'gave (kuremashita)', es: 'dio (kuremashita)' },
              },
              {
                id: 'agemashita',
                jp: { ruby: 'あげました', kana: 'あげました', romaji: 'agemashita' },
                role: 'verb',
                gloss: { en: 'did for (agemashita)', es: 'hizo por (agemashita)' },
              },
            ],
            acceptedTileSequences: [['watashiwa', 'senseini', 'kanjio', 'oshiete', 'moraimashita']],
            solution: {
              ruby: 'わたしは 先生[せんせい]に 漢字[かんじ]を 教[おし]えて もらいました。',
              kana: 'わたしは せんせいに かんじを おしえて もらいました。',
              romaji: 'Watashi wa sensei ni kanji o oshiete moraimashita.',
            },
            grammarNote: {
              en: 'When YOU are the topic (わたしは) and the helper is marked with に (先生に), finish with V-て もらいました ("received the favor of being taught").',
              es: 'Cuando TÚ eres el tema (わたしは) y quien ayudó lleva に (先生に), cierra con V-て もらいました ("recibí el favor de que me enseñara").',
            },
            mistakeHints: [
              {
                triggerTileId: 'kuremashita',
                message: {
                  en: 'With わたしは as the topic and 先生に as the source, use もらいました (not くれました)!',
                  es: 'Con わたしは como tema y 先生に como fuente, usa もらいました (no くれました).',
                },
              },
              {
                triggerTileId: 'agemashita',
                message: {
                  en: '教えて あげました would mean YOU taught the teacher! Use 教えて もらいました.',
                  es: '教えて あげました significaría que TÚ le enseñaste a la profesora. Usa 教えて もらいました.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'いい 先生[せんせい]ですね！たくさん 勉強[べんきょう]しましたね！',
                kana: 'いい せんせいですね！たくさん べんきょうしましたね！',
                romaji: 'Ii sensei desu ne! Takusan benkyou shimashita ne!',
              },
              translation: {
                en: 'What a great teacher! And you studied so hard!',
                es: '¡Qué gran profesora! ¡Y estudiaste muchísimo!',
              },
            },
          },
          {
            id: 'c24-4',
            chapter: 24,
            grammarTag: 'V-て あげます · 相手[あいて]への親切[しんせつ]',
            npcLine: {
              ruby: '先週[せんしゅう]の 日曜日[にちようび]は 友達[ともだち]と 何[なに]を しましたか。',
              kana: 'せんしゅうの にちようびは ともだちと なにを しましたか。',
              romaji: 'Senshuu no nichiyoubi wa tomodachi to nani o shimashita ka.',
              tts: 'せんしゅうの にちようびは ともだちと なにを しましたか。',
            },
            npcTranslation: {
              en: 'What did you do with your friend last Sunday?',
              es: '¿Qué hiciste con tu amigo el domingo pasado?',
            },
            prompt: {
              en: 'Say: "I showed my friend around Tokyo."',
              es: 'Di: "Le hice un recorrido por Tokio a mi amigo."',
            },
            tiles: [
              {
                id: 'tomodachini',
                jp: { ruby: '友達[ともだち]に', kana: 'ともだちに', romaji: 'tomodachi ni' },
                role: 'noun',
                gloss: { en: 'to my friend', es: 'a mi amigo' },
              },
              {
                id: 'toukyouo',
                jp: { ruby: '東京[とうきょう]を', kana: 'とうきょうを', romaji: 'Toukyou o' },
                role: 'noun',
                gloss: { en: 'Tokyo (obj.)', es: 'Tokio (obj.)' },
              },
              {
                id: 'annaishite',
                jp: { ruby: '案内[あんない]して', kana: 'あんないして', romaji: 'annai shite' },
                role: 'verb',
                gloss: { en: 'show around (te-form)', es: 'guiar / mostrar (forma -te)' },
              },
              {
                id: 'agemashita',
                jp: { ruby: 'あげました', kana: 'あげました', romaji: 'agemashita' },
                role: 'verb',
                gloss: { en: 'did for (agemashita)', es: 'hice por (agemashita)' },
              },
              {
                id: 'kuremashita',
                jp: { ruby: 'くれました', kana: 'くれました', romaji: 'kuremashita' },
                role: 'verb',
                gloss: { en: 'did for me (kuremashita)', es: 'hizo por mí (kuremashita)' },
              },
              {
                id: 'moraimashita',
                jp: { ruby: 'もらいました', kana: 'もらいました', romaji: 'moraimashita' },
                role: 'verb',
                gloss: { en: 'received (moraimashita)', es: 'recibí (moraimashita)' },
              },
            ],
            acceptedTileSequences: [['tomodachini', 'toukyouo', 'annaishite', 'agemashita']],
            solution: {
              ruby: '友達[ともだち]に 東京[とうきょう]を 案内[あんない]して あげました。',
              kana: 'ともだちに とうきょうを あんないして あげました。',
              romaji: 'Tomodachi ni Toukyou o annai shite agemashita.',
            },
            grammarNote: {
              en: 'Use V-て あげます when YOU do a favor for a friend or family member. (Tip: avoid saying 〜てあげます directly to elders or bosses—offer politely with 〜ましょうか instead!)',
              es: 'Usa V-て あげます cuando TÚ le haces un favor a un amigo o familiar. (Consejo: evita decir 〜てあげます directamente a superiores; mejor ofrécete con 〜ましょうか).',
            },
            mistakeHints: [
              {
                triggerTileId: 'kuremashita',
                message: {
                  en: 'YOU guided your friend (outward favor), so use 案内して あげました!',
                  es: 'TÚ guiaste a tu amigo (favor hacia otra persona), así que usa 案内して あげました.',
                },
              },
              {
                triggerTileId: 'moraimashita',
                message: {
                  en: '案内して もらいました would mean your friend guided YOU! Use あげました.',
                  es: '案内して もらいました significaría que tu amigo te guió a TI. Usa あげました.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'わあ、お友達[ともだち]は とても うれしかったですね！',
                kana: 'わあ、おともだちは とても うれしかったですね！',
                romaji: 'Waa, otomodachi wa totemo ureshikatta desu ne!',
                tts: 'わあ、おともだちは とても うれしかったですね！',
              },
              translation: {
                en: 'Oh, your friend must have been thrilled!',
                es: '¡Guau, seguro que tu amigo se puso súper feliz!',
              },
            },
          },
          {
            id: 'c24-5',
            chapter: 24,
            grammarTag: 'だれが 〜て くれましたか',
            npcLine: {
              ruby: 'デザートに この ケーキを どうぞ！お土産[みやげ]ですよ。',
              kana: 'デザートに この ケーキを どうぞ！おみやげですよ。',
              romaji: 'Dezaato ni kono keeki o douzo! Omiyage desu yo.',
              tts: 'デザートに この ケーキを どうぞ！おみやげですよ。',
            },
            npcTranslation: {
              en: 'Please have some of this cake for dessert! Someone brought it as a gift.',
              es: '¡Sírvete un poco de este pastel de postre! Me lo trajeron de regalo.',
            },
            prompt: {
              en: 'Ask warmly: "Who made this cake for you?"',
              es: 'Pregunta con interés: "¿Quién te preparó este pastel?"',
            },
            tiles: [
              {
                id: 'darega',
                jp: { ruby: 'だれが', kana: 'だれが', romaji: 'dare ga' },
                role: 'noun',
                gloss: { en: 'who (dare ga)', es: 'quién (dare ga)' },
              },
              {
                id: 'darewa',
                jp: { ruby: 'だれは', kana: 'だれは', romaji: 'dare wa' },
                role: 'noun',
                gloss: { en: 'who (dare wa)', es: 'quién (dare wa)' },
              },
              {
                id: 'konokeekio',
                jp: { ruby: 'この ケーキを', kana: 'この ケーキを', romaji: 'kono keeki o' },
                role: 'noun',
                gloss: { en: 'this cake (obj.)', es: 'este pastel (obj.)' },
              },
              {
                id: 'tsukutte',
                jp: { ruby: '作[つく]って', kana: 'つくって', romaji: 'tsukutte' },
                role: 'verb',
                gloss: { en: 'make (te-form)', es: 'hacer / preparar (forma -te)' },
              },
              {
                id: 'kuremashitaka',
                jp: { ruby: 'くれましたか', kana: 'くれましたか', romaji: 'kuremashita ka' },
                role: 'verb',
                gloss: { en: 'for you? (kuremashita ka)', es: '¿por ti? (kuremashita ka)' },
              },
              {
                id: 'agemashitaka',
                jp: { ruby: 'あげましたか', kana: 'あげましたか', romaji: 'agemashita ka' },
                role: 'verb',
                gloss: { en: 'for other? (agemashita ka)', es: '¿por otro? (agemashita ka)' },
              },
            ],
            acceptedTileSequences: [['darega', 'konokeekio', 'tsukutte', 'kuremashitaka']],
            solution: {
              ruby: 'だれが この ケーキを 作[つく]って くれましたか。',
              kana: 'だれが この ケーキを つくって くれましたか。',
              romaji: 'Dare ga kono keeki o tsukutte kuremashita ka.',
            },
            grammarNote: {
              en: 'Ask who did a favor for the listener with だれが 〜て くれましたか. Question words like だれ NEVER take は—always が!',
              es: 'Pregunta quién le hizo un favor a tu interlocutor con だれが 〜て くれましたか. Los interrogativos como だれ NUNCA llevan は, siempre が.',
            },
            mistakeHints: [
              {
                triggerTileId: 'darewa',
                message: {
                  en: 'Question words like だれ NEVER take topic particle は! Always say だれが.',
                  es: 'Los interrogativos como だれ NUNCA llevan la partícula は: di siempre だれが.',
                },
              },
              {
                triggerTileId: 'agemashitaka',
                message: {
                  en: 'Ask about a favor done FOR Haruka with くれましたか, not あげましたか!',
                  es: 'Pregunta por un favor hecho PARA Haruka usando くれましたか, no あげましたか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '母[はは]が 作[つく]って くれました！とても おいしいですよ！',
                kana: 'ははが つくって くれました！とても おいしいですよ！',
                romaji: 'Haha ga tsukutte kuremashita! Totemo oishii desu yo!',
              },
              translation: {
                en: 'My mom made it for me! It’s super delicious!',
                es: '¡Me lo preparó mi mamá! ¡Está buenísimo!',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act24-1': {
        jp: {
          ruby: 'きょうは 来[き]て くれて ありがとうございました！いよいよ 次[つぎ]は 夏祭[なつまつ]りですね！',
          kana: 'きょうは きて くれて ありがとうございました！いよいよ つぎは なつまつりですね！',
          romaji: 'Kyou wa kite kurete arigatou gozaimashita! Iyoiyo tsugi wa natsumatsuri desu ne!',
          tts: 'きょうは きて くれて ありがとうございました！いよいよ つぎは なつまつりですね！',
        },
        tr: {
          en: 'Thank you so much for coming over today! Next up is finally the summer festival!',
          es: '¡Muchas gracias por venir hoy! ¡Y por fin se acerca el festival de verano!',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp24-1',
        formula: '人[ひと] が（わたしに）物[もの] を くれます',
        title: {
          en: 'Someone Gives to Me (くれます)',
          es: 'Alguien me da algo (くれます)',
        },
        explanation: {
          en: 'Use くれます when someone gives an item to YOU or your in-group (family). Never use あげます when you are the recipient!',
          es: 'Usa くれます cuando alguien te da algo a TI o a tu familia. ¡Nunca uses あげます cuando tú eres quien recibe!',
        },
        example: {
          ruby: 'みかさんが 誕生日[たんじょうび]に これを くれました。',
          kana: 'みかさんが たんじょうびに これを くれました。',
          romaji: 'Mika-san ga tanjoubi ni kore o kuremashita.',
        },
        exampleTranslation: {
          en: 'Mika gave this to me for my birthday.',
          es: 'Mika me regaló esto en mi cumpleaños.',
        },
      },
      {
        id: 'gp24-2',
        formula: '相手[あいて] に V-て あげます',
        title: {
          en: 'Doing a Favor for Someone (V-て あげます)',
          es: 'Hacer un favor por alguien (V-て あげます)',
        },
        explanation: {
          en: 'Expresses doing a kind action for another person. Great for talking about helping friends or family (avoid saying it directly to superiors).',
          es: 'Expresa hacer una acción amable por otra persona. Ideal para contar cómo ayudaste a amigos o familiares (evita decirlo directamente a superiores).',
        },
        example: {
          ruby: '友達[ともだち]に 東京[とうきょう]を 案内[あんない]して あげました。',
          kana: 'ともだちに とうきょうを あんないして あげました。',
          romaji: 'Tomodachi ni Toukyou o annai shite agemashita.',
        },
        exampleTranslation: {
          en: 'I showed my friend around Tokyo.',
          es: 'Le hice un recorrido por Tokio a mi amigo.',
        },
      },
      {
        id: 'gp24-3',
        formula: 'わたしは 人[ひと] に V-て もらいます',
        title: {
          en: 'Receiving a Favor (V-て もらいます)',
          es: 'Recibir un favor (V-て もらいます)',
        },
        explanation: {
          en: 'Puts the recipient (わたしは) in the spotlight and marks the helpful person with に ("I had [person] do V for me").',
          es: 'Pone a quien recibe el favor (わたしは) como tema y marca con に a quien ayudó ("recibí de [persona] el favor de V").',
        },
        example: {
          ruby: 'わたしは 先生[せんせい]に 漢字[かんじ]を 教[おし]えて もらいました。',
          kana: 'わたしは せんせいに かんじを おしえて もらいました。',
          romaji: 'Watashi wa sensei ni kanji o oshiete moraimashita.',
        },
        exampleTranslation: {
          en: 'I had my teacher teach me kanji.',
          es: 'Mi profesora me enseñó kanji.',
        },
      },
      {
        id: 'gp24-4',
        formula: '人[ひと] が（わたしに）V-て くれます',
        title: {
          en: 'Someone Kindly Does for Me (V-て くれます)',
          es: 'Alguien hace un favor por mí (V-て くれます)',
        },
        explanation: {
          en: 'Puts the generous doer as subject with が, warmly highlighting their kindness toward you. Ask "who did it?" with だれが 〜て くれましたか.',
          es: 'Coloca a la persona amable como sujeto con が, destacando su gesto hacia ti. Pregunta "¿quién lo hizo?" con だれが 〜て くれましたか.',
        },
        example: {
          ruby: 'けんじさんが 引[ひ]っ越[こ]しを 手伝[てつだ]って くれました。',
          kana: 'けんじさんが ひっこしを てつだって くれました。',
          romaji: 'Kenji-san ga hikkoshi o tetsudatte kuremashita.',
          tts: 'けんじさんが ひっこしを てつだって くれました。',
        },
        exampleTranslation: {
          en: 'Kenji kindly helped me with the move.',
          es: 'Kenji me ayudó amablemente con la mudanza.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v24-1',
        jp: { ruby: 'くれます', kana: 'くれます', romaji: 'kuremasu' },
        meaning: { en: 'to give (to me / my family)', es: 'dar / regalar (a mí / mi familia)' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v24-2',
        jp: { ruby: '直[なお]します', kana: 'なおします', romaji: 'naoshimasu' },
        meaning: { en: 'to repair / correct', es: 'reparar / corregir' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v24-3',
        jp: { ruby: '連[つ]れて 行[い]きます', kana: 'つれて いきます', romaji: 'tsurete ikimasu', tts: 'つれて いきます' },
        meaning: { en: 'to take (someone along)', es: 'llevar (a una persona)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v24-4',
        jp: { ruby: '連[つ]れて 来[き]ます', kana: 'つれて きます', romaji: 'tsurete kimasu', tts: 'つれて きます' },
        meaning: { en: 'to bring (someone along)', es: 'traer (a una persona)' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v24-5',
        jp: { ruby: '送[おく]ります', kana: 'おくります', romaji: 'okurimasu' },
        meaning: { en: 'to escort / see someone home / send', es: 'acompañar a casa / enviar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v24-6',
        jp: { ruby: '紹介[しょうかい]します', kana: 'しょうかいします', romaji: 'shoukai shimasu' },
        meaning: { en: 'to introduce (someone)', es: 'presentar (a alguien)' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v24-7',
        jp: { ruby: '案内[あんない]します', kana: 'あんないします', romaji: 'annai shimasu' },
        meaning: { en: 'to show around / guide', es: 'guiar / mostrar un lugar' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v24-8',
        jp: { ruby: '説明[せつめい]します', kana: 'せつめいします', romaji: 'setsumei shimasu' },
        meaning: { en: 'to explain', es: 'explicar' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v24-9',
        jp: { ruby: '引[ひ]っ越[こ]し', kana: 'ひっこし', romaji: 'hikkoshi', tts: 'ひっこし' },
        meaning: { en: 'moving (house)', es: 'mudanza' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v24-10',
        jp: { ruby: 'お土産[みやげ]', kana: 'おみやげ', romaji: 'omiyage', tts: 'おみやげ' },
        meaning: { en: 'souvenir / gift', es: 'recuerdo / regalo de viaje' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v24-11',
        jp: { ruby: '準備[じゅんび]', kana: 'じゅんび', romaji: 'junbi' },
        meaning: { en: 'preparation', es: 'preparación' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v24-12',
        jp: { ruby: 'おじいさん', kana: 'おじいさん', romaji: 'ojiisan' },
        meaning: { en: 'grandfather / elderly man', es: 'abuelo / señor mayor' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v24-13',
        jp: { ruby: 'おばあさん', kana: 'おばあさん', romaji: 'obaasan' },
        meaning: { en: 'grandmother / elderly woman', es: 'abuela / señora mayor' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v24-14',
        jp: { ruby: '自分[じぶん]で', kana: 'じぶんで', romaji: 'jibun de' },
        meaning: { en: 'by oneself', es: 'por cuenta propia / solo' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
    ],
    completeTitle: {
      en: 'Chapter 24 Clear · Giving & Receiving Favors Mastered!',
      es: '¡Capítulo 24 completado · Dar y recibir favores dominado!',
    },
    completeBody: {
      en: 'You have conquered one of the most iconic concepts in Japanese—expressing gratitude and perspective with あげます, もらいます, and くれます. One final chapter awaits under the festival sky!',
      es: 'Superaste uno de los pilares más expresivos del japonés: comunicar gratitud y perspectiva con あげます, もらいます y くれます. ¡Solo queda el gran final bajo los fuegos artificiales!',
    },
  },

  // =========================================================================
  // CHAPTER 25 — Conditionals 〜たら & Concession 〜ても (Book 1 Graduation Finale!)
  // =========================================================================
  {
    id: 25,
    unit: 'u5',
    title: {
      en: 'Ch. 25 · Conditionals 〜たら & 〜ても (Graduation Finale!)',
      es: 'Cap. 25 · Condicional 〜たら y 〜ても (¡Gran final!)',
    },
    grammarSummary: {
      en: 'Celebrate completing Minna no Nihongo I with 〜たら (if / once), 〜ても・〜でも (even if), もし, and いくら 〜ても under the summer festival fireworks!',
      es: '¡Celebra el final de Minna no Nihongo I con el condicional -tara (si / cuando), 〜ても・〜でも (aunque), もし e いくら 〜ても bajo los fuegos artificiales del festival!',
    },
    keyPattern: '〜たら ／ 〜ても・でも ／ もし・いくら',
    sceneTint: 'golden',
    acts: [
      {
        id: 'act25-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：花火[はなび]の 夏祭[なつまつ]り・卒業[そつぎょう]フィナーレ',
          kana: 'だいいちまく：はなびの なつまつり・そつぎょうフィナーレ',
          romaji: 'Dai-ichimaku: Hanabi no natsumatsuri · Sotsugyou finaare',
          tts: 'だいいちまく、はなびの なつまつり、そつぎょうフィナーレ',
        },
        title: {
          en: 'Act 1 · Festival Fireworks — Book 1 Graduation Finale',
          es: 'Acto 1 · Fuegos artificiales del festival — Gran final del Libro 1',
        },
        timeOfDay: { en: 'Summer Night · 8:00 PM', es: 'Noche de verano · 20:00' },
        location: { en: 'Shrine Lantern Festival', es: 'Festival de linternas de papel del santuario' },
        characterId: 'mika',
        backgroundUrl: '/art/scene-festival-night.jpg',
        introLine: {
          ruby: 'わあ、花火[はなび]が 始[はじ]まりましたよ！いよいよ 25課[にじゅうごか]ですね！はるかさんも けんじさんも もうすぐ 来[き]ますよ。今夜[こんや]は みんなで お祝[いわ]いしましょう！',
          kana: 'わあ、はなびが はじまりましたよ！いよいよ にじゅうごかですね！はるかさんも けんじさんも もうすぐ きますよ。こんやは みんなで おいわいしましょう！',
          romaji:
            'Waa, hanabi ga hajimarimashita yo! Iyoiyo nijuugoka desu ne! Haruka-san mo Kenji-san mo mou sugu kimasu yo. Konya wa minna de oiwai shimashou!',
          tts: 'わあ、はなびが はじまりましたよ！いよいよ にじゅうごかですね！はるかさんも けんじさんも もうすぐ きますよ。こんやは みんなで おいわいしましょう！',
        },
        introTranslation: {
          en: 'Whoa, the fireworks have started! We’ve finally reached Chapter 25! Haruka and Kenji will be here any minute—let’s celebrate together tonight!',
          es: '¡Guau, empezaron los fuegos artificiales! ¡Por fin llegamos al capítulo 25! Haruka y Kenji llegan enseguida: ¡celebremos juntos esta noche!',
        },
        stampTitle: {
          en: 'Book 1 Graduation Fireworks Stamp',
          es: 'Sello · Fuegos artificiales de graduación',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard 25 · Book 1 Graduation Under the Fireworks',
            es: 'Postal 25 · Graduación del Libro 1 bajo los fuegos artificiales',
          },
          jp: {
            ruby: '夏祭[なつまつ]りで みかさんと はるかさんと けんじさんに 会[あ]いました。きれいな 花火[はなび]を 見[み]ました。1課[いっか]から 25課[にじゅうごか]まで 全部[ぜんぶ] 勉強[べんきょう]しました！いくら 難[むずか]しくても、これからも 日本語[にほんご]を がんばります！',
            kana: 'なつまつりで みかさんと はるかさんと けんじさんに あいました。きれいな はなびを みました。いっかから にじゅうごかまで ぜんぶ べんきょうしました！いくら むずかしくても、これからも にほんごを がんばります！',
            romaji:
              'Natsumatsuri de Mika-san to Haruka-san to Kenji-san ni aimashita. Kirei na hanabi o mimashita. Ikka kara nijuugoka made zenbu benkyou shimashita! Ikura muzukashikutemo, kore kara mo Nihongo o ganbarimasu!',
            tts: 'なつまつりで みかさんと はるかさんと けんじさんに あいました。きれいな はなびを みました。いっかから にじゅうごかまで ぜんぶ べんきょうしました！いくら むずかしくても、これからも にほんごを がんばります！',
          },
          translation: {
            en: 'At the summer festival I met Mika, Haruka, and Kenji, and we watched the sparkling fireworks. I studied every chapter from 1 to 25! No matter how hard Japanese gets, I will keep doing my best!',
            es: 'En el festival de verano me reuní con Mika, Haruka y Kenji, y vimos los fuegos artificiales. ¡Estudié todos los capítulos, del 1 al 25! Por más difícil que sea el japonés, ¡seguiré esforzándome!',
          },
        },
        hotspots: [
          {
            id: 'hs25-1',
            x: 31,
            y: 17,
            label: { en: 'Summer Fireworks', es: 'Fuegos artificiales de verano' },
            word: {
              ruby: '花火[はなび]',
              kana: 'はなび',
              romaji: 'hanabi',
              tts: 'はなび',
            },
            example: {
              ruby: '花火[はなび]が 終[お]わったら、みんなで 写真[しゃしん]を 撮[と]りましょう。',
              kana: 'はなびが おわったら、みんなで しゃしんを とりましょう。',
              romaji: 'Hanabi ga owattara, minna de shashin o torimashou.',
              tts: 'はなびが おわったら、みんなで しゃしんを とりましょう。',
            },
            exampleTranslation: {
              en: 'Once the fireworks finish, let’s all take a photo together.',
              es: 'Cuando terminen los fuegos artificiales, saquémonos una foto todos juntos.',
            },
            grammarTip: {
              en: 'V-たら can express "once X happens in the future", and unlike 〜と it pairs freely with invitations (ましょう) and requests (ください)!',
              es: 'V-たら expresa "cuando/una vez que pase X", y a diferencia de 〜と sí puede acompañarse de invitaciones (ましょう) y pedidos (ください).',
            },
          },
          {
            id: 'hs25-2',
            x: 16,
            y: 76,
            label: { en: 'Takoyaki Festival Stall', es: 'Puesto de takoyaki' },
            word: {
              ruby: 'たこ焼[や]き',
              kana: 'たこやき',
              romaji: 'takoyaki',
            },
            example: {
              ruby: '熱[あつ]くても、たこ焼[や]きは とても おいしいです。',
              kana: 'あつくても、たこやきは とても おいしいです。',
              romaji: 'Atsukutemo, takoyaki wa totemo oishii desu.',
            },
            exampleTranslation: {
              en: 'Even though they’re piping hot, takoyaki are super delicious.',
              es: 'Aunque esté muy caliente, el takoyaki es riquísimo.',
            },
            grammarTip: {
              en: 'い-adjectives form "even if/though" by replacing い with くても: 熱い → 熱くても, 難しい → 難しくても!',
              es: 'Los adjetivos -i forman "aunque" cambiando い por くても: 熱い → 熱くても, 難しい → 難しくても.',
            },
          },
          {
            id: 'hs25-3',
            x: 35,
            y: 72,
            label: { en: 'Shaved Ice Stall', es: 'Puesto de granizado japonés (kakigori)' },
            word: {
              ruby: 'がんばります',
              kana: 'がんばります',
              romaji: 'ganbarimasu',
            },
            example: {
              ruby: 'いくら 難[むずか]しくても、毎日[まいにち] がんばります！',
              kana: 'いくら むずかしくても、まいにち がんばります！',
              romaji: 'Ikura muzukashikutemo, mainichi ganbarimasu!',
            },
            exampleTranslation: {
              en: 'No matter how difficult it is, I’ll do my best every day!',
              es: 'Por más difícil que sea, ¡me esforzaré todos los días!',
            },
            grammarTip: {
              en: 'Pair いくら ("no matter how much") with 〜ても / 〜くても / 〜でも to express unstoppable determination!',
              es: 'Combina いくら ("por más que") con 〜ても / 〜くても / 〜でも para expresar una determinación imparable.',
            },
            puzzle: {
              type: 'camera',
              prompt: {
                en: 'Mika raises her camera beneath the glowing lanterns! Complete your Book 1 Graduation motto:',
                es: '¡Mika levanta su cámara bajo las linternas encendidas! Completa tu lema de graduación del Libro 1:',
              },
              promptJp: {
                ruby: 'いくら 難[むずか]しくても、＿＿＿！',
                kana: 'いくら むずかしくても、＿＿＿！',
                romaji: 'Ikura muzukashikutemo, ___!',
                tts: 'いくら むずかしくても',
              },
              options: [
                {
                  id: 'ch25-opt-1',
                  label: {
                    en: 'I will do my best every day!',
                    es: '¡Me esforzaré todos los días!',
                  },
                  jp: {
                    ruby: '毎日[まいにち] がんばります！',
                    kana: 'まいにち がんばります！',
                    romaji: 'Mainichi ganbarimasu!',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Click! Flash! A golden memory under the festival sky—congratulations, Minna no Nihongo I graduate!',
                    es: '¡Clic! ¡Flash! Un recuerdo dorado bajo el cielo del festival: ¡felicidades por completar Minna no Nihongo I!',
                  },
                },
                {
                  id: 'ch25-opt-2',
                  label: {
                    en: 'I rested tomorrow (past tense mismatch).',
                    es: 'Descansé mañana (tiempo incompatible).',
                  },
                  jp: {
                    ruby: 'あした 休[やす]みました。',
                    kana: 'あした やすみました。',
                    romaji: 'Ashita yasumimashita.',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Watch the tense! いくら 〜ても here pairs with a present/future resolve like がんばります.',
                    es: '¡Fíjate en el tiempo verbal! いくら 〜ても pide aquí un propósito presente o futuro como がんばります.',
                  },
                },
                {
                  id: 'ch25-opt-3',
                  label: {
                    en: 'If it rains... (incomplete clause).',
                    es: 'Si llueve... (oración incompleta).',
                  },
                  jp: {
                    ruby: '雨[あめ]が 降[ふ]ったら。',
                    kana: 'あめが ふったら。',
                    romaji: 'Ame ga futtara.',
                    tts: 'あめが ふったら',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'That’s another conditional fragment rather than a main conclusion! Finish with がんばります.',
                    es: 'Eso es otro condicional incompleto, no una conclusión principal. Completa con がんばります.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Grand Finale Photographer Stamp',
                es: 'Sello · Fotografía del gran final',
              },
            },
          },
          {
            id: 'hs25-4',
            x: 69,
            y: 47,
            label: { en: 'Shrine Torii Gate & Steps', es: 'Portal torii y escalinata' },
            word: {
              ruby: 'お祭[まつ]り',
              kana: 'おまつり',
              romaji: 'omatsuri',
              tts: 'おまつり',
            },
            example: {
              ruby: 'お祭[まつ]りが 終[お]わったら、神社[じんじゃ]の 前[まえ]で 会[あ]いましょう。',
              kana: 'おまつりが おわったら、じんじゃの まえで あいましょう。',
              romaji: 'Omatsuri ga owattara, jinja no mae de aimashou.',
              tts: 'おまつりが おわったら、じんじゃの まえで あいましょう。',
            },
            exampleTranslation: {
              en: 'Once the festival ends, let’s meet in front of the shrine.',
              es: 'Cuando termine el festival, nos encontramos frente al santuario.',
            },
            grammarTip: {
              en: 'Build たら easily from the Ch. 19 plain past form—just add ら! 終わった → 終わったら, 着いた → 着いたら, 暇だった → 暇だったら.',
              es: 'Forma el condicional -tara muy fácilmente a partir de la forma -ta del Cap. 19: ¡solo agrega ら! 終わった → 終わったら, 着いた → 着いたら, 暇だった → 暇だったら.',
            },
          },
        ],
        challenges: [
          {
            id: 'c25-1',
            chapter: 25,
            grammarTag: 'V-たら · 条件[じょうけん] (もし〜)',
            npcLine: {
              ruby: '今夜[こんや]は とても 楽[たの]しみですね！でも、天気[てんき]は 大丈夫[だいじょうぶ]ですか。',
              kana: 'こんやは とても たのしみですね！でも、てんきは だいじょうぶですか。',
              romaji: 'Konya wa totemo tanoshimi desu ne! Demo, tenki wa daijoubu desu ka.',
            },
            npcTranslation: {
              en: 'I’m so excited for tonight! Think the weather will hold up?',
              es: '¡Qué emoción por esta noche! Pero ¿crees que el clima nos acompañe?',
            },
            prompt: {
              en: 'Say: "If it rains, I will go home."',
              es: 'Di: "Si llueve, volveré a casa."',
            },
            tiles: [
              {
                id: 'amega',
                jp: { ruby: '雨[あめ]が', kana: 'あめが', romaji: 'ame ga', tts: 'あめが' },
                role: 'noun',
                gloss: { en: 'rain (subj.)', es: 'lluvia (suj.)' },
              },
              {
                id: 'futtara',
                jp: { ruby: '降[ふ]ったら、', kana: 'ふったら、', romaji: 'futtara,', tts: 'ふったら' },
                role: 'verb',
                gloss: { en: 'rain (futtara)', es: 'llover (futtara)' },
              },
              {
                id: 'furutara',
                jp: { ruby: '降[ふ]るたら、', kana: 'ふるたら、', romaji: 'furutara,', tts: 'ふるたら' },
                role: 'verb',
                gloss: { en: 'rain (furutara)', es: 'llover (furutara)' },
              },
              {
                id: 'futtemo',
                jp: { ruby: '降[ふ]っても、', kana: 'ふっても、', romaji: 'futtemo,', tts: 'ふっても' },
                role: 'verb',
                gloss: { en: 'rain (futtemo)', es: 'llover (futtemo)' },
              },
              {
                id: 'uchie',
                jp: { ruby: 'うちへ', kana: 'うちへ', romaji: 'uchi e' },
                role: 'noun',
                gloss: { en: 'home (toward)', es: 'a casa' },
              },
              {
                id: 'kaerimasu',
                jp: { ruby: '帰[かえ]ります', kana: 'かえります', romaji: 'kaerimasu' },
                role: 'verb',
                gloss: { en: 'go home', es: 'volveré' },
              },
            ],
            acceptedTileSequences: [['amega', 'futtara', 'uchie', 'kaerimasu']],
            solution: {
              ruby: '雨[あめ]が 降[ふ]ったら、うちへ 帰[かえ]ります。',
              kana: 'あめが ふったら、うちへ かえります。',
              romaji: 'Ame ga futtara, uchi e kaerimasu.',
              tts: 'あめが ふったら、うちへ かえります。',
            },
            grammarNote: {
              en: 'Form conditional たら by taking the plain past た-form and adding ら: 降ります → 降った → 降ったら ("if it rains").',
              es: 'Forma el condicional -tara tomando el pasado en forma llana (forma -ta) y agregando ら: 降ります → 降った → 降ったら ("si llueve").',
            },
            mistakeHints: [
              {
                triggerTileId: 'furutara',
                message: {
                  en: 'Attach ら to the た-form (降った + ら = 降ったら), never to the dictionary form 降る!',
                  es: 'Agrega ら a la forma -ta (降った + ら = 降ったら), nunca a la forma diccionario 降る.',
                },
              },
              {
                triggerTileId: 'futtemo',
                message: {
                  en: '降っても means "even if it rains". To say "IF it rains", use 降ったら!',
                  es: '降っても significa "aunque llueva". Para decir "SI llueve", usa 降ったら.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '大丈夫[だいじょうぶ]ですよ！今夜[こんや]は とても いい 天気[てんき]ですよ！',
                kana: 'だいじょうぶですよ！こんやは とても いい てんきですよ！',
                romaji: 'Daijoubu desu yo! Konya wa totemo ii tenki desu yo!',
                tts: 'だいじょうぶですよ！こんやは とても いい てんきですよ！',
              },
              translation: {
                en: 'No worries! Tonight’s weather is gorgeous!',
                es: '¡No te preocupes! ¡Esta noche hace un tiempo precioso!',
              },
            },
          },
          {
            id: 'c25-2',
            chapter: 25,
            grammarTag: 'V-たら · 完了後[かんりょうご]の依頼[いらい]',
            npcLine: {
              ruby: 'わたしは 先[さき]に 駅[えき]へ 行[い]きますね！',
              kana: 'わたしは さきに えきへ いきますね！',
              romaji: 'Watashi wa saki ni eki e ikimasu ne!',
            },
            npcTranslation: {
              en: 'I’m heading to the station ahead of you!',
              es: '¡Me adelanto hacia la estación!',
            },
            prompt: {
              en: 'Ask politely: "When you arrive at the station, please call me."',
              es: 'Pide amablemente: "Cuando llegues a la estación, llámame, por favor."',
            },
            tiles: [
              {
                id: 'ekini',
                jp: { ruby: '駅[えき]に', kana: 'えきに', romaji: 'eki ni' },
                role: 'noun',
                gloss: { en: 'at the station', es: 'a la estación' },
              },
              {
                id: 'tsuitara',
                jp: { ruby: '着[つ]いたら、', kana: 'ついたら、', romaji: 'tsuitara,' },
                role: 'verb',
                gloss: { en: 'arrive (tsuitara)', es: 'llegar (tsuitara)' },
              },
              {
                id: 'tsukutara',
                jp: { ruby: '着[つ]くたら、', kana: 'つくたら、', romaji: 'tsukutara,' },
                role: 'verb',
                gloss: { en: 'arrive (tsukutara)', es: 'llegar (tsukutara)' },
              },
              {
                id: 'tsukuto',
                jp: { ruby: '着[つ]くと、', kana: 'つくと、', romaji: 'tsukuto,' },
                role: 'verb',
                gloss: { en: 'arrive (tsuku to)', es: 'llegar (tsuku to)' },
              },
              {
                id: 'denwao',
                jp: { ruby: '電話[でんわ]を', kana: 'でんわを', romaji: 'denwa o' },
                role: 'noun',
                gloss: { en: 'phone call (obj.)', es: 'llamada (obj.)' },
              },
              {
                id: 'kakete',
                jp: { ruby: 'かけて', kana: 'かけて', romaji: 'kakete' },
                role: 'verb',
                gloss: { en: 'make a call (te-form)', es: 'llamar (forma -te)' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'desire',
                gloss: { en: 'please', es: 'por favor' },
              },
            ],
            acceptedTileSequences: [['ekini', 'tsuitara', 'denwao', 'kakete', 'kudasai']],
            solution: {
              ruby: '駅[えき]に 着[つ]いたら、電話[でんわ]を かけて ください。',
              kana: 'えきに ついたら、でんわを かけて ください。',
              romaji: 'Eki ni tsuitara, denwa o kakete kudasai.',
            },
            grammarNote: {
              en: 'V-たら also means "when/once V happens" in the future—and UNLIKE Ch. 23 〜と, it CAN be followed by requests (かけて ください)!',
              es: 'V-たら también significa "cuando/una vez que pase V" en el futuro, y A DIFERENCIA del 〜と del Cap. 23, ¡SÍ puede llevar pedidos (かけて ください)!',
            },
            mistakeHints: [
              {
                triggerTileId: 'tsukuto',
                message: {
                  en: 'Ch. 23 〜と cannot be followed by a request (〜て ください)! Use 〜たら: 着いたら.',
                  es: 'El 〜と del Cap. 23 no puede ir seguido de un pedido (〜て ください). Usa 〜たら: 着いたら.',
                },
              },
              {
                triggerTileId: 'tsukutara',
                message: {
                  en: 'Build たら from the た-form: 着きます → 着いた → 着いたら!',
                  es: 'Forma el condicional -tara desde la forma -ta: 着きます → 着いた → 着いたら.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'はい、わかりました！着[つ]いたら、すぐ 電話[でんわ]しますね！',
                kana: 'はい、わかりました！ついたら、すぐ でんわしますね！',
                romaji: 'Hai, wakarimashita! Tsuitara, sugu denwa shimasu ne!',
              },
              translation: {
                en: 'Got it! As soon as I arrive, I’ll call you right away!',
                es: '¡Entendido! Apenas llegue, te llamo enseguida.',
              },
            },
          },
          {
            id: 'c25-3',
            chapter: 25,
            grammarTag: 'もし い形容詞[けいようし] かったら',
            npcLine: {
              ruby: 'わあ、この 浴衣[ゆかた]、とても すてきですね！買[か]いますか。',
              kana: 'わあ、この ゆかた、とても すてきですね！かいますか。',
              romaji: 'Waa, kono yukata, totemo suteki desu ne! Kaimasu ka.',
              tts: 'わあ、この ゆかた、とても すてきですね！かいますか。',
            },
            npcTranslation: {
              en: 'Whoa, this yukata is so gorgeous! Are you going to buy it?',
              es: '¡Guau, esta yukata está preciosa! ¿La vas a comprar?',
            },
            prompt: {
              en: 'Say: "If it’s cheap, I will buy it."',
              es: 'Di: "Si es barata, la compro."',
            },
            tiles: [
              {
                id: 'moshi',
                jp: { ruby: 'もし', kana: 'もし', romaji: 'moshi' },
                role: 'expr',
                gloss: { en: 'if (hypothetical)', es: 'si (hipotético)' },
              },
              {
                id: 'yasukattara',
                jp: { ruby: '安[やす]かったら、', kana: 'やすかったら、', romaji: 'yasukattara,' },
                role: 'adj',
                gloss: { en: 'cheap (yasukattara)', es: 'barata (yasukattara)' },
              },
              {
                id: 'yasuidattara',
                jp: { ruby: '安[やす]いだったら、', kana: 'やすいだったら、', romaji: 'yasui dattara,' },
                role: 'adj',
                gloss: { en: 'cheap (yasui dattara)', es: 'barata (yasui dattara)' },
              },
              {
                id: 'yasukutemo',
                jp: { ruby: '安[やす]くても、', kana: 'やすくても、', romaji: 'yasukutemo,' },
                role: 'adj',
                gloss: { en: 'cheap (yasukutemo)', es: 'barata (yasukutemo)' },
              },
              {
                id: 'soreo',
                jp: { ruby: 'それを', kana: 'それを', romaji: 'sore o' },
                role: 'noun',
                gloss: { en: 'that / it (obj.)', es: 'esa / la (obj.)' },
              },
              {
                id: 'kaimasu',
                jp: { ruby: '買[か]います', kana: 'かいます', romaji: 'kaimasu' },
                role: 'verb',
                gloss: { en: 'buy', es: 'compro' },
              },
            ],
            acceptedTileSequences: [['moshi', 'yasukattara', 'soreo', 'kaimasu']],
            solution: {
              ruby: 'もし 安[やす]かったら、それを 買[か]います。',
              kana: 'もし やすかったら、それを かいます。',
              romaji: 'Moshi yasukattara, sore o kaimasu.',
            },
            grammarNote: {
              en: 'い-adjectives form たら from their plain past (〜かった + ら): 安い → 安かったら. Pairing もし at the start signals a hypothetical "if".',
              es: 'Los adjetivos -i forman el condicional -tara desde su pasado en forma llana (〜かった + ら): 安い → 安かったら. Poner もし al inicio enfatiza la hipótesis ("si acaso...").',
            },
            mistakeHints: [
              {
                triggerTileId: 'yasuidattara',
                message: {
                  en: 'だったら is for nouns and な-adjectives! い-adjectives change い → かったら: 安かったら.',
                  es: 'だったら es para sustantivos y adjetivos -na. Los adjetivos -i cambian い por かったら: 安かったら.',
                },
              },
              {
                triggerTileId: 'yasukutemo',
                message: {
                  en: '安くても means "even if it’s cheap". Use 安かったら for "if it’s cheap"!',
                  es: '安くても significa "aunque sea barata". Usa 安かったら para "si es barata".',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'あっ、とても 安[やす]いですよ！とても すてきですね！',
                kana: 'あっ、とても やすいですよ！とても すてきですね！',
                romaji: 'A, totemo yasui desu yo! Totemo suteki desu ne!',
                tts: 'あっ、とても やすいですよ！とても すてきですね！',
              },
              translation: {
                en: 'Oh, it really is cheap! It’s so lovely!',
                es: '¡Ah, sí está muy barata! ¡Está preciosa!',
              },
            },
          },
          {
            id: 'c25-4',
            chapter: 25,
            grammarTag: 'N・な形容詞[けいようし] でも · 逆接[ぎゃくせつ]',
            npcLine: {
              ruby: '毎日[まいにち] 日本語[にほんご]を 勉強[べんきょう]していますか。日曜日[にちようび]も？',
              kana: 'まいにち にほんごを べんきょうしていますか。にちようびも？',
              romaji: 'Mainichi Nihongo o benkyou shite imasu ka. Nichiyoubi mo?',
              tts: 'まいにち にほんごを べんきょうしていますか。にちようびも？',
            },
            npcTranslation: {
              en: 'Do you study Japanese every day? Even on Sundays?',
              es: '¿Estudias japonés todos los días? ¿Incluso los domingos?',
            },
            prompt: {
              en: 'Say: "Even on Sunday, I study Japanese."',
              es: 'Di: "Incluso los domingos, estudio japonés."',
            },
            tiles: [
              {
                id: 'nichiyoubi',
                jp: { ruby: '日曜日[にちようび]', kana: 'にちようび', romaji: 'nichiyoubi' },
                role: 'time',
                gloss: { en: 'Sunday', es: 'domingo' },
              },
              {
                id: 'demo',
                jp: { ruby: 'でも、', kana: 'でも、', romaji: 'demo,' },
                role: 'particle',
                gloss: { en: 'even if / on (demo)', es: 'aunque / incluso (demo)' },
              },
              {
                id: 'temo',
                jp: { ruby: 'ても、', kana: 'ても、', romaji: 'temo,' },
                role: 'particle',
                gloss: { en: 'even if (temo)', es: 'aunque (temo)' },
              },
              {
                id: 'dattara',
                jp: { ruby: 'だったら、', kana: 'だったら、', romaji: 'dattara,' },
                role: 'particle',
                gloss: { en: 'if it is (dattara)', es: 'si es (dattara)' },
              },
              {
                id: 'nihongoo',
                jp: { ruby: '日本語[にほんご]を', kana: 'にほんごを', romaji: 'Nihongo o', tts: 'にほんごを' },
                role: 'noun',
                gloss: { en: 'Japanese (obj.)', es: 'japonés (obj.)' },
              },
              {
                id: 'benkyoushimasu',
                jp: { ruby: '勉強[べんきょう]します', kana: 'べんきょうします', romaji: 'benkyou shimasu' },
                role: 'verb',
                gloss: { en: 'study', es: 'estudio' },
              },
            ],
            acceptedTileSequences: [['nichiyoubi', 'demo', 'nihongoo', 'benkyoushimasu']],
            solution: {
              ruby: '日曜日[にちようび]でも、日本語[にほんご]を 勉強[べんきょう]します。',
              kana: 'にちようびでも、にほんごを べんきょうします。',
              romaji: 'Nichiyoubi demo, Nihongo o benkyou shimasu.',
              tts: 'にちようびでも、にほんごを べんきょうします。',
            },
            grammarNote: {
              en: 'Nouns and な-adjectives take でも ("even if / even on"): 日曜日でも ("even on Sunday"), 雨でも ("even if it rains"), 暇でも ("even if free").',
              es: 'Los sustantivos y adjetivos -na llevan でも ("aunque / incluso"): 日曜日でも ("aunque sea domingo / incluso los domingos"), 雨でも ("aunque llueva").',
            },
            mistakeHints: [
              {
                triggerTileId: 'temo',
                message: {
                  en: 'ても follows verb stems (降っても). Nouns and な-adjectives always take でも: 日曜日でも!',
                  es: 'ても se usa con verbos (降っても). Los sustantivos y adjetivos -na siempre llevan でも: 日曜日でも.',
                },
              },
              {
                triggerTileId: 'dattara',
                message: {
                  en: '日曜日だったら means "if it’s Sunday". For "EVEN on Sunday", use 日曜日でも!',
                  es: '日曜日だったら significa "si es domingo". Para "AUNQUE sea domingo / INCLUSO los domingos", usa 日曜日でも.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'すごいですね！ほんとうに すばらしいです！',
                kana: 'すごいですね！ほんとうに すばらしいです！',
                romaji: 'Sugoi desu ne! Hontou ni subarashii desu!',
                tts: 'すごいですね！ほんとうに すばらしいです！',
              },
              translation: {
                en: 'That’s amazing! Truly wonderful dedication!',
                es: '¡Qué increíble! ¡Es realmente admirable!',
              },
            },
          },
          {
            id: 'c25-5',
            chapter: 25,
            grammarTag: 'いくら 〜くても · 卒業[そつぎょう]フィナーレ',
            npcLine: {
              ruby: 'おめでとうございます！これで 25課[にじゅうごか]まで 全部[ぜんぶ] 終[お]わりましたね！これからも 勉強[べんきょう]しますか。',
              kana: 'おめでとうございます！これで にじゅうごかまで ぜんぶ おわりましたね！これからも べんきょうしますか。',
              romaji:
                'Omedetou gozaimasu! Kore de nijuugoka made zenbu owarimashita ne! Kore kara mo benkyou shimasu ka.',
              tts: 'おめでとうございます！これで にじゅうごかまで ぜんぶ おわりましたね！これからも べんきょうしますか。',
            },
            npcTranslation: {
              en: 'Congratulations! You’ve now completed all the way through Chapter 25! Will you keep studying from here on?',
              es: '¡Felicidades! ¡Ya terminaste todo hasta el capítulo 25! ¿Seguirás estudiando de ahora en adelante?',
            },
            prompt: {
              en: 'Make your Book 1 Graduation promise: "No matter how difficult it is, I will keep doing my best!"',
              es: 'Haz tu promesa de graduación del Libro 1: "Por más difícil que sea, ¡seguiré dando lo mejor de mí!"',
            },
            tiles: [
              {
                id: 'ikura',
                jp: { ruby: 'いくら', kana: 'いくら', romaji: 'ikura' },
                role: 'expr',
                gloss: { en: 'no matter how much', es: 'por más que' },
              },
              {
                id: 'muzukashikutemo',
                jp: {
                  ruby: '難[むずか]しくても、',
                  kana: 'むずかしくても、',
                  romaji: 'muzukashikutemo,',
                },
                role: 'adj',
                gloss: { en: 'difficult (muzukashikutemo)', es: 'difícil (muzukashikutemo)' },
              },
              {
                id: 'muzukashiidemo',
                jp: {
                  ruby: '難[むずか]しいでも、',
                  kana: 'むずかしいでも、',
                  romaji: 'muzukashii demo,',
                },
                role: 'adj',
                gloss: { en: 'difficult (muzukashii demo)', es: 'difícil (muzukashii demo)' },
              },
              {
                id: 'muzukashikattara',
                jp: {
                  ruby: '難[むずか]しかったら、',
                  kana: 'むずかしかったら、',
                  romaji: 'muzukashikattara,',
                },
                role: 'adj',
                gloss: { en: 'difficult (muzukashikattara)', es: 'difícil (muzukashikattara)' },
              },
              {
                id: 'korekaramo',
                jp: { ruby: 'これからも', kana: 'これからも', romaji: 'kore kara mo' },
                role: 'time',
                gloss: { en: 'from now on too', es: 'de ahora en adelante' },
              },
              {
                id: 'ganbarimasu',
                jp: { ruby: 'がんばります', kana: 'がんばります', romaji: 'ganbarimasu' },
                role: 'verb',
                gloss: { en: 'will do my best', es: 'me esforzaré' },
              },
            ],
            acceptedTileSequences: [['ikura', 'muzukashikutemo', 'korekaramo', 'ganbarimasu']],
            solution: {
              ruby: 'いくら 難[むずか]しくても、これからも がんばります。',
              kana: 'いくら むずかしくても、これからも がんばります。',
              romaji: 'Ikura muzukashikutemo, kore kara mo ganbarimasu.',
            },
            grammarNote: {
              en: 'Grand Finale pattern: いくら + [い-adj くても / V-ても / な-adj・N でも] expresses "no matter how much..., still...". Here, 難しい → 難しくても!',
              es: 'Estructura del gran final: いくら + [adj. -i くても / V-ても / adj. -na・N でも] expresa "por más que..., aun así...". Aquí, 難しい → 難しくても.',
            },
            mistakeHints: [
              {
                triggerTileId: 'muzukashiidemo',
                message: {
                  en: '難しい is an い-adjective—replace い with くても (難しくても), never いでも!',
                  es: '難しい es un adjetivo -i: cambia い por くても (難しくても), nunca いでも.',
                },
              },
              {
                triggerTileId: 'muzukashikattara',
                message: {
                  en: 'いくら pairs with concession 〜ても / 〜くても ("no matter how hard"), not conditional かったら!',
                  es: 'いくら combina con el concesivo 〜ても / 〜くても ("por más difícil que sea"), no con かったら.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'かんぱい！はるかさんも けんじさんも、みんな とても うれしいです！本当[ほんとう]に おめでとうございます！',
                kana: 'かんぱい！はるかさんも けんじさんも、みんな とても うれしいです！ほんとうに おめでとうございます！',
                romaji:
                  'Kanpai! Haruka-san mo Kenji-san mo, minna totemo ureshii desu! Hontou ni omedetou gozaimasu!',
                tts: 'かんぱい！はるかさんも けんじさんも、みんな とても うれしいです！ほんとうに おめでとうございます！',
              },
              translation: {
                en: 'Cheers! Haruka, Kenji, and I are all celebrating with you! Truly congratulations!',
                es: '¡Salud! ¡Haruka, Kenji y yo estamos celebrando contigo! ¡Muchísimas felicidades!',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act25-1': {
        jp: {
          ruby: 'みんなの日本語[にほんご] 1課[いっか]から 25課[にじゅうごか]まで 卒業[そつぎょう] おめでとうございます！これからも 一緒[いっしょ]に がんばりましょう！',
          kana: 'みんなの にほんご いっかから にじゅうごかまで そつぎょう おめでとうございます！これからも いっしょに がんばりましょう！',
          romaji:
            'Minna no Nihongo ikka kara nijuugoka made sotsugyou omedetou gozaimasu! Kore kara mo issho ni ganbarimashou!',
          tts: 'みんなの にほんご いっかから にじゅうごかまで そつぎょう おめでとうございます！これからも いっしょに がんばりましょう！',
        },
        tr: {
          en: 'Congratulations on graduating from Minna no Nihongo I (Chapters 1–25)! Let’s keep cheering you on together!',
          es: '¡Felicidades por graduarte de Minna no Nihongo I (capítulos 1 al 25)! ¡Sigamos avanzando juntos!',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp25-1',
        formula: {
          en: 'V-た・なかった ／ いAdj-かった ／ なAdj・N-だった + ら',
          es: 'V-た・なかった ／ い-Adj.-かった ／ な-Adj.・N-だった + ら',
        },
        title: {
          en: 'Conditional "If ..." with 〜たら',
          es: 'Condicional "si..." con 〜たら',
        },
        explanation: {
          en: 'Take ANY plain past form (V-た, V-なかった, い-adj かった, な-adj/N だった) and add ら! Use もし at the beginning for hypothetical "if" scenarios.',
          es: 'Toma CUALQUIER pasado en forma llana (V-た, V-なかった, adj. -i かった, adj. -na / sust. だった) y agrega ら. Coloca もし al inicio para enfatizar una hipótesis.',
        },
        example: {
          ruby: '雨[あめ]が 降[ふ]ったら、うちへ 帰[かえ]ります。／ もし 安[やす]かったら、買[か]います。',
          kana: 'あめが ふったら、うちへ かえります。／ もし やすかったら、かいます。',
          romaji: 'Ame ga futtara, uchi e kaerimasu. / Moshi yasukattara, kaimasu.',
          tts: 'あめが ふったら、うちへ かえります。もし やすかったら、かいます。',
        },
        exampleTranslation: {
          en: 'If it rains, I’ll go home. / If it’s cheap, I’ll buy it.',
          es: 'Si llueve, vuelvo a casa. / Si es barata, la compro.',
        },
      },
      {
        id: 'gp25-2',
        formula: 'V-たら、〜てください・〜ましょう（完了後[かんりょうご]）',
        title: {
          en: '"When / Once ..." Future Completion with V-たら',
          es: '"Cuando / una vez que..." en el futuro con V-たら',
        },
        explanation: {
          en: 'V-たら also marks an event that will definitely happen in the future ("once you arrive..."). Unlike Ch. 23 〜と, V-たら freely allows requests, wishes, and invitations!',
          es: 'V-たら también indica algo que seguro pasará ("cuando llegues..."). A diferencia del 〜と del Cap. 23, V-たら permite pedidos, deseos e invitaciones.',
        },
        example: {
          ruby: '駅[えき]に 着[つ]いたら、電話[でんわ]を かけて ください。',
          kana: 'えきに ついたら、でんわを かけて ください。',
          romaji: 'Eki ni tsuitara, denwa o kakete kudasai.',
        },
        exampleTranslation: {
          en: 'When you arrive at the station, please call me.',
          es: 'Cuando llegues a la estación, llámame, por favor.',
        },
      },
      {
        id: 'gp25-3',
        formula: {
          en: 'V-ても・なくても ／ いAdj-くても ／ なAdj・N-でも',
          es: 'V-ても・なくても ／ い-Adj.-くても ／ な-Adj.・N-でも',
        },
        title: {
          en: 'Concession "Even if / Even though" (〜ても・〜でも)',
          es: 'Concesión "aunque / incluso si" (〜ても・〜でも)',
        },
        explanation: {
          en: 'Verbs add も to て-form (降っても) or なくても (食べなくても); い-adjectives replace い with くても (難しくても); な-adjectives and nouns attach でも (日曜日でも).',
          es: 'Los verbos agregan も a la forma -te (降っても) o a なくて (食べなくても); los adjetivos -i cambian い por くても (難しくても); los adjetivos -na y los sustantivos agregan でも (日曜日でも).',
        },
        example: {
          ruby: '日曜日[にちようび]でも、日本語[にほんご]を 勉強[べんきょう]します。',
          kana: 'にちようびでも、にほんごを べんきょうします。',
          romaji: 'Nichiyoubi demo, Nihongo o benkyou shimasu.',
          tts: 'にちようびでも、にほんごを べんきょうします。',
        },
        exampleTranslation: {
          en: 'Even on Sunday, I study Japanese.',
          es: 'Incluso los domingos, estudio japonés.',
        },
      },
      {
        id: 'gp25-4',
        formula: 'いくら 〜ても ／ もし 〜たら',
        title: {
          en: 'Pairing いくら with 〜ても & もし with 〜たら',
          es: 'Pares clave: いくら con 〜ても y もし con 〜たら',
        },
        explanation: {
          en: 'もし foreshadows a hypothetical 〜たら ("if by chance..."), while いくら foreshadows a concessive 〜ても ("no matter how much...").',
          es: 'もし anuncia un condicional 〜たら ("si por acaso..."), mientras que いくら anuncia un concesivo 〜ても ("por más que...").',
        },
        example: {
          ruby: 'いくら 難[むずか]しくても、これからも がんばります。',
          kana: 'いくら むずかしくても、これからも がんばります。',
          romaji: 'Ikura muzukashikutemo, kore kara mo ganbarimasu.',
        },
        exampleTranslation: {
          en: 'No matter how difficult it is, I will keep doing my best!',
          es: 'Por más difícil que sea, ¡seguiré esforzándome!',
        },
      },
    ],
    vocabList: [
      {
        id: 'v25-1',
        jp: { ruby: '考[かんが]えます', kana: 'かんがえます', romaji: 'kangaemasu' },
        meaning: { en: 'to think / consider', es: 'pensar / considerar' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v25-2',
        jp: { ruby: '着[つ]きます', kana: 'つきます', romaji: 'tsukimasu' },
        meaning: { en: 'to arrive (at a station)', es: 'llegar (a un lugar)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v25-3',
        jp: { ruby: 'とります', kana: 'とります', romaji: 'torimasu' },
        meaning: { en: 'to grow old (年をとります)', es: 'cumplir años / envejecer (年をとります)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v25-4',
        jp: { ruby: '足[た]ります', kana: 'たります', romaji: 'tarimasu' },
        meaning: { en: 'to be enough / sufficient', es: 'ser suficiente / alcanzar' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v25-5',
        jp: { ruby: 'がんばります', kana: 'がんばります', romaji: 'ganbarimasu' },
        meaning: { en: 'to do one’s best / hang in there', es: 'esforzarse / dar lo mejor' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v25-6',
        jp: { ruby: '田舎[いなか]', kana: 'いなか', romaji: 'inaka', tts: 'いなか' },
        meaning: { en: 'countryside / hometown', es: 'campo / pueblo natal' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v25-7',
        jp: { ruby: 'チャンス', kana: 'チャンス', romaji: 'chansu' },
        meaning: { en: 'chance / opportunity', es: 'oportunidad' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v25-8',
        jp: { ruby: '億[おく]', kana: 'おく', romaji: 'oku' },
        meaning: { en: 'one hundred million', es: 'cien millones' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v25-9',
        jp: { ruby: '花火[はなび]', kana: 'はなび', romaji: 'hanabi', tts: 'はなび' },
        meaning: { en: 'fireworks', es: 'fuegos artificiales' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v25-10',
        jp: { ruby: '浴衣[ゆかた]', kana: 'ゆかた', romaji: 'yukata', tts: 'ゆかた' },
        meaning: { en: 'summer cotton kimono (yukata)', es: 'yukata (kimono ligero de verano)' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v25-11',
        jp: { ruby: 'もし', kana: 'もし', romaji: 'moshi' },
        meaning: { en: 'if (paired with 〜たら)', es: 'si (junto con 〜たら)' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
      {
        id: 'v25-12',
        jp: { ruby: 'いくら', kana: 'いくら', romaji: 'ikura' },
        meaning: { en: 'no matter how much (paired with 〜ても)', es: 'por más que (junto con 〜ても)' },
        tag: { en: 'Adverb', es: 'Adverbio' },
      },
      {
        id: 'v25-13',
        jp: { ruby: 'これからも', kana: 'これからも', romaji: 'kore kara mo' },
        meaning: { en: 'from now on as well', es: 'de ahora en adelante también' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
      {
        id: 'v25-14',
        jp: { ruby: 'おめでとうございます', kana: 'おめでとうございます', romaji: 'omedetou gozaimasu' },
        meaning: { en: 'congratulations!', es: '¡felicidades!' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
    ],
    completeTitle: {
      en: '🎉 Minna no Nihongo I Complete (Ch. 1–25)!',
      es: '🎉 ¡Minna no Nihongo I completado (Cap. 1–25)!',
    },
    completeBody: {
      en: 'Bravo!! Under the festival fireworks with Mika, Haruka, and Kenji, you have mastered all 25 chapters of Minna no Nihongo I—from your first はじめまして to conditionals, favors, and casual Tokyo conversations!',
      es: '¡¡Bravo!! Bajo los fuegos artificiales del festival junto a Mika, Haruka y Kenji, completaste los 25 capítulos de Minna no Nihongo I: desde tu primer はじめまして hasta condicionales, favores y charlas cotidianas en Tokio.',
    },
  },
];
