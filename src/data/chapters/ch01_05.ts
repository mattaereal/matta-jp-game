import type { ChapterModule } from '../../types/game';

/**
 * Minna no Nihongo I · Unit 1 (Chapters 1–5): Foundations & Daily Rhythm.
 * Strictly follows textbook progression (grammar <= chapter), neutral tile glosses,
 * explicit TTS overrides on kanji/counter hazards, and natural Latin American Spanish.
 */
export const CHAPTERS_01_05: ChapterModule[] = [
  // ============================================================================
  // CHAPTER 1 · INTRODUCTIONS & BASICS
  // ============================================================================
  {
    id: 1,
    unit: 'u1',
    title: {
      en: 'Introductions & Basics',
      es: 'Presentaciones y bases',
    },
    grammarSummary: {
      en: 'Introduce yourself and others with A は B です, negate with じゃありません, ask questions with か, and link affiliations using も and の.',
      es: 'Preséntate y presenta a otras personas con A は B です, niega con じゃありません, haz preguntas con か y expresa "también" o pertenencia con も y の.',
    },
    keyPattern: 'A は B です ／ じゃありません ／ ですか ／ も ／ の',
    sceneTint: 'sakura',
    acts: [
      {
        id: 'act1-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：教室[きょうしつ]',
          kana: 'だいいちまく：きょうしつ',
          romaji: 'Dai-ichimaku: Kyoushitsu',
          tts: 'だいいちまく、きょうしつ',
        },
        title: {
          en: 'Act 1 · First Day in the Classroom',
          es: 'Acto 1 · Primer día en el aula',
        },
        timeOfDay: { en: 'Monday · 9:00 AM', es: 'Lunes · 9:00 a. m.' },
        location: {
          en: 'Sakura Japanese School · Classroom',
          es: 'Escuela de Japonés Sakura · Aula',
        },
        characterId: 'haruka',
        backgroundUrl: '/art/scene-classroom.jpg',
        introLine: {
          ruby: 'おはようございます！はじめまして。わたしは はるかです。どうぞ よろしく お願[ねが]いします。',
          kana: 'おはようございます！はじめまして。わたしは はるかです。どうぞ よろしく おねがいします。',
          romaji:
            'Ohayou gozaimasu! Hajimemashite. Watashi wa Haruka desu. Douzo yoroshiku onegai shimasu.',
          tts: 'おはようございます！はじめまして。わたしは はるかです。どうぞ よろしく おねがいします。',
        },
        introTranslation: {
          en: 'Good morning! Nice to meet you. I am Haruka. Pleased to meet you!',
          es: '¡Buenos días! Mucho gusto. Soy Haruka. ¡Encantada de conocerte!',
        },
        stampTitle: {
          en: 'Sakura Classroom Stamp',
          es: 'Sello: Aula Sakura',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard 1 · First Day in Tokyo',
            es: 'Postal 1 · Primer día en Tokio',
          },
          jp: {
            ruby: 'はじめまして。わたしは さくら大学[だいがく]の 学生[がくせい]です。はるかさんは 日本人[にほんじん]です。会社員[かいしゃいん]です。みかさんも 学生[がくせい]です。どうぞ よろしく お願[ねが]いします。',
            kana: 'はじめまして。わたしは さくらだいがくの がくせいです。はるかさんは にほんじんです。かいしゃいんです。みかさんも がくせいです。どうぞ よろしく おねがいします。',
            romaji:
              'Hajimemashite. Watashi wa Sakura daigaku no gakusei desu. Haruka-san wa Nihonjin desu. Kaishain desu. Mika-san mo gakusei desu. Douzo yoroshiku onegai shimasu.',
            tts: 'はじめまして。わたしは さくらだいがくの がくせいです。はるかさんは にほんじんです。かいしゃいんです。みかさんも がくせいです。どうぞ よろしく おねがいします。',
          },
          translation: {
            en: 'Nice to meet you. I am a student at Sakura University. Haruka is Japanese and a company employee. Mika is also a student. Pleased to meet you!',
            es: 'Mucho gusto. Soy estudiante de la Universidad Sakura. Haruka es japonesa y trabaja en una empresa. Mika también es estudiante. ¡Un placer!',
          },
        },
        hotspots: [
          {
            id: 'hs1-1',
            x: 61,
            y: 41,
            label: { en: 'Classroom Blackboard', es: 'Pizarrón del aula' },
            word: {
              ruby: '名前[なまえ]',
              kana: 'なまえ',
              romaji: 'namae',
            },
            example: {
              ruby: '失礼[しつれい]ですが、お名前[なまえ]は？ — わたしは はるかです。',
              kana: 'しつれいですが、おなまえは？ — わたしは はるかです。',
              romaji: 'Shitsurei desu ga, onamae wa? — Watashi wa Haruka desu.',
              tts: 'しつれいですが、おなまえは？ わたしは はるかです。',
            },
            exampleTranslation: {
              en: 'Excuse me, may I ask your name? — I am Haruka.',
              es: 'Disculpe, ¿cuál es su nombre? — Soy Haruka.',
            },
            grammarTip: {
              en: 'Add polite お before 名前 when asking someone else’s name, and never put 〜さん after your own name!',
              es: 'Agrega el prefijo cortés お antes de 名前 al preguntar el nombre de otra persona, ¡y nunca uses 〜さん con tu propio nombre!',
            },
          },
          {
            id: 'hs1-2',
            x: 42,
            y: 58,
            label: { en: 'Teacher’s Desk', es: 'Escritorio del profesor' },
            word: {
              ruby: '先生[せんせい]',
              kana: 'せんせい',
              romaji: 'sensei',
            },
            example: {
              ruby: '山田[やまだ]さんは さくら大学[だいがく]の 先生[せんせい]です。',
              kana: 'やまださんは さくらだいがくの せんせいです。',
              romaji: 'Yamada-san wa Sakura daigaku no sensei desu.',
            },
            exampleTranslation: {
              en: 'Ms. Yamada is a teacher at Sakura University.',
              es: 'La Sra. Yamada es profesora en la Universidad Sakura.',
            },
            grammarTip: {
              en: 'Use 先生 for teachers and instructors, and link an organization to a role with の (さくら大学の 先生).',
              es: 'Usa 先生 para profesores o maestros, y une la institución con el cargo mediante la partícula の (さくら大学の 先生).',
            },
          },
          {
            id: 'hs1-3',
            x: 23,
            y: 79,
            label: { en: 'Student Desk', es: 'Pupitre de estudiante' },
            word: {
              ruby: '学生[がくせい]',
              kana: 'がくせい',
              romaji: 'gakusei',
            },
            example: {
              ruby: 'みかさんは 学生[がくせい]です。わたしも 学生[がくせい]です。',
              kana: 'みかさんは がくせいです。わたしも がくせいです。',
              romaji: 'Mika-san wa gakusei desu. Watashi mo gakusei desu.',
            },
            exampleTranslation: {
              en: 'Mika is a student. I am also a student.',
              es: 'Mika es estudiante. Yo también soy estudiante.',
            },
            grammarTip: {
              en: 'Particle も ("also / too") completely replaces は — say わたしも, never わたしはも!',
              es: 'La partícula も ("también") reemplaza por completo a は: di わたしも, nunca わたしはも.',
            },
          },
          {
            id: 'hs1-4',
            x: 42,
            y: 40,
            label: { en: 'Class Roster Board', es: 'Cartelera de la clase' },
            word: {
              ruby: '会社員[かいしゃいん]',
              kana: 'かいしゃいん',
              romaji: 'kaishain',
            },
            example: {
              ruby: 'けんじさんは 会社員[かいしゃいん]です。学生[がくせい]じゃありません。',
              kana: 'けんじさんは かいしゃいんです。がくせいじゃありません。',
              romaji: 'Kenji-san wa kaishain desu. Gakusei ja arimasen.',
            },
            exampleTranslation: {
              en: 'Kenji is a company employee. He is not a student.',
              es: 'Kenji es empleado de empresa. No es estudiante.',
            },
            grammarTip: {
              en: 'Use 会社員 when stating the occupation in general; use [Company] の 社員 when naming the specific company.',
              es: 'Usa 会社員 para decir "empleado de empresa" en general; usa [Empresa] の 社員 cuando mencionas el nombre de la empresa.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Read Kenji’s introduction card on the bulletin board. What is his occupation?',
                es: 'Lee la tarjeta de presentación de Kenji en la cartelera. ¿A qué se dedica?',
              },
              promptJp: {
                ruby: 'けんじさんは 会社員[かいしゃいん]です。学生[がくせい]じゃありません。',
                kana: 'けんじさんは かいしゃいんです。がくせいじゃありません。',
                romaji: 'Kenji-san wa kaishain desu. Gakusei ja arimasen.',
              },
              options: [
                {
                  id: 'hs1-opt-1',
                  label: {
                    en: 'Company employee',
                    es: 'Empleado de empresa',
                  },
                  jp: {
                    ruby: '会社員[かいしゃいん]です',
                    kana: 'かいしゃいんです',
                    romaji: 'kaishain desu',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Spot on! 会社員です affirms his job, while 学生じゃありません rules out student.',
                    es: '¡Exacto! 会社員です confirma su trabajo y 学生じゃありません descarta que sea estudiante.',
                  },
                },
                {
                  id: 'hs1-opt-2',
                  label: {
                    en: 'University student',
                    es: 'Estudiante universitario',
                  },
                  jp: {
                    ruby: '学生[がくせい]です',
                    kana: 'がくせいです',
                    romaji: 'gakusei desu',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Check the negative ending! 学生じゃありません means he is NOT a student.',
                    es: '¡Fíjate en la negación! 学生じゃありません significa que NO es estudiante.',
                  },
                },
                {
                  id: 'hs1-opt-3',
                  label: {
                    en: 'Japanese teacher',
                    es: 'Profesor de japonés',
                  },
                  jp: {
                    ruby: '先生[せんせい]です',
                    kana: 'せんせいです',
                    romaji: 'sensei desu',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'The card doesn’t say 先生 (teacher) — look closely at 会社員です!',
                    es: 'La tarjeta no dice 先生 (profesor); ¡fíjate bien en 会社員です!',
                  },
                },
              ],
              rewardStamp: {
                en: 'First-Day Roster Stamp',
                es: 'Sello: Lista del primer día',
              },
            },
          },
        ],
        challenges: [
          {
            id: 'c1-1',
            chapter: 1,
            grammarTag: {
              en: 'A は B です · Statement',
              es: 'A は B です · Afirmación',
            },
            npcLine: {
              ruby: 'はじめまして！わたしは はるかです。日本人[にほんじん]です。',
              kana: 'はじめまして！わたしは はるかです。にほんじんです。',
              romaji: 'Hajimemashite! Watashi wa Haruka desu. Nihonjin desu.',
              tts: 'はじめまして！わたしは はるかです。にほんじんです。',
            },
            npcTranslation: {
              en: 'Nice to meet you! I am Haruka. I am Japanese.',
              es: '¡Mucho gusto! Soy Haruka. Soy japonesa.',
            },
            prompt: {
              en: 'Introduce yourself politely: "I am a student."',
              es: 'Preséntate con cortesía: "Soy estudiante".',
            },
            tiles: [
              {
                id: 'watashi',
                jp: { ruby: 'わたし', kana: 'わたし', romaji: 'watashi' },
                role: 'noun',
                gloss: { en: 'I / me', es: 'yo' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'no',
                jp: { ruby: 'の', kana: 'の', romaji: 'no' },
                role: 'particle',
                gloss: { en: 'particle (no)', es: 'partícula (no)' },
              },
              {
                id: 'gakusei',
                jp: {
                  ruby: '学生[がくせい]',
                  kana: 'がくせい',
                  romaji: 'gakusei',
                },
                role: 'noun',
                gloss: { en: 'student', es: 'estudiante' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'am / is (desu)', es: 'soy / es (desu)' },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'desire',
                gloss: { en: 'is ...? (desu ka)', es: '¿es...? (desu ka)' },
              },
            ],
            acceptedTileSequences: [['watashi', 'wa', 'gakusei', 'desu']],
            solution: {
              ruby: 'わたしは 学生[がくせい]です。',
              kana: 'わたしは がくせいです。',
              romaji: 'Watashi wa gakusei desu.',
            },
            extraAcceptedInputs: ['私は学生です', 'わたしはがくせいです'],
            grammarNote: {
              en: 'The core Ch. 1 pattern is [Topic] は [Noun] です. Note that particle は is written は but pronounced "wa"!',
              es: 'La estructura clave del capítulo 1 es [Tema] は [Sustantivo] です. Recuerda que la partícula は se escribe は, pero se pronuncia "wa".',
            },
            mistakeHints: [
              {
                triggerTileId: 'no',
                message: {
                  en: 'Use topic particle は (pronounced "wa") after わたし, not の!',
                  es: 'Usa la partícula de tema は (que se pronuncia "wa") después de わたし, no の.',
                },
              },
              {
                triggerTileId: 'desuka',
                message: {
                  en: 'ですか turns the sentence into a question! For a statement, end with です.',
                  es: 'ですか convierte la oración en pregunta. Para afirmar algo, termina con です.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '学生[がくせい]ですか！どうぞ よろしく お願[ねが]いします！',
                kana: 'がくせいですか！どうぞ よろしく おねがいします！',
                romaji: 'Gakusei desu ka! Douzo yoroshiku onegai shimasu!',
              },
              translation: {
                en: 'Oh, you are a student! Pleased to meet you!',
                es: '¡Ah, eres estudiante! ¡Mucho gusto!',
              },
            },
          },
          {
            id: 'c1-2',
            chapter: 1,
            grammarTag: {
              en: 'A は B じゃありません · Negative',
              es: 'A は B じゃありません · Negación',
            },
            npcLine: {
              ruby: 'すみません、先生[せんせい]ですか。',
              kana: 'すみません、せんせいですか。',
              romaji: 'Sumimasen, sensei desu ka.',
            },
            npcTranslation: {
              en: 'Excuse me, are you a teacher?',
              es: 'Disculpa, ¿eres profesor?',
            },
            prompt: {
              en: 'Clarify politely: "No, I am not a teacher."',
              es: 'Aclara con cortesía: "No, no soy profesor".',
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
                gloss: { en: 'I / me', es: 'yo' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'sensei',
                jp: {
                  ruby: '先生[せんせい]',
                  kana: 'せんせい',
                  romaji: 'sensei',
                },
                role: 'noun',
                gloss: { en: 'teacher', es: 'profesor / maestro' },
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
                  en: 'am not (ja arimasen)',
                  es: 'no soy (ja arimasen)',
                },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'am (desu)', es: 'soy (desu)' },
              },
              {
                id: 'mo',
                jp: { ruby: 'も', kana: 'も', romaji: 'mo' },
                role: 'particle',
                gloss: { en: 'particle (mo)', es: 'partícula (mo)' },
              },
            ],
            acceptedTileSequences: [
              ['iie', 'watashi', 'wa', 'sensei', 'jaarimasen'],
            ],
            solution: {
              ruby: 'いいえ、わたしは 先生[せんせい]じゃありません。',
              kana: 'いいえ、わたしは せんせいじゃありません。',
              romaji: 'Iie, watashi wa sensei ja arimasen.',
            },
            extraAcceptedInputs: [
              'いいえ、わたしは先生ではありません',
              'いいえ、先生じゃありません',
              'いいえ、先生ではありません',
              'iie, sensei ja arimasen',
              'iie, watashi wa sensei dewa arimasen',
            ],
            grammarNote: {
              en: 'To negate A は B です in polite speech, replace です with じゃありません (or the more formal ではありません).',
              es: 'Para negar A は B です en registro cortés, reemplaza です por じゃありません (o por el más formal ではありません).',
            },
            mistakeHints: [
              {
                triggerTileId: 'desu',
                message: {
                  en: 'です makes an affirmative sentence! Use じゃありません after 先生 to say "am not a teacher."',
                  es: 'です forma una oración afirmativa. Usa じゃありません después de 先生 para decir "no soy profesor".',
                },
              },
              {
                triggerTileId: 'mo',
                message: {
                  en: 'も means "also / too." Here, mark わたし simply as the topic with は!',
                  es: 'も significa "también". Aquí simplemente marca わたし como tema con la partícula は.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'あ、すみません！学生[がくせい]ですね。',
                kana: 'あ、すみません！がくせいですね。',
                romaji: 'A, sumimasen! Gakusei desu ne.',
              },
              translation: {
                en: 'Oh, excuse me! You are a student, right.',
                es: '¡Uy, disculpa! Eres estudiante, claro.',
              },
            },
          },
          {
            id: 'c1-3',
            chapter: 1,
            grammarTag: {
              en: 'N1 の N2 · Affiliation + ですか',
              es: 'N1 の N2 · Pertenencia + ですか',
            },
            npcLine: {
              ruby: 'あの 人[ひと]は みかさんです。学生[がくせい]です。',
              kana: 'あの ひとは みかさんです。がくせいです。',
              romaji: 'Ano hito wa Mika-san desu. Gakusei desu.',
            },
            npcTranslation: {
              en: 'That person is Mika. She is a student.',
              es: 'Esa persona es Mika. Es estudiante.',
            },
            prompt: {
              en: 'Ask Haruka: "Is Mika a student at Sakura University?"',
              es: 'Pregúntale a Haruka: "¿Mika es estudiante de la Universidad Sakura?"',
            },
            tiles: [
              {
                id: 'mikasan',
                jp: { ruby: 'みかさん', kana: 'みかさん', romaji: 'Mika-san' },
                role: 'noun',
                gloss: { en: 'Mika', es: 'Mika' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'sakuradaigaku',
                jp: {
                  ruby: 'さくら大学[だいがく]',
                  kana: 'さくらだいがく',
                  romaji: 'Sakura daigaku',
                },
                role: 'noun',
                gloss: { en: 'Sakura University', es: 'Universidad Sakura' },
              },
              {
                id: 'no',
                jp: { ruby: 'の', kana: 'の', romaji: 'no' },
                role: 'particle',
                gloss: { en: 'particle (no)', es: 'partícula (no)' },
              },
              {
                id: 'mo',
                jp: { ruby: 'も', kana: 'も', romaji: 'mo' },
                role: 'particle',
                gloss: { en: 'particle (mo)', es: 'partícula (mo)' },
              },
              {
                id: 'gakusei',
                jp: {
                  ruby: '学生[がくせい]',
                  kana: 'がくせい',
                  romaji: 'gakusei',
                },
                role: 'noun',
                gloss: { en: 'student', es: 'estudiante' },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'desire',
                gloss: { en: 'is ...? (desu ka)', es: '¿es...? (desu ka)' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is (desu)', es: 'es (desu)' },
              },
            ],
            acceptedTileSequences: [
              ['mikasan', 'wa', 'sakuradaigaku', 'no', 'gakusei', 'desuka'],
            ],
            solution: {
              ruby: 'みかさんは さくら大学[だいがく]の 学生[がくせい]ですか。',
              kana: 'みかさんは さくらだいがくの がくせいですか。',
              romaji: 'Mika-san wa Sakura daigaku no gakusei desu ka.',
            },
            grammarNote: {
              en: 'In N1 の N2, the broader group or institution comes first (さくら大学の 学生 = student of Sakura University). Add か at the end to ask a yes/no question!',
              es: 'En N1 の N2, la institución o grupo va primero (さくら大学の 学生 = estudiante de la Universidad Sakura). Agrega か al final para hacer una pregunta.',
            },
            mistakeHints: [
              {
                triggerTileId: 'desu',
                message: {
                  en: 'You are asking a question! End with ですか instead of です.',
                  es: '¡Estás haciendo una pregunta! Termina con ですか en lugar de です.',
                },
              },
              {
                triggerTileId: 'mo',
                message: {
                  en: 'Link the university and "student" with particle の (さくら大学の 学生)!',
                  es: 'Une la universidad y "estudiante" con la partícula の (さくら大学の 学生).',
                },
              },
              {
                pattern: [
                  'mikasan',
                  'wa',
                  'gakusei',
                  'no',
                  'sakuradaigaku',
                  'desuka',
                ],
                message: {
                  en: 'In Japanese, the modifier comes BEFORE the main noun: さくら大学の 学生 ("Sakura University’s student")!',
                  es: 'En japonés, el modificador va ANTES del sustantivo principal: さくら大学の 学生 ("estudiante de la Universidad Sakura").',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'はい、そうです。さくら大学[だいがく]の 学生[がくせい]です。',
                kana: 'はい、そうです。さくらだいがくの がくせいです。',
                romaji: 'Hai, sou desu. Sakura daigaku no gakusei desu.',
              },
              translation: {
                en: 'Yes, that’s right. She is a student at Sakura University.',
                es: 'Sí, así es. Es estudiante de la Universidad Sakura.',
              },
            },
          },
          {
            id: 'c1-4',
            chapter: 1,
            grammarTag: {
              en: 'A も B です · Also',
              es: 'A も B です · También',
            },
            npcLine: {
              ruby: 'わたしは 会社員[かいしゃいん]です。けんじさんも 会社員[かいしゃいん]ですか。',
              kana: 'わたしは かいしゃいんです。けんじさんも かいしゃいんですか。',
              romaji:
                'Watashi wa kaishain desu. Kenji-san mo kaishain desu ka.',
            },
            npcTranslation: {
              en: 'I am a company employee. Is Kenji a company employee too?',
              es: 'Yo soy empleada de empresa. ¿Kenji también es empleado de empresa?',
            },
            prompt: {
              en: 'Confirm: "Yes, Kenji is also a company employee."',
              es: 'Confirma: "Sí, Kenji también es empleado de empresa".',
            },
            tiles: [
              {
                id: 'hai',
                jp: { ruby: 'はい、', kana: 'はい、', romaji: 'hai,' },
                role: 'expr',
                gloss: { en: 'yes,', es: 'sí,' },
              },
              {
                id: 'kenjisan',
                jp: {
                  ruby: 'けんじさん',
                  kana: 'けんじさん',
                  romaji: 'Kenji-san',
                },
                role: 'noun',
                gloss: { en: 'Kenji', es: 'Kenji' },
              },
              {
                id: 'mo',
                jp: { ruby: 'も', kana: 'も', romaji: 'mo' },
                role: 'particle',
                gloss: { en: 'particle (mo)', es: 'partícula (mo)' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'kaishain',
                jp: {
                  ruby: '会社員[かいしゃいん]',
                  kana: 'かいしゃいん',
                  romaji: 'kaishain',
                },
                role: 'noun',
                gloss: {
                  en: 'company employee',
                  es: 'empleado de empresa',
                },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is (desu)', es: 'es (desu)' },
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
                  es: 'no es (ja arimasen)',
                },
              },
            ],
            acceptedTileSequences: [
              ['hai', 'kenjisan', 'mo', 'kaishain', 'desu'],
            ],
            solution: {
              ruby: 'はい、けんじさんも 会社員[かいしゃいん]です。',
              kana: 'はい、けんじさんも かいしゃいんです。',
              romaji: 'Hai, Kenji-san mo kaishain desu.',
            },
            grammarNote: {
              en: 'Use も ("also") in place of は when the same statement applies to another person or thing: けんじさんも 会社員です.',
              es: 'Usa la partícula も ("también") en lugar de は cuando lo mismo aplica a otra persona o cosa: けんじさんも 会社員です.',
            },
            mistakeHints: [
              {
                triggerTileId: 'wa',
                message: {
                  en: 'To express "also", replace は completely with も: けんじさんも 会社員です!',
                  es: 'Para decir "también", reemplaza は por completo con も: けんじさんも 会社員です.',
                },
              },
              {
                triggerTileId: 'jaarimasen',
                message: {
                  en: 'You are confirming with はい (yes), so finish affirmatively with です!',
                  es: 'Estás confirmando con はい (sí), así que cierra en afirmativo con です.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですか！けんじさんは IMCの 社員[しゃいん]ですね。',
                kana: 'そうですか！けんじさんは IMCの しゃいんですね。',
                romaji: 'Sou desu ka! Kenji-san wa IMC no shain desu ne.',
                tts: 'そうですか！けんじさんは アイエムシーの しゃいんですね。',
              },
              translation: {
                en: 'I see! Kenji is an employee of IMC, right.',
                es: '¡Ah, ya veo! Kenji es empleado de IMC, ¿verdad?',
              },
            },
          },
          {
            id: 'c1-5',
            chapter: 1,
            grammarTag: {
              en: '何歳[なんさい]ですか · Asking Age',
              es: '何歳[なんさい]ですか · Preguntar la edad',
            },
            npcLine: {
              ruby: 'わたしは 25歳[にじゅうごさい]です。みかさんは 22歳[にじゅうにさい]です。',
              kana: 'わたしは にじゅうごさいです。みかさんは にじゅうにさいです。',
              romaji: 'Watashi wa nijuugosai desu. Mika-san wa nijuunisai desu.',
              tts: 'わたしは にじゅうごさいです。みかさんは にじゅうにさいです。',
            },
            npcTranslation: {
              en: 'I am 25 years old. Mika is 22 years old.',
              es: 'Yo tengo 25 años. Mika tiene 22 años.',
            },
            prompt: {
              en: 'Ask Haruka: "How old is Kenji?"',
              es: 'Pregúntale a Haruka: "¿Cuántos años tiene Kenji?"',
            },
            tiles: [
              {
                id: 'kenjisan',
                jp: {
                  ruby: 'けんじさん',
                  kana: 'けんじさん',
                  romaji: 'Kenji-san',
                },
                role: 'noun',
                gloss: { en: 'Kenji', es: 'Kenji' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'nansai',
                jp: {
                  ruby: '何歳[なんさい]',
                  kana: 'なんさい',
                  romaji: 'nansai',
                  tts: 'なんさい',
                },
                role: 'expr',
                gloss: { en: 'how old (nansai)', es: 'cuántos años (nansai)' },
              },
              {
                id: 'nanjin',
                jp: {
                  ruby: '何人[なんじん]',
                  kana: 'なんじん',
                  romaji: 'nanjin',
                  tts: 'なんじん',
                },
                role: 'expr',
                gloss: {
                  en: 'what nationality (nanjin)',
                  es: 'qué nacionalidad (nanjin)',
                },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'desire',
                gloss: { en: 'is ...? (desu ka)', es: '¿es...? (desu ka)' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is (desu)', es: 'es (desu)' },
              },
            ],
            acceptedTileSequences: [['kenjisan', 'wa', 'nansai', 'desuka']],
            solution: {
              ruby: 'けんじさんは 何歳[なんさい]ですか。',
              kana: 'けんじさんは なんさいですか。',
              romaji: 'Kenji-san wa nansai desu ka.',
              tts: 'けんじさんは なんさいですか。',
            },
            extraAcceptedInputs: [
              'けんじさんはおいくつですか',
              'kenji-san wa oikutsu desu ka',
              'kenjisan wa nansai desu ka',
            ],
            grammarNote: {
              en: 'Ask someone’s age with 何歳ですか (or the softer, more polite おいくつですか). Watch special age readings: 1歳 (いっさい), 8歳 (はっさい), 10歳 (じゅっさい), and 20歳 (はたち)!',
              es: 'Pregunta la edad con 何歳ですか (o con el más cortés おいくつですか). ¡Ojo con las lecturas especiales: 1歳 (いっさい), 8歳 (はっさい), 10歳 (じゅっさい) y 20歳 (はたち)!',
            },
            mistakeHints: [
              {
                triggerTileId: 'nanjin',
                message: {
                  en: '何人 asks nationality ("what nationality?"). To ask age ("how old?"), use 何歳!',
                  es: '何人 pregunta la nacionalidad. Para preguntar la edad ("¿cuántos años?"), usa 何歳.',
                },
              },
              {
                triggerTileId: 'desu',
                message: {
                  en: 'Don’t forget か at the end to form the question: 何歳ですか!',
                  es: 'No te olvides de agregar か al final para formar la pregunta: 何歳ですか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'けんじさんは 28歳[にじゅうはっさい]です！',
                kana: 'けんじさんは にじゅうはっさいです！',
                romaji: 'Kenji-san wa nijuuhassai desu!',
                tts: 'けんじさんは にじゅうはっさいです！',
              },
              translation: {
                en: 'Kenji is 28 years old!',
                es: '¡Kenji tiene 28 años!',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act1-1': {
        jp: {
          ruby: 'ありがとうございます！どうぞ よろしく お願[ねが]いします。',
          kana: 'ありがとうございます！どうぞ よろしく おねがいします。',
          romaji:
            'Arigatou gozaimasu! Douzo yoroshiku onegai shimasu.',
        },
        tr: {
          en: 'Thank you very much! Very pleased to meet you!',
          es: '¡Muchas gracias! ¡Qué gusto conocerte!',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp1-1',
        formula: 'N1 は N2 です',
        title: {
          en: 'Basic Identity ("A is B")',
          es: 'Identidad básica ("A es B")',
        },
        explanation: {
          en: 'Particle は (pronounced "wa") marks the topic N1, and です politely finishes the sentence. Unlike English, Japanese has no "a/an" or plural endings.',
          es: 'La partícula は (pronunciada "wa") marca el tema N1 y です cierra la oración con cortesía. En japonés no existen artículos ("un/una") ni terminaciones de plural.',
        },
        example: {
          ruby: 'わたしは さくら大学[だいがく]の 学生[がくせい]です。',
          kana: 'わたしは さくらだいがくの がくせいです。',
          romaji: 'Watashi wa Sakura daigaku no gakusei desu.',
        },
        exampleTranslation: {
          en: 'I am a student at Sakura University.',
          es: 'Soy estudiante de la Universidad Sakura.',
        },
      },
      {
        id: 'gp1-2',
        formula: 'N1 は N2 じゃありません',
        title: {
          en: 'Polite Negative ("A is not B")',
          es: 'Negación cortés ("A no es B")',
        },
        explanation: {
          en: 'Replace です with じゃありません in everyday conversation (or ではありません in formal writing and speeches) to say what someone or something is not.',
          es: 'Reemplaza です por じゃありません en la conversación cotidiana (o por ではありません en textos y discursos formales) para decir que algo o alguien no es B.',
        },
        example: {
          ruby: 'けんじさんは 先生[せんせい]じゃありません。',
          kana: 'けんじさんは せんせいじゃありません。',
          romaji: 'Kenji-san wa sensei ja arimasen.',
        },
        exampleTranslation: {
          en: 'Kenji is not a teacher.',
          es: 'Kenji no es profesor.',
        },
      },
      {
        id: 'gp1-3',
        formula: 'S + か ／ 何歳[なんさい]ですか',
        title: {
          en: 'Questions with か & Asking Age',
          es: 'Preguntas con か y cómo preguntar la edad',
        },
        explanation: {
          en: 'Simply add か to the end of a polite sentence to make a question — word order stays identical! Ask age with 何歳ですか (standard) or おいくつですか (extra polite).',
          es: 'Solo agrega か al final de una oración cortés para hacer una pregunta: ¡el orden de las palabras no cambia! Pregunta la edad con 何歳ですか o con el más cortés おいくつですか.',
        },
        example: {
          ruby: 'みかさんは 何歳[なんさい]ですか。— 22歳[にじゅうにさい]です。',
          kana: 'みかさんは なんさいですか。— にじゅうにさいです。',
          romaji: 'Mika-san wa nansai desu ka. — Nijuunisai desu.',
          tts: 'みかさんは なんさいですか。にじゅうにさいです。',
        },
        exampleTranslation: {
          en: 'How old is Mika? — She is 22 years old.',
          es: '¿Cuántos años tiene Mika? — Tiene 22 años.',
        },
      },
      {
        id: 'gp1-4',
        formula: 'N1 も N2 です ／ N1 の N2',
        title: {
          en: '"Also" (も) & Affiliation (の)',
          es: '"También" (も) y pertenencia (の)',
        },
        explanation: {
          en: 'Use も instead of は when the same description applies to another topic ("also"). Use の to connect an organization or group to a person (IMC の 社員).',
          es: 'Usa la partícula も en lugar de は cuando se aplica la misma descripción a otro tema ("también"). Usa la partícula の para unir una institución o empresa con una persona (IMC の 社員).',
        },
        example: {
          ruby: 'はるかさんは 会社員[かいしゃいん]です。けんじさんも 会社員[かいしゃいん]です。',
          kana: 'はるかさんは かいしゃいんです。けんじさんも かいしゃいんです。',
          romaji: 'Haruka-san wa kaishain desu. Kenji-san mo kaishain desu.',
        },
        exampleTranslation: {
          en: 'Haruka is a company employee. Kenji is also a company employee.',
          es: 'Haruka es empleada de empresa. Kenji también es empleado de empresa.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v1-1',
        jp: { ruby: 'わたし', kana: 'わたし', romaji: 'watashi' },
        meaning: { en: 'I / me', es: 'yo' },
        tag: { en: 'Pronoun', es: 'Pronombre' },
      },
      {
        id: 'v1-2',
        jp: { ruby: '学生[がくせい]', kana: 'がくせい', romaji: 'gakusei' },
        meaning: { en: 'student', es: 'estudiante' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v1-3',
        jp: { ruby: '先生[せんせい]', kana: 'せんせい', romaji: 'sensei' },
        meaning: { en: 'teacher / instructor', es: 'profesor / maestro' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v1-4',
        jp: {
          ruby: '会社員[かいしゃいん]',
          kana: 'かいしゃいん',
          romaji: 'kaishain',
        },
        meaning: { en: 'company employee', es: 'empleado de empresa' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v1-5',
        jp: { ruby: '社員[しゃいん]', kana: 'しゃいん', romaji: 'shain' },
        meaning: {
          en: 'employee of (~ company)',
          es: 'empleado de (~ empresa)',
        },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v1-6',
        jp: { ruby: '大学[だいがく]', kana: 'だいがく', romaji: 'daigaku' },
        meaning: { en: 'university', es: 'universidad' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v1-7',
        jp: { ruby: '医者[いしゃ]', kana: 'いしゃ', romaji: 'isha' },
        meaning: { en: 'doctor', es: 'médico / doctor' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v1-8',
        jp: {
          ruby: '日本人[にほんじん]',
          kana: 'にほんじん',
          romaji: 'Nihonjin',
          tts: 'にほんじん',
        },
        meaning: { en: 'Japanese person', es: 'japonés / japonesa' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v1-9',
        jp: { ruby: '名前[なまえ]', kana: 'なまえ', romaji: 'namae' },
        meaning: { en: 'name', es: 'nombre' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v1-10',
        jp: {
          ruby: '何歳[なんさい]',
          kana: 'なんさい',
          romaji: 'nansai',
          tts: 'なんさい',
        },
        meaning: { en: 'how old', es: 'cuántos años' },
        tag: { en: 'Question', es: 'Pregunta' },
      },
      {
        id: 'v1-11',
        jp: { ruby: 'おいくつ', kana: 'おいくつ', romaji: 'oikutsu' },
        meaning: { en: 'how old (polite)', es: 'cuántos años (cortés)' },
        tag: { en: 'Question', es: 'Pregunta' },
      },
      {
        id: 'v1-12',
        jp: { ruby: 'あの 人[ひと]', kana: 'あの ひと', romaji: 'ano hito' },
        meaning: { en: 'that person', es: 'esa persona' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v1-13',
        jp: {
          ruby: 'はじめまして',
          kana: 'はじめまして',
          romaji: 'hajimemashite',
        },
        meaning: { en: 'nice to meet you', es: 'mucho gusto' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
      {
        id: 'v1-14',
        jp: {
          ruby: 'どうぞ よろしく',
          kana: 'どうぞ よろしく',
          romaji: 'douzo yoroshiku',
        },
        meaning: {
          en: 'pleased to meet you',
          es: 'mucho gusto / un placer',
        },
        tag: { en: 'Expr', es: 'Expresión' },
      },
    ],
    completeTitle: {
      en: 'Chapter 1 Episode Complete!',
      es: '¡Episodio del capítulo 1 completado!',
    },
    completeBody: {
      en: 'You nailed polite introductions (A は B です / じゃありません), yes/no questions (ですか), も, の, and asking age in your Tokyo classroom!',
      es: 'Dominaste las presentaciones corteses (A は B です / じゃありません), las preguntas con ですか, las partículas も y の, y cómo preguntar la edad en tu aula de Tokio.',
    },
  },

  // ============================================================================
  // CHAPTER 2 · OBJECTS & OWNERSHIP
  // ============================================================================
  {
    id: 2,
    unit: 'u1',
    title: {
      en: 'Objects & Ownership',
      es: 'Objetos y pertenencia',
    },
    grammarSummary: {
      en: 'Point out everyday items with これ・それ・あれ and この・その・あの N, ask "whose?" with だれの N, and offer choices using 〜か、〜か.',
      es: 'Señala objetos cotidianos con これ・それ・あれ y この・その・あの + sustantivo, pregunta de quién son con だれの N y plantea opciones con 〜か、〜か.',
    },
    keyPattern: 'これ・それ・あれ ／ この・その・あの N ／ だれの N ／ 〜か、〜か',
    sceneTint: 'warm',
    acts: [
      {
        id: 'act2-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：東京[とうきょう]の アパート',
          kana: 'だいいちまく：とうきょうの アパート',
          romaji: 'Dai-ichimaku: Toukyou no apaato',
          tts: 'だいいちまく、とうきょうの アパート',
        },
        title: {
          en: 'Act 1 · Afternoon at Mika’s Apartment',
          es: 'Acto 1 · Tarde en el departamento de Mika',
        },
        timeOfDay: { en: 'Tuesday · 4:00 PM', es: 'Martes · 4:00 p. m.' },
        location: {
          en: 'Mika’s Tokyo Apartment',
          es: 'Departamento de Mika en Tokio',
        },
        characterId: 'mika',
        backgroundUrl: '/art/scene-apartment.jpg',
        introLine: {
          ruby: 'こんにちは！どうぞ。これは コーヒーです。あのう、それは 日本語[にほんご]の ノートですか。',
          kana: 'こんにちは！どうぞ。これは コーヒーです。あのう、それは にほんごの ノートですか。',
          romaji:
            'Konnichiwa! Douzo. Kore wa koohii desu. Anou, sore wa Nihongo no nooto desu ka.',
          tts: 'こんにちは！どうぞ。これは コーヒーです。あのう、それは にほんごの ノートですか。',
        },
        introTranslation: {
          en: 'Hello! Please come in. This is coffee. Um, is that a Japanese notebook?',
          es: '¡Hola! Pasa, adelante. Esto es café. Eh, ¿eso es un cuaderno de japonés?',
        },
        stampTitle: {
          en: 'Tokyo Apartment Stamp',
          es: 'Sello: Departamento en Tokio',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard 2 · Study Afternoon at Mika’s',
            es: 'Postal 2 · Tarde de estudio con Mika',
          },
          jp: {
            ruby: 'これは 日本語[にほんご]の 辞書[じしょ]です。それは カメラの 本[ほん]です。この ノートは わたしのです。あの かばんは みかさんのです。',
            kana: 'これは にほんごの じしょです。それは カメラの ほんです。この ノートは わたしのです。あの かばんは みかさんのです。',
            romaji:
              'Kore wa Nihongo no jisho desu. Sore wa kamera no hon desu. Kono nooto wa watashi no desu. Ano kaban wa Mika-san no desu.',
            tts: 'これは にほんごの じしょです。それは カメラの ほんです。この ノートは わたしのです。あの かばんは みかさんのです。',
          },
          translation: {
            en: 'This is a Japanese dictionary. That is a camera book. This notebook is mine. That bag over there is Mika’s.',
            es: 'Esto es un diccionario de japonés. Eso es un libro sobre cámaras. Este cuaderno es mío. Aquel bolso de allá es de Mika.',
          },
        },
        hotspots: [
          {
            id: 'hs2-1',
            x: 48,
            y: 76,
            label: { en: 'Notebook & Pen on Table', es: 'Cuaderno y lapicera en la mesa' },
            word: {
              ruby: 'ノート',
              kana: 'ノート',
              romaji: 'nooto',
            },
            example: {
              ruby: 'これは 日本語[にほんご]の ノートです。',
              kana: 'これは にほんごの ノートです。',
              romaji: 'Kore wa Nihongo no nooto desu.',
              tts: 'これは にほんごの ノートです。',
            },
            exampleTranslation: {
              en: 'This is a Japanese notebook.',
              es: 'Esto es un cuaderno de japonés.',
            },
            grammarTip: {
              en: 'Use これ for objects close to the speaker, and link a topic/content with の (日本語の ノート).',
              es: 'Usa これ para objetos cercanos a quien habla y une el tema o contenido con la partícula の (日本語の ノート).',
            },
          },
          {
            id: 'hs2-2',
            x: 13,
            y: 77,
            label: { en: 'Canvas Bag by the Shelf', es: 'Bolso junto a la estantería' },
            word: {
              ruby: 'かばん',
              kana: 'かばん',
              romaji: 'kaban',
            },
            example: {
              ruby: 'あの かばんは わたしのです。',
              kana: 'あの かばんは わたしのです。',
              romaji: 'Ano kaban wa watashi no desu.',
            },
            exampleTranslation: {
              en: 'That bag over there is mine.',
              es: 'Aquel bolso de allá es mío.',
            },
            grammarTip: {
              en: 'When the noun is clear from context, drop the repeated noun after の: わたしの かばんです → わたしのです ("It is mine").',
              es: 'Cuando el objeto ya se sobreentiende, puedes omitir el sustantivo repetido después de の: わたしの かばんです → わたしのです ("Es mío").',
            },
          },
          {
            id: 'hs2-3',
            x: 80,
            y: 52,
            label: { en: 'Desk Alarm Clock', es: 'Reloj del escritorio' },
            word: {
              ruby: '時計[とけい]',
              kana: 'とけい',
              romaji: 'tokei',
            },
            example: {
              ruby: 'その 時計[とけい]は みかさんのですか。',
              kana: 'その とけいは みかさんのですか。',
              romaji: 'Sono tokei wa Mika-san no desu ka.',
            },
            exampleTranslation: {
              en: 'Is that clock Mika’s?',
              es: '¿Ese reloj es de Mika?',
            },
            grammarTip: {
              en: 'この・その・あの must ALWAYS be followed directly by a noun (その 時計), while これ・それ・あれ stand alone!',
              es: 'この・その・あの SIEMPRE van seguidos directamente por un sustantivo (その 時計), mientras que これ・それ・あれ van solos.',
            },
          },
          {
            id: 'hs2-4',
            x: 21,
            y: 58,
            label: { en: 'Wooden Bookshelf', es: 'Estantería de madera' },
            word: {
              ruby: '本[ほん]',
              kana: 'ほん',
              romaji: 'hon',
            },
            example: {
              ruby: 'あれは カメラの 本[ほん]です。',
              kana: 'あれは カメラの ほんです。',
              romaji: 'Are wa kamera no hon desu.',
            },
            exampleTranslation: {
              en: 'That over there is a book about cameras.',
              es: 'Aquel de allá es un libro sobre cámaras.',
            },
            grammarTip: {
              en: 'Use あれ (or あの + Noun) when the object is far from BOTH the speaker and the listener.',
              es: 'Usa あれ (o あの + sustantivo) cuando el objeto está lejos tanto de quien habla como de quien escucha.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Read the sticky note inside the book on Mika’s shelf. Whose book is it, and what is it about?',
                es: 'Lee la nota adhesiva dentro del libro en la estantería de Mika. ¿De quién es y de qué trata?',
              },
              promptJp: {
                ruby: 'この 本[ほん]は わたしのです。日本語[にほんご]の 辞書[じしょ]じゃありません。カメラの 本[ほん]です。— はるか',
                kana: 'この ほんは わたしのです。にほんごの じしょじゃありません。カメラの ほんです。— はるか',
                romaji:
                  'Kono hon wa watashi no desu. Nihongo no jisho ja arimasen. Kamera no hon desu. — Haruka',
                tts: 'この ほんは わたしのです。にほんごの じしょじゃありません。カメラの ほんです。はるか。',
              },
              options: [
                {
                  id: 'hs2-opt-1',
                  label: {
                    en: 'Haruka’s camera book',
                    es: 'El libro sobre cámaras de Haruka',
                  },
                  jp: {
                    ruby: 'はるかさんの カメラの 本[ほん]',
                    kana: 'はるかさんの カメラの ほん',
                    romaji: 'Haruka-san no kamera no hon',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Great reading! Signed by Haruka (わたしのです) and clearly labeled カメラの 本です.',
                    es: '¡Muy bien leído! Está firmado por Haruka (わたしのです) y aclara que es カメラの 本です.',
                  },
                },
                {
                  id: 'hs2-opt-2',
                  label: {
                    en: 'Haruka’s Japanese dictionary',
                    es: 'El diccionario de japonés de Haruka',
                  },
                  jp: {
                    ruby: 'はるかさんの 日本語[にほんご]の 辞書[じしょ]',
                    kana: 'はるかさんの にほんごの じしょ',
                    romaji: 'Haruka-san no Nihongo no jisho',
                    tts: 'はるかさんの にほんごの じしょ',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Watch the negative! 日本語の 辞書じゃありません means it is NOT a Japanese dictionary.',
                    es: '¡Ojo con la negación! 日本語の 辞書じゃありません indica que NO es un diccionario de japonés.',
                  },
                },
                {
                  id: 'hs2-opt-3',
                  label: {
                    en: 'Mika’s camera book',
                    es: 'El libro sobre cámaras de Mika',
                  },
                  jp: {
                    ruby: 'みかさんの カメラの 本[ほん]',
                    kana: 'みかさんの カメラの ほん',
                    romaji: 'Mika-san no kamera no hon',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Look at the signature at the end of the note — it says — はるか!',
                    es: 'Fíjate en la firma al final de la nota: dice "— はるか".',
                  },
                },
              ],
              rewardStamp: {
                en: 'Bookshelf Clue Stamp',
                es: 'Sello: Pista de la estantería',
              },
            },
          },
        ],
        challenges: [
          {
            id: 'c2-1',
            chapter: 2,
            grammarTag: 'これは N1 の N2 です',
            npcLine: {
              ruby: 'あ、それは 何[なん]ですか。',
              kana: 'あ、それは なんですか。',
              romaji: 'A, sore wa nan desu ka.',
              tts: 'あ、それは なんですか。',
            },
            npcTranslation: {
              en: 'Oh, what is that?',
              es: 'Ah, ¿qué es eso?',
            },
            prompt: {
              en: 'Answer while holding it: "This is a Japanese dictionary."',
              es: 'Responde mientras lo sostienes: "Esto es un diccionario de japonés".',
            },
            tiles: [
              {
                id: 'kore',
                jp: { ruby: 'これ', kana: 'これ', romaji: 'kore' },
                role: 'noun',
                gloss: { en: 'this (kore)', es: 'esto (kore)' },
              },
              {
                id: 'kono',
                jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
                role: 'adj',
                gloss: { en: 'this + noun (kono)', es: 'este/esta + sust. (kono)' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'nihongo',
                jp: {
                  ruby: '日本語[にほんご]',
                  kana: 'にほんご',
                  romaji: 'Nihongo',
                  tts: 'にほんご',
                },
                role: 'noun',
                gloss: { en: 'Japanese language', es: 'idioma japonés' },
              },
              {
                id: 'no',
                jp: { ruby: 'の', kana: 'の', romaji: 'no' },
                role: 'particle',
                gloss: { en: 'particle (no)', es: 'partícula (no)' },
              },
              {
                id: 'jisho',
                jp: { ruby: '辞書[じしょ]', kana: 'じしょ', romaji: 'jisho' },
                role: 'noun',
                gloss: { en: 'dictionary', es: 'diccionario' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is (desu)', es: 'es (desu)' },
              },
            ],
            acceptedTileSequences: [
              ['kore', 'wa', 'nihongo', 'no', 'jisho', 'desu'],
            ],
            solution: {
              ruby: 'これは 日本語[にほんご]の 辞書[じしょ]です。',
              kana: 'これは にほんごの じしょです。',
              romaji: 'Kore wa Nihongo no jisho desu.',
              tts: 'これは にほんごの じしょです。',
            },
            grammarNote: {
              en: 'Use stand-alone これ directly before は (これは). Link the subject matter with の: 日本語の 辞書 ("Japanese dictionary").',
              es: 'Usa これ solo, directamente antes de は (これは). Une el contenido con la partícula の: 日本語の 辞書 ("diccionario de japonés").',
            },
            mistakeHints: [
              {
                triggerTileId: 'kono',
                message: {
                  en: 'この cannot go directly before は — it needs a noun right after it! Use これ for standalone "this."',
                  es: 'この no puede ir directamente antes de は: siempre necesita un sustantivo detrás. Usa これ cuando va solo.',
                },
              },
              {
                pattern: ['kore', 'wa', 'jisho', 'no', 'nihongo', 'desu'],
                message: {
                  en: 'Put the topic before the object: 日本語の 辞書 ("dictionary of Japanese")!',
                  es: 'Pon el tema antes del objeto: 日本語の 辞書 ("diccionario de japonés").',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'なるほど、日本語[にほんご]の 辞書[じしょ]ですか！',
                kana: 'なるほど、にほんごの じしょですか！',
                romaji: 'Naruhodo, Nihongo no jisho desu ka!',
                tts: 'なるほど、にほんごの じしょですか！',
              },
              translation: {
                en: 'I see, a Japanese dictionary!',
                es: '¡Ah, ya veo, un diccionario de japonés!',
              },
            },
          },
          {
            id: 'c2-2',
            chapter: 2,
            grammarTag: {
              en: '〜ですか、〜ですか · Choice Question',
              es: '〜ですか、〜ですか · Pregunta de opción',
            },
            npcLine: {
              ruby: 'これは わたしのですよ。',
              kana: 'これは わたしのですよ。',
              romaji: 'Kore wa watashi no desu yo.',
            },
            npcTranslation: {
              en: 'This one here is mine.',
              es: 'Este de aquí es mío.',
            },
            prompt: {
              en: 'Ask Mika about what she is holding: "Is that a book or a notebook?"',
              es: 'Pregúntale a Mika por lo que tiene en la mano: "¿Eso es un libro o un cuaderno?"',
            },
            tiles: [
              {
                id: 'sore',
                jp: { ruby: 'それ', kana: 'それ', romaji: 'sore' },
                role: 'noun',
                gloss: { en: 'that (sore)', es: 'eso (sore)' },
              },
              {
                id: 'kore',
                jp: { ruby: 'これ', kana: 'これ', romaji: 'kore' },
                role: 'noun',
                gloss: { en: 'this (kore)', es: 'esto (kore)' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'hondesuka',
                jp: {
                  ruby: '本[ほん]ですか、',
                  kana: 'ほんですか、',
                  romaji: 'hon desu ka,',
                },
                role: 'desire',
                gloss: { en: 'is it a book,', es: '¿es un libro?' },
              },
              {
                id: 'nootodesuka',
                jp: {
                  ruby: 'ノートですか',
                  kana: 'ノートですか',
                  romaji: 'nooto desu ka',
                },
                role: 'desire',
                gloss: { en: 'is it a notebook?', es: '¿es un cuaderno?' },
              },
              {
                id: 'nootodesu',
                jp: {
                  ruby: 'ノートです',
                  kana: 'ノートです',
                  romaji: 'nooto desu',
                },
                role: 'desire',
                gloss: { en: 'it is a notebook', es: 'es un cuaderno' },
              },
            ],
            acceptedTileSequences: [
              ['sore', 'wa', 'hondesuka', 'nootodesuka'],
            ],
            solution: {
              ruby: 'それは 本[ほん]ですか、ノートですか。',
              kana: 'それは ほんですか、ノートですか。',
              romaji: 'Sore wa hon desu ka, nooto desu ka.',
            },
            grammarNote: {
              en: 'To ask an "A or B?" question, simply place two questions side by side: A ですか、B ですか. Answer by naming the choice directly (not はい/いいえ)!',
              es: 'Para preguntar "¿A o B?", solo junta dos preguntas seguidas: A ですか、B ですか. Al responder, se dice directamente la opción correcta (sin はい ni いいえ).',
            },
            mistakeHints: [
              {
                triggerTileId: 'kore',
                message: {
                  en: 'Mika is holding the item, so from your side refer to it as それ ("that" near the listener)!',
                  es: 'Mika tiene el objeto en la mano, así que desde tu lado señálalo con それ ("eso", cerca de quien escucha).',
                },
              },
              {
                triggerTileId: 'nootodesu',
                message: {
                  en: 'Both options in an "A or B?" choice question need ですか: 本ですか、ノートですか!',
                  es: 'Las dos opciones de una pregunta de elección llevan ですか: 本ですか、ノートですか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'ノートです。カメラの メモの ノートです！',
                kana: 'ノートです。カメラの メモの ノートです！',
                romaji: 'Nooto desu. Kamera no memo no nooto desu!',
              },
              translation: {
                en: 'It is a notebook. A notebook for camera notes!',
                es: 'Es un cuaderno. ¡Un cuaderno para mis apuntes de fotografía!',
              },
            },
          },
          {
            id: 'c2-3',
            chapter: 2,
            grammarTag: 'あの N + だれのですか',
            npcLine: {
              ruby: 'あ、かばんですね。',
              kana: 'あ、かばんですね。',
              romaji: 'A, kaban desu ne.',
            },
            npcTranslation: {
              en: 'Oh, that’s a bag over there.',
              es: 'Ah, mira ese bolso de allá.',
            },
            prompt: {
              en: 'Ask about the bag across the room: "Whose bag is that over there?"',
              es: 'Pregunta por el bolso que está al otro lado de la habitación: "¿De quién es aquel bolso?"',
            },
            tiles: [
              {
                id: 'ano',
                jp: { ruby: 'あの', kana: 'あの', romaji: 'ano' },
                role: 'adj',
                gloss: {
                  en: 'that over there + noun (ano)',
                  es: 'aquel + sust. (ano)',
                },
              },
              {
                id: 'are',
                jp: { ruby: 'あれ', kana: 'あれ', romaji: 'are' },
                role: 'noun',
                gloss: { en: 'that over there (are)', es: 'aquello (are)' },
              },
              {
                id: 'kaban',
                jp: { ruby: 'かばん', kana: 'かばん', romaji: 'kaban' },
                role: 'noun',
                gloss: { en: 'bag', es: 'bolso / mochila' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'dareno',
                jp: { ruby: 'だれの', kana: 'だれの', romaji: 'dare no' },
                role: 'expr',
                gloss: { en: 'whose (dare no)', es: 'de quién (dare no)' },
              },
              {
                id: 'dare',
                jp: { ruby: 'だれ', kana: 'だれ', romaji: 'dare' },
                role: 'expr',
                gloss: { en: 'who (dare)', es: 'quién (dare)' },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'desire',
                gloss: { en: 'is ...? (desu ka)', es: '¿es...? (desu ka)' },
              },
            ],
            acceptedTileSequences: [['ano', 'kaban', 'wa', 'dareno', 'desuka']],
            solution: {
              ruby: 'あの かばんは だれのですか。',
              kana: 'あの かばんは だれのですか。',
              romaji: 'Ano kaban wa dare no desu ka.',
            },
            extraAcceptedInputs: [
              'あのかばんはだれのかばんですか',
              'ano kaban wa dare no kaban desu ka',
            ],
            grammarNote: {
              en: 'Before a noun like かばん, use あの (not あれ). Attach の to だれ to ask "whose?": だれのですか (or だれの かばんですか).',
              es: 'Antes de un sustantivo como かばん usa あの (nunca あれ). Agrega la partícula の a だれ para preguntar "¿de quién?": だれのですか (o だれの かばんですか).',
            },
            mistakeHints: [
              {
                triggerTileId: 'are',
                message: {
                  en: 'あれ stands by itself and cannot modify かばん directly. Use あの かばん!',
                  es: 'あれ va solo y no puede modificar directamente a かばん. ¡Usa あの かばん!',
                },
              },
              {
                triggerTileId: 'dare',
                message: {
                  en: 'だれ means "who" — without の, you would ask "Who is that bag?" Add の → だれのですか!',
                  es: 'だれ significa "quién": sin の preguntarías "¿Quién es ese bolso?". Agrega の → だれのですか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'あの かばんは わたしのです！カメラの かばんです。',
                kana: 'あの かばんは わたしのです！カメラの かばんです。',
                romaji: 'Ano kaban wa watashi no desu! Kamera no kaban desu.',
              },
              translation: {
                en: 'That bag over there is mine! It is my camera bag.',
                es: '¡Aquel bolso de allá es mío! Es el bolso de mi cámara.',
              },
            },
          },
          {
            id: 'c2-4',
            chapter: 2,
            grammarTag: {
              en: 'この N は わたしのです · Ownership',
              es: 'この N は わたしのです · Posesión',
            },
            npcLine: {
              ruby: 'その ボールペンは だれのですか。',
              kana: 'その ボールペンは だれのですか。',
              romaji: 'Sono boorupen wa dare no desu ka.',
            },
            npcTranslation: {
              en: 'Whose ballpoint pen is that?',
              es: '¿De quién es esa lapicera?',
            },
            prompt: {
              en: 'Reply naturally: "This ballpoint pen is mine."',
              es: 'Responde con naturalidad: "Esta lapicera es mía".',
            },
            tiles: [
              {
                id: 'kono',
                jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
                role: 'adj',
                gloss: { en: 'this + noun (kono)', es: 'esta + sust. (kono)' },
              },
              {
                id: 'kore',
                jp: { ruby: 'これ', kana: 'これ', romaji: 'kore' },
                role: 'noun',
                gloss: { en: 'this (kore)', es: 'esto (kore)' },
              },
              {
                id: 'boorupen',
                jp: {
                  ruby: 'ボールペン',
                  kana: 'ボールペン',
                  romaji: 'boorupen',
                },
                role: 'noun',
                gloss: { en: 'ballpoint pen', es: 'lapicera' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'watashino',
                jp: { ruby: 'わたしの', kana: 'わたしの', romaji: 'watashi no' },
                role: 'expr',
                gloss: { en: 'mine (watashi no)', es: 'mía (watashi no)' },
              },
              {
                id: 'watashi',
                jp: { ruby: 'わたし', kana: 'わたし', romaji: 'watashi' },
                role: 'noun',
                gloss: { en: 'I / me (watashi)', es: 'yo (watashi)' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is (desu)', es: 'es (desu)' },
              },
            ],
            acceptedTileSequences: [
              ['kono', 'boorupen', 'wa', 'watashino', 'desu'],
            ],
            solution: {
              ruby: 'この ボールペンは わたしのです。',
              kana: 'この ボールペンは わたしのです。',
              romaji: 'Kono boorupen wa watashi no desu.',
            },
            extraAcceptedInputs: [
              'このボールペンはわたしのボールペンです',
              'kono boorupen wa watashi no boorupen desu',
            ],
            grammarNote: {
              en: 'Notice how その in the question flips to この in your answer because the pen is right next to YOU! And わたしのです neatly means "it is mine."',
              es: 'Fíjate cómo その en la pregunta cambia a この en tu respuesta porque la lapicera está junto a ti. Además, わたしのです significa directamente "es mía".',
            },
            mistakeHints: [
              {
                triggerTileId: 'kore',
                message: {
                  en: 'Because ボールペン follows right after, use この ボールペン (not これ ボールペン)!',
                  es: 'Como ボールペン va justo detrás, usa この ボールペン (nunca これ ボールペン).',
                },
              },
              {
                triggerTileId: 'watashi',
                message: {
                  en: 'Without の, わたしです means "This pen IS me"! Add の → わたしのです ("is mine").',
                  es: 'Sin の, わたしです diría "¡Esta lapicera SOY yo!". Agrega の → わたしのです ("es mía").',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'あ、そうですか！はい、どうぞ。',
                kana: 'あ、そうですか！はい、どうぞ。',
                romaji: 'A, sou desu ka! Hai, douzo.',
              },
              translation: {
                en: 'Oh, I see! Here you go.',
                es: '¡Ah, claro! Toma, aquí tienes.',
              },
            },
          },
          {
            id: 'c2-5',
            chapter: 2,
            grammarTag: {
              en: 'そうじゃありません · Correcting Politely',
              es: 'そうじゃありません · Corregir con cortesía',
            },
            npcLine: {
              ruby: 'すみません、それは けんじさんの 傘[かさ]ですか。',
              kana: 'すみません、それは けんじさんの かさですか。',
              romaji: 'Sumimasen, sore wa Kenji-san no kasa desu ka.',
            },
            npcTranslation: {
              en: 'Excuse me, is that Kenji’s umbrella?',
              es: 'Disculpa, ¿ese es el paraguas de Kenji?',
            },
            prompt: {
              en: 'Correct Mika politely: "No, it is not. It is Haruka’s."',
              es: 'Corrige a Mika con amabilidad: "No, no es así. Es de Haruka".',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ、', kana: 'いいえ、', romaji: 'iie,' },
                role: 'expr',
                gloss: { en: 'no,', es: 'no,' },
              },
              {
                id: 'soujaarimasen',
                jp: {
                  ruby: 'そうじゃありません。',
                  kana: 'そうじゃありません。',
                  romaji: 'sou ja arimasen.',
                },
                role: 'desire',
                gloss: {
                  en: 'it is not (sou ja arimasen)',
                  es: 'no es así (sou ja arimasen)',
                },
              },
              {
                id: 'soudesu',
                jp: {
                  ruby: 'そうです。',
                  kana: 'そうです。',
                  romaji: 'sou desu.',
                },
                role: 'desire',
                gloss: { en: 'that is right (sou desu)', es: 'así es (sou desu)' },
              },
              {
                id: 'harukasanno',
                jp: {
                  ruby: 'はるかさんの',
                  kana: 'はるかさんの',
                  romaji: 'Haruka-san no',
                },
                role: 'noun',
                gloss: {
                  en: 'Haruka’s (Haruka-san no)',
                  es: 'de Haruka (Haruka-san no)',
                },
              },
              {
                id: 'harukasan',
                jp: {
                  ruby: 'はるかさん',
                  kana: 'はるかさん',
                  romaji: 'Haruka-san',
                },
                role: 'noun',
                gloss: { en: 'Haruka (Haruka-san)', es: 'Haruka (Haruka-san)' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is (desu)', es: 'es (desu)' },
              },
            ],
            acceptedTileSequences: [
              ['iie', 'soujaarimasen', 'harukasanno', 'desu'],
            ],
            solution: {
              ruby: 'いいえ、そうじゃありません。はるかさんのです。',
              kana: 'いいえ、そうじゃありません。はるかさんのです。',
              romaji: 'Iie, sou ja arimasen. Haruka-san no desu.',
            },
            extraAcceptedInputs: [
              'いいえ、そうではありません。はるかさんのです。',
              'いいえ、そうじゃありません。はるかさんのかさです。',
              'iie, sou dewa arimasen. haruka-san no desu.',
            ],
            grammarNote: {
              en: 'For noun yes/no questions, reply はい、そうです ("Yes, that’s right") or いいえ、そうじゃありません ("No, it is not"), then add the right owner with [Person] の です!',
              es: 'Ante preguntas de sí o no con sustantivos, responde はい、そうです ("Sí, así es") o いいえ、そうじゃありません ("No, no es así"), y luego indica el dueño correcto con [Persona] の です.',
            },
            mistakeHints: [
              {
                triggerTileId: 'soudesu',
                message: {
                  en: 'そうです means "Yes, it is!" After いいえ, negate with そうじゃありません.',
                  es: 'そうです significa "¡Sí, así es!". Después de いいえ, niega con そうじゃありません.',
                },
              },
              {
                triggerTileId: 'harukasan',
                message: {
                  en: 'Remember possessive の! Say はるかさんのです ("It is Haruka’s"), not はるかさんです!',
                  es: '¡No te olvides de la partícula posesiva の! Di はるかさんのです ("Es de Haruka"), no はるかさんです.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'あ、はるかさんの 傘[かさ]ですか！ありがとうございます。',
                kana: 'あ、はるかさんの かさですか！ありがとうございます。',
                romaji: 'A, Haruka-san no kasa desu ka! Arigatou gozaimasu.',
              },
              translation: {
                en: 'Oh, it’s Haruka’s umbrella! Thank you.',
                es: '¡Ah, es el paraguas de Haruka! Muchas gracias.',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act2-1': {
        jp: {
          ruby: 'どうも ありがとうございます！これから お世話[せわ]になります。',
          kana: 'どうも ありがとうございます！これから おせわになります。',
          romaji:
            'Doumo arigatou gozaimasu! Korekara osewa ni narimasu.',
        },
        tr: {
          en: 'Thank you very much! I look forward to your kindness from now on.',
          es: '¡Muchas gracias por todo! De aquí en adelante cuento contigo.',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp2-1',
        formula: 'これ・それ・あれ は N です',
        title: {
          en: 'Stand-Alone Demonstratives (これ / それ / あれ)',
          es: 'Demostrativos independientes (これ / それ / あれ)',
        },
        explanation: {
          en: 'これ = near the speaker ("this"), それ = near the listener ("that"), あれ = far from both ("that over there"). They act as full nouns right before は.',
          es: 'これ = cerca de quien habla ("esto"), それ = cerca de quien escucha ("eso"), あれ = lejos de ambos ("aquello"). Funcionan como sustantivos independientes directamente antes de は.',
        },
        example: {
          ruby: 'これは 日本語[にほんご]の 辞書[じしょ]です。',
          kana: 'これは にほんごの じしょです。',
          romaji: 'Kore wa Nihongo no jisho desu.',
          tts: 'これは にほんごの じしょです。',
        },
        exampleTranslation: {
          en: 'This is a Japanese dictionary.',
          es: 'Esto es un diccionario de japonés.',
        },
      },
      {
        id: 'gp2-2',
        formula: 'この・その・あの + N',
        title: {
          en: 'Noun-Modifying Demonstratives (この / その / あの)',
          es: 'Demostrativos con sustantivo (この / その / あの)',
        },
        explanation: {
          en: 'Follow the exact same distance logic as これ・それ・あれ, but always attach a noun directly afterward: この 本 (this book), その 傘 (that umbrella), あの かばん (that bag over there).',
          es: 'Siguen la misma lógica de distancia que これ・それ・あれ, pero siempre acompañan a un sustantivo: この 本 (este libro), その 傘 (ese paraguas), あの かばん (aquel bolso).',
        },
        example: {
          ruby: 'この ボールペンは わたしのです。',
          kana: 'この ボールペンは わたしのです。',
          romaji: 'Kono boorupen wa watashi no desu.',
        },
        exampleTranslation: {
          en: 'This ballpoint pen is mine.',
          es: 'Esta lapicera es mía.',
        },
      },
      {
        id: 'gp2-3',
        formula: 'N1 の N2 ／ だれの N',
        title: {
          en: 'Topic Content, Possession & "Whose?"',
          es: 'Contenido, posesión y "¿de quién?"',
        },
        explanation: {
          en: 'の connects content to an item (カメラの 本 = book about cameras) AND owner to an item (はるかさんの 傘). You can omit the repeated noun after の (わたしの です = "mine").',
          es: 'La partícula の conecta el tema con un objeto (カメラの 本 = libro sobre cámaras) y al dueño con su pertenencia (はるかさんの 傘). Si el objeto ya se sobreentiende, puedes omitirlo después de の (わたしのです = "es mío").',
        },
        example: {
          ruby: 'あの かばんは だれのですか。— みかさんのです。',
          kana: 'あの かばんは だれのですか。— みかさんのです。',
          romaji: 'Ano kaban wa dare no desu ka. — Mika-san no desu.',
          tts: 'あの かばんは だれのですか。みかさんのです。',
        },
        exampleTranslation: {
          en: 'Whose bag is that over there? — It is Mika’s.',
          es: '¿De quién es aquel bolso? — Es de Mika.',
        },
      },
      {
        id: 'gp2-4',
        formula: 'S1 か、S2 か ／ そうです・そうじゃありません',
        title: {
          en: 'Choice Questions & Confirming',
          es: 'Preguntas de opción y confirmación',
        },
        explanation: {
          en: 'Ask "A or B?" by chaining two ですか clauses: 本ですか、ノートですか. To answer standard noun yes/no questions concisely, say はい、そうです or いいえ、そうじゃありません.',
          es: 'Pregunta "¿A o B?" uniendo dos preguntas con ですか: 本ですか、ノートですか. Para confirmar o negar preguntas de sí o no con sustantivos, responde はい、そうです o いいえ、そうじゃありません.',
        },
        example: {
          ruby: 'それは 本[ほん]ですか、ノートですか。— ノートです。',
          kana: 'それは ほんですか、ノートですか。— ノートです。',
          romaji: 'Sore wa hon desu ka, nooto desu ka. — Nooto desu.',
          tts: 'それは ほんですか、ノートですか。ノートです。',
        },
        exampleTranslation: {
          en: 'Is that a book or a notebook? — It is a notebook.',
          es: '¿Eso es un libro o un cuaderno? — Es un cuaderno.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v2-1',
        jp: { ruby: 'これ', kana: 'これ', romaji: 'kore' },
        meaning: { en: 'this (near speaker)', es: 'esto (cerca de mí)' },
        tag: { en: 'Pronoun', es: 'Pronombre' },
      },
      {
        id: 'v2-2',
        jp: { ruby: 'それ', kana: 'それ', romaji: 'sore' },
        meaning: { en: 'that (near listener)', es: 'eso (cerca de ti)' },
        tag: { en: 'Pronoun', es: 'Pronombre' },
      },
      {
        id: 'v2-3',
        jp: { ruby: 'あれ', kana: 'あれ', romaji: 'are' },
        meaning: { en: 'that over there', es: 'aquello (lejos de ambos)' },
        tag: { en: 'Pronoun', es: 'Pronombre' },
      },
      {
        id: 'v2-4',
        jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
        meaning: { en: 'this (~ noun)', es: 'este / esta (~)' },
        tag: { en: 'Modifier', es: 'Modificador' },
      },
      {
        id: 'v2-5',
        jp: { ruby: 'その', kana: 'その', romaji: 'sono' },
        meaning: { en: 'that (~ noun)', es: 'ese / esa (~)' },
        tag: { en: 'Modifier', es: 'Modificador' },
      },
      {
        id: 'v2-6',
        jp: { ruby: 'あの', kana: 'あの', romaji: 'ano' },
        meaning: { en: 'that (~ over there)', es: 'aquel / aquella (~)' },
        tag: { en: 'Modifier', es: 'Modificador' },
      },
      {
        id: 'v2-7',
        jp: { ruby: '本[ほん]', kana: 'ほん', romaji: 'hon' },
        meaning: { en: 'book', es: 'libro' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v2-8',
        jp: { ruby: '辞書[じしょ]', kana: 'じしょ', romaji: 'jisho' },
        meaning: { en: 'dictionary', es: 'diccionario' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v2-9',
        jp: { ruby: 'ノート', kana: 'ノート', romaji: 'nooto' },
        meaning: { en: 'notebook', es: 'cuaderno' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v2-10',
        jp: { ruby: 'ボールペン', kana: 'ボールペン', romaji: 'boorupen' },
        meaning: { en: 'ballpoint pen', es: 'lapicera' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v2-11',
        jp: { ruby: 'かぎ', kana: 'かぎ', romaji: 'kagi' },
        meaning: { en: 'key', es: 'llave' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v2-12',
        jp: { ruby: '時計[とけい]', kana: 'とけい', romaji: 'tokei' },
        meaning: { en: 'clock / watch', es: 'reloj' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v2-13',
        jp: { ruby: '傘[かさ]', kana: 'かさ', romaji: 'kasa' },
        meaning: { en: 'umbrella', es: 'paraguas' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v2-14',
        jp: { ruby: 'かばん', kana: 'かばん', romaji: 'kaban' },
        meaning: { en: 'bag / briefcase', es: 'bolso / mochila' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
    ],
    completeTitle: {
      en: 'Chapter 2 Episode Complete!',
      es: '¡Episodio del capítulo 2 completado!',
    },
    completeBody: {
      en: 'You practiced これ・それ・あれ vs. この・その・あの N, asking ownership with だれのですか, and choice questions (〜か、〜か) at Mika’s apartment!',
      es: 'Practicaste これ・それ・あれ frente a この・その・あの + sustantivo, cómo preguntar por el dueño con だれのですか y las preguntas de opción (〜か、〜か) en el departamento de Mika.',
    },
  },

  // ============================================================================
  // CHAPTER 3 · PLACES & PRICES
  // ============================================================================
  {
    id: 3,
    unit: 'u1',
    title: {
      en: 'Places & Prices',
      es: 'Lugares y precios',
    },
    grammarSummary: {
      en: 'Locate floors and rooms with ここ・そこ・あそこ and polite こちら・そちら・あちら, ask where (どこ) and how much (いくら), and state origin with [Country] の N.',
      es: 'Ubica pisos y lugares con ここ・そこ・あそこ y las formas corteses こちら・そちら・あちら, pregunta dónde (どこ) y cuánto cuesta (いくら), e indica el origen con [País] の N.',
    },
    keyPattern: 'ここ・そこ・あそこ ／ こちら ／ どこですか ／ いくらですか',
    sceneTint: 'warm',
    acts: [
      {
        id: 'act3-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：デパート',
          kana: 'だいいちまく：デパート',
          romaji: 'Dai-ichimaku: Depaato',
          tts: 'だいいちまく、デパート',
        },
        title: {
          en: 'Act 1 · Shopping at the Department Store',
          es: 'Acto 1 · De compras en la tienda departamental',
        },
        timeOfDay: { en: 'Wednesday · 2:00 PM', es: 'Miércoles · 2:00 p. m.' },
        location: {
          en: 'Ginza Department Store · 1F',
          es: 'Tienda departamental de Ginza · Piso 1',
        },
        characterId: 'kenji',
        backgroundUrl: '/art/scene-department-store.jpg',
        introLine: {
          ruby: 'ここは 銀座[ぎんざ]の デパートです！1階[いっかい]は かばん売[う]り場[ば]と 時計[とけい]売[う]り場[ば]です。',
          kana: 'ここは ぎんざの デパートです！いっかいは かばんうりばと とけいうりばです。',
          romaji:
            'Koko wa Ginza no depaato desu! Ikkai wa kaban-uriba to tokei-uriba desu.',
          tts: 'ここは ぎんざの デパートです！いっかいは かばんうりばと とけいうりばです。',
        },
        introTranslation: {
          en: 'This is the Ginza department store! The 1st floor is the bag section and watch section.',
          es: '¡Esta es la tienda departamental de Ginza! En el primer piso están la sección de bolsos y la de relojes.',
        },
        stampTitle: {
          en: 'Ginza Department Store Stamp',
          es: 'Sello: Tienda de Ginza',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard 3 · Ginza Department Store',
            es: 'Postal 3 · Tienda departamental de Ginza',
          },
          jp: {
            ruby: 'ここは 銀座[ぎんざ]の デパートです。1階[いっかい]は かばん売[う]り場[ば]です。靴売[くつう]り場[ば]は 3階[さんがい]です。この ワインは フランスのです。3000円[さんぜんえん]です。',
            kana: 'ここは ぎんざの デパートです。いっかいは かばんうりばです。くつうりばは さんがいです。この ワインは フランスのです。さんぜんえんです。',
            romaji:
              'Koko wa Ginza no depaato desu. Ikkai wa kaban-uriba desu. Kutsu-uriba wa sangai desu. Kono wain wa Furansu no desu. Sanzen-en desu.',
            tts: 'ここは ぎんざの デパートです。いっかいは かばんうりばです。くつうりばは さんがいです。この ワインは フランスのです。さんぜんえんです。',
          },
          translation: {
            en: 'This is the Ginza department store. The 1st floor is the bag department. The shoe department is on the 3rd floor. This wine is from France. It is 3,000 yen.',
            es: 'Esta es la tienda departamental de Ginza. En el primer piso está la sección de bolsos. La sección de calzado está en el tercer piso. Este vino es de Francia. Cuesta 3000 yenes.',
          },
        },
        hotspots: [
          {
            id: 'hs3-1',
            x: 10,
            y: 65,
            label: { en: 'Leather Bags Counter', es: 'Sección de bolsos' },
            word: {
              ruby: '売[う]り場[ば]',
              kana: 'うりば',
              romaji: 'uriba',
            },
            example: {
              ruby: 'かばん売[う]り場[ば]は ここです。',
              kana: 'かばんうりばは ここです。',
              romaji: 'Kaban-uriba wa koko desu.',
            },
            exampleTranslation: {
              en: 'The bag department is right here.',
              es: 'La sección de bolsos está aquí.',
            },
            grammarTip: {
              en: 'Combine any product noun + 売り場 to name a department store counter: 靴売り場 (shoes), ワイン売り場 (wine)!',
              es: 'Combina cualquier producto + 売り場 para nombrar una sección de la tienda: 靴売り場 (calzado), ワイン売り場 (vinos).',
            },
          },
          {
            id: 'hs3-2',
            x: 22,
            y: 76,
            label: { en: 'Watch Showcase', es: 'Vitrina de relojes' },
            word: {
              ruby: 'いくら',
              kana: 'いくら',
              romaji: 'ikura',
            },
            example: {
              ruby: 'この 時計[とけい]は いくらですか。— 8000円[はっせんえん]です。',
              kana: 'この とけいは いくらですか。— はっせんえんです。',
              romaji: 'Kono tokei wa ikura desu ka. — Hassen-en desu.',
              tts: 'この とけいは いくらですか。はっせんえんです。',
            },
            exampleTranslation: {
              en: 'How much is this watch? — It is 8,000 yen.',
              es: '¿Cuánto cuesta este reloj? — Cuesta 8000 yenes.',
            },
            grammarTip: {
              en: 'Watch sound changes in hundreds and thousands: 300円 (さんびゃくえん), 600円 (ろっぴゃくえん), 800円 (はっぴゃくえん), 3000円 (さんぜんえん), 8000円 (はっせんえん)!',
              es: 'Ojo con los cambios de pronunciación en cientos y miles: 300円 (さんびゃくえん), 600円 (ろっぴゃくえん), 800円 (はっぴゃくえん), 3000円 (さんぜんえん), 8000円 (はっせんえん).',
            },
          },
          {
            id: 'hs3-3',
            x: 69,
            y: 46,
            label: { en: 'Grand Escalators', es: 'Escaleras mecánicas' },
            word: {
              ruby: 'エスカレーター',
              kana: 'エスカレーター',
              romaji: 'esukareetaa',
            },
            example: {
              ruby: 'エスカレーターは あちらです。',
              kana: 'エスカレーターは あちらです。',
              romaji: 'Esukareetaa wa achira desu.',
            },
            exampleTranslation: {
              en: 'The escalator is over there (polite).',
              es: 'Las escaleras mecánicas están por allá (cortés).',
            },
            grammarTip: {
              en: 'こちら・そちら・あちら・どちら are the polite equivalents of ここ・そこ・あそこ・どこ — store staff use them all day!',
              es: 'こちら・そちら・あちら・どちら son las versiones corteses de ここ・そこ・あそこ・どこ: ¡en tiendas y oficinas se escuchan todo el día!',
            },
          },
          {
            id: 'hs3-4',
            x: 83,
            y: 83,
            label: {
              en: '1F Gift & Price Counter',
              es: 'Mostrador de regalos y precios',
            },
            word: {
              ruby: '100円[ひゃくえん]・1000円[せんえん]',
              kana: 'ひゃくえん・せんえん',
              romaji: 'hyaku-en / sen-en',
              tts: 'ひゃくえん、せんえん',
            },
            example: {
              ruby: 'これは 日本[にほん]の お茶[ちゃ]です。1500円[せんごひゃくえん]です。',
              kana: 'これは にほんの おちゃです。せんごひゃくえんです。',
              romaji: 'Kore wa Nihon no ocha desu. Sen-gohyaku-en desu.',
              tts: 'これは にほんの おちゃです。せんごひゃくえんです。',
            },
            exampleTranslation: {
              en: 'This is Japanese tea. It is 1,500 yen.',
              es: 'Esto es té japonés. Cuesta 1500 yenes.',
            },
            grammarTip: {
              en: 'State where a product is made with [Country] の N (日本の お茶, フランスの ワイン, イタリアの 靴).',
              es: 'Indica el país de origen con [País] の N (日本の お茶, フランスの ワイン, イタリアの 靴).',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Check the store price card in Japanese! Which gift costs 3,000 yen (3000円)?',
                es: 'Revisa la etiqueta de precios de la tienda. ¿Qué regalo cuesta 3000 yenes (3000円)?',
              },
              promptJp: {
                ruby: 'イタリアの かばん：9800円[きゅうせんはっぴゃくえん] ／ フランスの ワイン：3000円[さんぜんえん]',
                kana: 'イタリアの かばん：きゅうせんはっぴゃくえん ／ フランスの ワイン：さんぜんえん',
                romaji:
                  'Itaria no kaban: kyuusen-happyaku-en / Furansu no wain: sanzen-en',
                tts: 'イタリアの かばん、きゅうせんはっぴゃくえん。フランスの ワイン、さんぜんえん。',
              },
              options: [
                {
                  id: 'hs3-opt-1',
                  label: { en: 'French wine', es: 'Vino francés' },
                  jp: {
                    ruby: 'フランスの ワイン',
                    kana: 'フランスの ワイン',
                    romaji: 'Furansu no wain',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Exact match! フランスの ワイン is 3000円 (さんぜんえん).',
                    es: '¡Justo ese! フランスの ワイン cuesta 3000円 (さんぜんえん).',
                  },
                },
                {
                  id: 'hs3-opt-2',
                  label: { en: 'Italian bag', es: 'Bolso italiano' },
                  jp: {
                    ruby: 'イタリアの かばん',
                    kana: 'イタリアの かばん',
                    romaji: 'Itaria no kaban',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Check the price tag — イタリアの かばん is 9800円 (9,800 yen)!',
                    es: 'Revisa la etiqueta: イタリアの かばん cuesta 9800円 (9800 yenes).',
                  },
                },
                {
                  id: 'hs3-opt-3',
                  label: { en: 'Japanese wine', es: 'Vino japonés' },
                  jp: {
                    ruby: '日本[にほん]の ワイン',
                    kana: 'にほんの ワイン',
                    romaji: 'Nihon no wain',
                    tts: 'にほんの ワイン',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Look closely at the country name in katakana: フランス means France, not Japan!',
                    es: 'Fíjate bien en el país en katakana: フランス significa Francia, no Japón.',
                  },
                },
              ],
              rewardStamp: {
                en: 'Ginza Shopper Stamp',
                es: 'Sello: Compras en Ginza',
              },
            },
          },
        ],
        challenges: [
          {
            id: 'c3-1',
            chapter: 3,
            grammarTag: {
              en: 'N は どこですか · Asking Location',
              es: 'N は どこですか · Preguntar ubicación',
            },
            npcLine: {
              ruby: 'ここは デパートの 1階[いっかい]です。',
              kana: 'ここは デパートの いっかいです。',
              romaji: 'Koko wa depaato no ikkai desu.',
              tts: 'ここは デパートの いっかいです。',
            },
            npcTranslation: {
              en: 'This is the 1st floor of the department store.',
              es: 'Este es el primer piso de la tienda departamental.',
            },
            prompt: {
              en: 'Ask politely: "Excuse me, where is the elevator?"',
              es: 'Pregunta con cortesía: "Disculpe, ¿dónde está el ascensor?"',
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
                gloss: { en: 'excuse me,', es: 'disculpe,' },
              },
              {
                id: 'erebeetaa',
                jp: {
                  ruby: 'エレベーター',
                  kana: 'エレベーター',
                  romaji: 'erebeetaa',
                },
                role: 'noun',
                gloss: { en: 'elevator', es: 'ascensor' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'doko',
                jp: { ruby: 'どこ', kana: 'どこ', romaji: 'doko' },
                role: 'expr',
                gloss: { en: 'where (doko)', es: 'dónde (doko)' },
              },
              {
                id: 'dare',
                jp: { ruby: 'だれ', kana: 'だれ', romaji: 'dare' },
                role: 'expr',
                gloss: { en: 'who (dare)', es: 'quién (dare)' },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'desire',
                gloss: { en: 'is ...? (desu ka)', es: '¿está...? (desu ka)' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is (desu)', es: 'está (desu)' },
              },
            ],
            acceptedTileSequences: [
              ['sumimasen', 'erebeetaa', 'wa', 'doko', 'desuka'],
            ],
            solution: {
              ruby: 'すみません、エレベーターは どこですか。',
              kana: 'すみません、エレベーターは どこですか。',
              romaji: 'Sumimasen, erebeetaa wa doko desu ka.',
            },
            extraAcceptedInputs: [
              'すみません、エレベーターはどちらですか',
              'sumimasen, erebeetaa wa dochira desu ka',
            ],
            grammarNote: {
              en: 'Ask where a place, room, or facility is with [Place] は どこですか (or even more politely, どちらですか)!',
              es: 'Pregunta dónde queda un lugar o servicio con [Lugar] は どこですか (o todavía más cortés, どちらですか).',
            },
            mistakeHints: [
              {
                triggerTileId: 'dare',
                message: {
                  en: 'だれ means "who" (for people)! To ask "where", use どこ.',
                  es: 'だれ significa "quién" (para personas). Para preguntar "dónde", usa どこ.',
                },
              },
              {
                triggerTileId: 'desu',
                message: {
                  en: 'You are asking a question, so add か at the end: どこですか!',
                  es: 'Estás haciendo una pregunta, así que termina con か: どこですか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'エレベーターは あそこです。エスカレーターも あそこです！',
                kana: 'エレベーターは あそこです。エスカレーターも あそこです！',
                romaji: 'Erebeetaa wa asoko desu. Esukareetaa mo asoko desu!',
              },
              translation: {
                en: 'The elevator is over there. The escalator is over there too!',
                es: '¡El ascensor está allá! Las escaleras mecánicas también están allá.',
              },
            },
          },
          {
            id: 'c3-2',
            chapter: 3,
            grammarTag: {
              en: 'こちら・そちら・あちら · Polite Direction',
              es: 'こちら・そちら・あちら · Dirección cortés',
            },
            npcLine: {
              ruby: 'すみません、トイレは どこですか。',
              kana: 'すみません、トイレは どこですか。',
              romaji: 'Sumimasen, toire wa doko desu ka.',
            },
            npcTranslation: {
              en: 'Excuse me, where is the restroom?',
              es: 'Disculpa, ¿dónde está el baño?',
            },
            prompt: {
              en: 'Point politely across the hall: "The restroom is over there (polite)."',
              es: 'Señala con cortesía hacia el fondo: "El baño está por allá" (cortés).',
            },
            tiles: [
              {
                id: 'toire',
                jp: { ruby: 'トイレ', kana: 'トイレ', romaji: 'toire' },
                role: 'noun',
                gloss: { en: 'restroom', es: 'baño' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'achira',
                jp: { ruby: 'あちら', kana: 'あちら', romaji: 'achira' },
                role: 'expr',
                gloss: {
                  en: 'over there (achira)',
                  es: 'por allá (achira)',
                },
              },
              {
                id: 'kochira',
                jp: { ruby: 'こちら', kana: 'こちら', romaji: 'kochira' },
                role: 'expr',
                gloss: { en: 'this way (kochira)', es: 'por aquí (kochira)' },
              },
              {
                id: 'are',
                jp: { ruby: 'あれ', kana: 'あれ', romaji: 'are' },
                role: 'noun',
                gloss: {
                  en: 'that object over there (are)',
                  es: 'aquel objeto (are)',
                },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is (desu)', es: 'está (desu)' },
              },
            ],
            acceptedTileSequences: [['toire', 'wa', 'achira', 'desu']],
            solution: {
              ruby: 'トイレは あちらです。',
              kana: 'トイレは あちらです。',
              romaji: 'Toire wa achira desu.',
            },
            extraAcceptedInputs: [
              'トイレはあそこです',
              'お手洗いはあちらです',
              'おてあらいはあちらです',
              'toire wa asoko desu',
              'otearai wa achira desu',
            ],
            grammarNote: {
              en: 'あちら is the polite counterpart to あそこ ("over there" / "that way"). Use ここ・そこ・あそこ / こちら・そちら・あちら for places, never これ・それ・あれ!',
              es: 'あちら es el equivalente cortés de あそこ ("allá" / "por allá"). Usa ここ・そこ・あそこ o こちら・そちら・あちら para lugares, nunca これ・それ・あれ.',
            },
            mistakeHints: [
              {
                triggerTileId: 'are',
                message: {
                  en: 'あれ points to objects (Ch. 2). For a place or direction over there, use あちら!',
                  es: 'あれ señala objetos (capítulo 2). Para un lugar o una dirección allá, usa あちら.',
                },
              },
              {
                triggerTileId: 'kochira',
                message: {
                  en: 'こちら means "right here / this way." For "over there" across the hall, choose あちら!',
                  es: 'こちら significa "por aquí". Para decir "por allá", elige あちら.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'あちらですね！どうも ありがとうございます。',
                kana: 'あちらですね！どうも ありがとうございます。',
                romaji: 'Achira desu ne! Doumo arigatou gozaimasu.',
              },
              translation: {
                en: 'Over that way! Thank you very much.',
                es: '¡Por allá! ¡Muchas gracias!',
              },
            },
          },
          {
            id: 'c3-3',
            chapter: 3,
            grammarTag: {
              en: '(Country) の N · Origin',
              es: '(País) の N · Origen',
            },
            npcLine: {
              ruby: 'この ワインは どこの ワインですか。',
              kana: 'この ワインは どこの ワインですか。',
              romaji: 'Kono wain wa doko no wain desu ka.',
            },
            npcTranslation: {
              en: 'Where is this wine from?',
              es: '¿De dónde es este vino?',
            },
            prompt: {
              en: 'Tell Kenji: "That is French wine."',
              es: 'Dile a Kenji: "Eso es vino francés".',
            },
            tiles: [
              {
                id: 'sore',
                jp: { ruby: 'それ', kana: 'それ', romaji: 'sore' },
                role: 'noun',
                gloss: { en: 'that item (sore)', es: 'ese objeto (sore)' },
              },
              {
                id: 'soko',
                jp: { ruby: 'そこ', kana: 'そこ', romaji: 'soko' },
                role: 'expr',
                gloss: { en: 'there / place (soko)', es: 'ahí / lugar (soko)' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'furansu',
                jp: { ruby: 'フランス', kana: 'フランス', romaji: 'Furansu' },
                role: 'noun',
                gloss: { en: 'France', es: 'Francia' },
              },
              {
                id: 'no',
                jp: { ruby: 'の', kana: 'の', romaji: 'no' },
                role: 'particle',
                gloss: { en: 'particle (no)', es: 'partícula (no)' },
              },
              {
                id: 'wain',
                jp: { ruby: 'ワイン', kana: 'ワイン', romaji: 'wain' },
                role: 'noun',
                gloss: { en: 'wine', es: 'vino' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is (desu)', es: 'es (desu)' },
              },
            ],
            acceptedTileSequences: [
              ['sore', 'wa', 'furansu', 'no', 'wain', 'desu'],
            ],
            solution: {
              ruby: 'それは フランスの ワインです。',
              kana: 'それは フランスの ワインです。',
              romaji: 'Sore wa Furansu no wain desu.',
            },
            extraAcceptedInputs: ['それはフランスのです', 'sore wa furansu no desu'],
            grammarNote: {
              en: 'Use [Country / Maker] の [Product] to answer どこの N ですか: フランスの ワイン ("French wine").',
              es: 'Usa [País / Marca] の [Producto] para responder a どこの N ですか: フランスの ワイン ("vino francés").',
            },
            mistakeHints: [
              {
                triggerTileId: 'soko',
                message: {
                  en: 'そこ refers to a place ("there"). Since you mean the bottle Kenji is holding, use それ!',
                  es: 'そこ se refiere a un lugar ("ahí"). Como hablas de la botella que sostiene Kenji, usa それ.',
                },
              },
              {
                pattern: ['sore', 'wa', 'wain', 'no', 'furansu', 'desu'],
                message: {
                  en: 'Put the country of origin BEFORE the product: フランスの ワイン!',
                  es: 'Pon el país de origen ANTES del producto: フランスの ワイン.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'おお、フランスの ワインですか！',
                kana: 'おお、フランスの ワインですか！',
                romaji: 'Oo, Furansu no wain desu ka!',
              },
              translation: {
                en: 'Ooh, French wine!',
                es: '¡Ah, vino francés!',
              },
            },
          },
          {
            id: 'c3-4',
            chapter: 3,
            grammarTag: {
              en: 'いくらですか · Asking Price',
              es: 'いくらですか · Preguntar precio',
            },
            npcLine: {
              ruby: 'この かばんは イタリアの かばんですよ。',
              kana: 'この かばんは イタリアの かばんですよ。',
              romaji: 'Kono kaban wa Itaria no kaban desu yo.',
            },
            npcTranslation: {
              en: 'This bag is an Italian bag!',
              es: '¡Este bolso es italiano!',
            },
            prompt: {
              en: 'Ask about the price: "How much is this bag?"',
              es: 'Pregunta el precio: "¿Cuánto cuesta este bolso?"',
            },
            tiles: [
              {
                id: 'kono',
                jp: { ruby: 'この', kana: 'この', romaji: 'kono' },
                role: 'adj',
                gloss: { en: 'this + noun (kono)', es: 'este + sust. (kono)' },
              },
              {
                id: 'koko',
                jp: { ruby: 'ここ', kana: 'ここ', romaji: 'koko' },
                role: 'expr',
                gloss: { en: 'here (koko)', es: 'aquí (koko)' },
              },
              {
                id: 'kaban',
                jp: { ruby: 'かばん', kana: 'かばん', romaji: 'kaban' },
                role: 'noun',
                gloss: { en: 'bag', es: 'bolso' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'ikura',
                jp: { ruby: 'いくら', kana: 'いくら', romaji: 'ikura' },
                role: 'expr',
                gloss: { en: 'how much (ikura)', es: 'cuánto cuesta (ikura)' },
              },
              {
                id: 'doko',
                jp: { ruby: 'どこ', kana: 'どこ', romaji: 'doko' },
                role: 'expr',
                gloss: { en: 'where (doko)', es: 'dónde (doko)' },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'desire',
                gloss: { en: 'is ...? (desu ka)', es: '¿es...? (desu ka)' },
              },
            ],
            acceptedTileSequences: [
              ['kono', 'kaban', 'wa', 'ikura', 'desuka'],
            ],
            solution: {
              ruby: 'この かばんは いくらですか。',
              kana: 'この かばんは いくらですか。',
              romaji: 'Kono kaban wa ikura desu ka.',
            },
            grammarNote: {
              en: 'Ask the price of anything with [Item] は いくらですか! State prices with [Number] + 円 (えん) + です.',
              es: 'Pregunta el precio de cualquier cosa con [Artículo] は いくらですか. Responde con [Número] + 円 (えん) + です.',
            },
            mistakeHints: [
              {
                triggerTileId: 'koko',
                message: {
                  en: 'ここ means "here" (a place). Before a noun like かばん, use この!',
                  es: 'ここ significa "aquí" (un lugar). Antes de un sustantivo como かばん, usa この.',
                },
              },
              {
                triggerTileId: 'doko',
                message: {
                  en: 'どこ asks "where"! To ask "how much does it cost?", use いくら.',
                  es: 'どこ pregunta "dónde". Para preguntar "¿cuánto cuesta?", usa いくら.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '9800円[きゅうせんはっぴゃくえん]です。',
                kana: 'きゅうせんはっぴゃくえんです。',
                romaji: 'Kyuusen-happyaku-en desu.',
                tts: 'きゅうせんはっぴゃくえんです。',
              },
              translation: {
                en: 'It is 9,800 yen.',
                es: 'Cuesta 9800 yenes.',
              },
            },
          },
          {
            id: 'c3-5',
            chapter: 3,
            grammarTag: {
              en: 'N は 〜階[かい]です · Store Floors',
              es: 'N は 〜階[かい]です · Pisos de la tienda',
            },
            npcLine: {
              ruby: 'すみません、靴売[くつう]り場[ば]は 何階[なんがい]ですか。',
              kana: 'すみません、くつうりばは なんがいですか。',
              romaji: 'Sumimasen, kutsu-uriba wa nangai desu ka.',
              tts: 'すみません、くつうりばは なんがいですか。',
            },
            npcTranslation: {
              en: 'Excuse me, what floor is the shoe department on?',
              es: 'Disculpa, ¿en qué piso está la sección de calzado?',
            },
            prompt: {
              en: 'Reply clearly: "The shoe department is on the 3rd floor."',
              es: 'Responde con claridad: "La sección de calzado está en el tercer piso".',
            },
            tiles: [
              {
                id: 'kutsuuriba',
                jp: {
                  ruby: '靴売[くつう]り場[ば]',
                  kana: 'くつうりば',
                  romaji: 'kutsu-uriba',
                  tts: 'くつうりば',
                },
                role: 'noun',
                gloss: { en: 'shoe department', es: 'sección de calzado' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'sangai',
                jp: {
                  ruby: '3階[さんがい]',
                  kana: 'さんがい',
                  romaji: 'sangai',
                  tts: 'さんがい',
                },
                role: 'expr',
                gloss: { en: '3rd floor (sangai)', es: 'piso 3 (sangai)' },
              },
              {
                id: 'sanen',
                jp: {
                  ruby: '3円[さんえん]',
                  kana: 'さんえん',
                  romaji: 'san-en',
                  tts: 'さんえん',
                },
                role: 'expr',
                gloss: { en: '3 yen (san-en)', es: '3 yenes (san-en)' },
              },
              {
                id: 'desu',
                jp: { ruby: 'です', kana: 'です', romaji: 'desu' },
                role: 'desire',
                gloss: { en: 'is (desu)', es: 'está (desu)' },
              },
              {
                id: 'desuka',
                jp: { ruby: 'ですか', kana: 'ですか', romaji: 'desu ka' },
                role: 'desire',
                gloss: { en: 'is ...? (desu ka)', es: '¿está...? (desu ka)' },
              },
            ],
            acceptedTileSequences: [['kutsuuriba', 'wa', 'sangai', 'desu']],
            solution: {
              ruby: '靴売[くつう]り場[ば]は 3階[さんがい]です。',
              kana: 'くつうりばは さんがいです。',
              romaji: 'Kutsu-uriba wa sangai desu.',
              tts: 'くつうりばは さんがいです。',
            },
            extraAcceptedInputs: [
              'くつうりばはさんがいです',
              '靴売り場は三階です',
              'kutsuuriba wa sangai desu',
            ],
            grammarNote: {
              en: 'Floors use the counter 〜階: 1階 (いっかい), 2階 (にかい), and watch the voiced reading for 3階 (さんがい) and 何階 (なんがい)!',
              es: 'Para los pisos se usa el contador 〜階: 1階 (いっかい), 2階 (にかい), ¡y recuerda el cambio a "g" en 3階 (さんがい) y 何階 (なんがい)!',
            },
            mistakeHints: [
              {
                triggerTileId: 'sanen',
                message: {
                  en: '円 (えん) counts yen! For building floors, use 階 → 3階 (さんがい).',
                  es: '円 (えん) es para yenes. Para los pisos de un edificio, usa 階 → 3階 (さんがい).',
                },
              },
              {
                triggerTileId: 'desuka',
                message: {
                  en: 'You are giving an answer, not asking a question — end with です!',
                  es: 'Estás dando una respuesta, no preguntando: termina con です.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '3階[さんがい]ですね！ありがとうございます。',
                kana: 'さんがいですね！ありがとうございます。',
                romaji: 'Sangai desu ne! Arigatou gozaimasu.',
                tts: 'さんがいですね！ありがとうございます。',
              },
              translation: {
                en: 'The 3rd floor! Thank you very much.',
                es: '¡En el tercer piso! Muchas gracias.',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act3-1': {
        jp: {
          ruby: 'ありがとうございます！じゃ、この ワインを ください！',
          kana: 'ありがとうございます！じゃ、この ワインを ください！',
          romaji: 'Arigatou gozaimasu! Ja, kono wain o kudasai!',
        },
        tr: {
          en: 'Thank you! Well then, I’ll take this wine, please!',
          es: '¡Muchas gracias! Bueno, entonces me llevo este vino, por favor.',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp3-1',
        formula: 'ここ・そこ・あそこ ／ こちら・そちら・あちら',
        title: {
          en: 'Place Demonstratives (Standard & Polite)',
          es: 'Demostrativos de lugar (estándar y cortés)',
        },
        explanation: {
          en: 'ここ (here), そこ (there), and あそこ (over there) refer to places. Their polite counterparts こちら・そちら・あちら also point politely toward directions or people.',
          es: 'ここ (aquí), そこ (ahí) y あそこ (allá) señalan lugares. Sus formas corteses こちら・そちら・あちら también indican direcciones o personas con mayor formalidad.',
        },
        example: {
          ruby: 'トイレは あちらです。エスカレーターは あそこです。',
          kana: 'トイレは あちらです。エスカレーターは あそこです。',
          romaji: 'Toire wa achira desu. Esukareetaa wa asoko desu.',
        },
        exampleTranslation: {
          en: 'The restroom is over that way. The escalator is over there.',
          es: 'El baño está por allá. Las escaleras mecánicas están allá.',
        },
      },
      {
        id: 'gp3-2',
        formula: 'N は どこ・どちら ですか',
        title: {
          en: 'Asking Locations & Organizations',
          es: 'Preguntar ubicación y procedencia',
        },
        explanation: {
          en: 'Ask where a place is with N は どこですか. Use polite どちらですか to ask someone’s home country (お国は どちらですか) or company/school (会社は どちらですか).',
          es: 'Pregunta dónde está un lugar con N は どこですか. Usa la forma cortés どちらですか para preguntar el país de origen (お国は どちらですか) o la empresa/universidad (会社は どちらですか).',
        },
        example: {
          ruby: 'すみません、エレベーターは どこですか。',
          kana: 'すみません、エレベーターは どこですか。',
          romaji: 'Sumimasen, erebeetaa wa doko desu ka.',
        },
        exampleTranslation: {
          en: 'Excuse me, where is the elevator?',
          es: 'Disculpe, ¿dónde está el ascensor?',
        },
      },
      {
        id: 'gp3-3',
        formula: 'どこの N ／ 国[くに]・会社[かいしゃ] の N',
        title: {
          en: 'Asking Origin & Brand',
          es: 'Preguntar origen y marca',
        },
        explanation: {
          en: 'Place a country or brand before の to say where an item is made (イタリアの 靴 = Italian shoes). Ask with どこの N ですか ("where is it from / what brand?").',
          es: 'Coloca un país o marca antes de la partícula の para indicar el origen de un producto (イタリアの 靴 = zapatos italianos). Pregunta con どこの N ですか.',
        },
        example: {
          ruby: 'これは どこの ワインですか。— フランスの ワインです。',
          kana: 'これは どこの ワインですか。— フランスの ワインです。',
          romaji: 'Kore wa doko no wain desu ka. — Furansu no wain desu.',
          tts: 'これは どこの ワインですか。フランスの ワインです。',
        },
        exampleTranslation: {
          en: 'Where is this wine from? — It is French wine.',
          es: '¿De dónde es este vino? — Es vino francés.',
        },
      },
      {
        id: 'gp3-4',
        formula: 'N は いくらですか ／ 〜円[えん]・〜階[かい]',
        title: {
          en: 'Asking Prices & Store Floors',
          es: 'Preguntar precios y pisos',
        },
        explanation: {
          en: 'Use いくらですか to ask prices (reply with 〜円です) and 何階ですか (なんがいですか) to ask which floor (1階 いっかい, 2階 にかい, 3階 さんがい, 地下1階 ちかいっかい).',
          es: 'Usa いくらですか para preguntar precios (responde con 〜円です) y 何階ですか (なんがいですか) para preguntar el piso (1階 いっかい, 2階 にかい, 3階 さんがい, 地下1階 ちかいっかい).',
        },
        example: {
          ruby: 'この かばんは いくらですか。— 9800円[きゅうせんはっぴゃくえん]です。',
          kana: 'この かばんは いくらですか。— きゅうせんはっぴゃくえんです。',
          romaji: 'Kono kaban wa ikura desu ka. — Kyuusen-happyaku-en desu.',
          tts: 'この かばんは いくらですか。きゅうせんはっぴゃくえんです。',
        },
        exampleTranslation: {
          en: 'How much is this bag? — It is 9,800 yen.',
          es: '¿Cuánto cuesta este bolso? — Cuesta 9800 yenes.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v3-1',
        jp: { ruby: 'ここ', kana: 'ここ', romaji: 'koko' },
        meaning: { en: 'here', es: 'aquí' },
        tag: { en: 'Place', es: 'Lugar' },
      },
      {
        id: 'v3-2',
        jp: { ruby: 'そこ', kana: 'そこ', romaji: 'soko' },
        meaning: { en: 'there (near listener)', es: 'ahí (cerca de ti)' },
        tag: { en: 'Place', es: 'Lugar' },
      },
      {
        id: 'v3-3',
        jp: { ruby: 'あそこ', kana: 'あそこ', romaji: 'asoko' },
        meaning: { en: 'over there', es: 'allá (lejos de ambos)' },
        tag: { en: 'Place', es: 'Lugar' },
      },
      {
        id: 'v3-4',
        jp: { ruby: 'どこ', kana: 'どこ', romaji: 'doko' },
        meaning: { en: 'where', es: 'dónde' },
        tag: { en: 'Question', es: 'Pregunta' },
      },
      {
        id: 'v3-5',
        jp: { ruby: 'こちら', kana: 'こちら', romaji: 'kochira' },
        meaning: { en: 'this way / here (polite)', es: 'por aquí (cortés)' },
        tag: { en: 'Place', es: 'Lugar' },
      },
      {
        id: 'v3-6',
        jp: { ruby: 'あちら', kana: 'あちら', romaji: 'achira' },
        meaning: {
          en: 'that way / over there (polite)',
          es: 'por allá (cortés)',
        },
        tag: { en: 'Place', es: 'Lugar' },
      },
      {
        id: 'v3-7',
        jp: { ruby: 'デパート', kana: 'デパート', romaji: 'depaato' },
        meaning: { en: 'department store', es: 'tienda departamental' },
        tag: { en: 'Place', es: 'Lugar' },
      },
      {
        id: 'v3-8',
        jp: { ruby: '売[う]り場[ば]', kana: 'うりば', romaji: 'uriba' },
        meaning: { en: 'counter / department', es: 'sección / mostrador' },
        tag: { en: 'Place', es: 'Lugar' },
      },
      {
        id: 'v3-9',
        jp: {
          ruby: 'エレベーター',
          kana: 'エレベーター',
          romaji: 'erebeetaa',
        },
        meaning: { en: 'elevator', es: 'ascensor' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v3-10',
        jp: {
          ruby: 'エスカレーター',
          kana: 'エスカレーター',
          romaji: 'esukareetaa',
        },
        meaning: { en: 'escalator', es: 'escalera mecánica' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v3-11',
        jp: { ruby: 'トイレ', kana: 'トイレ', romaji: 'toire' },
        meaning: { en: 'restroom / toilet', es: 'baño' },
        tag: { en: 'Place', es: 'Lugar' },
      },
      {
        id: 'v3-12',
        jp: { ruby: '靴[くつ]', kana: 'くつ', romaji: 'kutsu' },
        meaning: { en: 'shoes', es: 'zapatos / calzado' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v3-13',
        jp: { ruby: 'いくら', kana: 'いくら', romaji: 'ikura' },
        meaning: { en: 'how much (price)', es: 'cuánto cuesta' },
        tag: { en: 'Question', es: 'Pregunta' },
      },
      {
        id: 'v3-14',
        jp: {
          ruby: '〜階[かい]',
          kana: '〜かい',
          romaji: '~kai',
          tts: 'かい',
        },
        meaning: { en: '~th floor', es: 'piso ~' },
        tag: { en: 'Counter', es: 'Contador' },
      },
    ],
    completeTitle: {
      en: 'Chapter 3 Episode Complete!',
      es: '¡Episodio del capítulo 3 completado!',
    },
    completeBody: {
      en: 'You navigated the Ginza department store using ここ・そこ・あそこ, polite こちら・あちら, asking prices (いくらですか), floors (〜階), and origins ([Country] の N)!',
      es: 'Recorriste la tienda departamental de Ginza usando ここ・そこ・あそこ, las formas corteses こちら y あちら, cómo preguntar precios (いくらですか), pisos (〜階) y países de origen ([País] の N).',
    },
  },

  // ============================================================================
  // CHAPTER 4 · TIME & DAILY VERBS
  // ============================================================================
  {
    id: 4,
    unit: 'u1',
    title: {
      en: 'Time & Daily Verbs',
      es: 'La hora y verbos cotidianos',
    },
    grammarSummary: {
      en: 'Tell clock time with 今 〜時 〜分です, give schedules with 〜から 〜まで, and conjugate your first verbs in polite present, negative, and past (ます / ません / ました / ませんでした).',
      es: 'Di la hora con 今 〜時 〜分です, indica horarios con 〜から 〜まで y conjuga tus primeros verbos en la forma -masu: presente, negativa y pasada (ます / ません / ました / ませんでした).',
    },
    keyPattern: '今[いま] 〜時[じ] 〜分[ふん] ／ 〜から 〜まで ／ 時刻[じこく] に V-ます・ました',
    sceneTint: 'sakura',
    acts: [
      {
        id: 'act4-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：毎日[まいにち]の 時間[じかん]',
          kana: 'だいいちまく：まいにちの じかん',
          romaji: 'Dai-ichimaku: Mainichi no jikan',
          tts: 'だいいちまく、まいにちの じかん',
        },
        title: {
          en: 'Act 1 · Daily Schedule in the Classroom',
          es: 'Acto 1 · Horario diario en el aula',
        },
        timeOfDay: { en: 'Thursday · 9:15 AM', es: 'Jueves · 9:15 a. m.' },
        location: {
          en: 'Sakura Japanese School · Classroom',
          es: 'Escuela de Japonés Sakura · Aula',
        },
        characterId: 'haruka',
        backgroundUrl: '/art/scene-classroom.jpg',
        introLine: {
          ruby: 'おはようございます！きょうは 木曜日[もくようび]ですね。学校[がっこう]は 9時[くじ]から 12時[じゅうにじ]までです。',
          kana: 'おはようございます！きょうは もくようびですね。がっこうは くじから じゅうにじまでです。',
          romaji:
            'Ohayou gozaimasu! Kyou wa Mokuyoubi desu ne. Gakkou wa kuji kara juuniji made desu.',
          tts: 'おはようございます！きょうは もくようびですね。がっこうは くじから じゅうにじまでです。',
        },
        introTranslation: {
          en: 'Good morning! Today is Thursday, right? School is from 9:00 to 12:00.',
          es: '¡Buenos días! Hoy es jueves, ¿verdad? Las clases son de 9:00 a 12:00.',
        },
        stampTitle: {
          en: 'Daily Rhythm Stamp',
          es: 'Sello: Rutina diaria',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard 4 · My Tokyo Routine',
            es: 'Postal 4 · Mi rutina en Tokio',
          },
          jp: {
            ruby: 'きょうは 木曜日[もくようび]です。毎朝[まいあさ] 7時[しちじ]に 起[お]きます。学校[がっこう]は 9時[くじ]から 12時[じゅうにじ]までです。きのうの 晩[ばん] 8時[はちじ]から 10時[じゅうじ]まで 勉強[べんきょう]しました。',
            kana: 'きょうは もくようびです。まいあさ しちじに おきます。がっこうは くじから じゅうにじまでです。きのうの ばん はちじから じゅうじまで べんきょうしました。',
            romaji:
              'Kyou wa Mokuyoubi desu. Maiasa shichiji ni okimasu. Gakkou wa kuji kara juuniji made desu. Kinou no ban hachiji kara juuji made benkyou shimashita.',
            tts: 'きょうは もくようびです。まいあさ しちじに おきます。がっこうは くじから じゅうにじまでです。きのうの ばん はちじから じゅうじまで べんきょうしました。',
          },
          translation: {
            en: 'Today is Thursday. Every morning I wake up at 7:00. School is from 9:00 to 12:00. Last night I studied from 8:00 to 10:00.',
            es: 'Hoy es jueves. Todas las mañanas me levanto a las 7:00. El horario de clases es de 9:00 a 12:00. Anoche estudié de 8:00 a 10:00.',
          },
        },
        hotspots: [
          {
            id: 'hs4-1',
            x: 61,
            y: 23,
            label: { en: 'Classroom Wall Clock', es: 'Reloj de pared del aula' },
            word: {
              ruby: '7時[しちじ]半[はん]',
              kana: 'しちじはん',
              romaji: 'shichiji han',
              tts: 'しちじはん',
            },
            example: {
              ruby: '毎朝[まいあさ] 7時[しちじ]半[はん]に 起[お]きます。',
              kana: 'まいあさ しちじはんに おきます。',
              romaji: 'Maiasa shichiji han ni okimasu.',
              tts: 'まいあさ しちじはんに おきます。',
            },
            exampleTranslation: {
              en: 'Every morning I wake up at 7:30.',
              es: 'Todas las mañanas me levanto a las 7:30.',
            },
            grammarTip: {
              en: 'Watch the three special hour readings: 4時 (よじ), 7時 (しちじ), and 9時 (くじ)! Add 半 (はん) for ":30."',
              es: 'Ojo con las tres horas especiales: 4時 (よじ), 7時 (しちじ) y 9時 (くじ). Agrega 半 (はん) para "y media".',
            },
          },
          {
            id: 'hs4-2',
            x: 42,
            y: 40,
            label: {
              en: 'Class Schedule Board',
              es: 'Cartelera de horarios',
            },
            word: {
              ruby: '9時[くじ]から 12時[じゅうにじ]まで',
              kana: 'くじから じゅうにじまで',
              romaji: 'kuji kara juuniji made',
              tts: 'くじから じゅうにじまで',
            },
            example: {
              ruby: '日本語[にほんご]の クラスは 9時[くじ]から 12時[じゅうにじ]までです。',
              kana: 'にほんごの クラスは くじから じゅうにじまでです。',
              romaji: 'Nihongo no kurasu wa kuji kara juuniji made desu.',
              tts: 'にほんごの クラスは くじから じゅうにじまでです。',
            },
            exampleTranslation: {
              en: 'Japanese class is from 9:00 to 12:00.',
              es: 'La clase de japonés es de 9:00 a 12:00.',
            },
            grammarTip: {
              en: 'から marks the starting point ("from") and まで marks the ending point ("until / to") for both hours and days of the week!',
              es: 'から marca el inicio ("desde") y まで marca el final ("hasta"), tanto para horas como para días de la semana.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Read the school schedule pinned to the board. Which days are holidays (休み)?',
                es: 'Lee el horario escolar en la cartelera. ¿Qué días no hay clases (休み)?',
              },
              promptJp: {
                ruby: '学校[がっこう]：月曜日[げつようび]から 金曜日[きんようび]まで ／ 休[やす]み：土曜日[どようび]と 日曜日[にちようび]',
                kana: 'がっこう：げつようびから きんようびまで ／ やすみ：どようびと にちようび',
                romaji:
                  'Gakkou: Getsuyoubi kara Kinyoubi made / Yasumi: Doyoubi to Nichiyoubi',
                tts: 'がっこう、げつようびから きんようびまで。やすみ、どようびと にちようび。',
              },
              options: [
                {
                  id: 'hs4-opt-1',
                  label: {
                    en: 'Saturday and Sunday',
                    es: 'Sábado y domingo',
                  },
                  jp: {
                    ruby: '土曜日[どようび]と 日曜日[にちようび]',
                    kana: 'どようびと にちようび',
                    romaji: 'Doyoubi to Nichiyoubi',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Right on! 休み (days off) is 土曜日と 日曜日 — particle と connects nouns as "and."',
                    es: '¡Correcto! 休み (día libre / descanso) es 土曜日と 日曜日: la partícula と une sustantivos como "y".',
                  },
                },
                {
                  id: 'hs4-opt-2',
                  label: {
                    en: 'Monday and Friday',
                    es: 'Lunes y viernes',
                  },
                  jp: {
                    ruby: '月曜日[げつようび]と 金曜日[きんようび]',
                    kana: 'げつようびと きんようび',
                    romaji: 'Getsuyoubi to Kinyoubi',
                  },
                  isCorrect: false,
                  feedback: {
                    en: '月曜日から 金曜日まで (Monday through Friday) are class days — check after 休み!',
                    es: '月曜日から 金曜日まで (de lunes a viernes) son días de clase; revisa lo que sigue a 休み.',
                  },
                },
                {
                  id: 'hs4-opt-3',
                  label: {
                    en: 'Wednesday and Thursday',
                    es: 'Miércoles y jueves',
                  },
                  jp: {
                    ruby: '水曜日[すいようび]と 木曜日[もくようび]',
                    kana: 'すいようびと もくようび',
                    romaji: 'Suiyoubi to Mokuyoubi',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Look closely at the kanji after 休み: 土 (Saturday) and 日 (Sunday)!',
                    es: 'Mira bien los kanji después de 休み: 土 (sábado) y 日 (domingo).',
                  },
                },
              ],
              rewardStamp: {
                en: 'Timetable Pro Stamp',
                es: 'Sello: Experto en horarios',
              },
            },
          },
          {
            id: 'hs4-3',
            x: 83,
            y: 46,
            label: { en: 'Study Bookshelf', es: 'Estantería de estudio' },
            word: {
              ruby: '勉強[べんきょう]します',
              kana: 'べんきょうします',
              romaji: 'benkyou shimasu',
            },
            example: {
              ruby: 'きのうの 晩[ばん] 9時[くじ]から 10時[じゅうじ]まで 勉強[べんきょう]しました。',
              kana: 'きのうの ばん くじから じゅうじまで べんきょうしました。',
              romaji: 'Kinou no ban kuji kara juuji made benkyou shimashita.',
              tts: 'きのうの ばん くじから じゅうじまで べんきょうしました。',
            },
            exampleTranslation: {
              en: 'Last night I studied from 9:00 to 10:00.',
              es: 'Anoche estudié de 9:00 a 10:00.',
            },
            grammarTip: {
              en: 'All polite verbs follow the same 4 endings: ます (present/future), ません (negative), ました (past), ませんでした (past negative)!',
              es: 'Todos los verbos en la forma -masu siguen las mismas 4 terminaciones: ます (presente/futuro), ません (negativo), ました (pasado) y ませんでした (pasado negativo).',
            },
          },
          {
            id: 'hs4-4',
            x: 17,
            y: 45,
            label: { en: 'Morning Sakura Window', es: 'Ventana con cerezos' },
            word: {
              ruby: '朝[あさ]',
              kana: 'あさ',
              romaji: 'asa',
            },
            example: {
              ruby: 'あした 6時[ろくじ]に 起[お]きます。',
              kana: 'あした ろくじに おきます。',
              romaji: 'Ashita rokuji ni okimasu.',
              tts: 'あした ろくじに おきます。',
            },
            exampleTranslation: {
              en: 'Tomorrow I will wake up at 6:00.',
              es: 'Mañana me voy a levantar a las 6:00.',
            },
            grammarTip: {
              en: 'Specific clock times take に (6時に), whereas relative time words like きょう, あした, きのう, and 毎日 NEVER take に!',
              es: 'Las horas exactas llevan la partícula に (6時に), pero las expresiones de tiempo relativas como きょう, あした, きのう y 毎日 NUNCA llevan に.',
            },
          },
        ],
        challenges: [
          {
            id: 'c4-1',
            chapter: 4,
            grammarTag: {
              en: '今[いま] 〜時[じ] 〜分[ふん]です · Telling Time',
              es: '今[いま] 〜時[じ] 〜分[ふん]です · Decir la hora',
            },
            npcLine: {
              ruby: 'すみません、今[いま] 何時[なんじ]ですか。',
              kana: 'すみません、いま なんじですか。',
              romaji: 'Sumimasen, ima nanji desu ka.',
              tts: 'すみません、いま なんじですか。',
            },
            npcTranslation: {
              en: 'Excuse me, what time is it right now?',
              es: 'Disculpa, ¿qué hora es ahora?',
            },
            prompt: {
              en: 'Answer after checking the clock: "It is 9:15 right now."',
              es: 'Responde al mirar el reloj: "Ahora son las 9:15".',
            },
            tiles: [
              {
                id: 'ima',
                jp: { ruby: '今[いま]', kana: 'いま', romaji: 'ima' },
                role: 'time',
                gloss: { en: 'now', es: 'ahora' },
              },
              {
                id: 'kuji',
                jp: {
                  ruby: '9時[くじ]',
                  kana: 'くじ',
                  romaji: 'kuji',
                  tts: 'くじ',
                },
                role: 'time',
                gloss: { en: '9 o’clock (kuji)', es: '9 en punto (kuji)' },
              },
              {
                id: 'kyuuji',
                jp: {
                  ruby: '9時[きゅうじ]',
                  kana: 'きゅうじ',
                  romaji: 'kyuuji',
                  tts: 'きゅうじ',
                },
                role: 'time',
                gloss: { en: '9 o’clock (kyuuji)', es: '9 en punto (kyuuji)' },
              },
              {
                id: 'juugofun',
                jp: {
                  ruby: '15分[じゅうごふん]',
                  kana: 'じゅうごふん',
                  romaji: 'juugofun',
                  tts: 'じゅうごふん',
                },
                role: 'time',
                gloss: { en: '15 minutes', es: '15 minutos' },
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
                gloss: { en: 'is (desu)', es: 'son (desu)' },
              },
            ],
            acceptedTileSequences: [['ima', 'kuji', 'juugofun', 'desu']],
            solution: {
              ruby: '今[いま] 9時[くじ]15分[じゅうごふん]です。',
              kana: 'いま くじじゅうごふんです。',
              romaji: 'Ima kuji juugofun desu.',
              tts: 'いま くじじゅうごふんです。',
            },
            extraAcceptedInputs: [
              'いま9時15分です',
              '今九時十五分です',
              '9時15分です',
              'くじじゅうごふんです',
              'kuji juugofun desu',
            ],
            grammarNote: {
              en: 'State the current time with 今 〜時 〜分です (no particle に before です!). Always read 9時 as くじ (never きゅうじ), 4時 as よじ, and 7時 as しちじ.',
              es: 'Di la hora actual con 今 〜時 〜分です (sin partícula に antes de です). Lee siempre 9時 como くじ (nunca きゅうじ), 4時 como よじ y 7時 como しちじ.',
            },
            mistakeHints: [
              {
                triggerTileId: 'kyuuji',
                message: {
                  en: 'Watch the reading! 9 o’clock is always くじ (never きゅうじ).',
                  es: '¡Ojo con la lectura! Las 9 en punto siempre se dicen くじ (nunca きゅうじ).',
                },
              },
              {
                triggerTileId: 'ni',
                message: {
                  en: 'When simply stating what time it is (〜です), do NOT add particle に!',
                  es: 'Cuando solo dices qué hora es (〜です), NO agregues la partícula に.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '9時[くじ]15分[じゅうごふん]ですね！ありがとうございます。',
                kana: 'くじじゅうごふんですね！ありがとうございます。',
                romaji: 'Kuji juugofun desu ne! Arigatou gozaimasu.',
                tts: 'くじじゅうごふんですね！ありがとうございます。',
              },
              translation: {
                en: '9:15, got it! Thank you.',
                es: '¡Las 9:15, perfecto! Muchas gracias.',
              },
            },
          },
          {
            id: 'c4-2',
            chapter: 4,
            grammarTag: {
              en: '〜から 〜まで · Operating Hours',
              es: '〜から 〜まで · Horarios',
            },
            npcLine: {
              ruby: '銀行[ぎんこう]は 何時[なんじ]から 何時[なんじ]までですか。',
              kana: 'ぎんこうは なんじから なんじまでですか。',
              romaji: 'Ginkou wa nanji kara nanji made desu ka.',
              tts: 'ぎんこうは なんじから なんじまでですか。',
            },
            npcTranslation: {
              en: 'From what time until what time is the bank open?',
              es: '¿De qué hora a qué hora abre el banco?',
            },
            prompt: {
              en: 'Tell Haruka: "The bank is from 9:00 to 3:00."',
              es: 'Dile a Haruka: "El banco atiende de 9:00 a 3:00".',
            },
            tiles: [
              {
                id: 'ginkou',
                jp: { ruby: '銀行[ぎんこう]', kana: 'ぎんこう', romaji: 'ginkou' },
                role: 'noun',
                gloss: { en: 'bank', es: 'banco' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'kuji',
                jp: {
                  ruby: '9時[くじ]',
                  kana: 'くじ',
                  romaji: 'kuji',
                  tts: 'くじ',
                },
                role: 'time',
                gloss: { en: '9 o’clock', es: '9 en punto' },
              },
              {
                id: 'kara',
                jp: { ruby: 'から', kana: 'から', romaji: 'kara' },
                role: 'particle',
                gloss: { en: 'from (kara)', es: 'desde (kara)' },
              },
              {
                id: 'sanji',
                jp: {
                  ruby: '3時[さんじ]',
                  kana: 'さんじ',
                  romaji: 'sanji',
                  tts: 'さんじ',
                },
                role: 'time',
                gloss: { en: '3 o’clock', es: '3 en punto' },
              },
              {
                id: 'made',
                jp: { ruby: 'まで', kana: 'まで', romaji: 'made' },
                role: 'particle',
                gloss: { en: 'until / to (made)', es: 'hasta (made)' },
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
                gloss: { en: 'is (desu)', es: 'es (desu)' },
              },
            ],
            acceptedTileSequences: [
              ['ginkou', 'wa', 'kuji', 'kara', 'sanji', 'made', 'desu'],
            ],
            solution: {
              ruby: '銀行[ぎんこう]は 9時[くじ]から 3時[さんじ]までです。',
              kana: 'ぎんこうは くじから さんじまでです。',
              romaji: 'Ginkou wa kuji kara sanji made desu.',
              tts: 'ぎんこうは くじから さんじまでです。',
            },
            extraAcceptedInputs: [
              '銀行は九時から三時までです',
              'ぎんこうはくじからさんじまでです',
            ],
            grammarNote: {
              en: 'Use N1 から N2 までです to express schedules and opening hours: から follows the start time (9時から) and まで follows the end time (3時まで).',
              es: 'Usa N1 から N2 までです para horarios de atención: から va después de la hora de inicio (9時から) y まで después de la hora de cierre (3時まで).',
            },
            mistakeHints: [
              {
                triggerTileId: 'ni',
                message: {
                  en: 'For a time span ("from ... to ..."), use から and まで instead of に!',
                  es: 'Para un rango de tiempo ("de... a..."), usa から y まで en lugar de に.',
                },
              },
              {
                pattern: [
                  'ginkou',
                  'wa',
                  'kuji',
                  'made',
                  'sanji',
                  'kara',
                  'desu',
                ],
                message: {
                  en: 'から means "from" and まで means "until" — place から after 9時 and まで after 3時!',
                  es: 'から significa "desde" y まで "hasta": coloca から después de 9時 y まで después de 3時.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '9時[くじ]から 3時[さんじ]までですね。ありがとうございます！',
                kana: 'くじから さんじまでですね。ありがとうございます！',
                romaji: 'Kuji kara sanji made desu ne. Arigatou gozaimasu!',
                tts: 'くじから さんじまでですね。ありがとうございます！',
              },
              translation: {
                en: 'From 9:00 to 3:00, got it. Thank you!',
                es: 'De 9:00 a 3:00, anotado. ¡Muchas gracias!',
              },
            },
          },
          {
            id: 'c4-3',
            chapter: 4,
            grammarTag: {
              en: '(Time) に V-ます · Daily Habit',
              es: '(Hora) に V-ます · Rutina diaria',
            },
            npcLine: {
              ruby: '毎朝[まいあさ] 何時[なんじ]に 起[お]きますか。',
              kana: 'まいあさ なんじに おきますか。',
              romaji: 'Maiasa nanji ni okimasu ka.',
              tts: 'まいあさ なんじに おきますか。',
            },
            npcTranslation: {
              en: 'What time do you wake up every morning?',
              es: '¿A qué hora te levantas todas las mañanas?',
            },
            prompt: {
              en: 'Answer Haruka: "Every morning I wake up at 7:00."',
              es: 'Respóndele a Haruka: "Todas las mañanas me levanto a las 7:00".',
            },
            tiles: [
              {
                id: 'maiasa',
                jp: { ruby: '毎朝[まいあさ]', kana: 'まいあさ', romaji: 'maiasa' },
                role: 'time',
                gloss: { en: 'every morning', es: 'todas las mañanas' },
              },
              {
                id: 'shichiji',
                jp: {
                  ruby: '7時[しちじ]',
                  kana: 'しちじ',
                  romaji: 'shichiji',
                  tts: 'しちじ',
                },
                role: 'time',
                gloss: { en: '7 o’clock', es: '7 en punto' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'okimasu',
                jp: { ruby: '起[お]きます', kana: 'おきます', romaji: 'okimasu' },
                role: 'verb',
                gloss: { en: 'wake up (okimasu)', es: 'me levanto (okimasu)' },
              },
              {
                id: 'okimashita',
                jp: {
                  ruby: '起[お]きました',
                  kana: 'おきました',
                  romaji: 'okimashita',
                },
                role: 'verb',
                gloss: {
                  en: 'woke up (okimashita)',
                  es: 'me levanté (okimashita)',
                },
              },
            ],
            acceptedTileSequences: [['maiasa', 'shichiji', 'ni', 'okimasu']],
            solution: {
              ruby: '毎朝[まいあさ] 7時[しちじ]に 起[お]きます。',
              kana: 'まいあさ しちじに おきます。',
              romaji: 'Maiasa shichiji ni okimasu.',
              tts: 'まいあさ しちじに おきます。',
            },
            extraAcceptedInputs: [
              '毎朝七時に起きます',
              'まいあさしちじにおきます',
              '7時に起きます',
            ],
            grammarNote: {
              en: 'Mark a specific clock time before a verb with に (7時に 起きます), and remember 毎朝 (every morning) takes NO に! Daily habits use non-past V-ます.',
              es: 'Marca una hora exacta antes de un verbo con la partícula に (7時に 起きます), y recuerda que 毎朝 (todas las mañanas) NO lleva に. Los hábitos diarios usan la forma -masu.',
            },
            mistakeHints: [
              {
                triggerTileId: 'wa',
                message: {
                  en: 'Specific clock times when an action happens take particle に: 7時に 起きます!',
                  es: 'Las horas exactas en que ocurre una acción llevan la partícula に: 7時に 起きます.',
                },
              },
              {
                triggerTileId: 'okimashita',
                message: {
                  en: '起きました is past tense ("woke up"). For a daily habit with 毎朝, use non-past 起きます!',
                  es: '起きました está en pasado ("me levanté"). Para una rutina con 毎朝, usa el presente 起きます.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '7時[しちじ]ですか！わたしも 7時[しちじ]に 起[お]きます。',
                kana: 'しちじですか！わたしも しちじに おきます。',
                romaji: 'Shichiji desu ka! Watashi mo shichiji ni okimasu.',
                tts: 'しちじですか！わたしも しちじに おきます。',
              },
              translation: {
                en: '7:00! I wake up at 7:00 too.',
                es: '¡A las 7:00! Yo también me levanto a las 7:00.',
              },
            },
          },
          {
            id: 'c4-4',
            chapter: 4,
            grammarTag: {
              en: 'V-ました · Past Affirmative',
              es: 'V-ました · Pasado afirmativo',
            },
            npcLine: {
              ruby: 'きのう 何時[なんじ]まで 働[はたら]きましたか。',
              kana: 'きのう なんじまで はたらきましたか。',
              romaji: 'Kinou nanji made hatarakimashita ka.',
              tts: 'きのう なんじまで はたらきましたか。',
            },
            npcTranslation: {
              en: 'Until what time did you work yesterday?',
              es: '¿Hasta qué hora trabajaste ayer?',
            },
            prompt: {
              en: 'Reply in the past tense: "Yesterday I worked until 6:00."',
              es: 'Responde en pasado: "Ayer trabajé hasta las 6:00".',
            },
            tiles: [
              {
                id: 'kinou',
                jp: { ruby: 'きのう', kana: 'きのう', romaji: 'kinou' },
                role: 'time',
                gloss: { en: 'yesterday', es: 'ayer' },
              },
              {
                id: 'rokuji',
                jp: {
                  ruby: '6時[ろくじ]',
                  kana: 'ろくじ',
                  romaji: 'rokuji',
                  tts: 'ろくじ',
                },
                role: 'time',
                gloss: { en: '6 o’clock', es: '6 en punto' },
              },
              {
                id: 'made',
                jp: { ruby: 'まで', kana: 'まで', romaji: 'made' },
                role: 'particle',
                gloss: { en: 'until (made)', es: 'hasta (made)' },
              },
              {
                id: 'kara',
                jp: { ruby: 'から', kana: 'から', romaji: 'kara' },
                role: 'particle',
                gloss: { en: 'from (kara)', es: 'desde (kara)' },
              },
              {
                id: 'hatarakimashita',
                jp: {
                  ruby: '働[はたら]きました',
                  kana: 'はたらきました',
                  romaji: 'hatarakimashita',
                },
                role: 'verb',
                gloss: {
                  en: 'worked (hatarakimashita)',
                  es: 'trabajé (hatarakimashita)',
                },
              },
              {
                id: 'hatarakimasu',
                jp: {
                  ruby: '働[はたら]きます',
                  kana: 'はたらきます',
                  romaji: 'hatarakimasu',
                },
                role: 'verb',
                gloss: {
                  en: 'work (hatarakimasu)',
                  es: 'trabajo (hatarakimasu)',
                },
              },
            ],
            acceptedTileSequences: [
              ['kinou', 'rokuji', 'made', 'hatarakimashita'],
            ],
            solution: {
              ruby: 'きのう 6時[ろくじ]まで 働[はたら]きました。',
              kana: 'きのう ろくじまで はたらきました。',
              romaji: 'Kinou rokuji made hatarakimashita.',
              tts: 'きのう ろくじまで はたらきました。',
            },
            extraAcceptedInputs: [
              '昨日6時まで働きました',
              '昨日六時まで働きました',
              'きのうろくじまではたらきました',
            ],
            grammarNote: {
              en: 'Change ます → ました for polite past affirmative: 働きます → 働きました. Notice まで can be used by itself without から ("until 6:00").',
              es: 'Cambia ます → ました para el pasado afirmativo cortés: 働きます → 働きました. Fíjate en que まで puede usarse solo, sin から ("hasta las 6:00").',
            },
            mistakeHints: [
              {
                triggerTileId: 'hatarakimasu',
                message: {
                  en: 'きのう means "yesterday", so switch to past tense: 働きました!',
                  es: 'きのう significa "ayer", así que cambia al pasado: 働きました.',
                },
              },
              {
                triggerTileId: 'kara',
                message: {
                  en: 'から means "from." To say "until 6:00", use まで (6時まで)!',
                  es: 'から significa "desde". Para decir "hasta las 6:00", usa まで (6時まで).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '6時[ろくじ]までですか！おつかれさまでした。',
                kana: 'ろくじまでですか！おつかれさまでした。',
                romaji: 'Rokuji made desu ka! Otsukaresama deshita.',
                tts: 'ろくじまでですか！おつかれさまでした。',
              },
              translation: {
                en: 'Until 6:00! Great job working hard.',
                es: '¡Hasta las 6:00! ¡Buen trabajo!',
              },
            },
          },
          {
            id: 'c4-5',
            chapter: 4,
            grammarTag: {
              en: 'V-ませんでした · Past Negative',
              es: 'V-ませんでした · Pasado negativo',
            },
            npcLine: {
              ruby: 'きのうの 晩[ばん] 勉強[べんきょう]しましたか。',
              kana: 'きのうの ばん べんきょうしましたか。',
              romaji: 'Kinou no ban benkyou shimashita ka.',
            },
            npcTranslation: {
              en: 'Did you study last night?',
              es: '¿Estudiaste anoche?',
            },
            prompt: {
              en: 'Admit honestly: "No, I did not study last night."',
              es: 'Admite con sinceridad: "No, anoche no estudié".',
            },
            tiles: [
              {
                id: 'iie',
                jp: { ruby: 'いいえ、', kana: 'いいえ、', romaji: 'iie,' },
                role: 'expr',
                gloss: { en: 'no,', es: 'no,' },
              },
              {
                id: 'kinounoban',
                jp: {
                  ruby: 'きのうの 晩[ばん]',
                  kana: 'きのうの ばん',
                  romaji: 'kinou no ban',
                },
                role: 'time',
                gloss: { en: 'last night', es: 'anoche' },
              },
              {
                id: 'ni',
                jp: { ruby: 'に', kana: 'に', romaji: 'ni' },
                role: 'particle',
                gloss: { en: 'particle (ni)', es: 'partícula (ni)' },
              },
              {
                id: 'benkyoushimasendeshita',
                jp: {
                  ruby: '勉強[べんきょう]しませんでした',
                  kana: 'べんきょうしませんでした',
                  romaji: 'benkyou shimasen deshita',
                },
                role: 'verb',
                gloss: {
                  en: 'did not study (shimasen deshita)',
                  es: 'no estudié (shimasen deshita)',
                },
              },
              {
                id: 'benkyoushimasen',
                jp: {
                  ruby: '勉強[べんきょう]しません',
                  kana: 'べんきょうしません',
                  romaji: 'benkyou shimasen',
                },
                role: 'verb',
                gloss: {
                  en: 'do not study (shimasen)',
                  es: 'no estudio (shimasen)',
                },
              },
              {
                id: 'benkyoushimashita',
                jp: {
                  ruby: '勉強[べんきょう]しました',
                  kana: 'べんきょうしました',
                  romaji: 'benkyou shimashita',
                },
                role: 'verb',
                gloss: {
                  en: 'studied (shimashita)',
                  es: 'estudié (shimashita)',
                },
              },
            ],
            acceptedTileSequences: [
              ['iie', 'kinounoban', 'benkyoushimasendeshita'],
            ],
            solution: {
              ruby: 'いいえ、きのうの 晩[ばん] 勉強[べんきょう]しませんでした。',
              kana: 'いいえ、きのうの ばん べんきょうしませんでした。',
              romaji: 'Iie, kinou no ban benkyou shimasen deshita.',
            },
            extraAcceptedInputs: [
              'いいえ、昨日の晩勉強しませんでした',
              'いいえ、勉強しませんでした',
              'iie, benkyou shimasen deshita',
            ],
            grammarNote: {
              en: 'Polite past negative adds でした after ません: 勉強しませんでした ("did not study"). And relative time phrases like きのうの 晩 never take particle に!',
              es: 'El pasado negativo de la forma -masu agrega でした después de ません: 勉強しませんでした ("no estudié"). Además, las expresiones de tiempo relativas como きのうの 晩 nunca llevan la partícula に.',
            },
            mistakeHints: [
              {
                triggerTileId: 'ni',
                message: {
                  en: 'Relative time words like きのうの 晩 do NOT take に! Drop に completely.',
                  es: 'Las expresiones de tiempo relativas como きのうの 晩 NO llevan に. Quita に.',
                },
              },
              {
                triggerTileId: 'benkyoushimasen',
                message: {
                  en: '勉強しません is non-past ("don’t / won’t study"). For "did not study", add でした → 勉強しませんでした!',
                  es: '勉強しません es presente/futuro ("no estudio"). Para "no estudié", agrega でした → 勉強しませんでした.',
                },
              },
              {
                triggerTileId: 'benkyoushimashita',
                message: {
                  en: 'After いいえ (no), negate the verb in past tense: 勉強しませんでした!',
                  es: 'Después de いいえ (no), niega el verbo en pasado: 勉強しませんでした.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですか！じゃ、きょう 9時[くじ]から 勉強[べんきょう]しますね。',
                kana: 'そうですか！じゃ、きょう くじから べんきょうしますね。',
                romaji: 'Sou desu ka! Ja, kyou kuji kara benkyou shimasu ne.',
                tts: 'そうですか！じゃ、きょう くじから べんきょうしますね。',
              },
              translation: {
                en: 'I see! Well then, we’ll study from 9:00 today.',
                es: '¡Entiendo! Bueno, entonces hoy estudiamos desde las 9:00.',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act4-1': {
        jp: {
          ruby: 'ありがとうございます！あしたも 9時[くじ]から 勉強[べんきょう]しますね。',
          kana: 'ありがとうございます！あしたも くじから べんきょうしますね。',
          romaji: 'Arigatou gozaimasu! Ashita mo kuji kara benkyou shimasu ne.',
          tts: 'ありがとうございます！あしたも くじから べんきょうしますね。',
        },
        tr: {
          en: 'Thank you! Tomorrow we’ll study from 9:00 again!',
          es: '¡Muchas gracias! ¡Mañana también estudiamos desde las 9:00!',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp4-1',
        formula: '今[いま] 〜時[じ] 〜分[ふん] です',
        title: {
          en: 'Telling Clock Time (Watch 4時・7時・9時!)',
          es: 'Decir la hora (¡ojo con 4時・7時・9時!)',
        },
        explanation: {
          en: 'Ask the time with 今 何時ですか (なんじですか) and answer with 今 〜時 〜分です. Memorize the three irregular hours: 4時 (よじ), 7時 (しちじ), and 9時 (くじ), plus 半 (はん) for ":30."',
          es: 'Pregunta la hora con 今 何時ですか (なんじですか) y responde con 今 〜時 〜分です. Memoriza las tres horas irregulares: 4時 (よじ), 7時 (しちじ) y 9時 (くじ), además de 半 (はん) para "y media".',
        },
        example: {
          ruby: '今[いま] 4時[よじ]半[はん]です。',
          kana: 'いま よじはんです。',
          romaji: 'Ima yoji han desu.',
          tts: 'いま よじはんです。',
        },
        exampleTranslation: {
          en: 'It is 4:30 right now.',
          es: 'Ahora son las 4:30.',
        },
      },
      {
        id: 'gp4-2',
        formula: 'N1 から N2 まで',
        title: {
          en: 'Starting & Ending Points ("From ... Until ...")',
          es: 'Inicio y fin ("desde... hasta...")',
        },
        explanation: {
          en: 'Use から after the start time/day and まで after the end time/day. Either particle can also stand alone with a verb (6時まで 働きます = I work until 6:00).',
          es: 'Coloca から después de la hora o día de inicio y まで después del final. También pueden usarse por separado con un verbo (6時まで 働きます = trabajo hasta las 6:00).',
        },
        example: {
          ruby: '銀行[ぎんこう]は 9時[くじ]から 3時[さんじ]までです。',
          kana: 'ぎんこうは くじから さんじまでです。',
          romaji: 'Ginkou wa kuji kara sanji made desu.',
          tts: 'ぎんこうは くじから さんじまでです。',
        },
        exampleTranslation: {
          en: 'The bank is open from 9:00 to 3:00.',
          es: 'El banco abre de 9:00 a 3:00.',
        },
      },
      {
        id: 'gp4-3',
        formula: 'V-ます ／ V-ません ／ V-ました ／ V-ませんでした',
        title: {
          en: 'Four Polite Verb Tenses',
          es: 'Las cuatro formas verbales corteses',
        },
        explanation: {
          en: 'V-ます expresses both habits and future actions; V-ません is non-past negative; V-ました is past affirmative; V-ませんでした is past negative. Every Japanese verb shares these four polite endings!',
          es: 'La forma -masu (V-ます) expresa tanto hábitos como acciones futuras; V-ません es negativo (presente/futuro); V-ました es pasado afirmativo y V-ませんでした es pasado negativo. ¡Todos los verbos en japonés comparten estas cuatro terminaciones corteses!',
        },
        example: {
          ruby: 'きのう 勉強[べんきょう]しました。きょうは 勉強[べんきょう]しません。',
          kana: 'きのう べんきょうしました。きょうは べんきょうしません。',
          romaji: 'Kinou benkyou shimashita. Kyou wa benkyou shimasen.',
        },
        exampleTranslation: {
          en: 'Yesterday I studied. Today I will not study.',
          es: 'Ayer estudié. Hoy no voy a estudiar.',
        },
      },
      {
        id: 'gp4-4',
        formula: '時刻[じこく] に V-ます',
        title: {
          en: 'Specific Time Particle に (vs. Relative Time)',
          es: 'La partícula に para horas exactas (frente al tiempo relativo)',
        },
        explanation: {
          en: 'Put に after specific numerical times (7時に, 10時半に). Do NOT put に after relative time words like きょう (today), あした (tomorrow), きのう (yesterday), 今 (now), or 毎日 (every day).',
          es: 'Usa la partícula に después de horas exactas (7時に, 10時半に). NO uses に después de expresiones relativas como きょう (hoy), あした (mañana), きのう (ayer), 今 (ahora) o 毎日 (todos los días).',
        },
        example: {
          ruby: '毎朝[まいあさ] 7時[しちじ]に 起[お]きます。',
          kana: 'まいあさ しちじに おきます。',
          romaji: 'Maiasa shichiji ni okimasu.',
          tts: 'まいあさ しちじに おきます。',
        },
        exampleTranslation: {
          en: 'Every morning I wake up at 7:00.',
          es: 'Todas las mañanas me levanto a las 7:00.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v4-1',
        jp: { ruby: '起[お]きます', kana: 'おきます', romaji: 'okimasu' },
        meaning: { en: 'to wake up / get up', es: 'levantarse / despertarse' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v4-2',
        jp: { ruby: '寝[ね]ます', kana: 'ねます', romaji: 'nemasu' },
        meaning: { en: 'to sleep / go to bed', es: 'dormir / acostarse' },
        tag: { en: 'Verb II', es: 'Verbo II' },
        verbGroup: 'II',
      },
      {
        id: 'v4-3',
        jp: {
          ruby: '働[はたら]きます',
          kana: 'はたらきます',
          romaji: 'hatarakimasu',
        },
        meaning: { en: 'to work', es: 'trabajar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v4-4',
        jp: { ruby: '休[やす]みます', kana: 'やすみます', romaji: 'yasumimasu' },
        meaning: { en: 'to rest / take a day off', es: 'descansar / faltar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v4-5',
        jp: {
          ruby: '勉強[べんきょう]します',
          kana: 'べんきょうします',
          romaji: 'benkyou shimasu',
        },
        meaning: { en: 'to study', es: 'estudiar' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v4-6',
        jp: { ruby: '終[お]わります', kana: 'おわります', romaji: 'owarimasu' },
        meaning: { en: 'to finish / end', es: 'terminar / finalizar' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v4-7',
        jp: { ruby: '今[いま]', kana: 'いま', romaji: 'ima' },
        meaning: { en: 'now', es: 'ahora' },
        tag: { en: 'Time', es: 'Tiempo' },
      },
      {
        id: 'v4-8',
        jp: { ruby: '〜時[じ]', kana: '〜じ', romaji: '~ji', tts: 'じ' },
        meaning: { en: 'o’clock', es: 'hora(s) (en punto)' },
        tag: { en: 'Counter', es: 'Contador' },
      },
      {
        id: 'v4-9',
        jp: { ruby: '〜分[ふん]', kana: '〜ふん', romaji: '~fun', tts: 'ふん' },
        meaning: { en: 'minute(s)', es: 'minuto(s)' },
        tag: { en: 'Counter', es: 'Contador' },
      },
      {
        id: 'v4-10',
        jp: { ruby: '半[はん]', kana: 'はん', romaji: 'han' },
        meaning: { en: 'half past (:30)', es: 'y media (:30)' },
        tag: { en: 'Time', es: 'Tiempo' },
      },
      {
        id: 'v4-11',
        jp: { ruby: '朝[あさ]', kana: 'あさ', romaji: 'asa' },
        meaning: { en: 'morning', es: 'mañana (parte del día)' },
        tag: { en: 'Time', es: 'Tiempo' },
      },
      {
        id: 'v4-12',
        jp: { ruby: '晩[ばん]', kana: 'ばん', romaji: 'ban' },
        meaning: { en: 'evening / night', es: 'noche' },
        tag: { en: 'Time', es: 'Tiempo' },
      },
      {
        id: 'v4-13',
        jp: { ruby: '毎日[まいにち]', kana: 'まいにち', romaji: 'mainichi' },
        meaning: { en: 'every day', es: 'todos los días' },
        tag: { en: 'Time', es: 'Tiempo' },
      },
      {
        id: 'v4-14',
        jp: { ruby: 'きのう', kana: 'きのう', romaji: 'kinou' },
        meaning: { en: 'yesterday', es: 'ayer' },
        tag: { en: 'Time', es: 'Tiempo' },
      },
    ],
    completeTitle: {
      en: 'Chapter 4 Episode Complete!',
      es: '¡Episodio del capítulo 4 completado!',
    },
    completeBody: {
      en: 'You mastered telling time (今 〜時 〜分), schedules (〜から 〜まで), particle に with clock times, and all four polite verb endings (ます / ません / ました / ませんでした)!',
      es: 'Dominaste cómo decir la hora (今 〜時 〜分), los horarios (〜から 〜まで), la partícula に con horas exactas y las cuatro terminaciones de la forma -masu (ます / ません / ました / ませんでした).',
    },
  },

  // ============================================================================
  // CHAPTER 5 · MOVEMENT & TRANSPORT
  // ============================================================================
  {
    id: 5,
    unit: 'u1',
    title: {
      en: 'Movement & Transport',
      es: 'Movimiento y transporte',
    },
    grammarSummary: {
      en: 'Express going, coming, and returning with 場所 へ 行きます・来ます・帰ります, specify transport with で (and 歩いて), companions with と, ask when (いつ), and say "nowhere" with どこも 行きません.',
      es: 'Expresa ir, venir y volver con 場所 へ 行きます・来ます・帰ります, indica el transporte con で (y caminando con 歩いて), la compañía con と, pregunta cuándo (いつ) y di "a ningún lado" con どこも 行きません.',
    },
    keyPattern: '場所[ばしょ] へ 行[い]きます・来[き]ます・帰[かえ]ります ／ 交通手段[こうつうしゅだん] で ／ 人[ひと] と ／ いつ',
    sceneTint: 'sakura',
    acts: [
      {
        id: 'act5-1',
        actNumber: 1,
        titleJp: {
          ruby: '第1幕[だいいちまく]：駅[えき]の 広場[ひろば]',
          kana: 'だいいちまく：えきの ひろば',
          romaji: 'Dai-ichimaku: Eki no hiroba',
          tts: 'だいいちまく、えきの ひろば',
        },
        title: {
          en: 'Act 1 · Trip Plans at the Station Plaza',
          es: 'Acto 1 · Planes de viaje en la plaza de la estación',
        },
        timeOfDay: { en: 'Friday · 10:30 AM', es: 'Viernes · 10:30 a. m.' },
        location: {
          en: 'Sakura-machi Station Plaza',
          es: 'Plaza de la estación Sakura-machi',
        },
        characterId: 'mika',
        backgroundUrl: '/art/scene-station.jpg',
        introLine: {
          ruby: 'おはようございます！きょうは 自転車[じてんしゃ]で 駅[えき]へ 来[き]ました。あした 京都[きょうと]へ 行[い]きますよ！',
          kana: 'おはようございます！きょうは じてんしゃで えきへ きました。あした きょうとへ いきますよ！',
          romaji:
            'Ohayou gozaimasu! Kyou wa jitensha de eki e kimashita. Ashita Kyouto e ikimasu yo!',
          tts: 'おはようございます！きょうは じてんしゃで えきへ きました。あした きょうとへ いきますよ！',
        },
        introTranslation: {
          en: 'Good morning! Today I came to the station by bicycle. Tomorrow I’m going to Kyoto!',
          es: '¡Buenos días! Hoy vine a la estación en bicicleta. ¡Mañana voy a Kioto!',
        },
        stampTitle: {
          en: 'Sakura Station Transit Stamp',
          es: 'Sello: Estación Sakura',
        },
        diaryPostcard: {
          title: {
            en: 'Postcard 5 · Weekend Trip Plans',
            es: 'Postal 5 · Planes de fin de semana',
          },
          jp: {
            ruby: 'きょう 電車[でんしゃ]で 駅[えき]へ 来[き]ました。あした 友達[ともだち]と 新幹線[しんかんせん]で 京都[きょうと]へ 行[い]きます。日曜日[にちようび]に 東京[とうきょう]へ 帰[かえ]ります。',
            kana: 'きょう でんしゃで えきへ きました。あした ともだちと しんかんせんで きょうとへ いきます。にちようびに とうきょうへ かえります。',
            romaji:
              'Kyou densha de eki e kimashita. Ashita tomodachi to Shinkansen de Kyouto e ikimasu. Nichiyoubi ni Toukyou e kaerimasu.',
            tts: 'きょう でんしゃで えきへ きました。あした ともだちと しんかんせんで きょうとへ いきます。にちようびに とうきょうへ かえります。',
          },
          translation: {
            en: 'Today I came to the station by train. Tomorrow I will go to Kyoto by Shinkansen with my friend. On Sunday I will return to Tokyo.',
            es: 'Hoy vine a la estación en tren. Mañana voy a ir a Kioto en Shinkansen con un amigo. El domingo vuelvo a Tokio.',
          },
        },
        hotspots: [
          {
            id: 'hs5-1',
            x: 62,
            y: 52,
            label: { en: 'Green Commuter Train', es: 'Tren urbano verde' },
            word: {
              ruby: '電車[でんしゃ]',
              kana: 'でんしゃ',
              romaji: 'densha',
            },
            example: {
              ruby: '電車[でんしゃ]で 東京[とうきょう]へ 行[い]きます。',
              kana: 'でんしゃで とうきょうへ いきます。',
              romaji: 'Densha de Toukyou e ikimasu.',
            },
            exampleTranslation: {
              en: 'I go to Tokyo by train.',
              es: 'Voy a Tokio en tren.',
            },
            grammarTip: {
              en: 'Mark the vehicle with で (電車で, バスで) and the destination with へ (pronounced "e"): 東京へ 行きます!',
              es: 'Marca el medio de transporte con la partícula で (電車で, バスで) y el destino con へ (que se pronuncia "e"): 東京へ 行きます.',
            },
          },
          {
            id: 'hs5-2',
            x: 92,
            y: 78,
            label: { en: 'Parked Bicycles', es: 'Bicicletas estacionadas' },
            word: {
              ruby: '自転車[じてんしゃ]',
              kana: 'じてんしゃ',
              romaji: 'jitensha',
            },
            example: {
              ruby: '毎日[まいにち] 自転車[じてんしゃ]で 学校[がっこう]へ 行[い]きます。',
              kana: 'まいにち じてんしゃで がっこうへ いきます。',
              romaji: 'Mainichi jitensha de gakkou e ikimasu.',
            },
            exampleTranslation: {
              en: 'Every day I go to school by bicycle.',
              es: 'Todos los días voy a la escuela en bicicleta.',
            },
            grammarTip: {
              en: 'Vehicles take で (自転車で), but going on foot is 歩いて — NEVER add で after 歩いて!',
              es: 'Los vehículos llevan la partícula で (自転車で), pero ir caminando se dice 歩いて: ¡NUNCA agregues で después de 歩いて!',
            },
          },
          {
            id: 'hs5-3',
            x: 48,
            y: 61,
            label: { en: 'Station Ticket Gates', es: 'Puertas de acceso de la estación' },
            word: {
              ruby: '駅[えき]',
              kana: 'えき',
              romaji: 'eki',
            },
            example: {
              ruby: 'あした 9時[くじ]に 駅[えき]へ 来[き]ます。',
              kana: 'あした くじに えきへ きます。',
              romaji: 'Ashita kuji ni eki e kimasu.',
              tts: 'あした くじに えきへ きます。',
            },
            exampleTranslation: {
              en: 'Tomorrow I will come to the station at 9:00.',
              es: 'Mañana vengo a la estación a las 9:00.',
            },
            grammarTip: {
              en: 'Use 行きます (go away), 来ます (come toward here), and 帰ります (return home or to one’s hometown/country).',
              es: 'Usa 行きます (ir), 来ます (venir hacia aquí) y 帰ります (volver a casa o a tu ciudad/país).',
            },
          },
          {
            id: 'hs5-4',
            x: 24,
            y: 61,
            label: {
              en: 'Station Route Map',
              es: 'Mapa de rutas de la estación',
            },
            word: {
              ruby: '新幹線[しんかんせん]',
              kana: 'しんかんせん',
              romaji: 'Shinkansen',
            },
            example: {
              ruby: '来週[らいしゅう] 新幹線[しんかんせん]で 京都[きょうと]へ 行[い]きます。',
              kana: 'らいしゅう しんかんせんで きょうとへ いきます。',
              romaji: 'Raishuu Shinkansen de Kyouto e ikimasu.',
            },
            exampleTranslation: {
              en: 'Next week I am going to Kyoto by Shinkansen.',
              es: 'La semana que viene voy a Kioto en Shinkansen.',
            },
            grammarTip: {
              en: 'Combine time, companion (と), transport (で), and destination (へ) smoothly in one sentence!',
              es: 'Puedes combinar tiempo, compañía (と), transporte (で) y destino (へ) en una sola oración muy natural.',
            },
            puzzle: {
              type: 'clue',
              prompt: {
                en: 'Read Mika’s trip memo pinned to the station map. How is she traveling to Kyoto?',
                es: 'Lee la nota de viaje de Mika pegada en el mapa de la estación. ¿En qué va a viajar a Kioto?',
              },
              promptJp: {
                ruby: '土曜日[どようび]に 友達[ともだち]と 新幹線[しんかんせん]で 京都[きょうと]へ 行[い]きます。',
                kana: 'どようびに ともだちと しんかんせんで きょうとへ いきます。',
                romaji:
                  'Doyoubi ni tomodachi to Shinkansen de Kyouto e ikimasu.',
              },
              options: [
                {
                  id: 'hs5-opt-1',
                  label: {
                    en: 'By Shinkansen bullet train',
                    es: 'En tren bala Shinkansen',
                  },
                  jp: {
                    ruby: '新幹線[しんかんせん]で 行[い]きます',
                    kana: 'しんかんせんで いきます',
                    romaji: 'Shinkansen de ikimasu',
                  },
                  isCorrect: true,
                  feedback: {
                    en: 'Spot on! 新幹線で marks the bullet train as her means of transport.',
                    es: '¡Exacto! 新幹線で indica que viaja en el tren bala Shinkansen.',
                  },
                },
                {
                  id: 'hs5-opt-2',
                  label: { en: 'By bus', es: 'En bus' },
                  jp: {
                    ruby: 'バスで 行[い]きます',
                    kana: 'バスで いきます',
                    romaji: 'basu de ikimasu',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Look right before particle で in Mika’s memo — it says 新幹線で, not バスで!',
                    es: 'Fíjate en la palabra antes de で en la nota de Mika: dice 新幹線で, no バスで.',
                  },
                },
                {
                  id: 'hs5-opt-3',
                  label: { en: 'On foot alone', es: 'Caminando sola' },
                  jp: {
                    ruby: 'ひとりで 歩[ある]いて 行[い]きます',
                    kana: 'ひとりで あるいて いきます',
                    romaji: 'hitori de aruite ikimasu',
                  },
                  isCorrect: false,
                  feedback: {
                    en: 'Walking from Tokyo to Kyoto would take weeks! She wrote 友達と 新幹線で (with a friend, by Shinkansen).',
                    es: '¡Caminar de Tokio a Kioto llevaría semanas! Ella escribió 友達と 新幹線で (con un amigo, en Shinkansen).',
                  },
                },
              ],
              rewardStamp: {
                en: 'Route Map Explorer Stamp',
                es: 'Sello: Explorador de rutas',
              },
            },
          },
        ],
        challenges: [
          {
            id: 'c5-1',
            chapter: 5,
            grammarTag: {
              en: '(Transport) で (Place) へ 行[い]きます',
              es: '(Transporte) で (Lugar) へ 行[い]きます',
            },
            npcLine: {
              ruby: 'あした 何[なん]で 京都[きょうと]へ 行[い]きますか。',
              kana: 'あした なんで きょうとへ いきますか。',
              romaji: 'Ashita nan de Kyouto e ikimasu ka.',
              tts: 'あした なんで きょうとへ いきますか。',
            },
            npcTranslation: {
              en: 'How (by what transport) are you going to Kyoto tomorrow?',
              es: '¿En qué vas a ir a Kioto mañana?',
            },
            prompt: {
              en: 'Tell Mika: "I am going to Kyoto by Shinkansen."',
              es: 'Dile a Mika: "Voy a Kioto en Shinkansen".',
            },
            tiles: [
              {
                id: 'shinkansen',
                jp: {
                  ruby: '新幹線[しんかんせん]',
                  kana: 'しんかんせん',
                  romaji: 'Shinkansen',
                },
                role: 'noun',
                gloss: { en: 'Shinkansen', es: 'Shinkansen (tren bala)' },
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
                id: 'kyouto',
                jp: { ruby: '京都[きょうと]', kana: 'きょうと', romaji: 'Kyouto' },
                role: 'noun',
                gloss: { en: 'Kyoto', es: 'Kioto' },
              },
              {
                id: 'e',
                jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
                role: 'particle',
                gloss: { en: 'particle (e)', es: 'partícula (e)' },
              },
              {
                id: 'ikimasu',
                jp: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
                role: 'verb',
                gloss: { en: 'go (ikimasu)', es: 'voy (ikimasu)' },
              },
            ],
            acceptedTileSequences: [
              ['shinkansen', 'de', 'kyouto', 'e', 'ikimasu'],
              ['kyouto', 'e', 'shinkansen', 'de', 'ikimasu'],
            ],
            solution: {
              ruby: '新幹線[しんかんせん]で 京都[きょうと]へ 行[い]きます。',
              kana: 'しんかんせんで きょうとへ いきます。',
              romaji: 'Shinkansen de Kyouto e ikimasu.',
            },
            extraAcceptedInputs: [
              '新幹線で京都に行きます',
              'しんかんせんできょうとにいきます',
              'shinkansen de kyouto ni ikimasu',
            ],
            grammarNote: {
              en: 'Mark the means of transportation with で (新幹線で) and the destination with へ (pronounced "e", 京都へ)!',
              es: 'Marca el medio de transporte con で (新幹線で) y el destino con へ (pronunciado "e", 京都へ).',
            },
            mistakeHints: [
              {
                triggerTileId: 'ni',
                message: {
                  en: 'Use particle で for means of transportation (新幹線で) and へ for destination (京都へ)!',
                  es: 'Usa la partícula で para el medio de transporte (新幹線で) y へ para el destino (京都へ).',
                },
              },
              {
                pattern: ['shinkansen', 'e', 'kyouto', 'de', 'ikimasu'],
                message: {
                  en: 'Swap the particles! で goes after the transport (新幹線で) and へ goes after the destination (京都へ).',
                  es: '¡Intercambia las partículas! で va después del transporte (新幹線で) y へ después del destino (京都へ).',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '新幹線[しんかんせん]ですか！東京駅[とうきょうえき]から 行[い]きますね！',
                kana: 'しんかんせんですか！とうきょうえきから いきますね！',
                romaji: 'Shinkansen desu ka! Toukyou-eki kara ikimasu ne!',
              },
              translation: {
                en: 'By Shinkansen! You’ll depart from Tokyo Station, right!',
                es: '¡En Shinkansen! Sales desde la estación de Tokio, ¿verdad?',
              },
            },
          },
          {
            id: 'c5-2',
            chapter: 5,
            grammarTag: {
              en: '(Person) と + 来[き]ました · Companion',
              es: '(Persona) と + 来[き]ました · Compañía',
            },
            npcLine: {
              ruby: 'だれと 東京[とうきょう]へ 来[き]ましたか。',
              kana: 'だれと とうきょうへ きましたか。',
              romaji: 'Dare to Toukyou e kimashita ka.',
            },
            npcTranslation: {
              en: 'Who did you come to Tokyo with?',
              es: '¿Con quién viniste a Tokio?',
            },
            prompt: {
              en: 'Answer Mika: "I came to Tokyo with my friend."',
              es: 'Respóndele a Mika: "Vine a Tokio con un amigo".',
            },
            tiles: [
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
                id: 'to',
                jp: { ruby: 'と', kana: 'と', romaji: 'to' },
                role: 'particle',
                gloss: { en: 'particle (to)', es: 'partícula (to)' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
              {
                id: 'toukyou',
                jp: { ruby: '東京[とうきょう]', kana: 'とうきょう', romaji: 'Toukyou' },
                role: 'noun',
                gloss: { en: 'Tokyo', es: 'Tokio' },
              },
              {
                id: 'e',
                jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
                role: 'particle',
                gloss: { en: 'particle (e)', es: 'partícula (e)' },
              },
              {
                id: 'kimashita',
                jp: { ruby: '来[き]ました', kana: 'きました', romaji: 'kimashita' },
                role: 'verb',
                gloss: { en: 'came (kimashita)', es: 'vine (kimashita)' },
              },
              {
                id: 'kimasu',
                jp: { ruby: '来[き]ます', kana: 'きます', romaji: 'kimasu' },
                role: 'verb',
                gloss: { en: 'come (kimasu)', es: 'vengo (kimasu)' },
              },
            ],
            acceptedTileSequences: [
              ['tomodachi', 'to', 'toukyou', 'e', 'kimashita'],
            ],
            solution: {
              ruby: '友達[ともだち]と 東京[とうきょう]へ 来[き]ました。',
              kana: 'ともだちと とうきょうへ きました。',
              romaji: 'Tomodachi to Toukyou e kimashita.',
            },
            extraAcceptedInputs: [
              '友達と東京に来ました',
              'ともだちととうきょうにきました',
              'tomodachi to toukyou ni kimashita',
            ],
            grammarNote: {
              en: 'Mark a person you do an action with using particle と (友達と = with a friend). When going alone, say ひとりで without と!',
              es: 'Marca a la persona que te acompaña con la partícula と (友達と = con un amigo). Si vas solo, di ひとりで sin と.',
            },
            mistakeHints: [
              {
                triggerTileId: 'de',
                message: {
                  en: 'Use と ("with") after people: 友達と! Only ひとりで ("alone") takes で.',
                  es: 'Usa と ("con") después de personas: 友達と. Solo ひとりで ("solo") lleva で.',
                },
              },
              {
                triggerTileId: 'kimasu',
                message: {
                  en: 'Mika asked in the past tense (来ましたか), so reply with past tense 来ました!',
                  es: 'Mika preguntó en pasado (来ましたか), así que responde en pasado: 来ました.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'お友達[ともだち]とですか！わたしも 去年[きょねん] 友達[ともだち]と 来[き]ました。',
                kana: 'おともだちとですか！わたしも きょねん ともだちと きました。',
                romaji:
                  'Otomodachi to desu ka! Watashi mo kyonen tomodachi to kimashita.',
              },
              translation: {
                en: 'With your friend! I came with a friend last year too.',
                es: '¡Con tu amigo! Yo también vine con una amiga el año pasado.',
              },
            },
          },
          {
            id: 'c5-3',
            chapter: 5,
            grammarTag: {
              en: 'いつ + 帰[かえ]りますか · Asking "When?"',
              es: 'いつ + 帰[かえ]りますか · Preguntar "¿cuándo?"',
            },
            npcLine: {
              ruby: 'わたしは 来月[らいげつ] 大阪[おおさか]へ 帰[かえ]ります。',
              kana: 'わたしは らいげつ おおさかへ かえります。',
              romaji: 'Watashi wa raigetsu Oosaka e kaerimasu.',
            },
            npcTranslation: {
              en: 'Next month I am going back to Osaka.',
              es: 'El mes que viene vuelvo a Osaka.',
            },
            prompt: {
              en: 'Ask Mika: "When are you going back to Osaka?"',
              es: 'Pregúntale a Mika: "¿Cuándo vuelves a Osaka?"',
            },
            tiles: [
              {
                id: 'itsu',
                jp: { ruby: 'いつ', kana: 'いつ', romaji: 'itsu' },
                role: 'time',
                gloss: { en: 'when (itsu)', es: 'cuándo (itsu)' },
              },
              {
                id: 'itsuni',
                jp: { ruby: 'いつに', kana: 'いつに', romaji: 'itsu ni' },
                role: 'time',
                gloss: { en: 'when (itsu ni)', es: 'cuándo (itsu ni)' },
              },
              {
                id: 'oosaka',
                jp: { ruby: '大阪[おおさか]', kana: 'おおさか', romaji: 'Oosaka' },
                role: 'noun',
                gloss: { en: 'Osaka', es: 'Osaka' },
              },
              {
                id: 'e',
                jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
                role: 'particle',
                gloss: { en: 'particle (e)', es: 'partícula (e)' },
              },
              {
                id: 'kaerimasuka',
                jp: {
                  ruby: '帰[かえ]りますか',
                  kana: 'かえりますか',
                  romaji: 'kaerimasu ka',
                },
                role: 'verb',
                gloss: {
                  en: 'return? (kaerimasu ka)',
                  es: '¿vuelves? (kaerimasu ka)',
                },
              },
              {
                id: 'kaerimashitaka',
                jp: {
                  ruby: '帰[かえ]りましたか',
                  kana: 'かえりましたか',
                  romaji: 'kaerimashita ka',
                },
                role: 'verb',
                gloss: {
                  en: 'returned? (kaerimashita ka)',
                  es: '¿volviste? (kaerimashita ka)',
                },
              },
            ],
            acceptedTileSequences: [['itsu', 'oosaka', 'e', 'kaerimasuka']],
            solution: {
              ruby: 'いつ 大阪[おおさか]へ 帰[かえ]りますか。',
              kana: 'いつ おおさかへ かえりますか。',
              romaji: 'Itsu Oosaka e kaerimasu ka.',
            },
            extraAcceptedInputs: [
              'いつ大阪に帰りますか',
              'いつおおさかにかえりますか',
              'itsu osaka e kaerimasu ka',
              'itsu oosaka ni kaerimasu ka',
            ],
            grammarNote: {
              en: 'いつ ("when") NEVER takes particle に! Compare: 何時に (what time, needs に) vs. いつ (when, no に).',
              es: 'いつ ("cuándo") NUNCA lleva la partícula に. Compara: 何時に (a qué hora, lleva に) frente a いつ (cuándo, sin に).',
            },
            mistakeHints: [
              {
                triggerTileId: 'itsuni',
                message: {
                  en: 'Never attach に to いつ! Just say いつ 大阪へ 帰りますか.',
                  es: '¡Nunca agregues に después de いつ! Di simplemente いつ 大阪へ 帰りますか.',
                },
              },
              {
                triggerTileId: 'kaerimashitaka',
                message: {
                  en: 'Mika is going next month (来月), so ask in the future/non-past: 帰りますか!',
                  es: 'Mika viaja el mes que viene (来月), así que pregunta en presente/futuro: 帰りますか.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '来月[らいげつ]の 10日[とおか]に 帰[かえ]ります！',
                kana: 'らいげつの とおかに かえります！',
                romaji: 'Raigetsu no tooka ni kaerimasu!',
                tts: 'らいげつの とおかに かえります！',
              },
              translation: {
                en: 'I’m going back on the 10th of next month!',
                es: '¡Vuelvo el 10 del mes que viene!',
              },
            },
          },
          {
            id: 'c5-4',
            chapter: 5,
            grammarTag: {
              en: 'どこも 行[い]きませんでした · Nowhere',
              es: 'どこも 行[い]きませんでした · A ningún lado',
            },
            npcLine: {
              ruby: 'きのう どこへ 行[い]きましたか。',
              kana: 'きのう どこへ いきましたか。',
              romaji: 'Kinou doko e ikimashita ka.',
            },
            npcTranslation: {
              en: 'Where did you go yesterday?',
              es: '¿Adónde fuiste ayer?',
            },
            prompt: {
              en: 'Answer: "I did not go anywhere."',
              es: 'Responde: "No fui a ningún lado".',
            },
            tiles: [
              {
                id: 'doko',
                jp: { ruby: 'どこ', kana: 'どこ', romaji: 'doko' },
                role: 'expr',
                gloss: { en: 'where (doko)', es: 'dónde (doko)' },
              },
              {
                id: 'mo',
                jp: { ruby: 'も', kana: 'も', romaji: 'mo' },
                role: 'particle',
                gloss: { en: 'particle (mo)', es: 'partícula (mo)' },
              },
              {
                id: 'wa',
                jp: { ruby: 'は', kana: 'は', romaji: 'wa' },
                role: 'particle',
                gloss: { en: 'particle (wa)', es: 'partícula (wa)' },
              },
              {
                id: 'ikimasendeshita',
                jp: {
                  ruby: '行[い]きませんでした',
                  kana: 'いきませんでした',
                  romaji: 'ikimasen deshita',
                },
                role: 'verb',
                gloss: {
                  en: 'did not go (ikimasen deshita)',
                  es: 'no fui (ikimasen deshita)',
                },
              },
              {
                id: 'ikimasen',
                jp: {
                  ruby: '行[い]きません',
                  kana: 'いきません',
                  romaji: 'ikimasen',
                },
                role: 'verb',
                gloss: {
                  en: 'do not go (ikimasen)',
                  es: 'no voy (ikimasen)',
                },
              },
              {
                id: 'ikimashita',
                jp: {
                  ruby: '行[い]きました',
                  kana: 'いきました',
                  romaji: 'ikimashita',
                },
                role: 'verb',
                gloss: { en: 'went (ikimashita)', es: 'fui (ikimashita)' },
              },
            ],
            acceptedTileSequences: [['doko', 'mo', 'ikimasendeshita']],
            solution: {
              ruby: 'どこも 行[い]きませんでした。',
              kana: 'どこも いきませんでした。',
              romaji: 'Doko mo ikimasen deshita.',
            },
            extraAcceptedInputs: [
              'どこへも行きませんでした',
              'どこへもいきませんでした',
              'doko e mo ikimasen deshita',
            ],
            grammarNote: {
              en: 'Question word + も + Negative verb totally negates the question: どこ[へ]も 行きませんでした ("didn’t go anywhere")! Notice へ can be omitted before も.',
              es: 'La estructura palabra interrogativa + も + verbo negativo expresa negación total: どこ[へ]も 行きませんでした ("no fui a ningún lado"). Fíjate en que へ se puede omitir antes de も.',
            },
            mistakeHints: [
              {
                triggerTileId: 'wa',
                message: {
                  en: 'To mean "nowhere / not anywhere", pair どこ with も (not は): どこも 行きませんでした!',
                  es: 'Para decir "a ningún lado", combina どこ con も (no con は): どこも 行きませんでした.',
                },
              },
              {
                triggerTileId: 'ikimasen',
                message: {
                  en: 'Mika asked about yesterday (きのう), so use the past negative 行きませんでした!',
                  es: 'Mika preguntó por ayer (きのう), así que usa el pasado negativo 行きませんでした.',
                },
              },
              {
                triggerTileId: 'ikimashita',
                message: {
                  en: 'どこも ALWAYS requires a negative verb at the end: どこも 行きませんでした!',
                  es: 'どこも SIEMPRE exige un verbo negativo al final: どこも 行きませんでした.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: 'そうですか！きのうは 休[やす]みましたね。',
                kana: 'そうですか！きのうは やすみましたね。',
                romaji: 'Sou desu ka! Kinou wa yasumimashita ne.',
              },
              translation: {
                en: 'I see! You rested yesterday, didn’t you?',
                es: '¡Entiendo! Ayer descansaste, ¿verdad?',
              },
            },
          },
          {
            id: 'c5-5',
            chapter: 5,
            grammarTag: {
              en: '歩[ある]いて 帰[かえ]ります · On Foot (No で!)',
              es: '歩[ある]いて 帰[かえ]ります · A pie (¡sin で!)',
            },
            npcLine: {
              ruby: 'きょう 何[なん]で うちへ 帰[かえ]りますか。',
              kana: 'きょう なんで うちへ かえりますか。',
              romaji: 'Kyou nan de uchi e kaerimasu ka.',
              tts: 'きょう なんで うちへ かえりますか。',
            },
            npcTranslation: {
              en: 'How are you going home today?',
              es: '¿En qué vuelves a casa hoy?',
            },
            prompt: {
              en: 'Answer Mika: "I am going home on foot."',
              es: 'Respóndele a Mika: "Vuelvo a casa caminando".',
            },
            tiles: [
              {
                id: 'aruite',
                jp: { ruby: '歩[ある]いて', kana: 'あるいて', romaji: 'aruite' },
                role: 'expr',
                gloss: { en: 'on foot (aruite)', es: 'caminando (aruite)' },
              },
              {
                id: 'de',
                jp: { ruby: 'で', kana: 'で', romaji: 'de' },
                role: 'particle',
                gloss: { en: 'particle (de)', es: 'partícula (de)' },
              },
              {
                id: 'uchi',
                jp: { ruby: 'うち', kana: 'うち', romaji: 'uchi' },
                role: 'noun',
                gloss: { en: 'home', es: 'casa / hogar' },
              },
              {
                id: 'e',
                jp: { ruby: 'へ', kana: 'へ', romaji: 'e' },
                role: 'particle',
                gloss: { en: 'particle (e)', es: 'partícula (e)' },
              },
              {
                id: 'kaerimasu',
                jp: {
                  ruby: '帰[かえ]ります',
                  kana: 'かえります',
                  romaji: 'kaerimasu',
                },
                role: 'verb',
                gloss: { en: 'return home (kaerimasu)', es: 'vuelvo (kaerimasu)' },
              },
              {
                id: 'ikimasu',
                jp: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
                role: 'verb',
                gloss: { en: 'go (ikimasu)', es: 'voy (ikimasu)' },
              },
            ],
            acceptedTileSequences: [['aruite', 'uchi', 'e', 'kaerimasu']],
            solution: {
              ruby: '歩[ある]いて うちへ 帰[かえ]ります。',
              kana: 'あるいて うちへ かえります。',
              romaji: 'Aruite uchi e kaerimasu.',
            },
            extraAcceptedInputs: [
              '歩いて家に帰ります',
              'あるいてうちに帰ります',
              'あるいていえへかえります',
              'aruite uchi ni kaerimasu',
            ],
            grammarNote: {
              en: 'Classic Ch. 5 rule: vehicles take で (電車で, 自転車で), while 歩いて ("on foot / walking") NEVER takes で! And returning home uses 帰ります.',
              es: 'Regla clásica del capítulo 5: los vehículos llevan la partícula で (電車で, 自転車で), pero 歩いて ("a pie / caminando") NUNCA lleva で. Además, para volver a casa se usa 帰ります.',
            },
            mistakeHints: [
              {
                triggerTileId: 'de',
                message: {
                  en: 'Never add で after 歩いて! Use で only with vehicles like 電車で or 自転車で.',
                  es: '¡Nunca agregues で después de 歩いて! Usa で solo con vehículos como 電車で o 自転車で.',
                },
              },
              {
                triggerTileId: 'ikimasu',
                message: {
                  en: 'When heading back to your own home (うち), use 帰ります instead of 行きます!',
                  es: 'Para volver a tu propia casa (うち), usa 帰ります en lugar de 行きます.',
                },
              },
            ],
            successReaction: {
              jp: {
                ruby: '歩[ある]いて 帰[かえ]りますか！わたしも 歩[ある]いて 帰[かえ]ります。',
                kana: 'あるいて かえりますか！わたしも あるいて かえります。',
                romaji: 'Aruite kaerimasu ka! Watashi mo aruite kaerimasu.',
              },
              translation: {
                en: 'Walking home! I am walking home too.',
                es: '¡Vuelves caminando! Yo también vuelvo caminando.',
              },
            },
          },
        ],
      },
    ],
    closingLines: {
      'act5-1': {
        jp: {
          ruby: 'あした 9時[くじ]に 駅[えき]へ 来[き]ますね！じゃ、また あした！',
          kana: 'あした くじに えきへ きますね！じゃ、また あした！',
          romaji: 'Ashita kuji ni eki e kimasu ne! Ja, mata ashita!',
          tts: 'あした くじに えきへ きますね！じゃ、また あした！',
        },
        tr: {
          en: 'I’ll come to the station at 9:00 tomorrow! See you tomorrow!',
          es: '¡Mañana vengo a la estación a las 9:00! ¡Nos vemos mañana!',
        },
      },
    },
    grammarPatterns: [
      {
        id: 'gp5-1',
        formula: '場所[ばしょ] へ 行[い]きます・来[き]ます・帰[かえ]ります',
        title: {
          en: 'Movement Verbs & Destination Particle へ',
          es: 'Verbos de movimiento y partícula へ',
        },
        explanation: {
          en: 'Particle へ (written へ, pronounced "e") marks the direction or destination of 行きます (go), 来ます (come), and 帰ります (return home / to one’s hometown).',
          es: 'La partícula へ (se escribe へ y se pronuncia "e") marca la dirección o el destino de 行きます (ir), 来ます (venir) y 帰ります (volver a casa o al lugar de origen).',
        },
        example: {
          ruby: 'あした 京都[きょうと]へ 行[い]きます。日曜日[にちようび]に うちへ 帰[かえ]ります。',
          kana: 'あした きょうとへ いきます。にちようびに うちへ かえります。',
          romaji: 'Ashita Kyouto e ikimasu. Nichiyoubi ni uchi e kaerimasu.',
        },
        exampleTranslation: {
          en: 'Tomorrow I will go to Kyoto. On Sunday I will return home.',
          es: 'Mañana voy a Kioto. El domingo vuelvo a casa.',
        },
      },
      {
        id: 'gp5-2',
        formula: '交通手段[こうつうしゅだん] で V-ます ／ 歩[ある]いて V-ます',
        title: {
          en: 'Means of Transport (で vs. 歩いて)',
          es: 'Medios de transporte (で frente a 歩いて)',
        },
        explanation: {
          en: 'Attach で to any vehicle (電車で, バスで, 自転車で, タクシーで) to say how you travel. Exception: "on foot" is 歩いて with NO で!',
          es: 'Agrega la partícula で a cualquier vehículo (電車で, バスで, 自転車で, タクシーで) para indicar cómo te trasladas. Excepción: "a pie / caminando" se dice 歩いて, ¡SIN で!',
        },
        example: {
          ruby: '新幹線[しんかんせん]で 京都[きょうと]へ 行[い]きます。歩[ある]いて うちへ 帰[かえ]ります。',
          kana: 'しんかんせんで きょうとへ いきます。あるいて うちへ かえります。',
          romaji: 'Shinkansen de Kyouto e ikimasu. Aruite uchi e kaerimasu.',
        },
        exampleTranslation: {
          en: 'I go to Kyoto by Shinkansen. I walk home on foot.',
          es: 'Voy a Kioto en Shinkansen. Vuelvo a casa caminando.',
        },
      },
      {
        id: 'gp5-3',
        formula: '人[ひと] と V-ます ／ ひとりで V-ます',
        title: {
          en: 'Companions (と) vs. Alone (ひとりで)',
          es: 'Compañía (と) frente a "solo" (ひとりで)',
        },
        explanation: {
          en: 'Use [Person] と to say who you travel or do an activity with (友達と, 家族と). If you do it alone, use ひとりで (no と!).',
          es: 'Usa [Persona] と para indicar con quién viajas o haces algo (友達と, 家族と). Si lo haces solo, di ひとりで (sin と).',
        },
        example: {
          ruby: '友達[ともだち]と 東京[とうきょう]へ 来[き]ました。',
          kana: 'ともだちと とうきょうへ きました。',
          romaji: 'Tomodachi to Toukyou e kimashita.',
        },
        exampleTranslation: {
          en: 'I came to Tokyo with my friend.',
          es: 'Vine a Tokio con un amigo.',
        },
      },
      {
        id: 'gp5-4',
        formula: 'いつ V-ますか ／ どこ(へ)も 行[い]きません',
        title: {
          en: 'Asking "When?" (いつ) & "Nowhere" (どこも + Negative)',
          es: 'Preguntar "¿cuándo?" (いつ) y decir "a ningún lado" (どこも)',
        },
        explanation: {
          en: 'いつ ("when") never takes に. To negate a question word completely, attach も and end with a negative verb: どこ[へ]も 行きません / 行きませんでした ("not anywhere").',
          es: 'いつ ("cuándo") nunca lleva に. Para negar por completo una palabra interrogativa, agrega も y usa un verbo negativo: どこ[へ]も 行きません / 行きませんでした ("a ningún lado").',
        },
        example: {
          ruby: 'きのう どこへ 行[い]きましたか。— どこも 行[い]きませんでした。',
          kana: 'きのう どこへ いきましたか。— どこも いきませんでした。',
          romaji: 'Kinou doko e ikimashita ka. — Doko mo ikimasen deshita.',
          tts: 'きのう どこへ いきましたか。どこも いきませんでした。',
        },
        exampleTranslation: {
          en: 'Where did you go yesterday? — I didn’t go anywhere.',
          es: '¿Adónde fuiste ayer? — No fui a ningún lado.',
        },
      },
    ],
    vocabList: [
      {
        id: 'v5-1',
        jp: { ruby: '行[い]きます', kana: 'いきます', romaji: 'ikimasu' },
        meaning: { en: 'to go', es: 'ir' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v5-2',
        jp: { ruby: '来[き]ます', kana: 'きます', romaji: 'kimasu' },
        meaning: { en: 'to come', es: 'venir' },
        tag: { en: 'Verb III', es: 'Verbo III' },
        verbGroup: 'III',
      },
      {
        id: 'v5-3',
        jp: { ruby: '帰[かえ]ります', kana: 'かえります', romaji: 'kaerimasu' },
        meaning: { en: 'to return (home)', es: 'volver / regresar (a casa)' },
        tag: { en: 'Verb I', es: 'Verbo I' },
        verbGroup: 'I',
      },
      {
        id: 'v5-4',
        jp: { ruby: '駅[えき]', kana: 'えき', romaji: 'eki' },
        meaning: { en: 'train station', es: 'estación de tren' },
        tag: { en: 'Place', es: 'Lugar' },
      },
      {
        id: 'v5-5',
        jp: { ruby: '電車[でんしゃ]', kana: 'でんしゃ', romaji: 'densha' },
        meaning: { en: 'train', es: 'tren' },
        tag: { en: 'Transport', es: 'Transporte' },
      },
      {
        id: 'v5-6',
        jp: {
          ruby: '新幹線[しんかんせん]',
          kana: 'しんかんせん',
          romaji: 'Shinkansen',
        },
        meaning: { en: 'bullet train (Shinkansen)', es: 'tren bala (Shinkansen)' },
        tag: { en: 'Transport', es: 'Transporte' },
      },
      {
        id: 'v5-7',
        jp: { ruby: '自転車[じてんしゃ]', kana: 'じてんしゃ', romaji: 'jitensha' },
        meaning: { en: 'bicycle', es: 'bicicleta' },
        tag: { en: 'Transport', es: 'Transporte' },
      },
      {
        id: 'v5-8',
        jp: { ruby: '歩[ある]いて', kana: 'あるいて', romaji: 'aruite' },
        meaning: { en: 'on foot / walking', es: 'a pie / caminando' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
      {
        id: 'v5-9',
        jp: { ruby: '友達[ともだち]', kana: 'ともだち', romaji: 'tomodachi' },
        meaning: { en: 'friend', es: 'amigo / amiga' },
        tag: { en: 'Noun', es: 'Sustantivo' },
      },
      {
        id: 'v5-10',
        jp: { ruby: 'ひとりで', kana: 'ひとりで', romaji: 'hitori de' },
        meaning: { en: 'alone / by oneself', es: 'solo / por cuenta propia' },
        tag: { en: 'Expr', es: 'Expresión' },
      },
      {
        id: 'v5-11',
        jp: { ruby: 'いつ', kana: 'いつ', romaji: 'itsu' },
        meaning: { en: 'when', es: 'cuándo' },
        tag: { en: 'Question', es: 'Pregunta' },
      },
      {
        id: 'v5-12',
        jp: { ruby: '先週[せんしゅう]', kana: 'せんしゅう', romaji: 'senshuu' },
        meaning: { en: 'last week', es: 'la semana pasada' },
        tag: { en: 'Time', es: 'Tiempo' },
      },
      {
        id: 'v5-13',
        jp: { ruby: '来週[らいしゅう]', kana: 'らいしゅう', romaji: 'raishuu' },
        meaning: { en: 'next week', es: 'la próxima semana' },
        tag: { en: 'Time', es: 'Tiempo' },
      },
      {
        id: 'v5-14',
        jp: { ruby: 'うち', kana: 'うち', romaji: 'uchi' },
        meaning: { en: 'home / house', es: 'casa / hogar' },
        tag: { en: 'Place', es: 'Lugar' },
      },
    ],
    completeTitle: {
      en: 'Chapter 5 Episode Complete!',
      es: '¡Episodio del capítulo 5 completado!',
    },
    completeBody: {
      en: 'You mastered movement verbs (行きます・来ます・帰ります), destinations (へ), transport (で vs. 歩いて), companions (と), いつ, and どこも 行きません — completing Unit 1!',
      es: 'Dominaste los verbos de movimiento (行きます・来ます・帰ります), los destinos (へ), el transporte (で frente a 歩いて), la compañía (と), いつ y どこも 行きません. ¡Completaste la Unidad 1!',
    },
  },
];
