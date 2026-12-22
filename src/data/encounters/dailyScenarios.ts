import type { EncounterScenario } from '../../types/encounters';

export const DAILY_SCENARIOS: EncounterScenario[] = [
  // ===========================================================================
  // SCENARIO 13 — Clothing & Souvenir Shop (Boutique / Shōtengai)
  // ===========================================================================
  {
    id: 'clothing-souvenir-shop',
    order: 13,
    category: 'daily',
    difficulty: 'everyday',
    title: {
      en: 'Boutique Browsing & Gift Wrapping',
      es: 'Compras en boutique y envoltorio para regalo',
    },
    titleJp: {
      ruby: '洋服[ようふく]と お土産[みやげ]の お店[みせ]',
      kana: 'ようふくと おみやげの おみせ',
      romaji: 'Youfuku to omiyage no omise',
      tts: 'ようふくとおみやげのおみせ',
    },
    tagline: {
      en: 'Browse stress-free, check sizes, navigate fitting-room etiquette, and get a gift wrapped.',
      es: 'Recorre la tienda sin presión, consulta tallas, respeta las normas del probador y pide envoltorio para regalo.',
    },
    location: {
      en: 'Aoyama Craft & Apparel Boutique, Tokyo',
      es: 'Boutique de moda y artesanías en Aoyama, Tokio',
    },
    timeOfDay: {
      en: 'Afternoon · 2:30 PM',
      es: 'Tarde · 14:30',
    },
    backgroundUrl: 'art/scene-department-store.jpg',
    npc: {
      name: 'Rina',
      nameJp: {
        ruby: 'りな',
        kana: 'りな',
        romaji: 'Rina',
      },
      role: {
        en: 'Boutique stylist & shop staff',
        es: 'Asesora de moda y vendedora de la boutique',
      },
      voice: 'female',
      avatarEmoji: '🛍️',
      accentColor: '#B85D6E',
    },
    startNodeId: 'n1_welcome',
    nodes: {
      n1_welcome: {
        id: 'n1_welcome',
        stepNumber: 1,
        npcMood: 'warm',
        stageDirection: {
          en: 'A soft wooden chime rings as you step inside. Rina smiles from behind a display of indigo jackets and folded scarves.',
          es: 'Al entrar, suena suavemente una campanilla de madera. Rina sonríe desde detrás de un exhibidor de chaquetas índigo y bufandas dobladas.',
        },
        npcLine: {
          ruby: 'いらっしゃいませ！ゆっくり ご覧[らん]くださいね。何[なに]か お探[さが]しですか。',
          kana: 'いらっしゃいませ！ゆっくり ごらんくださいね。なにか おさがしですか。',
          romaji:
            'Irasshaimase! Yukkuri goran kudasai ne. Nanika osagashi desu ka.',
          tts: 'いらっしゃいませ！ゆっくりごらんくださいね。なにかおさがしですか。',
        },
        npcTranslation: {
          en: 'Welcome! Please take your time looking around. Are you looking for anything in particular?',
          es: '¡Hola, adelante! Mire con total tranquilidad. ¿Busca algo en especial?',
        },
        prompt: {
          en: 'How do you greet Rina as you start browsing?',
          es: '¿Cómo saludas a Rina al empezar a recorrer la tienda?',
        },
        choices: [
          {
            id: 'c13-1-browse',
            intent: {
              en: 'Politely say you are just looking for now',
              es: 'Decirle con cortesía que por ahora solo estás mirando',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、ちょっと 見[み]ているだけです。',
              kana: 'すみません、ちょっと みているだけです。',
              romaji: 'Sumimasen, chotto mite iru dake desu.',
              tts: 'すみません、ちょっとみているだけです。',
            },
            translation: {
              en: 'Excuse me, I am just looking for a bit.',
              es: 'Disculpe, solo estoy mirando un poco.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません、', kana: 'すみません、', romaji: 'sumimasen,' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
              {
                id: 'chotto',
                jp: { ruby: 'ちょっと', kana: 'ちょっと', romaji: 'chotto' },
                role: 'expr',
                gloss: { en: 'a little / just', es: 'un poco / solo' },
              },
              {
                id: 'miteiru',
                jp: { ruby: '見[み]ている', kana: 'みている', romaji: 'mite iru' },
                role: 'verb',
                gloss: { en: 'am looking', es: 'estoy mirando' },
              },
              {
                id: 'dakedesu',
                jp: { ruby: 'だけです', kana: 'だけです', romaji: 'dake desu' },
                role: 'expr',
                gloss: { en: 'only / just', es: 'solamente' },
              },
              {
                id: 'dist-kaimasu',
                jp: { ruby: '買[か]います', kana: 'かいます', romaji: 'kaimasu' },
                role: 'verb',
                gloss: { en: 'will buy', es: 'compraré' },
              },
              {
                id: 'dist-kara',
                jp: { ruby: 'からです', kana: 'からです', romaji: 'kara desu' },
                role: 'particle',
                gloss: { en: 'because', es: 'porque' },
              },
            ],
            acceptedTileSequences: [
              ['sumimasen', 'chotto', 'miteiru', 'dakedesu'],
            ],
            rapportDelta: 1,
            culturalNote: {
              en: 'Adding ちょっと before 見[み]ているだけです softens the phrase into classic, effortless Tokyo shopping etiquette.',
              es: 'Agregar ちょっと antes de 見[み]ているだけです suaviza la frase y es la forma más natural de recorrer tiendas en Tokio sin incomodar.',
            },
            nextNodeId: 'n2_browse',
          },
          {
            id: 'c13-1-gift',
            intent: {
              en: 'Tell her you are looking for clothing as a souvenir gift',
              es: 'Contarle que buscas ropa para llevar de recuerdo o regalo',
            },
            tone: 'warm',
            jp: {
              ruby: 'お土産[みやげ]の 服[ふく]を 探[さが]しています。',
              kana: 'おみやげの ふくを さがしています。',
              romaji: 'Omiyage no fuku o sagashite imasu.',
              tts: 'おみやげのふくをさがしています。',
            },
            translation: {
              en: 'I am looking for some clothes as a souvenir.',
              es: 'Estoy buscando ropa para llevar de recuerdo.',
            },
            tiles: [
              {
                id: 'omiyage',
                jp: { ruby: 'お土産[みやげ]', kana: 'おみやげ', romaji: 'omiyage' },
                role: 'noun',
                gloss: { en: 'souvenir / gift', es: 'recuerdo / regalo' },
              },
              {
                id: 'no',
                jp: { ruby: 'の', kana: 'の', romaji: 'no' },
                role: 'particle',
                gloss: { en: 'of / for', es: 'de / para' },
              },
              {
                id: 'fuku',
                jp: { ruby: '服[ふく]', kana: 'ふく', romaji: 'fuku' },
                role: 'noun',
                gloss: { en: 'clothes', es: 'ropa' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula de objeto' },
              },
              {
                id: 'sagashite',
                jp: {
                  ruby: '探[さが]しています',
                  kana: 'さがしています',
                  romaji: 'sagashite imasu',
                },
                role: 'verb',
                gloss: { en: 'am looking for', es: 'estoy buscando' },
              },
              {
                id: 'dist-ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'to / at', es: 'a / en' },
              },
            ],
            acceptedTileSequences: [['omiyage', 'no', 'fuku', 'o', 'sagashite']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Sharing what you are shopping for with 〜を探[さが]しています lets Japanese staff bring out curated local pieces right away.',
              es: 'Contar qué buscas con 〜を探[さが]しています hace que el personal te acerque enseguida una selección de prendas locales.',
            },
            nextNodeId: 'n2_curated',
          },
          {
            id: 'c13-1-blunt',
            intent: {
              en: 'Brush off help directly ("No, I do not need anything")',
              es: 'Rechazar la ayuda sin rodeos ("No, no necesito nada")',
            },
            tone: 'direct',
            jp: {
              ruby: 'いいえ、何[なに]も いりません。',
              kana: 'いいえ、なにも いりません。',
              romaji: 'Iie, nanimo irimasen.',
              tts: 'いいえ、なにもいりません。',
            },
            translation: {
              en: 'No, I do not need anything.',
              es: 'No, no necesito nada.',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ、', kana: 'いいえ、', romaji: 'iie,' },
                role: 'expr',
                gloss: { en: 'no', es: 'no' },
              },
              {
                id: 'nanimo',
                jp: { ruby: '何[なに]も', kana: 'なにも', romaji: 'nanimo' },
                role: 'noun',
                gloss: { en: 'nothing / anything', es: 'nada' },
              },
              {
                id: 'irimasen',
                jp: { ruby: 'いりません', kana: 'いりません', romaji: 'irimasen' },
                role: 'verb',
                gloss: { en: 'do not need', es: 'no necesito' },
              },
              {
                id: 'dist-hoshii',
                jp: { ruby: 'ほしいです', kana: 'ほしいです', romaji: 'hoshii desu' },
                role: 'desire',
                gloss: { en: 'want', es: 'quiero' },
              },
              {
                id: 'dist-nanika',
                jp: { ruby: '何[なに]か', kana: 'なにか', romaji: 'nanika' },
                role: 'noun',
                gloss: { en: 'something', es: 'algo' },
              },
            ],
            acceptedTileSequences: [['iie', 'nanimo', 'irimasen']],
            rapportDelta: -1,
            culturalNote: {
              en: '何[なに]もいりません is grammatically fine, though a little stark on arrival; 見[み]ているだけです feels warmer while still giving you space.',
              es: '何[なに]もいりません es correcto, pero suena un poco seco al entrar; 見[み]ているだけです resulta más amable e igual te deja mirar con libertad.',
            },
            nextNodeId: 'n2_browse',
          },
        ],
      },

      n2_browse: {
        id: 'n2_browse',
        stepNumber: 2,
        npcMood: 'neutral',
        stageDirection: {
          en: 'Rina bows politely and gives you room. A few minutes later, you linger over a crisp indigo cotton jacket and check the tag.',
          es: 'Rina hace una reverencia amable y te deja recorrer con libertad. Unos minutos después, te detienes frente a una impecable chaqueta de algodón índigo y revisas la etiqueta.',
        },
        npcLine: {
          ruby: 'その ジャケット、人気[にんき]ですよ。気[き]になる 色[いろ]や サイズは ありますか。',
          kana: 'その ジャケット、にんきですよ。きになる いろや サイズは ありますか。',
          romaji:
            'Sono jaketto, ninki desu yo. Ki ni naru iro ya saizu wa arimasu ka.',
          tts: 'そのジャケット、にんきですよ。きになるいろやサイズはありますか。',
        },
        npcTranslation: {
          en: 'That jacket is really popular. Is there a color or size you are curious about?',
          es: 'Esa chaqueta gusta muchísimo. ¿Le interesa algún color o talla en particular?',
        },
        prompt: {
          en: 'You like the style, though the one on the hanger looks snug. What do you ask?',
          es: 'Te gusta el estilo, aunque la de la percha parece un poco justa. ¿Qué preguntas?',
        },
        choices: [
          {
            id: 'c13-2b-size',
            intent: {
              en: 'Ask if they have a larger size',
              es: 'Preguntar si tienen una talla más grande',
            },
            tone: 'polite',
            jp: {
              ruby: 'もっと 大[おお]きい サイズは ありますか。',
              kana: 'もっと おおきい サイズは ありますか。',
              romaji: 'Motto ookii saizu wa arimasu ka.',
              tts: 'もっとおおきいサイズはありますか。',
            },
            translation: {
              en: 'Do you have a larger size?',
              es: '¿Tienen una talla más grande?',
            },
            tiles: [
              {
                id: 'motto',
                jp: { ruby: 'もっと', kana: 'もっと', romaji: 'motto' },
                role: 'expr',
                gloss: { en: 'more', es: 'más' },
              },
              {
                id: 'ookii',
                jp: { ruby: '大[おお]きい', kana: 'おおきい', romaji: 'ookii' },
                role: 'adj',
                gloss: { en: 'big / large', es: 'grande' },
              },
              {
                id: 'saizu',
                jp: { ruby: 'サイズ', kana: 'サイズ', romaji: 'saizu' },
                role: 'noun',
                gloss: { en: 'size', es: 'talla' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula de tema' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'do you have?', es: '¿hay / tienen?' },
              },
              {
                id: 'dist-chiisai',
                jp: { ruby: '小[ちい]さい', kana: 'ちいさい', romaji: 'chiisai' },
                role: 'adj',
                gloss: { en: 'small', es: 'pequeño/a' },
              },
              {
                id: 'dist-imasuka',
                jp: { ruby: 'いますか', kana: 'いますか', romaji: 'imasu ka' },
                role: 'verb',
                gloss: { en: 'exists (living)', es: 'hay (seres vivos)' },
              },
            ],
            acceptedTileSequences: [
              ['motto', 'ookii', 'saizu', 'wa', 'arimasuka'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'Japanese sizing often runs a bit slimmer than Western cuts, so もっと大[おお]きいサイズはありますか is a lifesaver phrase!',
              es: 'Las tallas japonesas suelen ser más entalladas que las occidentales, ¡así que もっと大[おお]きいサイズはありますか te va a salvar más de una vez!',
            },
            nextNodeId: 'n3_fitting',
          },
          {
            id: 'c13-2b-color',
            intent: {
              en: 'Ask if it comes in another color',
              es: 'Preguntar si la tienen en otro color',
            },
            tone: 'warm',
            jp: {
              ruby: 'ほかの 色[いろ]は ありますか。',
              kana: 'ほかの いろは ありますか。',
              romaji: 'Hoka no iro wa arimasu ka.',
              tts: 'ほかのいろはありますか。',
            },
            translation: {
              en: 'Do you have other colors?',
              es: '¿Tienen otros colores?',
            },
            tiles: [
              {
                id: 'hoka',
                jp: { ruby: 'ほかの', kana: 'ほかの', romaji: 'hoka no' },
                role: 'adj',
                gloss: { en: 'other / another', es: 'otro/a' },
              },
              {
                id: 'iro',
                jp: { ruby: '色[いろ]', kana: 'いろ', romaji: 'iro' },
                role: 'noun',
                gloss: { en: 'color', es: 'color' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula de tema' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'do you have?', es: '¿tienen?' },
              },
              {
                id: 'dist-o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula de objeto' },
              },
            ],
            acceptedTileSequences: [['hoka', 'iro', 'wa', 'arimasuka']],
            rapportDelta: 1,
            culturalNote: {
              en: 'ほかの色[いろ] (other colors) pairs effortlessly with は ありますか when checking back-room stock.',
              es: 'ほかの色[いろ] (otros colores) combina a la perfección con は ありますか para consultar si hay más stock en el depósito.',
            },
            nextNodeId: 'n3_fitting',
          },
          {
            id: 'c13-2b-small',
            intent: {
              en: 'Shift to browsing small handkerchiefs and gifts instead',
              es: 'Pasar mejor a mirar los pañuelos y pequeños recuerdos',
            },
            tone: 'polite',
            jp: {
              ruby: 'この ハンカチを 見[み]ても いいですか。',
              kana: 'この ハンカチを みても いいですか。',
              romaji: 'Kono hankachi o mite mo ii desu ka.',
              tts: 'このハンカチをみてもいいですか。',
            },
            translation: {
              en: 'May I take a look at this handkerchief?',
              es: '¿Puedo mirar este pañuelo?',
            },
            tiles: [
              {
                id: 'kono',
                jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
                role: 'adj',
                gloss: { en: 'this', es: 'este' },
              },
              {
                id: 'hankachi',
                jp: { ruby: 'ハンカチ', kana: 'ハンカチ', romaji: 'hankachi' },
                role: 'noun',
                gloss: { en: 'handkerchief', es: 'pañuelo' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula de objeto' },
              },
              {
                id: 'mitemo',
                jp: { ruby: '見[み]ても いいですか', kana: 'みても いいですか', romaji: 'mite mo ii desu ka' },
                role: 'verb',
                gloss: { en: 'may I look at?', es: '¿puedo mirar?' },
              },
              {
                id: 'dist-ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject marker', es: 'partícula de sujeto' },
              },
            ],
            acceptedTileSequences: [['kono', 'hankachi', 'o', 'mitemo']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Asking 見[み]てもいいですか before unfolding neatly stacked textiles shows real care in Japanese boutiques.',
              es: 'Preguntar 見[み]てもいいですか antes de desdoblar prendas o telas bien dobladas demuestra consideración y respeto en las boutiques japonesas.',
            },
            nextNodeId: 'n3_souvenir',
          },
        ],
      },

      n2_curated: {
        id: 'n2_curated',
        stepNumber: 2,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Rina brightens and walks you over to a sunlit table displaying indigo-dyed overshirts and woven Tokyo scarves.',
          es: 'Rina sonríe entusiasmada y te lleva hasta una mesa iluminada por el sol con sobrecamisas teñidas en índigo y bufandas tejidas en Tokio.',
        },
        npcLine: {
          ruby: 'こちらが 東京[とうきょう]の 職人[しょくにん]の ブランドです。ご自分[じぶん]用[よう]ですか、プレゼントですか。',
          kana: 'こちらが とうきょうの しょくにんの ブランドです。ごじぶんようですか、プレゼントですか。',
          romaji:
            'Kochira ga Toukyou no shokunin no burando desu. Go-jibun-you desu ka, purezento desu ka.',
          tts: 'こちらがとうきょうのしょくにんのブランドです。ごじぶんようですか、プレゼントですか。',
        },
        npcTranslation: {
          en: 'This is a Tokyo artisan brand. Is it for yourself, or is it a gift?',
          es: 'Esta es una marca de artesanos de Tokio. ¿Es para usted o para regalo?',
        },
        prompt: {
          en: 'A tailored indigo overshirt catches your eye, alongside folded gift scarves. How do you answer?',
          es: 'Te llama la atención una sobrecamisa índigo de corte impecable, junto a unas bufandas dobladas para regalo. ¿Qué respondes?',
        },
        choices: [
          {
            id: 'c13-2c-size',
            intent: {
              en: 'Ask if the overshirt comes in a larger size',
              es: 'Preguntar si la sobrecamisa viene en una talla más grande',
            },
            tone: 'polite',
            jp: {
              ruby: 'もっと 大[おお]きい サイズは ありますか。',
              kana: 'もっと おおきい サイズは ありますか。',
              romaji: 'Motto ookii saizu wa arimasu ka.',
              tts: 'もっとおおきいサイズはありますか。',
            },
            translation: {
              en: 'Do you have a larger size?',
              es: '¿Tienen una talla más grande?',
            },
            tiles: [
              {
                id: 'motto',
                jp: { ruby: 'もっと', kana: 'もっと', romaji: 'motto' },
                role: 'expr',
                gloss: { en: 'more', es: 'más' },
              },
              {
                id: 'ookii',
                jp: { ruby: '大[おお]きい', kana: 'おおきい', romaji: 'ookii' },
                role: 'adj',
                gloss: { en: 'large / big', es: 'grande' },
              },
              {
                id: 'saizu',
                jp: { ruby: 'サイズ', kana: 'サイズ', romaji: 'saizu' },
                role: 'noun',
                gloss: { en: 'size', es: 'talla' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula de tema' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'do you have?', es: '¿tienen?' },
              },
              {
                id: 'dist-takai',
                jp: { ruby: '高[たか]い', kana: 'たかい', romaji: 'takai' },
                role: 'adj',
                gloss: { en: 'expensive / tall', es: 'caro / alto' },
              },
            ],
            acceptedTileSequences: [
              ['motto', 'ookii', 'saizu', 'wa', 'arimasuka'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'Shop staff happily check the back room for sizes—no need to feel shy about asking!',
              es: 'El personal revisa con gusto el depósito para buscar otras tallas; ¡no te dé vergüenza preguntar!',
            },
            nextNodeId: 'n3_fitting',
          },
          {
            id: 'c13-2c-friend',
            intent: {
              en: 'Say it is a gift for a friend and ask for recommendations',
              es: 'Decir que es un regalo para un amigo y pedir recomendación',
            },
            tone: 'warm',
            jp: {
              ruby: '友達[ともだち]への プレゼントです。おすすめは ありますか。',
              kana: 'ともだちへの プレゼントです。おすすめは ありますか。',
              romaji: 'Tomodachi e no purezento desu. Osusume wa arimasu ka.',
              tts: 'ともだちへのプレゼントです。おすすめはありますか。',
            },
            translation: {
              en: 'It is a gift for a friend. Do you have any recommendations?',
              es: 'Es un regalo para un amigo. ¿Qué me recomienda?',
            },
            tiles: [
              {
                id: 'tomodachi',
                jp: { ruby: '友達[ともだち]への', kana: 'ともだちへの', romaji: 'tomodachi e no' },
                role: 'noun',
                gloss: { en: 'for a friend', es: 'para un amigo' },
              },
              {
                id: 'purezento',
                jp: { ruby: 'プレゼントです。', kana: 'プレゼントです。', romaji: 'purezento desu.' },
                role: 'noun',
                gloss: { en: 'it is a gift', es: 'es un regalo' },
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
                gloss: { en: 'topic marker', es: 'partícula de tema' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'do you have?', es: '¿tiene?' },
              },
              {
                id: 'dist-kara',
                jp: { ruby: 'からの', kana: 'からの', romaji: 'kara no' },
                role: 'particle',
                gloss: { en: 'from', es: 'de parte de' },
              },
            ],
            acceptedTileSequences: [
              ['tomodachi', 'purezento', 'osusume', 'wa', 'arimasuka'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: '〜へのプレゼント (a gift for [person]) plus おすすめはありますか unlocks thoughtful local picks.',
              es: 'Usar 〜へのプレゼント (un regalo para [alguien]) junto con おすすめはありますか suele dar pie a recomendaciones locales muy acertadas.',
            },
            nextNodeId: 'n3_souvenir',
          },
          {
            id: 'c13-2c-budget',
            intent: {
              en: 'Ask politely if they have something a bit less expensive',
              es: 'Preguntar con amabilidad si tienen algo un poco más económico',
            },
            tone: 'direct',
            jp: {
              ruby: 'もう少し[すこし] 安[やす]いものは ありますか。',
              kana: 'もうすこし やすいものは ありますか。',
              romaji: 'Mou sukoshi yasui mono wa arimasu ka.',
              tts: 'もうすこしやすいものはありますか。',
            },
            translation: {
              en: 'Do you have something a little less expensive?',
              es: '¿Tienen algo un poco más económico?',
            },
            tiles: [
              {
                id: 'mousukoshi',
                jp: { ruby: 'もう少し[すこし]', kana: 'もうすこし', romaji: 'mou sukoshi' },
                role: 'expr',
                gloss: { en: 'a little more', es: 'un poco más' },
              },
              {
                id: 'yasui',
                jp: { ruby: '安[やす]いもの', kana: 'やすいもの', romaji: 'yasui mono' },
                role: 'adj',
                gloss: { en: 'inexpensive item', es: 'algo económico' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula de tema' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'do you have?', es: '¿tienen?' },
              },
              {
                id: 'dist-takai',
                jp: { ruby: '高[たか]いもの', kana: 'たかいもの', romaji: 'takai mono' },
                role: 'adj',
                gloss: { en: 'expensive item', es: 'algo caro' },
              },
            ],
            acceptedTileSequences: [
              ['mousukoshi', 'yasui', 'wa', 'arimasuka'],
            ],
            rapportDelta: 0,
            culturalNote: {
              en: 'Softening 安[やす]い (cheap) with もう少[すこ]し (a little more) keeps budget questions completely polite in Japan.',
              es: 'Suavizar 安[やす]い (barato) con もう少[すこ]し (un poco más) hace que consultar por algo más accesible suene totalmente cortés en Japón.',
            },
            nextNodeId: 'n3_souvenir',
          },
        ],
      },

      n3_fitting: {
        id: 'n3_fitting',
        stepNumber: 3,
        npcMood: 'warm',
        stageDirection: {
          en: 'Rina returns from the stockroom holding a fresh garment on a wooden hanger, gesturing toward the curtained fitting room.',
          es: 'Rina vuelve del depósito con una prenda impecable en una percha de madera y te señala el probador con cortina.',
        },
        npcLine: {
          ruby: 'お待[ま]たせしました！こちらが ご希望[きぼう]の サイズです。よかったら どうぞ。',
          kana: 'おまたせしました！こちらが ごきぼうの サイズです。よかったら どうぞ。',
          romaji:
            'Omatase shimashita! Kochira ga gokibou no saizu desu. Yokattara douzo.',
          tts: 'おまたせしました！こちらがごきぼうのサイズです。よかったらどうぞ。',
        },
        npcTranslation: {
          en: 'Thank you for waiting! Here is the size you wanted. Please go right ahead if you would like.',
          es: '¡Disculpe la espera! Aquí tiene la talla que pidió. Adelante, pruébesela cuando guste.',
        },
        prompt: {
          en: 'You want to check how the jacket fits. What do you say?',
          es: 'Quieres ver cómo te queda la chaqueta. ¿Qué dices?',
        },
        choices: [
          {
            id: 'c13-3f-tryon',
            intent: {
              en: 'Politely ask permission to try it on',
              es: 'Pedir permiso con cortesía para probártela',
            },
            tone: 'polite',
            jp: {
              ruby: '試[し]着[ちゃく]しても いいですか。',
              kana: 'しちゃくしても いいですか。',
              romaji: 'Shichaku shite mo ii desu ka.',
              tts: 'しちゃくしてもいいですか。',
            },
            translation: {
              en: 'May I try this on?',
              es: '¿Me la puedo probar?',
            },
            tiles: [
              {
                id: 'shichaku',
                jp: { ruby: '試[し]着[ちゃく]', kana: 'しちゃく', romaji: 'shichaku' },
                role: 'noun',
                gloss: { en: 'trying on clothes', es: 'probarse ropa' },
              },
              {
                id: 'shitemo',
                jp: { ruby: 'しても', kana: 'しても', romaji: 'shite mo' },
                role: 'verb',
                gloss: { en: 'even if I do', es: 'si hago' },
              },
              {
                id: 'iidesuka',
                jp: { ruby: 'いいですか', kana: 'いいですか', romaji: 'ii desu ka' },
                role: 'expr',
                gloss: { en: 'is it okay?', es: '¿está bien?' },
              },
              {
                id: 'dist-dame',
                jp: { ruby: 'だめですか', kana: 'だめですか', romaji: 'dame desu ka' },
                role: 'expr',
                gloss: { en: 'is it not allowed?', es: '¿no se puede?' },
              },
              {
                id: 'dist-yoyaku',
                jp: { ruby: '予約[よやく]', kana: 'よやく', romaji: 'yoyaku' },
                role: 'noun',
                gloss: { en: 'reservation', es: 'reserva' },
              },
            ],
            acceptedTileSequences: [['shichaku', 'shitemo', 'iidesuka']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Asking 試着[しちゃく]してもいいですか prompts staff to open the fitting curtain and remind you of slippers or face covers if needed.',
              es: 'Preguntar 試着[しちゃく]してもいいですか hace que el personal te abra el probador y te indique si hay pantuflas o protector facial.',
            },
            nextNodeId: 'n4_checkout',
          },
          {
            id: 'c13-3f-shoes',
            intent: {
              en: 'Step straight into the fitting room with your sneakers on',
              es: 'Entrar directo al probador sin quitarte las zapatillas',
            },
            tone: 'casual',
            jp: {
              ruby: 'これ、今[いま] 着[き]てみますね！',
              kana: 'これ、いま きてみますね！',
              romaji: 'Kore, ima kite mimasu ne!',
              tts: 'これ、いまきてみますね！',
            },
            translation: {
              en: 'I will try this on right now!',
              es: '¡Me la pruebo ahora mismo!',
            },
            tiles: [
              {
                id: 'kore',
                jp: { ruby: 'これ、', kana: 'これ、', romaji: 'kore,' },
                role: 'noun',
                gloss: { en: 'this', es: 'esto' },
              },
              {
                id: 'ima',
                jp: { ruby: '今[いま]', kana: 'いま', romaji: 'ima' },
                role: 'time',
                gloss: { en: 'now', es: 'ahora' },
              },
              {
                id: 'kite',
                jp: { ruby: '着[き]て', kana: 'きて', romaji: 'kite' },
                role: 'verb',
                gloss: { en: 'wear (te-form)', es: 'ponerse' },
              },
              {
                id: 'mimasune',
                jp: { ruby: 'みますね', kana: 'みますね', romaji: 'mimasu ne' },
                role: 'verb',
                gloss: { en: 'will try doing', es: 'voy a probar' },
              },
              {
                id: 'dist-tabete',
                jp: { ruby: '食[た]べて', kana: 'たべて', romaji: 'tabete' },
                role: 'verb',
                gloss: { en: 'eat (te-form)', es: 'comer' },
              },
            ],
            acceptedTileSequences: [['kore', 'ima', 'kite', 'mimasune']],
            rapportDelta: -1,
            culturalNote: {
              en: 'In Japan, fitting rooms are treated like a home entryway: always slip off your shoes on the mat outside before stepping onto the carpet!',
              es: 'En Japón, los probadores se respetan como la entrada de una casa: ¡quítate siempre el calzado sobre la alfombrita de afuera antes de pisar adentro!',
            },
            nextNodeId: 'n4_etiquette',
          },
          {
            id: 'c13-3f-takeit',
            intent: {
              en: 'Say the fit looks great already and you will take it',
              es: 'Decir que se ve perfecta y que te la llevas',
            },
            tone: 'warm',
            jp: {
              ruby: 'ちょうど よさそうです。これに します！',
              kana: 'ちょうど よさそうです。これに します！',
              romaji: 'Choudo yosasou desu. Kore ni shimasu!',
              tts: 'ちょうどよさそうです。これにします！',
            },
            translation: {
              en: 'It looks just right. I will take this one!',
              es: 'Se ve perfecta. ¡Me llevo esta!',
            },
            tiles: [
              {
                id: 'choudo',
                jp: { ruby: 'ちょうど', kana: 'ちょうど', romaji: 'choudo' },
                role: 'expr',
                gloss: { en: 'just right', es: 'justo / a medida' },
              },
              {
                id: 'yosasou',
                jp: { ruby: 'よさそうです。', kana: 'よさそうです。', romaji: 'yosasou desu.' },
                role: 'adj',
                gloss: { en: 'looks good', es: 'se ve bien' },
              },
              {
                id: 'koreni',
                jp: { ruby: 'これに', kana: 'これに', romaji: 'kore ni' },
                role: 'noun',
                gloss: { en: 'on this one', es: 'por esta' },
              },
              {
                id: 'shimasu',
                jp: { ruby: 'します', kana: 'します', romaji: 'shimasu' },
                role: 'verb',
                gloss: { en: 'I decide / take', es: 'elijo / me llevo' },
              },
              {
                id: 'dist-koreo',
                jp: { ruby: 'これを', kana: 'これを', romaji: 'kore o' },
                role: 'noun',
                gloss: { en: 'this (object)', es: 'esto (objeto)' },
              },
            ],
            acceptedTileSequences: [['choudo', 'yosasou', 'koreni', 'shimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'これにします ("I will decide on this one") is the cleanest, most natural way to say "I will take it" in any shop.',
              es: 'これにします ("me decido por esto") es la forma más natural de decir "me lo llevo" en cualquier tienda.',
            },
            nextNodeId: 'n4_checkout',
          },
        ],
      },

      n3_souvenir: {
        id: 'n3_souvenir',
        stepNumber: 3,
        npcMood: 'warm',
        stageDirection: {
          en: 'Rina lays out hand-dyed tenugui cloths and soft merino scarves patterned with subtle wave motifs.',
          es: 'Rina extiende paños tenugui teñidos a mano y bufandas suaves de merino con sutiles motivos de olas.',
        },
        npcLine: {
          ruby: 'こちらは 軽[かる]くて 荷物[にもつ]に なりませんよ。どの 色[いろ]が お好[この]みですか。',
          kana: 'こちらは かるくて にもつに なりませんよ。どの いろが おこのみですか。',
          romaji:
            'Kochira wa karukute nimotsu ni narimasen yo. Dono iro ga okonomi desu ka.',
          tts: 'こちらはかるくてにもつになりませんよ。どのいろがおこのみですか。',
        },
        npcTranslation: {
          en: 'These are light and will not weigh down your luggage. Which color do you prefer?',
          es: 'Son bien livianos y casi no ocupan lugar en el equipaje. ¿Qué color prefiere?',
        },
        prompt: {
          en: 'You love the deep indigo wave pattern. How do you proceed?',
          es: 'Te encanta el estampado de olas en azul índigo. ¿Qué haces ahora?',
        },
        choices: [
          {
            id: 'c13-3s-price',
            intent: {
              en: 'Point to the blue one and ask how much it costs',
              es: 'Señalar el azul y preguntar cuánto cuesta',
            },
            tone: 'polite',
            jp: {
              ruby: 'この 青[あお]いの、いくらですか。',
              kana: 'この あおいの、いくらですか。',
              romaji: 'Kono aoi no, ikura desu ka.',
              tts: 'このあおいの、いくらですか。',
            },
            translation: {
              en: 'How much is this blue one?',
              es: '¿Cuánto cuesta este azul?',
            },
            tiles: [
              {
                id: 'kono',
                jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
                role: 'adj',
                gloss: { en: 'this', es: 'este' },
              },
              {
                id: 'aoino',
                jp: { ruby: '青[あお]いの、', kana: 'あおいの、', romaji: 'aoi no,' },
                role: 'adj',
                gloss: { en: 'blue one', es: 'el azul' },
              },
              {
                id: 'ikura',
                jp: { ruby: 'いくら', kana: 'いくら', romaji: 'ikura' },
                role: 'expr',
                gloss: { en: 'how much', es: 'cuánto' },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'expr',
                gloss: { en: 'is it?', es: '¿es / cuesta?' },
              },
              {
                id: 'dist-doko',
                jp: { ruby: 'どこ', kana: 'どこ', romaji: 'doko' },
                role: 'expr',
                gloss: { en: 'where', es: 'dónde' },
              },
            ],
            acceptedTileSequences: [['kono', 'aoino', 'ikura', 'desuka']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Adding の after an い-adjective (青[あお]いの = "the blue one") is a quick everyday shortcut when pointing at items.',
              es: 'Agregar の después de un adjetivo en い (青[あお]いの = "el azul") es un atajo muy práctico al señalar artículos.',
            },
            nextNodeId: 'n4_checkout',
          },
          {
            id: 'c13-3s-try',
            intent: {
              en: 'Ask if you may try draping the scarf on to see the color',
              es: 'Preguntar si puedes probarte la bufanda para ver cómo queda el color',
            },
            tone: 'polite',
            jp: {
              ruby: 'ちょっと 試[し]着[ちゃく]しても いいですか。',
              kana: 'ちょっと しちゃくしても いいですか。',
              romaji: 'Chotto shichaku shite mo ii desu ka.',
              tts: 'ちょっとしちゃくしてもいいですか。',
            },
            translation: {
              en: 'May I try this on briefly?',
              es: '¿Me la puedo probar un momentito?',
            },
            tiles: [
              {
                id: 'chotto',
                jp: { ruby: 'ちょっと', kana: 'ちょっと', romaji: 'chotto' },
                role: 'expr',
                gloss: { en: 'briefly / a bit', es: 'un momentito' },
              },
              {
                id: 'shichaku',
                jp: { ruby: '試[し]着[ちゃく]', kana: 'しちゃく', romaji: 'shichaku' },
                role: 'noun',
                gloss: { en: 'trying on', es: 'probarse' },
              },
              {
                id: 'shitemo',
                jp: { ruby: 'しても', kana: 'しても', romaji: 'shite mo' },
                role: 'verb',
                gloss: { en: 'even if I do', es: 'si lo hago' },
              },
              {
                id: 'iidesuka',
                jp: { ruby: 'いいですか', kana: 'いいですか', romaji: 'ii desu ka' },
                role: 'expr',
                gloss: { en: 'is it okay?', es: '¿está bien?' },
              },
              {
                id: 'dist-kaite',
                jp: { ruby: '書[か]いても', kana: 'かいても', romaji: 'kaite mo' },
                role: 'verb',
                gloss: { en: 'even if I write', es: 'si escribo' },
              },
            ],
            acceptedTileSequences: [
              ['chotto', 'shichaku', 'shitemo', 'iidesuka'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'Even for scarves or hats, asking ちょっと試着[しちゃく]してもいいですか is appreciated—staff will often bring a handheld mirror!',
              es: 'Incluso con bufandas o sombreros, preguntar ちょっと試着[しちゃく]してもいいですか es un gesto muy valorado; ¡a menudo te acercan un espejo de mano!',
            },
            nextNodeId: 'n4_checkout',
          },
          {
            id: 'c13-3s-one',
            intent: {
              en: 'Pick one patterned handkerchief and ask to buy it',
              es: 'Elegir un pañuelo estampado y pedir llevarlo',
            },
            tone: 'warm',
            jp: {
              ruby: 'この ハンカチを 一[ひと]つ お願[ねが]いします。',
              kana: 'この ハンカチを ひとつ おねがいします。',
              romaji: 'Kono hankachi o hitotsu onegaishimasu.',
              tts: 'このハンカチをひとつおねがいします。',
            },
            translation: {
              en: 'One of this handkerchief, please.',
              es: 'Uno de estos pañuelos, por favor.',
            },
            tiles: [
              {
                id: 'kono',
                jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
                role: 'adj',
                gloss: { en: 'this', es: 'este' },
              },
              {
                id: 'hankachi',
                jp: { ruby: 'ハンカチ', kana: 'ハンカチ', romaji: 'hankachi' },
                role: 'noun',
                gloss: { en: 'handkerchief', es: 'pañuelo' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula de objeto' },
              },
              {
                id: 'hitotsu',
                jp: { ruby: '一[ひと]つ', kana: 'ひとつ', romaji: 'hitotsu', tts: 'ひとつ' },
                role: 'noun',
                gloss: { en: 'one (item)', es: 'uno (objeto)' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'dist-hitori',
                jp: { ruby: '一[ひと]人[り]', kana: 'ひとり', romaji: 'hitori', tts: 'ひとり' },
                role: 'noun',
                gloss: { en: 'one person', es: 'una persona' },
              },
            ],
            acceptedTileSequences: [
              ['kono', 'hankachi', 'o', 'hitotsu', 'onegaishimasu'],
            ],
            rapportDelta: 1,
            culturalNote: {
              en: '一[ひと]つ (hitotsu) counts general items; be careful not to mix it up with 一人[ひとり] (hitori, one person).',
              es: '一[ひと]つ (hitotsu) sirve para contar objetos en general; ten cuidado de no confundirlo con 一人[ひとり] (hitori, una persona).',
            },
            nextNodeId: 'n4_checkout',
          },
        ],
      },

      n4_etiquette: {
        id: 'n4_etiquette',
        stepNumber: 4,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Just as your sneaker touches the fitting-room carpet, Rina steps over with an apologetic bow and points to the tidy floor mat.',
          es: 'Justo cuando tu zapatilla roza la alfombra del probador, Rina se acerca con una leve reverencia y señala la alfombrita de la entrada.',
        },
        npcLine: {
          ruby: 'あっ、お客様[きゃくさま]、恐[おそ]れ入[い]ります！靴[くつ]を 脱[ぬ]いで 入[はい]っていただけますか。',
          kana: 'あっ、おきゃくさま、おそれいります！くつを ぬいで はいっていただけますか。',
          romaji:
            'A, okyakusama, osoreirimasu! Kutsu o nuide haitte itadakemasu ka.',
          tts: 'あっ、おきゃくさま、おそれいります！くつをぬいではいっていただけますか。',
        },
        npcTranslation: {
          en: 'Oh, excuse me! Could you please take off your shoes before stepping inside?',
          es: '¡Ay, disculpe! ¿Podría quitarse los zapatos antes de entrar?',
        },
        prompt: {
          en: 'Oops—classic Japan fitting-room etiquette! How do you react?',
          es: '¡Uy, clásica norma de los probadores en Japón! ¿Cómo reaccionas?',
        },
        choices: [
          {
            id: 'c13-4e-apologize',
            intent: {
              en: 'Apologize warmly and slip off your shoes right away',
              es: 'Disculparte con amabilidad y quitarte los zapatos de inmediato',
            },
            tone: 'polite',
            jp: {
              ruby: 'あっ、すみません！すぐ 靴[くつ]を 脱[ぬ]ぎますね。',
              kana: 'あっ、すみません！すぐ くつを ぬぎますね。',
              romaji: 'A, sumimasen! Sugu kutsu o nugimasu ne.',
              tts: 'あっ、すみません！すぐくつをぬぎますね。',
            },
            translation: {
              en: 'Oh, I am sorry! I will take off my shoes right away.',
              es: '¡Ay, disculpe! Enseguida me quito los zapatos.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'あっ、すみません！', kana: 'あっ、すみません！', romaji: 'a, sumimasen!' },
                role: 'expr',
                gloss: { en: 'oh, sorry!', es: '¡ay, perdón!' },
              },
              {
                id: 'sugu',
                jp: { ruby: 'すぐ', kana: 'すぐ', romaji: 'sugu' },
                role: 'time',
                gloss: { en: 'right away', es: 'enseguida' },
              },
              {
                id: 'kutsu',
                jp: { ruby: '靴[くつ]', kana: 'くつ', romaji: 'kutsu' },
                role: 'noun',
                gloss: { en: 'shoes', es: 'zapatos' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula de objeto' },
              },
              {
                id: 'nugimasu',
                jp: { ruby: '脱[ぬ]ぎますね', kana: 'ぬぎますね', romaji: 'nugimasu ne' },
                role: 'verb',
                gloss: { en: 'will take off', es: 'me los quito' },
              },
              {
                id: 'dist-hakimasu',
                jp: { ruby: '履[は]きますね', kana: 'はきますね', romaji: 'hakimasu ne' },
                role: 'verb',
                gloss: { en: 'will put on', es: 'me los pongo' },
              },
            ],
            acceptedTileSequences: [
              ['sumimasen', 'sugu', 'kutsu', 'o', 'nugimasu'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'A quick smile and すみません instantly melts any awkwardness—staff know foreign visitors are learning the local rhythm.',
              es: 'Una sonrisa y un すみません disipan cualquier incomodidad al instante; el personal entiende perfectamente que los viajeros están aprendiendo las costumbres locales.',
            },
            nextNodeId: 'ending_silver',
          },
          {
            id: 'c13-4e-skip',
            intent: {
              en: 'Get flustered and say "Never mind, I will not try it on"',
              es: 'Incomodarte y decir "Mejor no, ya no me la pruebo"',
            },
            tone: 'direct',
            jp: {
              ruby: 'いいです、もう 試[し]着[ちゃく]しません。',
              kana: 'いいです、もう しちゃくしません。',
              romaji: 'Ii desu, mou shichaku shimasen.',
              tts: 'いいです、もうしちゃくしません。',
            },
            translation: {
              en: 'Never mind, I will not try it on anymore.',
              es: 'No importa, ya no me la pruebo.',
            },
            tiles: [
              {
                id: 'iidesu',
                jp: { ruby: 'いいです、', kana: 'いいです、', romaji: 'ii desu,' },
                role: 'expr',
                gloss: { en: 'never mind / no thanks', es: 'no importa / así está bien' },
              },
              {
                id: 'mou',
                jp: { ruby: 'もう', kana: 'もう', romaji: 'mou' },
                role: 'time',
                gloss: { en: 'anymore / already', es: 'ya (no)' },
              },
              {
                id: 'shichaku',
                jp: { ruby: '試[し]着[ちゃく]', kana: 'しちゃく', romaji: 'shichaku' },
                role: 'noun',
                gloss: { en: 'trying on', es: 'probarse' },
              },
              {
                id: 'shimasen',
                jp: { ruby: 'しません', kana: 'しません', romaji: 'shimasen' },
                role: 'verb',
                gloss: { en: 'will not do', es: 'no lo haré' },
              },
              {
                id: 'dist-shimasu',
                jp: { ruby: 'します', kana: 'します', romaji: 'shimasu' },
                role: 'verb',
                gloss: { en: 'will do', es: 'lo haré' },
              },
            ],
            acceptedTileSequences: [['iidesu', 'mou', 'shichaku', 'shimasen']],
            rapportDelta: -1,
            culturalNote: {
              en: 'いいです sounds curt when paired with a sharp negative. No need to feel embarrassed—next time just slip off your shoes and smile!',
              es: 'いいです suena cortante cuando acompaña una negativa seca. No hace falta avergonzarse: ¡la próxima vez quítate los zapatos y sonríe!',
            },
            nextNodeId: 'ending_detour',
          },
        ],
      },

      n4_checkout: {
        id: 'n4_checkout',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'At the wooden counter, Rina folds your chosen piece carefully in tissue paper and smiles warmly.',
          es: 'En el mostrador de madera, Rina dobla con cuidado la prenda que elegiste en papel de seda y te sonríe.',
        },
        npcLine: {
          ruby: 'すごく お似合[にあ]いですね！お会計[かいけい]は こちらで 承[うけたまわ]ります。ご要望[ようぼう]は ありますか。',
          kana: 'すごく おにあいですね！おかいけいは こちらで うけたまわります。ごようぼうは ありますか。',
          romaji:
            'Sugoku oniai desu ne! Okaikei wa kochira de uketamawarimasu. Goyoubou wa arimasu ka.',
          tts: 'すごくおにあいですね！おかいけいはこちらでうけたまわります。ごようぼうはありますか。',
        },
        npcTranslation: {
          en: 'It suits you wonderfully! I can ring you up right here. Do you have any special requests?',
          es: '¡Le queda espectacular! Le cobro por aquí mismo. ¿Necesita algo en especial?',
        },
        prompt: {
          en: 'Time to check out! Ask for gift wrapping, tax-free, or keep it simple.',
          es: '¡Hora de pasar por caja! Pide envoltorio para regalo, compra tax-free o llévalo así sin vueltas.',
        },
        choices: [
          {
            id: 'c13-4c-giftwrap',
            intent: {
              en: 'Politely ask her to wrap it as a gift',
              es: 'Pedirle con cortesía que lo envuelva para regalo',
            },
            tone: 'polite',
            jp: {
              ruby: 'プレゼント用[よう]に 包[つつ]んで いただけますか。',
              kana: 'プレゼントように つつんで いただけますか。',
              romaji: 'Purezento-you ni tsutsunde itadakemasu ka.',
              tts: 'プレゼントようにつつんでいただけますか。',
            },
            translation: {
              en: 'Could you please wrap it as a gift?',
              es: '¿Me lo podría envolver para regalo, por favor?',
            },
            tiles: [
              {
                id: 'purezento',
                jp: { ruby: 'プレゼント用[よう]', kana: 'プレゼントよう', romaji: 'purezento-you' },
                role: 'noun',
                gloss: { en: 'for a gift', es: 'para regalo' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'as / for', es: 'como / para' },
              },
              {
                id: 'tsutsunde',
                jp: { ruby: '包[つつ]んで', kana: 'つつんで', romaji: 'tsutsunde' },
                role: 'verb',
                gloss: { en: 'wrap (te-form)', es: 'envolver' },
              },
              {
                id: 'itadakemasuka',
                jp: { ruby: 'いただけますか', kana: 'いただけますか', romaji: 'itadakemasu ka' },
                role: 'expr',
                gloss: { en: 'could you kindly?', es: '¿podría, por favor?' },
              },
              {
                id: 'dist-o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula de objeto' },
              },
              {
                id: 'dist-akete',
                jp: { ruby: '開[あ]けて', kana: 'あけて', romaji: 'akete', tts: 'あけて' },
                role: 'verb',
                gloss: { en: 'open (te-form)', es: 'abrir' },
              },
            ],
            acceptedTileSequences: [
              ['purezento', 'ni', 'tsutsunde', 'itadakemasuka'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'Japanese gift wrapping (ラッピング / プレゼント用[よう]に包[つつ]む) is an art form—often complimentary with crisp ribbons and a spare carry bag.',
              es: 'Envolver regalos en Japón es todo un arte: suele ser gratuito e incluye cintas impecables y una bolsa extra para entregarlo.',
            },
            nextNodeId: 'ending_gold',
          },
          {
            id: 'c13-4c-taxfree',
            intent: {
              en: 'Ask if tax-free shopping is available with your passport',
              es: 'Preguntar si ofrecen compra libre de impuestos con pasaporte',
            },
            tone: 'polite',
            jp: {
              ruby: '免税[めんぜい]は できますか。パスポートが あります。',
              kana: 'めんぜいは できますか。パスポートが あります。',
              romaji: 'Menzei wa dekimasu ka. Pasupooto ga arimasu.',
              tts: 'めんぜいはできますか。パスポートがあります。',
            },
            translation: {
              en: 'Is tax-free available? I have my passport.',
              es: '¿Se puede comprar tax-free? Tengo mi pasaporte conmigo.',
            },
            tiles: [
              {
                id: 'menzei',
                jp: { ruby: '免税[めんぜい]', kana: 'めんぜい', romaji: 'menzei' },
                role: 'noun',
                gloss: { en: 'tax-free', es: 'libre de impuestos' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula de tema' },
              },
              {
                id: 'dekimasuka',
                jp: { ruby: 'できますか。', kana: 'できますか。', romaji: 'dekimasu ka.' },
                role: 'verb',
                gloss: { en: 'is it possible?', es: '¿se puede?' },
              },
              {
                id: 'pasupooto',
                jp: { ruby: 'パスポートが', kana: 'パスポートが', romaji: 'pasupooto ga' },
                role: 'noun',
                gloss: { en: 'passport (subject)', es: 'pasaporte' },
              },
              {
                id: 'arimasu',
                jp: { ruby: 'あります', kana: 'あります', romaji: 'arimasu' },
                role: 'verb',
                gloss: { en: 'I have', es: 'tengo' },
              },
              {
                id: 'dist-imasu',
                jp: { ruby: 'います', kana: 'います', romaji: 'imasu' },
                role: 'verb',
                gloss: { en: 'exists (living)', es: 'hay (seres vivos)' },
              },
            ],
            acceptedTileSequences: [
              ['menzei', 'wa', 'dekimasuka', 'pasupooto', 'arimasu'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'Bring your physical passport (not a photo) for 免税[めんぜい] (tax-free) counters on purchases over ¥5,000!',
              es: 'Lleva siempre tu pasaporte físico (no una foto) para acceder al beneficio 免税[めんぜい] (tax-free) en compras superiores a 5000 yenes.',
            },
            nextNodeId: 'ending_gold',
          },
          {
            id: 'c13-4c-simple',
            intent: {
              en: 'Keep it simple—no wrapping needed, pay by card',
              es: 'Llevarlo sin vueltas: sin envoltorio y pagar con tarjeta',
            },
            tone: 'warm',
            jp: {
              ruby: 'そのままで 大丈夫[だいじょうぶ]です。カードで お願[ねが]いします。',
              kana: 'そのままで だいじょうぶです。カードで おねがいします。',
              romaji: 'Sono mama de daijoubu desu. Kaado de onegaishimasu.',
              tts: 'そのままでだいじょうぶです。カードでおねがいします。',
            },
            translation: {
              en: 'Just as it is will be fine. By card, please.',
              es: 'Así tal cual está perfecto. Con tarjeta, por favor.',
            },
            tiles: [
              {
                id: 'sonomama',
                jp: { ruby: 'そのままで', kana: 'そのままで', romaji: 'sono mama de' },
                role: 'expr',
                gloss: { en: 'just as it is', es: 'así tal cual' },
              },
              {
                id: 'daijoubu',
                jp: { ruby: '大丈夫[だいじょうぶ]です。', kana: 'だいじょうぶです。', romaji: 'daijoubu desu.' },
                role: 'adj',
                gloss: { en: 'it is fine', es: 'está bien' },
              },
              {
                id: 'kaadode',
                jp: { ruby: 'カードで', kana: 'カードで', romaji: 'kaado de' },
                role: 'noun',
                gloss: { en: 'by card', es: 'con tarjeta' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'dist-kaadoo',
                jp: { ruby: 'カードを', kana: 'カードを', romaji: 'kaado o' },
                role: 'noun',
                gloss: { en: 'card (object)', es: 'tarjeta (objeto)' },
              },
            ],
            acceptedTileSequences: [
              ['sonomama', 'daijoubu', 'kaadode', 'onegaishimasu'],
            ],
            rapportDelta: 1,
            culturalNote: {
              en: 'そのままで大丈夫[だいじょうぶ]です ("as-is is fine") is magic at Japanese checkouts when you want to skip extra packaging or bags.',
              es: 'そのままで大丈夫[だいじょうぶ]です ("así tal cual está bien") es ideal en la caja cuando prefieres evitar bolsas o envoltorios extra.',
            },
            nextNodeId: 'ending_silver',
          },
        ],
      },
    },
    endings: {
      ending_gold: {
        id: 'ending_gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Perfect Fit, Ribbon-Wrapped',
          es: 'Talla perfecta y envuelto para regalo',
        },
        stampLabel: {
          en: 'Aoyama Boutique Ribbon',
          es: 'Cinta de la boutique de Aoyama',
        },
        closingLine: {
          ruby: 'きれいに お包[つつ]みしました！すてきな 旅[たび]に なりますように。また お越[こ]しくださいませ！',
          kana: 'きれいに おつつみしました！すてきな たびに なりますように。また おこしくださいませ！',
          romaji:
            'Kirei ni otsutsumi shimashita! Suteki na tabi ni narimasu you ni. Mata okoshi kudasaimase!',
          tts: 'きれいにおつつみしました！すてきなたびになりますように。またおこしくださいませ！',
        },
        closingTranslation: {
          en: 'I have wrapped it neatly for you! Wishing you a wonderful trip. Please visit us again!',
          es: '¡Ya quedó envuelto con mucho cuidado! Le deseo un viaje maravilloso. ¡Vuelva pronto!',
        },
        summary: {
          en: 'Rina walks your ribboned paper bag all the way to the doorway and bows as the wooden chime rings behind you. You found the ideal fit and a thoughtful Tokyo keepsake!',
          es: 'Rina te acompaña hasta la puerta llevando tu bolsa de papel con cinta y hace una reverencia mientras suena la campanilla. ¡Encontraste la talla ideal y un recuerdo especial de Tokio!',
        },
        culturalTakeaway: {
          en: 'Japanese boutique staff often carry your bag to the shop exit (お見送[みおく]り) as a warm send-off—just accept it with a smile and ありがとうございます!',
          es: 'En las boutiques japonesas es habitual que el personal te acompañe y te entregue la bolsa en la salida (お見送[みおく]り) como gesto de hospitalidad; recíbela con una sonrisa y un ありがとうございます.',
        },
        xpReward: 120,
      },
      ending_silver: {
        id: 'ending_silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Stress-Free Shōtengai Find',
          es: 'Hallazgo sin estrés en la boutique',
        },
        stampLabel: {
          en: 'Indigo Keepsake Tag',
          es: 'Etiqueta índigo de Tokio',
        },
        closingLine: {
          ruby: 'ありがとうございました！お気[き]をつけて、ゆっくり 街[まち]歩[ある]きを 楽[たの]しんでくださいね。',
          kana: 'ありがとうございました！おきをつけて、ゆっくり まちあるきを たのしんでくださいね。',
          romaji:
            'Arigatou gozaimashita! Oki o tsukete, yukkuri machiaruki o tanoshinde kudasai ne.',
          tts: 'ありがとうございました！おきをつけて、ゆっくりまちあるきをたのしんでくださいね。',
        },
        closingTranslation: {
          en: 'Thank you very much! Take care, and enjoy strolling around the neighborhood.',
          es: '¡Muchas gracias! Cuídese mucho y disfrute del paseo por el barrio.',
        },
        summary: {
          en: 'You navigated the shop at your own pace, recovered smoothly when needed, and walked out with a light, stylish souvenir tucked into your bag.',
          es: 'Recorriste la tienda a tu propio ritmo, saliste adelante con soltura y te fuiste con un recuerdo liviano y con estilo guardado en tu bolso.',
        },
        culturalTakeaway: {
          en: 'Phrases like 見[み]ているだけです and そのままで大丈夫[だいじょうぶ]です keep Tokyo shopping completely relaxed and pressure-free.',
          es: 'Frases como 見[み]ているだけです y そのままで大丈夫[だいじょうぶ]です hacen que comprar en Tokio sea mucho más relajado y sin presión.',
        },
        xpReward: 90,
      },
      ending_detour: {
        id: 'ending_detour',
        tier: 'detour',
        npcMood: 'hesitant',
        title: {
          en: 'The Shoes-Off Fitting Room Lesson',
          es: 'La lección del probador sin zapatos',
        },
        stampLabel: {
          en: 'Fitting Room Etiquette Note',
          es: 'Nota de etiqueta del probador',
        },
        closingLine: {
          ruby: 'いえいえ、お気[き]になさらないでくださいね！また いつでも お気軽[きがる]に どうぞ。',
          kana: 'いえいえ、おきになさらないでくださいね！また いつでも おきがるに どうぞ。',
          romaji:
            'Ieie, oki ni nasaranaide kudasai ne! Mata itsudemo okigaru ni douzo.',
          tts: 'いえいえ、おきになさらないでくださいね！またいつでもおきがるにどうぞ。',
        },
        closingTranslation: {
          en: 'Oh, please do not worry about it at all! Feel free to drop by again anytime.',
          es: '¡Por favor, no se preocupe para nada! Vuelva con toda confianza cuando quiera.',
        },
        summary: {
          en: 'You left empty-handed this time, laughing softly at yourself on the sidewalk—now you will never forget the shoes-off mat at Japanese fitting rooms!',
          es: 'Esta vez saliste con las manos vacías, riéndote un poco al salir a la acera... ¡pero jamás volverás a olvidar la alfombrita para descalzarse en los probadores japoneses!',
        },
        culturalTakeaway: {
          en: 'Always ask 試着[しちゃく]してもいいですか and slip off your shoes on the small mat before entering a Japanese fitting room—and keep a smile if reminded!',
          es: 'Pregunta siempre 試着[しちゃく]してもいいですか y quítate el calzado en la alfombrita antes de entrar a un probador en Japón; ¡y si te lo recuerdan, sonríe sin avergonzarte!',
        },
        xpReward: 70,
      },
    },
    keyPhrases: [
      {
        id: 'kp13-1',
        jp: {
          ruby: 'ちょっと 見[み]ているだけです。',
          kana: 'ちょっと みているだけです。',
          romaji: 'Chotto mite iru dake desu.',
          tts: 'ちょっとみているだけです。',
        },
        meaning: {
          en: 'I am just looking for now.',
          es: 'Solo estoy mirando un poco.',
        },
        note: {
          en: 'Warm, polite way to browse at your own pace.',
          es: 'Forma amable y natural de mirar sin presión.',
        },
      },
      {
        id: 'kp13-2',
        jp: {
          ruby: 'もっと 大[おお]きい サイズは ありますか。',
          kana: 'もっと おおきい サイズは ありますか。',
          romaji: 'Motto ookii saizu wa arimasu ka.',
          tts: 'もっとおおきいサイズはありますか。',
        },
        meaning: {
          en: 'Do you have a larger size?',
          es: '¿Tienen una talla más grande?',
        },
        note: {
          en: 'Swap 大[おお]きい for 小[ちい]さい (smaller) or ほかの色[いろ] (another color).',
          es: 'Cambia 大[おお]きい por 小[ちい]さい (más pequeña) o ほかの色[いろ] (otro color).',
        },
      },
      {
        id: 'kp13-3',
        jp: {
          ruby: '試[し]着[ちゃく]しても いいですか。',
          kana: 'しちゃくしても いいですか。',
          romaji: 'Shichaku shite mo ii desu ka.',
          tts: 'しちゃくしてもいいですか。',
        },
        meaning: {
          en: 'May I try this on?',
          es: '¿Me lo puedo probar?',
        },
        note: {
          en: 'Remember to slip off your shoes before stepping onto the fitting-room mat.',
          es: 'Recuerda quitarte los zapatos antes de pisar la alfombra del probador.',
        },
      },
      {
        id: 'kp13-4',
        jp: {
          ruby: 'プレゼント用[よう]に 包[つつ]んで いただけますか。',
          kana: 'プレゼントように つつんで いただけますか。',
          romaji: 'Purezento-you ni tsutsunde itadakemasu ka.',
          tts: 'プレゼントようにつつんでいただけますか。',
        },
        meaning: {
          en: 'Could you please wrap this as a gift?',
          es: '¿Me lo podría envolver para regalo?',
        },
        note: {
          en: 'Polite 〜ていただけますか request—great for gifts and souvenirs.',
          es: 'Pedido cortés con 〜ていただけますか, ideal para regalos y recuerdos.',
        },
      },
    ],
  },

  // ===========================================================================
  // SCENARIO 14 — Shrine Festival Night (Matsuri)
  // ===========================================================================
  {
    id: 'shrine-festival-visit',
    order: 14,
    category: 'daily',
    difficulty: 'everyday',
    title: {
      en: 'Lanterns, Takoyaki & Shrine Fortunes',
      es: 'Linternas, takoyaki y oráculos del santuario',
    },
    titleJp: {
      ruby: '神社[じんじゃ]の お祭[まつ]り',
      kana: 'じんじゃの おまつり',
      romaji: 'Jinja no omatsuri',
      tts: 'じんじゃのおまつり',
    },
    tagline: {
      en: 'Order sizzling street food, draw an omikuji fortune, and ask for a lantern-lit photo.',
      es: 'Pide comida callejera recién hecha, saca un omikuji y pide que te saquen una foto bajo las linternas.',
    },
    location: {
      en: 'Nezu Shrine Evening Matsuri, Tokyo',
      es: 'Festival nocturno del santuario Nezu, Tokio',
    },
    timeOfDay: {
      en: 'Evening · 7:15 PM',
      es: 'Noche · 19:15',
    },
    backgroundUrl: 'art/scene-festival-night.jpg',
    npc: {
      name: 'Kōta',
      nameJp: {
        ruby: 'こうた',
        kana: 'こうた',
        romaji: 'Kouta',
      },
      role: {
        en: 'Festival stall vendor & neighborhood local',
        es: 'Vendedor de puesto callejero y vecino del barrio',
      },
      voice: 'male',
      avatarEmoji: '🏮',
      accentColor: '#C95A2B',
    },
    startNodeId: 'n1_lanterns',
    nodes: {
      n1_lanterns: {
        id: 'n1_lanterns',
        stepNumber: 1,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Red paper lanterns sway above the stone shrine path. Steam and savory sauce drift from Kōta’s sizzling griddle.',
          es: 'Linternas rojas de papel se balancean sobre el camino de piedra del santuario. El vapor y un tentador aroma a salsa suben desde la plancha chisporroteante de Kōta.',
        },
        npcLine: {
          ruby: 'いらっしゃい！焼[や]きたての たこ焼[や]きと 焼[や]きそば、どうですか！',
          kana: 'いらっしゃい！やきたての たこやきと やきそば、どうですか！',
          romaji:
            'Irasshai! Yakitate no takoyaki to yakisoba, dou desu ka!',
          tts: 'いらっしゃい！やきたてのたこやきとやきそば、どうですか！',
        },
        npcTranslation: {
          en: 'Welcome! How about some piping-hot takoyaki or yakisoba!',
          es: '¡Hola, pasa! ¿Qué tal unos takoyaki o un yakisoba recién salidos de la plancha?',
        },
        prompt: {
          en: 'The festival energy is electric. What do you do first?',
          es: 'La energía del festival es contagiosa. ¿Qué haces primero?',
        },
        choices: [
          {
            id: 'c14-1-takoyaki',
            intent: {
              en: 'Order one piping-hot tray of takoyaki',
              es: 'Pedir una porción de takoyaki bien calientes',
            },
            tone: 'polite',
            jp: {
              ruby: 'たこ焼[や]きを 一[ひと]つ お願[ねが]いします。',
              kana: 'たこやきを ひとつ おねがいします。',
              romaji: 'Takoyaki o hitotsu onegaishimasu.',
              tts: 'たこやきをひとつおねがいします。',
            },
            translation: {
              en: 'One order of takoyaki, please.',
              es: 'Una porción de takoyaki, por favor.',
            },
            tiles: [
              {
                id: 'takoyaki',
                jp: { ruby: 'たこ焼[や]き', kana: 'たこやき', romaji: 'takoyaki' },
                role: 'noun',
                gloss: { en: 'takoyaki', es: 'takoyaki' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula de objeto' },
              },
              {
                id: 'hitotsu',
                jp: { ruby: '一[ひと]つ', kana: 'ひとつ', romaji: 'hitotsu', tts: 'ひとつ' },
                role: 'noun',
                gloss: { en: 'one (order)', es: 'una (porción)' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'dist-ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'to / at', es: 'a / en' },
              },
              {
                id: 'dist-ichimai',
                jp: { ruby: '一[いち]枚[まい]', kana: 'いちまい', romaji: 'ichimai', tts: 'いちまい' },
                role: 'noun',
                gloss: { en: 'one flat sheet', es: 'una hoja / lámina' },
              },
            ],
            acceptedTileSequences: [
              ['takoyaki', 'o', 'hitotsu', 'onegaishimasu'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'At matsuri stalls (屋台[やたい]), [Food] + を一[ひと]つお願[ねが]いします works for almost every tray or skewer—and blowing on hot takoyaki saves your tongue!',
              es: 'En los puestos de festival (屋台[やたい]), [Comida] + を一[ひと]つお願[ねが]いします sirve para casi cualquier plato o brocheta; ¡y no olvides soplar los takoyaki, porque queman!',
            },
            nextNodeId: 'n2_food_stall',
          },
          {
            id: 'c14-1-yakisoba',
            intent: {
              en: 'Order yakisoba and check if it is spicy',
              es: 'Pedir yakisoba y preguntar si es picante',
            },
            tone: 'warm',
            jp: {
              ruby: '焼[や]きそばを 一[ひと]つ ください。辛[から]いですか。',
              kana: 'やきそばを ひとつ ください。からいですか。',
              romaji: 'Yakisoba o hitotsu kudasai. Karai desu ka.',
              tts: 'やきそばをひとつください。からいですか。',
            },
            translation: {
              en: 'One yakisoba, please. Is it spicy?',
              es: 'Un yakisoba, por favor. ¿Es picante?',
            },
            tiles: [
              {
                id: 'yakisoba',
                jp: { ruby: '焼[や]きそば', kana: 'やきそば', romaji: 'yakisoba' },
                role: 'noun',
                gloss: { en: 'yakisoba noodles', es: 'fideos yakisoba' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula de objeto' },
              },
              {
                id: 'hitotsu',
                jp: { ruby: '一[ひと]つ', kana: 'ひとつ', romaji: 'hitotsu', tts: 'ひとつ' },
                role: 'noun',
                gloss: { en: 'one', es: 'uno' },
              },
              {
                id: 'kudasai',
                jp: { ruby: 'ください。', kana: 'ください。', romaji: 'kudasai.' },
                role: 'expr',
                gloss: { en: 'please give me', es: 'por favor, dame' },
              },
              {
                id: 'karai',
                jp: { ruby: '辛[から]いですか', kana: 'からいですか', romaji: 'karai desu ka', tts: 'からいですか' },
                role: 'adj',
                gloss: { en: 'is it spicy?', es: '¿es picante?' },
              },
              {
                id: 'dist-amai',
                jp: { ruby: '甘[あま]いですか', kana: 'あまいですか', romaji: 'amai desu ka' },
                role: 'adj',
                gloss: { en: 'is it sweet?', es: '¿es dulce?' },
              },
            ],
            acceptedTileSequences: [
              ['yakisoba', 'o', 'hitotsu', 'kudasai', 'karai'],
            ],
            rapportDelta: 1,
            culturalNote: {
              en: 'Festival yakisoba is sweet-savory rather than spicy, though red pickled ginger (紅[べに]しょうが) adds a zesty kick.',
              es: 'El yakisoba de festival es más bien agridulce y sabroso que picante, aunque el jengibre rojo encurtido (紅[べに]しょうが) le da un toque intenso.',
            },
            nextNodeId: 'n2_food_stall',
          },
          {
            id: 'c14-1-shrine_first',
            intent: {
              en: 'Ask where to draw an omikuji fortune paper first',
              es: 'Preguntar dónde sacar primero un papel de la suerte (omikuji)',
            },
            tone: 'warm',
            jp: {
              ruby: '先[さき]に おみくじを 引[ひ]きたいです。どこですか。',
              kana: 'さきに おみくじを ひきたいです。どこですか。',
              romaji: 'Saki ni omikuji o hikitai desu. Doko desu ka.',
              tts: 'さきにおみくじをひきたいです。どこですか。',
            },
            translation: {
              en: 'I want to draw a fortune first. Where is it?',
              es: 'Quiero sacar un omikuji primero. ¿Dónde está?',
            },
            tiles: [
              {
                id: 'sakini',
                jp: { ruby: '先[さき]に', kana: 'さきに', romaji: 'saki ni' },
                role: 'time',
                gloss: { en: 'first / ahead', es: 'primero' },
              },
              {
                id: 'omikuji',
                jp: { ruby: 'おみくじを', kana: 'おみくじを', romaji: 'omikuji o' },
                role: 'noun',
                gloss: { en: 'fortune slip (obj)', es: 'papel de la suerte' },
              },
              {
                id: 'hikitai',
                jp: { ruby: '引[ひ]きたいです。', kana: 'ひきたいです。', romaji: 'hikitai desu.' },
                role: 'desire',
                gloss: { en: 'want to draw', es: 'quiero sacar' },
              },
              {
                id: 'dokodesuka',
                jp: { ruby: 'どこですか', kana: 'どこですか', romaji: 'doko desu ka' },
                role: 'expr',
                gloss: { en: 'where is it?', es: '¿dónde está?' },
              },
              {
                id: 'dist-nomitai',
                jp: { ruby: '飲[の]みたいです。', kana: 'のみたいです。', romaji: 'nomitai desu.' },
                role: 'desire',
                gloss: { en: 'want to drink', es: 'quiero beber' },
              },
            ],
            acceptedTileSequences: [
              ['sakini', 'omikuji', 'hikitai', 'dokodesuka'],
            ],
            rapportDelta: 1,
            culturalNote: {
              en: 'In Japanese you "pull/draw" (引[ひ]く) an omikuji fortune—おみくじを引[ひ]く is the exact natural collocation.',
              es: 'En japonés, para sacar un omikuji se usa el verbo 引[ひ]く ("tirar / sacar"), por eso la expresión exacta es おみくじを引[ひ]く.',
            },
            nextNodeId: 'n2_shrine_path',
          },
        ],
      },

      n2_food_stall: {
        id: 'n2_food_stall',
        stepNumber: 2,
        npcMood: 'warm',
        stageDirection: {
          en: 'Kōta deftly brushes rich sauce over the steaming tray and grabs the squeeze bottle of mayo with a grin.',
          es: 'Kōta pincela con destreza una salsa bien sabrosa sobre la bandeja humeante y agarra el frasco de mayonesa con una sonrisa.',
        },
        npcLine: {
          ruby: 'はいよ！マヨネーズと 青[あお]のり、かけても いいですか。お祭[まつ]りは 初[はじ]めてですか。',
          kana: 'はいよ！マヨネーズと あおのり、かけても いいですか。おまつりは はじめてですか。',
          romaji:
            'Haiyo! Mayoneezu to aonori, kakete mo ii desu ka. Omatsuri wa hajimete desu ka.',
          tts: 'はいよ！マヨネーズとあおのり、かけてもいいですか。おまつりははじめてですか。',
        },
        npcTranslation: {
          en: 'Coming right up! Is mayo and green seaweed okay on top? Is this your first festival?',
          es: '¡Marchando! ¿Le pongo mayonesa y alga verde por encima? ¿Es tu primer festival?',
        },
        prompt: {
          en: 'Answer Kōta about your toppings and enjoy the stall chatter!',
          es: '¡Respóndele a Kōta sobre los aderezos y sigue la charla en el puesto!',
        },
        choices: [
          {
            id: 'c14-2f-everything',
            intent: {
              en: 'Say yes to the toppings and tell him it is your first matsuri!',
              es: 'Decir que sí a todo y contarle que es tu primer matsuri',
            },
            tone: 'warm',
            jp: {
              ruby: 'はい、お願[ねが]いします！お祭[まつ]りは 初[はじ]めてです。',
              kana: 'はい、おねがいします！おまつりは はじめてです。',
              romaji: 'Hai, onegaishimasu! Omatsuri wa hajimete desu.',
              tts: 'はい、おねがいします！おまつりははじめてです。',
            },
            translation: {
              en: 'Yes, please! This is my first festival.',
              es: '¡Sí, por favor! Es mi primer festival.',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい、', kana: 'はい、', romaji: 'hai,' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします！', kana: 'おねがいします！', romaji: 'onegaishimasu!' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'omatsuri',
                jp: { ruby: 'お祭[まつ]りは', kana: 'おまつりは', romaji: 'omatsuri wa' },
                role: 'noun',
                gloss: { en: 'festival (topic)', es: 'el festival' },
              },
              {
                id: 'hajimete',
                jp: { ruby: '初[はじ]めてです', kana: 'はじめてです', romaji: 'hajimete desu' },
                role: 'expr',
                gloss: { en: 'is my first time', es: 'es mi primera vez' },
              },
              {
                id: 'dist-mainichi',
                jp: { ruby: '毎[まい]日[にち]です', kana: 'まいにちです', romaji: 'mainichi desu' },
                role: 'time',
                gloss: { en: 'every day', es: 'todos los días' },
              },
            ],
            acceptedTileSequences: [
              ['hai', 'onegaishimasu', 'omatsuri', 'hajimete'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'Telling locals 初[はじ]めてです ("it is my first time") almost always sparks joyful tips and extra warmth—Kōta immediately points you toward the lucky omikuji box!',
              es: 'Contarles a los vecinos 初[はじ]めてです ("es mi primera vez") casi siempre despierta calidez y consejos entusiastas; ¡Kōta te indica enseguida dónde está la caja de omikuji!',
            },
            nextNodeId: 'n3_omikuji_booth',
          },
          {
            id: 'c14-2f-nomayo',
            intent: {
              en: 'Politely ask for no mayonnaise',
              es: 'Pedir con cortesía que sea sin mayonesa',
            },
            tone: 'polite',
            jp: {
              ruby: 'マヨネーズは なしで お願[ねが]いします。',
              kana: 'マヨネーズは なしで おねがいします。',
              romaji: 'Mayoneezu wa nashi de onegaishimasu.',
              tts: 'マヨネーズはなしでおねがいします。',
            },
            translation: {
              en: 'No mayonnaise, please.',
              es: 'Sin mayonesa, por favor.',
            },
            tiles: [
              {
                id: 'mayo',
                jp: { ruby: 'マヨネーズ', kana: 'マヨネーズ', romaji: 'mayoneezu' },
                role: 'noun',
                gloss: { en: 'mayonnaise', es: 'mayonesa' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'topic marker', es: 'partícula de tema' },
              },
              {
                id: 'nashide',
                jp: { ruby: 'なしで', kana: 'なしで', romaji: 'nashi de' },
                role: 'expr',
                gloss: { en: 'without', es: 'sin' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'dist-dakede',
                jp: { ruby: 'だけで', kana: 'だけで', romaji: 'dake de' },
                role: 'expr',
                gloss: { en: 'only with', es: 'solo con' },
              },
            ],
            acceptedTileSequences: [['mayo', 'wa', 'nashide', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: '[Item] + はなしでお願[ねが]いします ("without [item], please") is the cleanest, friendliest way to customize food in Japan.',
              es: '[Ingrediente] + はなしでお願[ねが]いします ("sin [ingrediente], por favor") es la forma más clara y amable de pedir cambios en un plato en Japón.',
            },
            nextNodeId: 'n3_omikuji_booth',
          },
          {
            id: 'c14-2f-hurry',
            intent: {
              en: 'Rush him directly because you want to reach the shrine',
              es: 'Apurarlo sin rodeos porque quieres llegar al santuario',
            },
            tone: 'direct',
            jp: {
              ruby: '早[はや]く してください。神社[じんじゃ]へ 行[い]きたいです。',
              kana: 'はやく してください。じんじゃへ いきたいです。',
              romaji: 'Hayaku shite kudasai. Jinja e ikitai desu.',
              tts: 'はやくしてください。じんじゃへいきたいです。',
            },
            translation: {
              en: 'Please hurry. I want to go to the shrine.',
              es: 'Apúrate, por favor. Quiero ir al santuario.',
            },
            tiles: [
              {
                id: 'hayaku',
                jp: { ruby: '早[はや]く', kana: 'はやく', romaji: 'hayaku' },
                role: 'adj',
                gloss: { en: 'quickly', es: 'rápido' },
              },
              {
                id: 'shite',
                jp: { ruby: 'してください。', kana: 'してください。', romaji: 'shite kudasai.' },
                role: 'verb',
                gloss: { en: 'please do', es: 'por favor haz' },
              },
              {
                id: 'jinjae',
                jp: { ruby: '神社[じんじゃ]へ', kana: 'じんじゃへ', romaji: 'jinja e' },
                role: 'noun',
                gloss: { en: 'to the shrine', es: 'al santuario' },
              },
              {
                id: 'ikitai',
                jp: { ruby: '行[い]きたいです', kana: 'いきたいです', romaji: 'ikitai desu', tts: 'いきたいです' },
                role: 'desire',
                gloss: { en: 'want to go', es: 'quiero ir' },
              },
              {
                id: 'dist-yukkuri',
                jp: { ruby: 'ゆっくり', kana: 'ゆっくり', romaji: 'yukkuri' },
                role: 'expr',
                gloss: { en: 'slowly', es: 'despacio' },
              },
            ],
            acceptedTileSequences: [['hayaku', 'shite', 'jinjae', 'ikitai']],
            rapportDelta: -1,
            culturalNote: {
              en: '早[はや]くしてください ("hurry up") feels quite sharp at a festive night stall—slowing down is half the magic of a matsuri.',
              es: '早[はや]くしてください ("apúrate") suena bastante brusco en un puesto festivo; bajar el ritmo y disfrutar con calma es parte de la magia del matsuri.',
            },
            nextNodeId: 'n3_torii_rush',
          },
        ],
      },

      n2_shrine_path: {
        id: 'n2_shrine_path',
        stepNumber: 2,
        npcMood: 'warm',
        stageDirection: {
          en: 'Kōta points past the glowing lanterns toward the vermilion torii gate, where visitors pause and walk lightly to the side.',
          es: 'Kōta señala más allá de las linternas iluminadas hacia el gran portal torii bermellón, donde la gente se detiene un instante y camina por el costado.',
        },
        npcLine: {
          ruby: 'あの 鳥居[とりい]の すぐ 右[みぎ]ですよ！端[はし]を 歩[ある]くのが コツですね。',
          kana: 'あの とりいの すぐ みぎですよ！はしを あるくのが コツですね。',
          romaji:
            'Ano torii no sugu migi desu yo! Hashi o aruku no ga kotsu desu ne.',
          tts: 'あのとりいのすぐみぎですよ！はしをあるくのがコツですね。',
        },
        npcTranslation: {
          en: 'It is right to the right of that torii gate! Walking along the side is the little local tip.',
          es: '¡Está justo a la derecha de ese torii! Un pequeño secreto local: conviene caminar por el costado.',
        },
        prompt: {
          en: 'How do you reply before heading toward the torii gate?',
          es: '¿Cómo le respondes antes de acercarte al portal torii?',
        },
        choices: [
          {
            id: 'c14-2s-how',
            intent: {
              en: 'Thank him for the tip and ask how to draw an omikuji',
              es: 'Agradecer el consejo y preguntar cómo se saca un omikuji',
            },
            tone: 'polite',
            jp: {
              ruby: 'ありがとうございます！おみくじは どうやって 引[ひ]きますか。',
              kana: 'ありがとうございます！おみくじは どうやって ひきますか。',
              romaji: 'Arigatou gozaimasu! Omikuji wa douyatte hikimasu ka.',
              tts: 'ありがとうございます！おみくじはどうやってひきますか。',
            },
            translation: {
              en: 'Thank you! How do you draw an omikuji?',
              es: '¡Muchas gracias! ¿Cómo se saca un omikuji?',
            },
            tiles: [
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとうございます！', kana: 'ありがとうございます！', romaji: 'arigatou gozaimasu!' },
                role: 'expr',
                gloss: { en: 'thank you!', es: '¡muchas gracias!' },
              },
              {
                id: 'omikuji',
                jp: { ruby: 'おみくじは', kana: 'おみくじは', romaji: 'omikuji wa' },
                role: 'noun',
                gloss: { en: 'fortune slip (topic)', es: 'el omikuji' },
              },
              {
                id: 'douyatte',
                jp: { ruby: 'どうやって', kana: 'どうやって', romaji: 'douyatte' },
                role: 'expr',
                gloss: { en: 'how / in what way', es: 'cómo' },
              },
              {
                id: 'hikimasuka',
                jp: { ruby: '引[ひ]きますか', kana: 'ひきますか', romaji: 'hikimasu ka' },
                role: 'verb',
                gloss: { en: 'do you draw?', es: '¿se saca?' },
              },
              {
                id: 'dist-doushite',
                jp: { ruby: 'どうして', kana: 'どうして', romaji: 'doushite' },
                role: 'expr',
                gloss: { en: 'why', es: 'por qué' },
              },
            ],
            acceptedTileSequences: [
              ['arigatou', 'omikuji', 'douyatte', 'hikimasuka'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'どうやって ("how do you...") is a golden travel question—locals love explaining shrine traditions!',
              es: 'どうやって ("¿cómo se hace...?") es una pregunta clave al viajar; ¡a la gente local le encanta explicar las tradiciones del santuario!',
            },
            nextNodeId: 'n3_omikuji_booth',
          },
          {
            id: 'c14-2s-takoyaki_too',
            intent: {
              en: 'Give in to the delicious smell and order takoyaki too!',
              es: 'Tentarte con el aroma delicioso y pedir takoyaki también',
            },
            tone: 'playful',
            jp: {
              ruby: 'やっぱり たこ焼[や]きも 一[ひと]つ お願[ねが]いします！',
              kana: 'やっぱり たこやきも ひとつ おねがいします！',
              romaji: 'Yappari takoyaki mo hitotsu onegaishimasu!',
              tts: 'やっぱりたこやきもひとつおねがいします！',
            },
            translation: {
              en: 'Actually, one takoyaki too, please!',
              es: '¡Al final sí, una porción de takoyaki también, por favor!',
            },
            tiles: [
              {
                id: 'yappari',
                jp: { ruby: 'やっぱり', kana: 'やっぱり', romaji: 'yappari' },
                role: 'expr',
                gloss: { en: 'after all / actually', es: 'mejor sí / al final' },
              },
              {
                id: 'takoyakimo',
                jp: { ruby: 'たこ焼[や]きも', kana: 'たこやきも', romaji: 'takoyaki mo' },
                role: 'noun',
                gloss: { en: 'takoyaki too', es: 'takoyaki también' },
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
                id: 'dist-wa',
                jp: { ruby: 'たこ焼[や]きは', kana: 'たこやきは', romaji: 'takoyaki wa' },
                role: 'noun',
                gloss: { en: 'takoyaki (topic)', es: 'takoyaki (tema)' },
              },
            ],
            acceptedTileSequences: [
              ['yappari', 'takoyakimo', 'hitotsu', 'onegaishimasu'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'Using やっぱり when changing your mind playfully makes your Japanese sound remarkably natural and warm!',
              es: 'Usar やっぱり cuando cambias de opinión con buen humor hace que tu japonés suene muy natural y cercano.',
            },
            nextNodeId: 'n3_omikuji_booth',
          },
          {
            id: 'c14-2s-center',
            intent: {
              en: 'Brush off the tip and stride right down the middle of the torii',
              es: 'No hacer caso al consejo y cruzar justo por el medio del torii',
            },
            tone: 'casual',
            jp: {
              ruby: '大丈夫[だいじょうぶ]です！真[ま]ん中[なか]から 行[い]きますね。',
              kana: 'だいじょうぶです！まんなかから いきますね。',
              romaji: 'Daijoubu desu! Mannaka kara ikimasu ne.',
              tts: 'だいじょうぶです！まんなかからいきますね。',
            },
            translation: {
              en: 'It is fine! I will head right down the middle.',
              es: '¡No pasa nada! Voy justo por el medio.',
            },
            tiles: [
              {
                id: 'daijoubu',
                jp: { ruby: '大丈夫[だいじょうぶ]です！', kana: 'だいじょうぶです！', romaji: 'daijoubu desu!' },
                role: 'adj',
                gloss: { en: 'it is fine!', es: '¡no pasa nada!' },
              },
              {
                id: 'mannaka',
                jp: { ruby: '真[ま]ん中[なか]から', kana: 'まんなかから', romaji: 'mannaka kara', tts: 'まんなかから' },
                role: 'noun',
                gloss: { en: 'from the center', es: 'por el centro' },
              },
              {
                id: 'ikimasu',
                jp: { ruby: '行[い]きますね', kana: 'いきますね', romaji: 'ikimasu ne', tts: 'いきますね' },
                role: 'verb',
                gloss: { en: 'I will go', es: 'me voy' },
              },
              {
                id: 'dist-hashi',
                jp: { ruby: '端[はし]から', kana: 'はしから', romaji: 'hashi kara', tts: 'はしから' },
                role: 'noun',
                gloss: { en: 'from the side', es: 'por el costado' },
              },
            ],
            acceptedTileSequences: [['daijoubu', 'mannaka', 'ikimasu']],
            rapportDelta: -1,
            culturalNote: {
              en: 'At Shinto shrines, the center of the path (正中[せいちゅう]) is reserved for the kami—walking slightly to the left or right is a thoughtful sign of respect.',
              es: 'En los santuarios sintoístas, el centro del camino (正中[せいちゅう]) se reserva para los kami; caminar un poco hacia la izquierda o la derecha es una muestra de respeto.',
            },
            nextNodeId: 'n3_torii_rush',
          },
        ],
      },

      n3_omikuji_booth: {
        id: 'n3_omikuji_booth',
        stepNumber: 3,
        npcMood: 'delighted',
        stageDirection: {
          en: 'On a quick break from his stall, Kōta watches eagerly beside the wooden omikuji box as you drop a ¥100 coin and unfold your crisp fortune paper.',
          es: 'Aprovechando un respiro en su puesto, Kōta mira entusiasmado junto a la caja de madera mientras pones una moneda de 100 yenes y despliegas tu papel de la suerte.',
        },
        npcLine: {
          ruby: 'おおっ、何[なに]が 出[で]ましたか！見[み]せて、見[み]せて！',
          kana: 'おおっ、なにが でましたか！みせて、みせて！',
          romaji: 'Oo, nani ga demashita ka! Misete, misete!',
          tts: 'おおっ、なにがでましたか！みせて、みせて！',
        },
        npcTranslation: {
          en: 'Whoa, what did you draw! Show me, show me!',
          es: '¡Uy, a ver qué te salió! ¡Muéstrame, muéstrame!',
        },
        prompt: {
          en: 'You unfold the slip under the lantern glow. Share your fortune with Kōta!',
          es: 'Despliegas el papel bajo el resplandor de las linternas. ¡Cuéntale a Kōta qué te tocó!',
        },
        choices: [
          {
            id: 'c14-3o-daikichi',
            intent: {
              en: 'Beam proudly—you drew Daikichi (Great Luck)!',
              es: 'Sonreír de oreja a oreja: ¡te salió daikichi (gran suerte)!',
            },
            tone: 'warm',
            jp: {
              ruby: '大吉[だいきち]でした！すごく うれしいです！',
              kana: 'だいきちでした！すごく うれしいです！',
              romaji: 'Daikichi deshita! Sugoku ureshii desu!',
              tts: 'だいきちでした！すごくうれしいです！',
            },
            translation: {
              en: 'It was Great Luck (daikichi)! I am so happy!',
              es: '¡Me salió daikichi (gran suerte)! ¡Estoy muy feliz!',
            },
            tiles: [
              {
                id: 'daikichi',
                jp: { ruby: '大吉[だいきち]', kana: 'だいきち', romaji: 'daikichi', tts: 'だいきち' },
                role: 'noun',
                gloss: { en: 'great luck', es: 'gran suerte' },
              },
              {
                id: 'deshita',
                jp: { ruby: 'でした！', kana: 'でした！', romaji: 'deshita!' },
                role: 'expr',
                gloss: { en: 'it was', es: 'fue / salió' },
              },
              {
                id: 'sugoku',
                jp: { ruby: 'すごく', kana: 'すごく', romaji: 'sugoku' },
                role: 'expr',
                gloss: { en: 'so / really', es: 'muy / muchísimo' },
              },
              {
                id: 'ureshii',
                jp: { ruby: 'うれしいです', kana: 'うれしいです', romaji: 'ureshii desu' },
                role: 'adj',
                gloss: { en: 'am happy', es: 'estoy feliz' },
              },
              {
                id: 'dist-kanashii',
                jp: { ruby: '悲[かな]しいです', kana: 'かなしいです', romaji: 'kanashii desu' },
                role: 'adj',
                gloss: { en: 'am sad', es: 'estoy triste' },
              },
            ],
            acceptedTileSequences: [
              ['daikichi', 'deshita', 'sugoku', 'ureshii'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: '大吉[だいきち] (daikichi) is the luckiest omikuji tier! Keep good fortunes safely in your wallet or notebook as a travel charm.',
              es: '大吉[だいきち] (daikichi) es el nivel de mayor suerte; ¡guarda los papeles favorables en tu billetera o cuaderno como amuleto de viaje!',
            },
            nextNodeId: 'n4_torii_photo',
          },
          {
            id: 'c14-3o-meaning',
            intent: {
              en: 'Ask what Kichi (blessing) means on your fortune',
              es: 'Preguntar qué significa kichi en tu papel de la suerte',
            },
            tone: 'polite',
            jp: {
              ruby: '吉[きち]でした。これ、いい 意味[いみ]ですか。',
              kana: 'きちでした。これ、いい いみですか。',
              romaji: 'Kichi deshita. Kore, ii imi desu ka.',
              tts: 'きちでした。これ、いいいみですか。',
            },
            translation: {
              en: 'It was Kichi. Does this have a good meaning?',
              es: 'Me salió kichi. ¿Tiene un buen significado?',
            },
            tiles: [
              {
                id: 'kichi',
                jp: { ruby: '吉[きち]でした。', kana: 'きちでした。', romaji: 'kichi deshita.', tts: 'きちでした' },
                role: 'noun',
                gloss: { en: 'it was kichi (luck)', es: 'salió kichi (suerte)' },
              },
              {
                id: 'kore',
                jp: { ruby: 'これ、', kana: 'これ、', romaji: 'kore,' },
                role: 'noun',
                gloss: { en: 'this', es: 'esto' },
              },
              {
                id: 'ii',
                jp: { ruby: 'いい', kana: 'いい', romaji: 'ii' },
                role: 'adj',
                gloss: { en: 'good', es: 'bueno' },
              },
              {
                id: 'imidesuka',
                jp: { ruby: '意味[いみ]ですか', kana: 'いみですか', romaji: 'imi desu ka' },
                role: 'noun',
                gloss: { en: 'is it a meaning?', es: '¿significa?' },
              },
              {
                id: 'dist-warui',
                jp: { ruby: '悪[わる]い', kana: 'わるい', romaji: 'warui' },
                role: 'adj',
                gloss: { en: 'bad', es: 'malo' },
              },
            ],
            acceptedTileSequences: [['kichi', 'kore', 'ii', 'imidesuka']],
            rapportDelta: 1,
            culturalNote: {
              en: '吉[きち] (kichi) means steady, reliable good fortune—asking いい意味[いみ]ですか is a great way to learn kanji nuance from locals.',
              es: '吉[きち] (kichi) indica buena suerte estable y positiva; preguntar いい意味[いみ]ですか es una excelente forma de aprender los matices de los kanji con la gente del lugar.',
            },
            nextNodeId: 'n4_torii_photo',
          },
          {
            id: 'c14-3o-tie',
            intent: {
              en: 'Ask where to tie your fortune slip on the wooden rack',
              es: 'Preguntar dónde atar tu papel en el soporte de madera',
            },
            tone: 'polite',
            jp: {
              ruby: 'これ、どこに 結[むす]べば いいですか。',
              kana: 'これ、どこに むすべば いいですか。',
              romaji: 'Kore, doko ni musubeba ii desu ka.',
              tts: 'これ、どこにむすべばいいですか。',
            },
            translation: {
              en: 'Where should I tie this?',
              es: '¿Dónde tengo que atar esto?',
            },
            tiles: [
              {
                id: 'kore',
                jp: { ruby: 'これ、', kana: 'これ、', romaji: 'kore,' },
                role: 'noun',
                gloss: { en: 'this', es: 'esto' },
              },
              {
                id: 'dokoni',
                jp: { ruby: 'どこに', kana: 'どこに', romaji: 'doko ni' },
                role: 'expr',
                gloss: { en: 'where (to)', es: 'dónde' },
              },
              {
                id: 'musubeba',
                jp: { ruby: '結[むす]べば', kana: 'むすべば', romaji: 'musubeba' },
                role: 'verb',
                gloss: { en: 'if I tie', es: 'si ato' },
              },
              {
                id: 'iidesuka',
                jp: { ruby: 'いいですか', kana: 'いいですか', romaji: 'ii desu ka' },
                role: 'expr',
                gloss: { en: 'should I / is it good?', es: '¿debo / está bien?' },
              },
              {
                id: 'dist-doko',
                jp: { ruby: 'どこで', kana: 'どこで', romaji: 'doko de' },
                role: 'expr',
                gloss: { en: 'where (action location)', es: 'dónde (lugar de acción)' },
              },
            ],
            acceptedTileSequences: [['kore', 'dokoni', 'musubeba', 'iidesuka']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Tying an unlucky or modest slip onto the shrine rack (結[むす]ぶ) symbolically leaves bad luck behind at the shrine.',
              es: 'Atar un papel desfavorable o modesto en el soporte del santuario (結[むす]ぶ) simboliza dejar la mala suerte allí atrás.',
            },
            nextNodeId: 'n4_torii_photo',
          },
        ],
      },

      n3_torii_rush: {
        id: 'n3_torii_rush',
        stepNumber: 3,
        npcMood: 'curious',
        stageDirection: {
          en: 'Near the glowing torii, locals bow lightly on the side of the stone path. Kōta jogs up with an easygoing chuckle.',
          es: 'Cerca del torii iluminado, la gente hace una leve reverencia a un costado del camino de piedra. Kōta se acerca al trote con una risa amistosa.',
        },
        npcLine: {
          ruby: 'あはは、鳥居[とりい]の 真[ま]ん中[なか]は 神様[かみさま]の 道[みち]なんですよ。端[はし]から 撮[と]ると きれいに 写[うつ]りますよ！',
          kana: 'あはは、とりいの まんなかは かみさまの みちなんですよ。はしから とると きれいに うつりますよ！',
          romaji:
            'Ahaha, torii no mannaka wa kamisama no michi nan desu yo. Hashi kara toru to kirei ni utsurimasu yo!',
          tts: 'あはは、とりいのまんなかはかみさまのみちなんですよ。はしからとるときれいにうつりますよ！',
        },
        npcTranslation: {
          en: 'Haha, the center of the torii path is for the spirits! Stepping to the side actually gives a prettier photo angle too!',
          es: '¡Jaja, el centro del torii es el camino de los espíritus! Además, desde el costado la foto sale mucho más linda.',
        },
        prompt: {
          en: 'Kōta gave you a super helpful local hint. How do you respond?',
          es: 'Kōta te dio un consejo local buenísimo. ¿Cómo respondes?',
        },
        choices: [
          {
            id: 'c14-3r-recover',
            intent: {
              en: 'Thank him, step to the side, and politely ask for a photo',
              es: 'Agradecerle, correrte a un costado y pedirle con cortesía que te saque una foto',
            },
            tone: 'polite',
            jp: {
              ruby: '知[し]りませんでした！すみません、写[しゃ]真[しん]を 撮[と]っていただけませんか。',
              kana: 'しりませんでした！すみません、しゃしんを とっていただけませんか。',
              romaji:
                'Shirimasen deshita! Sumimasen, shashin o totte itadakemasen ka.',
              tts: 'しりませんでした！すみません、しゃしんをとっていただけませんか。',
            },
            translation: {
              en: 'I did not know that! Excuse me, could you possibly take a photo for me?',
              es: '¡No lo sabía! Disculpa, ¿podrías sacarme una foto, por favor?',
            },
            tiles: [
              {
                id: 'shirimasen',
                jp: { ruby: '知[し]りませんでした！', kana: 'しりませんでした！', romaji: 'shirimasen deshita!' },
                role: 'verb',
                gloss: { en: 'I did not know!', es: '¡no lo sabía!' },
              },
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません、', kana: 'すみません、', romaji: 'sumimasen,' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpa' },
              },
              {
                id: 'shashino',
                jp: { ruby: '写[しゃ]真[しん]を', kana: 'しゃしんを', romaji: 'shashin o' },
                role: 'noun',
                gloss: { en: 'photo (object)', es: 'foto (objeto)' },
              },
              {
                id: 'totte',
                jp: { ruby: '撮[と]って', kana: 'とって', romaji: 'totte' },
                role: 'verb',
                gloss: { en: 'take (photo)', es: 'sacar (foto)' },
              },
              {
                id: 'itadakemasenka',
                jp: { ruby: 'いただけませんか', kana: 'いただけませんか', romaji: 'itadakemasen ka' },
                role: 'expr',
                gloss: { en: 'could you kindly?', es: '¿podrías, por favor?' },
              },
              {
                id: 'dist-mite',
                jp: { ruby: '見[み]て', kana: 'みて', romaji: 'mite' },
                role: 'verb',
                gloss: { en: 'look', es: 'mirar' },
              },
            ],
            acceptedTileSequences: [
              ['shirimasen', 'sumimasen', 'shashino', 'totte', 'itadakemasenka'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: '知[し]らなかった / 知[し]りませんでした ("I did not know!") shows genuine curiosity and wins instant smiles in Japan.',
              es: 'Decir 知[し]りませんでした ("¡no lo sabía!") muestra curiosidad genuina y te gana sonrisas al instante en Japón.',
            },
            nextNodeId: 'n4_torii_photo',
          },
          {
            id: 'c14-3r-blunt',
            intent: {
              en: 'Hand him your phone abruptly ("Take my photo here, quick")',
              es: 'Pasarle el celular de golpe ("Sácame una foto aquí, rápido")',
            },
            tone: 'direct',
            jp: {
              ruby: 'ここで 写[しゃ]真[しん]、撮[と]って。早[はや]く！',
              kana: 'ここで しゃしん、とって。はやく！',
              romaji: 'Koko de shashin, totte. Hayaku!',
              tts: 'ここでしゃしん、とって。はやく！',
            },
            translation: {
              en: 'Take a photo here. Hurry!',
              es: 'Saca una foto aquí. ¡Rápido!',
            },
            tiles: [
              {
                id: 'kokode',
                jp: { ruby: 'ここで', kana: 'ここで', romaji: 'koko de' },
                role: 'noun',
                gloss: { en: 'here (at)', es: 'aquí' },
              },
              {
                id: 'shashin',
                jp: { ruby: '写[しゃ]真[しん]、', kana: 'しゃしん、', romaji: 'shashin,' },
                role: 'noun',
                gloss: { en: 'photo', es: 'foto' },
              },
              {
                id: 'totte',
                jp: { ruby: '撮[と]って。', kana: 'とって。', romaji: 'totte.' },
                role: 'verb',
                gloss: { en: 'take (casual command)', es: 'saca (imperativo informal)' },
              },
              {
                id: 'hayaku',
                jp: { ruby: '早[はや]く', kana: 'はやく', romaji: 'hayaku' },
                role: 'adj',
                gloss: { en: 'quickly', es: 'rápido' },
              },
              {
                id: 'dist-onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
            ],
            acceptedTileSequences: [['kokode', 'shashin', 'totte', 'hayaku']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Plain て-form (撮[と]って) works with close friends, but to a stranger at a festival it lands like a blunt order—add 〜ていただけませんか!',
              es: 'La forma て a secas (撮[と]って) sirve con amigos cercanos, pero con desconocidos suena a orden seca; ¡agrega 〜ていただけませんか!',
            },
            nextNodeId: 'n4_awkward_photo',
          },
        ],
      },

      n4_torii_photo: {
        id: 'n4_torii_photo',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Warm golden light spills across the vermilion torii behind you. Kōta gestures at the breathtaking lantern backdrop.',
          es: 'Una cálida luz dorada baña el torii bermellón a tus espaldas. Kōta señala el espectacular telón de fondo de linternas.',
        },
        npcLine: {
          ruby: 'いい 景色[けしき]ですよね！せっかくですから、記念[きねん]に どうですか。',
          kana: 'いい けしきですよね！せっかくですから、きねんに どうですか。',
          romaji:
            'Ii keshiki desu yo ne! Sekkaku desu kara, kinen ni dou desu ka.',
          tts: 'いいけしきですよね！せっかくですから、きねんにどうですか。',
        },
        npcTranslation: {
          en: 'What a gorgeous view, right? Since you are here, how about a keepsake photo?',
          es: '¡Qué vista más linda! Ya que estás aquí, ¿qué tal una foto de recuerdo?',
        },
        prompt: {
          en: 'Capture the festival magic! What do you say to Kōta?',
          es: '¡Captura la magia del festival! ¿Qué le dices a Kōta?',
        },
        choices: [
          {
            id: 'c14-4p-polite',
            intent: {
              en: 'Politely ask Kōta to take your photo by the torii gate',
              es: 'Pedirle con cortesía a Kōta que te saque una foto junto al torii',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、写[しゃ]真[しん]を 撮[と]っていただけませんか。',
              kana: 'すみません、しゃしんを とっていただけませんか。',
              romaji: 'Sumimasen, shashin o totte itadakemasen ka.',
              tts: 'すみません、しゃしんをとっていただけませんか。',
            },
            translation: {
              en: 'Excuse me, could you please take my photo?',
              es: 'Disculpa, ¿podrías sacarme una foto, por favor?',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません、', kana: 'すみません、', romaji: 'sumimasen,' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpa' },
              },
              {
                id: 'shashin',
                jp: { ruby: '写[しゃ]真[しん]', kana: 'しゃしん', romaji: 'shashin' },
                role: 'noun',
                gloss: { en: 'photo', es: 'foto' },
              },
              {
                id: 'o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula de objeto' },
              },
              {
                id: 'totte',
                jp: { ruby: '撮[と]って', kana: 'とって', romaji: 'totte' },
                role: 'verb',
                gloss: { en: 'take (photo)', es: 'sacar (foto)' },
              },
              {
                id: 'itadakemasenka',
                jp: { ruby: 'いただけませんか', kana: 'いただけませんか', romaji: 'itadakemasen ka' },
                role: 'expr',
                gloss: { en: 'could you kindly?', es: '¿podrías, por favor?' },
              },
              {
                id: 'dist-ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject marker', es: 'partícula de sujeto' },
              },
            ],
            acceptedTileSequences: [
              ['sumimasen', 'shashin', 'o', 'totte', 'itadakemasenka'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'すみません、写真[しゃしん]を撮[と]っていただけませんか is the gold-standard polite travel request—passersby in Japan almost always gladly snap two or three angles!',
              es: 'すみません、写真[しゃしん]を撮[と]っていただけませんか es la frase ideal para pedir fotos en Japón; ¡casi siempre te sacan dos o tres tomas desde distintos ángulos con gusto!',
            },
            nextNodeId: 'ending_gold',
          },
          {
            id: 'c14-4p-together',
            intent: {
              en: 'Invite Kōta to jump in for a photo together under the lanterns',
              es: 'Invitar a Kōta a salir juntos en la foto bajo las linternas',
            },
            tone: 'warm',
            jp: {
              ruby: 'よかったら 一緒[いっしょ]に 写[しゃ]真[しん]を 撮[と]りませんか。',
              kana: 'よかったら いっしょに しゃしんを とりませんか。',
              romaji: 'Yokattara issho ni shashin o torimasen ka.',
              tts: 'よかったらいっしょにしゃしんをとりませんか。',
            },
            translation: {
              en: 'If you like, shall we take a photo together?',
              es: 'Si quieres, ¿nos sacamos una foto juntos?',
            },
            tiles: [
              {
                id: 'yokattara',
                jp: { ruby: 'よかったら', kana: 'よかったら', romaji: 'yokattara' },
                role: 'expr',
                gloss: { en: 'if you like', es: 'si quieres / si te parece' },
              },
              {
                id: 'isshoni',
                jp: { ruby: '一緒[いっしょ]に', kana: 'いっしょに', romaji: 'issho ni' },
                role: 'expr',
                gloss: { en: 'together', es: 'juntos' },
              },
              {
                id: 'shashino',
                jp: { ruby: '写[しゃ]真[しん]を', kana: 'しゃしんを', romaji: 'shashin o' },
                role: 'noun',
                gloss: { en: 'photo (object)', es: 'una foto' },
              },
              {
                id: 'torimasenka',
                jp: { ruby: '撮[と]りませんか', kana: 'とりませんか', romaji: 'torimasen ka' },
                role: 'verb',
                gloss: { en: 'shall we take?', es: '¿nos sacamos?' },
              },
              {
                id: 'dist-hitoride',
                jp: { ruby: '一[ひと]人[り]で', kana: 'ひとりで', romaji: 'hitori de', tts: 'ひとりで' },
                role: 'expr',
                gloss: { en: 'alone', es: 'solo/a' },
              },
            ],
            acceptedTileSequences: [
              ['yokattara', 'isshoni', 'shashino', 'torimasenka'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'よかったら + 〜ませんか ("if you like, would you...?") gives the other person an easy, pressure-free way to say yes or decline.',
              es: 'よかったら + 〜ませんか ("si quieres, ¿te animas a...?") es una invitación cálida que no genera ninguna presión.',
            },
            nextNodeId: 'ending_gold',
          },
          {
            id: 'c14-4p-eat',
            intent: {
              en: 'Thank him and dive into your piping-hot street food instead',
              es: 'Agradecerle y disfrutar de tu comida callejera mientras está bien caliente',
            },
            tone: 'casual',
            jp: {
              ruby: 'ありがとう！熱[あつ]いうちに たこ焼[や]きを 食[た]べますね。',
              kana: 'ありがとう！あついうちに たこやきを たべますね。',
              romaji: 'Arigatou! Atsui uchi ni takoyaki o tabemasu ne.',
              tts: 'ありがとう！あついうちにたこやきをたべますね。',
            },
            translation: {
              en: 'Thanks! I am going to eat my takoyaki while it is still hot.',
              es: '¡Gracias! Me voy a comer los takoyaki mientras están calientes.',
            },
            tiles: [
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとう！', kana: 'ありがとう！', romaji: 'arigatou!' },
                role: 'expr',
                gloss: { en: 'thanks!', es: '¡gracias!' },
              },
              {
                id: 'atsui',
                jp: { ruby: '熱[あつ]いうちに', kana: 'あついうちに', romaji: 'atsui uchi ni' },
                role: 'expr',
                gloss: { en: 'while it is hot', es: 'mientras está caliente' },
              },
              {
                id: 'takoyakio',
                jp: { ruby: 'たこ焼[や]きを', kana: 'たこやきを', romaji: 'takoyaki o' },
                role: 'noun',
                gloss: { en: 'takoyaki (obj)', es: 'takoyaki' },
              },
              {
                id: 'tabemasu',
                jp: { ruby: '食[た]べますね', kana: 'たべますね', romaji: 'tabemasu ne' },
                role: 'verb',
                gloss: { en: 'I will eat', es: 'me los como' },
              },
              {
                id: 'dist-tsumetai',
                jp: { ruby: '冷[つめ]たいうちに', kana: 'つめたいうちに', romaji: 'tsumetai uchi ni' },
                role: 'expr',
                gloss: { en: 'while it is cold', es: 'mientras está frío' },
              },
            ],
            acceptedTileSequences: [
              ['arigatou', 'atsui', 'takoyakio', 'tabemasu'],
            ],
            rapportDelta: 1,
            culturalNote: {
              en: '熱[あつ]いうちに ("while it is still hot") is a classic Japanese foodie phrase that makes any stall cook grin.',
              es: '熱[あつ]いうちに ("mientras está bien caliente") es una expresión clásica que le saca una sonrisa a cualquier cocinero.',
            },
            nextNodeId: 'ending_silver',
          },
        ],
      },

      n4_awkward_photo: {
        id: 'n4_awkward_photo',
        stepNumber: 4,
        npcMood: 'hesitant',
        stageDirection: {
          en: 'Kōta blinks in surprise at the abrupt command and holds your phone slightly awkwardly with a polite laugh.',
          es: 'Kōta parpadea sorprendido ante el pedido tan brusco y sostiene tu celular algo incómodo, con una risa nerviosa.',
        },
        npcLine: {
          ruby: 'おっ、はい、わかりました…！えーと、ここ、押[お]せば いいですか。',
          kana: 'おっ、はい、わかりました…！えーと、ここ、おせば いいですか。',
          romaji: 'O, hai, wakarimashita...! Eeto, koko, oseba ii desu ka.',
          tts: 'おっ、はい、わかりました！えーと、ここ、おせばいいですか。',
        },
        npcTranslation: {
          en: 'Oh, sure, got it...! Um, do I just press right here?',
          es: '¡Ah, sí, claro...! Eh... ¿solo aprieto aquí?',
        },
        prompt: {
          en: 'You notice his hesitant smile. Do you soften your tone or rush through?',
          es: 'Notas su sonrisa algo incómoda. ¿Suavizas el tono o sigues con el apuro?',
        },
        choices: [
          {
            id: 'c14-4a-soften',
            intent: {
              en: 'Catch yourself, apologize warmly, and ask politely for one more shot',
              es: 'Reaccionar a tiempo, disculparte y pedir otra foto con amabilidad',
            },
            tone: 'polite',
            jp: {
              ruby: 'あっ、すみません！もう 一[いち]枚[まい] お願[ねが]いできますか。',
              kana: 'あっ、すみません！もう いちまい おねがいできますか。',
              romaji: 'A, sumimasen! Mou ichimai onegai dekimasu ka.',
              tts: 'あっ、すみません！もういちまいおねがいできますか。',
            },
            translation: {
              en: 'Oh, I am sorry! Could I ask for one more photo, please?',
              es: '¡Ay, perdón! ¿Te puedo pedir una foto más, por favor?',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'あっ、すみません！', kana: 'あっ、すみません！', romaji: 'a, sumimasen!' },
                role: 'expr',
                gloss: { en: 'oh, sorry!', es: '¡ay, perdón!' },
              },
              {
                id: 'mou',
                jp: { ruby: 'もう', kana: 'もう', romaji: 'mou' },
                role: 'expr',
                gloss: { en: 'one more', es: 'una más' },
              },
              {
                id: 'ichimai',
                jp: { ruby: '一[いち]枚[まい]', kana: 'いちまい', romaji: 'ichimai', tts: 'いちまい' },
                role: 'noun',
                gloss: { en: 'one (flat photo)', es: 'una (foto)' },
              },
              {
                id: 'onegai',
                jp: { ruby: 'お願[ねが]いできますか', kana: 'おねがいできますか', romaji: 'onegai dekimasu ka' },
                role: 'expr',
                gloss: { en: 'could I ask for?', es: '¿te puedo pedir?' },
              },
              {
                id: 'dist-ippon',
                jp: { ruby: '一[いっ]本[ぽん]', kana: 'いっぽん', romaji: 'ippon', tts: 'いっぽん' },
                role: 'noun',
                gloss: { en: 'one long object', es: 'un objeto alargado' },
              },
            ],
            acceptedTileSequences: [
              ['sumimasen', 'mou', 'ichimai', 'onegai'],
            ],
            rapportDelta: 1,
            culturalNote: {
              en: 'Photos use the flat counter 枚[まい] (いちまい). Switching back to polite 〜お願[ねが]いできますか instantly repairs the vibe!',
              es: 'Para contar fotos se usa el contador de objetos planos 枚[まい] (いちまい). Retomar el tono cortés con 〜お願[ねが]いできますか recupera el buen clima al instante.',
            },
            nextNodeId: 'ending_silver',
          },
          {
            id: 'c14-4a-rush',
            intent: {
              en: 'Keep it curt—"Yeah, press that, thanks"',
              es: 'Seguir cortante: "Sí, aprieta ahí, gracias"',
            },
            tone: 'direct',
            jp: {
              ruby: 'うん、そこ 押[お]して。じゃ、ありがとう。',
              kana: 'うん、そこ おして。じゃ、ありがとう。',
              romaji: 'Un, soko oshite. Ja, arigatou.',
              tts: 'うん、そこおして。じゃ、ありがとう。',
            },
            translation: {
              en: 'Yeah, press there. Alright, thanks.',
              es: 'Sí, aprieta ahí. Bueno, gracias.',
            },
            tiles: [
              {
                id: 'un',
                jp: { ruby: 'うん、', kana: 'うん、', romaji: 'un,' },
                role: 'expr',
                gloss: { en: 'yeah (casual)', es: 'sí (informal)' },
              },
              {
                id: 'soko',
                jp: { ruby: 'そこ', kana: 'そこ', romaji: 'soko' },
                role: 'noun',
                gloss: { en: 'there', es: 'ahí' },
              },
              {
                id: 'oshite',
                jp: { ruby: '押[お]して。', kana: 'おして。', romaji: 'oshite.' },
                role: 'verb',
                gloss: { en: 'press (casual)', es: 'aprieta / presiona' },
              },
              {
                id: 'ja',
                jp: { ruby: 'じゃ、ありがとう', kana: 'じゃ、ありがとう', romaji: 'ja, arigatou' },
                role: 'expr',
                gloss: { en: 'well, thanks', es: 'bueno, gracias' },
              },
              {
                id: 'dist-hiite',
                jp: { ruby: '引[ひ]いて。', kana: 'ひいて。', romaji: 'hiite.' },
                role: 'verb',
                gloss: { en: 'pull (casual)', es: 'tira' },
              },
            ],
            acceptedTileSequences: [['un', 'soko', 'oshite', 'ja']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Casual うん and bare て-form to someone you just met creates instant awkwardness—resulting in a hilariously rushed, half-cropped snapshot!',
              es: 'Usar うん y la forma て a secas con alguien que acabas de conocer genera incomodidad al instante... ¡y termina en una foto apurada y medio cortada!',
            },
            nextNodeId: 'ending_detour',
          },
        ],
      },
    },
    endings: {
      ending_gold: {
        id: 'ending_gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Daikichi Night Under the Lanterns',
          es: 'Noche de daikichi bajo las linternas',
        },
        stampLabel: {
          en: 'Vermilion Torii & Lantern Seal',
          es: 'Sello de torii y linternas',
        },
        closingLine: {
          ruby: 'バッチリ 撮[と]れましたよ！今夜[こんや]の お祭[まつ]り、最[さい]高[こう]の 思[おも]い出[で]に なりますね！',
          kana: 'バッチリ とれましたよ！こんやの おまつり、さいこうの おもいでに なりますね！',
          romaji:
            'Bacchiri toremashita yo! Konya no omatsuri, saikou no omoide ni narimasu ne!',
          tts: 'バッチリとれましたよ！こんやのおまつり、さいこうのおもいでになりますね！',
        },
        closingTranslation: {
          en: 'It came out awesome! Tonight’s festival is going to be the best memory!',
          es: '¡Quedó espectacular! ¡El festival de esta noche será un recuerdo increíble!',
        },
        summary: {
          en: 'You check the screen: warm glowing lanterns, the red torii framed to perfection, your lucky fortune tucked in your pocket, and piping-hot takoyaki in hand!',
          es: 'Miras la pantalla: linternas doradas, el torii bermellón perfectamente encuadrado, tu papel de la suerte en el bolsillo y unos takoyaki bien calientes en la mano.',
        },
        culturalTakeaway: {
          en: 'Polite photo requests (写真[しゃしん]を撮[と]っていただけませんか) and embracing little customs like omikuji turn a night matsuri into pure magic.',
          es: 'Pedir fotos con cortesía (写真[しゃしん]を撮[と]っていただけませんか) y sumarte a costumbres como el omikuji convierten un matsuri nocturno en pura magia.',
        },
        xpReward: 120,
      },
      ending_silver: {
        id: 'ending_silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Warm Festival Stroll',
          es: 'Paseo sabroso por el festival',
        },
        stampLabel: {
          en: 'Matsuri Yatai Stamp',
          es: 'Sello de puesto de matsuri',
        },
        closingLine: {
          ruby: '楽[たの]しんでいってくださいね！また お腹[なか]が すいたら 寄[よ]ってください！',
          kana: 'たのしんでいってくださいね！また おなかが すいたら よってください！',
          romaji:
            'Tanoshinde itte kudasai ne! Mata onaka ga suitara yotte kudasai!',
          tts: 'たのしんでいってくださいね！またおなかがすいたらよってください！',
        },
        closingTranslation: {
          en: 'Have a great time! Stop by again if you get hungry!',
          es: '¡Que disfrutes mucho! ¡Date otra vuelta por aquí si te vuelve a dar hambre!',
        },
        summary: {
          en: 'Taiko drums echo gently through the trees as you stroll beneath the lanterns, savoring every savory bite of street food at your own unhurried pace.',
          es: 'Los tambores taiko resuenan suavemente entre los árboles mientras caminas bajo las linternas, disfrutando sin prisa cada bocado de comida callejera.',
        },
        culturalTakeaway: {
          en: 'Eat festival stall snacks neatly near the stall or in a quiet side corner—walking while eating (食[た]べ歩[ある]き) is generally avoided in crowded shrine lanes.',
          es: 'Disfruta la comida cerca del puesto o en un rincón tranquilo a un costado: comer mientras caminas (食[た]べ歩[ある]き) suele evitarse en los senderos concurridos del santuario.',
        },
        xpReward: 90,
      },
      ending_detour: {
        id: 'ending_detour',
        tier: 'detour',
        npcMood: 'hesitant',
        title: {
          en: 'The Blinking Torii Snapshot',
          es: 'La foto parpadeando frente al torii',
        },
        stampLabel: {
          en: 'Matsuri Politeness Tip',
          es: 'Consejo de cortesía en el matsuri',
        },
        closingLine: {
          ruby: 'えへへ、ちょっと 急[いそ]ぎすぎちゃったかも…！また ゆっくり 撮[と]り直[なお]してくださいね！',
          kana: 'えへへ、ちょっと いそぎすぎちゃったかも…！また ゆっくり とりなおしてくださいね！',
          romaji:
            'Ehehe, chotto isogisugichatta kamo...! Mata yukkuri torinaoshite kudasai ne!',
          tts: 'えへへ、ちょっといそぎすぎちゃったかも！またゆっくりとりなおしてくださいね！',
        },
        closingTranslation: {
          en: 'Hehe, maybe I rushed the shot a little...! Feel free to retake it slowly!',
          es: 'Jeje, ¡creo que la saqué un poco a las apuradas...! ¡Vuelve a sacarla con calma!',
        },
        summary: {
          en: 'You glance at your phone and burst out laughing: half your forehead, a blurry lantern, and a very lopsided torii! Next time, slow down, step to the side of the gate, and use 〜ていただけませんか.',
          es: 'Miras el celular y sueltas una carcajada: ¡media frente, una linterna borrosa y el torii torcido! La próxima vez baja el ritmo, ve por el costado y usa 〜ていただけませんか.',
        },
        culturalTakeaway: {
          en: 'Slowing down for a polite すみません、写真[しゃしん]を撮[と]っていただけませんか—and respecting the side of the shrine path—pays off in both warmth and better photos!',
          es: 'Tomarte un segundo para decir すみません、写真[しゃしん]を撮[と]っていただけませんか y respetar el costado del camino te regala más calidez, ¡y fotos mucho mejores!',
        },
        xpReward: 70,
      },
    },
    keyPhrases: [
      {
        id: 'kp14-1',
        jp: {
          ruby: 'たこ焼[や]きを 一[ひと]つ お願[ねが]いします。',
          kana: 'たこやきを ひとつ おねがいします。',
          romaji: 'Takoyaki o hitotsu onegaishimasu.',
          tts: 'たこやきをひとつおねがいします。',
        },
        meaning: {
          en: 'One order of takoyaki, please.',
          es: 'Una porción de takoyaki, por favor.',
        },
        note: {
          en: 'Works at any festival stall—swap in 焼[や]きそば, かき氷[ごおり] (shaved ice), etc.',
          es: 'Sirve en cualquier puesto: cámbialo por 焼[や]きそば o かき氷[ごおり] (hielo raspado).',
        },
      },
      {
        id: 'kp14-2',
        jp: {
          ruby: 'おみくじを 引[ひ]きたいです。',
          kana: 'おみくじを ひきたいです。',
          romaji: 'Omikuji o hikitai desu.',
          tts: 'おみくじをひきたいです。',
        },
        meaning: {
          en: 'I want to draw a shrine fortune.',
          es: 'Quiero sacar un papel de la suerte (omikuji).',
        },
        note: {
          en: '引[ひ]きます (to draw/pull) is the verb for omikuji.',
          es: '引[ひ]きます (sacar / tirar) es el verbo exacto que se usa para los omikuji.',
        },
      },
      {
        id: 'kp14-3',
        jp: {
          ruby: 'すみません、写[しゃ]真[しん]を 撮[と]っていただけませんか。',
          kana: 'すみません、しゃしんを とっていただけませんか。',
          romaji: 'Sumimasen, shashin o totte itadakemasen ka.',
          tts: 'すみません、しゃしんをとっていただけませんか。',
        },
        meaning: {
          en: 'Excuse me, could you possibly take my photo?',
          es: 'Disculpa, ¿podrías sacarme una foto, por favor?',
        },
        note: {
          en: 'Super polite and warmly received anywhere in Japan.',
          es: 'Muy cortés y siempre bien recibida en todo Japón.',
        },
      },
    ],
  },

  // ===========================================================================
  // SCENARIO 15 — Pharmacy & Lost Item Curveball (Real-Life Travel Snag)
  // ===========================================================================
  {
    id: 'pharmacy-lost-item',
    order: 15,
    category: 'daily',
    difficulty: 'nuanced',
    title: {
      en: 'Rainy-Day Curveball: Pharmacy or Lost Item',
      es: 'Imprevisto bajo la lluvia: farmacia u objeto perdido',
    },
    titleJp: {
      ruby: '薬局[やっきょく]と 忘[わす]れ物[もの]',
      kana: 'やっきょくと わすれもの',
      romaji: 'Yakkyoku to wasuremono',
      tts: 'やっきょくとわすれもの',
    },
    tagline: {
      en: 'Pick your travel curveball on Turn 1—describe symptoms for non-drowsy medicine, or recover a lost umbrella.',
      es: 'Elige tu imprevisto desde el primer turno: explica tus síntomas para pedir un medicamento que no dé sueño o recupera un paraguas olvidado.',
    },
    location: {
      en: 'Shinjuku Station Concourse & Pharmacy, Tokyo',
      es: 'Vestíbulo y farmacia de la estación Shinjuku, Tokio',
    },
    timeOfDay: {
      en: 'Rainy Afternoon · 4:10 PM',
      es: 'Tarde lluviosa · 16:10',
    },
    backgroundUrl: 'art/scene-office-rain.jpg',
    npc: {
      name: 'Takahashi',
      nameJp: {
        ruby: '高橋[たかはし]',
        kana: 'たかはし',
        romaji: 'Takahashi',
        tts: 'たかはし',
      },
      role: {
        en: 'Station service & drugstore counter staff',
        es: 'Encargado de mostrador de estación y farmacia',
      },
      voice: 'male',
      avatarEmoji: '☂️',
      accentColor: '#3B5B78',
    },
    startNodeId: 'n1_curveball',
    nodes: {
      n1_curveball: {
        id: 'n1_curveball',
        stepNumber: 1,
        npcMood: 'neutral',
        stageDirection: {
          en: 'Rain sheets down outside the station glass. You step up to the bright service counter beside the concourse drugstore, where Takahashi greets you calmly.',
          es: 'Afuera cae una lluvia intensa contra los ventanales de la estación. Te acercas al mostrador de atención junto a la farmacia del vestíbulo, donde Takahashi te recibe con calma.',
        },
        npcLine: {
          ruby: 'いらっしゃいませ。どうなさいましたか。何[なに]か お困[こま]りですか。',
          kana: 'いらっしゃいませ。どうなさいましたか。なにか おこまりですか。',
          romaji:
            'Irasshaimase. Dou nasaimashita ka. Nanika okomari desu ka.',
          tts: 'いらっしゃいませ。どうなさいましたか。なにかおこまりですか。',
        },
        npcTranslation: {
          en: 'Hello. What happened? Is there anything I can help you with?',
          es: 'Buenas tardes. ¿Qué ocurrió? ¿En qué puedo ayudarle?',
        },
        prompt: {
          en: 'Choose your real-life travel curveball: Pharmacy (Branch A) or Lost Item (Branch B)!',
          es: 'Elige qué imprevisto de viaje quieres resolver: farmacia (opción A) u objeto perdido (opción B).',
        },
        choices: [
          {
            id: 'c15-1-headache',
            intent: {
              en: '[Pharmacy] Explain that you have a headache',
              es: '[Farmacia] Explicar que te duele la cabeza',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、頭[あたま]が 痛[いた]いです。',
              kana: 'すみません、あたまが いたいです。',
              romaji: 'Sumimasen, atama ga itai desu.',
              tts: 'すみません、あたまがいたいです。',
            },
            translation: {
              en: 'Excuse me, I have a headache.',
              es: 'Disculpe, me duele la cabeza.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません、', kana: 'すみません、', romaji: 'sumimasen,' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
              {
                id: 'atama',
                jp: { ruby: '頭[あたま]', kana: 'あたま', romaji: 'atama' },
                role: 'noun',
                gloss: { en: 'head', es: 'cabeza' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject marker', es: 'partícula de sujeto' },
              },
              {
                id: 'itai',
                jp: { ruby: '痛[いた]いです', kana: 'いたいです', romaji: 'itai desu' },
                role: 'adj',
                gloss: { en: 'hurts / is painful', es: 'duele' },
              },
              {
                id: 'dist-o',
                jp: { ruby: 'を', kana: 'を', romaji: 'o' },
                role: 'particle',
                gloss: { en: 'object marker', es: 'partícula de objeto' },
              },
              {
                id: 'dist-atsui',
                jp: { ruby: '熱[あつ]いです', kana: 'あついです', romaji: 'atsui desu' },
                role: 'adj',
                gloss: { en: 'is hot', es: 'está caliente' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'atama', 'ga', 'itai']],
            rapportDelta: 1,
            culturalNote: {
              en: '[Body part] + が痛[いた]いです works for every ache: 頭[あたま] (head), のど (throat), お腹[なか] (stomach).',
              es: '[Parte del cuerpo] + が痛[いた]いです sirve para cualquier dolor: 頭[あたま] (cabeza), のど (garganta), お腹[なか] (estómago).',
            },
            nextNodeId: 'n2_pharmacy',
          },
          {
            id: 'c15-1-throat',
            intent: {
              en: '[Pharmacy] Explain that you have a sore throat',
              es: '[Farmacia] Explicar que te duele la garganta',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、のどが 痛[いた]いです。',
              kana: 'すみません、のどが いたいです。',
              romaji: 'Sumimasen, nodo ga itai desu.',
              tts: 'すみません、のどがいたいです。',
            },
            translation: {
              en: 'Excuse me, I have a sore throat.',
              es: 'Disculpe, me duele la garganta.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません、', kana: 'すみません、', romaji: 'sumimasen,' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
              {
                id: 'nodo',
                jp: { ruby: 'のど', kana: 'のど', romaji: 'nodo' },
                role: 'noun',
                gloss: { en: 'throat', es: 'garganta' },
              },
              {
                id: 'ga',
                jp: { ruby: 'が', kana: 'が', romaji: 'ga' },
                role: 'particle',
                gloss: { en: 'subject marker', es: 'partícula de sujeto' },
              },
              {
                id: 'itai',
                jp: { ruby: '痛[いた]いです', kana: 'いたいです', romaji: 'itai desu' },
                role: 'adj',
                gloss: { en: 'hurts / is sore', es: 'duele' },
              },
              {
                id: 'dist-ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'to / at', es: 'a / en' },
              },
            ],
            acceptedTileSequences: [['sumimasen', 'nodo', 'ga', 'itai']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Japanese drugstores (ドラッグストア / 薬局[やっきょく]) have dedicated staff who will match exact symptom relief once you name what hurts.',
              es: 'Las farmacias japonesas (ドラッグストア / 薬局[やっきょく]) cuentan con personal especializado que te recomienda el remedio exacto si indicas qué te duele.',
            },
            nextNodeId: 'n2_pharmacy',
          },
          {
            id: 'c15-1-umbrella',
            intent: {
              en: '[Lost Item] Calmly say you forgot your umbrella on the train',
              es: '[Objeto perdido] Contar con calma que olvidaste tu paraguas en el tren',
            },
            tone: 'polite',
            jp: {
              ruby: 'すみません、電[でん]車[しゃ]に 傘[かさ]を 忘[わす]れました。',
              kana: 'すみません、でんしゃに かさを わすれました。',
              romaji: 'Sumimasen, densha ni kasa o wasuremashita.',
              tts: 'すみません、でんしゃにかさをわすれました。',
            },
            translation: {
              en: 'Excuse me, I left my umbrella on the train.',
              es: 'Disculpe, olvidé mi paraguas en el tren.',
            },
            tiles: [
              {
                id: 'sumimasen',
                jp: { ruby: 'すみません、', kana: 'すみません、', romaji: 'sumimasen,' },
                role: 'expr',
                gloss: { en: 'excuse me', es: 'disculpe' },
              },
              {
                id: 'densha',
                jp: { ruby: '電[でん]車[しゃ]に', kana: 'でんしゃに', romaji: 'densha ni' },
                role: 'noun',
                gloss: { en: 'on the train', es: 'en el tren' },
              },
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
                gloss: { en: 'object marker', es: 'partícula de objeto' },
              },
              {
                id: 'wasuremashita',
                jp: { ruby: '忘[わす]れました', kana: 'わすれました', romaji: 'wasuremashita' },
                role: 'verb',
                gloss: { en: 'forgot / left behind', es: 'olvidé' },
              },
              {
                id: 'dist-kaimashita',
                jp: { ruby: '買[か]いました', kana: 'かいました', romaji: 'kaimashita' },
                role: 'verb',
                gloss: { en: 'bought', es: 'compré' },
              },
            ],
            acceptedTileSequences: [
              ['sumimasen', 'densha', 'kasa', 'o', 'wasuremashita'],
            ],
            rapportDelta: 1,
            culturalNote: {
              en: 'Japanese train lost-and-found (忘[わす]れ物[もの]センター) is famous for high recovery rates—notice に marks the place where an item was left behind!',
              es: 'La oficina de objetos perdidos de los trenes en Japón (忘[わす]れ物[もの]センター) es famosa por su altísima tasa de recuperación; ¡fíjate en que に indica el lugar donde dejaste olvidado algo!',
            },
            nextNodeId: 'n2_lost_item',
          },
        ],
      },

      // ---- BRANCH A: PHARMACY ----
      n2_pharmacy: {
        id: 'n2_pharmacy',
        stepNumber: 2,
        npcMood: 'warm',
        stageDirection: {
          en: 'Takahashi nods sympathetically and guides you two steps to the over-the-counter medicine shelf.',
          es: 'Takahashi asiente con empatía y te acompaña dos pasos hacia el estante de medicamentos de venta libre.',
        },
        npcLine: {
          ruby: 'それは つらいですね。熱[ねつ]は ありますか。このあと、観光[かんこう]や 移動[いどう]の 予定[よてい]は ありますか。',
          kana: 'それは つらいですね。ねつは ありますか。このあと、かんこうや いどうの よていは ありますか。',
          romaji:
            'Sore wa tsurai desu ne. Netsu wa arimasu ka. Kono ato, kankou ya idou no yotei wa arimasu ka.',
          tts: 'それはつらいですね。ねつはありますか。このあと、かんこうやいどうのよていはありますか。',
        },
        npcTranslation: {
          en: 'That sounds rough. Do you have a fever? Do you have sightseeing or travel plans later today?',
          es: 'Qué malestar, lo siento. ¿Tiene fiebre? ¿Piensa salir a pasear o viajar durante el resto del día?',
        },
        prompt: {
          en: 'You still have plans this evening and do not want to get sleepy! What do you ask?',
          es: '¡Todavía tienes planes esta tarde y no quieres que te dé sueño! ¿Qué preguntas?',
        },
        choices: [
          {
            id: 'c15-2p-nondrowsy',
            intent: {
              en: 'Say no fever, and ask for non-drowsy medicine',
              es: 'Decir que no tienes fiebre y pedir un medicamento que no dé sueño',
            },
            tone: 'polite',
            jp: {
              ruby: '熱[ねつ]は ありません。眠[ねむ]くならない 薬[くすり]は ありますか。',
              kana: 'ねつは ありません。ねむくならない くすりは ありますか。',
              romaji: 'Netsu wa arimasen. Nemuku naranai kusuri wa arimasu ka.',
              tts: 'ねつはありません。ねむくならないくすりはありますか。',
            },
            translation: {
              en: 'I do not have a fever. Do you have medicine that will not make me drowsy?',
              es: 'No tengo fiebre. ¿Tiene algún medicamento que no dé sueño?',
            },
            tiles: [
              {
                id: 'netsuwa',
                jp: { ruby: '熱[ねつ]は', kana: 'ねつは', romaji: 'netsu wa' },
                role: 'noun',
                gloss: { en: 'fever (topic)', es: 'fiebre' },
              },
              {
                id: 'arimasen',
                jp: { ruby: 'ありません。', kana: 'ありません。', romaji: 'arimasen.' },
                role: 'verb',
                gloss: { en: 'do not have', es: 'no tengo' },
              },
              {
                id: 'nemuku',
                jp: { ruby: '眠[ねむ]くならない', kana: 'ねむくならない', romaji: 'nemuku naranai' },
                role: 'adj',
                gloss: { en: 'non-drowsy', es: 'que no da sueño' },
              },
              {
                id: 'kusuri',
                jp: { ruby: '薬[くすり]は', kana: 'くすりは', romaji: 'kusuri wa' },
                role: 'noun',
                gloss: { en: 'medicine (topic)', es: 'medicamento' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'do you have?', es: '¿tiene?' },
              },
              {
                id: 'dist-nemuku_naru',
                jp: { ruby: '眠[ねむ]くなる', kana: 'ねむくなる', romaji: 'nemuku naru' },
                role: 'adj',
                gloss: { en: 'makes you sleepy', es: 'que da sueño' },
              },
            ],
            acceptedTileSequences: [
              ['netsuwa', 'arimasen', 'nemuku', 'kusuri', 'arimasuka'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'Many Japanese cold medicines include sedating antihistamines, so 眠[ねむ]くならない薬[くすり] ("medicine that does not make you sleepy") is an essential travel phrase!',
              es: 'Muchos medicamentos japoneses para el resfriado contienen antihistamínicos que producen somnolencia, así que 眠[ねむ]くならない薬[くすり] ("medicamento que no da sueño") es una frase clave al viajar.',
            },
            nextNodeId: 'n3_med_choice',
          },
          {
            id: 'c15-2p-morning',
            intent: {
              en: 'Explain it started this morning and ask what he recommends',
              es: 'Explicar que empezó esta mañana y pedir una recomendación',
            },
            tone: 'warm',
            jp: {
              ruby: '今朝[けさ]から 痛[いた]いです。おすすめは ありますか。',
              kana: 'けさから いたいです。おすすめは ありますか。',
              romaji: 'Kesa kara itai desu. Osusume wa arimasu ka.',
              tts: 'けさからいたいです。おすすめはありますか。',
            },
            translation: {
              en: 'It has hurt since this morning. Do you have a recommendation?',
              es: 'Me duele desde esta mañana. ¿Qué me recomienda?',
            },
            tiles: [
              {
                id: 'kesakara',
                jp: { ruby: '今朝[けさ]から', kana: 'けさから', romaji: 'kesa kara', tts: 'けさから' },
                role: 'time',
                gloss: { en: 'since this morning', es: 'desde esta mañana' },
              },
              {
                id: 'itai',
                jp: { ruby: '痛[いた]いです。', kana: 'いたいです。', romaji: 'itai desu.' },
                role: 'adj',
                gloss: { en: 'it hurts', es: 'me duele' },
              },
              {
                id: 'osusume',
                jp: { ruby: 'おすすめは', kana: 'おすすめは', romaji: 'osusume wa' },
                role: 'noun',
                gloss: { en: 'recommendation', es: 'recomendación' },
              },
              {
                id: 'arimasuka',
                jp: { ruby: 'ありますか', kana: 'ありますか', romaji: 'arimasu ka' },
                role: 'verb',
                gloss: { en: 'do you have?', es: '¿tiene?' },
              },
              {
                id: 'dist-ashita',
                jp: { ruby: '明日[あした]から', kana: 'あしたから', romaji: 'ashita kara', tts: 'あしたから' },
                role: 'time',
                gloss: { en: 'from tomorrow', es: 'desde mañana' },
              },
            ],
            acceptedTileSequences: [
              ['kesakara', 'itai', 'osusume', 'arimasuka'],
            ],
            rapportDelta: 1,
            culturalNote: {
              en: 'Giving a timeline like 今朝[けさ]から ("since this morning") or 昨日[きのう]から ("since yesterday") helps pharmacists narrow down the right relief.',
              es: 'Indicar desde cuándo tienes los síntomas, como 今朝[けさ]から ("desde esta mañana") o 昨日[きのう]から ("desde ayer"), ayuda al farmacéutico a elegir el remedio adecuado.',
            },
            nextNodeId: 'n3_med_choice',
          },
          {
            id: 'c15-2p-vague',
            intent: {
              en: 'Say vaguely "Anything strong is fine"',
              es: 'Responder sin dar detalles: "Cualquier cosa fuerte está bien"',
            },
            tone: 'direct',
            jp: {
              ruby: '強[つよ]い 薬[くすり]、何[なん]でも いいです。',
              kana: 'つよい くすり、なんでも いいです。',
              romaji: 'Tsuyoi kusuri, nan demo ii desu.',
              tts: 'つよいくすり、なんでもいいです。',
            },
            translation: {
              en: 'Strong medicine—anything is fine.',
              es: 'Un medicamento fuerte, cualquiera está bien.',
            },
            tiles: [
              {
                id: 'tsuyoi',
                jp: { ruby: '強[つよ]い', kana: 'つよい', romaji: 'tsuyoi' },
                role: 'adj',
                gloss: { en: 'strong', es: 'fuerte' },
              },
              {
                id: 'kusuri',
                jp: { ruby: '薬[くすり]、', kana: 'くすり、', romaji: 'kusuri,' },
                role: 'noun',
                gloss: { en: 'medicine', es: 'medicamento' },
              },
              {
                id: 'nandemo',
                jp: { ruby: '何[なん]でも', kana: 'なんでも', romaji: 'nan demo', tts: 'なんでも' },
                role: 'expr',
                gloss: { en: 'anything', es: 'cualquier cosa' },
              },
              {
                id: 'iidesu',
                jp: { ruby: 'いいです', kana: 'いいです', romaji: 'ii desu' },
                role: 'expr',
                gloss: { en: 'is fine', es: 'está bien' },
              },
              {
                id: 'dist-yowai',
                jp: { ruby: '弱[よわ]い', kana: 'よわい', romaji: 'yowai' },
                role: 'adj',
                gloss: { en: 'weak / mild', es: 'suave / débil' },
              },
            ],
            acceptedTileSequences: [['tsuyoi', 'kusuri', 'nandemo', 'iidesu']],
            rapportDelta: -1,
            culturalNote: {
              en: 'Japanese pharmacy rules require careful safety checks, so saying 何[なん]でもいいです makes staff pause and ask extra clarifying questions.',
              es: 'En Japón las normas de farmacia exigen controles estrictos de seguridad, así que decir 何[なん]でもいいです obliga al personal a detenerse y hacerte varias preguntas extra.',
            },
            nextNodeId: 'n3_med_choice',
          },
        ],
      },

      n3_med_choice: {
        id: 'n3_med_choice',
        stepNumber: 3,
        npcMood: 'warm',
        stageDirection: {
          en: 'Takahashi selects a clean blue-and-white box of gentle, non-drowsy relief tablets and checks the back label carefully.',
          es: 'Takahashi elige una caja blanca y azul de comprimidos suaves que no producen sueño y revisa el reverso con atención.',
        },
        npcLine: {
          ruby: 'こちらが 眠[ねむ]くなりにくい タイプです。アレルギーや 飲[の]んでいる 薬[くすり]は ありますか。',
          kana: 'こちらが ねむくなりにくい タイプです。アレルギーや のんでいる くすりは ありますか。',
          romaji:
            'Kochira ga nemuku narinikui taipu desu. Arerugii ya nonde iru kusuri wa arimasu ka.',
          tts: 'こちらがねむくなりにくいタイプです。アレルギーやのんでいるくすりはありますか。',
        },
        npcTranslation: {
          en: 'This is a non-drowsy type. Do you have any allergies or other medications you are currently taking?',
          es: 'Esta es una fórmula que no da sueño. ¿Tiene alguna alergia o está tomando otro medicamento?',
        },
        prompt: {
          en: 'Confirm allergies and ask clearly how to take the medicine.',
          es: 'Confirma si tienes alergias y pregunta con claridad cómo se toma.',
        },
        choices: [
          {
            id: 'c15-3p-dosage',
            intent: {
              en: 'Say no allergies, and ask how many times a day to take it',
              es: 'Decir que no tienes alergias y preguntar cuántas veces al día se toma',
            },
            tone: 'polite',
            jp: {
              ruby: 'アレルギーは ありません。一日[いちにち]に 何回[なんかい] 飲[の]みますか。',
              kana: 'アレルギーは ありません。いちにちに なんかい のみますか。',
              romaji: 'Arerugii wa arimasen. Ichinichi ni nankai nomimasu ka.',
              tts: 'アレルギーはありません。いちにちになんかいのみますか。',
            },
            translation: {
              en: 'I have no allergies. How many times a day do I take it?',
              es: 'No tengo alergias. ¿Cuántas veces al día se toma?',
            },
            tiles: [
              {
                id: 'arerugii',
                jp: { ruby: 'アレルギーは', kana: 'アレルギーは', romaji: 'arerugii wa' },
                role: 'noun',
                gloss: { en: 'allergies (topic)', es: 'alergias' },
              },
              {
                id: 'arimasen',
                jp: { ruby: 'ありません。', kana: 'ありません。', romaji: 'arimasen.' },
                role: 'verb',
                gloss: { en: 'none / do not have', es: 'no tengo' },
              },
              {
                id: 'ichinichi',
                jp: { ruby: '一日[いちにち]に', kana: 'いちにちに', romaji: 'ichinichi ni', tts: 'いちにちに' },
                role: 'time',
                gloss: { en: 'per day', es: 'al día' },
              },
              {
                id: 'nankai',
                jp: { ruby: '何回[なんかい]', kana: 'なんかい', romaji: 'nankai', tts: 'なんかい' },
                role: 'expr',
                gloss: { en: 'how many times', es: 'cuántas veces' },
              },
              {
                id: 'nomimasuka',
                jp: { ruby: '飲[の]みますか', kana: 'のみますか', romaji: 'nomimasu ka' },
                role: 'verb',
                gloss: { en: 'do I take/drink?', es: '¿se toma?' },
              },
              {
                id: 'dist-tabemasuka',
                jp: { ruby: '食[た]べますか', kana: 'たべますか', romaji: 'tabemasu ka' },
                role: 'verb',
                gloss: { en: 'do I eat?', es: '¿se come?' },
              },
            ],
            acceptedTileSequences: [
              ['arerugii', 'arimasen', 'ichinichi', 'nankai', 'nomimasuka'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'In Japanese, you always "drink" (飲[の]む) pills and tablets—never 食[た]べる! 一日[いちにち]に何回[なんかい]飲[の]みますか is super clear.',
              es: 'En japonés, para tomar pastillas siempre se usa el verbo "beber" (飲[の]む), ¡nunca 食[た]べる! Preguntar 一日[いちにち]に何回[なんかい]飲[の]みますか resulta clarísimo.',
            },
            nextNodeId: 'n4_pharmacy_close',
          },
          {
            id: 'c15-3p-aftermeal',
            intent: {
              en: 'Say no allergies, and confirm whether to take it after meals',
              es: 'Decir que no tienes alergias y confirmar si es después de comer',
            },
            tone: 'polite',
            jp: {
              ruby: 'ありません。食後[しょくご]に 飲[の]みますか。',
              kana: 'ありません。しょくごに のみますか。',
              romaji: 'Arimasen. Shokugo ni nomimasu ka.',
              tts: 'ありません。しょくごにのみますか。',
            },
            translation: {
              en: 'None. Should I take it after meals?',
              es: 'Ninguna. ¿Se toma después de las comidas?',
            },
            tiles: [
              {
                id: 'arimasen',
                jp: { ruby: 'ありません。', kana: 'ありません。', romaji: 'arimasen.' },
                role: 'verb',
                gloss: { en: 'none', es: 'ninguna' },
              },
              {
                id: 'shokugo',
                jp: { ruby: '食後[しょくご]', kana: 'しょくご', romaji: 'shokugo', tts: 'しょくご' },
                role: 'time',
                gloss: { en: 'after meals', es: 'después de comer' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'at (time)', es: 'en (momento)' },
              },
              {
                id: 'nomimasuka',
                jp: { ruby: '飲[の]みますか', kana: 'のみますか', romaji: 'nomimasu ka' },
                role: 'verb',
                gloss: { en: 'do I take?', es: '¿se toma?' },
              },
              {
                id: 'dist-shokuzen',
                jp: { ruby: '食前[しょくぜん]', kana: 'しょくぜん', romaji: 'shokuzen', tts: 'しょくぜん' },
                role: 'time',
                gloss: { en: 'before meals', es: 'antes de comer' },
              },
            ],
            acceptedTileSequences: [
              ['arimasen', 'shokugo', 'ni', 'nomimasuka'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: '食後[しょくご] (after meals) appears on almost every Japanese medicine box—usually meaning within 30 minutes of eating.',
              es: '食後[しょくご] (después de las comidas) aparece en casi todas las cajas de medicamentos en Japón y suele indicar tomarlo dentro de los 30 minutos posteriores a comer.',
            },
            nextNodeId: 'n4_pharmacy_close',
          },
          {
            id: 'c15-3p-skip',
            intent: {
              en: 'Wave off the details ("It is fine, I will figure it out later")',
              es: 'Restarle importancia ("Está bien, después me fijo")',
            },
            tone: 'casual',
            jp: {
              ruby: '大丈夫[だいじょうぶ]です、あとで 読[よ]みます。',
              kana: 'だいじょうぶです、あとで よみます。',
              romaji: 'Daijoubu desu, ato de yomimasu.',
              tts: 'だいじょうぶです、あとでよみます。',
            },
            translation: {
              en: 'It is fine, I will read it later.',
              es: 'Está bien, lo leo después.',
            },
            tiles: [
              {
                id: 'daijoubu',
                jp: { ruby: '大丈夫[だいじょうぶ]です、', kana: 'だいじょうぶです、', romaji: 'daijoubu desu,' },
                role: 'adj',
                gloss: { en: 'it is fine', es: 'está bien' },
              },
              {
                id: 'atode',
                jp: { ruby: 'あとで', kana: 'あとで', romaji: 'ato de' },
                role: 'time',
                gloss: { en: 'later', es: 'después' },
              },
              {
                id: 'yomimasu',
                jp: { ruby: '読[よ]みます', kana: 'よみます', romaji: 'yomimasu' },
                role: 'verb',
                gloss: { en: 'I will read', es: 'lo leeré' },
              },
              {
                id: 'dist-imamade',
                jp: { ruby: '今[いま]まで', kana: 'いままで', romaji: 'ima made' },
                role: 'time',
                gloss: { en: 'until now', es: 'hasta ahora' },
              },
            ],
            acceptedTileSequences: [['daijoubu', 'atode', 'yomimasu']],
            rapportDelta: 0,
            culturalNote: {
              en: 'Japanese medicine leaflets are dense kanji—confirming dosage out loud at the counter saves guesswork back at your hotel!',
              es: 'Los prospectos de los medicamentos en Japón están llenos de kanji; confirmar la dosis en el mostrador te ahorra tener que adivinar al volver al hotel.',
            },
            nextNodeId: 'n4_pharmacy_close',
          },
        ],
      },

      n4_pharmacy_close: {
        id: 'n4_pharmacy_close',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Takahashi jots "3x / after meals" clearly on the paper sleeve and sets a small bottle of water next to it.',
          es: 'Takahashi anota con letra clara "3 veces al día / después de comer" en el sobre de papel y apoya una botellita de agua al lado.',
        },
        npcLine: {
          ruby: '一日[いちにち]三回[さんかい]、食後[しょくご]に 飲[の]んでくださいね。ほかに 必要[ひつよう]な ものは ありますか。',
          kana: 'いちにちさんかい、しょくごに のんでくださいね。ほかに ひつような ものは ありますか。',
          romaji:
            'Ichinichi sankai, shokugo ni nonde kudasai ne. Hoka ni hitsuyou na mono wa arimasu ka.',
          tts: 'いちにちさんかい、しょくごにのんでくださいね。ほかにひつようなものはありますか。',
        },
        npcTranslation: {
          en: 'Please take it three times a day after meals. Is there anything else you need?',
          es: 'Tómelo tres veces al día después de las comidas, por favor. ¿Necesita algo más?',
        },
        prompt: {
          en: 'How do you wrap up at the pharmacy counter?',
          es: '¿Cómo te despides en el mostrador de la farmacia?',
        },
        choices: [
          {
            id: 'c15-4p-grateful',
            intent: {
              en: 'Thank Takahashi warmly—he really saved your afternoon!',
              es: 'Agradecerle de corazón: ¡te salvó la tarde!',
            },
            tone: 'warm',
            jp: {
              ruby: 'とても 助[たす]かりました！ありがとうございます。',
              kana: 'とても たすかりました！ありがとうございます。',
              romaji: 'Totemo tasukarimashita! Arigatou gozaimasu.',
              tts: 'とてもたすかりました！ありがとうございます。',
            },
            translation: {
              en: 'That really saved me! Thank you so much.',
              es: '¡Me ayudó muchísimo! Muchas gracias.',
            },
            tiles: [
              {
                id: 'totemo',
                jp: { ruby: 'とても', kana: 'とても', romaji: 'totemo' },
                role: 'expr',
                gloss: { en: 'very / really', es: 'muchísimo' },
              },
              {
                id: 'tasukarimashita',
                jp: { ruby: '助[たす]かりました！', kana: 'たすかりました！', romaji: 'tasukarimashita!' },
                role: 'verb',
                gloss: { en: 'was a huge help / saved me', es: 'me salvó / fue de gran ayuda' },
              },
              {
                id: 'arigatou',
                jp: { ruby: 'ありがとうございます', kana: 'ありがとうございます', romaji: 'arigatou gozaimasu' },
                role: 'expr',
                gloss: { en: 'thank you very much', es: 'muchas gracias' },
              },
              {
                id: 'dist-wasuremashita',
                jp: { ruby: '忘[わす]れました！', kana: 'わすれました！', romaji: 'wasuremashita!' },
                role: 'verb',
                gloss: { en: 'forgot', es: 'olvidé' },
              },
            ],
            acceptedTileSequences: [['totemo', 'tasukarimashita', 'arigatou']],
            rapportDelta: 2,
            culturalNote: {
              en: '助[たす]かりました ("you really helped/saved me") carries deep, genuine gratitude whenever someone solves a real travel snag.',
              es: '助[たす]かりました ("me salvó / fue de enorme ayuda") transmite una gratitud profunda y sincera cuando alguien te saca de un verdadero apuro de viaje.',
            },
            nextNodeId: 'ending_gold',
          },
          {
            id: 'c15-4p-lozenge',
            intent: {
              en: 'Ask to add throat lozenges and a memo slip just in case',
              es: 'Pedir además unas pastillas para la garganta y la nota con las indicaciones por las dudas',
            },
            tone: 'polite',
            jp: {
              ruby: 'のど飴[あめ]も 一[ひと]つ お願[ねが]いします。',
              kana: 'のどあめも ひとつ おねがいします。',
              romaji: 'Nodoame mo hitotsu onegaishimasu.',
              tts: 'のどあめもひとつおねがいします。',
            },
            translation: {
              en: 'One pack of throat lozenges too, please.',
              es: 'Un paquete de pastillas para la garganta también, por favor.',
            },
            tiles: [
              {
                id: 'nodoame',
                jp: { ruby: 'のど飴[あめ]も', kana: 'のどあめも', romaji: 'nodoame mo' },
                role: 'noun',
                gloss: { en: 'throat lozenges too', es: 'pastillas para la garganta también' },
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
                id: 'dist-wa',
                jp: { ruby: 'のど飴[あめ]は', kana: 'のどあめは', romaji: 'nodoame wa' },
                role: 'noun',
                gloss: { en: 'throat lozenges (topic)', es: 'pastillas (tema)' },
              },
            ],
            acceptedTileSequences: [['nodoame', 'hitotsu', 'onegaishimasu']],
            rapportDelta: 1,
            culturalNote: {
              en: 'Japanese のど飴[あめ] (herbal/honey throat drops) are famous among travelers for dry train air and long sightseeing days.',
              es: 'Las のど飴[あめ] (pastillas de miel y hierbas para la garganta) son muy populares entre viajeros para aliviar el aire seco de los trenes y los días largos de caminata.',
            },
            nextNodeId: 'ending_silver',
          },
          {
            id: 'c15-4p-uncertain',
            intent: {
              en: 'Admit you are still not sure which symptom to treat',
              es: 'Admitir que todavía no tienes claro qué síntoma tratar',
            },
            tone: 'direct',
            jp: {
              ruby: 'うーん、よく わかりません。もう 少[すこ]し 考[かんが]えます。',
              kana: 'うーん、よく わかりません。もう すこし かんがえます。',
              romaji: 'Uun, yoku wakarimasen. Mou sukoshi kangaemasu.',
              tts: 'うーん、よくわかりません。もうすこしかんがえます。',
            },
            translation: {
              en: 'Hmm, I am not really sure. I will think about it a little more.',
              es: 'Mmm, no lo tengo muy claro. Lo voy a pensar un poco más.',
            },
            tiles: [
              {
                id: 'uun',
                jp: { ruby: 'うーん、', kana: 'うーん、', romaji: 'uun,' },
                role: 'expr',
                gloss: { en: 'hmm', es: 'mmm' },
              },
              {
                id: 'yoku',
                jp: { ruby: 'よく わかりません。', kana: 'よく わかりません。', romaji: 'yoku wakarimasen.' },
                role: 'verb',
                gloss: { en: 'do not really know', es: 'no sé bien' },
              },
              {
                id: 'mousukoshi',
                jp: { ruby: 'もう 少[すこ]し', kana: 'もう すこし', romaji: 'mou sukoshi' },
                role: 'expr',
                gloss: { en: 'a little more', es: 'un poco más' },
              },
              {
                id: 'kangaemasu',
                jp: { ruby: '考[かんが]えます', kana: 'かんがえます', romaji: 'kangaemasu' },
                role: 'verb',
                gloss: { en: 'will think about it', es: 'lo pensaré' },
              },
              {
                id: 'dist-kaimasu',
                jp: { ruby: '買[か]います', kana: 'かいます', romaji: 'kaimasu' },
                role: 'verb',
                gloss: { en: 'will buy', es: 'compraré' },
              },
            ],
            acceptedTileSequences: [
              ['uun', 'yoku', 'mousukoshi', 'kangaemasu'],
            ],
            rapportDelta: -1,
            culturalNote: {
              en: 'Being vague slows down pharmacy help, though Takahashi kindly hands you a bilingual symptom card so you can point next time!',
              es: 'Hablar sin precisión demora la atención en la farmacia, aunque Takahashi te entrega amablemente una tarjeta bilingüe de síntomas para que puedas señalarlos la próxima vez.',
            },
            nextNodeId: 'ending_detour',
          },
        ],
      },

      // ---- BRANCH B: LOST ITEM ----
      n2_lost_item: {
        id: 'n2_lost_item',
        stepNumber: 2,
        npcMood: 'warm',
        stageDirection: {
          en: 'Takahashi opens the station lost-and-found terminal smoothly and looks up with reassuring calm.',
          es: 'Takahashi abre con soltura el sistema de objetos perdidos de la estación y levanta la vista con una calma tranquilizadora.',
        },
        npcLine: {
          ruby: 'ご安心[あんしん]ください、すぐ 調[しら]べますね。どんな 傘[かさ]ですか。色[いろ]や 特徴[とくちょう]を 教[おし]えてください。',
          kana: 'ごあんしんください、すぐ しらべますね。どんな かさですか。いろや とくちょうを おしえてください。',
          romaji:
            'Go-anshin kudasai, sugu shirabemasu ne. Donna kasa desu ka. Iro ya tokuchou o oshiete kudasai.',
          tts: 'ごあんしんください、すぐしらべますね。どんなかさですか。いろやとくちょうをおしえてください。',
        },
        npcTranslation: {
          en: 'Please do not worry, I will check right away. What kind of umbrella is it? Please tell me its color or any features.',
          es: 'No se preocupe, enseguida lo busco en el sistema. ¿Cómo es su paraguas? Dígame el color o algún detalle que lo distinga.',
        },
        prompt: {
          en: 'Describe your lost item clearly so Takahashi can search the log!',
          es: '¡Describe tu objeto perdido con claridad para que Takahashi lo busque en el registro!',
        },
        choices: [
          {
            id: 'c15-2l-blue_folding',
            intent: {
              en: 'Describe it specifically—a small blue folding umbrella',
              es: 'Describirlo en detalle: un paraguas plegable azul y pequeño',
            },
            tone: 'polite',
            jp: {
              ruby: '青[あお]くて 小[ちい]さい 折[お]りたたみ傘[がさ]です。',
              kana: 'あおくて ちいさい おりたたみがさです。',
              romaji: 'Aokute chiisai oritatamigasa desu.',
              tts: 'あおくてちいさいおりたたみがさです。',
            },
            translation: {
              en: 'It is a small blue folding umbrella.',
              es: 'Es un paraguas plegable azul y pequeño.',
            },
            tiles: [
              {
                id: 'aokute',
                jp: { ruby: '青[あお]くて', kana: 'あおくて', romaji: 'aokute' },
                role: 'adj',
                gloss: { en: 'blue and', es: 'azul y' },
              },
              {
                id: 'chiisai',
                jp: { ruby: '小[ちい]さい', kana: 'ちいさい', romaji: 'chiisai' },
                role: 'adj',
                gloss: { en: 'small', es: 'pequeño' },
              },
              {
                id: 'oritatami',
                jp: { ruby: '折[お]りたたみ傘[がさ]', kana: 'おりたたみがさ', romaji: 'oritatamigasa' },
                role: 'noun',
                gloss: { en: 'folding umbrella', es: 'paraguas plegable' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'expr',
                gloss: { en: 'it is', es: 'es' },
              },
              {
                id: 'dist-ookii',
                jp: { ruby: '大[おお]きい', kana: 'おおきい', romaji: 'ookii' },
                role: 'adj',
                gloss: { en: 'big', es: 'grande' },
              },
            ],
            acceptedTileSequences: [
              ['aokute', 'chiisai', 'oritatami', 'desu'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'Chaining two い-adjectives with 〜くて (青[あお]くて小[ちい]さい = "blue and small") lets you describe lost items sharply in one breath!',
              es: 'Unir dos adjetivos en い con 〜くて (青[あお]くて小[ちい]さい = "azul y pequeño") te permite describir objetos perdidos con total claridad en una sola frase.',
            },
            nextNodeId: 'n3_lost_details',
          },
          {
            id: 'c15-2l-bag',
            intent: {
              en: 'Clarify it is a black bag with your umbrella tucked inside',
              es: 'Aclarar que es un bolso negro con el paraguas adentro',
            },
            tone: 'polite',
            jp: {
              ruby: '黒[くろ]い かばんです。中[なか]に 傘[かさ]が 入[はい]っています。',
              kana: 'くろい かばんです。なかに かさが はいっています。',
              romaji: 'Kuroi kaban desu. Naka ni kasa ga haitte imasu.',
              tts: 'くろいかばんです。なかにかさがはいっています。',
            },
            translation: {
              en: 'It is a black bag. There is an umbrella inside it.',
              es: 'Es un bolso negro. Tiene un paraguas adentro.',
            },
            tiles: [
              {
                id: 'kuroi',
                jp: { ruby: '黒[くろ]い', kana: 'くろい', romaji: 'kuroi' },
                role: 'adj',
                gloss: { en: 'black', es: 'negro' },
              },
              {
                id: 'kaban',
                jp: { ruby: 'かばんです。', kana: 'かばんです。', romaji: 'kaban desu.' },
                role: 'noun',
                gloss: { en: 'it is a bag', es: 'es un bolso' },
              },
              {
                id: 'nakani',
                jp: { ruby: '中[なか]に', kana: 'なかに', romaji: 'naka ni', tts: 'なかに' },
                role: 'noun',
                gloss: { en: 'inside', es: 'adentro' },
              },
              {
                id: 'kasaga',
                jp: { ruby: '傘[かさ]が', kana: 'かさが', romaji: 'kasa ga' },
                role: 'noun',
                gloss: { en: 'umbrella (subject)', es: 'paraguas' },
              },
              {
                id: 'haitte',
                jp: { ruby: '入[はい]っています', kana: 'はいっています', romaji: 'haitte imasu' },
                role: 'verb',
                gloss: { en: 'is inside', es: 'está adentro' },
              },
              {
                id: 'dist-kasao',
                jp: { ruby: '傘[かさ]を', kana: 'かさを', romaji: 'kasa o' },
                role: 'noun',
                gloss: { en: 'umbrella (object)', es: 'paraguas (objeto)' },
              },
            ],
            acceptedTileSequences: [
              ['kuroi', 'kaban', 'nakani', 'kasaga', 'haitte'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: '中[なか]に [Item] が入[はい]っています ("there is [item] inside") is the gold phrase for proving ownership of a lost bag!',
              es: '中[なか]に [Objeto] が入[はい]っています ("adentro hay [objeto]") es la frase clave para demostrar que un bolso perdido te pertenece.',
            },
            nextNodeId: 'n3_lost_details',
          },
          {
            id: 'c15-2l-vague',
            intent: {
              en: 'Say vaguely "Just a normal umbrella, I do not remember well"',
              es: 'Responder sin dar detalles: "Un paraguas común, no recuerdo bien"',
            },
            tone: 'casual',
            jp: {
              ruby: 'ふつうの 傘[かさ]です。よく 覚[おぼ]えていません。',
              kana: 'ふつうの かさです。よく おぼえていません。',
              romaji: 'Futsuu no kasa desu. Yoku oboete imasen.',
              tts: 'ふつうのかさです。よくおぼえていません。',
            },
            translation: {
              en: 'Just a normal umbrella. I do not remember well.',
              es: 'Es un paraguas común. No recuerdo bien.',
            },
            tiles: [
              {
                id: 'futsuu',
                jp: { ruby: 'ふつうの', kana: 'ふつうの', romaji: 'futsuu no' },
                role: 'adj',
                gloss: { en: 'ordinary / normal', es: 'normal / común' },
              },
              {
                id: 'kasa',
                jp: { ruby: '傘[かさ]です。', kana: 'かさです。', romaji: 'kasa desu.' },
                role: 'noun',
                gloss: { en: 'it is an umbrella', es: 'es un paraguas' },
              },
              {
                id: 'yoku',
                jp: { ruby: 'よく', kana: 'よく', romaji: 'yoku' },
                role: 'expr',
                gloss: { en: 'well', es: 'bien' },
              },
              {
                id: 'oboete',
                jp: { ruby: '覚[おぼ]えていません', kana: 'おぼえていません', romaji: 'oboete imasen' },
                role: 'verb',
                gloss: { en: 'do not remember', es: 'no recuerdo' },
              },
              {
                id: 'dist-shitte',
                jp: { ruby: '知[し]っています', kana: 'しっています', romaji: 'shitte imasu' },
                role: 'verb',
                gloss: { en: 'know', es: 'sé / conozco' },
              },
            ],
            acceptedTileSequences: [['futsuu', 'kasa', 'yoku', 'oboete']],
            rapportDelta: -1,
            culturalNote: {
              en: 'On a rainy Tokyo day, hundreds of umbrellas get turned in—even naming color (青[あお], 黒[くろ]) or folding style speeds things up enormously!',
              es: 'En un día de lluvia en Tokio se acumulan cientos de paraguas olvidados; ¡incluso mencionar el color (青[あお], 黒[くろ]) o si es plegable acelera muchísimo la búsqueda!',
            },
            nextNodeId: 'n3_lost_details',
          },
        ],
      },

      n3_lost_details: {
        id: 'n3_lost_details',
        stepNumber: 3,
        npcMood: 'curious',
        stageDirection: {
          en: 'Takahashi taps briskly on his keyboard and perks up as a matching train report appears on screen.',
          es: 'Takahashi escribe rápido en el teclado y se entusiasma al ver aparecer un registro coincidente en la pantalla.',
        },
        npcLine: {
          ruby: 'あ、山手線[やまのてせん]で 似[に]た 届[とど]け出[で]が ありますよ！何時[なんじ]ごろ、どの 駅[えき]で 降[お]りましたか。',
          kana: 'あ、やまのてせんで にた とどけでが ありますよ！なんじごろ、どの えきで おりましたか。',
          romaji:
            'A, Yamanote-sen de nita todokede ga arimasu yo! Nanji goro, dono eki de orimashita ka.',
          tts: 'あ、やまのてせんでにたとどけでがありますよ！なんじごろ、どのえきでおりましたか。',
        },
        npcTranslation: {
          en: 'Oh, there is a similar report on the Yamanote Line! Around what time and at which station did you get off?',
          es: '¡Ah, hay un aviso muy parecido en la línea Yamanote! ¿A qué hora aproximadamente y en qué estación se bajó?',
        },
        prompt: {
          en: 'Give Takahashi the train details to confirm the match!',
          es: '¡Dale a Takahashi los detalles del tren para confirmar la coincidencia!',
        },
        choices: [
          {
            id: 'c15-3l-exact',
            intent: {
              en: 'Give the exact time and station—around 3 PM at Shinjuku',
              es: 'Dar la hora y la estación exactas: alrededor de las 15:00 en Shinjuku',
            },
            tone: 'polite',
            jp: {
              ruby: '三時[さんじ]ごろ、新宿駅[しんじゅくえき]で 降[お]りました。',
              kana: 'さんじごろ、しんじゅくえきで おりました。',
              romaji: 'Sanji goro, Shinjuku-eki de orimashita.',
              tts: 'さんじごろ、しんじゅくえきでおりました。',
            },
            translation: {
              en: 'Around 3 o’clock, I got off at Shinjuku Station.',
              es: 'Alrededor de las tres me bajé en la estación Shinjuku.',
            },
            tiles: [
              {
                id: 'sanji',
                jp: { ruby: '三時[さんじ]ごろ、', kana: 'さんじごろ、', romaji: 'sanji goro,', tts: 'さんじごろ' },
                role: 'time',
                gloss: { en: 'around 3:00', es: 'alrededor de las 3:00' },
              },
              {
                id: 'shinjuku',
                jp: { ruby: '新宿駅[しんじゅくえき]', kana: 'しんじゅくえき', romaji: 'Shinjuku-eki', tts: 'しんじゅくえき' },
                role: 'noun',
                gloss: { en: 'Shinjuku Station', es: 'Estación Shinjuku' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'at (location)', es: 'en (lugar)' },
              },
              {
                id: 'orimashita',
                jp: { ruby: '降[お]りました', kana: 'おりました', romaji: 'orimashita' },
                role: 'verb',
                gloss: { en: 'got off', es: 'me bajé' },
              },
              {
                id: 'dist-norimashita',
                jp: { ruby: '乗[の]りました', kana: 'のりました', romaji: 'norimashita' },
                role: 'verb',
                gloss: { en: 'boarded / got on', es: 'me subí' },
              },
            ],
            acceptedTileSequences: [['sanji', 'shinjuku', 'de', 'orimashita']],
            rapportDelta: 2,
            culturalNote: {
              en: 'Notice the pair: 駅[えき]で乗[の]る (board at a station) vs 駅[えき]で降[お]りる (get off at a station)—knowing both makes station counters effortless!',
              es: 'Fíjate en este par: 駅[えき]で乗[の]る (subirse en una estación) frente a 駅[えき]で降[お]りる (bajarse en una estación); ¡conocer ambos hace todo más fácil en las estaciones!',
            },
            nextNodeId: 'n4_lost_claim',
          },
          {
            id: 'c15-3l-claim_how',
            intent: {
              en: 'Ask how to claim it if that report is yours',
              es: 'Preguntar cómo retirarlo si ese aviso corresponde a tu objeto',
            },
            tone: 'polite',
            jp: {
              ruby: 'もし あったら、どうやって 受[う]け取[と]りますか。',
              kana: 'もし あったら、どうやって うけとりますか。',
              romaji: 'Moshi attara, douyatte uketorimasu ka.',
              tts: 'もしあったら、どうやってうけとりますか。',
            },
            translation: {
              en: 'If it is there, how do I pick it up?',
              es: 'Si aparece, ¿cómo hago para retirarlo?',
            },
            tiles: [
              {
                id: 'moshi',
                jp: { ruby: 'もし あったら、', kana: 'もし あったら、', romaji: 'moshi attara,' },
                role: 'expr',
                gloss: { en: 'if it is found', es: 'si aparece' },
              },
              {
                id: 'douyatte',
                jp: { ruby: 'どうやって', kana: 'どうやって', romaji: 'douyatte' },
                role: 'expr',
                gloss: { en: 'how', es: 'cómo' },
              },
              {
                id: 'uketori',
                jp: { ruby: '受[う]け取[と]りますか', kana: 'うけとりますか', romaji: 'uketorimasu ka' },
                role: 'verb',
                gloss: { en: 'do I receive/claim?', es: '¿lo retiro?' },
              },
              {
                id: 'dist-okurimasu',
                jp: { ruby: '送[おく]りますか', kana: 'おくりますか', romaji: 'okurimasu ka' },
                role: 'verb',
                gloss: { en: 'do I send?', es: '¿lo envío?' },
              },
            ],
            acceptedTileSequences: [['moshi', 'douyatte', 'uketori']],
            rapportDelta: 1,
            culturalNote: {
              en: '受[う]け取[と]る (to receive / pick up) is the exact word station staff use for claiming lost items with an ID.',
              es: '受[う]け取[と]る (recibir / retirar) es el verbo exacto que usa el personal ferroviario al entregar objetos perdidos contra presentación de documento.',
            },
            nextNodeId: 'n4_lost_claim',
          },
          {
            id: 'c15-3l-approx',
            intent: {
              en: 'Say it was about an hour ago, though you are unsure of the train car',
              es: 'Decir que fue hace más o menos una hora, aunque no recuerdas en qué vagón ibas',
            },
            tone: 'casual',
            jp: {
              ruby: '一時間[いちじかん]くらい 前[まえ]ですが、車[しゃ]両[りょう]は わかりません。',
              kana: 'いちじかんくらい まえですが、しゃりょうは わかりません。',
              romaji: 'Ichijikan kurai mae desu ga, sharyou wa wakarimasen.',
              tts: 'いちじかんくらいまえですが、しゃりょうはわかりません。',
            },
            translation: {
              en: 'It was about an hour ago, though I do not know which car.',
              es: 'Fue hace más o menos una hora, pero no sé en qué vagón.',
            },
            tiles: [
              {
                id: 'ichijikan',
                jp: { ruby: '一時間[いちじかん]くらい', kana: 'いちじかんくらい', romaji: 'ichijikan kurai', tts: 'いちじかんくらい' },
                role: 'time',
                gloss: { en: 'about one hour', es: 'alrededor de una hora' },
              },
              {
                id: 'maedesuga',
                jp: { ruby: '前[まえ]ですが、', kana: 'まえですが、', romaji: 'mae desu ga,' },
                role: 'time',
                gloss: { en: 'ago, but', es: 'atrás, pero' },
              },
              {
                id: 'sharyou',
                jp: { ruby: '車[しゃ]両[りょう]は', kana: 'しゃりょうは', romaji: 'sharyou wa' },
                role: 'noun',
                gloss: { en: 'train car (topic)', es: 'el vagón' },
              },
              {
                id: 'wakarimasen',
                jp: { ruby: 'わかりません', kana: 'わかりません', romaji: 'wakarimasen' },
                role: 'verb',
                gloss: { en: 'I do not know', es: 'no sé' },
              },
              {
                id: 'dist-atodesuga',
                jp: { ruby: '後[あと]ですが、', kana: 'あとですが、', romaji: 'ato desu ga,' },
                role: 'time',
                gloss: { en: 'later, but', es: 'después, pero' },
              },
            ],
            acceptedTileSequences: [
              ['ichijikan', 'maedesuga', 'sharyou', 'wakarimasen'],
            ],
            rapportDelta: 0,
            culturalNote: {
              en: 'Even an approximate window like 一時間[いちじかん]くらい前[まえ] ("about an hour ago") helps narrow down the train timetable!',
              es: 'Incluso una franja aproximada como 一時間[いちじかん]くらい前[まえ] ("hace más o menos una hora") ayuda a rastrear el tren en el cronograma.',
            },
            nextNodeId: 'n4_lost_claim',
          },
        ],
      },

      n4_lost_claim: {
        id: 'n4_lost_claim',
        stepNumber: 4,
        npcMood: 'delighted',
        stageDirection: {
          en: 'Takahashi sets down the internal handset with a relieved grin and holds up a neat claim slip.',
          es: 'Takahashi cuelga el teléfono interno con una sonrisa de alivio y te muestra un comprobante de entrega.',
        },
        npcLine: {
          ruby: '見[み]つかりました！隣[となり]の 窓口[まどぐち]に 届[とど]いています。お名前[なまえ]と パスポートを 確認[かくにん]しても いいですか。',
          kana: 'みつかりました！となりの まどぐちに とどいています。おなまえと パスポートを かくにんしても いいですか。',
          romaji:
            'Mitsukarimashita! Tonari no madoguchi ni todoite imasu. Onamae to pasupooto o kakunin shite mo ii desu ka.',
          tts: 'みつかりました！となりのまどぐちにとどいています。おなまえとパスポートをかくにんしてもいいですか。',
        },
        npcTranslation: {
          en: 'We found it! It has arrived at the next counter. May I confirm your name and passport?',
          es: '¡Apareció! Ya llegó a la ventanilla de al lado. ¿Puedo confirmar su nombre y pasaporte?',
        },
        prompt: {
          en: 'You are one step from recovering your item! How do you respond?',
          es: '¡Estás a un paso de recuperar lo que perdiste! ¿Qué respondes?',
        },
        choices: [
          {
            id: 'c15-4l-confirm',
            intent: {
              en: 'Hand over your passport happily and express deep relief',
              es: 'Entregar tu pasaporte con alegría y expresar un alivio enorme',
            },
            tone: 'warm',
            jp: {
              ruby: 'はい、どうぞ！本当[ほんとう]に 助[たす]かりました！',
              kana: 'はい、どうぞ！ほんとうに たすかりました！',
              romaji: 'Hai, douzo! Hontou ni tasukarimashita!',
              tts: 'はい、どうぞ！ほんとうにたすかりました！',
            },
            translation: {
              en: 'Yes, here you go! You truly saved me!',
              es: '¡Sí, aquí tiene! ¡De verdad me salvó!',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい、', kana: 'はい、', romaji: 'hai,' },
                role: 'expr',
                gloss: { en: 'yes', es: 'sí' },
              },
              {
                id: 'douzo',
                jp: { ruby: 'どうぞ！', kana: 'どうぞ！', romaji: 'douzo!' },
                role: 'expr',
                gloss: { en: 'here you go', es: 'aquí tiene' },
              },
              {
                id: 'hontouni',
                jp: { ruby: '本当[ほんとう]に', kana: 'ほんとうに', romaji: 'hontou ni' },
                role: 'expr',
                gloss: { en: 'truly / really', es: 'de verdad' },
              },
              {
                id: 'tasukarimashita',
                jp: { ruby: '助[たす]かりました', kana: 'たすかりました', romaji: 'tasukarimashita' },
                role: 'verb',
                gloss: { en: 'saved me / huge help', es: 'me salvó' },
              },
              {
                id: 'dist-komarimashita',
                jp: { ruby: '困[こま]りました', kana: 'こまりました', romaji: 'komarimashita' },
                role: 'verb',
                gloss: { en: 'was in trouble', es: 'estuve en apuros' },
              },
            ],
            acceptedTileSequences: [
              ['hai', 'douzo', 'hontouni', 'tasukarimashita'],
            ],
            rapportDelta: 2,
            culturalNote: {
              en: 'Always carry your passport in Japan—it is both legally required for tourists and essential for claiming lost items at station offices!',
              es: 'Lleva siempre tu pasaporte en Japón: es requisito legal para turistas e indispensable para reclamar objetos perdidos en estaciones.',
            },
            nextNodeId: 'ending_gold',
          },
          {
            id: 'c15-4l-slip',
            intent: {
              en: 'Ask for the claim slip so you can pick it up this evening',
              es: 'Pedir el comprobante para pasar a retirarlo al final de la tarde',
            },
            tone: 'polite',
            jp: {
              ruby: '夕方[ゆうがた]に 受[う]け取[と]っても いいですか。番号[ばんごう]を お願[ねが]いします。',
              kana: 'ゆうがたに うけとっても いいですか。ばんごうを おねがいします。',
              romaji:
                'Yuugata ni uketotte mo ii desu ka. Bangou o onegaishimasu.',
              tts: 'ゆうがたにうけとってもいいですか。ばんごうをおねがいします。',
            },
            translation: {
              en: 'May I pick it up this evening? The reference number, please.',
              es: '¿Puedo pasar a retirarlo al final de la tarde? El número de referencia, por favor.',
            },
            tiles: [
              {
                id: 'yuugata',
                jp: { ruby: '夕方[ゆうがた]に', kana: 'ゆうがたに', romaji: 'yuugata ni' },
                role: 'time',
                gloss: { en: 'in the evening', es: 'al final de la tarde' },
              },
              {
                id: 'uketotte',
                jp: { ruby: '受[う]け取[と]っても', kana: 'うけとっても', romaji: 'uketotte mo' },
                role: 'verb',
                gloss: { en: 'even if I pick up', es: 'si lo retiro' },
              },
              {
                id: 'iidesuka',
                jp: { ruby: 'いいですか。', kana: 'いいですか。', romaji: 'ii desu ka.' },
                role: 'expr',
                gloss: { en: 'is it okay?', es: '¿está bien?' },
              },
              {
                id: 'bangou',
                jp: { ruby: '番号[ばんごう]を', kana: 'ばんごうを', romaji: 'bangou o' },
                role: 'noun',
                gloss: { en: 'number (object)', es: 'el número' },
              },
              {
                id: 'onegaishimasu',
                jp: { ruby: 'お願[ねが]いします', kana: 'おねがいします', romaji: 'onegaishimasu' },
                role: 'expr',
                gloss: { en: 'please', es: 'por favor' },
              },
              {
                id: 'dist-namae',
                jp: { ruby: '名前[なまえ]を', kana: 'なまえを', romaji: 'namae o' },
                role: 'noun',
                gloss: { en: 'name (object)', es: 'el nombre' },
              },
            ],
            acceptedTileSequences: [
              ['yuugata', 'uketotte', 'iidesuka', 'bangou', 'onegaishimasu'],
            ],
            rapportDelta: 1,
            culturalNote: {
              en: 'Station staff write down an inquiry number (お問[と]い合[あ]わせ番号[ばんごう]) on a slip so you can claim your item smoothly later in the day.',
              es: 'El personal anota un número de referencia (お問[と]い合[あ]わせ番号[ばんごう]) en un comprobante para que puedas pasar a retirar tu objeto sin problemas más tarde.',
            },
            nextNodeId: 'ending_silver',
          },
          {
            id: 'c15-4l-unsure',
            intent: {
              en: 'Say you forgot your passport and are not sure if it is really yours',
              es: 'Decir que olvidaste el pasaporte y no sabes con certeza si es el tuyo',
            },
            tone: 'direct',
            jp: {
              ruby: 'パスポートが ありません。色[いろ]も よく わかりません。',
              kana: 'パスポートが ありません。いろも よく わかりません。',
              romaji: 'Pasupooto ga arimasen. Iro mo yoku wakarimasen.',
              tts: 'パスポートがありません。いろもよくわかりません。',
            },
            translation: {
              en: 'I do not have my passport. I am not sure of the color either.',
              es: 'No tengo mi pasaporte conmigo. Tampoco recuerdo bien el color.',
            },
            tiles: [
              {
                id: 'pasupooto',
                jp: { ruby: 'パスポートが', kana: 'パスポートが', romaji: 'pasupooto ga' },
                role: 'noun',
                gloss: { en: 'passport (subject)', es: 'pasaporte' },
              },
              {
                id: 'arimasen',
                jp: { ruby: 'ありません。', kana: 'ありません。', romaji: 'arimasen.' },
                role: 'verb',
                gloss: { en: 'do not have', es: 'no tengo' },
              },
              {
                id: 'iromo',
                jp: { ruby: '色[いろ]も', kana: 'いろも', romaji: 'iro mo' },
                role: 'noun',
                gloss: { en: 'color too', es: 'el color tampoco' },
              },
              {
                id: 'wakarimasen',
                jp: { ruby: 'よく わかりません', kana: 'よく わかりません', romaji: 'yoku wakarimasen' },
                role: 'verb',
                gloss: { en: 'do not really know', es: 'no sé bien' },
              },
              {
                id: 'dist-arimasu',
                jp: { ruby: 'あります。', kana: 'あります。', romaji: 'arimasu.' },
                role: 'verb',
                gloss: { en: 'I have', es: 'tengo' },
              },
            ],
            acceptedTileSequences: [
              ['pasupooto', 'arimasen', 'iromo', 'wakarimasen'],
            ],
            rapportDelta: -1,
            culturalNote: {
              en: 'Without ID or a specific description, staff cannot release an item right away—keeping a quick photo of your bag and carrying your passport helps!',
              es: 'Sin identificación ni una descripción precisa, el personal no puede entregar el objeto en el momento; ¡llevar el pasaporte y tener una foto de tu bolso ayuda muchísimo!',
            },
            nextNodeId: 'ending_detour',
          },
        ],
      },
    },
    endings: {
      ending_gold: {
        id: 'ending_gold',
        tier: 'gold',
        npcMood: 'delighted',
        title: {
          en: 'Crisis Solved with Calm Relief',
          es: 'Imprevisto resuelto con total alivio',
        },
        stampLabel: {
          en: 'Shinjuku Rainy-Day Rescue',
          es: 'Rescate bajo la lluvia en Shinjuku',
        },
        closingLine: {
          ruby: 'よかったです！雨[あめ]で すべりやすいですから、お気[き]をつけて 楽[たの]しい ご旅[りょ]行[こう]を！',
          kana: 'よかったです！あめで すべりやすいですから、おきをつけて たのしい ごりょこうを！',
          romaji:
            'Yokatta desu! Ame de suberiyasui desu kara, oki o tsukete tanoshii goryokou o!',
          tts: 'よかったです！あめですべりやすいですから、おきをつけてたのしいごりょこうを！',
        },
        closingTranslation: {
          en: 'I am so glad! It is slippery in the rain, so please take care and have a wonderful trip!',
          es: '¡Qué alivio! Con la lluvia el suelo está resbaladizo, así que cuídese mucho y disfrute de su viaje.',
        },
        summary: {
          en: 'You handled a real-world Japanese travel curveball like a pro! With clear, calm Japanese, you got the exact help you needed and stepped back into Tokyo with a huge sigh of relief.',
          es: '¡Resolviste un imprevisto real de viaje en Japón con total soltura! Con un japonés claro y sereno conseguiste justo la ayuda que necesitabas y seguiste tu recorrido por Tokio con un gran suspiro de alivio.',
        },
        culturalTakeaway: {
          en: 'Clear specifics—naming symptoms (頭[あたま]が痛[いた]い, 眠[ねむ]くならない薬[くすり]) or colors/times (青[あお]くて小[ちい]さい傘[かさ], 三時[さんじ]ごろ)—unlock Japan’s remarkably attentive service counters.',
          es: 'Dar detalles precisos —síntomas (頭[あたま]が痛[いた]い, 眠[ねむ]くならない薬[くすり]) o colores y horarios (青[あお]くて小[ちい]さい傘[かさ], 三時[さんじ]ごろ)— te permite aprovechar al máximo la excelente atención al público en Japón.',
        },
        xpReward: 120,
      },
      ending_silver: {
        id: 'ending_silver',
        tier: 'silver',
        npcMood: 'warm',
        title: {
          en: 'Helpful Lead & Memo Secured',
          es: 'Buena pista y comprobante en mano',
        },
        stampLabel: {
          en: 'Station Counter Memo Slip',
          es: 'Nota del mostrador de la estación',
        },
        closingLine: {
          ruby: 'こちらの メモを お持[も]ちくださいね。何[なに]か ありましたら、いつでも お声[こえ]かけください！',
          kana: 'こちらの メモを おもちくださいね。なにか ありましたら、いつでも おこえかけください！',
          romaji:
            'Kochira no memo o omochi kudasai ne. Nanika arimashita ra, itsudemo okoekake kudasai!',
          tts: 'こちらのメモをおもちくださいね。なにかありましたら、いつでもおこえかけください！',
        },
        closingTranslation: {
          en: 'Please keep this memo slip with you. If anything comes up, feel free to speak to us anytime!',
          es: 'Conserve esta nota, por favor. Si surge cualquier otra cosa, avísenos en cualquier momento.',
        },
        summary: {
          en: 'Takahashi hands you a neatly written slip with every detail you need for the rest of your rainy afternoon—smooth, polite, and stress-free.',
          es: 'Takahashi te entrega un papel escrito con prolijidad con todos los datos que necesitas para el resto de la tarde lluviosa: práctico, cortés y sin estrés.',
        },
        culturalTakeaway: {
          en: 'Japanese station and pharmacy staff happily write down reference numbers or dosage notes—never hesitate to ask for a quick memo!',
          es: 'El personal de estaciones y farmacias en Japón anota con gusto números de referencia o indicaciones de dosis; ¡nunca dudes en pedir una nota escrita!',
        },
        xpReward: 90,
      },
      ending_detour: {
        id: 'ending_detour',
        tier: 'detour',
        npcMood: 'hesitant',
        title: {
          en: 'The Counter Checklist Lesson',
          es: 'La lección de los detalles en el mostrador',
        },
        stampLabel: {
          en: 'Clear Details Phrase Card',
          es: 'Tarjeta de frases clave',
        },
        closingLine: {
          ruby: '大[だい]丈[じょう]夫[ぶ]ですよ！こちらの カードに 症[しょう]状[じょう]や 色[いろ]を メモして、また お越[こ]しくださいね。',
          kana: 'だいじょうぶですよ！こちらの カードに しょうじょうや いろを メモして、また おこしくださいね。',
          romaji:
            'Daijoubu desu yo! Kochira no kaado ni shoujou ya iro o memo shite, mata okoshi kudasai ne.',
          tts: 'だいじょうぶですよ！こちらのカードにしょうじょうやいろをメモして、またおこしくださいね。',
        },
        closingTranslation: {
          en: 'No worries at all! Jot down the symptoms or color on this card and come back anytime.',
          es: '¡No hay problema! Anote los síntomas o el color en esta tarjeta y vuelva cuando guste.',
        },
        summary: {
          en: 'Being too vague slowed down the counter, yet Takahashi kindly sent you off with a handy phrase card for describing symptoms, colors, and times next round!',
          es: 'Dar pocos detalles frenó el trámite en el mostrador, pero Takahashi te despidió con una tarjeta útil para describir síntomas, colores y horarios la próxima vez.',
        },
        culturalTakeaway: {
          en: 'Before stepping up to a pharmacy or lost-and-found desk, prep 2–3 clear Japanese words: what hurts (頭[あたま]・のど) or color + size + time (青[あお]くて小[ちい]さい・三時[さんじ]ごろ)!',
          es: 'Antes de acercarte a una farmacia o a objetos perdidos, ten a mano 2 o 3 palabras clave: qué te duele (頭[あたま]・のど) o color, tamaño y hora (青[あお]くて小[ちい]さい・三時[さんじ]ごろ).',
        },
        xpReward: 70,
      },
    },
    keyPhrases: [
      {
        id: 'kp15-1',
        jp: {
          ruby: '頭[あたま]が 痛[いた]いです。／のどが 痛[いた]いです。',
          kana: 'あたまが いたいです。／のどが いたいです。',
          romaji: 'Atama ga itai desu. / Nodo ga itai desu.',
          tts: 'あたまがいたいです。のどがいたいです。',
        },
        meaning: {
          en: 'I have a headache. / I have a sore throat.',
          es: 'Me duele la cabeza. / Me duele la garganta.',
        },
        note: {
          en: 'Pattern: [Body part] + が痛[いた]いです.',
          es: 'Estructura: [Parte del cuerpo] + が痛[いた]いです.',
        },
      },
      {
        id: 'kp15-2',
        jp: {
          ruby: '眠[ねむ]くならない 薬[くすり]は ありますか。',
          kana: 'ねむくならない くすりは ありますか。',
          romaji: 'Nemuku naranai kusuri wa arimasu ka.',
          tts: 'ねむくならないくすりはありますか。',
        },
        meaning: {
          en: 'Do you have non-drowsy medicine?',
          es: '¿Tiene algún medicamento que no dé sueño?',
        },
        note: {
          en: 'Crucial at Japanese drugstores when you still have travel plans!',
          es: 'Clave en farmacias japonesas cuando todavía tienes planes de viaje.',
        },
      },
      {
        id: 'kp15-3',
        jp: {
          ruby: '電[でん]車[しゃ]に 傘[かさ]を 忘[わす]れました。',
          kana: 'でんしゃに かさを わすれました。',
          romaji: 'Densha ni kasa o wasuremashita.',
          tts: 'でんしゃにかさをわすれました。',
        },
        meaning: {
          en: 'I forgot my umbrella on the train.',
          es: 'Olvidé mi paraguas en el tren.',
        },
        note: {
          en: 'Use に for the place where you left something behind.',
          es: 'Usa に para indicar el lugar donde dejaste olvidado algo.',
        },
      },
      {
        id: 'kp15-4',
        jp: {
          ruby: '青[あお]くて 小[ちい]さい 折[お]りたたみ傘[がさ]です。',
          kana: 'あおくて ちいさい おりたたみがさです。',
          romaji: 'Aokute chiisai oritatamigasa desu.',
          tts: 'あおくてちいさいおりたたみがさです。',
        },
        meaning: {
          en: 'It is a small blue folding umbrella.',
          es: 'Es un paraguas plegable azul y pequeño.',
        },
        note: {
          en: 'Link two い-adjectives with 〜くて to describe lost items clearly.',
          es: 'Une dos adjetivos en い con 〜くて para describir objetos perdidos con precisión.',
        },
      },
    ],
  },
];
