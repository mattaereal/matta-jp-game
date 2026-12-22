import type { EncounterScenario } from '../../types/encounters';

export const FOOD_SCENARIOS: EncounterScenario[] = [
  // =========================================================================
  // SCENARIO 5 — Konbini Rapid-Fire (Order 5 · Survival)
  // =========================================================================
  {
    id: 'konbini-rapid-fire',
    order: 5,
    category: 'food',
    difficulty: 'survival',
    title: {
      en: 'Konbini Rapid-Fire',
      es: 'Caja exprés en el konbini',
    },
    titleJp: {
      ruby: 'コンビニの レジ対決[たいけつ]',
      kana: 'コンビニの レジたいけつ',
      romaji: 'Konbini no reji taiketsu',
      tts: 'コンビニのレジたいけつ',
    },
    tagline: {
      en: 'Survive Japan’s iconic four-question convenience store checkout at dusk.',
      es: 'Sobrevive al clásico interrogatorio de cuatro preguntas en la caja de un konbini al atardecer.',
    },
    location: {
      en: 'Neighborhood Konbini · Shibuya',
      es: 'Konbini del barrio · Shibuya',
    },
    timeOfDay: {
      en: 'Dusk · 6:45 PM',
      es: 'Atardecer · 6:45 PM',
    },
    backgroundUrl: 'art/scene-konbini-bookshop.jpg',
    npc: {
      name: 'Ren',
      nameJp: {
        ruby: 'レン',
        kana: 'レン',
        romaji: 'Ren',
      },
      role: {
        en: 'Brisk Konbini Clerk',
        es: 'Cajero veloz de konbini',
      },
      voice: 'male',
      avatarEmoji: '🏪',
      accentColor: '#10b981',
    },
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        stepNumber: 1,
        npcMood: 'warm',
        stageDirection: {
          en: 'You set a salmon bento, a tuna-mayo onigiri, and iced green tea on the counter. The scanner beeps three times in two seconds.',
          es: 'Dejas un bento de salmón, un onigiri de atún con mayonesa y un té verde frío en el mostrador. El escáner suena tres veces en dos segundos.',
        },
        npcLine: {
          ruby: 'いらっしゃいませ！袋[ふくろ]は ご利用[りよう]ですか。',
          kana: 'いらっしゃいませ！ふくろは ごりようですか。',
          romaji: 'Irasshaimase! Fukuro wa go-riyou desu ka.',
          tts: 'いらっしゃいませ！ふくろは ごりようですか。',
        },
        npcTranslation: {
          en: 'Welcome! Will you be needing a plastic bag?',
          es: '¡Bienvenido! ¿Va a necesitar bolsa?',
        },
        prompt: {
          en: 'Ren glances up with a friendly rhythm — bag or eco-bag?',
          es: 'Ren levanta la vista con una sonrisa ágil: ¿pides bolsa o llevas tu bolsa reutilizable?',
        },
        choices: [
          {
            id: 'c1-eco',
            intent: {
              en: 'Politely decline and show your own eco-bag',
              es: 'Rechazar con cortesía y mostrar tu bolsa reutilizable',
            },
            tone: 'warm',
            jp: {
              ruby: '大丈夫[だいじょうぶ]です。マイバッグが あります。',
              kana: 'だいじょうぶです。マイバッグが あります。',
              romaji: 'Daijoubu desu. Maibaggu ga arimasu.',
              tts: 'だいじょうぶです。マイバッグが あります。',
            },
            translation: {
              en: 'I’m fine, thanks. I have my own bag.',
              es: 'Así está bien, gracias. Traigo mi propia bolsa.',
            },
            tiles: [
              {
                id: 'daijoubu',
                jp: { ruby: '大丈夫[だいじょうぶ]です', kana: 'だいじょうぶです', romaji: 'daijoubu desu' },
                role: 'expr',
                gloss: { en: 'I’m good / no thanks', es: 'así está bien / no, gracias' },
              },
              {
                id: 'maibaggu',
                jp: { ruby: 'マイバッグ', kana: 'マイバッグ', romaji: 'maibaggu' },
                role: 'noun',
                gloss: { en: 'reusable bag', es: 'bolsa reutilizable' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject marker', es: 'partícula sujeto' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'have / exists', es: 'tengo / hay' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'arimasen',
                jp: { ruby: 'ありません', kana: 'ありません', romaji: 'arimasen' },
                role: 'verb',
                gloss: { en: 'don’t have', es: 'no tengo' },
              },
            ],
            acceptedTileSequences: [['daijoubu', 'maibaggu', 'ga', 'arimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'In Japanese shops, 大丈夫[だいじょうぶ]です (daijoubu desu) is the gold-standard polite "no thanks." Showing your eco-bag makes checkout effortless.',
              es: 'En las tiendas de Japón, 大丈夫[だいじょうぶ]です (daijoubu desu) es la forma más natural y cortés de decir "no, gracias". Mostrar tu bolsa agiliza todo.',
            },
            nextNodeId: 'n2-eco',
          },
          {
            id: 'c1-need-bag',
            intent: {
              en: 'Ask for one plastic bag politely',
              es: 'Pedir una bolsa plástica con cortesía',
            },
            tone: 'polite',
            jp: {
              ruby: 'はい、一枚[いちまい] お願[ねが]いします。',
              kana: 'はい、いちまい おねがいします。',
              romaji: 'Hai, ichimai onegaishimasu.',
              tts: 'はい、いちまい おねがいします。',
            },
            translation: {
              en: 'Yes, one bag please.',
              es: 'Sí, una bolsa por favor.',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'ichimai',
                jp: { ruby: '一枚[いちまい]', kana: 'いちまい', romaji: 'ichimai', tts: 'いちまい' },
                role: 'noun',
                gloss: { en: 'one flat item (bag)', es: 'una unidad plana (bolsa)' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'iie',
                jp: { ruby: 'いいえ', kana: 'いいえ', romaji: 'iie' },
                role: 'expr',
                gloss: { en: 'no', es: 'no' },
              },
              {
                id: 'ippon',
                jp: { ruby: '一本[いっぽん]', kana: 'いっぽん', romaji: 'ippon', tts: 'いっぽん' },
                role: 'noun',
                gloss: { en: 'one long item', es: 'un objeto alargado' },
              },
            ],
            acceptedTileSequences: [['hai', 'ichimai', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Bags use the flat-object counter 枚[まい] (mai). Since 2020, Japanese konbini charge ¥3–¥5 per plastic bag, so clerks always ask first.',
              es: 'Las bolsas usan el contador de objetos planos 枚[まい] (mai). Desde 2020 los konbini cobran ¥3–¥5 por bolsa, por eso siempre preguntan primero.',
            },
            nextNodeId: 'n2-bag',
          },
          {
            id: 'c1-panic-hai',
            intent: {
              en: 'Nod quickly and say yes without really catching the question',
              es: 'Asentir rápido y decir que sí sin haber entendido bien la pregunta',
            },
            tone: 'casual',
            jp: {
              ruby: 'えっと、はい、お願[ねが]いします。',
              kana: 'えっと、はい、おねがいします。',
              romaji: 'Etto, hai, onegaishimasu.',
            },
            translation: {
              en: 'Um, yes, please.',
              es: 'Eh, sí, por favor.',
            },
            tiles: [
              {
                id: 'etto',
                jp: { ruby: 'えっと', kana: 'えっと', romaji: 'etto' },
                role: 'expr',
                gloss: { en: 'um / let’s see', es: 'eh / a ver' },
              },
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'daijoubu',
                jp: { ruby: '大丈夫[だいじょうぶ]です', kana: 'だいじょうぶです', romaji: 'daijoubu desu' },
                role: 'expr',
                gloss: { en: 'no thanks', es: 'no, gracias' },
              },
            ],
            acceptedTileSequences: [['etto', 'hai', 'onegaishimasu']],
            rapportDelta: 0,
            culturalNote: {
              en: 'Every traveler does the reflexive "hai" on Day 1! Ren smoothly adds a ¥3 bag and keeps the line moving.',
              es: 'Todo viajero dice "hai" por reflejo el primer día. Ren agrega una bolsa de ¥3 con total naturalidad y sigue adelante.',
            },
            nextNodeId: 'n2-bag',
          },
        ],
      },

      'n2-eco': {
        id: 'n2-eco',
        stepNumber: 2,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Ren nods approvingly as you unfold your tote, then holds up the salmon bento toward the microwave behind him.',
          es: 'Ren asiente con una sonrisa al ver tu bolsa de tela y levanta el bento de salmón señalando el microondas detrás de él.',
        },
        npcLine: {
          ruby: 'エコバッグですね、ありがとうございます！お弁当[べんとう]は 温[あたた]めますか。',
          kana: 'エコバッグですね、ありがとうございます！おべんとうは あたためますか。',
          romaji: 'Ekobaggu desu ne, arigatou gozaimasu! Obentou wa atatamemasu ka.',
          tts: 'エコバッグですね、ありがとうございます！おべんとうは あたためますか。',
        },
        npcTranslation: {
          en: 'Your own bag, thank you! Would you like me to warm up the bento?',
          es: '¡Trae su propia bolsa, muchas gracias! ¿Quiere que le caliente el bento?',
        },
        prompt: {
          en: 'You’re heading back to eat right away — warm it up or keep it as-is?',
          es: 'Vas a comer en unos minutos: ¿lo calientas aquí o lo llevas tal cual?',
        },
        choices: [
          {
            id: 'c2e-heat',
            intent: {
              en: 'Ask him to warm up the bento',
              es: 'Pedirle que caliente el bento',
            },
            tone: 'polite',
            jp: {
              ruby: 'はい、温[あたた]めて ください。',
              kana: 'はい、あたためて ください。',
              romaji: 'Hai, atatamete kudasai.',
              tts: 'はい、あたためて ください。',
            },
            translation: {
              en: 'Yes, please warm it up.',
              es: 'Sí, caliéntelo por favor.',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'atatamete',
                jp: { ruby: '温[あたた]めて', kana: 'あたためて', romaji: 'atatamete', tts: 'あたためて' },
                role: 'verb',
                gloss: { en: 'warm up (te-form)', es: 'calentar (forma te)' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'please (do)', es: 'por favor (haga)' },
              },
              {
                id: 'tsumetai',
                jp: { ruby: '冷[つめ]たく', kana: 'つめたく', romaji: 'tsumetaku' },
                role: 'adj',
                gloss: { en: 'cold', es: 'frío' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'exists', es: 'hay' },
              },
            ],
            acceptedTileSequences: [['hai', 'atatamete', 'kudasai']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Konbini microwaves are ultra-high-wattage — a bento heats up in about 30 seconds and stays piping hot for your walk back.',
              es: 'Los microondas de konbini son de altísima potencia: calientan un bento en unos 30 segundos y lo dejan bien caliente para el regreso.',
            },
            nextNodeId: 'n3-hot',
          },
          {
            id: 'c2e-cold',
            intent: {
              en: 'Decline heating — you’ll eat it later',
              es: 'Decir que no hace falta calentarlo porque comerás más tarde',
            },
            tone: 'polite',
            jp: {
              ruby: 'いいえ、そのままで 大丈夫[だいじょうぶ]です。',
              kana: 'いいえ、そのままで だいじょうぶです。',
              romaji: 'Iie, sono mama de daijoubu desu.',
              tts: 'いいえ、そのままで だいじょうぶです。',
            },
            translation: {
              en: 'No, as-is is fine.',
              es: 'No, así tal cual está bien.',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ', kana: 'いいえ', romaji: 'iie' },
                role: 'expr',
                gloss: { en: 'no', es: 'no' },
              },
              {
                id: 'sonomama',
                jp: { ruby: 'そのまま', kana: 'そのまま', romaji: 'sono mama' },
                role: 'expr',
                gloss: { en: 'as it is', es: 'tal cual / así' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'in that state', es: 'en ese estado' },
              },
              {
                id: 'daijoubu',
                jp: { ruby: '大丈夫[だいじょうぶ]です', kana: 'だいじょうぶです', romaji: 'daijoubu desu' },
                role: 'expr',
                gloss: { en: 'is fine', es: 'está bien' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'to / at', es: 'a / en' },
              },
            ],
            acceptedTileSequences: [['iie', 'sonomama', 'de', 'daijoubu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'そのままで大丈夫[だいじょうぶ]です (sono mama de daijoubu desu) works everywhere in Japan — for unheated food, unwrapped gifts, or keeping items in your hand.',
              es: 'そのままで大丈夫[だいじょうぶ]です (sono mama de daijoubu desu) sirve para todo en Japón: comida sin calentar, sin envolver o llevar algo en la mano.',
            },
            nextNodeId: 'n3-cold',
          },
        ],
      },

      'n2-bag': {
        id: 'n2-bag',
        stepNumber: 2,
        npcMood: 'neutral',
        stageDirection: {
          en: 'Ren opens a ¥3 plastic bag and picks up your salmon bento, gesturing toward the commercial microwave.',
          es: 'Ren abre una bolsa plástica de ¥3 y levanta tu bento de salmón señalando el microondas industrial.',
        },
        npcLine: {
          ruby: 'かしこまりました、袋[ふくろ]は 三円[さんえん]に なります。お弁当[べんとう]は 温[あたた]めますか。',
          kana: 'かしこまりました、ふくろは さんえんに なります。おべんとうは あたためますか。',
          romaji: 'Kashikomarimashita, fukuro wa san-en ni narimasu. Obentou wa atatamemasu ka.',
          tts: 'かしこまりました、ふくろは さんえんに なります。おべんとうは あたためますか。',
        },
        npcTranslation: {
          en: 'Certainly, the bag is 3 yen. Would you like the bento heated?',
          es: 'Con gusto, la bolsa cuesta 3 yenes. ¿Desea que le caliente el bento?',
        },
        prompt: {
          en: 'He waits for your call on heating the bento.',
          es: 'Espera tu respuesta sobre si quieres el bento caliente.',
        },
        choices: [
          {
            id: 'c2b-heat',
            intent: {
              en: 'Ask clearly to warm up the bento',
              es: 'Pedir con claridad que caliente el bento',
            },
            tone: 'polite',
            jp: {
              ruby: 'はい、お弁当[べんとう]を 温[あたた]めて ください。',
              kana: 'はい、おべんとうを あたためて ください。',
              romaji: 'Hai, obentou o atatamete kudasai.',
              tts: 'はい、おべんとうを あたためて ください。',
            },
            translation: {
              en: 'Yes, please warm up the bento.',
              es: 'Sí, caliente el bento por favor.',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'obentou',
                jp: { ruby: 'お弁当[べんとう]', kana: 'おべんとう', romaji: 'obentou' },
                role: 'noun',
                gloss: { en: 'bento lunchbox', es: 'bento / vianda' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'atatamete',
                jp: { ruby: '温[あたた]めて', kana: 'あたためて', romaji: 'atatamete', tts: 'あたためて' },
                role: 'verb',
                gloss: { en: 'warm up', es: 'calentar' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject marker', es: 'partícula sujeto' },
              },
            ],
            acceptedTileSequences: [['hai', 'obentou', 'o', 'atatamete', 'kudasai']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Notice how Ren automatically keeps your cold green tea and onigiri separate from the hot bento so nothing gets soggy!',
              es: 'Verás que Ren separa automáticamente el té verde frío y el onigiri del bento caliente para que nada se humedezca.',
            },
            nextNodeId: 'n3-hot',
          },
          {
            id: 'c2b-confused',
            intent: {
              en: 'Hesitate and say "yes, I’m fine" (ambiguous!)',
              es: 'Dudar y decir "sí, está bien" (¡frase ambigua!)',
            },
            tone: 'direct',
            jp: {
              ruby: 'えっと、はい、いいです。',
              kana: 'えっと、はい、いいです。',
              romaji: 'Etto, hai, ii desu.',
            },
            translation: {
              en: 'Um, yes, that’s fine (often heard as "no thanks").',
              es: 'Eh, sí, está bien (suele entenderse como "no, gracias").',
            },
            tiles: [
              {
                id: 'etto',
                jp: { ruby: 'えっと', kana: 'えっと', romaji: 'etto' },
                role: 'expr',
                gloss: { en: 'um', es: 'eh' },
              },
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'iidesu',
                jp: { ruby: 'いいです', kana: 'いいです', romaji: 'ii desu' },
                role: 'adj',
                gloss: { en: 'good / no thanks', es: 'bien / no hace falta' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
            ],
            acceptedTileSequences: [['etto', 'hai', 'iidesu']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Classic trap! In Japanese, いいです (ii desu) in response to an offer usually means "No, I’m good." Always use お願[ねが]いします for "yes please"!',
              es: '¡Trampa clásica! En japonés, いいです (ii desu) ante un ofrecimiento suele significar "no, gracias". Usa siempre お願[ねが]いします para decir "sí, por favor".',
            },
            nextNodeId: 'n3-cold',
          },
        ],
      },

      'n3-hot': {
        id: 'n3-hot',
        stepNumber: 3,
        npcMood: 'warm',
        stageDirection: {
          en: 'Ping! Ren pulls the steaming bento from the microwave, slides a small cardboard sleeve around it, and reaches beneath the register.',
          es: '¡Ding! Ren saca el bento humeante del microondas, le pone una faja de cartón para que no queme y busca bajo la caja.',
        },
        npcLine: {
          ruby: 'お待[ま]たせしました！お箸[はし]は お付[つ]けしますか。',
          kana: 'おまたせしました！おはしは おつけしますか。',
          romaji: 'Omatase shimashita! Ohashi wa otsuke shimasu ka.',
          tts: 'おまたせしました！おはしは おつけしますか。',
        },
        npcTranslation: {
          en: 'Sorry for the wait! Would you like chopsticks included?',
          es: '¡Disculpe la espera! ¿Le pongo palillos?',
        },
        prompt: {
          en: 'Question 3 of 4 — chopsticks?',
          es: 'Pregunta 3 de 4: ¿necesitas palillos?',
        },
        choices: [
          {
            id: 'c3h-chopsticks',
            intent: {
              en: 'Ask for one pair of chopsticks',
              es: 'Pedir un par de palillos',
            },
            tone: 'polite',
            jp: {
              ruby: 'はい、お箸[はし]を 一[ひと]つ お願[ねが]いします。',
              kana: 'はい、おはしを ひとつ おねがいします。',
              romaji: 'Hai, ohashi o hitotsu onegaishimasu.',
              tts: 'はい、おはしを ひとつ おねがいします。',
            },
            translation: {
              en: 'Yes, one set of chopsticks please.',
              es: 'Sí, un par de palillos por favor.',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'ohashi',
                jp: { ruby: 'お箸[はし]', kana: 'おはし', romaji: 'ohashi', tts: 'おはし' },
                role: 'noun',
                gloss: { en: 'chopsticks', es: 'palillos' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'hitotsu',
                jp: { ruby: '一[ひと]つ', kana: 'ひとつ', romaji: 'hitotsu', tts: 'ひとつ' },
                role: 'noun',
                gloss: { en: 'one (set)', es: 'uno (par)' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'supuun',
                jp: { ruby: 'スプーン', kana: 'スプーン', romaji: 'supuun' },
                role: 'noun',
                gloss: { en: 'spoon', es: 'cuchara' },
              },
            ],
            acceptedTileSequences: [['hai', 'ohashi', 'o', 'hitotsu', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'While 一膳[いちぜん] (ichizen) is the formal counter for chopsticks, 一[ひと]つ (hitotsu) is completely natural and widely used at konbini registers.',
              es: 'Aunque 一膳[いちぜん] (ichizen) es el contador formal para palillos, 一[ひと]つ (hitotsu) es súper natural y se usa muchísimo en la caja del konbini.',
            },
            nextNodeId: 'n4-pay-smooth',
          },
          {
            id: 'c3h-no-chopsticks',
            intent: {
              en: 'Decline chopsticks — you have some at your hotel',
              es: 'Rechazar los palillos porque ya tienes en tu hotel',
            },
            tone: 'polite',
            jp: {
              ruby: 'いいえ、お箸[はし]は 大丈夫[だいじょうぶ]です。',
              kana: 'いいえ、おはしは だいじょうぶです。',
              romaji: 'Iie, ohashi wa daijoubu desu.',
              tts: 'いいえ、おはしは だいじょうぶです。',
            },
            translation: {
              en: 'No, I’m fine without chopsticks.',
              es: 'No, sin palillos está bien.',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ', kana: 'いいえ', romaji: 'iie' },
                role: 'expr',
                gloss: { en: 'no', es: 'no' },
              },
              {
                id: 'ohashi',
                jp: { ruby: 'お箸[はし]', kana: 'おはし', romaji: 'ohashi', tts: 'おはし' },
                role: 'noun',
                gloss: { en: 'chopsticks', es: 'palillos' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula tema' },
              },
              {
                id: 'daijoubu',
                jp: { ruby: '大丈夫[だいじょうぶ]です', kana: 'だいじょうぶです', romaji: 'daijoubu desu' },
                role: 'expr',
                gloss: { en: 'no thanks / fine', es: 'no, gracias / bien' },
              },
              {
                id: 'fukuro',
                jp: { ruby: '袋[ふくろ]', kana: 'ふくろ', romaji: 'fukuro', tts: 'ふくろ' },
                role: 'noun',
                gloss: { en: 'bag', es: 'bolsa' },
              },
            ],
            acceptedTileSequences: [['iie', 'ohashi', 'wa', 'daijoubu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Konbini also hand out free スプーン (spoons), フォーク (forks), and おしぼり (wet wipes) if you ever need one for curry or pasta.',
              es: 'Los konbini también dan gratis スプーン (cucharas), フォーク (tenedores) y おしぼり (toallitas húmedas) si compras curry o pasta.',
            },
            nextNodeId: 'n4-pay-smooth',
          },
        ],
      },

      'n3-cold': {
        id: 'n3-cold',
        stepNumber: 3,
        npcMood: 'neutral',
        stageDirection: {
          en: 'Ren packs the unheated bento flat at the bottom and reaches for the utensil tray.',
          es: 'Ren acomoda el bento sin calentar en el fondo y estira la mano hacia la bandeja de cubiertos.',
        },
        npcLine: {
          ruby: 'かしこまりました。お箸[はし]や おしぼりは 要[い]りますか。',
          kana: 'かしこまりました。おはしや おしぼりは いりますか。',
          romaji: 'Kashikomarimashita. Ohashi ya oshibori wa irimasu ka.',
          tts: 'かしこまりました。おはしや おしぼりは いりますか。',
        },
        npcTranslation: {
          en: 'Understood. Do you need chopsticks or a wet wipe?',
          es: 'Entendido. ¿Necesita palillos o una toallita húmeda?',
        },
        prompt: {
          en: 'Quick check before payment — grab chopsticks or wave everything off?',
          es: 'Última pregunta antes de pagar: ¿pides palillos o rechazas todo rápido?',
        },
        choices: [
          {
            id: 'c3c-ask-chopsticks',
            intent: {
              en: 'Yes, ask for chopsticks please',
              es: 'Sí, pedir palillos por favor',
            },
            tone: 'polite',
            jp: {
              ruby: 'はい、お箸[はし]を お願[ねが]いします。',
              kana: 'はい、おはしを おねがいします。',
              romaji: 'Hai, ohashi o onegaishimasu.',
              tts: 'はい、おはしを おねがいします。',
            },
            translation: {
              en: 'Yes, chopsticks please.',
              es: 'Sí, palillos por favor.',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'ohashi',
                jp: { ruby: 'お箸[はし]', kana: 'おはし', romaji: 'ohashi', tts: 'おはし' },
                role: 'noun',
                gloss: { en: 'chopsticks', es: 'palillos' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject marker', es: 'partícula sujeto' },
              },
            ],
            acceptedTileSequences: [['hai', 'ohashi', 'o', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Using [item] + を + お願[ねが]いします cuts cleanly through any checkout confusion.',
              es: 'Usar [objeto] + を + お願[ねが]いします elimina de golpe cualquier malentendido en la caja.',
            },
            nextNodeId: 'n4-pay-smooth',
          },
          {
            id: 'c3c-skip-all',
            intent: {
              en: 'Wave it off hurriedly without checking what he asked',
              es: 'Hacer un gesto rápido de rechazo sin prestar atención a lo que preguntó',
            },
            tone: 'direct',
            jp: {
              ruby: 'いいえ、全部[ぜんぶ] 大丈夫[だいじょうぶ]です！',
              kana: 'いいえ、ぜんぶ だいじょうぶです！',
              romaji: 'Iie, zenbu daijoubu desu!',
              tts: 'いいえ、ぜんぶ だいじょうぶです！',
            },
            translation: {
              en: 'No, I’m fine with none of it!',
              es: '¡No, no necesito nada de eso!',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ', kana: 'いいえ', romaji: 'iie' },
                role: 'expr',
                gloss: { en: 'no', es: 'no' },
              },
              {
                id: 'zenbu',
                jp: { ruby: '全部[ぜんぶ]', kana: 'ぜんぶ', romaji: 'zenbu' },
                role: 'noun',
                gloss: { en: 'all / everything', es: 'todo' },
              },
              {
                id: 'daijoubu',
                jp: { ruby: '大丈夫[だいじょうぶ]です', kana: 'だいじょうぶです', romaji: 'daijoubu desu' },
                role: 'expr',
                gloss: { en: 'no thanks / fine', es: 'no, gracias / bien' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
            ],
            acceptedTileSequences: [['iie', 'zenbu', 'daijoubu']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Wait — you just declined chopsticks for a salmon bento! Easy to do when checkout moves fast.',
              es: '¡Espera! Acabas de rechazar los palillos para un bento de salmón. Pasa seguido cuando la caja va a toda velocidad.',
            },
            nextNodeId: 'n4-pay-rush',
          },
        ],
      },

      'n4-pay-smooth': {
        id: 'n4-pay-smooth',
        stepNumber: 4,
        npcMood: 'warm',
        stageDirection: {
          en: 'The register screen lights up with ¥860 and a row of payment buttons. Ren gestures politely toward the card reader.',
          es: 'La pantalla de la caja marca ¥860 y muestra varios botones de pago. Ren señala con cortesía el lector de tarjetas.',
        },
        npcLine: {
          ruby: 'お会計[かいけい] 八百六十円[はっぴゃくろくじゅうえん]です。お支払[しはら]いは どうなさいますか。',
          kana: 'おかいけい はっぴゃくろくじゅうえんです。おしはらいは どうなさいますか。',
          romaji: 'Okaikei happyaku-rokujuu-en desu. Oshiharai wa dou nasaimasu ka.',
          tts: 'おかいけい はっぴゃくろくじゅうえんです。おしはらいは どうなさいますか。',
        },
        npcTranslation: {
          en: 'Your total is 860 yen. How will you be paying?',
          es: 'Son 860 yenes en total. ¿Cómo va a pagar?',
        },
        prompt: {
          en: 'Final step — choose your payment method!',
          es: 'Último paso: ¡elige cómo vas a pagar!',
        },
        choices: [
          {
            id: 'c4s-ic',
            intent: {
              en: 'Pay swiftly with Suica / IC card',
              es: 'Pagar rápido con tarjeta Suica / IC',
            },
            tone: 'warm',
            jp: {
              ruby: 'スイカで お願[ねが]いします。',
              kana: 'スイカで おねがいします。',
              romaji: 'Suika de onegaishimasu.',
            },
            translation: {
              en: 'With Suica, please.',
              es: 'Con Suica, por favor.',
            },
            tiles: [
              {
                id: 'suika',
                jp: { ruby: 'スイカ', kana: 'スイカ', romaji: 'Suika' },
                role: 'noun',
                gloss: { en: 'Suica IC card', es: 'tarjeta Suica' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'by means of', es: 'con / mediante' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'genkin',
                jp: { ruby: '現金[げんきん]', kana: 'げんきん', romaji: 'genkin' },
                role: 'noun',
                gloss: { en: 'cash', es: 'efectivo' },
              },
            ],
            acceptedTileSequences: [['suika', 'de', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Particle で marks your payment method: スイカで, カードで, or 現金[げんきん]で (genkin de = cash). Tapping Suica or PASMO takes one crisp beep!',
              es: 'La partícula で indica el medio de pago: スイカで, カードで o 現金[げんきん]で (efectivo). Pagar con Suica o PASMO se resuelve en un segundo con un solo bip.',
            },
            nextNodeId: 'end-gold',
          },
          {
            id: 'c4s-card',
            intent: {
              en: 'Pay with a credit or debit card',
              es: 'Pagar con tarjeta de crédito o débito',
            },
            tone: 'polite',
            jp: {
              ruby: 'カードで お願[ねが]いします。',
              kana: 'カードで おねがいします。',
              romaji: 'Kaado de onegaishimasu.',
            },
            translation: {
              en: 'By card, please.',
              es: 'Con tarjeta, por favor.',
            },
            tiles: [
              {
                id: 'kaado',
                jp: { ruby: 'カード', kana: 'カード', romaji: 'kaado' },
                role: 'noun',
                gloss: { en: 'card', es: 'tarjeta' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'by means of', es: 'con / mediante' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'to / at', es: 'a / en' },
              },
              {
                id: 'suika',
                jp: { ruby: 'スイカ', kana: 'スイカ', romaji: 'Suika' },
                role: 'noun',
                gloss: { en: 'Suica card', es: 'tarjeta Suica' },
              },
            ],
            acceptedTileSequences: [['kaado', 'de', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'At many modern konbini registers you can tap "Credit Card" on the customer touchscreen and hold your contactless card over the glowing pad.',
              es: 'En muchos konbini modernos tocas "Credit Card" en la pantalla táctil del cliente y acercas tu tarjeta sin contacto al lector.',
            },
            nextNodeId: 'end-silver',
          },
          {
            id: 'c4s-cash',
            intent: {
              en: 'Pay with cash on the coin tray',
              es: 'Pagar en efectivo usando la bandeja de monedas',
            },
            tone: 'polite',
            jp: {
              ruby: '現金[げんきん]で お願[ねが]いします。',
              kana: 'げんきんで おねがいします。',
              romaji: 'Genkin de onegaishimasu.',
            },
            translation: {
              en: 'In cash, please.',
              es: 'En efectivo, por favor.',
            },
            tiles: [
              {
                id: 'genkin',
                jp: { ruby: '現金[げんきん]', kana: 'げんきん', romaji: 'genkin' },
                role: 'noun',
                gloss: { en: 'cash', es: 'efectivo' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'by means of', es: 'con / mediante' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula tema' },
              },
              {
                id: 'kaado',
                jp: { ruby: 'カード', kana: 'カード', romaji: 'kaado' },
                role: 'noun',
                gloss: { en: 'card', es: 'tarjeta' },
              },
            ],
            acceptedTileSequences: [['genkin', 'de', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Place bills and coins into the small tray (カルトン) or directly into the self-pay cash slot rather than handing money hand-to-hand.',
              es: 'Coloca los billetes y monedas en la bandejita o en la ranura automática de pago, en vez de darlos directo en la mano.',
            },
            nextNodeId: 'end-silver',
          },
        ],
      },

      'n4-pay-rush': {
        id: 'n4-pay-rush',
        stepNumber: 4,
        npcMood: 'curious',
        stageDirection: {
          en: 'Ren senses you’re moving fast and asks the last routine question before activating the reader.',
          es: 'Ren nota que vas apurado y hace la última pregunta de rutina antes de activar el lector.',
        },
        npcLine: {
          ruby: 'お会計[かいけい] 八百六十円[はっぴゃくろくじゅうえん]です。ポイントカードは お持[も]ちですか。',
          kana: 'おかいけい はっぴゃくろくじゅうえんです。ポイントカードは おもちですか。',
          romaji: 'Okaikei happyaku-rokujuu-en desu. Pointo kaado wa omochi desu ka.',
          tts: 'おかいけい はっぴゃくろくじゅうえんです。ポイントカードは おもちですか。',
        },
        npcTranslation: {
          en: 'That’s 860 yen. Do you have a points card?',
          es: 'Son 860 yenes. ¿Tiene tarjeta de puntos?',
        },
        prompt: {
          en: 'Deep breath! Clarify calmly or autopilot your way out?',
          es: '¡Respira hondo! ¿Aclaras con calma o sigues en piloto automático?',
        },
        choices: [
          {
            id: 'c4r-recover',
            intent: {
              en: 'Smile, say you don’t have one, and pay by Suica',
              es: 'Sonreír, decir que no tienes tarjeta de puntos y pagar con Suica',
            },
            tone: 'polite',
            jp: {
              ruby: 'いいえ、ありません。スイカで お願[ねが]いします。',
              kana: 'いいえ、ありません。スイカで おねがいします。',
              romaji: 'Iie, arimasen. Suika de onegaishimasu.',
            },
            translation: {
              en: 'No, I don’t have one. Suica please.',
              es: 'No, no tengo. Con Suica, por favor.',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ', kana: 'いいえ', romaji: 'iie' },
                role: 'expr',
                gloss: { en: 'no', es: 'no' },
              },
              {
                id: 'arimasen',
                jp: { ruby: 'ありません', kana: 'ありません', romaji: 'arimasen' },
                role: 'verb',
                gloss: { en: 'don’t have', es: 'no tengo' },
              },
              {
                id: 'suika',
                jp: { ruby: 'スイカ', kana: 'スイカ', romaji: 'Suika' },
                role: 'noun',
                gloss: { en: 'Suica card', es: 'tarjeta Suica' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'by means of', es: 'con' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'have', es: 'tengo' },
              },
            ],
            acceptedTileSequences: [['iie', 'arimasen', 'suika', 'de', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'No worries if you missed an earlier question — pausing and answering clearly resets the whole pace with a smile.',
              es: 'No pasa nada si te trabaste antes: hacer una pausa y responder claro recompone el ritmo con una sonrisa.',
            },
            nextNodeId: 'end-silver',
          },
          {
            id: 'c4r-hai-again',
            intent: {
              en: 'Reflexively say "yes" again and tap your card',
              es: 'Volver a decir "sí" por reflejo y acercar tu tarjeta',
            },
            tone: 'casual',
            jp: {
              ruby: 'はい！カードで 払[はら]います。',
              kana: 'はい！カードで はらいます。',
              romaji: 'Hai! Kaado de haraimasu.',
            },
            translation: {
              en: 'Yes! I’ll pay by card.',
              es: '¡Sí! Pago con tarjeta.',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'kaado',
                jp: { ruby: 'カード', kana: 'カード', romaji: 'kaado' },
                role: 'noun',
                gloss: { en: 'card', es: 'tarjeta' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'by means of', es: 'con' },
              },
              {
                id: 'haraimasu',
                jp: { ruby: '払[はら]います', kana: 'はらいます', romaji: 'haraimasu' },
                role: 'verb',
                gloss: { en: 'pay', es: 'pago' },
              },
              {
                id: 'iie',
                jp: { ruby: 'いいえ', kana: 'いいえ', romaji: 'iie' },
                role: 'expr',
                gloss: { en: 'no', es: 'no' },
              },
            ],
            acceptedTileSequences: [['hai', 'kaado', 'de', 'haraimasu']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Ren pauses a half-second expecting a points barcode before smiling and switching the terminal straight to card payment.',
              es: 'Ren se queda medio segundo esperando una tarjeta de puntos antes de sonreír y pasar directo al cobro con tarjeta.',
            },
            nextNodeId: 'end-detour',
          },
        ],
      },
    },
    endings: {
      'end-gold': {
        id: 'end-gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Konbini Checkout Pro',
          es: 'Experto en el konbini',
        },
        stampLabel: {
          en: 'SHIBUYA KONBINI · PRO',
          es: 'KONBINI SHIBUYA · PRO',
        },
        closingLine: {
          ruby: 'ありがとうございました！温[あたた]かいうちに どうぞ。また お越[こ]しください！',
          kana: 'ありがとうございました！あたたかいうちに どうぞ。また おこしください！',
          romaji: 'Arigatou gozaimasu! Atatakai uchi ni douzo. Mata okoshi kudasai!',
          tts: 'ありがとうございました！あたたかいうちに どうぞ。また おこしください！',
        },
        closingTranslation: {
          en: 'Thank you very much! Enjoy it while it’s hot. Please come again!',
          es: '¡Muchas gracias! Disfrútelo mientras está caliente. ¡Vuelva pronto!',
        },
        summary: {
          en: 'You cleared all four konbini rapid-fire questions without missing a beat — hot bento safely packed, chopsticks tucked in, and a single crisp Suica tap.',
          es: 'Superaste las cuatro preguntas rápidas del konbini sin perder el ritmo: bento calentito, palillos incluidos y un pago impecable con Suica.',
        },
        culturalTakeaway: {
          en: 'Remember the golden checkout pair: お願[ねが]いします (yes please) and 大丈夫[だいじょうぶ]です (no thanks). Together they unlock 95% of Japanese convenience store interactions.',
          es: 'Recuerda el dúo de oro en la caja: お願[ねが]いします (sí, por favor) y 大丈夫[だいじょうぶ]です (no, gracias). Juntos resuelven el 95% de las compras en un konbini.',
        },
        xpReward: 120,
      },
      'end-silver': {
        id: 'end-silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Smooth Evening Grab',
          es: 'Compra nocturna sin sobresaltos',
        },
        stampLabel: {
          en: 'SHIBUYA KONBINI · CLEAR',
          es: 'KONBINI SHIBUYA · LISTO',
        },
        closingLine: {
          ruby: 'ありがとうございました！レシート どうぞ。お気[き]をつけて！',
          kana: 'ありがとうございました！レシート どうぞ。おきをつけて！',
          romaji: 'Arigatou gozaimashita! Reshiito douzo. Oki o tsukete!',
          tts: 'ありがとうございました！レシート どうぞ。おきをつけて！',
        },
        closingTranslation: {
          en: 'Thank you very much! Here’s your receipt. Take care heading home!',
          es: '¡Muchas gracias! Aquí tiene su recibo. ¡Cuídese de regreso!',
        },
        summary: {
          en: 'Even at rapid register speed, you kept your cool and walked out with dinner sorted and a friendly send-off from Ren.',
          es: 'A pesar de la velocidad de la caja, mantuviste la calma y saliste con tu cena lista y una despedida amable de Ren.',
        },
        culturalTakeaway: {
          en: 'Listening for four key nouns — 袋[ふくろ] (bag), 温[あたた]め (warm up), お箸[はし] (chopsticks), and ポイントカード (points card) — lets you understand konbini clerks even when they speak fast.',
          es: 'Si entrenas el oído para cuatro palabras clave —袋[ふくろ] (bolsa), 温[あたた]め (calentar), お箸[はし] (palillos) y ポイントカード (tarjeta de puntos)— entenderás al cajero incluso si habla rápido.',
        },
        xpReward: 90,
      },
      'end-detour': {
        id: 'end-detour',
        tier: 'detour',
        npcMood: 'warm',
        title: {
          en: 'The Missing-Chopsticks Detour',
          es: '¡Casi sin palillos!',
        },
        stampLabel: {
          en: 'KONBINI · SURVIVAL LESSON',
          es: 'KONBINI · LECCIÓN ÚTIL',
        },
        closingLine: {
          ruby: 'あ、お客[きゃく]さま！お弁当[べんとう]の お箸[はし]、やっぱり お付[つ]けしましょうか？',
          kana: 'あ、おきゃくさま！おべんとうの おはし、やっぱり おつけしましょうか？',
          romaji: 'A, okyakusama! Obentou no ohashi, yappari otsuke shimashou ka?',
          tts: 'あ、おきゃくさま！おべんとうの おはし、やっぱり おつけしましょうか？',
        },
        closingTranslation: {
          en: 'Oh, excuse me! Would you like chopsticks for that bento after all?',
          es: '¡Ah, disculpe! ¿Al final sí quiere palillos para su bento?',
        },
        summary: {
          en: 'You almost made it out the sliding doors with an unheated bento and zero chopsticks — until Ren kindly called you back with a grin and saved your dinner!',
          es: 'Casi sales por la puerta automática con un bento frío y sin palillos, hasta que Ren te llamó con una sonrisa y te salvó la cena.',
        },
        culturalTakeaway: {
          en: 'Avoid replying はい or いいです on autopilot! Use お願[ねが]いします when you want something, and 大丈夫[だいじょうぶ]です when you want to decline. Clerks are always happy if you step back to ask: すみません、お箸[はし]をお願[ねが]いします.',
          es: '¡Evita responder はい o いいです en piloto automático! Usa お願[ねが]いします cuando sí quieres algo y 大丈夫[だいじょうぶ]です para rechazar. Y si olvidaste los palillos, siempre puedes volver y decir: すみません、お箸[はし]をお願[ねが]いします.',
        },
        xpReward: 70,
      },
    },
    keyPhrases: [
      {
        id: 'kp-konbini-daijoubu',
        jp: {
          ruby: '大丈夫[だいじょうぶ]です。',
          kana: 'だいじょうぶです。',
          romaji: 'Daijoubu desu.',
          tts: 'だいじょうぶです。',
        },
        meaning: {
          en: 'No thank you / I’m all good.',
          es: 'No, gracias / Así está bien.',
        },
        note: {
          en: 'The safest, friendliest way to decline bags, receipts, or utensils.',
          es: 'La forma más segura y amable de rechazar bolsas, recibos o cubiertos.',
        },
      },
      {
        id: 'kp-konbini-atatamete',
        jp: {
          ruby: '温[あたた]めて ください。',
          kana: 'あたためて ください。',
          romaji: 'Atatamete kudasai.',
          tts: 'あたためて ください。',
        },
        meaning: {
          en: 'Please warm it up.',
          es: 'Caliéntelo por favor.',
        },
        note: {
          en: 'Used whenever the clerk asks 温[あたた]めますか (Atatamemasu ka?).',
          es: 'Se usa cuando el cajero pregunta 温[あたた]めますか (¿Lo caliento?).',
        },
      },
      {
        id: 'kp-konbini-ohashi',
        jp: {
          ruby: 'お箸[はし]を 一[ひと]つ お願[ねが]いします。',
          kana: 'おはしを ひとつ おねがいします。',
          romaji: 'Ohashi o hitotsu onegaishimasu.',
          tts: 'おはしを ひとつ おねがいします。',
        },
        meaning: {
          en: 'One set of chopsticks, please.',
          es: 'Un par de palillos, por favor.',
        },
        note: {
          en: 'Swap お箸[はし] for スプーン (spoon) or フォーク (fork) anytime.',
          es: 'Puedes cambiar お箸[はし] por スプーン (cuchara) o フォーク (tenedor).',
        },
      },
      {
        id: 'kp-konbini-suika',
        jp: {
          ruby: 'スイカで お願[ねが]いします。',
          kana: 'スイカで おねがいします。',
          romaji: 'Suika de onegaishimasu.',
        },
        meaning: {
          en: 'With Suica, please.',
          es: 'Con Suica, por favor.',
        },
        note: {
          en: 'Replace スイカ with カード (card) or 現金[げんきん] (cash) using the same で pattern.',
          es: 'Reemplaza スイカ por カード (tarjeta) o 現金[げんきん] (efectivo) con la misma partícula で.',
        },
      },
    ],
  },

  // =========================================================================
  // SCENARIO 6 — Kissaten Custom Order (Order 6 · Survival)
  // =========================================================================
  {
    id: 'cafe-custom-order',
    order: 6,
    category: 'food',
    difficulty: 'survival',
    title: {
      en: 'Kissaten Custom Order',
      es: 'Tu café a medida',
    },
    titleJp: {
      ruby: '喫茶店[きっさてん]の こだわり注文[ちゅうもん]',
      kana: 'きっさてんの こだわりちゅうもん',
      romaji: 'Kissaten no kodawari chuumon',
      tts: 'きっさてんの こだわりちゅうもん',
    },
    tagline: {
      en: 'Order a hand-poured coffee, choose hot or iced, and navigate dine-in vs. takeout.',
      es: 'Pide un café de filtro, elige frío o caliente y domina la diferencia entre tomar aquí o para llevar.',
    },
    location: {
      en: 'Neighborhood Coffee Bar · Shimokitazawa',
      es: 'Cafetería de especialidad · Shimokitazawa',
    },
    timeOfDay: {
      en: 'Late Afternoon · 4:15 PM',
      es: 'Media tarde · 4:15 PM',
    },
    backgroundUrl: 'art/scene-evening-cafe.jpg',
    npc: {
      name: 'Hana',
      nameJp: {
        ruby: 'はな',
        kana: 'はな',
        romaji: 'Hana',
      },
      role: {
        en: 'Specialty Coffee Barista',
        es: 'Barista de café de especialidad',
      },
      voice: 'female',
      avatarEmoji: '☕',
      accentColor: '#d97706',
    },
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        stepNumber: 1,
        npcMood: 'warm',
        stageDirection: {
          en: 'The scent of freshly ground beans and soft vinyl jazz fills the cozy café. Hana smiles from behind the wooden counter.',
          es: 'El aroma a café recién molido y un suave jazz en vinilo llenan el lugar. Hana te sonríe desde la barra de madera.',
        },
        npcLine: {
          ruby: 'いらっしゃいませ！ごゆっくり どうぞ。ご注文[ちゅうもん]は お決[き]まりですか。',
          kana: 'いらっしゃいませ！ごゆっくり どうぞ。ごちゅうもんは おきまりですか。',
          romaji: 'Irasshaimase! Go-yukkuri douzo. Go-chuumon wa okimari desu ka.',
          tts: 'いらっしゃいませ！ごゆっくり どうぞ。ごちゅうもんは おきまりですか。',
        },
        npcTranslation: {
          en: 'Welcome! Please take your time. Have you decided on your order?',
          es: '¡Bienvenido! Tómese su tiempo. ¿Ya decidió qué va a pedir?',
        },
        prompt: {
          en: 'Ask for her favorite roast or go straight for your usual?',
          es: '¿Le preguntas por su recomendación o pides directo lo de siempre?',
        },
        choices: [
          {
            id: 'c1-rec',
            intent: {
              en: 'Ask what coffee she recommends today',
              es: 'Preguntarle qué café recomienda hoy',
            },
            tone: 'warm',
            jp: {
              ruby: 'おすすめの コーヒーは 何[なん]ですか。',
              kana: 'おすすめの コーヒーは なんですか。',
              romaji: 'Osusume no koohii wa nan desu ka.',
              tts: 'おすすめの コーヒーは なんですか。',
            },
            translation: {
              en: 'What coffee do you recommend?',
              es: '¿Qué café recomienda?',
            },
            tiles: [
              {
                id: 'osusume',
                jp: { ruby: 'おすすめ', kana: 'おすすめ', romaji: 'osusume' },
                role: 'noun',
                gloss: { en: 'recommendation', es: 'recomendación' },
              },
              {
                id: 'no',
                jp: { ruby: 'の', kana: 'の', romaji: 'no' },
                role: 'particle',
                gloss: { en: 'of / modifier', es: 'de' },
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
                gloss: { en: 'topic marker', es: 'partícula tema' },
              },
              {
                id: 'nandesuka',
                jp: { ruby: '何[なん]ですか', kana: 'なんですか', romaji: 'nan desu ka', tts: 'なんですか' },
                role: 'expr',
                gloss: { en: 'what is it?', es: '¿qué es / cuál es?' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
            ],
            acceptedTileSequences: [['osusume', 'no', 'koohii', 'wa', 'nandesuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Independent Japanese coffee bars take real pride in their beans — asking おすすめは何[なん]ですか almost always sparks a warm conversation.',
              es: 'Las cafeterías independientes en Japón se enorgullecen de sus granos; preguntar おすすめは何[なん]ですか casi siempre abre una charla muy cálida.',
            },
            nextNodeId: 'n2-rec',
          },
          {
            id: 'c1-latte',
            intent: {
              en: 'Order one café latte politely',
              es: 'Pedir un café latte con cortesía',
            },
            tone: 'polite',
            jp: {
              ruby: 'カフェラテを 一[ひと]つ お願[ねが]いします。',
              kana: 'カフェラテを ひとつ おねがいします。',
              romaji: 'Kaferate o hitotsu onegaishimasu.',
              tts: 'カフェラテを ひとつ おねがいします。',
            },
            translation: {
              en: 'One café latte, please.',
              es: 'Un café latte, por favor.',
            },
            tiles: [
              {
                id: 'kaferate',
                jp: { ruby: 'カフェラテ', kana: 'カフェラテ', romaji: 'kaferate' },
                role: 'noun',
                gloss: { en: 'café latte', es: 'café latte' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'hitotsu',
                jp: { ruby: '一[ひと]つ', kana: 'ひとつ', romaji: 'hitotsu', tts: 'ひとつ' },
                role: 'noun',
                gloss: { en: 'one', es: 'uno' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject marker', es: 'partícula sujeto' },
              },
            ],
            acceptedTileSequences: [['kaferate', 'o', 'hitotsu', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: '一[ひと]つ (hitotsu) works smoothly for ordering any single drink or pastry at cafés without needing specialized cup counters.',
              es: '一[ひと]つ (hitotsu) sirve perfecto para pedir cualquier bebida o postre individual en cafeterías sin complicarte con otros contadores.',
            },
            nextNodeId: 'n2-spec',
          },
          {
            id: 'c1-coffee-direct',
            intent: {
              en: 'Keep it ultra-simple and ask for one coffee',
              es: 'Ir a lo más simple y pedir un café',
            },
            tone: 'direct',
            jp: {
              ruby: 'コーヒーを 一[ひと]つ ください。',
              kana: 'コーヒーを ひとつ ください。',
              romaji: 'Koohii o hitotsu kudasai.',
              tts: 'コーヒーを ひとつ ください。',
            },
            translation: {
              en: 'Please give me one coffee.',
              es: 'Me da un café, por favor.',
            },
            tiles: [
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
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'hitotsu',
                jp: { ruby: '一[ひと]つ', kana: 'ひとつ', romaji: 'hitotsu', tts: 'ひとつ' },
                role: 'noun',
                gloss: { en: 'one', es: 'uno' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'please give me', es: 'por favor deme' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'with / at', es: 'con / en' },
              },
            ],
            acceptedTileSequences: [['koohii', 'o', 'hitotsu', 'kudasai']],
            rapportDelta: 0,
            culturalNote: {
              en: 'ください is clear and polite; お願[ねが]いします sounds slightly softer and more natural with café staff.',
              es: 'ください es claro y correcto; お願[ねが]いします suena un poco más suave y natural al pedir en cafeterías.',
            },
            nextNodeId: 'n2-spec',
          },
        ],
      },

      'n2-rec': {
        id: 'n2-rec',
        stepNumber: 2,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Hana’s eyes brighten as she lifts a glass jar of glossy roasted beans for you to smell.',
          es: 'A Hana se le iluminan los ojos y levanta un frasco de vidrio con granos recién tostados para que los huelas.',
        },
        npcLine: {
          ruby: 'きょうは 季節[きせつ]の エチオピア豆[まめ]が おすすめです！ホットと アイス、どちらに なさいますか。',
          kana: 'きょうは きせつの エチオピアまめが おすすめです！ホットと アイス、どちらに なさいますか。',
          romaji: 'Kyou wa kisetsu no Echiopia-mame ga osusume desu! Hotto to aisu, dochira ni nasaimasu ka.',
          tts: 'きょうは きせつの エチオピアまめが おすすめです！ホットと アイス、どちらに なさいますか。',
        },
        npcTranslation: {
          en: 'Today I recommend our seasonal Ethiopian roast! Would you like it hot or iced?',
          es: '¡Hoy recomiendo nuestro tueste etíope de temporada! ¿Lo prefiere caliente o frío?',
        },
        prompt: {
          en: 'Pick hot or iced and your cup size!',
          es: '¡Elige si lo quieres caliente o frío y el tamaño!',
        },
        choices: [
          {
            id: 'c2r-hot',
            intent: {
              en: 'Order the seasonal pour-over hot, medium size',
              es: 'Pedir el de temporada caliente, tamaño mediano',
            },
            tone: 'warm',
            jp: {
              ruby: 'ホットの M[エム]サイズを お願[ねが]いします。',
              kana: 'ホットの エムサイズを おねがいします。',
              romaji: 'Hotto no emu-saizu o onegaishimasu.',
              tts: 'ホットの エムサイズを おねがいします。',
            },
            translation: {
              en: 'A medium hot, please.',
              es: 'Caliente tamaño mediano, por favor.',
            },
            tiles: [
              {
                id: 'hotto',
                jp: { ruby: 'ホット', kana: 'ホット', romaji: 'hotto' },
                role: 'noun',
                gloss: { en: 'hot (drink)', es: 'caliente (bebida)' },
              },
              {
                id: 'no',
                jp: { ruby: 'の', kana: 'の', romaji: 'no' },
                role: 'particle',
                gloss: { en: 'of / linker', es: 'de' },
              },
              {
                id: 'msize',
                jp: { ruby: 'M[エム]サイズ', kana: 'エムサイズ', romaji: 'emu-saizu', tts: 'エムサイズ' },
                role: 'noun',
                gloss: { en: 'medium size', es: 'tamaño mediano' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'aisu',
                jp: { ruby: 'アイス', kana: 'アイス', romaji: 'aisu' },
                role: 'noun',
                gloss: { en: 'iced', es: 'frío / con hielo' },
              },
            ],
            acceptedTileSequences: [['hotto', 'no', 'msize', 'o', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'At cafés, say ホット (hotto) and アイス (aisu) rather than 熱[あつ]い/冷[つめ]たい — it’s the universal café vocabulary across Japan.',
              es: 'En cafeterías se dice ホット (caliente) y アイス (frío) en vez de 熱[あつ]い/冷[つめ]たい; es el vocabulario estándar en todo Japón.',
            },
            nextNodeId: 'n3-stay-or-go',
          },
          {
            id: 'c2r-iced',
            intent: {
              en: 'Choose iced, small size',
              es: 'Elegir frío, tamaño chico',
            },
            tone: 'polite',
            jp: {
              ruby: 'アイスの S[エス]サイズに します。',
              kana: 'アイスの エスサイズに します。',
              romaji: 'Aisu no esu-saizu ni shimasu.',
              tts: 'アイスの エスサイズに します。',
            },
            translation: {
              en: 'I’ll go with a small iced.',
              es: 'Voy a pedir uno frío, tamaño chico.',
            },
            tiles: [
              {
                id: 'aisu',
                jp: { ruby: 'アイス', kana: 'アイス', romaji: 'aisu' },
                role: 'noun',
                gloss: { en: 'iced', es: 'frío / con hielo' },
              },
              {
                id: 'no',
                jp: { ruby: 'の', kana: 'の', romaji: 'no' },
                role: 'particle',
                gloss: { en: 'of / linker', es: 'de' },
              },
              {
                id: 'ssize',
                jp: { ruby: 'S[エス]サイズ', kana: 'エスサイズ', romaji: 'esu-saizu', tts: 'エスサイズ' },
                role: 'noun',
                gloss: { en: 'small size', es: 'tamaño chico' },
              },
              {
                id: 'nishimasu',
                jp: { ruby: 'にします', kana: 'にします', romaji: 'ni shimasu' },
                role: 'verb',
                gloss: { en: 'I’ll choose / decide on', es: 'elijo / me decido por' },
              },
              {
                id: 'hotto',
                jp: { ruby: 'ホット', kana: 'ホット', romaji: 'hotto' },
                role: 'noun',
                gloss: { en: 'hot', es: 'caliente' },
              },
            ],
            acceptedTileSequences: [['aisu', 'no', 'ssize', 'nishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: '[Noun] + にします ("I’ll go with…") is one of the most natural ways to lock in a menu choice in Japan.',
              es: '[Sustantivo] + にします ("me decido por...") es una de las formas más naturales de confirmar tu elección en un menú.',
            },
            nextNodeId: 'n3-stay-or-go',
          },
        ],
      },

      'n2-spec': {
        id: 'n2-spec',
        stepNumber: 2,
        npcMood: 'warm',
        stageDirection: {
          en: 'Hana taps the POS screen and holds up two cup sizes to check your preference.',
          es: 'Hana toca la pantalla de pedidos y te muestra dos tamaños de vaso para confirmar tu preferencia.',
        },
        npcLine: {
          ruby: 'かしこまりました！ホットと アイス、サイズは いかがなさいますか。',
          kana: 'かしこまりました！ホットと アイス、サイズは いかがなさいますか。',
          romaji: 'Kashikomarimashita! Hotto to aisu, saizu wa ikaga nasaimasu ka.',
        },
        npcTranslation: {
          en: 'Certainly! Would you like hot or iced, and what size?',
          es: '¡Con gusto! ¿Lo quiere caliente o frío, y de qué tamaño?',
        },
        prompt: {
          en: 'Customize your drink temperature and size.',
          es: 'Indica la temperatura y el tamaño de tu bebida.',
        },
        choices: [
          {
            id: 'c2s-hot-m',
            intent: {
              en: 'Ask for hot, medium size',
              es: 'Pedir caliente, tamaño mediano',
            },
            tone: 'polite',
            jp: {
              ruby: 'ホットの M[エム]サイズで お願[ねが]いします。',
              kana: 'ホットの エムサイズで おねがいします。',
              romaji: 'Hotto no emu-saizu de onegaishimasu.',
              tts: 'ホットの エムサイズで おねがいします。',
            },
            translation: {
              en: 'Hot, medium size please.',
              es: 'Caliente, tamaño mediano, por favor.',
            },
            tiles: [
              {
                id: 'hotto',
                jp: { ruby: 'ホット', kana: 'ホット', romaji: 'hotto' },
                role: 'noun',
                gloss: { en: 'hot', es: 'caliente' },
              },
              {
                id: 'no',
                jp: { ruby: 'の', kana: 'の', romaji: 'no' },
                role: 'particle',
                gloss: { en: 'of / linker', es: 'de' },
              },
              {
                id: 'msize',
                jp: { ruby: 'M[エム]サイズ', kana: 'エムサイズ', romaji: 'emu-saizu', tts: 'エムサイズ' },
                role: 'noun',
                gloss: { en: 'medium size', es: 'tamaño mediano' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'with / in that option', es: 'en esa opción' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'aisu',
                jp: { ruby: 'アイス', kana: 'アイス', romaji: 'aisu' },
                role: 'noun',
                gloss: { en: 'iced', es: 'frío' },
              },
            ],
            acceptedTileSequences: [['hotto', 'no', 'msize', 'de', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Using でお願[ねが]いします confirms an option/specification (size, temperature, milk type) smoothly.',
              es: 'Usar でお願[ねが]いします sirve perfecto para confirmar opciones o detalles como tamaño, temperatura o tipo de leche.',
            },
            nextNodeId: 'n3-stay-or-go',
          },
          {
            id: 'c2s-iced-milk',
            intent: {
              en: 'Order iced and ask if they have oat milk',
              es: 'Pedir frío y preguntar si tienen leche de avena',
            },
            tone: 'warm',
            jp: {
              ruby: 'アイスで、オーツミルクは ありますか。',
              kana: 'アイスで、オーツミルクは ありますか。',
              romaji: 'Aisu de, ootsumiruku wa arimasu ka.',
            },
            translation: {
              en: 'Iced please — and do you have oat milk?',
              es: 'Frío por favor, ¿y tienen leche de avena?',
            },
            tiles: [
              {
                id: 'aisu',
                jp: { ruby: 'アイス', kana: 'アイス', romaji: 'aisu' },
                role: 'noun',
                gloss: { en: 'iced', es: 'frío / con hielo' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'as / with', es: 'en / con' },
              },
              {
                id: 'oatmilk',
                jp: { ruby: 'オーツミルク', kana: 'オーツミルク', romaji: 'ootsumiruku' },
                role: 'noun',
                gloss: { en: 'oat milk', es: 'leche de avena' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula tema' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'do you have?', es: '¿tienen?' },
              },
              {
                id: 'imasuka',
                jp: { ruby: 'いますか', kana: 'いますか', romaji: 'imasu ka' },
                role: 'verb',
                gloss: { en: 'is there (living)', es: '¿hay (ser vivo)?' },
              },
            ],
            acceptedTileSequences: [['aisu', 'de', 'oatmilk', 'wa', 'arimasuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Specialty cafés in Tokyo increasingly stock オーツミルク (oat milk) and 豆乳[とうにゅう] (tounyuu, soy milk). Always use ありますか for non-living things!',
              es: 'Muchas cafeterías de Tokio ofrecen オーツミルク (leche de avena) y 豆乳[とうにゅう] (leche de soja). Usa siempre ありますか para objetos y bebidas.',
            },
            nextNodeId: 'n3-stay-or-go',
          },
        ],
      },

      'n3-stay-or-go': {
        id: 'n3-stay-or-go',
        stepNumber: 3,
        npcMood: 'warm',
        stageDirection: {
          en: 'Before ringing up the final price, Hana pauses — in Japan, dine-in and takeout have different cups and different tax rates.',
          es: 'Antes de marcar el total, Hana hace una pausa: en Japón, tomar en el local o para llevar cambia el vaso y hasta el impuesto.',
        },
        npcLine: {
          ruby: 'ありがとうございます。こちらで お召[め]し上[あ]がりですか。お持[も]ち帰[かえ]りですか。',
          kana: 'ありがとうございます。こちらで おめしあがりですか。おもちかえりですか。',
          romaji: 'Arigatou gozaimasu. Kochira de omeshiagari desu ka. Omochikaeri desu ka.',
          tts: 'ありがとうございます。こちらで おめしあがりですか。おもちかえりですか。',
        },
        npcTranslation: {
          en: 'Thank you. Will you be having it here, or is it to go?',
          es: 'Muchas gracias. ¿Es para tomar aquí o para llevar?',
        },
        prompt: {
          en: 'Dine in and soak up the café vibe, or grab it to go?',
          es: '¿Te quedas a disfrutar el ambiente del café o lo pides para llevar?',
        },
        choices: [
          {
            id: 'c3-dinein',
            intent: {
              en: 'Stay and enjoy it inside the café',
              es: 'Quedarte a tomarlo dentro de la cafetería',
            },
            tone: 'polite',
            jp: {
              ruby: '店内[てんない]で お願[ねが]いします。',
              kana: 'てんないで おねがいします。',
              romaji: 'Tennai de onegaishimasu.',
              tts: 'てんないで おねがいします。',
            },
            translation: {
              en: 'For here (inside), please.',
              es: 'Para tomar aquí, por favor.',
            },
            tiles: [
              {
                id: 'tennai',
                jp: { ruby: '店内[てんない]', kana: 'てんない', romaji: 'tennai' },
                role: 'noun',
                gloss: { en: 'inside the shop', es: 'dentro del local' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'at / in (action)', es: 'en (lugar de acción)' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'omochikaeri',
                jp: { ruby: 'お持[も]ち帰[かえ]り', kana: 'おもちかえり', romaji: 'omochikaeri' },
                role: 'noun',
                gloss: { en: 'takeout', es: 'para llevar' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'to / at', es: 'a / en' },
              },
            ],
            acceptedTileSequences: [['tennai', 'de', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: '店内[てんない]で (tennai de) is crisp, unmistakable Japanese for "for here" — much clearer than a vague gesture.',
              es: '店内[てんない]で (tennai de) es la forma más clara y natural de decir "para tomar aquí", mucho más precisa que señalar.',
            },
            nextNodeId: 'n4-seat',
          },
          {
            id: 'c3-takeout',
            intent: {
              en: 'Order it to go so you can explore the neighborhood',
              es: 'Pedirlo para llevar y pasear por el barrio',
            },
            tone: 'polite',
            jp: {
              ruby: 'お持[も]ち帰[かえ]りで お願[ねが]いします。',
              kana: 'おもちかえりで おねがいします。',
              romaji: 'Omochikaeri de onegaishimasu.',
              tts: 'おもちかえりで おねがいします。',
            },
            translation: {
              en: 'Takeout, please.',
              es: 'Para llevar, por favor.',
            },
            tiles: [
              {
                id: 'omochikaeri',
                jp: { ruby: 'お持[も]ち帰[かえ]り', kana: 'おもちかえり', romaji: 'omochikaeri' },
                role: 'noun',
                gloss: { en: 'takeout / to go', es: 'para llevar' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'as / option', es: 'como / en opción' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'tennai',
                jp: { ruby: '店内[てんない]', kana: 'てんない', romaji: 'tennai' },
                role: 'noun',
                gloss: { en: 'dine-in', es: 'en el local' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
            ],
            acceptedTileSequences: [['omochikaeri', 'de', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'お持[も]ち帰[かえ]り (omochikaeri) and テイクアウト (teikuauto) are both widely understood — and takeout gets Japan’s reduced 8% food tax!',
              es: 'Tanto お持[も]ち帰[かえ]り (omochikaeri) como テイクアウト se entienden perfecto, ¡y para llevar paga el impuesto reducido del 8%!',
            },
            nextNodeId: 'n4-takeout',
          },
          {
            id: 'c3-mixup',
            intent: {
              en: 'Accidentally blend both phrases ("takeout here")',
              es: 'Mezclar ambas frases sin querer ("para llevar aquí")',
            },
            tone: 'casual',
            jp: {
              ruby: 'えっと、ここで 持[も]ち帰[かえ]ります。',
              kana: 'えっと、ここで もちかえります。',
              romaji: 'Etto, koko de mochikaerimasu.',
            },
            translation: {
              en: 'Um, I’ll take it to go… right here.',
              es: 'Eh, me lo llevo… aquí mismo.',
            },
            tiles: [
              {
                id: 'etto',
                jp: { ruby: 'えっと', kana: 'えっと', romaji: 'etto' },
                role: 'expr',
                gloss: { en: 'um', es: 'eh' },
              },
              {
                id: 'koko',
                jp: { ruby: 'ここ', kana: 'ここ', romaji: 'koko' },
                role: 'noun',
                gloss: { en: 'here', es: 'aquí' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'at / in', es: 'en' },
              },
              {
                id: 'mochikaerimasu',
                jp: { ruby: '持[も]ち帰[かえ]ります', kana: 'もちかえります', romaji: 'mochikaerimasu' },
                role: 'verb',
                gloss: { en: 'take home', es: 'llevo' },
              },
              {
                id: 'nomimasu',
                jp: { ruby: '飲[の]みます', kana: 'のみます', romaji: 'nomimasu' },
                role: 'verb',
                gloss: { en: 'drink', es: 'tomo' },
              },
            ],
            acceptedTileSequences: [['etto', 'koko', 'de', 'mochikaerimasu']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Mixing ここ (here) with 持[も]ち帰[かえ]る (take home) gives Hana a gentle laugh — she’ll gladly clarify because tax rules depend on it.',
              es: 'Mezclar ここ (aquí) con 持[も]ち帰[かえ]る (llevar) le saca una risa amable a Hana; con gusto te lo aclara porque el impuesto depende de eso.',
            },
            nextNodeId: 'n4-mixup',
          },
        ],
      },

      'n4-seat': {
        id: 'n4-seat',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Hana sets a warm ceramic mug on a wooden tray and nods toward the sunlit front window.',
          es: 'Hana apoya una taza tibia de cerámica sobre una bandeja de madera y señala hacia el ventanal soleado.',
        },
        npcLine: {
          ruby: 'お待[ま]たせしました！お席[せき]は どちらでも どうぞ。',
          kana: 'おまたせしました！おせきは どちらでも どうぞ。',
          romaji: 'Omatase shimashita! Oseki wa dochira demo douzo.',
        },
        npcTranslation: {
          en: 'Here you go! Please take any seat you like.',
          es: '¡Aquí tiene! Siéntese donde prefiera.',
        },
        prompt: {
          en: 'Ask politely about the quiet window seat or the Wi-Fi!',
          es: '¡Pregunta con cortesía por el asiento junto a la ventana o el Wi-Fi!',
        },
        choices: [
          {
            id: 'c4s-window',
            intent: {
              en: 'Ask if the window seat and Wi-Fi are available',
              es: 'Preguntar si el lugar junto a la ventana y el Wi-Fi están disponibles',
            },
            tone: 'warm',
            jp: {
              ruby: '窓際[まどぎわ]の 席[せき]は 大丈夫[だいじょうぶ]ですか。ワイファイも ありますか。',
              kana: 'まどぎわの せきは だいじょうぶですか。ワイファイも ありますか。',
              romaji: 'Madogiwa no seki wa daijoubu desu ka. Waifai mo arimasu ka.',
              tts: 'まどぎわの せきは だいじょうぶですか。ワイファイも ありますか。',
            },
            translation: {
              en: 'Is the window seat okay? And do you have Wi-Fi too?',
              es: '¿Puedo sentarme junto a la ventana? ¿Y tienen Wi-Fi también?',
            },
            tiles: [
              {
                id: 'madogiwa',
                jp: { ruby: '窓際[まどぎわ]の 席[せき]', kana: 'まどぎわの せき', romaji: 'madogiwa no seki', tts: 'まどぎわの せき' },
                role: 'noun',
                gloss: { en: 'window seat', es: 'asiento de ventana' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula tema' },
              },
              {
                id: 'daijoubuka',
                jp: { ruby: '大丈夫[だいじょうぶ]ですか', kana: 'だいじょうぶですか', romaji: 'daijoubu desu ka' },
                role: 'expr',
                gloss: { en: 'is it okay?', es: '¿está bien?' },
              },
              {
                id: 'waifaimo',
                jp: { ruby: 'ワイファイも', kana: 'ワイファイも', romaji: 'waifai mo' },
                role: 'noun',
                gloss: { en: 'Wi-Fi too', es: 'Wi-Fi también' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'do you have?', es: '¿hay / tienen?' },
              },
              {
                id: 'arimasen',
                jp: { ruby: 'ありません', kana: 'ありません', romaji: 'arimasen' },
                role: 'verb',
                gloss: { en: 'don’t have', es: 'no hay' },
              },
            ],
            acceptedTileSequences: [['madogiwa', 'wa', 'daijoubuka', 'waifaimo', 'arimasuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Checking [Seat] + は大丈夫[だいじょうぶ]ですか shows thoughtful Japanese etiquette — some cozy kissaten reserve counter or laptop seats.',
              es: 'Preguntar [Asiento] + は大丈夫[だいじょうぶ]ですか muestra muy buenos modales en Japón, porque algunos cafés reservan ciertas mesas o lugares con enchufe.',
            },
            nextNodeId: 'end-gold',
          },
          {
            id: 'c4s-wifi',
            intent: {
              en: 'Thank her and ask if you can use the Wi-Fi',
              es: 'Agradecerle y preguntar si se puede usar el Wi-Fi',
            },
            tone: 'polite',
            jp: {
              ruby: 'ありがとうございます。ワイファイは 使[つか]えますか。',
              kana: 'ありがとうございます。ワイファイは つかえますか。',
              romaji: 'Arigatou gozaimasu. Waifai wa tsukaemasu ka.',
            },
            translation: {
              en: 'Thank you. Can I use the Wi-Fi?',
              es: 'Muchas gracias. ¿Se puede usar el Wi-Fi?',
            },
            tiles: [
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとうございます', kana: 'ありがとうございます', romaji: 'arigatou gozaimasu' },
                role: 'expr',
                gloss: { en: 'thank you', es: 'muchas gracias' },
              },
              {
                id: 'waifai',
                jp: { ruby: 'ワイファイ', kana: 'ワイファイ', romaji: 'waifai' },
                role: 'noun',
                gloss: { en: 'Wi-Fi', es: 'Wi-Fi' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula tema' },
              },
              {
                id: 'tsukaemasuka',
                jp: { ruby: '使[つか]えますか', kana: 'つかえますか', romaji: 'tsukaemasu ka' },
                role: 'verb',
                gloss: { en: 'can I use?', es: '¿se puede usar?' },
              },
              {
                id: 'nomemasuka',
                jp: { ruby: '飲[の]めますか', kana: 'のめますか', romaji: 'nomemasu ka' },
                role: 'verb',
                gloss: { en: 'can drink?', es: '¿se puede tomar?' },
              },
            ],
            acceptedTileSequences: [['arigatou', 'waifai', 'wa', 'tsukaemasuka']],
            rapportDelta: 1,
            culturalNote: {
              en: '使[つか]えますか (tsukaemasu ka = "can it be used?") is super versatile: use it for Wi-Fi, credit cards (カードは使[つか]えますか), or power outlets (コンセント).',
              es: '使[つか]えますか ("¿se puede usar?") es comodín total: sirve para Wi-Fi, tarjetas (カードは使[つか]えますか) o enchufes (コンセント).',
            },
            nextNodeId: 'end-silver',
          },
        ],
      },

      'n4-takeout': {
        id: 'n4-takeout',
        stepNumber: 4,
        npcMood: 'warm',
        stageDirection: {
          en: 'Hana snaps a lid on your cup and slips a kraft sleeve around it, glancing out at the sunny alleyway.',
          es: 'Hana coloca la tapa a tu vaso, le pone un protector de cartón y mira hacia el callejón soleado.',
        },
        npcLine: {
          ruby: 'お待[ま]たせしました！お持[も]ち帰[かえ]りですね。このへんを 散歩[さんぽ]されますか。',
          kana: 'おまたせしました！おもちかえりですね。このへんを さんぽされますか。',
          romaji: 'Omatase shimashita! Omochikaeri desu ne. Kono hen o sanpo saremasu ka.',
          tts: 'おまたせしました！おもちかえりですね。このへんを さんぽされますか。',
        },
        npcTranslation: {
          en: 'Here you go! For takeout, right? Are you taking a stroll around here?',
          es: '¡Aquí tiene! Para llevar, ¿verdad? ¿Va a dar un paseo por esta zona?',
        },
        prompt: {
          en: 'Ask for a local strolling tip or thank her and head out!',
          es: '¿Le pides un dato para pasear por el barrio o le agradeces y sales?',
        },
        choices: [
          {
            id: 'c4t-stroll',
            intent: {
              en: 'Say yes and ask if she recommends a walking route nearby',
              es: 'Decir que sí y preguntarle si recomienda algún paseo cerca',
            },
            tone: 'warm',
            jp: {
              ruby: 'はい！おすすめの 散歩[さんぽ]コースは ありますか。',
              kana: 'はい！おすすめの さんぽコースは ありますか。',
              romaji: 'Hai! Osusume no sanpo koosu wa arimasu ka.',
            },
            translation: {
              en: 'Yes! Do you have a walking route you recommend?',
              es: '¡Sí! ¿Me recomienda algún recorrido lindo para caminar?',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'osusume',
                jp: { ruby: 'おすすめの', kana: 'おすすめの', romaji: 'osusume no' },
                role: 'noun',
                gloss: { en: 'recommended', es: 'recomendado' },
              },
              {
                id: 'sanpo',
                jp: { ruby: '散歩[さんぽ]コース', kana: 'さんぽコース', romaji: 'sanpo koosu' },
                role: 'noun',
                gloss: { en: 'walking route', es: 'recorrido de paseo' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula tema' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'is there?', es: '¿hay?' },
              },
              {
                id: 'ikimasuka',
                jp: { ruby: '行[い]きますか', kana: 'いきますか', romaji: 'ikimasu ka' },
                role: 'verb',
                gloss: { en: 'will you go?', es: '¿vas?' },
              },
            ],
            acceptedTileSequences: [['hai', 'osusume', 'sanpo', 'wa', 'arimasuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Locals love sharing hidden side streets — just remember Japan prefers you pause at a bench or shaded nook to sip rather than drinking while walking through crowds.',
              es: 'A la gente local le encanta recomendar callejones escondidos; solo recuerda que en Japón se prefiere detenerse un momento en un banco a tomar tu café en vez de beber caminando entre multitudes.',
            },
            nextNodeId: 'end-silver',
          },
          {
            id: 'c4t-thanks',
            intent: {
              en: 'Thank her warmly and say you’re looking forward to it',
              es: 'Agradecerle con calidez y elogiar el aroma del café',
            },
            tone: 'polite',
            jp: {
              ruby: 'はい、ありがとうございます。すごく いい 香[かお]りですね！',
              kana: 'はい、ありがとうございます。すごく いい かおりですね！',
              romaji: 'Hai, arigatou gozaimasu. Sugoku ii kaori desu ne!',
              tts: 'はい、ありがとうございます。すごく いい かおりですね！',
            },
            translation: {
              en: 'Yes, thank you! It smells amazing!',
              es: '¡Sí, muchas gracias! ¡Qué aroma tan rico!',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとうございます', kana: 'ありがとうございます', romaji: 'arigatou gozaimasu' },
                role: 'expr',
                gloss: { en: 'thank you', es: 'muchas gracias' },
              },
              {
                id: 'sugoku',
                jp: { ruby: 'すごく', kana: 'すごく', romaji: 'sugoku' },
                role: 'adj',
                gloss: { en: 'super / really', es: 'súper / muy' },
              },
              {
                id: 'iikaori',
                jp: { ruby: 'いい 香[かお]りですね', kana: 'いい かおりですね', romaji: 'ii kaori desu ne', tts: 'いい かおりですね' },
                role: 'expr',
                gloss: { en: 'nice aroma, isn’t it', es: 'qué buen aroma' },
              },
              {
                id: 'tsumetai',
                jp: { ruby: '冷[つめ]たいですね', kana: 'つめたいですね', romaji: 'tsumetai desu ne' },
                role: 'adj',
                gloss: { en: 'it’s cold', es: 'está frío' },
              },
            ],
            acceptedTileSequences: [['hai', 'arigatou', 'sugoku', 'iikaori']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Complimenting the aroma (いい香[かお]りですね) makes any Japanese roaster’s day.',
              es: 'Elogiar el aroma (いい香[かお]りですね) le alegra el día a cualquier barista en Japón.',
            },
            nextNodeId: 'end-silver',
          },
        ],
      },

      'n4-mixup': {
        id: 'n4-mixup',
        stepNumber: 4,
        npcMood: 'curious',
        stageDirection: {
          en: 'Hana tilts her head with a gentle, helpful smile and points to the two little icons on the register screen.',
          es: 'Hana inclina la cabeza con una sonrisa amable y señala los dos íconos pequeños en la pantalla de la caja.',
        },
        npcLine: {
          ruby: 'あ、店内[てんない]と お持[も]ち帰[かえ]りで 消費税[しょうひぜい]が 少[すこ]し 違[ちが]うんです。どちらが いいですか。',
          kana: 'あ、てんないと おもちかえりで しょうひぜいが すこし ちがうんです。どちらが いいですか。',
          romaji: 'A, tennai to omochikaeri de shouhizei ga sukoshi chigau n desu. Dochira ga ii desu ka.',
          tts: 'あ、てんないと おもちかえりで しょうひぜいが すこし ちがうんです。どちらが いいですか。',
        },
        npcTranslation: {
          en: 'Ah, the sales tax is a little different for dine-in vs. takeout. Which would you prefer?',
          es: 'Ah, el impuesto es un poquito distinto entre tomar aquí y para llevar. ¿Cuál prefiere?',
        },
        prompt: {
          en: 'Laugh it off and clarify clearly!',
          es: '¡Tómalo con humor y aclara tu pedido!',
        },
        choices: [
          {
            id: 'c4m-fix-dinein',
            intent: {
              en: 'Apologize lightly and clarify you’ll drink it inside',
              es: 'Disculparte con una sonrisa y aclarar que lo tomarás adentro',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません！店内[てんない]で 飲[の]みます。',
              kana: 'すみません！てんないで のみます。',
              romaji: 'Sumimasen! Tennai de nomimasu.',
              tts: 'すみません！てんないで のみます。',
            },
            translation: {
              en: 'Sorry about that! I’ll drink it inside.',
              es: '¡Disculpe! Lo voy a tomar aquí.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'sorry / excuse me', es: 'disculpe' },
              },
              {
                id: 'tennai',
                jp: { ruby: '店内[てんない]', kana: 'てんない', romaji: 'tennai' },
                role: 'noun',
                gloss: { en: 'inside the shop', es: 'dentro del local' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'at / inside', es: 'en / dentro de' },
              },
              {
                id: 'nomimasu',
                jp: { ruby: '飲[の]みます', kana: 'のみます', romaji: 'nomimasu' },
                role: 'verb',
                gloss: { en: 'drink', es: 'tomo' },
              },
              {
                id: 'tabemasu',
                jp: { ruby: '食[た]べます', kana: 'たべます', romaji: 'tabemasu' },
                role: 'verb',
                gloss: { en: 'eat', es: 'como' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'tennai', 'de', 'nomimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Because dine-in is taxed at 10% and takeout at 8%, sitting at a café table with a takeout-taxed order is a no-no — clarifying right away keeps everything smooth.',
              es: 'Como tomar en el local paga 10% de impuesto y para llevar paga 8%, aclarar al momento evita cualquier confusión con las mesas.',
            },
            nextNodeId: 'end-detour',
          },
          {
            id: 'c4m-fix-takeout',
            intent: {
              en: 'Apologize lightly and clarify takeout',
              es: 'Disculparte con una sonrisa y aclarar que es para llevar',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません！お持[も]ち帰[かえ]りに します。',
              kana: 'すみません！おもちかえりに します。',
              romaji: 'Sumimasen! Omochikaeri ni shimasu.',
              tts: 'すみません！おもちかえりに します。',
            },
            translation: {
              en: 'Sorry! I’ll make it takeout.',
              es: '¡Disculpe! Mejor para llevar.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'sorry / excuse me', es: 'disculpe' },
              },
              {
                id: 'omochikaeri',
                jp: { ruby: 'お持[も]ち帰[かえ]り', kana: 'おもちかえり', romaji: 'omochikaeri' },
                role: 'noun',
                gloss: { en: 'takeout', es: 'para llevar' },
              },
              {
                id: 'nishimasu',
                jp: { ruby: 'にします', kana: 'にします', romaji: 'ni shimasu' },
                role: 'verb',
                gloss: { en: 'I’ll choose', es: 'elijo / lo hago' },
              },
              {
                id: 'tennai',
                jp: { ruby: '店内[てんない]', kana: 'てんない', romaji: 'tennai' },
                role: 'noun',
                gloss: { en: 'dine-in', es: 'en el local' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'omochikaeri', 'nishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Hana appreciates the quick fix and hands you a sturdy takeaway cup with a cheerful smile.',
              es: 'Hana agradece la aclaración rápida y te prepara un vaso resistente para llevar con una gran sonrisa.',
            },
            nextNodeId: 'end-detour',
          },
        ],
      },
    },
    endings: {
      'end-gold': {
        id: 'end-gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Window Seat & Seasonal Roast',
          es: 'Mesa junto a la ventana y tueste de temporada',
        },
        stampLabel: {
          en: 'SHIMOKITA CAFÉ · REGULAR',
          es: 'CAFÉ SHIMOKITA · HABITUÉ',
        },
        closingLine: {
          ruby: 'もちろん 大丈夫[だいじょうぶ]ですよ！ワイファイの パスワードは こちらです。おまけの クッキーも どうぞ！',
          kana: 'もちろん だいじょうぶですよ！ワイファイの パスワードは こちらです。おまけの クッキーも どうぞ！',
          romaji: 'Mochiron daijoubu desu yo! Waifai no pasuwaado wa kochira desu. Omake no kukkii mo douzo!',
          tts: 'もちろん だいじょうぶですよ！ワイファイの パスワードは こちらです。おまけの クッキーも どうぞ！',
        },
        closingTranslation: {
          en: 'Of course it’s okay! Here’s the Wi-Fi password — and a little complimentary cookie too!',
          es: '¡Claro que está bien! Aquí tiene la clave del Wi-Fi, ¡y una galletita de cortesía también!',
        },
        summary: {
          en: 'You settle into the sunlit window corner with Hana’s seasonal Ethiopian pour-over, fast Wi-Fi, and a cinnamon cookie on the house.',
          es: 'Te instalas en el rincón soleado junto a la ventana con el café etíope de temporada de Hana, buen Wi-Fi y una galletita de canela de cortesía.',
        },
        culturalTakeaway: {
          en: 'Asking for a recommendation (おすすめは何[なん]ですか) and checking seat etiquette (窓際[まどぎわ]の席[せき]は大丈夫[だいじょうぶ]ですか) turns a quick coffee stop into a genuine neighborhood moment.',
          es: 'Pedir recomendación (おすすめは何[なん]ですか) y consultar con tacto por el asiento (窓際[まどぎわ]の席[せき]は大丈夫[だいじょうぶ]ですか) transforma un café rápido en una conexión local auténtica.',
        },
        xpReward: 120,
      },
      'end-silver': {
        id: 'end-silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Neighborhood Coffee Rhythm',
          es: 'Ritmo cafetero de barrio',
        },
        stampLabel: {
          en: 'SHIMOKITA CAFÉ · SMOOTH',
          es: 'CAFÉ SHIMOKITA · FLUIDO',
        },
        closingLine: {
          ruby: 'ありがとうございます！すてきな 午後[ごご]を お過[す]ごしくださいね。',
          kana: 'ありがとうございます！すてきな ごごを おすごしくださいね。',
          romaji: 'Arigatou gozaimasu! Suteki na gogo o osugoshi kudasai ne.',
          tts: 'ありがとうございます！すてきな ごごを おすごしくださいね。',
        },
        closingTranslation: {
          en: 'Thank you so much! Have a wonderful afternoon.',
          es: '¡Muchas gracias! Que tenga una tarde maravillosa.',
        },
        summary: {
          en: 'Your custom coffee came out just the way you wanted — smooth Japanese from first hello to last sip.',
          es: 'Tu café salió exactamente como lo querías, con un japonés fluido desde el saludo hasta el último sorbo.',
        },
        culturalTakeaway: {
          en: 'Most Tokyo cafés follow a simple 3-beat script: Drink → Hot/Iced & Size → 店内[てんない]で (for here) or お持[も]ち帰[かえ]りで (to go).',
          es: 'Casi todas las cafeterías de Tokio siguen el mismo ritmo de 3 pasos: bebida → ホット/アイス y tamaño → 店内[てんない]で (aquí) u お持[も]ち帰[かえ]りで (para llevar).',
        },
        xpReward: 90,
      },
      'end-detour': {
        id: 'end-detour',
        tier: 'detour',
        npcMood: 'warm',
        title: {
          en: 'The 8% vs. 10% Café Lesson',
          es: 'La lección del 8% y el 10%',
        },
        stampLabel: {
          en: 'CAFÉ · TAX & SEATING TIP',
          es: 'CAFÉ · DATO DE IMPUESTOS',
        },
        closingLine: {
          ruby: 'ぜんぜん 大丈夫[だいじょうぶ]ですよ！わかって よかったですね。はい、コーヒー どうぞ！',
          kana: 'ぜんぜん だいじょうぶですよ！わかって よかったですね。はい、コーヒー どうぞ！',
          romaji: 'Zenzen daijoubu desu yo! Wakatte yokatta desu ne. Hai, koohii douzo!',
          tts: 'ぜんぜん だいじょうぶですよ！わかって よかったですね。はい、コーヒー どうぞ！',
        },
        closingTranslation: {
          en: 'No problem at all! Glad we sorted it out. Here’s your coffee!',
          es: '¡No pasa nada! Qué bueno que lo aclaramos. ¡Aquí tiene su café!',
        },
        summary: {
          en: 'A funny dine-in vs. takeout mix-up turns into a friendly smile and one of Japan’s handiest everyday café lessons.',
          es: 'Un pequeño enredo entre tomar ahí o para llevar se resuelve entre sonrisas y te deja uno de los aprendizajes más útiles para cafeterías en Japón.',
        },
        culturalTakeaway: {
          en: 'In Japan, takeout food and drinks are taxed at 8% while dine-in is 10%. That’s why every café asks こちらでお召[め]し上[あ]がりですか (here) or お持[も]ち帰[かえ]りですか (to go)!',
          es: 'En Japón la comida y bebida para llevar paga 8% de impuesto y consumir en el local paga 10%. ¡Por eso en cada café siempre te preguntan 店内[てんない]で u お持[も]ち帰[かえ]りで!',
        },
        xpReward: 70,
      },
    },
    keyPhrases: [
      {
        id: 'kp-cafe-osusume',
        jp: {
          ruby: 'おすすめは 何[なん]ですか。',
          kana: 'おすすめは なんですか。',
          romaji: 'Osusume wa nan desu ka.',
          tts: 'おすすめは なんですか。',
        },
        meaning: {
          en: 'What do you recommend?',
          es: '¿Qué recomienda?',
        },
        note: {
          en: 'Works at cafés, bakeries, ramen shops, and izakaya alike.',
          es: 'Sirve por igual en cafeterías, panaderías, locales de ramen e izakaya.',
        },
      },
      {
        id: 'kp-cafe-tennai',
        jp: {
          ruby: '店内[てんない]で お願[ねが]いします。',
          kana: 'てんないで おねがいします。',
          romaji: 'Tennai de onegaishimasu.',
          tts: 'てんないで おねがいします。',
        },
        meaning: {
          en: 'For here (dine-in), please.',
          es: 'Para tomar aquí, por favor.',
        },
        note: {
          en: 'Pair with お持[も]ち帰[かえ]りでお願[ねが]いします for takeout.',
          es: 'Combínalo con お持[も]ち帰[かえ]りでお願[ねが]いします para pedir para llevar.',
        },
      },
      {
        id: 'kp-cafe-omochikaeri',
        jp: {
          ruby: 'お持[も]ち帰[かえ]りで お願[ねが]いします。',
          kana: 'おもちかえりで おねがいします。',
          romaji: 'Omochikaeri de onegaishimasu.',
          tts: 'おもちかえりで おねがいします。',
        },
        meaning: {
          en: 'Takeout, please.',
          es: 'Para llevar, por favor.',
        },
        note: {
          en: 'Polite everyday phrasing heard at every café and bakery counter.',
          es: 'Expresión cotidiana muy cortés que se escucha en toda cafetería y panadería.',
        },
      },
      {
        id: 'kp-cafe-wifi',
        jp: {
          ruby: 'ワイファイは 使[つか]えますか。',
          kana: 'ワイファイは つかえますか。',
          romaji: 'Waifai wa tsukaemasu ka.',
        },
        meaning: {
          en: 'Can I use the Wi-Fi?',
          es: '¿Se puede usar el Wi-Fi?',
        },
        note: {
          en: 'Swap ワイファイ for カード (credit card) when checking payment options.',
          es: 'Cambia ワイファイ por カード (tarjeta) para preguntar si aceptan tarjeta.',
        },
      },
    ],
  },

  // =========================================================================
  // SCENARIO 7 — Neighborhood Teishoku & Ramen (Order 7 · Everyday)
  // =========================================================================
  {
    id: 'restaurant-waitstaff',
    order: 7,
    category: 'food',
    difficulty: 'everyday',
    title: {
      en: 'Neighborhood Teishoku & Ramen',
      es: 'Restaurante de barrio: teishoku y ramen',
    },
    titleJp: {
      ruby: '商店街[しょうてんがい]の 定食屋[ていしょくや]さん',
      kana: 'しょうてんがいの ていしょくやさん',
      romaji: 'Shoutengai no teishokuya-san',
      tts: 'しょうてんがいの ていしょくやさん',
    },
    tagline: {
      en: 'State your party size, share a food preference, call waitstaff politely, and close with ごちそうさまでした.',
      es: 'Indica cuántas personas son, aclara una preferencia alimentaria, llama a la mesera con cortesía y despídete con ごちそうさまでした.',
    },
    location: {
      en: 'Shotengai Eatery · Yanaka',
      es: 'Restaurante del shotengai · Yanaka',
    },
    timeOfDay: {
      en: 'Dinner · 7:15 PM',
      es: 'Cena · 7:15 PM',
    },
    backgroundUrl: 'art/scene-shotengai.jpg',
    npc: {
      name: 'Yumi',
      nameJp: {
        ruby: 'ゆみ',
        kana: 'ゆみ',
        romaji: 'Yumi',
      },
      role: {
        en: 'Attentive Restaurant Waitress',
        es: 'Mesera de restaurante de barrio',
      },
      voice: 'female',
      avatarEmoji: '🍜',
      accentColor: '#e11d48',
    },
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        stepNumber: 1,
        npcMood: 'warm',
        stageDirection: {
          en: 'You slide open the wooden door beneath the indigo noren curtain. Warm broth aroma greets you as Yumi steps forward.',
          es: 'Corres la puerta de madera bajo la cortina noren azul índigo. El aroma a caldo casero te envuelve mientras Yumi se acerca.',
        },
        npcLine: {
          ruby: 'いらっしゃいませ！何名様[なんめいさま]ですか。',
          kana: 'いらっしゃいませ！なんめいさまですか。',
          romaji: 'Irasshaimase! Nan-meisama desu ka.',
          tts: 'いらっしゃいませ！なんめいさまですか。',
        },
        npcTranslation: {
          en: 'Welcome! How many in your party?',
          es: '¡Bienvenido! ¿Cuántas personas son?',
        },
        prompt: {
          en: 'Let Yumi know you’re dining solo.',
          es: 'Avísale a Yumi que vienes solo.',
        },
        choices: [
          {
            id: 'c1-solo-counter',
            intent: {
              en: 'Say one person and mention the counter is totally fine',
              es: 'Avisar que vienes solo y que no tienes problema en sentarte en la barra',
            },
            tone: 'warm',
            jp: {
              ruby: '一人[ひとり]です。カウンターでも 大丈夫[だいじょうぶ]です。',
              kana: 'ひとりです。カウンターでも だいじょうぶです。',
              romaji: 'Hitori desu. Kauntaa demo daijoubu desu.',
              tts: 'ひとりです。カウンターでも だいじょうぶです。',
            },
            translation: {
              en: 'Just one. A counter seat is fine too.',
              es: 'Una persona. En la barra también está bien.',
            },
            tiles: [
              {
                id: 'hitori',
                jp: { ruby: '一人[ひとり]です', kana: 'ひとりです', romaji: 'hitori desu', tts: 'ひとりです' },
                role: 'noun',
                gloss: { en: 'one person', es: 'una persona' },
              },
              {
                id: 'kauntaa',
                jp: { ruby: 'カウンター', kana: 'カウンター', romaji: 'kauntaa' },
                role: 'noun',
                gloss: { en: 'counter seat', es: 'asiento en la barra' },
              },
              {
                id: 'demo',
                jp: { ruby: 'でも', kana: 'でも', romaji: 'demo' },
                role: 'particle',
                gloss: { en: 'even / is fine too', es: 'incluso / también' },
              },
              {
                id: 'daijoubu',
                jp: { ruby: '大丈夫[だいじょうぶ]です', kana: 'だいじょうぶです', romaji: 'daijoubu desu' },
                role: 'expr',
                gloss: { en: 'is fine', es: 'está bien' },
              },
              {
                id: 'futari',
                jp: { ruby: '二人[ふたり]です', kana: 'ふたりです', romaji: 'futari desu', tts: 'ふたりです' },
                role: 'noun',
                gloss: { en: 'two people', es: 'dos personas' },
              },
            ],
            acceptedTileSequences: [['hitori', 'kauntaa', 'demo', 'daijoubu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Solo dining is completely normal in Japan! Offering カウンターでも大丈夫[だいじょうぶ]です during dinner rush earns instant appreciation from waitstaff.',
              es: 'Comer solo es súper común en Japón. Decir カウンターでも大丈夫[だいじょうぶ]です en hora pico de cena te gana al instante la simpatía del personal.',
            },
            nextNodeId: 'n2-seated',
          },
          {
            id: 'c1-solo',
            intent: {
              en: 'Greet her and say one person',
              es: 'Saludarla y decirle que vienes solo',
            },
            tone: 'polite',
            jp: {
              ruby: 'こんばんは、一人[ひとり]です。',
              kana: 'こんばんは、ひとりです。',
              romaji: 'Konbanwa, hitori desu.',
              tts: 'こんばんは、ひとりです。',
            },
            translation: {
              en: 'Good evening, just one person.',
              es: 'Buenas noches, una persona.',
            },
            tiles: [
              {
                id: 'konbanwa',
                jp: { ruby: 'こんばんは', kana: 'こんばんは', romaji: 'konbanwa' },
                role: 'expr',
                gloss: { en: 'good evening', es: 'buenas noches' },
              },
              {
                id: 'hitori',
                jp: { ruby: '一人[ひとり]', kana: 'ひとり', romaji: 'hitori', tts: 'ひとり' },
                role: 'noun',
                gloss: { en: 'one person', es: 'una persona' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'verb',
                gloss: { en: 'is / am', es: 'es / soy' },
              },
              {
                id: 'ohayou',
                jp: { ruby: 'おはよう', kana: 'おはよう', romaji: 'ohayou' },
                role: 'expr',
                gloss: { en: 'good morning', es: 'buenos días' },
              },
              {
                id: 'ichi',
                jp: { ruby: '一[いち]', kana: 'いち', romaji: 'ichi' },
                role: 'noun',
                gloss: { en: 'number one', es: 'número uno' },
              },
            ],
            acceptedTileSequences: [['konbanwa', 'hitori', 'desu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'People counters are irregular for 1 and 2: 一人[ひとり] (hitori) and 二人[ふたり] (futari), then 三人[さんにん] (sannin), 四人[よにん] (yonin).',
              es: 'El contador de personas es irregular en 1 y 2: 一人[ひとり] (hitori) y 二人[ふたり] (futari); luego 三人[さんにん] (sannin) y 四人[よにん] (yonin).',
            },
            nextNodeId: 'n2-seated',
          },
          {
            id: 'c1-number',
            intent: {
              en: 'Hold up one finger and say "one" using the plain number',
              es: 'Levantar un dedo y decir simplemente el número "uno"',
            },
            tone: 'casual',
            jp: {
              ruby: 'えっと、一[いち]、お願[ねが]いします。',
              kana: 'えっと、いち、おねがいします。',
              romaji: 'Etto, ichi, onegaishimasu.',
            },
            translation: {
              en: 'Um, one, please.',
              es: 'Eh, uno, por favor.',
            },
            tiles: [
              {
                id: 'etto',
                jp: { ruby: 'えっと', kana: 'えっと', romaji: 'etto' },
                role: 'expr',
                gloss: { en: 'um', es: 'eh' },
              },
              {
                id: 'ichi',
                jp: { ruby: '一[いち]', kana: 'いち', romaji: 'ichi' },
                role: 'noun',
                gloss: { en: 'one (plain number)', es: 'uno (número)' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'hitori',
                jp: { ruby: '一人[ひとり]', kana: 'ひとり', romaji: 'hitori', tts: 'ひとり' },
                role: 'noun',
                gloss: { en: 'one person', es: 'una persona' },
              },
            ],
            acceptedTileSequences: [['etto', 'ichi', 'onegaishimasu']],
            rapportDelta: 0,
            culturalNote: {
              en: 'Yumi understands right away with a kind smile — next time try 一人[ひとり]です (hitori desu), which is the dedicated people counter.',
              es: 'Yumi te entiende enseguida con una sonrisa amable; la próxima prueba 一人[ひとり]です (hitori desu), que es la forma correcta para personas.',
            },
            nextNodeId: 'n2-seated',
          },
        ],
      },

      'n2-seated': {
        id: 'n2-seated',
        stepNumber: 2,
        npcMood: 'warm',
        stageDirection: {
          en: 'Yumi seats you with chilled barley tea and a wooden menu board. A couple minutes later, you’re ready to order — and you want to avoid anything too spicy or pork-heavy.',
          es: 'Yumi te acompaña a tu lugar con té de cebada frío y la carta de madera. Un par de minutos después ya estás listo para pedir, evitando lo muy picante o con cerdo.',
        },
        npcLine: {
          ruby: 'お水[みず]を どうぞ。ご注文[ちゅうもん]が お決[き]まりでしたら、お呼[よ]びくださいね。',
          kana: 'おみずを どうぞ。ごちゅうもんが おきまりでしたら、およびくださいね。',
          romaji: 'Omizu o douzo. Go-chuumon ga okimari deshitara, oyobi kudasai ne.',
          tts: 'おみずを どうぞ。ごちゅうもんが おきまりでしたら、およびくださいね。',
        },
        npcTranslation: {
          en: 'Here’s some water. Whenever you’re ready to order, please call me over.',
          es: 'Aquí tiene agua. Cuando decida su pedido, por favor llámeme.',
        },
        prompt: {
          en: 'How do you signal Yumi and share your dietary preference?',
          es: '¿Cómo llamas a Yumi y le explicas tu preferencia con la comida?',
        },
        choices: [
          {
            id: 'c2-rec-mild',
            intent: {
              en: 'Call politely with すみません and ask for a non-spicy recommendation',
              es: 'Llamarla con cortesía usando すみません y pedir algo que no sea picante',
            },
            tone: 'warm',
            jp: {
              ruby: 'すみません！辛[から]くない おすすめは ありますか。',
              kana: 'すみません！からくない おすすめは ありますか。',
              romaji: 'Sumimasen! Karakunai osusume wa arimasu ka.',
              tts: 'すみません！からくない おすすめは ありますか。',
            },
            translation: {
              en: 'Excuse me! Do you have a recommendation that isn’t spicy?',
              es: '¡Disculpe! ¿Tiene alguna recomendación que no sea picante?',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
              {
                id: 'karakunai',
                jp: { ruby: '辛[から]くない', kana: 'からくない', romaji: 'karakunai', tts: 'からくない' },
                role: 'adj',
                gloss: { en: 'not spicy', es: 'no picante' },
              },
              {
                id: 'osusume',
                jp: { ruby: 'おすすめ', kana: 'おすすめ', romaji: 'osusume' },
                role: 'noun',
                gloss: { en: 'recommendation', es: 'recomendación' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula tema' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'do you have?', es: '¿tienen?' },
              },
              {
                id: 'karai',
                jp: { ruby: '辛[から]い', kana: 'からい', romaji: 'karai', tts: 'からい' },
                role: 'adj',
                gloss: { en: 'spicy', es: 'picante' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'karakunai', 'osusume', 'wa', 'arimasuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'In Japan, waitstaff rarely hover over your table — calling out a clear, cheerful すみません! (Sumimasen!) with a small raised hand is expected and polite.',
              es: 'En Japón las meseras casi nunca interrumpen tu mesa; levantar suavemente la mano y decir un claro すみません (¡Disculpe!) es lo esperado y muy cortés.',
            },
            nextNodeId: 'n3-dietary',
          },
          {
            id: 'c2-nopork',
            intent: {
              en: 'Call politely and ask if there is a dish without pork',
              es: 'Llamarla con cortesía y preguntar si hay algún plato sin cerdo',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、豚肉[ぶたにく]が 入[はい]っていない メニューは ありますか。',
              kana: 'すみません、ぶたにくが はいっていない メニューは ありますか。',
              romaji: 'Sumimasen, butaniku ga haitte inai menyuu wa arimasu ka.',
              tts: 'すみません、ぶたにくが はいっていない メニューは ありますか。',
            },
            translation: {
              en: 'Excuse me, do you have a menu item that doesn’t contain pork?',
              es: 'Disculpe, ¿tienen algún plato del menú que no lleve carne de cerdo?',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
              {
                id: 'butaniku',
                jp: { ruby: '豚肉[ぶたにく]が', kana: 'ぶたにくが', romaji: 'butaniku ga', tts: 'ぶたにくが' },
                role: 'noun',
                gloss: { en: 'pork (subject)', es: 'carne de cerdo' },
              },
              {
                id: 'haitteinai',
                jp: { ruby: '入[はい]っていない', kana: 'はいっていない', romaji: 'haitte inai' },
                role: 'verb',
                gloss: { en: 'does not contain', es: 'que no contiene' },
              },
              {
                id: 'menyuuwa',
                jp: { ruby: 'メニューは', kana: 'メニューは', romaji: 'menyuu wa' },
                role: 'noun',
                gloss: { en: 'menu item (topic)', es: 'plato del menú' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'do you have?', es: '¿tienen?' },
              },
              {
                id: 'haitteiru',
                jp: { ruby: '入[はい]っている', kana: 'はいっている', romaji: 'haitte iru' },
                role: 'verb',
                gloss: { en: 'contains', es: 'contiene' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'butaniku', 'haitteinai', 'menyuuwa', 'arimasuka']],
            rapportDelta: 2,
            culturalNote: {
              en: '[Ingredient] + が入[はい]っていない ("does not contain…") is a lifesaver for dietary needs — swap 豚肉[ぶたにく] for 肉[にく] (meat), 卵[たまご] (egg), or ピーナッツ (peanuts).',
              es: '[Ingrediente] + が入[はい]っていない ("que no contiene...") es clave para restricciones alimentarias: puedes cambiar 豚肉[ぶたにく] por 肉[にく] (carne), 卵[たまご] (huevo) o ピーナッツ (maní).',
            },
            nextNodeId: 'n3-dietary',
          },
          {
            id: 'c2-abrupt',
            intent: {
              en: 'Call out abruptly ("Hey!") and order ramen right away',
              es: 'Llamarla de forma brusca ("¡Oye!") y pedir ramen de golpe',
            },
            tone: 'direct',
            jp: {
              ruby: 'ねえ！ラーメンを 一[ひと]つ ください。',
              kana: 'ねえ！ラーメンを ひとつ ください。',
              romaji: 'Nee! Raamen o hitotsu kudasai.',
              tts: 'ねえ！ラーメンを ひとつ ください。',
            },
            translation: {
              en: 'Hey! Give me one ramen.',
              es: '¡Oye! Dame un ramen.',
            },
            tiles: [
              {
                id: 'nee',
                jp: { ruby: 'ねえ', kana: 'ねえ', romaji: 'nee' },
                role: 'expr',
                gloss: { en: 'hey (too casual!)', es: 'oye (¡muy informal!)' },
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
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'hitotsu',
                jp: { ruby: '一[ひと]つ', kana: 'ひとつ', romaji: 'hitotsu', tts: 'ひとつ' },
                role: 'noun',
                gloss: { en: 'one', es: 'uno' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください', kana: 'ください', romaji: 'kudasai' },
                role: 'expr',
                gloss: { en: 'please give me', es: 'dame por favor' },
              },
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
            ],
            acceptedTileSequences: [['nee', 'raamen', 'o', 'hitotsu', 'kudasai']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Calling staff with ねえ ("Hey!") feels jarring in Japan — always use すみません! instead.',
              es: 'Llamar a una mesera con ねえ ("¡Oye!") suena brusco en Japón; usa siempre すみません.',
            },
            nextNodeId: 'n3-abrupt',
          },
        ],
      },

      'n3-dietary': {
        id: 'n3-dietary',
        stepNumber: 3,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Yumi smiles warmly and points to two house favorites handwritten on wooden plaques behind the counter.',
          es: 'Yumi sonríe con calidez y señala dos especialidades escritas a mano en tablillas de madera detrás de la barra.',
        },
        npcLine: {
          ruby: 'かしこまりました！鶏[とり]だし 塩[しお]ラーメンか、焼[や]き魚[ざかな]定食[ていしょく]が やさしい 味[あじ]で 人気[にんき]ですよ。',
          kana: 'かしこまりました！とりだし しおラーメンか、やきざかなていしょくが やさしい あじで にんきですよ。',
          romaji: 'Kashikomarimashita! Toridashi shio raamen ka, yakizakana teishoku ga yasashii aji de ninki desu yo.',
          tts: 'かしこまりました！とりだし しおラーメンか、やきざかなていしょくが やさしい あじで にんきですよ。',
        },
        npcTranslation: {
          en: 'Of course! Our chicken-broth shio ramen or grilled fish teishoku set are mild and super popular.',
          es: '¡Con gusto! Nuestro ramen shio de caldo de pollo o el menú teishoku de pescado a la parrilla tienen un sabor suave y son muy populares.',
        },
        prompt: {
          en: 'Both sound incredible — which one are you ordering?',
          es: 'Ambos suenan increíbles: ¿cuál vas a pedir?',
        },
        choices: [
          {
            id: 'c3d-ramen',
            intent: {
              en: 'Order the chicken-broth shio ramen',
              es: 'Pedir el ramen shio de caldo de pollo',
            },
            tone: 'warm',
            jp: {
              ruby: 'じゃあ、塩[しお]ラーメンを お願[ねが]いします。',
              kana: 'じゃあ、しおラーメンを おねがいします。',
              romaji: 'Jaa, shio raamen o onegaishimasu.',
              tts: 'じゃあ、しおラーメンを おねがいします。',
            },
            translation: {
              en: 'Then I’ll have the shio ramen, please.',
              es: 'Entonces voy a pedir el ramen shio, por favor.',
            },
            tiles: [
              {
                id: 'jaa',
                jp: { ruby: 'じゃあ', kana: 'じゃあ', romaji: 'jaa' },
                role: 'expr',
                gloss: { en: 'well then', es: 'entonces' },
              },
              {
                id: 'shioraamen',
                jp: { ruby: '塩[しお]ラーメン', kana: 'しおラーメン', romaji: 'shio raamen', tts: 'しおラーメン' },
                role: 'noun',
                gloss: { en: 'shio (salt) ramen', es: 'ramen shio' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject marker', es: 'partícula sujeto' },
              },
            ],
            acceptedTileSequences: [['jaa', 'shioraamen', 'o', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'じゃあ ("well then…") naturally connects your order to the server’s recommendation so it feels like a real conversation.',
              es: 'じゃあ ("entonces...") conecta tu pedido de forma súper natural con la recomendación que te acaba de dar la mesera.',
            },
            nextNodeId: 'n4-meal-warm',
          },
          {
            id: 'c3d-teishoku',
            intent: {
              en: 'Go with the grilled fish teishoku set',
              es: 'Elegir el teishoku de pescado a la parrilla',
            },
            tone: 'polite',
            jp: {
              ruby: '焼[や]き魚[ざかな]定食[ていしょく]に します。',
              kana: 'やきざかなていしょくに します。',
              romaji: 'Yakizakana teishoku ni shimasu.',
              tts: 'やきざかなていしょくに します。',
            },
            translation: {
              en: 'I’ll go with the grilled fish set meal.',
              es: 'Voy a pedir el teishoku de pescado a la parrilla.',
            },
            tiles: [
              {
                id: 'yakizakana',
                jp: { ruby: '焼[や]き魚[ざかな]', kana: 'やきざかな', romaji: 'yakizakana', tts: 'やきざかな' },
                role: 'noun',
                gloss: { en: 'grilled fish', es: 'pescado a la parrilla' },
              },
              {
                id: 'teishoku',
                jp: { ruby: '定食[ていしょく]', kana: 'ていしょく', romaji: 'teishoku' },
                role: 'noun',
                gloss: { en: 'set meal', es: 'menú completo' },
              },
              {
                id: 'nishimasu',
                jp: { ruby: 'にします', kana: 'にします', romaji: 'ni shimasu' },
                role: 'verb',
                gloss: { en: 'I’ll choose', es: 'elijo' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'tabemasen',
                jp: { ruby: '食[た]べません', kana: 'たべません', romaji: 'tabemasen' },
                role: 'verb',
                gloss: { en: 'don’t eat', es: 'no como' },
              },
            ],
            acceptedTileSequences: [['yakizakana', 'teishoku', 'nishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'A 定食[ていしょく] (teishoku) arrives on a single tray with rice, miso soup, pickles, and a main dish — peak Japanese comfort food.',
              es: 'Un 定食[ていしょく] (teishoku) llega en bandeja con arroz, sopa de miso, encurtidos y el plato principal: pura comida casera japonesa.',
            },
            nextNodeId: 'n4-meal-warm',
          },
        ],
      },

      'n3-abrupt': {
        id: 'n3-abrupt',
        stepNumber: 3,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Yumi blinks slightly at the abrupt "hey", then keeps her professional composure and holds her notepad ready.',
          es: 'Yumi parpadea un instante ante el "¡oye!" brusco, pero mantiene su compostura profesional con la libreta lista.',
        },
        npcLine: {
          ruby: 'はい、かしこまりました。醤油[しょうゆ]と 辛[から]味噌[みそ]、どちらに なさいますか。',
          kana: 'はい、かしこまりました。しょうゆと からみそ、どちらに なさいますか。',
          romaji: 'Hai, kashikomarimashita. Shouyu to karamiso, dochira ni nasaimasu ka.',
          tts: 'はい、かしこまりました。しょうゆと からみそ、どちらに なさいますか。',
        },
        npcTranslation: {
          en: 'Yes, certainly. Would you like soy-sauce broth or spicy miso?',
          es: 'Sí, enseguida. ¿Prefiere caldo de soja o miso picante?',
        },
        prompt: {
          en: 'Soften your tone and pick mild shoyu, or keep rushing?',
          es: '¿Suavizas el tono y eliges shoyu suave, o sigues apurado?',
        },
        choices: [
          {
            id: 'c3a-soften',
            intent: {
              en: 'Soften your tone politely: spicy food isn’t really your thing, so shoyu please',
              es: 'Suavizar el tono con cortesía: lo picante no es lo tuyo, así que shoyu por favor',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、辛[から]いのは ちょっと、醤油[しょうゆ]ラーメンを お願[ねが]いします。',
              kana: 'すみません、からいのは ちょっと、しょうゆラーメンを おねがいします。',
              romaji: 'Sumimasen, karai no wa chotto, shouyu raamen o onegaishimasu.',
              tts: 'すみません、からいのは ちょっと、しょうゆラーメンを おねがいします。',
            },
            translation: {
              en: 'Excuse me, spicy food is a bit much for me… Shoyu ramen, please.',
              es: 'Disculpe, lo picante no es lo mío… Ramen shoyu, por favor.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
              {
                id: 'karainowa',
                jp: { ruby: '辛[から]いのは', kana: 'からいのは', romaji: 'karai no wa', tts: 'からいのは' },
                role: 'adj',
                gloss: { en: 'as for spicy food', es: 'en cuanto a lo picante' },
              },
              {
                id: 'chotto',
                jp: { ruby: 'ちょっと', kana: 'ちょっと', romaji: 'chotto' },
                role: 'expr',
                gloss: { en: 'a bit (soft refusal)', es: 'un poco (rechazo suave)' },
              },
              {
                id: 'shouyu',
                jp: { ruby: '醤油[しょうゆ]ラーメンを', kana: 'しょうゆラーメンを', romaji: 'shouyu raamen o', tts: 'しょうゆラーメンを' },
                role: 'noun',
                gloss: { en: 'shoyu ramen', es: 'ramen de shoyu' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'sukidesu',
                jp: { ruby: '好[す]きです', kana: 'すきです', romaji: 'suki desu' },
                role: 'adj',
                gloss: { en: 'I like it', es: 'me gusta' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'karainowa', 'chotto', 'shouyu', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Trailing off with ちょっと… (chotto…) is peak Japanese politeness — it softens a "no" so the atmosphere warms right back up.',
              es: 'Dejar la frase en ちょっと… es pura cortesía japonesa: suaviza un "no" y devuelve la calidez al instante.',
            },
            nextNodeId: 'n4-meal-warm',
          },
          {
            id: 'c3a-blunt',
            intent: {
              en: 'Stay blunt and ask for shoyu quickly',
              es: 'Seguir seco y pedir shoyu rápido',
            },
            tone: 'direct',
            jp: {
              ruby: '醤油[しょうゆ]、早[はや]く お願[ねが]いします。',
              kana: 'しょうゆ、はやく おねがいします。',
              romaji: 'Shouyu, hayaku onegaishimasu.',
              tts: 'しょうゆ、はやく おねがいします。',
            },
            translation: {
              en: 'Shoyu, quickly please.',
              es: 'Shoyu, rápido por favor.',
            },
            tiles: [
              {
                id: 'shouyu',
                jp: { ruby: '醤油[しょうゆ]', kana: 'しょうゆ', romaji: 'shouyu' },
                role: 'noun',
                gloss: { en: 'soy sauce (broth)', es: 'shoyu (soja)' },
              },
              {
                id: 'hayaku',
                jp: { ruby: '早[はや]く', kana: 'はやく', romaji: 'hayaku' },
                role: 'adj',
                gloss: { en: 'quickly', es: 'rápido' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'yukkuri',
                jp: { ruby: 'ゆっくり', kana: 'ゆっくり', romaji: 'yukkuri' },
                role: 'expr',
                gloss: { en: 'slowly', es: 'despacio' },
              },
            ],
            acceptedTileSequences: [['shouyu', 'hayaku', 'onegaishimasu']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Telling a kitchen 早[はや]く (hurry!) can feel disrespectful to cooks crafting each bowl carefully — patience always pays off.',
              es: 'Decir 早[はや]く ("¡rápido!") puede sonar descortés hacia quienes cocinan cada plato con esmero; la paciencia siempre suma puntos.',
            },
            nextNodeId: 'n4-meal-steady',
          },
        ],
      },

      'n4-meal-warm': {
        id: 'n4-meal-warm',
        stepNumber: 4,
        npcMood: 'warm',
        stageDirection: {
          en: 'Twenty blissful minutes later, your bowl is spotless. Yumi notices you set your chopsticks neatly on the rest.',
          es: 'Veinte minutos gloriosos después, tu plato queda impecable. Yumi ve que apoyas con cuidado los palillos en el soporte.',
        },
        npcLine: {
          ruby: 'お味[あじ]は いかがでしたか。',
          kana: 'おあじは いかがでしたか。',
          romaji: 'Oaji wa ikaga deshita ka.',
          tts: 'おあじは いかがでしたか。',
        },
        npcTranslation: {
          en: 'How did you enjoy the meal?',
          es: '¿Qué tal le pareció la comida?',
        },
        prompt: {
          en: 'Compliment the dish and ask for the check!',
          es: '¡Elogia la comida y pide la cuenta!',
        },
        choices: [
          {
            id: 'c4w-praise-check',
            intent: {
              en: 'Tell her it was delicious and ask politely for the check',
              es: 'Decirle que estuvo riquísimo y pedir la cuenta con cortesía',
            },
            tone: 'warm',
            jp: {
              ruby: 'すごく おいしかったです！お会計[かいけい] お願[ねが]いします。',
              kana: 'すごく おいしかったです！おかいけい おねがいします。',
              romaji: 'Sugoku oishikatta desu! Okaikei onegaishimasu.',
              tts: 'すごく おいしかったです！おかいけい おねがいします。',
            },
            translation: {
              en: 'It was super delicious! Check, please.',
              es: '¡Estuvo riquísimo! La cuenta, por favor.',
            },
            tiles: [
              {
                id: 'sugoku',
                jp: { ruby: 'すごく', kana: 'すごく', romaji: 'sugoku' },
                role: 'adj',
                gloss: { en: 'super / very', es: 'súper / muy' },
              },
              {
                id: 'oishikatta',
                jp: { ruby: 'おいしかったです', kana: 'おいしかったです', romaji: 'oishikatta desu' },
                role: 'adj',
                gloss: { en: 'was delicious', es: 'estuvo delicioso' },
              },
              {
                id: 'okaikei',
                jp: { ruby: 'お会計[かいけい]', kana: 'おかいけい', romaji: 'okaikei', tts: 'おかいけい' },
                role: 'noun',
                gloss: { en: 'the check / bill', es: 'la cuenta' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'oishii',
                jp: { ruby: 'おいしいです', kana: 'おいしいです', romaji: 'oishii desu' },
                role: 'adj',
                gloss: { en: 'is delicious (present)', es: 'está rico (presente)' },
              },
            ],
            acceptedTileSequences: [['sugoku', 'oishikatta', 'okaikei', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Notice the past tense おいしかったです after finishing a meal — it sounds super natural and makes the chef beam!',
              es: 'Fíjate en el pasado おいしかったです al terminar de comer: suena súper natural y hace sonreír al chef.',
            },
            nextNodeId: 'n5-farewell',
          },
          {
            id: 'c4w-check-only',
            intent: {
              en: 'Ask politely for the check',
              es: 'Pedir la cuenta con cortesía',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、お会計[かいけい]を お願[ねが]いします。',
              kana: 'すみません、おかいけいを おねがいします。',
              romaji: 'Sumimasen, okaikei o onegaishimasu.',
              tts: 'すみません、おかいけいを おねがいします。',
            },
            translation: {
              en: 'Excuse me, the check please.',
              es: 'Disculpe, la cuenta por favor.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
              {
                id: 'okaikei',
                jp: { ruby: 'お会計[かいけい]', kana: 'おかいけい', romaji: 'okaikei', tts: 'おかいけい' },
                role: 'noun',
                gloss: { en: 'the check / bill', es: 'la cuenta' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'omizu',
                jp: { ruby: 'お水[みず]', kana: 'おみず', romaji: 'omizu' },
                role: 'noun',
                gloss: { en: 'water', es: 'agua' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'okaikei', 'o', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'In most casual Japanese restaurants you pay at the register near the exit rather than at the table — Yumi hands you the little slip to bring up front.',
              es: 'En la mayoría de los restaurantes de barrio en Japón pagas en la caja junto a la salida y no en la mesa; Yumi te entrega el ticket para llevarlo al pagar.',
            },
            nextNodeId: 'end-silver',
          },
        ],
      },

      'n4-meal-steady': {
        id: 'n4-meal-steady',
        stepNumber: 4,
        npcMood: 'neutral',
        stageDirection: {
          en: 'The shoyu ramen turns out deeply comforting. As you finish, Yumi walks past your table with a pitcher of cold water.',
          es: 'El ramen shoyu resulta muy reconfortante. Al terminar, Yumi pasa junto a tu mesa con una jarra de agua fría.',
        },
        npcLine: {
          ruby: '他[ほか]に ご注文[ちゅうもん]は よろしいですか。',
          kana: 'ほかに ごちゅうもんは よろしいですか。',
          romaji: 'Hoka ni go-chuumon wa yoroshii desu ka.',
          tts: 'ほかに ごちゅうもんは よろしいですか。',
        },
        npcTranslation: {
          en: 'Would you like to order anything else?',
          es: '¿Desea pedir algo más?',
        },
        prompt: {
          en: 'Wrap up smoothly with お会計 or stand up abruptly with cash?',
          es: '¿Pides la cuenta con cortesía usando お会計 o te levantas de golpe con el dinero en mano?',
        },
        choices: [
          {
            id: 'c4s-polite-check',
            intent: {
              en: 'Decline extra orders politely and ask for the check',
              es: 'Decir que no deseas nada más y pedir la cuenta con cortesía',
            },
            tone: 'polite',
            jp: {
              ruby: 'いいえ、大丈夫[だいじょうぶ]です。お会計[かいけい]を お願[ねが]いします。',
              kana: 'いいえ、だいじょうぶです。おかいけいを おねがいします。',
              romaji: 'Iie, daijoubu desu. Okaikei o onegaishimasu.',
              tts: 'いいえ、だいじょうぶです。おかいけいを おねがいします。',
            },
            translation: {
              en: 'No, I’m good. Check, please.',
              es: 'No, así está bien. La cuenta, por favor.',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ', kana: 'いいえ', romaji: 'iie' },
                role: 'expr',
                gloss: { en: 'no', es: 'no' },
              },
              {
                id: 'daijoubu',
                jp: { ruby: '大丈夫[だいじょうぶ]です', kana: 'だいじょうぶです', romaji: 'daijoubu desu' },
                role: 'expr',
                gloss: { en: 'I’m fine', es: 'así está bien' },
              },
              {
                id: 'okaikei',
                jp: { ruby: 'お会計[かいけい]', kana: 'おかいけい', romaji: 'okaikei', tts: 'おかいけい' },
                role: 'noun',
                gloss: { en: 'the check', es: 'la cuenta' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'hai',
                jp: { ruby: 'はい', kana: 'はい', romaji: 'hai' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
            ],
            acceptedTileSequences: [['iie', 'daijoubu', 'okaikei', 'o', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'A polite closing recovers the mood completely — Yumi smiles and guides you to the front counter.',
              es: 'Un cierre amable mejora el ambiente por completo; Yumi sonríe y te guía a la caja de la entrada.',
            },
            nextNodeId: 'end-silver',
          },
          {
            id: 'c4s-cash-table',
            intent: {
              en: 'Hold out a ¥1,000 bill at the table without asking for the check',
              es: 'Extender un billete de ¥1,000 en la mesa sin pedir la cuenta',
            },
            tone: 'direct',
            jp: {
              ruby: 'お金[かね]、これ どうぞ。',
              kana: 'おかね、これ どうぞ。',
              romaji: 'Okane, kore douzo.',
              tts: 'おかね、これ どうぞ。',
            },
            translation: {
              en: 'Money, here you go.',
              es: 'Dinero, aquí tiene.',
            },
            tiles: [
              {
                id: 'okane',
                jp: { ruby: 'お金[かね]', kana: 'おかね', romaji: 'okane', tts: 'おかね' },
                role: 'noun',
                gloss: { en: 'money', es: 'dinero' },
              },
              {
                id: 'kore',
                jp: { ruby: 'これ', kana: 'これ', romaji: 'kore' },
                role: 'noun',
                gloss: { en: 'this', es: 'esto' },
              },
              {
                id: 'douzo',
                jp: { ruby: 'どうぞ', kana: 'どうぞ', romaji: 'douzo' },
                role: 'expr',
                gloss: { en: 'here you go', es: 'tome' },
              },
              {
                id: 'okaikei',
                jp: { ruby: 'お会計[かいけい]', kana: 'おかいけい', romaji: 'okaikei', tts: 'おかいけい' },
                role: 'noun',
                gloss: { en: 'the check', es: 'la cuenta' },
              },
            ],
            acceptedTileSequences: [['okane', 'kore', 'douzo']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Saying お金[かね] (money) instead of お会計[かいけい] (the check) sounds blunt, and most Japanese eateries handle payment at the register by the door.',
              es: 'Decir お金[かね] ("dinero") en lugar de お会計[かいけい] ("la cuenta") suena muy seco, y en Japón casi siempre se paga en la caja cerca de la puerta.',
            },
            nextNodeId: 'end-detour',
          },
        ],
      },

      'n5-farewell': {
        id: 'n5-farewell',
        stepNumber: 5,
        npcMood: 'delighted',
        stageDirection: {
          en: 'At the wooden register by the door, Yumi rings up ¥1,200 and hands back your receipt with both hands.',
          es: 'En la caja de madera junto a la puerta, Yumi marca ¥1,200 y te entrega el recibo con ambas manos.',
        },
        npcLine: {
          ruby: 'ありがとうございます！ちょうど 千二百円[せんにひゃくえん]に なります。',
          kana: 'ありがとうございます！ちょうど せんにひゃくえんに なります。',
          romaji: 'Arigatou gozaimasu! Choudo sen-nihyaku-en ni narimasu.',
          tts: 'ありがとうございます！ちょうど せんにひゃくえんに なります。',
        },
        npcTranslation: {
          en: 'Thank you very much! That comes to 1,200 yen even.',
          es: '¡Muchas gracias! Son exactamente 1,200 yenes.',
        },
        prompt: {
          en: 'As you step toward the noren curtain, leave the ultimate Japanese dining farewell!',
          es: 'Al acercarte a la cortina de salida, ¡despídete con la frase clásica de gratitud en Japón!',
        },
        choices: [
          {
            id: 'c5-gochisou',
            intent: {
              en: 'Say ごちそうさまでした and promise to come back',
              es: 'Decir ごちそうさまでした y prometer que volverás',
            },
            tone: 'warm',
            jp: {
              ruby: 'ごちそうさまでした！また 来[き]ます。',
              kana: 'ごちそうさまでした！また きます。',
              romaji: 'Gochisousama deshita! Mata kimasu.',
              tts: 'ごちそうさまでした！また きます。',
            },
            translation: {
              en: 'Thank you for the wonderful meal! I’ll be back.',
              es: '¡Muchas gracias por la comida! Voy a volver.',
            },
            tiles: [
              {
                id: 'gochisou',
                jp: { ruby: 'ごちそうさまでした', kana: 'ごちそうさまでした', romaji: 'gochisousama deshita' },
                role: 'expr',
                gloss: { en: 'thank you for the meal', es: 'gracias por la comida' },
              },
              {
                id: 'mata',
                jp: { ruby: 'また', kana: 'また', romaji: 'mata' },
                role: 'expr',
                gloss: { en: 'again', es: 'de nuevo' },
              },
              {
                id: 'kimasu',
                jp: { ruby: '来[き]ます', kana: 'きます', romaji: 'kimasu', tts: 'きます' },
                role: 'verb',
                gloss: { en: 'will come', es: 'vendré' },
              },
              {
                id: 'itadakimasu',
                jp: { ruby: 'いただきます', kana: 'いただきます', romaji: 'itadakimasu' },
                role: 'expr',
                gloss: { en: 'before eating', es: 'antes de comer' },
              },
              {
                id: 'ikimasu',
                jp: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
                role: 'verb',
                gloss: { en: 'will go', es: 'iré' },
              },
            ],
            acceptedTileSequences: [['gochisou', 'mata', 'kimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Saying ごちそうさまでした loudly enough for the kitchen to hear is one of the warmest gestures you can make in Japan — and no tipping is needed!',
              es: 'Decir ごちそうさまでした para que también lo escuchen en la cocina es uno de los gestos más apreciados en Japón — ¡y no hace falta dejar propina!',
            },
            nextNodeId: 'end-gold',
          },
          {
            id: 'c5-arigatou',
            intent: {
              en: 'Thank her politely as you head out',
              es: 'Agradecerle con cortesía al salir',
            },
            tone: 'polite',
            jp: {
              ruby: 'とても おいしかったです、ありがとうございました！',
              kana: 'とても おいしかったです、ありがとうございました！',
              romaji: 'Totemo oishikatta desu, arigatou gozaimashita!',
            },
            translation: {
              en: 'It was very delicious, thank you!',
              es: '¡Estuvo muy rico, muchas gracias!',
            },
            tiles: [
              {
                id: 'totemo',
                jp: { ruby: 'とても', kana: 'とても', romaji: 'totemo' },
                role: 'adj',
                gloss: { en: 'very', es: 'muy' },
              },
              {
                id: 'oishikatta',
                jp: { ruby: 'おいしかったです', kana: 'おいしかったです', romaji: 'oishikatta desu' },
                role: 'adj',
                gloss: { en: 'was delicious', es: 'estuvo rico' },
              },
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとうございました', kana: 'ありがとうございました', romaji: 'arigatou gozaimashita' },
                role: 'expr',
                gloss: { en: 'thank you (completed)', es: 'muchas gracias' },
              },
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
            ],
            acceptedTileSequences: [['totemo', 'oishikatta', 'arigatou']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Past-tense ありがとうございました thanks someone for service just completed — super polite and natural.',
              es: 'Usar ありがとうございました en pasado agradece un servicio que acaba de terminar; suena muy cortés y natural.',
            },
            nextNodeId: 'end-silver',
          },
        ],
      },
    },
    endings: {
      'end-gold': {
        id: 'end-gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Kitchen Cheer & Warm Farewell',
          es: 'Saludo desde la cocina y gran despedida',
        },
        stampLabel: {
          en: 'YANAKA TEISHOKU · FAVORITE',
          es: 'TEISHOKU YANAKA · FAVORITO',
        },
        closingLine: {
          ruby: 'ありがとうございました！また 来[き]てくださいね！',
          kana: 'ありがとうございました！また きてくださいね！',
          romaji: 'Arigatou gozaimashita! Mata kite kudasai ne!',
          tts: 'ありがとうございました！また きてくださいね！',
        },
        closingTranslation: {
          en: 'Thank you so much! Please come back again!',
          es: '¡Muchísimas gracias! ¡Vuelva pronto, por favor!',
        },
        summary: {
          en: 'The chef peeks out from the kitchen to echo Yumi’s farewell as you step back into the lantern-lit shotengai, full and smiling.',
          es: 'El chef se asoma desde la cocina para sumarse a la despedida de Yumi mientras sales al shotengai iluminado, contento y bien comido.',
        },
        culturalTakeaway: {
          en: 'From 一人[ひとり]です at the door to すみません when ordering, お会計[かいけい]お願[ねが]いします for the bill, and ごちそうさまでした on exit, you just nailed the full Japanese restaurant arc.',
          es: 'Desde 一人[ひとり]です en la puerta hasta すみません al pedir, お会計[かいけい]お願[ねが]いします para la cuenta y ごちそうさまでした al salir, dominaste todo el ritual de un restaurante japonés.',
        },
        xpReward: 120,
      },
      'end-silver': {
        id: 'end-silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Satisfying Local Dinner',
          es: 'Una gran cena de barrio',
        },
        stampLabel: {
          en: 'YANAKA TEISHOKU · CLEAR',
          es: 'TEISHOKU YANAKA · LISTO',
        },
        closingLine: {
          ruby: 'ありがとうございました！お気[き]をつけて お帰[かえ]りください。',
          kana: 'ありがとうございました！おきをつけて おかえりください。',
          romaji: 'Arigatou gozaimashita! Oki o tsukete okaeri kudasai.',
          tts: 'ありがとうございました！おきをつけて おかえりください。',
        },
        closingTranslation: {
          en: 'Thank you very much! Please have a safe trip home.',
          es: '¡Muchas gracias! Que tenga un buen regreso.',
        },
        summary: {
          en: 'Great food, zero stress, and a smooth checkout at the front register. You’re ready for any neighborhood eatery in Japan.',
          es: 'Buena comida, cero estrés y un pago fluido en la caja. Ya estás listo para cualquier restaurante de barrio en Japón.',
        },
        culturalTakeaway: {
          en: 'Bonus tip: try ending your next meal with ごちそうさまでした as you walk out — locals genuinely love hearing travelers use it.',
          es: 'Dato extra: prueba cerrar tu próxima comida con ごちそうさまでした al salir; a la gente local le encanta escucharlo de los viajeros.',
        },
        xpReward: 90,
      },
      'end-detour': {
        id: 'end-detour',
        tier: 'detour',
        npcMood: 'warm',
        title: {
          en: 'Restaurant Etiquette Reset',
          es: 'Lección de etiqueta en restaurantes',
        },
        stampLabel: {
          en: 'DINING · ETIQUETTE TIP',
          es: 'RESTAURANTE · DATO CLAVE',
        },
        closingLine: {
          ruby: 'お会計[かいけい]は 入口[いりぐち]の レジで お願[ねが]いしますね。ありがとうございました！',
          kana: 'おかいけいは いりぐちの レジで おねがいしますね。ありがとうございました！',
          romaji: 'Okaikei wa iriguchi no reji de onegaishimasu ne. Arigatou gozaimashita!',
          tts: 'おかいけいは いりぐちの レジで おねがいしますね。ありがとうございました！',
        },
        closingTranslation: {
          en: 'Please take care of the check at the register by the entrance. Thank you very much!',
          es: 'La cuenta se paga en la caja de la entrada, por favor. ¡Muchas gracias!',
        },
        summary: {
          en: 'Yumi gently guides you to the entrance register with a reassuring smile, leaving you with two practical restaurant habits for the rest of your trip.',
          es: 'Yumi te guía con amabilidad hasta la caja de la entrada, dejándote dos hábitos súper prácticos para el resto de tu viaje.',
        },
        culturalTakeaway: {
          en: 'Two golden rules for Japanese restaurants: call staff with すみません (never ねえ), and ask お会計[かいけい]お願[ねが]いします before paying at the front register — no tipping!',
          es: 'Dos reglas de oro en restaurantes de Japón: llama al personal con すみません (nunca ねえ) y di お会計[かいけい]お願[ねが]いします antes de pagar en la caja de la entrada, ¡y sin propina!',
        },
        xpReward: 70,
      },
    },
    keyPhrases: [
      {
        id: 'kp-rest-hitori',
        jp: {
          ruby: '一人[ひとり]です。',
          kana: 'ひとりです。',
          romaji: 'Hitori desu.',
          tts: 'ひとりです。',
        },
        meaning: {
          en: 'One person (party of one).',
          es: 'Una persona.',
        },
        note: {
          en: 'Use 二人[ふたり]です (futari desu) for two people, 三人[さんにん]です (sannin desu) for three.',
          es: 'Usa 二人[ふたり]です (futari desu) para dos personas y 三人[さんにん]です (sannin desu) para tres.',
        },
      },
      {
        id: 'kp-rest-karai',
        jp: {
          ruby: '辛[から]いのは ちょっと…',
          kana: 'からいのは ちょっと…',
          romaji: 'Karai no wa chotto...',
          tts: 'からいのは ちょっと…',
        },
        meaning: {
          en: 'Spicy food is a bit much for me…',
          es: 'Lo picante no es lo mío…',
        },
        note: {
          en: 'Soft Japanese way to decline an ingredient or flavor without sounding harsh.',
          es: 'Forma suave y muy japonesa de rechazar un sabor o ingrediente sin sonar cortante.',
        },
      },
      {
        id: 'kp-rest-okaikei',
        jp: {
          ruby: 'すみません、お会計[かいけい] お願[ねが]いします。',
          kana: 'すみません、おかいけい おねがいします。',
          romaji: 'Sumimasen, okaikei onegaishimasu.',
          tts: 'すみません、おかいけい おねがいします。',
        },
        meaning: {
          en: 'Excuse me, check please.',
          es: 'Disculpe, la cuenta por favor.',
        },
        note: {
          en: 'The standard phrase to wrap up any sit-down meal in Japan.',
          es: 'La frase estándar para pedir la cuenta en cualquier restaurante en Japón.',
        },
      },
      {
        id: 'kp-rest-gochisou',
        jp: {
          ruby: 'ごちそうさまでした！',
          kana: 'ごちそうさまでした！',
          romaji: 'Gochisousama deshita!',
        },
        meaning: {
          en: 'Thank you for the wonderful meal!',
          es: '¡Muchas gracias por la comida!',
        },
        note: {
          en: 'Say it when leaving the table or exiting the restaurant.',
          es: 'Dilo al levantarte de la mesa o al cruzar la puerta de salida.',
        },
      },
    ],
  },

  // =========================================================================
  // SCENARIO 8 — Lantern-Lit Izakaya Counter (Order 8 · Nuanced)
  // =========================================================================
  {
    id: 'izakaya-counter-chat',
    order: 8,
    category: 'food',
    difficulty: 'nuanced',
    title: {
      en: 'Lantern-Lit Izakaya Counter',
      es: 'Barra de izakaya bajo los faroles',
    },
    titleJp: {
      ruby: '赤提灯[あかちょうちん]の カウンター席[せき]',
      kana: 'あかちょうちんの カウンターせき',
      romaji: 'Akachouchin no kauntaa-seki',
      tts: 'あかちょうちんの カウンターせき',
    },
    tagline: {
      en: 'Order your first drink, navigate the mystery お通し dish, and raise a warm 乾杯 at a Tokyo yakitori counter.',
      es: 'Pide tu primera bebida, entiende el misterioso お通し y brinda con un cálido 乾杯 en una barra de yakitori en Tokio.',
    },
    location: {
      en: 'Yakitori Izakaya · Omoide Yokochō',
      es: 'Izakaya de yakitori · Omoide Yokochō',
    },
    timeOfDay: {
      en: 'Night · 9:00 PM',
      es: 'Noche · 9:00 PM',
    },
    backgroundUrl: 'art/scene-izakaya-counter.jpg',
    npc: {
      name: 'Taishō Ken',
      nameJp: {
        ruby: '大将[たいしょう]・健[けん]',
        kana: 'たいしょう・けん',
        romaji: 'Taishou Ken',
        tts: 'たいしょう けん',
      },
      role: {
        en: 'Jovial Izakaya Master',
        es: 'Maestro de izakaya',
      },
      voice: 'male',
      avatarEmoji: '🏮',
      accentColor: '#b45309',
    },
    startNodeId: 'n1',
    nodes: {
      n1: {
        id: 'n1',
        stepNumber: 1,
        npcMood: 'warm',
        stageDirection: {
          en: 'Bincho charcoal crackles behind the cedar counter as skewers sizzle. Taishō Ken slides a steaming hot towel your way with a hearty grin.',
          es: 'El carbón bincho chisporrotea detrás de la barra de cedro mientras se asan las brochetas. El maestro Ken te acerca una toallita caliente con una gran sonrisa.',
        },
        npcLine: {
          ruby: 'いらっしゃい！まずは お飲[の]み物[もの]、何[なに]に する？',
          kana: 'いらっしゃい！まずは おのみもの、なにに する？',
          romaji: 'Irasshai! Mazu wa onomimono, nani ni suru?',
          tts: 'いらっしゃい！まずは おのみもの、なにに する？',
        },
        npcTranslation: {
          en: 'Welcome! First things first — what’ll you have to drink?',
          es: '¡Bienvenido! Para empezar, ¿qué vas a tomar?',
        },
        prompt: {
          en: 'At an izakaya, ordering your first drink kicks off the whole evening.',
          es: 'En un izakaya, pedir tu primera bebida da inicio a toda la noche.',
        },
        choices: [
          {
            id: 'c1-nama',
            intent: {
              en: 'Order a draft beer like an izakaya regular ("for starters, draft beer!")',
              es: 'Pedir una cerveza de barril como un habitué ("para empezar, ¡cerveza!")',
            },
            tone: 'warm',
            jp: {
              ruby: 'とりあえず 生[なま]ビール お願[ねが]いします！',
              kana: 'とりあえず なまビール おねがいします！',
              romaji: 'Toriaezu nama biiru onegaishimasu!',
              tts: 'とりあえず なまビール おねがいします！',
            },
            translation: {
              en: 'A draft beer to start, please!',
              es: '¡Para empezar, una cerveza de barril por favor!',
            },
            tiles: [
              {
                id: 'toriaezu',
                jp: { ruby: 'とりあえず', kana: 'とりあえず', romaji: 'toriaezu' },
                role: 'expr',
                gloss: { en: 'for starters / first off', es: 'para empezar' },
              },
              {
                id: 'nama',
                jp: { ruby: '生[なま]ビール', kana: 'なまビール', romaji: 'nama biiru', tts: 'なまビール' },
                role: 'noun',
                gloss: { en: 'draft beer', es: 'cerveza de barril' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'omizu',
                jp: { ruby: 'お水[みず]', kana: 'おみず', romaji: 'omizu' },
                role: 'noun',
                gloss: { en: 'water', es: 'agua' },
              },
              {
                id: 'daijoubu',
                jp: { ruby: '大丈夫[だいじょうぶ]です', kana: 'だいじょうぶです', romaji: 'daijoubu desu' },
                role: 'expr',
                gloss: { en: 'no thanks', es: 'no, gracias' },
              },
            ],
            acceptedTileSequences: [['toriaezu', 'nama', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'とりあえず生[なま]ビール! ("Draft beer to start!") is Japan’s most famous izakaya opener — saying it immediately makes you sound right at home.',
              es: 'とりあえず生[なま]ビール ("¡Cerveza de barril para empezar!") es la frase más icónica de los izakaya en Japón; decirla te hace sonar como en casa.',
            },
            nextNodeId: 'n2-otoshi',
          },
          {
            id: 'c1-oolong',
            intent: {
              en: 'Order a chilled oolong tea (great non-alcoholic izakaya move)',
              es: 'Pedir un té oolong frío (gran opción sin alcohol en un izakaya)',
            },
            tone: 'polite',
            jp: {
              ruby: 'ウーロン茶[ちゃ]を 一杯[いっぱい] お願[ねが]いします。',
              kana: 'ウーロンちゃを いっぱい おねがいします。',
              romaji: 'Uuroncha o ippai onegaishimasu.',
              tts: 'ウーロンちゃを いっぱい おねがいします。',
            },
            translation: {
              en: 'One glass of oolong tea, please.',
              es: 'Un vaso de té oolong, por favor.',
            },
            tiles: [
              {
                id: 'uuroncha',
                jp: { ruby: 'ウーロン茶[ちゃ]', kana: 'ウーロンちゃ', romaji: 'uuroncha', tts: 'ウーロンちゃ' },
                role: 'noun',
                gloss: { en: 'oolong tea', es: 'té oolong' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula objeto' },
              },
              {
                id: 'ippai',
                jp: { ruby: '一杯[いっぱい]', kana: 'いっぱい', romaji: 'ippai', tts: 'いっぱい' },
                role: 'noun',
                gloss: { en: 'one glass/cup', es: 'un vaso' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'ippon',
                jp: { ruby: '一本[いっぽん]', kana: 'いっぽん', romaji: 'ippon', tts: 'いっぽん' },
                role: 'noun',
                gloss: { en: 'one bottle/skewer', es: 'una botella/brocheta' },
              },
            ],
            acceptedTileSequences: [['uuroncha', 'o', 'ippai', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Don’t drink alcohol? Zero problem! Ordering ウーロン茶[ちゃ] (oolong tea) or ジンジャーエール (ginger ale) is totally normal and respected at any izakaya.',
              es: '¿No tomas alcohol? ¡Cero problema! Pedir ウーロン茶[ちゃ] (té oolong) o ジンジャーエール (ginger ale) es súper normal y bien visto en cualquier izakaya.',
            },
            nextNodeId: 'n2-otoshi',
          },
          {
            id: 'c1-water',
            intent: {
              en: 'Ask for only free tap water',
              es: 'Pedir únicamente agua gratis',
            },
            tone: 'direct',
            jp: {
              ruby: 'お水[みず]だけで いいです。',
              kana: 'おみずだけで いいです。',
              romaji: 'Omizu dake de ii desu.',
              tts: 'おみずだけで いいです。',
            },
            translation: {
              en: 'Just water is fine.',
              es: 'Solo agua está bien.',
            },
            tiles: [
              {
                id: 'omizu',
                jp: { ruby: 'お水[みず]', kana: 'おみず', romaji: 'omizu' },
                role: 'noun',
                gloss: { en: 'water', es: 'agua' },
              },
              {
                id: 'dake',
                jp: { ruby: 'だけ', kana: 'だけ', romaji: 'dake' },
                role: 'particle',
                gloss: { en: 'only / just', es: 'solo / únicamente' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'with', es: 'con' },
              },
              {
                id: 'iidesu',
                jp: { ruby: 'いいです', kana: 'いいです', romaji: 'ii desu' },
                role: 'adj',
                gloss: { en: 'is fine', es: 'está bien' },
              },
              {
                id: 'uuroncha',
                jp: { ruby: 'ウーロン茶[ちゃ]', kana: 'ウーロンちゃ', romaji: 'uuroncha', tts: 'ウーロンちゃ' },
                role: 'noun',
                gloss: { en: 'oolong tea', es: 'té oolong' },
              },
            ],
            acceptedTileSequences: [['omizu', 'dake', 'de', 'iidesu']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Unlike regular restaurants, izakaya are drinking pubs with a one-drink norm — ordering even a soft drink or oolong tea is expected.',
              es: 'A diferencia de un restaurante común, los izakaya son tabernas con la costumbre de pedir al menos una bebida paga (aunque sea un té o una bebida sin alcohol).',
            },
            nextNodeId: 'n2-cautious',
          },
        ],
      },

      'n2-otoshi': {
        id: 'n2-otoshi',
        stepNumber: 2,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Ken sets down your frosty glass along with a tiny glazed dish of sesame-tossed burdock root you didn’t explicitly order.',
          es: 'Ken apoya tu vaso bien helado junto a un platito de cerámica con raíz de bardana al sésamo que no pediste.',
        },
        npcLine: {
          ruby: 'はい、お待[ま]たせ！これ、きょうの お通[とお]しね。焼[や]き鳥[とり]と 枝豆[えだまめ]、どう？',
          kana: 'はい、おまたせ！これ、きょうの おとおしね。やきとりと えだまめ、どう？',
          romaji: 'Hai, omatase! Kore, kyou no otooshi ne. Yakitori to edamame, dou?',
          tts: 'はい、おまたせ！これ、きょうの おとおしね。やきとりと えだまめ、どう？',
        },
        npcTranslation: {
          en: 'Here you go! This is today’s otoshi appetizer. How about some yakitori and edamame?',
          es: '¡Aquí tienes! Este es el otoshi de hoy. ¿Qué tal unas brochetas de yakitori y edamame?',
        },
        prompt: {
          en: 'Order yakitori & edamame with enthusiasm, or question the surprise little dish?',
          es: '¿Pides yakitori y edamame con entusiasmo, o preguntas por el platito sorpresa?',
        },
        choices: [
          {
            id: 'c2-yakitori-combo',
            intent: {
              en: 'Admire the otoshi and order assorted yakitori + edamame',
              es: 'Elogiar el otoshi y pedir surtido de yakitori con edamame',
            },
            tone: 'warm',
            jp: {
              ruby: 'おいしそう！焼[や]き鳥[とり]の 盛[も]り合[あ]わせと 枝豆[えだまめ]を お願[ねが]いします。',
              kana: 'おいしそう！やきとりの もりあわせと えだまめを おねがいします。',
              romaji: 'Oishisou! Yakitori no moriawase to edamame o onegaishimasu.',
              tts: 'おいしそう！やきとりの もりあわせと えだまめを おねがいします。',
            },
            translation: {
              en: 'Looks delicious! An assorted yakitori platter and edamame, please.',
              es: '¡Qué pinta tiene! Un surtido de yakitori y edamame, por favor.',
            },
            tiles: [
              {
                id: 'oishisou',
                jp: { ruby: 'おいしそう', kana: 'おいしそう', romaji: 'oishisou' },
                role: 'adj',
                gloss: { en: 'looks delicious', es: 'se ve delicioso' },
              },
              {
                id: 'yakitori',
                jp: { ruby: '焼[や]き鳥[とり]の 盛[も]り合[あ]わせ', kana: 'やきとりの もりあわせ', romaji: 'yakitori no moriawase', tts: 'やきとりの もりあわせ' },
                role: 'noun',
                gloss: { en: 'assorted yakitori', es: 'surtido de yakitori' },
              },
              {
                id: 'to',
                jp: { ruby: 'と', kana: 'と', romaji: 'to' },
                role: 'particle',
                gloss: { en: 'and', es: 'y' },
              },
              {
                id: 'edamame',
                jp: { ruby: '枝豆[えだまめ]を', kana: 'えだまめを', romaji: 'edamame o', tts: 'えだまめを' },
                role: 'noun',
                gloss: { en: 'edamame (object)', es: 'edamame' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'oishikatta',
                jp: { ruby: 'おいしかった', kana: 'おいしかった', romaji: 'oishikatta' },
                role: 'adj',
                gloss: { en: 'was delicious', es: 'estuvo delicioso' },
              },
            ],
            acceptedTileSequences: [['oishisou', 'yakitori', 'to', 'edamame', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: '盛[も]り合[あ]わせ (moriawase = chef’s assortment) is an izakaya cheat code — you get the master’s best skewers without decoding every cut.',
              es: '盛[も]り合[あ]わせ (surtido del chef) es el mejor truco en un izakaya: pruebas las mejores brochetas del maestro sin tener que descifrar cada corte.',
            },
            nextNodeId: 'n3-kanpai',
          },
          {
            id: 'c2-negima',
            intent: {
              en: 'Order edamame and two negima (chicken & scallion) skewers',
              es: 'Pedir edamame y dos brochetas negima (pollo y cebollín)',
            },
            tone: 'polite',
            jp: {
              ruby: '枝豆[えだまめ]と、ねぎまを 二本[にほん] お願[ねが]いします。',
              kana: 'えだまめと、ねぎまを にほん おねがいします。',
              romaji: 'Edamame to, negima o nihon onegaishimasu.',
              tts: 'えだまめと、ねぎまを にほん おねがいします。',
            },
            translation: {
              en: 'Edamame and two negima skewers, please.',
              es: 'Edamame y dos brochetas negima, por favor.',
            },
            tiles: [
              {
                id: 'edamame',
                jp: { ruby: '枝豆[えだまめ]と', kana: 'えだまめと', romaji: 'edamame to', tts: 'えだまめと' },
                role: 'noun',
                gloss: { en: 'edamame and', es: 'edamame y' },
              },
              {
                id: 'negima',
                jp: { ruby: 'ねぎまを', kana: 'ねぎまを', romaji: 'negima o' },
                role: 'noun',
                gloss: { en: 'chicken-scallion skewer', es: 'brocheta negima' },
              },
              {
                id: 'nihon',
                jp: { ruby: '二本[にほん]', kana: 'にほん', romaji: 'nihon', tts: 'にほん' },
                role: 'noun',
                gloss: { en: 'two skewers', es: 'dos brochetas' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'nimai',
                jp: { ruby: '二枚[にまい]', kana: 'にまい', romaji: 'nimai', tts: 'にまい' },
                role: 'noun',
                gloss: { en: 'two flat items', es: 'dos objetos planos' },
              },
            ],
            acceptedTileSequences: [['edamame', 'negima', 'nihon', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Yakitori skewers use the long-object counter 本[ほん] (hon): 一本[いっぽん] (ippon), 二本[にほん] (nihon), 三本[さんぼん] (sanbon)!',
              es: 'Las brochetas de yakitori usan el contador de objetos alargados 本[ほん] (hon): 一本[いっぽん] (ippon), 二本[にほん] (nihon), 三本[さんぼん] (sanbon).',
            },
            nextNodeId: 'n3-kanpai',
          },
          {
            id: 'c2-question-otoshi',
            intent: {
              en: 'Politely point out that you didn’t order the small dish',
              es: 'Señalar con cortesía que no pediste ese platito',
            },
            tone: 'direct',
            jp: {
              ruby: 'すみません、これは 注文[ちゅうもん]していません。',
              kana: 'すみません、これは ちゅうもんしていません。',
              romaji: 'Sumimasen, kore wa chuumon shite imasen.',
              tts: 'すみません、これは ちゅうもんしていません。',
            },
            translation: {
              en: 'Excuse me, I didn’t order this.',
              es: 'Disculpe, yo no pedí esto.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
              {
                id: 'kore',
                jp: { ruby: 'これ', kana: 'これ', romaji: 'kore' },
                role: 'noun',
                gloss: { en: 'this', es: 'esto' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula tema' },
              },
              {
                id: 'chuumon',
                jp: { ruby: '注文[ちゅうもん]していません', kana: 'ちゅうもんしていません', romaji: 'chuumon shite imasen' },
                role: 'verb',
                gloss: { en: 'haven’t ordered', es: 'no pedí' },
              },
              {
                id: 'chuumonshimasu',
                jp: { ruby: '注文[ちゅうもん]します', kana: 'ちゅうもんします', romaji: 'chuumon shimasu' },
                role: 'verb',
                gloss: { en: 'will order', es: 'voy a pedir' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'kore', 'wa', 'chuumon']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Super common traveler moment! Almost every first-timer is surprised by お通[とお]し (otooshi) — Ken will gladly explain what it is.',
              es: '¡Momento clásico de primer viaje! Casi todos se sorprenden con el お通[とお]し (otooshi); Ken te explicará con gusto de qué se trata.',
            },
            nextNodeId: 'n3-otoshi-explain',
          },
        ],
      },

      'n2-cautious': {
        id: 'n2-cautious',
        stepNumber: 2,
        npcMood: 'curious',
        stageDirection: {
          en: 'Ken leans across the cedar counter with a good-natured chuckle and sets down a small glazed appetizer plate.',
          es: 'Ken se apoya en la barra de cedro con una risa buena onda y coloca un platito pequeño de entrada.',
        },
        npcLine: {
          ruby: 'うちは 居酒屋[いざかや]だからね、ソフトドリンクでも 一杯[いっぱい] 頼[たの]んでくれると うれしいな！これ、お通[とお]しだよ。',
          kana: 'うちは いざかやだからね、ソフトドリンクでも いっぱい たのんでくれると うれしいな！これ、おとおしだよ。',
          romaji: 'Uchi wa izakaya dakara ne, sofutodorinku demo ippai tanonde kureru to ureshii na! Kore, otooshi da yo.',
          tts: 'うちは いざかやだからね、ソフトドリンクでも いっぱい たのんでくれると うれしいな！これ、おとおしだよ。',
        },
        npcTranslation: {
          en: 'Since we’re an izakaya, we’d love it if you ordered at least one drink — even a soft drink! And here’s your otoshi.',
          es: 'Como somos un izakaya, nos encantaría que pidas al menos una bebida, ¡aunque sea sin alcohol! Y aquí tienes el otoshi.',
        },
        prompt: {
          en: 'Course-correct smoothly with an oolong tea + yakitori, or ask about the mystery dish?',
          es: '¿Corriges el rumbo pidiendo té oolong con yakitori, o preguntas por el platito sorpresa?',
        },
        choices: [
          {
            id: 'c2c-recover',
            intent: {
              en: 'Apologize warmly and order oolong tea plus yakitori',
              es: 'Disculparte con una sonrisa y pedir té oolong y yakitori',
            },
            tone: 'warm',
            jp: {
              ruby: 'すみません！じゃあ、ウーロン茶[ちゃ]と 焼[や]き鳥[とり]を お願[ねが]いします。',
              kana: 'すみません！じゃあ、ウーロンちゃと やきとりを おねがいします。',
              romaji: 'Sumimasen! Jaa, uuroncha to yakitori o onegaishimasu.',
              tts: 'すみません！じゃあ、ウーロンちゃと やきとりを おねがいします。',
            },
            translation: {
              en: 'Sorry! Then oolong tea and yakitori, please.',
              es: '¡Disculpe! Entonces té oolong y yakitori, por favor.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'sorry / excuse me', es: 'disculpe' },
              },
              {
                id: 'jaa',
                jp: { ruby: 'じゃあ', kana: 'じゃあ', romaji: 'jaa' },
                role: 'expr',
                gloss: { en: 'well then', es: 'entonces' },
              },
              {
                id: 'uuroncha',
                jp: { ruby: 'ウーロン茶[ちゃ]と', kana: 'ウーロンちゃと', romaji: 'uuroncha to', tts: 'ウーロンちゃと' },
                role: 'noun',
                gloss: { en: 'oolong tea and', es: 'té oolong y' },
              },
              {
                id: 'yakitori',
                jp: { ruby: '焼[や]き鳥[とり]を', kana: 'やきとりを', romaji: 'yakitori o', tts: 'やきとりを' },
                role: 'noun',
                gloss: { en: 'yakitori (object)', es: 'yakitori' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'omizu',
                jp: { ruby: 'お水[みず]を', kana: 'おみずを', romaji: 'omizu o' },
                role: 'noun',
                gloss: { en: 'water', es: 'agua' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'jaa', 'uuroncha', 'yakitori', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Rolling gracefully with local house rules earns immediate respect at counter-style Tokyo izakaya!',
              es: 'Adaptarse con buena onda a las reglas del lugar te gana respeto inmediato en cualquier barra de Tokio.',
            },
            nextNodeId: 'n3-kanpai',
          },
          {
            id: 'c2c-question',
            intent: {
              en: 'Ask confusedly why there’s a dish you didn’t order',
              es: 'Preguntar confundido por qué trajeron un plato que no pediste',
            },
            tone: 'direct',
            jp: {
              ruby: 'すみません、これは 頼[たの]んでいません。',
              kana: 'すみません、これは たのんでいません。',
              romaji: 'Sumimasen, kore wa tanonde imasen.',
              tts: 'すみません、これは たのんでいません。',
            },
            translation: {
              en: 'Excuse me, I didn’t ask for this.',
              es: 'Disculpe, yo no pedí esto.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません', kana: 'すみません', romaji: 'sumimasen' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
              {
                id: 'kore',
                jp: { ruby: 'これ', kana: 'これ', romaji: 'kore' },
                role: 'noun',
                gloss: { en: 'this', es: 'esto' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula tema' },
              },
              {
                id: 'tanondeimasen',
                jp: { ruby: '頼[たの]んでいません', kana: 'たのんでいません', romaji: 'tanonde imasen' },
                role: 'verb',
                gloss: { en: 'didn’t order', es: 'no pedí' },
              },
              {
                id: 'tabemasu',
                jp: { ruby: '食[た]べます', kana: 'たべます', romaji: 'tabemasu' },
                role: 'verb',
                gloss: { en: 'will eat', es: 'como' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'kore', 'wa', 'tanondeimasen']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Asking honestly is much better than silently worrying about the bill — Ken is happy to demystify izakaya customs.',
              es: 'Preguntar con franqueza es mucho mejor que quedarse preocupado por la cuenta; Ken disfruta explicar las costumbres del izakaya.',
            },
            nextNodeId: 'n3-otoshi-explain',
          },
        ],
      },

      'n3-kanpai': {
        id: 'n3-kanpai',
        stepNumber: 3,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Skewers hiss over white-hot embers. Ken raises a small glass alongside two smiling regulars at the counter.',
          es: 'Las brochetas chisporrotean sobre las brasas. Ken levanta un vasito junto a dos clientes habituales que sonríen en la barra.',
        },
        npcLine: {
          ruby: 'さあ、旅[たび]の 思[おも]い出[で]に 乾杯[かんぱい]しよう！日本[にほん]で 何[なに]が いちばん 楽[たの]しい？',
          kana: 'さあ、たびの おもいでに かんぱいしよう！にほんで なにが いちばん たのしい？',
          romaji: 'Saa, tabi no omoide ni kanpai shiyou! Nihon de nani ga ichiban tanoshii?',
          tts: 'さあ、たびの おもいでに かんぱいしよう！にほんで なにが いちばん たのしい？',
        },
        npcTranslation: {
          en: 'Come on, let’s toast to your trip memories! What are you enjoying most in Japan?',
          es: '¡Vamos, brindemos por los recuerdos de tu viaje! ¿Qué es lo que más estás disfrutando de Japón?',
        },
        prompt: {
          en: 'Raise your glass for 乾杯! and tell Ken what you love about Japan.',
          es: '¡Levanta tu vaso para brindar con 乾杯! y cuéntale a Ken qué te encanta de Japón.',
        },
        choices: [
          {
            id: 'c3k-food-people',
            intent: {
              en: 'Cheer 乾杯! and say the food is delicious and everyone is so kind',
              es: 'Brindar con 乾杯! y decir que la comida es riquísima y la gente súper amable',
            },
            tone: 'warm',
            jp: {
              ruby: '乾杯[かんぱい]！ごはんも おいしいし、人[ひと]が みんな やさしいです。',
              kana: 'かんぱい！ごはんも おいしいし、ひとが みんな やさしいです。',
              romaji: 'Kanpai! Gohan mo oishii shi, hito ga minna yasashii desu.',
              tts: 'かんぱい！ごはんも おいしいし、ひとが みんな やさしいです。',
            },
            translation: {
              en: 'Cheers! The food is delicious, and everyone is so kind.',
              es: '¡Salud! La comida es riquísima y toda la gente es súper amable.',
            },
            tiles: [
              {
                id: 'kanpai',
                jp: { ruby: '乾杯[かんぱい]', kana: 'かんぱい', romaji: 'kanpai', tts: 'かんぱい' },
                role: 'expr',
                gloss: { en: 'cheers!', es: '¡salud!' },
              },
              {
                id: 'gohanmo',
                jp: { ruby: 'ごはんも', kana: 'ごはんも', romaji: 'gohan mo' },
                role: 'noun',
                gloss: { en: 'the food too', es: 'la comida también' },
              },
              {
                id: 'oishiishi',
                jp: { ruby: 'おいしいし', kana: 'おいしいし', romaji: 'oishii shi' },
                role: 'adj',
                gloss: { en: 'is delicious, and…', es: 'es rica, y además…' },
              },
              {
                id: 'hitoga',
                jp: { ruby: '人[ひと]が みんな', kana: 'ひとが みんな', romaji: 'hito ga minna', tts: 'ひとが みんな' },
                role: 'noun',
                gloss: { en: 'everyone', es: 'toda la gente' },
              },
              {
                id: 'yasashii',
                jp: { ruby: 'やさしいです', kana: 'やさしいです', romaji: 'yasashii desu' },
                role: 'adj',
                gloss: { en: 'is kind', es: 'es amable' },
              },
              {
                id: 'karai',
                jp: { ruby: '辛[から]いです', kana: 'からいです', romaji: 'karai desu', tts: 'からいです' },
                role: 'adj',
                gloss: { en: 'is spicy', es: 'es picante' },
              },
            ],
            acceptedTileSequences: [['kanpai', 'gohanmo', 'oishiishi', 'hitoga', 'yasashii']],
            rapportDelta: 2,
            culturalNote: {
              en: 'The ～し pattern lists reasons warmly ("the food is great, and people are kind too!") — it sounds effortlessly natural in counter chats.',
              es: 'La estructura ～し encadena razones con calidez ("la comida es rica y además la gente es amable"); suena súper natural charlando en una barra.',
            },
            nextNodeId: 'n4-master-story',
          },
          {
            id: 'c3k-night-walks',
            intent: {
              en: 'Clink glasses and share that you love strolling Tokyo at night',
              es: 'Chocar vasos y contar que te encanta caminar por Tokio de noche',
            },
            tone: 'polite',
            jp: {
              ruby: '乾杯[かんぱい]！夜[よる]の 東京[とうきょう]を 歩[ある]くのが 好[す]きです。',
              kana: 'かんぱい！よるの とうきょうを あるくのが すきです。',
              romaji: 'Kanpai! Yoru no Toukyou o aruku no ga suki desu.',
              tts: 'かんぱい！よるの とうきょうを あるくのが すきです。',
            },
            translation: {
              en: 'Cheers! I love walking through Tokyo at night.',
              es: '¡Salud! Me encanta caminar por Tokio de noche.',
            },
            tiles: [
              {
                id: 'kanpai',
                jp: { ruby: '乾杯[かんぱい]', kana: 'かんぱい', romaji: 'kanpai', tts: 'かんぱい' },
                role: 'expr',
                gloss: { en: 'cheers!', es: '¡salud!' },
              },
              {
                id: 'yoruno',
                jp: { ruby: '夜[よる]の', kana: 'よるの', romaji: 'yoru no' },
                role: 'time',
                gloss: { en: 'nighttime', es: 'de noche' },
              },
              {
                id: 'toukyou',
                jp: { ruby: '東京[とうきょう]を', kana: 'とうきょうを', romaji: 'Toukyou o', tts: 'とうきょうを' },
                role: 'noun',
                gloss: { en: 'through Tokyo', es: 'por Tokio' },
              },
              {
                id: 'arukunoga',
                jp: { ruby: '歩[ある]くのが', kana: 'あるくのが', romaji: 'aruku no ga' },
                role: 'verb',
                gloss: { en: 'walking (nominalized)', es: 'el caminar' },
              },
              {
                id: 'sukidesu',
                jp: { ruby: '好[す]きです', kana: 'すきです', romaji: 'suki desu' },
                role: 'adj',
                gloss: { en: 'I like / love', es: 'me gusta' },
              },
              {
                id: 'asano',
                jp: { ruby: '朝[あさ]の', kana: 'あさの', romaji: 'asa no' },
                role: 'time',
                gloss: { en: 'morning', es: 'de la mañana' },
              },
            ],
            acceptedTileSequences: [['kanpai', 'yoruno', 'toukyou', 'arukunoga', 'sukidesu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Adding のが after a dictionary-form verb turns an action into a noun ("walking") so you can pair it with 好[す]きです!',
              es: 'Agregar のが después de un verbo en forma diccionario lo convierte en sustantivo ("el caminar") para poder combinarlo con 好[す]きです.',
            },
            nextNodeId: 'n4-counter-wrap',
          },
        ],
      },

      'n3-otoshi-explain': {
        id: 'n3-otoshi-explain',
        stepNumber: 3,
        npcMood: 'warm',
        stageDirection: {
          en: 'Ken laughs gently — he’s answered this exact question for travelers a hundred times — and points warmly at the tiny glazed dish.',
          es: 'Ken ríe con simpatía —ya respondió esa misma pregunta a cientos de viajeros— y señala el platito con calidez.',
        },
        npcLine: {
          ruby: 'ああ、これね！「お通[とお]し」って いって、日本[にほん]の 居酒屋[いざかや]の テーブルチャージみたいな ものなんだよ。',
          kana: 'ああ、これね！「おとおし」って いって、にほんの いざかやの テーブルチャージみたいな ものなんだよ。',
          romaji: 'Aa, kore ne! "Otooshi" tte itte, Nihon no izakaya no teeburu chaaji mitai na mono nan da yo.',
          tts: 'ああ、これね！「おとおし」って いって、にほんの いざかやの テーブルチャージみたいな ものなんだよ。',
        },
        npcTranslation: {
          en: 'Oh, this! It’s called "otoshi" — it’s like a Japanese izakaya table charge that comes with a small house snack.',
          es: '¡Ah, esto! Se llama "otoshi" y es como el servicio de mesa en los izakaya de Japón: viene con un pequeño bocado de la casa.',
        },
        prompt: {
          en: 'Now it all makes sense! Laugh warmly and order skewers, or respond stiffly?',
          es: '¡Ahora todo cierra! ¿Te ríes aliviado y pides brochetas, o respondes demasiado formal y rígido?',
        },
        choices: [
          {
            id: 'c3o-warm-learn',
            intent: {
              en: 'Smile with relief, thank him for teaching you, and order yakitori',
              es: 'Sonreír aliviado, agradecer la explicación y pedir yakitori',
            },
            tone: 'warm',
            jp: {
              ruby: 'そうなんですね！勉強[べんきょう]に なりました。焼[や]き鳥[とり]も お願[ねが]いします。',
              kana: 'そうなんですね！べんきょうに なりました。やきとりも おねがいします。',
              romaji: 'Sou nan desu ne! Benkyou ni narimashita. Yakitori mo onegaishimasu.',
              tts: 'そうなんですね！べんきょうに なりました。やきとりも おねがいします。',
            },
            translation: {
              en: 'Oh, I see! I learned something new. Yakitori too, please.',
              es: '¡Ah, ya entiendo! Aprendí algo nuevo. También yakitori, por favor.',
            },
            tiles: [
              {
                id: 'sounandesune',
                jp: { ruby: 'そうなんですね', kana: 'そうなんですね', romaji: 'sou nan desu ne' },
                role: 'expr',
                gloss: { en: 'oh, is that so!', es: '¡ah, ya veo!' },
              },
              {
                id: 'benkyou',
                jp: { ruby: '勉強[べんきょう]に なりました', kana: 'べんきょうに なりました', romaji: 'benkyou ni narimashita' },
                role: 'expr',
                gloss: { en: 'that was educational', es: 'aprendí algo nuevo' },
              },
              {
                id: 'yakitorimo',
                jp: { ruby: '焼[や]き鳥[とり]も', kana: 'やきとりも', romaji: 'yakitori mo', tts: 'やきとりも' },
                role: 'noun',
                gloss: { en: 'yakitori too', es: 'yakitori también' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'irimasen',
                jp: { ruby: '要[い]りません', kana: 'いりません', romaji: 'irimasen' },
                role: 'verb',
                gloss: { en: 'don’t need', es: 'no necesito' },
              },
            ],
            acceptedTileSequences: [['sounandesune', 'benkyou', 'yakitorimo', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: '勉強[べんきょう]になりました ("That taught me something!") is a disarmingly charming Japanese phrase whenever someone explains local culture.',
              es: '勉強[べんきょう]になりました ("¡Qué buen aprendizaje!") es una frase japonesa encantadora cuando alguien te explica una costumbre local.',
            },
            nextNodeId: 'n4-counter-wrap',
          },
          {
            id: 'c3o-stiff',
            intent: {
              en: 'Reply with ultra-stiff textbook keigo and stick to just edamame',
              es: 'Responder con un lenguaje hiperformal de oficina y pedir solo edamame',
            },
            tone: 'polite',
            jp: {
              ruby: '承知[しょうち]いたしました。では、枝豆[えだまめ]だけ お願[ねが]いいたします。',
              kana: 'しょうちいたしました。では、えだまめだけ おねがいいたします。',
              romaji: 'Shouchi itashimashita. Dewa, edamame dake onegai itashimasu.',
              tts: 'しょうちいたしました。では、えだまめだけ おねがいいたします。',
            },
            translation: {
              en: 'Understood, sir. In that case, I shall humbly request only edamame.',
              es: 'Enterado, señor. En ese caso, solicito únicamente edamame.',
            },
            tiles: [
              {
                id: 'shouchi',
                jp: { ruby: '承知[しょうち]いたしました', kana: 'しょうちいたしました', romaji: 'shouchi itashimashita' },
                role: 'expr',
                gloss: { en: 'acknowledged (very stiff!)', es: 'enterado (¡muy rígido!)' },
              },
              {
                id: 'dewa',
                jp: { ruby: 'では', kana: 'では', romaji: 'dewa' },
                role: 'expr',
                gloss: { en: 'in that case (formal)', es: 'en ese caso (formal)' },
              },
              {
                id: 'edamamedake',
                jp: { ruby: '枝豆[えだまめ]だけ', kana: 'えだまめだけ', romaji: 'edamame dake', tts: 'えだまめだけ' },
                role: 'noun',
                gloss: { en: 'only edamame', es: 'solo edamame' },
              },
              {
                id: 'onegaiitashimasu',
                jp: { ruby: 'お願[ねが]いいたします', kana: 'おねがいいたします', romaji: 'onegai itashimasu' },
                role: 'expr',
                gloss: { en: 'humbly request', es: 'solicito formalmente' },
              },
              {
                id: 'jaa',
                jp: { ruby: 'じゃあ', kana: 'じゃあ', romaji: 'jaa' },
                role: 'expr',
                gloss: { en: 'well then (casual)', es: 'bueno, entonces' },
              },
            ],
            acceptedTileSequences: [['shouchi', 'dewa', 'edamamedake', 'onegaiitashimasu']],
            rapportDelta: 0,
            culturalNote: {
              en: 'Using boardroom keigo like 承知[しょうち]いたしました at a cozy lantern izakaya cracks everyone up — polite です/ます is plenty warm here!',
              es: 'Usar japonés hiperformal de oficina como 承知[しょうち]いたしました en un izakaya de barrio hace reír a todos; aquí basta un amable です/ます.',
            },
            nextNodeId: 'n4-counter-wrap',
          },
        ],
      },

      'n4-master-story': {
        id: 'n4-master-story',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Ken beams from ear to ear and slides a crisp little dish of house-pickled radish and chilled tofu over the cedar rail.',
          es: 'Ken sonríe de oreja a oreja y desliza sobre la barra un platito de nabo encurtido casero y tofu frío.',
        },
        npcLine: {
          ruby: 'おっ、うれしいこと 言[い]ってくれるね！これ、大将[たいしょう]からの サービスだよ。ゆっくり 楽[たの]しんで！',
          kana: 'おっ、うれしいこと いってくれるね！これ、たいしょうからの サービスだよ。ゆっくり たのしんで！',
          romaji: 'O, ureshii koto itte kureru ne! Kore, taishou kara no saabisu da yo. Yukkuri tanoshinde!',
          tts: 'おっ、うれしいこと いってくれるね！これ、たいしょうからの サービスだよ。ゆっくり たのしんで！',
        },
        npcTranslation: {
          en: 'Whoa, you know how to make my night! This one’s on the house from the master. Take your time and enjoy!',
          es: '¡Ey, qué lindo escuchar eso! Esto es invitación mía, cortesía de la casa. ¡Disfrútalo sin apuro!',
        },
        prompt: {
          en: 'Taishō Ken just treated you to a house side dish — how do you react?',
          es: 'El maestro Ken acaba de invitarte un plato de la casa: ¿cómo reaccionas?',
        },
        choices: [
          {
            id: 'c4m-best-night',
            intent: {
              en: 'Thank him enthusiastically and say it’s the best night ever',
              es: 'Agradecerle con entusiasmo y decirle que es la mejor noche',
            },
            tone: 'warm',
            jp: {
              ruby: '本当[ほんとう]ですか！ありがとうございます。最高[さいこう]の 夜[よる]です！',
              kana: 'ほんとうですか！ありがとうございます。さいこうの よるです！',
              romaji: 'Hontou desu ka! Arigatou gozaimasu. Saikou no yoru desu!',
              tts: 'ほんとうですか！ありがとうございます。さいこうの よるです！',
            },
            translation: {
              en: 'Really?! Thank you so much. This is the best night!',
              es: '¡¿En serio?! Muchas gracias. ¡Es la mejor noche!',
            },
            tiles: [
              {
                id: 'hontou',
                jp: { ruby: '本当[ほんとう]ですか', kana: 'ほんとうですか', romaji: 'hontou desu ka', tts: 'ほんとうですか' },
                role: 'expr',
                gloss: { en: 'really?!', es: '¿en serio?' },
              },
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとうございます', kana: 'ありがとうございます', romaji: 'arigatou gozaimasu' },
                role: 'expr',
                gloss: { en: 'thank you very much', es: 'muchas gracias' },
              },
              {
                id: 'saikouno',
                jp: { ruby: '最高[さいこう]の', kana: 'さいこうの', romaji: 'saikou no' },
                role: 'adj',
                gloss: { en: 'the best', es: 'la mejor' },
              },
              {
                id: 'yorudesu',
                jp: { ruby: '夜[よる]です', kana: 'よるです', romaji: 'yoru desu' },
                role: 'time',
                gloss: { en: 'is (a) night', es: 'es (una) noche' },
              },
              {
                id: 'asadesu',
                jp: { ruby: '朝[あさ]です', kana: 'あさです', romaji: 'asa desu' },
                role: 'time',
                gloss: { en: 'morning', es: 'mañana' },
              },
            ],
            acceptedTileSequences: [['hontou', 'arigatou', 'saikouno', 'yorudesu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'In Japanese, サービス (saabisu) at a restaurant means "complimentary / on the house!" Accepting it with genuine delight is the best way to honor the gesture.',
              es: 'En japonés, サービス (saabisu) en un restaurante significa "¡invitación de la casa!". Recibirlo con alegría genuina es la mejor manera de honrar el gesto.',
            },
            nextNodeId: 'end-gold',
          },
          {
            id: 'c4m-itadakimasu',
            intent: {
              en: 'Thank him warmly and dig in with いただきます!',
              es: 'Agradecerle con calidez y empezar a comer con いただきます!',
            },
            tone: 'polite',
            jp: {
              ruby: 'わあ、ありがとうございます！いただきます！',
              kana: 'わあ、ありがとうございます！いただきます！',
              romaji: 'Waa, arigatou gozaimasu! Itadakimasu!',
            },
            translation: {
              en: 'Whoa, thank you so much! Let’s eat!',
              es: '¡Oh, muchas gracias! ¡A comer!',
            },
            tiles: [
              {
                id: 'waa',
                jp: { ruby: 'わあ', kana: 'わあ', romaji: 'waa' },
                role: 'expr',
                gloss: { en: 'whoa / wow', es: '¡oh! / ¡qué genial!' },
              },
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとうございます', kana: 'ありがとうございます', romaji: 'arigatou gozaimasu' },
                role: 'expr',
                gloss: { en: 'thank you', es: 'muchas gracias' },
              },
              {
                id: 'itadakimasu',
                jp: { ruby: 'いただきます', kana: 'いただきます', romaji: 'itadakimasu' },
                role: 'expr',
                gloss: { en: 'I humbly receive (before eating)', es: 'gracias por esta comida' },
              },
              {
                id: 'gochisou',
                jp: { ruby: 'ごちそうさまでした', kana: 'ごちそうさまでした', romaji: 'gochisousama deshita' },
                role: 'expr',
                gloss: { en: 'after eating', es: 'al terminar de comer' },
              },
            ],
            acceptedTileSequences: [['waa', 'arigatou', 'itadakimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Remember the pair: いただきます before eating, and ごちそうさまでした after finishing!',
              es: 'Recuerda el par: いただきます antes de comer y ごちそうさまでした al terminar.',
            },
            nextNodeId: 'end-gold',
          },
        ],
      },

      'n4-counter-wrap': {
        id: 'n4-counter-wrap',
        stepNumber: 4,
        npcMood: 'warm',
        stageDirection: {
          en: 'Freshly grilled food lands on your counter plate with a fragrant whiff of charcoal smoke and citrus.',
          es: 'Tu pedido recién salido de las brasas llega al plato en la barra con un aroma irresistible a humo de carbón y limón.',
        },
        npcLine: {
          ruby: 'はい、お待[ま]たせ！焼[や]き鳥[とり]は 塩[しお]と タレ、どっちが 好[す]き？',
          kana: 'はい、おまたせ！やきとりは しおと タレ、どっちが すき？',
          romaji: 'Hai, omatase! Yakitori wa shio to tare, docchi ga suki?',
          tts: 'はい、おまたせ！やきとりは しおと タレ、どっちが すき？',
        },
        npcTranslation: {
          en: 'Here you go! For yakitori, do you prefer sea salt or sweet-savory tare sauce?',
          es: '¡Aquí tienes! Para el yakitori, ¿prefieres sal marina o salsa tare agridulce?',
        },
        prompt: {
          en: 'Share your yakitori style — or keep things hilariously formal!',
          es: '¡Cuenta tu estilo favorito de yakitori… o mantén el tono divertidamente rígido!',
        },
        choices: [
          {
            id: 'c4w-shio',
            intent: {
              en: 'Say you love sea salt (shio) and compliment the aroma',
              es: 'Decir que te encanta con sal (shio) y elogiar el aroma',
            },
            tone: 'warm',
            jp: {
              ruby: '塩[しお]が 好[す]きです！すごく いい 匂[にお]いですね。',
              kana: 'しおが すきです！すごく いい においですね。',
              romaji: 'Shio ga suki desu! Sugoku ii nioi desu ne.',
              tts: 'しおが すきです！すごく いい においですね。',
            },
            translation: {
              en: 'I like sea salt! It smells amazing.',
              es: '¡Me gusta con sal! Huele increíble.',
            },
            tiles: [
              {
                id: 'shio',
                jp: { ruby: '塩[しお]が', kana: 'しおが', romaji: 'shio ga', tts: 'しおが' },
                role: 'noun',
                gloss: { en: 'salt (subject)', es: 'sal' },
              },
              {
                id: 'sukidesu',
                jp: { ruby: '好[す]きです', kana: 'すきです', romaji: 'suki desu' },
                role: 'adj',
                gloss: { en: 'I like', es: 'me gusta' },
              },
              {
                id: 'sugoku',
                jp: { ruby: 'すごく', kana: 'すごく', romaji: 'sugoku' },
                role: 'adj',
                gloss: { en: 'super / really', es: 'súper / muy' },
              },
              {
                id: 'iinioi',
                jp: { ruby: 'いい 匂[にお]いですね', kana: 'いい においですね', romaji: 'ii nioi desu ne', tts: 'いい においですね' },
                role: 'expr',
                gloss: { en: 'smells great!', es: '¡huele riquísimo!' },
              },
              {
                id: 'kiraidesu',
                jp: { ruby: '嫌[きら]いです', kana: 'きらいです', romaji: 'kirai desu' },
                role: 'adj',
                gloss: { en: 'dislike', es: 'no me gusta' },
              },
            ],
            acceptedTileSequences: [['shio', 'sukidesu', 'sugoku', 'iinioi']],
            rapportDelta: 2,
            culturalNote: {
              en: 'At every yakitori shop you’ll hear the classic question: 塩[しお]かタレ (shio ka tare — sea salt or glazed soy tare). Both are delicious!',
              es: 'En todo local de yakitori escucharás el clásico dilema: 塩[しお]かタレ (sal marina o salsa tare glaseada). ¡Ambas son una delicia!',
            },
            nextNodeId: 'end-silver',
          },
          {
            id: 'c4w-tare-second',
            intent: {
              en: 'Pick tare sauce and playfully order one more drink',
              es: 'Elegir salsa tare y pedir con buena onda otra bebida más',
            },
            tone: 'playful',
            jp: {
              ruby: 'タレが 好[す]きです！もう 一杯[いっぱい] お願[ねが]いします。',
              kana: 'タレが すきです！もう いっぱい おねがいします。',
              romaji: 'Tare ga suki desu! Mou ippai onegaishimasu.',
              tts: 'タレが すきです！もう いっぱい おねがいします。',
            },
            translation: {
              en: 'I love tare sauce! One more drink, please.',
              es: '¡Me encanta la salsa tare! Un vaso más, por favor.',
            },
            tiles: [
              {
                id: 'tarega',
                jp: { ruby: 'タレが', kana: 'タレが', romaji: 'tare ga' },
                role: 'noun',
                gloss: { en: 'tare glaze', es: 'salsa tare' },
              },
              {
                id: 'sukidesu',
                jp: { ruby: '好[す]きです', kana: 'すきです', romaji: 'suki desu' },
                role: 'adj',
                gloss: { en: 'I like', es: 'me gusta' },
              },
              {
                id: 'mouippai',
                jp: { ruby: 'もう 一杯[いっぱい]', kana: 'もう いっぱい', romaji: 'mou ippai', tts: 'もう いっぱい' },
                role: 'noun',
                gloss: { en: 'one more glass', es: 'un vaso más' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'okaikei',
                jp: { ruby: 'お会計[かいけい]', kana: 'おかいけい', romaji: 'okaikei', tts: 'おかいけい' },
                role: 'noun',
                gloss: { en: 'the check', es: 'la cuenta' },
              },
            ],
            acceptedTileSequences: [['tarega', 'sukidesu', 'mouippai', 'onegaishimasu']],
            rapportDelta: 2,
            culturalNote: {
              en: 'もう一杯[いっぱい]お願[ねが]いします (mou ippai onegaishimasu = "one more glass please") is pure izakaya gold.',
              es: 'もう一杯[いっぱい]お願[ねが]いします ("un vaso más, por favor") vale oro en cualquier izakaya.',
            },
            nextNodeId: 'end-silver',
          },
          {
            id: 'c4w-ultra-formal',
            intent: {
              en: 'Answer stiffly like a business meeting ("Either is acceptable, thank you")',
              es: 'Responder rígido como en una reunión de negocios ("Cualquiera es aceptable")',
            },
            tone: 'direct',
            jp: {
              ruby: 'どちらでも 結構[けっこう]でございます。',
              kana: 'どちらでも けっこうでございます。',
              romaji: 'Dochira demo kekkou de gozaimasu.',
              tts: 'どちらでも けっこうでございます。',
            },
            translation: {
              en: 'Either option is entirely acceptable, sir.',
              es: 'Cualquiera de las dos opciones resulta aceptable, señor.',
            },
            tiles: [
              {
                id: 'dochira',
                jp: { ruby: 'どちらでも', kana: 'どちらでも', romaji: 'dochira demo' },
                role: 'expr',
                gloss: { en: 'either one', es: 'cualquiera' },
              },
              {
                id: 'kekkou',
                jp: { ruby: '結構[けっこう]', kana: 'けっこう', romaji: 'kekkou' },
                role: 'adj',
                gloss: { en: 'fine / acceptable (formal)', es: 'aceptable (formal)' },
              },
              {
                id: 'degozaimasu',
                jp: { ruby: 'でございます', kana: 'でございます', romaji: 'de gozaimasu' },
                role: 'verb',
                gloss: { en: 'is (ultra-formal)', es: 'es (súper formal)' },
              },
              {
                id: 'sukidesu',
                jp: { ruby: '好[す]きです', kana: 'すきです', romaji: 'suki desu' },
                role: 'adj',
                gloss: { en: 'I like', es: 'me gusta' },
              },
            ],
            acceptedTileSequences: [['dochira', 'kekkou', 'degozaimasu']],
            rapportDelta: 0,
            culturalNote: {
              en: 'The counter regulars burst into friendly laughter — you sound like a five-star hotel concierge at a smoky yakitori bar!',
              es: 'Los clientes de la barra sueltan una carcajada amistosa: ¡sonaste como conserje de hotel cinco estrellas en una barra de yakitori!',
            },
            nextNodeId: 'end-detour',
          },
        ],
      },
    },
    endings: {
      'end-gold': {
        id: 'end-gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Counter Regular for a Night',
          es: 'Habitué de la barra por una noche',
        },
        stampLabel: {
          en: 'YOKOCHŌ IZAKAYA · VIP',
          es: 'IZAKAYA YOKOCHŌ · VIP',
        },
        closingLine: {
          ruby: 'ははは、いい 旅[たび]に なったな！東京[とうきょう]に 来[き]たら、また いつでも 寄[よ]ってくれよ！',
          kana: 'ははは、いい たびに なったな！とうきょうに きたら、また いつでも よってくれよ！',
          romaji: 'Hahaha, ii tabi ni natta na! Toukyou ni kitara, mata itsudemo yotte kure yo!',
          tts: 'ははは、いい たびに なったな！とうきょうに きたら、また いつでも よってくれよ！',
        },
        closingTranslation: {
          en: 'Hahaha, what a great trip! Whenever you’re back in Tokyo, drop by anytime!',
          es: '¡Jajaja, qué gran viaje! Cuando vuelvas a Tokio, pasa por aquí cuando quieras.',
        },
        summary: {
          en: 'Between clinking glasses, smoky yakitori, and Taishō Ken’s complimentary side dish, you felt the true magic of a Tokyo lantern alley.',
          es: 'Entre brindis, yakitori a las brasas y el plato invitado del maestro Ken, viviste la verdadera magia de un callejón de faroles en Tokio.',
        },
        culturalTakeaway: {
          en: 'At small counter izakaya, warm everyday polite Japanese (です/ます) plus openness to local customs like とりあえず生[なま], お通[とお]し, and 乾杯[かんぱい] builds instant camaraderie.',
          es: 'En un izakaya de barra, un japonés cortés pero cercano (です/ます) junto con abrazar costumbres como とりあえず生[なま], お通[とお]し y 乾杯[かんぱい] genera camaradería al instante.',
        },
        xpReward: 120,
      },
      'end-silver': {
        id: 'end-silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Smoky Skewers & Easy Vibes',
          es: 'Brochetas a las brasas y buena onda',
        },
        stampLabel: {
          en: 'YOKOCHŌ IZAKAYA · CLEAR',
          es: 'IZAKAYA YOKOCHŌ · LISTO',
        },
        closingLine: {
          ruby: 'おっ、いい 選[えら]び方[かた]だね！ゆっくり 飲[の]んでいってよ。',
          kana: 'おっ、いい えらびかただね！ゆっくり のんでいってよ。',
          romaji: 'O, ii erabikata da ne! Yukkuri nonde itte yo.',
          tts: 'おっ、いい えらびかただね！ゆっくり のんでいってよ。',
        },
        closingTranslation: {
          en: 'Nice choice! Take your time and enjoy your drink.',
          es: '¡Buena elección! Tómate tu tiempo y disfruta tu bebida.',
        },
        summary: {
          en: 'You enjoyed a relaxed solo evening at the cedar counter — crisp skewers, chilled glass, and the comforting hum of Tokyo nightlife.',
          es: 'Disfrutaste una noche tranquila en la barra de cedro: brochetas recién hechas, vaso helado y el murmullo acogedor de la noche en Tokio.',
        },
        culturalTakeaway: {
          en: 'Remember the izakaya rhythm: first drink → お通[とお]し arrives automatically → share small plates like yakitori (塩[しお] or タレ) and edamame at your own pace.',
          es: 'Recuerda el ritmo de un izakaya: primera bebida → llega el お通[とお]し automáticamente → pides platitos como yakitori (塩[しお] o タレ) y edamame a tu propio ritmo.',
        },
        xpReward: 90,
      },
      'end-detour': {
        id: 'end-detour',
        tier: 'detour',
        npcMood: 'delighted',
        title: {
          en: 'The Formal Butler at the Yakitori Bar',
          es: 'El mayordomo formal en el izakaya',
        },
        stampLabel: {
          en: 'IZAKAYA · CULTURE TIP',
          es: 'IZAKAYA · DATO CULTURAL',
        },
        closingLine: {
          ruby: 'ははは、社長[しゃちょう]さんみたいに 丁寧[ていねい]だなあ！ここでは 肩[かた]の 力[ちから]を 抜[ぬ]いて いいんだよ！',
          kana: 'ははは、しゃちょうさんみたいに ていねいだなあ！ここでは かたの ちからを ぬいて いいんだよ！',
          romaji: 'Hahaha, shachou-san mitai ni teinei da naa! Koko de wa kata no chikara o nuite ii n da yo!',
          tts: 'ははは、しゃちょうさんみたいに ていねいだなあ！ここでは かたの ちからを ぬいて いいんだよ！',
        },
        closingTranslation: {
          en: 'Hahaha, you’re polite like a company president! You can relax your shoulders in here!',
          es: '¡Jajaja, hablas tan formal como un gerente de empresa! ¡Aquí puedes relajarte y soltarte tranquilo!',
        },
        summary: {
          en: 'Your ultra-formal phrasing and お通し surprise drew warm chuckles across the whole counter — and taught you how relaxed izakaya Japanese really is.',
          es: 'Tu trato hiperformal y la sorpresa del お通し arrancaron risas cómplices en toda la barra y te enseñaron lo relajado que es en verdad un izakaya.',
        },
        culturalTakeaway: {
          en: 'Two insider izakaya tips: (1) お通[とお]し is a normal ¥300–¥500 table appetizer, never a billing mistake. (2) Keep your register warm and friendly (です/ます) rather than stiff keigo!',
          es: 'Dos claves de experto para izakaya: (1) el お通[とお]し es un servicio de mesa habitual de ¥300–¥500, nunca un error en la cuenta; (2) usa un registro cálido (です/ます) en lugar de formalidad rígida.',
        },
        xpReward: 70,
      },
    },
    keyPhrases: [
      {
        id: 'kp-iza-toriaezu',
        jp: {
          ruby: 'とりあえず 生[なま]ビール お願[ねが]いします！',
          kana: 'とりあえず なまビール おねがいします！',
          romaji: 'Toriaezu nama biiru onegaishimasu!',
          tts: 'とりあえず なまビール おねがいします！',
        },
        meaning: {
          en: 'Draft beer to start, please!',
          es: '¡Para empezar, una cerveza de barril por favor!',
        },
        note: {
          en: 'Swap 生[なま]ビール for ウーロン茶[ちゃ] (oolong tea) if you prefer non-alcoholic.',
          es: 'Cambia 生[なま]ビール por ウーロン茶[ちゃ] (té oolong) si prefieres sin alcohol.',
        },
      },
      {
        id: 'kp-iza-otoshi',
        jp: {
          ruby: 'お通[とお]し',
          kana: 'おとおし',
          romaji: 'otooshi',
          tts: 'おとおし',
        },
        meaning: {
          en: 'Small automatic izakaya appetizer (table charge).',
          es: 'Pequeño bocado de bienvenida en izakaya (servicio de mesa).',
        },
        note: {
          en: 'Usually ¥300–¥500 per person — standard custom at sit-down izakaya.',
          es: 'Suele costar ¥300–¥500 por persona; es costumbre estándar en izakaya.',
        },
      },
      {
        id: 'kp-iza-kanpai',
        jp: {
          ruby: '乾杯[かんぱい]！',
          kana: 'かんぱい！',
          romaji: 'Kanpai!',
          tts: 'かんぱい！',
        },
        meaning: {
          en: 'Cheers!',
          es: '¡Salud!',
        },
        note: {
          en: 'Wait until everyone at your table or counter has a drink before clinking.',
          es: 'Espera a que todos en tu mesa o grupo tengan su bebida antes de brindar.',
        },
      },
      {
        id: 'kp-iza-mouippai',
        jp: {
          ruby: 'もう 一杯[いっぱい] お願[ねが]いします。',
          kana: 'もう いっぱい おねがいします。',
          romaji: 'Mou ippai onegaishimasu.',
          tts: 'もう いっぱい おねがいします。',
        },
        meaning: {
          en: 'One more glass, please.',
          es: 'Un vaso más, por favor.',
        },
        note: {
          en: 'Handy for reordering the same drink without repeating the full name.',
          es: 'Súper útil para repetir la misma bebida sin volver a decir el nombre completo.',
        },
      },
    ],
  },
];
