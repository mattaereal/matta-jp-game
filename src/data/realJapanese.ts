import type { BilingualText, JpPhrase } from '../types/game';

export type RealJpCategory = 'reactions' | 'connectors' | 'traditions';

export type RealJpRegister = 'formal' | 'everyday' | 'casual';

export interface RealJpExpression {
  id: string;
  category: RealJpCategory;
  register: RealJpRegister;
  jp: JpPhrase;
  meaning: BilingualText;
  usageNote: BilingualText;
  example: {
    speakerA?: JpPhrase;
    speakerATr?: BilingualText;
    jp: JpPhrase;
    translation: BilingualText;
  };
}

export interface RealJpDrill {
  id: string;
  category: RealJpCategory;
  register: RealJpRegister;
  setting: BilingualText;
  leadLine: JpPhrase;
  leadTranslation: BilingualText;
  beforeBlank?: JpPhrase;
  afterBlank?: JpPhrase;
  correctExpressionId: string;
  optionIds: string[];
  fullReply: JpPhrase;
  fullReplyTranslation: BilingualText;
  explanation: BilingualText;
}

export const REAL_JP_EXPRESSIONS: RealJpExpression[] = [
  // =========================================================================
  // 1. REACTIONS & AIZUCHI (15)
  // =========================================================================
  {
    id: 'rx_naruhodo',
    category: 'reactions',
    register: 'everyday',
    jp: {
      ruby: 'なるほど',
      kana: 'なるほど',
      romaji: 'Naruhodo',
      tts: 'なるほど',
    },
    meaning: {
      en: 'I see / That makes sense',
      es: 'Ya veo / Claro, tiene sentido',
    },
    usageNote: {
      en: 'Classic realization reaction ("aha, now I get it!"). Great with peers and coworkers; with bosses or elders, soften it as なるほど、そうですね so it does not sound evaluative.',
      es: 'Reacción clásica cuando algo te cierra ("ah, ahora entiendo"). Funciona genial con pares y colegas; con jefes o mayores conviene suavizarla con なるほど、そうですね para no sonar condescendiente.',
    },
    example: {
      speakerA: {
        ruby: '土日[どにち]は 快速[かいそく]が この駅[えき]に 止[と]まらないんです。',
        kana: 'どにちは かいそくが このえきに とまらないんです。',
        romaji: 'Donichi wa kaisoku ga kono eki ni tomaranai n desu.',
        tts: 'どにちはかいそくがこのえきにとまらないんです',
      },
      speakerATr: {
        en: 'On weekends, the rapid train does not stop at this station.',
        es: 'Los fines de semana, el tren rápido no para en esta estación.',
      },
      jp: {
        ruby: 'なるほど！それで 乗[の]り過[す]ごしたんですね。',
        kana: 'なるほど！それで のりすごしたんですね。',
        romaji: 'Naruhodo! Sore de norisugoshita n desu ne.',
        tts: 'なるほど、それでのりすごしたんですね',
      },
      translation: {
        en: 'I see! That is why I rode right past it.',
        es: '¡Ya veo! Por eso me pasé de estación.',
      },
    },
  },
  {
    id: 'rx_sokka',
    category: 'reactions',
    register: 'casual',
    jp: {
      ruby: 'そっか',
      kana: 'そっか',
      romaji: 'Sokka',
      tts: 'そっか',
    },
    meaning: {
      en: 'Oh, I see / Got it',
      es: 'Ah, claro / Ya entiendo',
    },
    usageNote: {
      en: 'Warm spoken contraction of そうか. Natural and empathetic with close friends or family, but avoid it with teachers, bosses, or strangers—use そうなんですね instead.',
      es: 'Contracción cálida de そうか. Muy natural y empática con amigos cercanos o familia, pero evítala con profesores, jefes o desconocidos: ahí usa そうなんですね.',
    },
    example: {
      speakerA: {
        ruby: '昨日[きのう]、ちょっと 風邪[かぜ]を ひいて 休[やす]んだんだ。',
        kana: 'きのう、ちょっと かぜを ひいて やすんだんだ。',
        romaji: 'Kinou, chotto kaze o hiite yasunda n da.',
        tts: 'きのう、ちょっとかぜをひいてやすんだんだ',
      },
      speakerATr: {
        en: 'I caught a slight cold yesterday and stayed home.',
        es: 'Ayer me resfrié un poco y me quedé descansando.',
      },
      jp: {
        ruby: 'そっか、もう 大丈夫[だいじょうぶ]？',
        kana: 'そっか、もう だいじょうぶ？',
        romaji: 'Sokka, mou daijoubu?',
        tts: 'そっか、もうだいじょうぶ？',
      },
      translation: {
        en: 'Oh, got it—are you feeling better now?',
        es: 'Ah, claro, ¿ya estás mejor?',
      },
    },
  },
  {
    id: 'rx_tashikani',
    category: 'reactions',
    register: 'everyday',
    jp: {
      ruby: 'たしかに',
      kana: 'たしかに',
      romaji: 'Tashikani',
      tts: 'たしかに',
    },
    meaning: {
      en: 'True / Good point',
      es: 'Es verdad / Tienes razón',
    },
    usageNote: {
      en: 'Everyday agreement when someone makes a sharp observation you had not considered. In polite or business talk, add そうですね (たしかにそうですね).',
      es: 'Acuerdo muy natural cuando alguien hace una observación acertada. En situaciones más formales, agrega そうですね (たしかにそうですね).',
    },
    example: {
      speakerA: {
        ruby: '歩[ある]いて 行[い]けば、運動[うんどう]にも なるよ。',
        kana: 'あるいて いけば、うんどうにも なるよ。',
        romaji: 'Aruite ikeba, undou ni mo naru yo.',
        tts: 'あるいていけば、うんどうにもなるよ',
      },
      speakerATr: {
        en: 'If we walk there, we get some exercise too.',
        es: 'Si vamos caminando, de paso hacemos algo de ejercicio.',
      },
      jp: {
        ruby: 'たしかに！天気[てんき]も いいし 歩[ある]こう。',
        kana: 'たしかに！てんきも いいし あるこう。',
        romaji: 'Tashikani! Tenki mo ii shi arukou.',
        tts: 'たしかに、てんきもいいしあるこう',
      },
      translation: {
        en: 'True! The weather is nice too, so let us walk.',
        es: '¡Es verdad! Además hace lindo día, caminemos.',
      },
    },
  },
  {
    id: 'rx_hee',
    category: 'reactions',
    register: 'casual',
    jp: {
      ruby: 'へえ〜',
      kana: 'へえ〜',
      romaji: 'Hee~',
      tts: 'へえー',
    },
    meaning: {
      en: 'Whoa, really? / How interesting!',
      es: '¡Qué interesante! / ¡Mira!',
    },
    usageNote: {
      en: 'Iconic Japanese 相槌[あいづち] (backchannel reaction) showing curiosity and mild surprise. Drawing out the vowel sounds engaged; use そうなんですか in formal settings.',
      es: 'Un 相槌[あいづち] (reacción de escucha) típico para mostrar curiosidad o sorpresa amable. Alargar la vocal muestra interés; en contextos formales usa そうなんですか.',
    },
    example: {
      speakerA: {
        ruby: '実[じつ]は 京都[きょうと]に 5年[ごねん] 住[す]んでいたんだ。',
        kana: 'じつは きょうとに ごねん すんでいたんだ。',
        romaji: 'Jitsu wa Kyouto ni gonen sunde ita n da.',
        tts: 'じつはきょうとにごねんすんでいたんだ',
      },
      speakerATr: {
        en: 'Actually, I lived in Kyoto for five years.',
        es: 'En realidad viví cinco años en Kioto.',
      },
      jp: {
        ruby: 'へえ〜！おすすめのカフェ、教[おし]えて！',
        kana: 'へえ〜！おすすめのカフェ、おしえて！',
        romaji: 'Hee~! Osusume no kafe, oshiete!',
        tts: 'へえー、おすすめのカフェ、おしえて',
      },
      translation: {
        en: 'Whoa, really? Tell me your favorite cafés!',
        es: '¡Qué interesante! ¡Recomiéndame tus cafeterías favoritas!',
      },
    },
  },
  {
    id: 'rx_yappari',
    category: 'reactions',
    register: 'everyday',
    jp: {
      ruby: 'やっぱり',
      kana: 'やっぱり',
      romaji: 'Yappari',
      tts: 'やっぱり',
    },
    meaning: {
      en: 'Just as I thought / After all',
      es: 'Como pensaba / Al final sí',
    },
    usageNote: {
      en: 'Spoken version of やはり. Use it when your hunch was right ("I knew it!") or when returning to an earlier choice after hesitating. Switch to やはり in formal speeches.',
      es: 'Versión hablada de やはり. Sirve cuando se confirma tu sospecha ("¡lo sabía!") o cuando te decides por tu primera opción tras dudar. En discursos formales usa やはり.',
    },
    example: {
      speakerA: {
        ruby: '駅[えき]の パン屋[や]、もう 売[う]り切[き]れていたよ。',
        kana: 'えきの パンや、もう うりきれていたよ。',
        romaji: 'Eki no panya, mou urikirete ita yo.',
        tts: 'えきのパンや、もううりきれていたよ',
      },
      speakerATr: {
        en: 'The station bakery was already sold out.',
        es: 'La panadería de la estación ya se quedó sin pan.',
      },
      jp: {
        ruby: 'やっぱり！人気[にんき]の お店[みせ]だからね。',
        kana: 'やっぱり！にんきの おみせだからね。',
        romaji: 'Yappari! Ninki no omise dakara ne.',
        tts: 'やっぱり、にんきのおみせだからね',
      },
      translation: {
        en: 'Just as I thought! It is such a popular shop.',
        es: '¡Como pensaba! Es un lugar muy popular.',
      },
    },
  },
  {
    id: 'rx_masaka',
    category: 'reactions',
    register: 'casual',
    jp: {
      ruby: 'まさか',
      kana: 'まさか',
      romaji: 'Masaka',
      tts: 'まさか',
    },
    meaning: {
      en: 'No way! / You cannot be serious!',
      es: '¡No puede ser! / ¡Ni en sueños!',
    },
    usageNote: {
      en: 'Punchy reaction of disbelief ("surely not!"). Great with friends when hearing shocking news; in formal settings use 本当[ほんとう]ですか or 信[しん]じられません.',
      es: 'Expresión intensa de incredulidad ("¡imposible!"). Genial con amigos ante una noticia inesperada; en ámbitos formales usa 本当[ほんとう]ですか o 信[しん]じられません.',
    },
    example: {
      speakerA: {
        ruby: '健太[けんた]が カラオケ大会[たいかい]で 優勝[ゆうしょう]したって！',
        kana: 'けんたが カラオケたいかいで ゆうしょうしたって！',
        romaji: 'Kenta ga karaoke taikai de yuushou shita tte!',
        tts: 'けんたがカラオケたいかいでゆうしょうしたって',
      },
      speakerATr: {
        en: 'I heard Kenta won the karaoke contest!',
        es: '¡Me contaron que Kenta ganó el concurso de karaoke!',
      },
      jp: {
        ruby: 'まさか！あんなに シャイなのに？',
        kana: 'まさか！あんなに シャイなのに？',
        romaji: 'Masaka! Anna ni shai na no ni?',
        tts: 'まさか、あんなにシャイなのに？',
      },
      translation: {
        en: 'No way! Even though he is that shy?',
        es: '¡No puede ser! ¿Si es tan tímido?',
      },
    },
  },
  {
    id: 'rx_shouganai',
    category: 'reactions',
    register: 'casual',
    jp: {
      ruby: 'しょうがない',
      kana: 'しょうがない',
      romaji: 'Shouganai',
      tts: 'しょうがない',
    },
    meaning: {
      en: 'It cannot be helped / Oh well',
      es: 'No queda otra / Qué se le va a hacer',
    },
    usageNote: {
      en: 'Conversational form of 仕方[しかた]がない. Expresses calm acceptance of things beyond your control, like sudden rain or delays. Make it polite with しょうがないですね.',
      es: 'Forma hablada de 仕方[しかた]がない. Transmite aceptación tranquila frente a lo que no depende de uno, como la lluvia o un retraso. En tono amable di しょうがないですね.',
    },
    example: {
      speakerA: {
        ruby: '急[きゅう]に 雨[あめ]が 降[ふ]ってきたね。ピクニックは 無理[むり]かな。',
        kana: 'きゅうに あめが ふってきたね。ピクニックは むりかな。',
        romaji: 'Kyuu ni ame ga futte kita ne. Pikunikku wa muri ka na.',
        tts: 'きゅうにあめがふってきたね、ピクニックはむりかな',
      },
      speakerATr: {
        en: 'It started raining out of nowhere. Guess the picnic is off.',
        es: 'Empezó a llover de golpe. Parece que el picnic no se puede hacer.',
      },
      jp: {
        ruby: 'しょうがないね。カフェに 入[はい]ろう！',
        kana: 'しょうがないね。カフェに はいろう！',
        romaji: 'Shouganai ne. Kafe ni hairou!',
        tts: 'しょうがないね、カフェにはいろう',
      },
      translation: {
        en: 'Cannot be helped. Let us head into a café!',
        es: 'Qué se le va a hacer. ¡Entremos a una cafetería!',
      },
    },
  },
  {
    id: 'rx_maamaa',
    category: 'reactions',
    register: 'everyday',
    jp: {
      ruby: 'まあまあ',
      kana: 'まあまあ',
      romaji: 'Maamaa',
      tts: 'まあまあ',
    },
    meaning: {
      en: 'So-so / Not bad',
      es: 'Más o menos / Ahí va',
    },
    usageNote: {
      en: 'Polite, modest way to say something is "okay, neither great nor terrible." Add です (まあまあです) in polite speech. Also used gently to calm someone down ("now, now").',
      es: 'Forma modesta y natural de decir que algo está "bien, ni excelente ni mal". Agrega です (まあまあです) en registro amable. También sirve para calmar a alguien ("bueno, calma").',
    },
    example: {
      speakerA: {
        ruby: '今日[きょう]の テスト、どうでしたか。',
        kana: 'きょうの テスト、どうでしたか。',
        romaji: 'Kyou no tesuto, dou deshita ka.',
        tts: 'きょうのテスト、どうでしたか',
      },
      speakerATr: {
        en: 'How did today’s exam go?',
        es: '¿Cómo te fue en el examen de hoy?',
      },
      jp: {
        ruby: 'まあまあでした。漢字[かんじ]が 少[すこ]し 難[むずか]しかったです。',
        kana: 'まあまあでした。かんじが すこし むずかしかったです。',
        romaji: 'Maamaa deshita. Kanji ga sukoshi muzukashikatta desu.',
        tts: 'まあまあでした、かんじがすこしむずかしかったです',
      },
      translation: {
        en: 'So-so. The kanji were a little tough.',
        es: 'Más o menos. Los kanji estuvieron un poco difíciles.',
      },
    },
  },
  {
    id: 'rx_hontou_desu_ka',
    category: 'reactions',
    register: 'formal',
    jp: {
      ruby: '本当[ほんとう]ですか',
      kana: 'ほんとうですか',
      romaji: 'Hontou desu ka',
      tts: 'ほんとうですか',
    },
    meaning: {
      en: 'Really? / Is that true?',
      es: '¿En serio? / ¿De verdad?',
    },
    usageNote: {
      en: 'Polite, safe way to react with surprise or verify exciting news with professors, colleagues, or new acquaintances. With close friends, shorten to 本当[ほんとう]？',
      es: 'Manera educada y segura de mostrar sorpresa o confirmar una noticia con profesores, colegas o personas que recién conoces. Con amigos cercanos acórtala a 本当[ほんとう]？',
    },
    example: {
      speakerA: {
        ruby: '来月[らいげつ]から、渋谷[しぶや]の 新[あたら]しい オフィスに 移[うつ]ります。',
        kana: 'らいげつから、しぶやの あたらしい オフィスに うつります。',
        romaji: 'Raigetsu kara, Shibuya no atarashii ofisu ni utsurimasu.',
        tts: 'らいげつから、しぶやのあたらしいオフィスにうつります',
      },
      speakerATr: {
        en: 'Starting next month, we are moving to a new office in Shibuya.',
        es: 'A partir del mes que viene nos mudamos a una oficina nueva en Shibuya.',
      },
      jp: {
        ruby: '本当[ほんとう]ですか！すごく 楽[たの]しみですね。',
        kana: 'ほんとうですか！すごく たのしみですね。',
        romaji: 'Hontou desu ka! Sugoku tanoshimi desu ne.',
        tts: 'ほんとうですか、すごくたのしみですね',
      },
      translation: {
        en: 'Really?! That is so exciting!',
        es: '¿En serio? ¡Qué emoción!',
      },
    },
  },
  {
    id: 'rx_sou_desu_ne',
    category: 'reactions',
    register: 'formal',
    jp: {
      ruby: 'そうですね',
      kana: 'そうですね',
      romaji: 'Sou desu ne',
      tts: 'そうですね',
    },
    meaning: {
      en: 'Right, indeed / Let me think...',
      es: 'Sí, es verdad / Déjame pensar...',
    },
    usageNote: {
      en: 'One of the most versatile polite 相槌[あいづち]. With a falling pitch it shows warm agreement ("indeed"); stretched out (そうですねえ…) it politely buys thinking time before answering.',
      es: 'Uno de los 相槌[あいづち] más útiles en registro amable. Con tono descendente expresa acuerdo ("sí, tal cual"); alargado (そうですねえ…) te da unos segundos educados para pensar.',
    },
    example: {
      speakerA: {
        ruby: '最近[さいきん]、朝[あさ]が ずいぶん 涼[すず]しく なりましたね。',
        kana: 'さいきん、あさが ずいぶん すずしく なりましたね。',
        romaji: 'Saikin, asa ga zuibun suzushiku narimashita ne.',
        tts: 'さいきん、あさがずいぶんすずしくなりましたね',
      },
      speakerATr: {
        en: 'Mornings have gotten quite cool lately, haven’t they?',
        es: 'Últimamente las mañanas se pusieron bastante frescas, ¿verdad?',
      },
      jp: {
        ruby: 'そうですね。もう 秋[あき]ですね。',
        kana: 'そうですね。もう あきですね。',
        romaji: 'Sou desu ne. Mou aki desu ne.',
        tts: 'そうですね、もうあきですね',
      },
      translation: {
        en: 'Yes, indeed. Autumn is already here.',
        es: 'Sí, es verdad. Ya llegó el otoño.',
      },
    },
  },
  {
    id: 'rx_yokatta',
    category: 'reactions',
    register: 'casual',
    jp: {
      ruby: 'よかった',
      kana: 'よかった',
      romaji: 'Yokatta',
      tts: 'よかった',
    },
    meaning: {
      en: 'Thank goodness! / I am so glad!',
      es: '¡Qué bueno! / ¡Menos mal!',
    },
    usageNote: {
      en: 'Past form of いい ("good"), expressing heartfelt relief or happiness for yourself or someone else. Add ですね (よかったですね) to keep it warm and polite with elders or coworkers.',
      es: 'Pasado de いい ("bueno"); expresa alivio sincero o alegría por ti o por otra persona. Suma ですね (よかったですね) para hablar con cortesía a colegas o mayores.',
    },
    example: {
      speakerA: {
        ruby: 'なくしたスイカ、駅[えき]で 見[み]つかったよ！',
        kana: 'なくしたスイカ、えきで みつかったよ！',
        romaji: 'Nakushita Suika, eki de mitsukatta yo!',
        tts: 'なくしたスイカ、えきでみつかったよ',
      },
      speakerATr: {
        en: 'My lost Suica card turned up at the station!',
        es: '¡Apareció mi tarjeta Suica perdida en la estación!',
      },
      jp: {
        ruby: 'よかった！本当[ほんとう]に 安心[あんしん]したね。',
        kana: 'よかった！ほんとうに あんしんしたね。',
        romaji: 'Yokatta! Hontou ni anshin shita ne.',
        tts: 'よかった、ほんとうにあんしんしたね',
      },
      translation: {
        en: 'Thank goodness! What a relief!',
        es: '¡Qué bueno! ¡Qué alivio tan grande!',
      },
    },
  },
  {
    id: 'rx_sugoi',
    category: 'reactions',
    register: 'everyday',
    jp: {
      ruby: 'すごい',
      kana: 'すごい',
      romaji: 'Sugoi',
      tts: 'すごい',
    },
    meaning: {
      en: 'Amazing! / Incredible!',
      es: '¡Qué increíble! / ¡Genial!',
    },
    usageNote: {
      en: 'Everyday go-to praise for skills, sights, or stories. On its own it fits relaxed conversations; add ですね (すごいですね) with teachers, hosts, or people you just met.',
      es: 'Elogio cotidiano por excelencia para habilidades, paisajes o anécdotas. Sola funciona en charlas relajadas; añade ですね (すごいですね) con profesores o anfitriones.',
    },
    example: {
      speakerA: {
        ruby: 'この写真[しゃしん]、自分[じぶん]で 撮[と]ったんです。',
        kana: 'このしゃしん、じぶんで とったんです。',
        romaji: 'Kono shashin, jibun de totta n desu.',
        tts: 'このしゃしん、じぶんでとったんです',
      },
      speakerATr: {
        en: 'I took this photo myself.',
        es: 'Esta foto la tomé yo.',
      },
      jp: {
        ruby: 'すごい！プロみたいですね。',
        kana: 'すごい！プロみたいですね。',
        romaji: 'Sugoi! Puro mitai desu ne.',
        tts: 'すごい、プロみたいですね',
      },
      translation: {
        en: 'Amazing! It looks like a pro shot it!',
        es: '¡Qué increíble! Parece de un profesional.',
      },
    },
  },
  {
    id: 'rx_naruhodo_ne',
    category: 'reactions',
    register: 'casual',
    jp: {
      ruby: 'なるほどね',
      kana: 'なるほどね',
      romaji: 'Naruhodo ne',
      tts: 'なるほどね',
    },
    meaning: {
      en: 'Aha, I get it now',
      es: 'Claro, ahora entiendo',
    },
    usageNote: {
      en: 'Adding the friendly particle ね turns なるほど into a relaxed friend-to-friend "oh yeah, totally makes sense." Never use なるほどね with superiors—it sounds overly familiar.',
      es: 'Agregar la partícula cercana ね vuelve a なるほど un "claro, totalmente" entre amigos. Nunca uses なるほどね con superiores porque suena demasiado confianzudo.',
    },
    example: {
      speakerA: {
        ruby: '朝[あさ] コーヒーを 飲[の]むと、頭[あたま]が すっきりするんだ。',
        kana: 'あさ コーヒーを のむと、あたまが すっきりするんだ。',
        romaji: 'Asa koohii o nomu to, atama ga sukkiri suru n da.',
        tts: 'あさコーヒーをのむと、あたまがすっきりするんだ',
      },
      speakerATr: {
        en: 'Drinking coffee in the morning clears my head.',
        es: 'Tomar café a la mañana me despeja la cabeza.',
      },
      jp: {
        ruby: 'なるほどね、だから 毎日[まいにち] カフェに 寄[よ]るんだ。',
        kana: 'なるほどね、だから まいにち カフェに よるんだ。',
        romaji: 'Naruhodo ne, dakara mainichi kafe ni yoru n da.',
        tts: 'なるほどね、だからまいにちカフェによるんだ',
      },
      translation: {
        en: 'Aha, I get it—so that is why you stop by a café every day.',
        es: 'Claro, ahora entiendo: por eso pasas por la cafetería todos los días.',
      },
    },
  },
  {
    id: 'rx_oshii',
    category: 'reactions',
    register: 'casual',
    jp: {
      ruby: 'おしい',
      kana: 'おしい',
      romaji: 'Oshii',
      tts: 'おしい',
    },
    meaning: {
      en: 'So close! / What a shame!',
      es: '¡Casi! / ¡Qué lástima!',
    },
    usageNote: {
      en: 'Written 惜[お]しい in kanji, usually hiragana in speech. Perfect for sports, quizzes, games, or missing a train by seconds. Add ですね (おしいですね) for polite talk.',
      es: 'En kanji es 惜[お]しい, pero se suele escribir en hiragana. Ideal para deportes, juegos, trivias o perder el tren por segundos. Agrega ですね (おしいですね) en tono cortés.',
    },
    example: {
      speakerA: {
        ruby: 'あと 1点[いってん]で 合格[ごうかく]だったのに…',
        kana: 'あと いってんで ごうかくだったのに…',
        romaji: 'Ato itten de goukaku datta no ni...',
        tts: 'あといってんでごうかくだったのに',
      },
      speakerATr: {
        en: 'I was just one point away from passing...',
        es: 'Me faltó solo un punto para aprobar...',
      },
      jp: {
        ruby: 'おしい！次[つぎ]は 絶対[ぜったい] いけるよ！',
        kana: 'おしい！つぎは ぜったい いけるよ！',
        romaji: 'Oshii! Tsugi wa zettai ikeru yo!',
        tts: 'おしい、つぎはぜったいいけるよ',
      },
      translation: {
        en: 'So close! You will definitely nail it next time!',
        es: '¡Casi! ¡La próxima vez seguro lo logras!',
      },
    },
  },
  {
    id: 'rx_sasuga',
    category: 'reactions',
    register: 'everyday',
    jp: {
      ruby: 'さすが',
      kana: 'さすが',
      romaji: 'Sasuga',
      tts: 'さすが',
    },
    meaning: {
      en: 'As expected of you! / Classic you!',
      es: '¡Como era de esperar de ti! / Se nota tu nivel',
    },
    usageNote: {
      en: 'High praise meaning someone lived up to their reputation or skill. Pair with ですね (さすがですね) to compliment colleagues, mentors, or hosts warmly and politely.',
      es: 'Gran elogio que reconoce el talento o la reputación de alguien ("no esperaba menos"). Con ですね (さすがですね) halagas con elegancia a colegas, mentores o anfitriones.',
    },
    example: {
      speakerA: {
        ruby: '料理[りょうり]、30分[さんじゅっぷん]で 全部[ぜんぶ] 作[つく]りましたよ。',
        kana: 'りょうり、さんじゅっぷんで ぜんぶ つくりましたよ。',
        romaji: 'Ryouri, sanjuppun de zenbu tsukurimashita yo.',
        tts: 'りょうり、さんじゅっぷんでぜんぶつくりましたよ',
      },
      speakerATr: {
        en: 'I cooked the whole meal in thirty minutes.',
        es: 'Preparé toda la comida en treinta minutos.',
      },
      jp: {
        ruby: 'さすがですね！すごく おいしそうです。',
        kana: 'さすがですね！すごく おいしそうです。',
        romaji: 'Sasuga desu ne! Sugoku oishisou desu.',
        tts: 'さすがですね、すごくおいしそうです',
      },
      translation: {
        en: 'As expected of you! It looks delicious.',
        es: '¡Como era de esperar de ti! Tiene una pinta increíble.',
      },
    },
  },

  // =========================================================================
  // 2. CONVERSATIONAL CONNECTORS (15)
  // =========================================================================
  {
    id: 'cn_sorekara',
    category: 'connectors',
    register: 'everyday',
    jp: {
      ruby: 'それから',
      kana: 'それから',
      romaji: 'Sorekara',
      tts: 'それから',
    },
    meaning: {
      en: 'And then / Also',
      es: 'Y después / Además',
    },
    usageNote: {
      en: 'Links events in chronological order ("first A, and then B") or adds another item to a list. Sounds crisp and natural in both polite です・ます speech and casual chats.',
      es: 'Conecta acciones en orden temporal ("primero A y después B") o suma un elemento más a una lista. Suena natural tanto en japonés cortés (です・ます) como en charlas informales.',
    },
    example: {
      speakerA: {
        ruby: '日曜日[にちようび]は 何[なに]を しましたか。',
        kana: 'にちようびは なにを しましたか。',
        romaji: 'Nichiyoubi wa nani o shimashita ka.',
        tts: 'にちようびはなにをしましたか',
      },
      speakerATr: {
        en: 'What did you do on Sunday?',
        es: '¿Qué hiciste el domingo?',
      },
      jp: {
        ruby: '図書館[としょかん]で 勉強[べんきょう]しました。それから、買[か]い物[もの]に 行[い]きました。',
        kana: 'としょかんで べんきょうしました。それから、かいものに いきました。',
        romaji: 'Toshokan de benkyou shimashita. Sorekara, kaimono ni ikimashita.',
        tts: 'としょかんでべんきょうしました、それからかいものにいきました',
      },
      translation: {
        en: 'I studied at the library. And then I went shopping.',
        es: 'Estudié en la biblioteca. Y después fui de compras.',
      },
    },
  },
  {
    id: 'cn_kedo',
    category: 'connectors',
    register: 'everyday',
    jp: {
      ruby: 'けど',
      kana: 'けど',
      romaji: 'kedo',
      tts: 'けど',
    },
    meaning: {
      en: 'But / Although (conversational)',
      es: 'Pero / Aunque',
    },
    usageNote: {
      en: 'Attaches to the end of a clause (高[たか]いけど, 行[い]きますけど) to mean "but" or soften a statement by trailing off. Much more natural in spoken Japanese than textbook が.',
      es: 'Se pega al final de una cláusula (高[たか]いけど, 行[い]きますけど) para decir "pero" o suavizar una frase dejándola abierta. En el habla real suena mucho más natural que が.',
    },
    example: {
      speakerA: {
        ruby: '新[あたら]しい ラーメン屋[や]、どうだった？',
        kana: 'あたらしい ラーメンや、どうだった？',
        romaji: 'Atarashii raamen-ya, dou datta?',
        tts: 'あたらしいラーメンや、どうだった？',
      },
      speakerATr: {
        en: 'How was the new ramen shop?',
        es: '¿Qué tal estuvo el nuevo local de ramen?',
      },
      jp: {
        ruby: 'ちょっと 並[なら]んだけど、すごく おいしかったよ！',
        kana: 'ちょっと ならんだけど、すごく おいしかったよ！',
        romaji: 'Chotto naranda kedo, sugoku oishikatta yo!',
        tts: 'ちょっとならんだけど、すごくおいしかったよ',
      },
      translation: {
        en: 'I waited in line a bit, but it was super delicious!',
        es: 'Hice un poco de fila, pero estuvo riquísimo.',
      },
    },
  },
  {
    id: 'cn_dakedo',
    category: 'connectors',
    register: 'casual',
    jp: {
      ruby: 'だけど',
      kana: 'だけど',
      romaji: 'Dakedo',
      tts: 'だけど',
    },
    meaning: {
      en: 'But / However (casual)',
      es: 'Pero / Sin embargo',
    },
    usageNote: {
      en: 'Starts a contrasting sentence in friendly conversation. Because it begins with casual だ, switch to ですが or でも when speaking politely with teachers, bosses, or clients.',
      es: 'Inicia una idea opuesta en charlas con amigos. Como lleva la forma casual だ, cámbialo por ですが o でも cuando hables de manera formal con profesores, jefes o clientes.',
    },
    example: {
      speakerA: {
        ruby: '北海道[ほっかいどう]の 冬[ふゆ]、すごく 寒[さむ]いんでしょう？',
        kana: 'ほっかいどうの ふゆ、すごく さむいんでしょう？',
        romaji: 'Hokkaidou no fuyu, sugoku samui n deshou?',
        tts: 'ほっかいどうのふゆ、すごくさむいんでしょう？',
      },
      speakerATr: {
        en: 'Winter in Hokkaido is freezing cold, right?',
        es: 'El invierno en Hokkaido es helado, ¿no?',
      },
      jp: {
        ruby: 'うん。だけど、雪[ゆき]が きれいで 最高[さいこう]だよ！',
        kana: 'うん。だけど、ゆきが きれいで さいこうだよ！',
        romaji: 'Un. Dakedo, yuki ga kirei de saikou da yo!',
        tts: 'うん、だけどゆきがきれいでさいこうだよ',
      },
      translation: {
        en: 'Yeah. But the snow is gorgeous and it is awesome!',
        es: 'Sí. Pero la nieve es preciosa y la pasas genial.',
      },
    },
  },
  {
    id: 'cn_teka',
    category: 'connectors',
    register: 'casual',
    jp: {
      ruby: 'てか',
      kana: 'てか',
      romaji: 'Teka',
      tts: 'てか',
    },
    meaning: {
      en: 'I mean / Speaking of which',
      es: 'O sea / Hablando de eso',
    },
    usageNote: {
      en: 'Ultra-casual contraction of っていうか, heard constantly among friends. Great for suddenly switching topics or blurting out your real thought—strictly for friends, never at work!',
      es: 'Contracción muy coloquial de っていうか, omnipresente entre amigos. Sirve para cambiar de tema de golpe o decir lo que realmente pensabas; úsala solo con amigos, nunca en el trabajo.',
    },
    example: {
      speakerA: {
        ruby: 'このカフェの ラテ、すごく おいしいね！',
        kana: 'このカフェの ラテ、すごく おいしいね！',
        romaji: 'Kono kafe no rate, sugoku oishii ne!',
        tts: 'このカフェのラテ、すごくおいしいね',
      },
      speakerATr: {
        en: 'The latte at this café is so good!',
        es: '¡El latte de esta cafetería está buenísimo!',
      },
      jp: {
        ruby: 'てか、今日[きょう] めちゃくちゃ 寒[さむ]くない？',
        kana: 'てか、きょう めちゃくちゃ さむくない？',
        romaji: 'Teka, kyou mechakucha samukunai?',
        tts: 'てか、きょうめちゃくちゃさむくない？',
      },
      translation: {
        en: 'Wait—speaking of which, isn’t it freezing today?',
        es: 'O sea, hablando de eso, ¿no hace un frío tremendo hoy?',
      },
    },
  },
  {
    id: 'cn_teiuka',
    category: 'connectors',
    register: 'casual',
    jp: {
      ruby: 'ていうか',
      kana: 'ていうか',
      romaji: 'Teiuka',
      tts: 'ていうか',
    },
    meaning: {
      en: 'Or rather / Actually, I mean',
      es: 'Más bien / O sea',
    },
    usageNote: {
      en: 'Casual spoken phrase (often pronounced っていうか) to reword something more accurately or gently push back. Stick to close peers; use というか or 実[じつ]は in polite situations.',
      es: 'Expresión oral informal (muchas veces suena っていうか) para reformular algo con más precisión o matizar una idea. Úsala solo con amigos cercanos; en tono amable usa というか o 実[じつ]は.',
    },
    example: {
      speakerA: {
        ruby: '最近[さいきん]、忙[いそが]しい？',
        kana: 'さいきん、いそがしい？',
        romaji: 'Saikin, isogashii?',
        tts: 'さいきん、いそがしい？',
      },
      speakerATr: {
        en: 'Have you been busy lately?',
        es: '¿Has estado ocupado últimamente?',
      },
      jp: {
        ruby: 'うーん、忙[いそが]しい。ていうか、寝[ね]る 時間[じかん]が ないよ。',
        kana: 'うーん、いそがしい。ていうか、ねる じかんが ないよ。',
        romaji: 'Uun, isogashii. Teiuka, neru jikan ga nai yo.',
        tts: 'うーん、いそがしい、ていうかねるじかんがないよ',
      },
      translation: {
        en: 'Yeah, busy. Or rather, I barely have time to sleep.',
        es: 'Sí, ocupado. Más bien, casi no tengo tiempo ni para dormir.',
      },
    },
  },
  {
    id: 'cn_tokorode',
    category: 'connectors',
    register: 'formal',
    jp: {
      ruby: 'ところで',
      kana: 'ところで',
      romaji: 'Tokoro de',
      tts: 'ところで',
    },
    meaning: {
      en: 'By the way / Changing topics',
      es: 'A propósito / Cambiando de tema',
    },
    usageNote: {
      en: 'Clean, respectful topic-shifter that smoothly signals a brand-new subject in polite or formal conversations—unlike casual てか. Pairs naturally with です・ます questions.',
      es: 'Conector limpio y respetuoso para abrir un tema completamente nuevo en conversaciones educadas o formales, a diferencia del informal てか. Combina perfecto con preguntas en です・ます.',
    },
    example: {
      speakerA: {
        ruby: '会議[かいぎ]の 準備[じゅんび]は これで 終[お]わりですね。',
        kana: 'かいぎの じゅんびは これで おわりですね。',
        romaji: 'Kaigi no junbi wa kore de owari desu ne.',
        tts: 'かいぎのじゅんびはこれでおわりですね',
      },
      speakerATr: {
        en: 'That wraps up the prep for the meeting.',
        es: 'Con esto terminamos de preparar la reunión.',
      },
      jp: {
        ruby: 'ところで、週末[しゅうまつ]は どこか 行[い]かれますか。',
        kana: 'ところで、しゅうまつは どこか いかれますか。',
        romaji: 'Tokoro de, shuumatsu wa dokoka ikaremasu ka.',
        tts: 'ところで、しゅうまつはどこかいかれますか',
      },
      translation: {
        en: 'By the way, are you going anywhere this weekend?',
        es: 'A propósito, ¿piensas ir a algún lado este fin de semana?',
      },
    },
  },
  {
    id: 'cn_chinamini',
    category: 'connectors',
    register: 'everyday',
    jp: {
      ruby: 'ちなみに',
      kana: 'ちなみに',
      romaji: 'Chinami ni',
      tts: 'ちなみに',
    },
    meaning: {
      en: 'Incidentally / By the way (bonus info)',
      es: 'Por cierto / Como dato extra',
    },
    usageNote: {
      en: 'Unlike ところで (which switches to a new topic), ちなみに adds a helpful side detail still connected to what you were just talking about. Natural in both polite and casual talk.',
      es: 'A diferencia de ところで (que cambia de tema), ちなみに agrega un dato útil todavía ligado a lo que venían hablando. Queda natural tanto en tono formal como cotidiano.',
    },
    example: {
      speakerA: {
        ruby: 'あの居酒屋[いざかや]、料理[りょうり]が おいしいですよね。',
        kana: 'あのいざかや、りょうりが おいしいですよね。',
        romaji: 'Ano izakaya, ryouri ga oishii desu yo ne.',
        tts: 'あのいざかや、りょうりがおいしいですよね',
      },
      speakerATr: {
        en: 'The food at that izakaya is really good, right?',
        es: 'La comida de esa izakaya es riquísima, ¿verdad?',
      },
      jp: {
        ruby: 'ちなみに、駅[えき]から 歩[ある]いて 2分[にふん]なんです。',
        kana: 'ちなみに、えきから あるいて にふんなんです。',
        romaji: 'Chinami ni, eki kara aruite nifun na n desu.',
        tts: 'ちなみに、えきからあるいてにふんなんです',
      },
      translation: {
        en: 'By the way, it is only a two-minute walk from the station.',
        es: 'Por cierto, queda a solo dos minutos a pie de la estación.',
      },
    },
  },
  {
    id: 'cn_dakara',
    category: 'connectors',
    register: 'casual',
    jp: {
      ruby: 'だから',
      kana: 'だから',
      romaji: 'Dakara',
      tts: 'だから',
    },
    meaning: {
      en: 'So / That is why',
      es: 'Por eso / Así que',
    },
    usageNote: {
      en: 'Connects cause to result ("A happened, so B"). Because it contains casual だ, it can sound blunt to superiors—use ですから in formal conversations.',
      es: 'Une causa y consecuencia ("pasó A, por eso B"). Como lleva la forma casual だ, puede sonar seco con superiores: en situaciones formales cámbialo por ですから.',
    },
    example: {
      speakerA: {
        ruby: 'どうして 大[おお]きい 傘[かさ]を 持[も]ってるの？',
        kana: 'どうして おおきい かさを もってるの？',
        romaji: 'Doushite ookii kasa o motteru no?',
        tts: 'どうしておおきいかさをもってるの？',
      },
      speakerATr: {
        en: 'Why are you carrying such a big umbrella?',
        es: '¿Por qué traes un paraguas tan grande?',
      },
      jp: {
        ruby: '夜[よる]から 雨[あめ]なんだって。だから、持[も]ってきたんだ。',
        kana: 'よるから あめなんだって。だから、もってきたんだ。',
        romaji: 'Yoru kara ame na n datte. Dakara, motte kita n da.',
        tts: 'よるからあめなんだって、だからもってきたんだ',
      },
      translation: {
        en: 'They say it will rain tonight. So I brought it along.',
        es: 'Dicen que llueve a la noche. Por eso lo traje.',
      },
    },
  },
  {
    id: 'cn_sorede',
    category: 'connectors',
    register: 'everyday',
    jp: {
      ruby: 'それで',
      kana: 'それで',
      romaji: 'Sore de',
      tts: 'それで',
    },
    meaning: {
      en: 'And so / Because of that',
      es: 'Y entonces / Por eso',
    },
    usageNote: {
      en: 'Smoothly links a situation to its natural consequence without sounding pushy like だから. Also great on its own with rising tone (それで？) to ask "And then what happened?"',
      es: 'Conecta una situación con su resultado natural de forma más suave que だから. También sirve sola con entonación de pregunta (それで？) para decir "¿Y entonces qué pasó?"',
    },
    example: {
      speakerA: {
        ruby: '電車[でんしゃ]が 止[と]まって、大変[たいへん]だったんですよ。',
        kana: 'でんしゃが とまって、たいへんだったんですよ。',
        romaji: 'Densha ga tomatte, taihen datta n desu yo.',
        tts: 'でんしゃがとまって、たいへんだったんですよ',
      },
      speakerATr: {
        en: 'The train stopped and it was such a hassle.',
        es: 'Se detuvo el tren y fue todo un lío.',
      },
      jp: {
        ruby: 'それで、どうやって 帰[かえ]ったんですか。',
        kana: 'それで、どうやって かえったんですか。',
        romaji: 'Sore de, dou yatte kaetta n desu ka.',
        tts: 'それで、どうやってかえったんですか',
      },
      translation: {
        en: 'And so, how did you end up getting home?',
        es: '¿Y entonces cómo lograste volver a casa?',
      },
    },
  },
  {
    id: 'cn_demo',
    category: 'connectors',
    register: 'everyday',
    jp: {
      ruby: 'でも',
      kana: 'でも',
      romaji: 'Demo',
      tts: 'でも',
    },
    meaning: {
      en: 'But / Even so',
      es: 'Pero / Sin embargo',
    },
    usageNote: {
      en: 'The everyday workhorse for starting a contrasting sentence in spoken Japanese. Friendly and polite enough for daily life; in very formal business presentations use しかし or ですが.',
      es: 'El conector de contraste más usado al empezar una frase en el japonés hablado. Sirve tanto en el trato cotidiano como amable; en presentaciones muy formales usa しかし o ですが.',
    },
    example: {
      speakerA: {
        ruby: '日本語[にほんご]の 敬語[けいご]は 難[むずか]しいですね。',
        kana: 'にほんごの けいごは むずかしいですね。',
        romaji: 'Nihongo no keigo wa muzukashii desu ne.',
        tts: 'にほんごのけいごはむずかしいですね',
      },
      speakerATr: {
        en: 'Japanese honorifics are tough, aren’t they?',
        es: 'El lenguaje honorífico en japonés es difícil, ¿no?',
      },
      jp: {
        ruby: 'でも、使[つか]えると すごく かっこいいですよ！',
        kana: 'でも、つかえると すごく かっこいいですよ！',
        romaji: 'Demo, tsukaeru to sugoku kakkoii desu yo!',
        tts: 'でも、つかえるとすごくかっこいいですよ',
      },
      translation: {
        en: 'But once you can use it, it sounds super cool!',
        es: '¡Pero cuando logras usarlo suena genial!',
      },
    },
  },
  {
    id: 'cn_soreni',
    category: 'connectors',
    register: 'everyday',
    jp: {
      ruby: 'それに',
      kana: 'それに',
      romaji: 'Sore ni',
      tts: 'それに',
    },
    meaning: {
      en: 'Besides / On top of that',
      es: 'Y encima / Además',
    },
    usageNote: {
      en: 'Stacks an extra reason pointing in the SAME direction—good + good, or bad + bad ("it is quiet, and besides, rent is cheap"). Never use it for contrasts.',
      es: 'Suma un motivo adicional que va en la MISMA dirección: bueno + bueno, o malo + malo ("es tranquilo y además el alquiler es barato"). No se usa para contrastes.',
    },
    example: {
      speakerA: {
        ruby: 'どうして この町[まち]が 好[す]きなんですか。',
        kana: 'どうして このまちが すきなんですか。',
        romaji: 'Doushite kono machi ga suki na n desu ka.',
        tts: 'どうしてこのまちがすきなんですか',
      },
      speakerATr: {
        en: 'Why do you like this neighborhood so much?',
        es: '¿Por qué te gusta tanto este barrio?',
      },
      jp: {
        ruby: '静[しず]かですし、それに 公園[こうえん]も 近[ちか]いんです。',
        kana: 'しずかですし、それに こうえんも ちかいんです。',
        romaji: 'Shizuka desu shi, sore ni kouen mo chikai n desu.',
        tts: 'しずかですし、それにこうえんもちかいんです',
      },
      translation: {
        en: 'It is quiet, and on top of that, the park is right nearby.',
        es: 'Es tranquilo y además el parque queda muy cerca.',
      },
    },
  },
  {
    id: 'cn_tsumari',
    category: 'connectors',
    register: 'formal',
    jp: {
      ruby: 'つまり',
      kana: 'つまり',
      romaji: 'Tsumari',
      tts: 'つまり',
    },
    meaning: {
      en: 'In short / That is to say',
      es: 'En resumen / Es decir',
    },
    usageNote: {
      en: 'Articulate connector for distilling a longer explanation into one clear takeaway. Great for confirming directions, workplace instructions, or class grammar points.',
      es: 'Conector claro y preciso para resumir una explicación larga en una idea concreta. Excelente para confirmar indicaciones, pautas de trabajo o reglas en clase.',
    },
    example: {
      speakerA: {
        ruby: '渋谷[しぶや]で 乗[の]り換[か]えて、次[つぎ]の 駅[えき]で 降[お]ります。',
        kana: 'しぶやで のりかえて、つぎの えきで おります。',
        romaji: 'Shibuya de norikaete, tsugi no eki de orimasu.',
        tts: 'しぶやでのりかえて、つぎのえきでおります',
      },
      speakerATr: {
        en: 'Transfer at Shibuya, then get off at the very next stop.',
        es: 'Haz combinación en Shibuya y baja en la siguiente estación.',
      },
      jp: {
        ruby: 'つまり、渋谷[しぶや]から ひと駅[えき]ですね。',
        kana: 'つまり、しぶやから ひとえきですね。',
        romaji: 'Tsumari, Shibuya kara hito-eki desu ne.',
        tts: 'つまり、しぶやからひとえきですね',
      },
      translation: {
        en: 'In short, it is just one stop past Shibuya, right?',
        es: 'En resumen, es solo una estación después de Shibuya, ¿no?',
      },
    },
  },
  {
    id: 'cn_jaa',
    category: 'connectors',
    register: 'casual',
    jp: {
      ruby: 'じゃあ',
      kana: 'じゃあ',
      romaji: 'Jaa',
      tts: 'じゃあ',
    },
    meaning: {
      en: 'Well then / Alright',
      es: 'Bueno, entonces',
    },
    usageNote: {
      en: 'Spoken contraction of では. Used to propose the next step or say goodbye with friends (じゃあ、またね！). In formal meetings or speeches, keep the full では.',
      es: 'Contracción hablada de では. Sirve para proponer el siguiente paso o despedirse entre amigos (じゃあ、またね！). En reuniones o situaciones formales usa では.',
    },
    example: {
      speakerA: {
        ruby: '今日[きょう]の 漢字[かんじ]、全部[ぜんぶ] 終[お]わったね！',
        kana: 'きょうの かんじ、ぜんぶ おわったね！',
        romaji: 'Kyou no kanji, zenbu owatta ne!',
        tts: 'きょうのかんじ、ぜんぶおわったね',
      },
      speakerATr: {
        en: 'We finished all of today’s kanji!',
        es: '¡Terminamos todos los kanji de hoy!',
      },
      jp: {
        ruby: 'じゃあ、ラーメン 食[た]べに 行[い]こうか！',
        kana: 'じゃあ、ラーメン たべに いこうか！',
        romaji: 'Jaa, raamen tabe ni ikou ka!',
        tts: 'じゃあ、ラーメンたべにいこうか',
      },
      translation: {
        en: 'Well then, shall we go grab some ramen?',
        es: 'Bueno, entonces ¿vamos a comer ramen?',
      },
    },
  },
  {
    id: 'cn_toriaezu',
    category: 'connectors',
    register: 'everyday',
    jp: {
      ruby: 'とりあえず',
      kana: 'とりあえず',
      romaji: 'Toriaezu',
      tts: 'とりあえず',
    },
    meaning: {
      en: 'For now / First of all',
      es: 'Por ahora / Para empezar',
    },
    usageNote: {
      en: 'Iconic everyday expression for picking step one before deciding everything else—famously heard in izakayas as とりあえずビール ("beer to start!"). Avoid using it to sound half-hearted in formal promises.',
      es: 'Expresión cotidiana icónica para resolver el primer paso antes de decidir el resto; famosa en las izakayas como とりあえずビール ("para empezar, cerveza"). Evítala en compromisos muy formales.',
    },
    example: {
      speakerA: {
        ruby: 'ご注文[ちゅうもん]は お決[き]まりですか。',
        kana: 'ごちゅうもんは おきまりですか。',
        romaji: 'Gochuumon wa okimari desu ka.',
        tts: 'ごちゅうもんはおきまりですか',
      },
      speakerATr: {
        en: 'Are you ready to order?',
        es: '¿Ya decidieron qué van a pedir?',
      },
      jp: {
        ruby: 'とりあえず、ウーロン茶[ちゃ]を ふたつ お願[ねが]いします。',
        kana: 'とりあえず、ウーロンちゃを ふたつ おねがいします。',
        romaji: 'Toriaezu, uuroncha o futatsu onegaishimasu.',
        tts: 'とりあえず、ウーロンちゃをふたつおねがいします',
      },
      translation: {
        en: 'For now, two oolong teas please.',
        es: 'Para empezar, dos tés oolong, por favor.',
      },
    },
  },
  {
    id: 'cn_maa',
    category: 'connectors',
    register: 'casual',
    jp: {
      ruby: 'まあ',
      kana: 'まあ',
      romaji: 'Maa',
      tts: 'まあ',
    },
    meaning: {
      en: 'Well / Sort of / I guess',
      es: 'Bueno / Más o menos',
    },
    usageNote: {
      en: 'Softens an opinion, hedges a modest answer, or wraps up a small setback ("well, it turned out fine"). Natural in relaxed chats; try not to overuse it in formal interviews.',
      es: 'Suaviza una opinión, aporta modestia o cierra un pequeño contratiempo ("bueno, al final salió bien"). Muy natural en charlas distendidas; evita repetirla en entrevistas formales.',
    },
    example: {
      speakerA: {
        ruby: '新[あたら]しい バイト、慣[な]れた？',
        kana: 'あたらしい バイト、なれた？',
        romaji: 'Atarashii baito, nareta?',
        tts: 'あたらしいバイト、なれた？',
      },
      speakerATr: {
        en: 'Have you gotten used to your new part-time job?',
        es: '¿Ya te acostumbraste a tu nuevo trabajo de medio tiempo?',
      },
      jp: {
        ruby: 'まあ、まだ 緊張[きんちょう]するけど 楽[たの]しいよ。',
        kana: 'まあ、まだ きんちょうするけど たのしいよ。',
        romaji: 'Maa, mada kinchou suru kedo tanoshii yo.',
        tts: 'まあ、まだきんちょうするけどたのしいよ',
      },
      translation: {
        en: 'Well, I still get nervous, but it is fun.',
        es: 'Bueno, todavía me pongo un poco nervioso, pero está bueno.',
      },
    },
  },

  // =========================================================================
  // 3. TRADITIONAL, SEASONAL & DAILY RITUAL EXPRESSIONS (15)
  // =========================================================================
  {
    id: 'tr_merii_kurisumasu',
    category: 'traditions',
    register: 'everyday',
    jp: {
      ruby: 'メリークリスマス',
      kana: 'メリークリスマス',
      romaji: 'Merii Kurisumasu',
      tts: 'メリークリスマス',
    },
    meaning: {
      en: 'Merry Christmas!',
      es: '¡Feliz Navidad!',
    },
    usageNote: {
      en: 'In Japan, Dec 24 (クリスマスイブ) is celebrated with winter lights, strawberry shortcake (クリスマスケーキ), and cozy friend or couple outings—while family reunions happen at New Year (お正月[しょうがつ]).',
      es: 'En Japón, el 24 de diciembre (クリスマスイブ) se celebra con luces de invierno, torta de frutilla (クリスマスケーキ) y salidas con amigos o en pareja; las reuniones familiares quedan para Año Nuevo (お正月[しょうがつ]).',
    },
    example: {
      speakerA: {
        ruby: 'メリークリスマス！ケーキ、買[か]ってきましたよ。',
        kana: 'メリークリスマス！ケーキ、かってきましたよ。',
        romaji: 'Merii Kurisumasu! Keeki, katte kimashita yo.',
        tts: 'メリークリスマス、ケーキかってきましたよ',
      },
      speakerATr: {
        en: 'Merry Christmas! I brought a cake!',
        es: '¡Feliz Navidad! ¡Traje una torta!',
      },
      jp: {
        ruby: 'メリークリスマス！わあ、おいしそう！',
        kana: 'メリークリスマス！わあ、おいしそう！',
        romaji: 'Merii Kurisumasu! Waa, oishisou!',
        tts: 'メリークリスマス、わあおいしそう',
      },
      translation: {
        en: 'Merry Christmas! Whoa, it looks delicious!',
        es: '¡Feliz Navidad! ¡Uy, qué rica se ve!',
      },
    },
  },
  {
    id: 'tr_yoi_otoshi_o',
    category: 'traditions',
    register: 'formal',
    jp: {
      ruby: '良[よ]いお年[とし]を',
      kana: 'よいおとしを',
      romaji: 'Yoi otoshi o',
      tts: 'よいおとしを',
    },
    meaning: {
      en: 'Have a happy new year! (before Jan 1)',
      es: '¡Feliz fin de año! (antes del 1 de enero)',
    },
    usageNote: {
      en: 'Short for 良[よ]いお年[とし]をお迎[むか]えください. Key timing rule: say this in late December when parting for the last time that year—NEVER after midnight on Jan 1!',
      es: 'Forma abreviada de 良[よ]いお年[とし]をお迎[むか]えください. Regla clave de fecha: se dice a fines de diciembre al despedirse por última vez en el año, NUNCA después del 1 de enero.',
    },
    example: {
      speakerA: {
        ruby: '今年[ことし]も ありがとう。また 来年[らいねん] 会[あ]いましょう！',
        kana: 'ことしも ありがとう。また らいねん あいましょう！',
        romaji: 'Kotoshi mo arigatou. Mata rainen aimashou!',
        tts: 'ことしもありがとう、またらいねんあいましょう',
      },
      speakerATr: {
        en: 'Thank you for this year too. Let us meet again next year!',
        es: 'Gracias por todo este año. ¡Nos vemos el año que viene!',
      },
      jp: {
        ruby: '良[よ]いお年[とし]を！お元気[げんき]で。',
        kana: 'よいおとしを！おげんきで。',
        romaji: 'Yoi otoshi o! Ogenki de.',
        tts: 'よいおとしを、おげんきで',
      },
      translation: {
        en: 'Have a wonderful New Year! Take care.',
        es: '¡Que termines muy bien el año! Cuídate mucho.',
      },
    },
  },
  {
    id: 'tr_akemashite',
    category: 'traditions',
    register: 'formal',
    jp: {
      ruby: 'あけましておめでとうございます',
      kana: 'あけましておめでとうございます',
      romaji: 'Akemashite omedetou gozaimasu',
      tts: 'あけましておめでとうございます',
    },
    meaning: {
      en: 'Happy New Year! (from Jan 1 onward)',
      es: '¡Feliz Año Nuevo! (a partir del 1 de enero)',
    },
    usageNote: {
      en: 'Used ONLY after the new year begins (Jan 1 to around Jan 7), usually paired with 今年[ことし]もよろしくお願[ねが]いします. Close friends often text the slang version あけおめ！',
      es: 'Se dice SOLO cuando ya empezó el año nuevo (del 1 al 7 de enero aprox.), casi siempre seguida de 今年[ことし]もよろしくお願[ねが]いします. Entre amigos cercanos se abrevia como あけおめ！',
    },
    example: {
      speakerA: {
        ruby: 'あけましておめでとうございます！',
        kana: 'あけましておめでとうございます！',
        romaji: 'Akemashite omedetou gozaimasu!',
        tts: 'あけましておめでとうございます',
      },
      speakerATr: {
        en: 'Happy New Year!',
        es: '¡Feliz Año Nuevo!',
      },
      jp: {
        ruby: 'あけましておめでとうございます！今年[ことし]も よろしくお願[ねが]いします。',
        kana: 'あけましておめでとうございます！ことしも よろしくおねがいします。',
        romaji: 'Akemashite omedetou gozaimasu! Kotoshi mo yoroshiku onegaishimasu.',
        tts: 'あけましておめでとうございます、ことしもよろしくおねがいします',
      },
      translation: {
        en: 'Happy New Year! Wishing us another great year together.',
        es: '¡Feliz Año Nuevo! Cuento contigo este año también.',
      },
    },
  },
  {
    id: 'tr_otsukaresama',
    category: 'traditions',
    register: 'formal',
    jp: {
      ruby: 'おつかれさまです',
      kana: 'おつかれさまです',
      romaji: 'Otsukaresama desu',
      tts: 'おつかれさまです',
    },
    meaning: {
      en: 'Good work today! / Thanks for your effort',
      es: '¡Buen trabajo! / Gracias por el esfuerzo',
    },
    usageNote: {
      en: 'Heart of Japanese team culture—said when passing coworkers, finishing a class or shift, or ending a meeting (おつかれさまでした). Among close friends, おつかれ！ feels warm.',
      es: 'Clave de la cultura laboral y grupal en Japón: se dice al cruzarse con colegas, terminar una clase o cerrar una reunión (おつかれさまでした). Entre amigos, basta un cálido おつかれ！',
    },
    example: {
      speakerA: {
        ruby: '今日[きょう]の 発表[はっぴょう]、無事[ぶじ]に 終[お]わりましたね。',
        kana: 'きょうの はっぴょう、ぶじに おわりましたね。',
        romaji: 'Kyou no happyou, buji ni owarimashita ne.',
        tts: 'きょうのはっぴょう、ぶじにおわりましたね',
      },
      speakerATr: {
        en: 'Today’s presentation wrapped up smoothly!',
        es: 'La presentación de hoy salió sin contratiempos.',
      },
      jp: {
        ruby: 'おつかれさまです！とても いい 発表[はっぴょう]でしたね。',
        kana: 'おつかれさまです！とても いい はっぴょうでしたね。',
        romaji: 'Otsukaresama desu! Totemo ii happyou deshita ne.',
        tts: 'おつかれさまです、とてもいいはっぴょうでしたね',
      },
      translation: {
        en: 'Great work! That was a wonderful presentation.',
        es: '¡Buen trabajo! Fue una presentación excelente.',
      },
    },
  },
  {
    id: 'tr_itadakimasu',
    category: 'traditions',
    register: 'everyday',
    jp: {
      ruby: 'いただきます',
      kana: 'いただきます',
      romaji: 'Itadakimasu',
      tts: 'いただきます',
    },
    meaning: {
      en: 'Thank you for the meal (before eating)',
      es: '¡A comer! / Gracias por la comida (antes)',
    },
    usageNote: {
      en: 'Literally "I humbly receive." Clasp your hands lightly (手[て]を合[あ]わせる) before the first bite to thank the cook, farmers, and ingredients—even when eating solo!',
      es: 'Literalmente "recibo humildemente". Junta brevemente las palmas (手[て]を合[あ]わせる) antes del primer bocado para agradecer a quien cocinó y a los ingredientes, incluso cuando comes solo.',
    },
    example: {
      speakerA: {
        ruby: 'さあ、熱[あつ]いうちに どうぞ！',
        kana: 'さあ、あついうちに どうぞ！',
        romaji: 'Saa, atsui uchi ni douzo!',
        tts: 'さあ、あついうちにどうぞ',
      },
      speakerATr: {
        en: 'Go ahead while it is still piping hot!',
        es: '¡Adelante, aprovecha mientras está bien caliente!',
      },
      jp: {
        ruby: 'いただきます！とても おいしそうですね。',
        kana: 'いただきます！とても おいしそうですね。',
        romaji: 'Itadakimasu! Totemo oishisou desu ne.',
        tts: 'いただきます、とてもおいしそうですね',
      },
      translation: {
        en: 'Thank you for the meal! It looks delicious.',
        es: '¡Gracias por la comida! Se ve riquísimo.',
      },
    },
  },
  {
    id: 'tr_gochisousama',
    category: 'traditions',
    register: 'everyday',
    jp: {
      ruby: 'ごちそうさまでした',
      kana: 'ごちそうさまでした',
      romaji: 'Gochisousama deshita',
      tts: 'ごちそうさまでした',
    },
    meaning: {
      en: 'Thank you for the delicious meal (after eating)',
      es: 'Gracias por la comida (al terminar)',
    },
    usageNote: {
      en: 'Said right after finishing your meal—at a host’s table AND as you walk out of a ramen shop or café to thank the kitchen! With family, ごちそうさま is natural.',
      es: 'Se dice apenas terminas de comer, tanto en casa de alguien como al salir de un local de ramen o cafetería para agradecer a la cocina. En familia se usa mucho ごちそうさま.',
    },
    example: {
      speakerA: {
        ruby: 'ありがとうございました！また どうぞ！',
        kana: 'ありがとうございました！また どうぞ！',
        romaji: 'Arigatou gozaimashita! Mata douzo!',
        tts: 'ありがとうございました、またどうぞ',
      },
      speakerATr: {
        en: 'Thank you very much! Please come again!',
        es: '¡Muchas gracias! ¡Vuelve pronto!',
      },
      jp: {
        ruby: 'ごちそうさまでした！とても おいしかったです。',
        kana: 'ごちそうさまでした！とても おいしかったです。',
        romaji: 'Gochisousama deshita! Totemo oishikatta desu.',
        tts: 'ごちそうさまでした、とてもおいしかったです',
      },
      translation: {
        en: 'Thank you for the meal! It was so delicious.',
        es: '¡Gracias por la comida! Estuvo riquísimo.',
      },
    },
  },
  {
    id: 'tr_ittekimasu',
    category: 'traditions',
    register: 'everyday',
    jp: {
      ruby: 'いってきます',
      kana: 'いってきます',
      romaji: 'Ittekimasu',
      tts: 'いってきます',
    },
    meaning: {
      en: 'I am heading out! (leaving home)',
      es: '¡Ya me voy! (al salir de casa)',
    },
    usageNote: {
      en: 'Literally "I will go and come back" (行[い]ってきます). Said by the person leaving home, a sharehouse, or the office for an errand—inviting the warm reply いってらっしゃい.',
      es: 'Literalmente "voy y vuelvo" (行[い]ってきます). Lo dice quien sale de casa, de un alojamiento compartido o de la oficina a hacer un trámite, y recibe como respuesta いってらっしゃい.',
    },
    example: {
      jp: {
        ruby: 'そろそろ 時間[じかん]だね。いってきます！',
        kana: 'そろそろ じかんだね。いってきます！',
        romaji: 'Sorosoro jikan da ne. Ittekimasu!',
        tts: 'そろそろじかんだね、いってきます',
      },
      translation: {
        en: 'Almost time to go. I am heading out!',
        es: 'Ya es hora. ¡Me voy yendo!',
      },
    },
  },
  {
    id: 'tr_itterasshai',
    category: 'traditions',
    register: 'everyday',
    jp: {
      ruby: 'いってらっしゃい',
      kana: 'いってらっしゃい',
      romaji: 'Itterasshai',
      tts: 'いってらっしゃい',
    },
    meaning: {
      en: 'Have a good day! / Take care! (reply)',
      es: '¡Que te vaya bien! (respuesta)',
    },
    usageNote: {
      en: 'Warm send-off replying to someone who says いってきます as they leave home or work. Literally "please go and return safely"—only used when the person is coming back.',
      es: 'Respuesta afectuosa cuando alguien se despide con いってきます al salir de casa o del trabajo. Significa "ve y vuelve bien", así que se usa solo si la persona regresará.',
    },
    example: {
      speakerA: {
        ruby: 'じゃあ、大学[だいがく]に 行[い]くね。いってきます！',
        kana: 'じゃあ、だいがくに いくね。いってきます！',
        romaji: 'Jaa, daigaku ni iku ne. Ittekimasu!',
        tts: 'じゃあ、だいがくにいくね、いってきます',
      },
      speakerATr: {
        en: 'Alright, heading off to university. See you later!',
        es: 'Bueno, me voy a la universidad. ¡Ya me voy!',
      },
      jp: {
        ruby: 'いってらっしゃい！気[き]をつけてね。',
        kana: 'いってらっしゃい！きをつけてね。',
        romaji: 'Itterasshai! Ki o tsukete ne.',
        tts: 'いってらっしゃい、きをつけてね',
      },
      translation: {
        en: 'Have a great day! Take care!',
        es: '¡Que te vaya bien! ¡Cuídate!',
      },
    },
  },
  {
    id: 'tr_tadaima',
    category: 'traditions',
    register: 'everyday',
    jp: {
      ruby: 'ただいま',
      kana: 'ただいま',
      romaji: 'Tadaima',
      tts: 'ただいま',
    },
    meaning: {
      en: 'I am home! / I am back!',
      es: '¡Ya volví! / ¡Llegué!',
    },
    usageNote: {
      en: 'Short for ただいま帰[かえ]りました ("I have returned just now"). Call it out when stepping into the 玄関[げんかん] (entryway) of your own home, host family house, or dorm—never someone else’s home.',
      es: 'Abreviación de ただいま帰[かえ]りました ("acabo de regresar"). Dilo al entrar al 玄関[げんかん] (recibidor) de tu casa, familia anfitriona o residencia; nunca al visitar una casa ajena.',
    },
    example: {
      jp: {
        ruby: 'ただいま！今日[きょう]は すごく 歩[ある]いたよ。',
        kana: 'ただいま！きょうは すごく あるいたよ。',
        romaji: 'Tadaima! Kyou wa sugoku aruita yo.',
        tts: 'ただいま、きょうはすごくあるいたよ',
      },
      translation: {
        en: 'I am home! I walked so much today.',
        es: '¡Ya volví! Hoy caminé muchísimo.',
      },
    },
  },
  {
    id: 'tr_okaerinasai',
    category: 'traditions',
    register: 'everyday',
    jp: {
      ruby: 'おかえりなさい',
      kana: 'おかえりなさい',
      romaji: 'Okaerinasai',
      tts: 'おかえりなさい',
    },
    meaning: {
      en: 'Welcome home! / Welcome back!',
      es: '¡Bienvenido a casa! / ¡Qué bueno que volviste!',
    },
    usageNote: {
      en: 'The cozy response when someone returns and announces ただいま. With close friends, roommates, or family, people often shorten it affectionately to おかえり！',
      es: 'La respuesta cálida cuando alguien regresa y dice ただいま. Con familia, amigos cercanos o compañeros de casa suele acortarse con cariño a おかえり！',
    },
    example: {
      speakerA: {
        ruby: 'ただいまー！今日[きょう]は 電車[でんしゃ]が 混[こ]んでたよ。',
        kana: 'ただいまー！きょうは でんしゃが こんでたよ。',
        romaji: 'Tadaimaa! Kyou wa densha ga kondeta yo.',
        tts: 'ただいまー、きょうはでんしゃがこんでたよ',
      },
      speakerATr: {
        en: 'I am home! The train was packed today.',
        es: '¡Ya volví! El tren venía llenísimo hoy.',
      },
      jp: {
        ruby: 'おかえりなさい！お茶[ちゃ] 入[い]れようか？',
        kana: 'おかえりなさい！おちゃ いれようか？',
        romaji: 'Okaerinasai! Ocha ireyou ka?',
        tts: 'おかえりなさい、おちゃいれようか？',
      },
      translation: {
        en: 'Welcome home! Want me to make some tea?',
        es: '¡Bienvenido a casa! ¿Te preparo un té?',
      },
    },
  },
  {
    id: 'tr_ojamashimasu',
    category: 'traditions',
    register: 'formal',
    jp: {
      ruby: 'おじゃまします',
      kana: 'おじゃまします',
      romaji: 'Ojamashimasu',
      tts: 'おじゃまします',
    },
    meaning: {
      en: 'Excuse me for intruding (entering a home)',
      es: 'Con permiso (al entrar a casa ajena)',
    },
    usageNote: {
      en: 'Written お邪魔[じゃま]します ("I am about to be a bother"). Always say it as you take off your shoes at the 玄関[げんかん] of someone else’s home, and switch to おじゃましました when leaving!',
      es: 'En kanji es お邪魔[じゃま]します ("voy a molestar un poco"). Dilo siempre al sacarte los zapatos en el 玄関[げんかん] de una casa ajena, y al irte cámbialo por おじゃましました.',
    },
    example: {
      speakerA: {
        ruby: 'いらっしゃい！どうぞ、上[あ]がってください。',
        kana: 'いらっしゃい！どうぞ、あがってください。',
        romaji: 'Irasshai! Douzo, agatte kudasai.',
        tts: 'いらっしゃい、どうぞあがってください',
      },
      speakerATr: {
        en: 'Welcome! Please, come on in.',
        es: '¡Bienvenido! Pasa, adelante.',
      },
      jp: {
        ruby: 'おじゃまします！素敵[すてき]な お部屋[へや]ですね。',
        kana: 'おじゃまします！すてきな おへやですね。',
        romaji: 'Ojamashimasu! Suteki na oheya desu ne.',
        tts: 'おじゃまします、すてきなおへやですね',
      },
      translation: {
        en: 'Excuse me for intruding! What a lovely home.',
        es: '¡Con permiso! Qué linda casa tienes.',
      },
    },
  },
  {
    id: 'tr_odaijini',
    category: 'traditions',
    register: 'formal',
    jp: {
      ruby: 'お大事[だいじ]に',
      kana: 'おだいじに',
      romaji: 'Odaiji ni',
      tts: 'おだいじに',
    },
    meaning: {
      en: 'Get well soon! / Take good care of yourself',
      es: '¡Que te mejores! / Cuídate mucho',
    },
    usageNote: {
      en: 'Kind expression said to anyone who is sick, injured, or recovering—you will also hear doctors and pharmacists say it at clinics. For extra formality, say お大事[だいじ]になさってください.',
      es: 'Frase afectuosa para quien está enfermo, lesionado o recuperándose; también la escuchas de médicos y farmacéuticos. En tono muy formal se dice お大事[だいじ]になさってください.',
    },
    example: {
      speakerA: {
        ruby: 'すみません、少[すこ]し 熱[ねつ]があるので 早退[そうたい]します。',
        kana: 'すみません、すこし ねつがあるので そうたいします。',
        romaji: 'Sumimasen, sukoshi netsu ga aru no de soutai shimasu.',
        tts: 'すみません、すこしねつがあるのでそうたいします',
      },
      speakerATr: {
        en: 'Excuse me, I have a slight fever so I am heading home early.',
        es: 'Disculpa, tengo un poco de fiebre así que me retiro temprano.',
      },
      jp: {
        ruby: 'お大事[だいじ]に。ゆっくり 休[やす]んでくださいね。',
        kana: 'おだいじに。ゆっくり やすんでくださいね。',
        romaji: 'Odaiji ni. Yukkuri yasunde kudasai ne.',
        tts: 'おだいじに、ゆっくりやすんでくださいね',
      },
      translation: {
        en: 'Get well soon. Please get plenty of rest.',
        es: '¡Que te mejores! Descansa bien, por favor.',
      },
    },
  },
  {
    id: 'tr_omedetou',
    category: 'traditions',
    register: 'formal',
    jp: {
      ruby: 'おめでとうございます',
      kana: 'おめでとうございます',
      romaji: 'Omedetou gozaimasu',
      tts: 'おめでとうございます',
    },
    meaning: {
      en: 'Congratulations!',
      es: '¡Felicitaciones! / ¡Muchas felicidades!',
    },
    usageNote: {
      en: 'Polite all-purpose celebration for birthdays (お誕生日[たんじょうび]おめでとうございます), graduations, weddings, or passing an exam. With close friends, shorten to おめでとう！',
      es: 'Felicitación cortés para cumpleaños (お誕生日[たんじょうび]おめでとうございます), graduaciones, bodas o aprobar un examen. Con amigos cercanos acórtala a おめでとう！',
    },
    example: {
      speakerA: {
        ruby: '日本語[にほんご]の 試験[しけん]、合格[ごうかく]しました！',
        kana: 'にほんごの しけん、ごうかくしました！',
        romaji: 'Nihongo no shiken, goukaku shimashita!',
        tts: 'にほんごのしけん、ごうかくしました',
      },
      speakerATr: {
        en: 'I passed the Japanese exam!',
        es: '¡Aprobé el examen de japonés!',
      },
      jp: {
        ruby: 'おめでとうございます！本当[ほんとう]に すごいですね。',
        kana: 'おめでとうございます！ほんとうに すごいですね。',
        romaji: 'Omedetou gozaimasu! Hontou ni sugoi desu ne.',
        tts: 'おめでとうございます、ほんとうにすごいですね',
      },
      translation: {
        en: 'Congratulations! That is truly amazing!',
        es: '¡Felicitaciones! ¡Es realmente increíble!',
      },
    },
  },
  {
    id: 'tr_yoroshiku',
    category: 'traditions',
    register: 'formal',
    jp: {
      ruby: 'よろしくお願[ねが]いします',
      kana: 'よろしくおねがいします',
      romaji: 'Yoroshiku onegaishimasu',
      tts: 'よろしくおねがいします',
    },
    meaning: {
      en: 'Nice to meet you / Please treat me well / Count on you',
      es: 'Mucho gusto / Cuento contigo',
    },
    usageNote: {
      en: 'Japan’s essential social glue: said after introducing yourself, starting a project together, or politely asking a favor. With close friends, よろしくね sounds warm and friendly.',
      es: 'El puente social clave de Japón: se usa al presentarte, empezar un proyecto en equipo o pedir un favor con amabilidad. Con amigos cercanos, よろしくね suena cálido y natural.',
    },
    example: {
      speakerA: {
        ruby: 'はじめまして、佐藤[さとう]です。',
        kana: 'はじめまして、さとうです。',
        romaji: 'Hajimemashite, Satou desu.',
        tts: 'はじめまして、さとうです',
      },
      speakerATr: {
        en: 'Nice to meet you, I am Sato.',
        es: 'Mucho gusto, soy Sato.',
      },
      jp: {
        ruby: 'はじめまして！これから よろしくお願[ねが]いします。',
        kana: 'はじめまして！これから よろしくおねがいします。',
        romaji: 'Hajimemashite! Korekara yoroshiku onegaishimasu.',
        tts: 'はじめまして、これからよろしくおねがいします',
      },
      translation: {
        en: 'Nice to meet you! Looking forward to working together.',
        es: '¡Mucho gusto! Cuento contigo de aquí en adelante.',
      },
    },
  },
  {
    id: 'tr_shitsureishimasu',
    category: 'traditions',
    register: 'formal',
    jp: {
      ruby: '失礼[しつれい]します',
      kana: 'しつれいします',
      romaji: 'Shitsurei shimasu',
      tts: 'しつれいします',
    },
    meaning: {
      en: 'Excuse me / Pardon me (formal)',
      es: 'Con permiso / Disculpe (formal)',
    },
    usageNote: {
      en: 'Essential formal phrase when entering a professor’s office or meeting room, passing in front of someone, ending a formal phone call, or leaving work early (お先[さき]に失礼[しつれい]します).',
      es: 'Frase formal indispensable al entrar a la oficina de un profesor o a una sala de reuniones, pasar por delante de alguien, cortar una llamada formal o retirarse del trabajo (お先[さき]に失礼[しつれい]します).',
    },
    example: {
      speakerA: {
        ruby: 'どうぞ、入[はい]ってください。',
        kana: 'どうぞ、はいってください。',
        romaji: 'Douzo, haitte kudasai.',
        tts: 'どうぞ、はいってください',
      },
      speakerATr: {
        en: 'Please, come in.',
        es: 'Adelante, pasa por favor.',
      },
      jp: {
        ruby: '失礼[しつれい]します。今[いま]、少[すこ]し よろしいでしょうか。',
        kana: 'しつれいします。いま、すこし よろしいでしょうか。',
        romaji: 'Shitsurei shimasu. Ima, sukoshi yoroshii deshou ka.',
        tts: 'しつれいします、いますこしよろしいでしょうか',
      },
      translation: {
        en: 'Excuse me. Do you have a quick moment right now?',
        es: 'Con permiso. ¿Tendría un momento ahora?',
      },
    },
  },
];

export const REAL_JP_EXPRESSIONS_BY_ID: Record<string, RealJpExpression> =
  Object.fromEntries(REAL_JP_EXPRESSIONS.map((item) => [item.id, item]));

export const REAL_JP_DRILLS: RealJpDrill[] = [
  // =========================================================================
  // 1. REACTIONS DRILLS (10)
  // =========================================================================
  {
    id: 'dr_rx_01',
    category: 'reactions',
    register: 'formal',
    setting: {
      en: 'Chatting politely with your Japanese professor after class',
      es: 'Charlando con tu profesora de japonés después de clase',
    },
    leadLine: {
      ruby: '日本語[にほんご]は 毎日[まいにち] 聞[き]くと、だんだん 慣[な]れますよ。',
      kana: 'にほんごは まいにち きくと、だんだん なれますよ。',
      romaji: 'Nihongo wa mainichi kiku to, dandan naremasu yo.',
      tts: 'にほんごはまいにちきくと、だんだんなれますよ',
    },
    leadTranslation: {
      en: 'If you listen to Japanese every day, you gradually get used to it.',
      es: 'Si escuchas japonés todos los días, te vas acostumbrando de a poco.',
    },
    afterBlank: {
      ruby: '、がんばります！',
      kana: '、がんばります！',
      romaji: ', ganbarimasu!',
      tts: 'がんばります',
    },
    correctExpressionId: 'rx_sou_desu_ne',
    optionIds: ['rx_sou_desu_ne', 'rx_sokka', 'rx_naruhodo_ne', 'rx_masaka'],
    fullReply: {
      ruby: 'そうですね、がんばります！',
      kana: 'そうですね、がんばります！',
      romaji: 'Sou desu ne, ganbarimasu!',
      tts: 'そうですね、がんばります',
    },
    fullReplyTranslation: {
      en: 'Yes, indeed—I will do my best!',
      es: '¡Sí, es verdad, le voy a poner muchas ganas!',
    },
    explanation: {
      en: 'With a professor, そうですね shows warm, respectful agreement. そっか and なるほどね are casual friend-only reactions that sound too familiar with a 先生[せんせい].',
      es: 'Con una profesora, そうですね muestra acuerdo cálido y respetuoso. そっか y なるほどね son expresiones casuales solo para amigos y suenan demasiado confianzudas con una 先生[せんせい].',
    },
  },
  {
    id: 'dr_rx_02',
    category: 'reactions',
    register: 'casual',
    setting: {
      en: 'Catching up with a close Japanese friend at a café',
      es: 'Charlando con un amigo cercano en una cafetería',
    },
    leadLine: {
      ruby: '昨日[きのう]、ちょっと 風邪[かぜ]を ひいて 行[い]けなかったんだ。',
      kana: 'きのう、ちょっと かぜを ひいて いけなかったんだ。',
      romaji: 'Kinou, chotto kaze o hiite ikenakatta n da.',
      tts: 'きのう、ちょっとかぜをひいていけなかったんだ',
    },
    leadTranslation: {
      en: 'I caught a slight cold yesterday, so I could not make it.',
      es: 'Ayer me resfrié un poco y no pude ir.',
    },
    afterBlank: {
      ruby: '、もう 大丈夫[だいじょうぶ]？',
      kana: '、もう だいじょうぶ？',
      romaji: ', mou daijoubu?',
      tts: 'もうだいじょうぶ？',
    },
    correctExpressionId: 'rx_sokka',
    optionIds: ['rx_sokka', 'rx_hontou_desu_ka', 'rx_sasuga', 'rx_oshii'],
    fullReply: {
      ruby: 'そっか、もう 大丈夫[だいじょうぶ]？',
      kana: 'そっか、もう だいじょうぶ？',
      romaji: 'Sokka, mou daijoubu?',
      tts: 'そっか、もうだいじょうぶ？',
    },
    fullReplyTranslation: {
      en: 'Oh, I see—are you feeling okay now?',
      es: 'Ah, claro, ¿ya estás bien?',
    },
    explanation: {
      en: 'そっか is the warm, empathetic casual reaction among close friends ("oh, got it"). 本当[ほんとう]ですか is way too stiff here when your friend is speaking in plain form (んだ).',
      es: 'そっか es la reacción cálida y empática entre amigos cercanos ("ah, claro"). 本当[ほんとう]ですか suena demasiado rígido cuando tu amigo te habla en registro informal (んだ).',
    },
  },
  {
    id: 'dr_rx_03',
    category: 'reactions',
    register: 'everyday',
    setting: {
      en: 'A coworker explains Tokyo train stops during lunch',
      es: 'Un colega te explica las paradas de tren durante el almuerzo',
    },
    leadLine: {
      ruby: '土日[どにち]は 快速[かいそく]が 高円寺[こうえんじ]に 止[と]まらないんですよ。',
      kana: 'どにちは かいそくが こうえんじに とまらないんですよ。',
      romaji: 'Donichi wa kaisoku ga Kouenji ni tomaranai n desu yo.',
      tts: 'どにちはかいそくがこうえんじにとまらないんですよ',
    },
    leadTranslation: {
      en: 'On weekends, the rapid train skips Koenji station.',
      es: 'Los fines de semana, el tren rápido no para en la estación Koenji.',
    },
    afterBlank: {
      ruby: '！それで 乗[の]り過[す]ごしたんですね。',
      kana: '！それで のりすごしたんですね。',
      romaji: '! Sore de norisugoshita n desu ne.',
      tts: 'それでのりすごしたんですね',
    },
    correctExpressionId: 'rx_naruhodo',
    optionIds: ['rx_naruhodo', 'rx_sokka', 'rx_masaka', 'rx_maamaa'],
    fullReply: {
      ruby: 'なるほど！それで 乗[の]り過[す]ごしたんですね。',
      kana: 'なるほど！それで のりすごしたんですね。',
      romaji: 'Naruhodo! Sore de norisugoshita n desu ne.',
      tts: 'なるほど、それでのりすごしたんですね',
    },
    fullReplyTranslation: {
      en: 'I see! That explains why I rode right past it.',
      es: '¡Ya veo! Por eso me pasé de largo.',
    },
    explanation: {
      en: 'なるほど nails that "aha, now everything clicks!" moment with a peer coworker. そっか is too casual for a です・ます work conversation, and まさか expresses disbelief rather than understanding.',
      es: 'なるほど captura justo ese momento de "¡ah, ahora todo cierra!" con un colega. そっか queda demasiado informal en una charla con です・ます, y まさか expresa incredulidad, no comprensión.',
    },
  },
  {
    id: 'dr_rx_04',
    category: 'reactions',
    register: 'everyday',
    setting: {
      en: 'Deciding with a friend whether to take the bus or walk',
      es: 'Decidiendo con un amigo si tomar el bus o caminar',
    },
    leadLine: {
      ruby: '歩[ある]いて 行[い]けば、お金[かね]も 節約[せつやく]できるし 運動[うんどう]にも なるよ。',
      kana: 'あるいて いけば、おかねも せつやくできるし うんどうにも なるよ。',
      romaji: 'Aruite ikeba, okane mo setsuyaku dekiru shi undou ni mo naru yo.',
      tts: 'あるいていけば、おかねもせつやくできるしうんどうにもなるよ',
    },
    leadTranslation: {
      en: 'If we walk, we save money and get some exercise too.',
      es: 'Si vamos caminando, ahorramos dinero y además hacemos ejercicio.',
    },
    afterBlank: {
      ruby: '！じゃあ 歩[ある]こう。',
      kana: '！じゃあ あるこう。',
      romaji: '! Jaa arukou.',
      tts: 'じゃああるこう',
    },
    correctExpressionId: 'rx_tashikani',
    optionIds: ['rx_tashikani', 'rx_masaka', 'rx_shouganai', 'rx_oshii'],
    fullReply: {
      ruby: 'たしかに！じゃあ 歩[ある]こう。',
      kana: 'たしかに！じゃあ あるこう。',
      romaji: 'Tashikani! Jaa arukou.',
      tts: 'たしかに、じゃああるこう',
    },
    fullReplyTranslation: {
      en: 'Good point! Let us walk then.',
      es: '¡Tienes razón! Caminemos entonces.',
    },
    explanation: {
      en: 'たしかに ("true / good point") is the natural way to agree when someone persuades you with a solid reason. しょうがない means reluctant resignation, not enthusiastic agreement.',
      es: 'たしかに ("es verdad / tienes razón") es la forma natural de coincidir cuando te convencen con un buen argumento. しょうがない implica resignación, no acuerdo entusiasta.',
    },
  },
  {
    id: 'dr_rx_05',
    category: 'reactions',
    register: 'casual',
    setting: {
      en: 'Hearing a fun fact from your friend over iced coffee',
      es: 'Escuchando una anécdota de tu amigo tomando café helado',
    },
    leadLine: {
      ruby: '実[じつ]は 私[わたし]、京都[きょうと]に 5年[ごねん] 住[す]んでいたんだ。',
      kana: 'じつは わたし、きょうとに ごねん すんでいたんだ。',
      romaji: 'Jitsu wa watashi, Kyouto ni gonen sunde ita n da.',
      tts: 'じつはわたし、きょうとにごねんすんでいたんだ',
    },
    leadTranslation: {
      en: 'Actually, I lived in Kyoto for five years.',
      es: 'En realidad viví cinco años en Kioto.',
    },
    afterBlank: {
      ruby: '！おすすめの お店[みせ]、教[おし]えて！',
      kana: '！おすすめの おみせ、おしえて！',
      romaji: '! Osusume no omise, oshiete!',
      tts: 'おすすめのおみせ、おしえて',
    },
    correctExpressionId: 'rx_hee',
    optionIds: ['rx_hee', 'rx_shouganai', 'rx_maamaa', 'rx_yokatta'],
    fullReply: {
      ruby: 'へえ〜！おすすめの お店[みせ]、教[おし]えて！',
      kana: 'へえ〜！おすすめの おみせ、おしえて！',
      romaji: 'Hee~! Osusume no omise, oshiete!',
      tts: 'へえー、おすすめのおみせ、おしえて',
    },
    fullReplyTranslation: {
      en: 'Whoa, really? Tell me your favorite spots!',
      es: '¡Qué interesante! ¡Cuéntame tus lugares favoritos!',
    },
    explanation: {
      en: 'へえ〜 is the quintessential 相槌[あいづち] for pleasant curiosity when someone shares something new about themselves in casual conversation.',
      es: 'へえ〜 es el 相槌[あいづち] por excelencia para mostrar curiosidad amable cuando un amigo te cuenta algo nuevo e interesante.',
    },
  },
  {
    id: 'dr_rx_06',
    category: 'reactions',
    register: 'everyday',
    setting: {
      en: 'Talking about a famous neighborhood bakery in Shimokitazawa',
      es: 'Hablando sobre una panadería famosa en Shimokitazawa',
    },
    leadLine: {
      ruby: 'あのパン屋[や]の メロンパン、昼前[ひるまえ]に 売[う]り切[き]れたって。',
      kana: 'あのパンやの メロンパン、ひるまえに うりきれたって。',
      romaji: 'Ano panya no meronpan, hirumae ni urikireta tte.',
      tts: 'あのパンやのメロンパン、ひるまえにうりきれたって',
    },
    leadTranslation: {
      en: 'I heard that bakery’s melonpan sold out before noon.',
      es: 'Me dijeron que el melonpan de esa panadería se agotó antes del mediodía.',
    },
    afterBlank: {
      ruby: '！朝[あさ] 早[はや]く 行[い]けば よかった。',
      kana: '！あさ はやく いけば よかった。',
      romaji: '! Asa hayaku ikeba yokatta.',
      tts: 'あさはやくいけばよかった',
    },
    correctExpressionId: 'rx_yappari',
    optionIds: ['rx_yappari', 'rx_yokatta', 'rx_sasuga', 'rx_maamaa'],
    fullReply: {
      ruby: 'やっぱり！朝[あさ] 早[はや]く 行[い]けば よかった。',
      kana: 'やっぱり！あさ はやく いけば よかった。',
      romaji: 'Yappari! Asa hayaku ikeba yokatta.',
      tts: 'やっぱり、あさはやくいけばよかった',
    },
    fullReplyTranslation: {
      en: 'Just as I thought! I should have gone early in the morning.',
      es: '¡Como pensaba! Tendría que haber ido temprano a la mañana.',
    },
    explanation: {
      en: 'やっぱり captures "I knew it!" when reality confirms what you already expected. よかった ("thank goodness") would be the exact opposite emotion here.',
      es: 'やっぱり expresa "¡como pensaba / lo sabía!" cuando ocurre justo lo que intuías. よかった ("qué bueno") expresaría la emoción contraria.',
    },
  },
  {
    id: 'dr_rx_07',
    category: 'reactions',
    register: 'casual',
    setting: {
      en: 'Hearing surprising gossip from your roommate',
      es: 'Escuchando una noticia inesperada de tu compañero de casa',
    },
    leadLine: {
      ruby: 'あの静[しず]かな 健太[けんた]が、カラオケ大会[たいかい]で 優勝[ゆうしょう]したらしいよ！',
      kana: 'あのしずかな けんたが、カラオケたいかいで ゆうしょうしたらしいよ！',
      romaji: 'Ano shizuka na Kenta ga, karaoke taikai de yuushou shita rashii yo!',
      tts: 'あのしずかなけんたが、カラオケたいかいでゆうしょうしたらしいよ',
    },
    leadTranslation: {
      en: 'Apparently quiet little Kenta won the karaoke contest!',
      es: '¡Parece que Kenta, que es tan callado, ganó el concurso de karaoke!',
    },
    afterBlank: {
      ruby: '！本当[ほんとう]に？',
      kana: '！ほんとうに？',
      romaji: '! Hontou ni?',
      tts: 'ほんとうに？',
    },
    correctExpressionId: 'rx_masaka',
    optionIds: ['rx_masaka', 'rx_sokka', 'rx_sou_desu_ne', 'rx_maamaa'],
    fullReply: {
      ruby: 'まさか！本当[ほんとう]に？',
      kana: 'まさか！ほんとうに？',
      romaji: 'Masaka! Hontou ni?',
      tts: 'まさか、ほんとうに？',
    },
    fullReplyTranslation: {
      en: 'No way! For real?',
      es: '¡No puede ser! ¿En serio?',
    },
    explanation: {
      en: 'まさか ("no way!") conveys genuine shock and disbelief among friends. そうですね is both too formal and far too calm for a jaw-dropping surprise.',
      es: 'まさか ("¡no puede ser!") transmite sorpresa e incredulidad entre amigos. そうですね es demasiado formal y tranquilo para semejante sorpresa.',
    },
  },
  {
    id: 'dr_rx_08',
    category: 'reactions',
    register: 'casual',
    setting: {
      en: 'Getting caught in a sudden downpour with a friend in Yoyogi Park',
      es: 'Atrapados bajo una lluvia repentina con un amigo en el parque Yoyogi',
    },
    leadLine: {
      ruby: 'あーあ、大雨[おおあめ]だね。ピクニックは 中止[ちゅうし]かな。',
      kana: 'あーあ、おおあめだね。ピクニックは ちゅうしかな。',
      romaji: 'Aaa, ooame da ne. Pikunikku wa chuushi ka na.',
      tts: 'あーあ、おおあめだね、ピクニックはちゅうしかな',
    },
    leadTranslation: {
      en: 'Aw man, it is pouring. Guess the picnic is canceled.',
      es: 'Uy, está diluviando. Me parece que se cancela el picnic.',
    },
    afterBlank: {
      ruby: 'ね。カフェに 入[はい]ろう！',
      kana: 'ね。カフェに はいろう！',
      romaji: 'ne. Kafe ni hairou!',
      tts: 'ね、カフェにはいろう',
    },
    correctExpressionId: 'rx_shouganai',
    optionIds: ['rx_shouganai', 'rx_yokatta', 'rx_sasuga', 'rx_sugoi'],
    fullReply: {
      ruby: 'しょうがないね。カフェに 入[はい]ろう！',
      kana: 'しょうがないね。カフェに はいろう！',
      romaji: 'Shouganai ne. Kafe ni hairou!',
      tts: 'しょうがないね、カフェにはいろう',
    },
    fullReplyTranslation: {
      en: 'Oh well, it cannot be helped. Let us duck into a café!',
      es: 'Qué se le va a hacer. ¡Entremos a una cafetería!',
    },
    explanation: {
      en: 'しょうがないね is the natural Japanese way to shrug off bad weather or minor setbacks you cannot control and move on to Plan B.',
      es: 'しょうがないね es la forma natural en japonés de aceptar con calma el mal clima o un contratiempo fuera de tu control y pasar al plan B.',
    },
  },
  {
    id: 'dr_rx_09',
    category: 'reactions',
    register: 'formal',
    setting: {
      en: 'Your manager shares exciting company news in the office',
      es: 'Tu jefe comparte una gran noticia en la oficina',
    },
    leadLine: {
      ruby: '来月[らいげつ]から、渋谷[しぶや]の 新[あたら]しい オフィスに 移[うつ]るんですよ。',
      kana: 'らいげつから、しぶやの あたらしい オフィスに うつるんですよ。',
      romaji: 'Raigetsu kara, Shibuya no atarashii ofisu ni utsuru n desu yo.',
      tts: 'らいげつから、しぶやのあたらしいオフィスにうつるんですよ',
    },
    leadTranslation: {
      en: 'Starting next month, we are moving to a new office in Shibuya.',
      es: 'A partir del mes que viene nos mudamos a una oficina nueva en Shibuya.',
    },
    afterBlank: {
      ruby: '！すごく 楽[たの]しみですね。',
      kana: '！すごく たのしみですね。',
      romaji: '! Sugoku tanoshimi desu ne.',
      tts: 'すごくたのしみですね',
    },
    correctExpressionId: 'rx_hontou_desu_ka',
    optionIds: ['rx_hontou_desu_ka', 'rx_hee', 'rx_masaka', 'rx_sokka'],
    fullReply: {
      ruby: '本当[ほんとう]ですか！すごく 楽[たの]しみですね。',
      kana: 'ほんとうですか！すごく たのしみですね。',
      romaji: 'Hontou desu ka! Sugoku tanoshimi desu ne.',
      tts: 'ほんとうですか、すごくたのしみですね',
    },
    fullReplyTranslation: {
      en: 'Really?! That is so exciting!',
      es: '¿En serio? ¡Qué entusiasmo!',
    },
    explanation: {
      en: 'With a manager or superior, 本当[ほんとう]ですか shows polite, enthusiastic surprise. へえ〜, まさか, and そっか are all far too casual for an office superior.',
      es: 'Con un jefe o superior, 本当[ほんとう]ですか expresa sorpresa educada y entusiasmo. へえ〜, まさか y そっか resultan demasiado informales en ese contexto.',
    },
  },
  {
    id: 'dr_rx_10',
    category: 'reactions',
    register: 'casual',
    setting: {
      en: 'Your friend texts you great news after losing their transit card',
      es: 'Tu amigo te escribe con una buena noticia tras perder su tarjeta de tren',
    },
    leadLine: {
      ruby: 'なくしたスイカ、駅[えき]の 忘[わす]れ物[もの]センターに あったよ！',
      kana: 'なくしたスイカ、えきの わすれものセンターに あったよ！',
      romaji: 'Nakushita Suika, eki no wasuremono sentaa ni atta yo!',
      tts: 'なくしたスイカ、えきのわすれものセンターにあったよ',
    },
    leadTranslation: {
      en: 'My lost Suica card was at the station lost-and-found!',
      es: '¡Mi tarjeta Suica perdida estaba en objetos perdidos de la estación!',
    },
    afterBlank: {
      ruby: '！安心[あんしん]したね。',
      kana: '！あんしんしたね。',
      romaji: '! Anshin shita ne.',
      tts: 'あんしんしたね',
    },
    correctExpressionId: 'rx_yokatta',
    optionIds: ['rx_yokatta', 'rx_oshii', 'rx_shouganai', 'rx_masaka'],
    fullReply: {
      ruby: 'よかった！安心[あんしん]したね。',
      kana: 'よかった！あんしんしたね。',
      romaji: 'Yokatta! Anshin shita ne.',
      tts: 'よかった、あんしんしたね',
    },
    fullReplyTranslation: {
      en: 'Thank goodness! What a relief!',
      es: '¡Qué bueno! ¡Qué alivio!',
    },
    explanation: {
      en: 'よかった expresses sincere relief and joy when something works out. おしい ("so close") and しょうがない ("can’t be helped") are for disappointments, not good news.',
      es: 'よかった expresa alivio sincero y alegría cuando algo sale bien. おしい ("¡casi!") y しょうがない ("no queda otra") son para contratiempos, no para buenas noticias.',
    },
  },

  // =========================================================================
  // 2. CONNECTORS DRILLS (10)
  // =========================================================================
  {
    id: 'dr_cn_01',
    category: 'connectors',
    register: 'formal',
    setting: {
      en: 'Wrapping up meeting prep with a Japanese coworker',
      es: 'Terminando de preparar una reunión con un colega japonés',
    },
    leadLine: {
      ruby: '会議[かいぎ]の 準備[じゅんび]は これで 終[お]わりですね。',
      kana: 'かいぎの じゅんびは これで おわりですね。',
      romaji: 'Kaigi no junbi wa kore de owari desu ne.',
      tts: 'かいぎのじゅんびはこれでおわりですね',
    },
    leadTranslation: {
      en: 'That wraps up the preparation for the meeting.',
      es: 'Con esto terminamos de preparar la reunión.',
    },
    afterBlank: {
      ruby: '、週末[しゅうまつ]は どこか 行[い]かれますか。',
      kana: '、しゅうまつは どこか いかれますか。',
      romaji: ', shuumatsu wa dokoka ikaremasu ka.',
      tts: 'しゅうまつはどこかいかれますか',
    },
    correctExpressionId: 'cn_tokorode',
    optionIds: ['cn_tokorode', 'cn_teka', 'cn_dakara', 'cn_tsumari'],
    fullReply: {
      ruby: 'ところで、週末[しゅうまつ]は どこか 行[い]かれますか。',
      kana: 'ところで、しゅうまつは どこか いかれますか。',
      romaji: 'Tokoro de, shuumatsu wa dokoka ikaremasu ka.',
      tts: 'ところで、しゅうまつはどこかいかれますか',
    },
    fullReplyTranslation: {
      en: 'By the way, are you heading anywhere this weekend?',
      es: 'A propósito, ¿vas a salir a algún lado este fin de semana?',
    },
    explanation: {
      en: 'ところで cleanly changes the topic in polite workplace conversation. てか is way too slangy for a polite colleague, while だから ("so") and つまり ("in short") do not introduce a new subject.',
      es: 'ところで cambia de tema con elegancia en una charla laboral cortés. てか es demasiado informal para un colega, mientras que だから ("por eso") y つまり ("en resumen") no abren un tema nuevo.',
    },
  },
  {
    id: 'dr_cn_02',
    category: 'connectors',
    register: 'casual',
    setting: {
      en: 'Hanging out with your best friend at a cozy café',
      es: 'Pasando el rato con tu mejor amigo en una cafetería',
    },
    leadLine: {
      ruby: 'このカフェの ラテ、すごく おいしいね！',
      kana: 'このカフェの ラテ、すごく おいしいね！',
      romaji: 'Kono kafe no rate, sugoku oishii ne!',
      tts: 'このカフェのラテ、すごくおいしいね',
    },
    leadTranslation: {
      en: 'The latte at this café is so good!',
      es: '¡El latte de esta cafetería está buenísimo!',
    },
    afterBlank: {
      ruby: '、今日[きょう] めちゃくちゃ 寒[さむ]くない？',
      kana: '、きょう めちゃくちゃ さむくない？',
      romaji: ', kyou mechakucha samukunai?',
      tts: 'きょうめちゃくちゃさむくない？',
    },
    correctExpressionId: 'cn_teka',
    optionIds: ['cn_teka', 'cn_tokorode', 'cn_tsumari', 'cn_sorekara'],
    fullReply: {
      ruby: 'てか、今日[きょう] めちゃくちゃ 寒[さむ]くない？',
      kana: 'てか、きょう めちゃくちゃ さむくない？',
      romaji: 'Teka, kyou mechakucha samukunai?',
      tts: 'てか、きょうめちゃくちゃさむくない？',
    },
    fullReplyTranslation: {
      en: 'Speaking of which, isn’t it crazy cold today?',
      es: 'O sea, hablando de eso, ¿no hace un frío tremendo hoy?',
    },
    explanation: {
      en: 'With close friends and super casual wording like めちゃくちゃ 寒[さむ]くない？, てか sounds effortlessly natural—whereas textbook ところで feels awkwardly stiff.',
      es: 'Con amigos cercanos y expresiones tan coloquiales como めちゃくちゃ 寒[さむ]くない？, てか suena totalmente natural; en cambio, ところで quedaría demasiado rígido.',
    },
  },
  {
    id: 'dr_cn_03',
    category: 'connectors',
    register: 'everyday',
    setting: {
      en: 'Telling a classmate how you spent your Sunday',
      es: 'Contándole a un compañero de clase qué hiciste el domingo',
    },
    leadLine: {
      ruby: '日曜日[にちようび]は 何[なに]を したんですか。',
      kana: 'にちようびは なにを したんですか。',
      romaji: 'Nichiyoubi wa nani o shita n desu ka.',
      tts: 'にちようびはなにをしたんですか',
    },
    leadTranslation: {
      en: 'What did you get up to on Sunday?',
      es: '¿Qué hiciste el domingo?',
    },
    beforeBlank: {
      ruby: '図書館[としょかん]で 勉強[べんきょう]しました。',
      kana: 'としょかんで べんきょうしました。',
      romaji: 'Toshokan de benkyou shimashita.',
      tts: 'としょかんでべんきょうしました',
    },
    afterBlank: {
      ruby: '、買[か]い物[もの]に 行[い]きました。',
      kana: '、かいものに いきました。',
      romaji: ', kaimono ni ikimashita.',
      tts: 'かいものにいきました',
    },
    correctExpressionId: 'cn_sorekara',
    optionIds: ['cn_sorekara', 'cn_demo', 'cn_dakara', 'cn_tsumari'],
    fullReply: {
      ruby: '図書館[としょかん]で 勉強[べんきょう]しました。それから、買[か]い物[もの]に 行[い]きました。',
      kana: 'としょかんで べんきょうしました。それから、かいものに いきました。',
      romaji: 'Toshokan de benkyou shimashita. Sorekara, kaimono ni ikimashita.',
      tts: 'としょかんでべんきょうしました、それからかいものにいきました',
    },
    fullReplyTranslation: {
      en: 'I studied at the library. And then I went shopping.',
      es: 'Estudié en la biblioteca. Y después fui de compras.',
    },
    explanation: {
      en: 'それから links two sequential actions cleanly ("and then"). でも signals contrast and だから signals cause-and-effect, neither of which fits a simple sequence.',
      es: 'それから enlaza dos acciones en orden temporal ("y después"). でも marca contraste y だから causa-consecuencia, así que no encajan en una secuencia simple.',
    },
  },
  {
    id: 'dr_cn_04',
    category: 'connectors',
    register: 'everyday',
    setting: {
      en: 'Reviewing a new ramen shop for a friend',
      es: 'Comentándole a un amigo qué te pareció un nuevo local de ramen',
    },
    leadLine: {
      ruby: '新[あたら]しい ラーメン屋[や]、どうだった？',
      kana: 'あたらしい ラーメンや、どうだった？',
      romaji: 'Atarashii raamen-ya, dou datta?',
      tts: 'あたらしいラーメンや、どうだった？',
    },
    leadTranslation: {
      en: 'How was that new ramen spot?',
      es: '¿Qué tal estuvo ese nuevo lugar de ramen?',
    },
    beforeBlank: {
      ruby: 'ちょっと 高[たか]かった',
      kana: 'ちょっと たかかった',
      romaji: 'Chotto takakatta',
      tts: 'ちょっとたかかった',
    },
    afterBlank: {
      ruby: '、すごく おいしかったよ！',
      kana: '、すごく おいしかったよ！',
      romaji: ', sugoku oishikatta yo!',
      tts: 'すごくおいしかったよ',
    },
    correctExpressionId: 'cn_kedo',
    optionIds: ['cn_kedo', 'cn_sorekara', 'cn_dakara', 'cn_toriaezu'],
    fullReply: {
      ruby: 'ちょっと 高[たか]かったけど、すごく おいしかったよ！',
      kana: 'ちょっと たかかったけど、すごく おいしかったよ！',
      romaji: 'Chotto takakatta kedo, sugoku oishikatta yo!',
      tts: 'ちょっとたかかったけど、すごくおいしかったよ',
    },
    fullReplyTranslation: {
      en: 'It was a bit pricey, but it was super delicious!',
      es: 'Estuvo un poco caro, ¡pero riquísimo!',
    },
    explanation: {
      en: 'けど attaches straight onto a clause (高[たか]かったけど) to join two contrasting ideas in natural spoken Japanese—just like "though / but" in English.',
      es: 'けど se pega directamente al final de la cláusula (高[たか]かったけど) para unir dos ideas contrastantes con total naturalidad en japonés hablado.',
    },
  },
  {
    id: 'dr_cn_05',
    category: 'connectors',
    register: 'everyday',
    setting: {
      en: 'Recommending your favorite neighborhood izakaya to a colleague',
      es: 'Recomendándole tu izakaya favorita del barrio a un colega',
    },
    leadLine: {
      ruby: 'あの居酒屋[いざかや]、料理[りょうり]が 本当[ほんとう]に おいしいですよね。',
      kana: 'あのいざかや、りょうりが ほんとうに おいしいですよね。',
      romaji: 'Ano izakaya, ryouri ga hontou ni oishii desu yo ne.',
      tts: 'あのいざかや、りょうりがほんとうにおいしいですよね',
    },
    leadTranslation: {
      en: 'The food at that izakaya is really delicious, right?',
      es: 'La comida de esa izakaya es realmente rica, ¿verdad?',
    },
    afterBlank: {
      ruby: '、駅[えき]から 歩[ある]いて 2分[にふん]なんです。',
      kana: '、えきから あるいて にふんなんです。',
      romaji: ', eki kara aruite nifun na n desu.',
      tts: 'えきからあるいてにふんなんです',
    },
    correctExpressionId: 'cn_chinamini',
    optionIds: ['cn_chinamini', 'cn_demo', 'cn_dakara', 'cn_jaa'],
    fullReply: {
      ruby: 'ちなみに、駅[えき]から 歩[ある]いて 2分[にふん]なんです。',
      kana: 'ちなみに、えきから あるいて にふんなんです。',
      romaji: 'Chinami ni, eki kara aruite nifun na n desu.',
      tts: 'ちなみに、えきからあるいてにふんなんです',
    },
    fullReplyTranslation: {
      en: 'By the way, it is only a two-minute walk from the station.',
      es: 'Por cierto, queda a solo dos minutos caminando de la estación.',
    },
    explanation: {
      en: 'ちなみに adds a handy bonus detail on the SAME topic ("incidentally / fun fact"). だから is too casual and implies cause, and じゃあ ("well then") pivots to action.',
      es: 'ちなみに agrega un dato útil extra sobre el MISMO tema ("por cierto / como dato"). だから indica causa y suena informal, mientras que じゃあ ("bueno, entonces") abre una decisión.',
    },
  },
  {
    id: 'dr_cn_06',
    category: 'connectors',
    register: 'casual',
    setting: {
      en: 'Meeting a friend at Shibuya crossing under sunny skies',
      es: 'Encontrando a un amigo en Shibuya mientras todavía hay sol',
    },
    leadLine: {
      ruby: 'なんで そんな 大[おお]きい 傘[かさ]を 持[も]ってるの？',
      kana: 'なんで そんな おおきい かさを もってるの？',
      romaji: 'Nande sonna ookii kasa o motteru no?',
      tts: 'なんでそんなおおきいかさをもってるの？',
    },
    leadTranslation: {
      en: 'Why are you carrying such a huge umbrella?',
      es: '¿Por qué traes un paraguas tan grande?',
    },
    beforeBlank: {
      ruby: '夜[よる]から 雨[あめ]なんだって。',
      kana: 'よるから あめなんだって。',
      romaji: 'Yoru kara ame na n datte.',
      tts: 'よるからあめなんだって',
    },
    afterBlank: {
      ruby: '、持[も]ってきたんだ。',
      kana: '、もってきたんだ。',
      romaji: ', motte kita n da.',
      tts: 'もってきたんだ',
    },
    correctExpressionId: 'cn_dakara',
    optionIds: ['cn_dakara', 'cn_demo', 'cn_tokorode', 'cn_toriaezu'],
    fullReply: {
      ruby: '夜[よる]から 雨[あめ]なんだって。だから、持[も]ってきたんだ。',
      kana: 'よるから あめなんだって。だから、もってきたんだ。',
      romaji: 'Yoru kara ame na n datte. Dakara, motte kita n da.',
      tts: 'よるからあめなんだって、だからもってきたんだ',
    },
    fullReplyTranslation: {
      en: 'The forecast said rain tonight. So I brought it.',
      es: 'Dicen que llueve a la noche. Por eso lo traje.',
    },
    explanation: {
      en: 'だから cleanly links the reason ("it will rain tonight") to the result ("so I brought it") in casual friend speech.',
      es: 'だから une con claridad el motivo ("llueve a la noche") con la consecuencia ("por eso lo traje") en una charla informal entre amigos.',
    },
  },
  {
    id: 'dr_cn_07',
    category: 'connectors',
    register: 'everyday',
    setting: {
      en: 'Chatting about Tokyo neighborhoods with an acquaintance',
      es: 'Conversando sobre barrios de Tokio con un conocido',
    },
    leadLine: {
      ruby: 'どうして その町[まち]が 好[す]きなんですか。',
      kana: 'どうして そのまちが すきなんですか。',
      romaji: 'Doushite sono machi ga suki na n desu ka.',
      tts: 'どうしてそのまちがすきなんですか',
    },
    leadTranslation: {
      en: 'Why do you like that neighborhood so much?',
      es: '¿Por qué te gusta tanto ese barrio?',
    },
    beforeBlank: {
      ruby: '静[しず]かですし、',
      kana: 'しずかですし、',
      romaji: 'Shizuka desu shi,',
      tts: 'しずかですし',
    },
    afterBlank: {
      ruby: ' 家賃[やちん]も 安[やす]いんです。',
      kana: ' やちんも やすいんです。',
      romaji: ' yachin mo yasui n desu.',
      tts: 'やちんもやすいんです',
    },
    correctExpressionId: 'cn_soreni',
    optionIds: ['cn_soreni', 'cn_demo', 'cn_tsumari', 'cn_jaa'],
    fullReply: {
      ruby: '静[しず]かですし、それに 家賃[やちん]も 安[やす]いんです。',
      kana: 'しずかですし、それに やちんも やすいんです。',
      romaji: 'Shizuka desu shi, sore ni yachin mo yasui n desu.',
      tts: 'しずかですし、それにやちんもやすいんです',
    },
    fullReplyTranslation: {
      en: 'It is quiet, and on top of that, rent is affordable.',
      es: 'Es tranquilo y encima el alquiler es accesible.',
    },
    explanation: {
      en: 'それに pairs naturally with ～し to stack a second positive reason ("quiet, AND on top of that, cheap rent"). でも would flip the meaning to a contrast.',
      es: 'それに combina perfecto con ～し para sumar una segunda ventaja ("es tranquilo y además el alquiler es barato"). でも cambiaría el sentido a un contraste.',
    },
  },
  {
    id: 'dr_cn_08',
    category: 'connectors',
    register: 'everyday',
    setting: {
      en: 'Sitting down at a lively Tokyo izakaya with friends',
      es: 'Recién sentados en una izakaya animada de Tokio con amigos',
    },
    leadLine: {
      ruby: 'ご注文[ちゅうもん]は お決[き]まりですか。',
      kana: 'ごちゅうもんは おきまりですか。',
      romaji: 'Gochuumon wa okimari desu ka.',
      tts: 'ごちゅうもんはおきまりですか',
    },
    leadTranslation: {
      en: 'Are you ready to order?',
      es: '¿Ya saben qué van a pedir?',
    },
    afterBlank: {
      ruby: '、ウーロン茶[ちゃ]を ふたつ お願[ねが]いします。',
      kana: '、ウーロンちゃを ふたつ おねがいします。',
      romaji: ', uuroncha o futatsu onegaishimasu.',
      tts: 'ウーロンちゃをふたつおねがいします',
    },
    correctExpressionId: 'cn_toriaezu',
    optionIds: ['cn_toriaezu', 'cn_tsumari', 'cn_dakara', 'cn_tokorode'],
    fullReply: {
      ruby: 'とりあえず、ウーロン茶[ちゃ]を ふたつ お願[ねが]いします。',
      kana: 'とりあえず、ウーロンちゃを ふたつ おねがいします。',
      romaji: 'Toriaezu, uuroncha o futatsu onegaishimasu.',
      tts: 'とりあえず、ウーロンちゃをふたつおねがいします',
    },
    fullReplyTranslation: {
      en: 'For now, two oolong teas please.',
      es: 'Para empezar, dos tés oolong, por favor.',
    },
    explanation: {
      en: 'とりあえず ("for now / to start") is the classic Japanese restaurant move when you want drinks right away while you keep browsing the food menu.',
      es: 'とりあえず ("por ahora / para empezar") es la jugada clásica en restaurantes de Japón cuando quieres pedir las bebidas mientras sigues mirando la carta.',
    },
  },
  {
    id: 'dr_cn_09',
    category: 'connectors',
    register: 'formal',
    setting: {
      en: 'Double-checking train transfer directions with a station attendant',
      es: 'Confirmando una combinación de tren con un empleado de la estación',
    },
    leadLine: {
      ruby: '渋谷[しぶや]で 山手線[やまのてせん]に 乗[の]り換[か]えて、次[つぎ]の 駅[えき]で 降[お]りてください。',
      kana: 'しぶやで やまのてせんに のりかえて、つぎの えきで おりてください。',
      romaji: 'Shibuya de Yamanotesen ni norikaete, tsugi no eki de orite kudasai.',
      tts: 'しぶやでやまのてせんにのりかえて、つぎのえきでおりてください',
    },
    leadTranslation: {
      en: 'Transfer to the Yamanote Line at Shibuya, then get off at the next stop.',
      es: 'Haga combinación con la línea Yamanote en Shibuya y baje en la siguiente estación.',
    },
    afterBlank: {
      ruby: '、渋谷[しぶや]から ひと駅[えき]ですね。',
      kana: '、しぶやから ひとえきですね。',
      romaji: ', Shibuya kara hito-eki desu ne.',
      tts: 'しぶやからひとえきですね',
    },
    correctExpressionId: 'cn_tsumari',
    optionIds: ['cn_tsumari', 'cn_teka', 'cn_sorekara', 'cn_toriaezu'],
    fullReply: {
      ruby: 'つまり、渋谷[しぶや]から ひと駅[えき]ですね。',
      kana: 'つまり、しぶやから ひとえきですね。',
      romaji: 'Tsumari, Shibuya kara hito-eki desu ne.',
      tts: 'つまり、しぶやからひとえきですね',
    },
    fullReplyTranslation: {
      en: 'In short, it is just one stop from Shibuya, right?',
      es: 'En resumen, es solo una estación desde Shibuya, ¿verdad?',
    },
    explanation: {
      en: 'つまり cleanly summarizes the attendant’s directions to confirm you understood. てか is way too slangy with station staff and does not summarize.',
      es: 'つまり resume con claridad las indicaciones del empleado para confirmar que entendiste bien. てか resulta demasiado informal con el personal y no sirve para resumir.',
    },
  },
  {
    id: 'dr_cn_10',
    category: 'connectors',
    register: 'casual',
    setting: {
      en: 'Wrapping up a kanji study session with your friend',
      es: 'Terminando una sesión de estudio de kanji con tu amigo',
    },
    leadLine: {
      ruby: '今日[きょう]の 漢字[かんじ]、全部[ぜんぶ] 終[お]わったね！',
      kana: 'きょうの かんじ、ぜんぶ おわったね！',
      romaji: 'Kyou no kanji, zenbu owatta ne!',
      tts: 'きょうのかんじ、ぜんぶおわったね',
    },
    leadTranslation: {
      en: 'We finished all of today’s kanji!',
      es: '¡Terminamos todos los kanji de hoy!',
    },
    afterBlank: {
      ruby: '、ラーメン 食[た]べに 行[い]こうか！',
      kana: '、ラーメン たべに いこうか！',
      romaji: ', raamen tabe ni ikou ka!',
      tts: 'ラーメンたべにいこうか',
    },
    correctExpressionId: 'cn_jaa',
    optionIds: ['cn_jaa', 'cn_demo', 'cn_tsumari', 'cn_soreni'],
    fullReply: {
      ruby: 'じゃあ、ラーメン 食[た]べに 行[い]こうか！',
      kana: 'じゃあ、ラーメン たべに いこうか！',
      romaji: 'Jaa, raamen tabe ni ikou ka!',
      tts: 'じゃあ、ラーメンたべにいこうか',
    },
    fullReplyTranslation: {
      en: 'Well then, shall we go grab some ramen?',
      es: 'Bueno, entonces ¿vamos a comer ramen?',
    },
    explanation: {
      en: 'じゃあ ("well then / alright") is the natural friend-to-friend transition when a task wraps up and you suggest what to do next.',
      es: 'じゃあ ("bueno, entonces") es la transición natural entre amigos cuando terminan algo y proponen el siguiente plan.',
    },
  },

  // =========================================================================
  // 3. TRADITIONS & HOLIDAYS DRILLS (10)
  // =========================================================================
  {
    id: 'dr_tr_01',
    category: 'traditions',
    register: 'formal',
    setting: {
      en: 'December 28 — saying goodbye to your teacher before winter break',
      es: '28 de diciembre: te despides de tu profesora antes del receso de fin de año',
    },
    leadLine: {
      ruby: '今年[ことし]の 授業[じゅぎょう]は 今日[きょう]で 終[お]わりですね。',
      kana: 'ことしの じゅぎょうは きょうで おわりですね。',
      romaji: 'Kotoshi no jugyou wa kyou de owari desu ne.',
      tts: 'ことしのじゅぎょうはきょうでおわりですね',
    },
    leadTranslation: {
      en: 'Today is our last class of the year.',
      es: 'Hoy es nuestra última clase del año.',
    },
    afterBlank: {
      ruby: '！来月[らいげつ] また お会[あ]いしましょう。',
      kana: '！らいげつ また おあいしましょう。',
      romaji: '! Raigetsu mata oai shimashou.',
      tts: 'らいげつまたおあいしましょう',
    },
    correctExpressionId: 'tr_yoi_otoshi_o',
    optionIds: [
      'tr_yoi_otoshi_o',
      'tr_akemashite',
      'tr_merii_kurisumasu',
      'tr_omedetou',
    ],
    fullReply: {
      ruby: '良[よ]いお年[とし]を！来月[らいげつ] また お会[あ]いしましょう。',
      kana: 'よいおとしを！らいげつ また おあいしましょう。',
      romaji: 'Yoi otoshi o! Raigetsu mata oai shimashou.',
      tts: 'よいおとしを、らいげつまたおあいしましょう',
    },
    fullReplyTranslation: {
      en: 'Have a happy new year! See you again next month.',
      es: '¡Feliz fin de año! Nos vemos de nuevo el mes que viene.',
    },
    explanation: {
      en: 'Timing trap! Because it is still late December (before Jan 1), you MUST say 良[よ]いお年[とし]を. あけましておめでとうございます is only said AFTER midnight on January 1.',
      es: '¡Trampa clásica de fecha! Como todavía es fines de diciembre (antes del 1 de enero), corresponde 良[よ]いお年[とし]を. あけましておめでとうございます solo se dice A PARTIR del 1 de enero.',
    },
  },
  {
    id: 'dr_tr_02',
    category: 'traditions',
    register: 'formal',
    setting: {
      en: 'January 2 — greeting your Japanese neighbor for the first time in the new year',
      es: '2 de enero: saludas a tu vecina japonesa por primera vez en el año nuevo',
    },
    leadLine: {
      ruby: 'おはようございます！いい お天気[てんき]ですね。',
      kana: 'おはようございます！いい おてんきですね。',
      romaji: 'Ohayou gozaimasu! Ii otenki desu ne.',
      tts: 'おはようございます、いいおてんきですね',
    },
    leadTranslation: {
      en: 'Good morning! What lovely weather today.',
      es: '¡Buenos días! Qué lindo clima hace hoy.',
    },
    afterBlank: {
      ruby: '！今年[ことし]も よろしくお願[ねが]いします。',
      kana: '！ことしも よろしくおねがいします。',
      romaji: '! Kotoshi mo yoroshiku onegaishimasu.',
      tts: 'ことしもよろしくおねがいします',
    },
    correctExpressionId: 'tr_akemashite',
    optionIds: [
      'tr_akemashite',
      'tr_yoi_otoshi_o',
      'tr_otsukaresama',
      'tr_okaerinasai',
    ],
    fullReply: {
      ruby: 'あけましておめでとうございます！今年[ことし]も よろしくお願[ねが]いします。',
      kana: 'あけましておめでとうございます！ことしも よろしくおねがいします。',
      romaji: 'Akemashite omedetou gozaimasu! Kotoshi mo yoroshiku onegaishimasu.',
      tts: 'あけましておめでとうございます、ことしもよろしくおねがいします',
    },
    fullReplyTranslation: {
      en: 'Happy New Year! Wishing us another great year together.',
      es: '¡Feliz Año Nuevo! Que tengamos un excelente año.',
    },
    explanation: {
      en: 'Once January 1 has arrived, switch to あけましておめでとうございます! Saying 良[よ]いお年[とし]を in January would mean "have a good year-end" eleven months too early.',
      es: 'Una vez llegado el 1 de enero, se usa あけましておめでとうございます. Decir 良[よ]いお年[とし]を en enero ya está fuera de fecha porque solo se usa antes de fin de año.',
    },
  },
  {
    id: 'dr_tr_03',
    category: 'traditions',
    register: 'everyday',
    setting: {
      en: 'Dinner at your host family’s home in Osaka — the meal is served',
      es: 'Cenando en casa de tu familia anfitriona en Osaka: recién sirven la comida',
    },
    leadLine: {
      ruby: 'さあ、カレーが できましたよ。熱[あつ]いうちに どうぞ！',
      kana: 'さあ、カレーが できましたよ。あついうちに どうぞ！',
      romaji: 'Saa, karee ga dekimashita yo. Atsui uchi ni douzo!',
      tts: 'さあ、カレーができましたよ、あついうちにどうぞ',
    },
    leadTranslation: {
      en: 'Here you go, the curry is ready! Dig in while it is hot!',
      es: '¡Listo el curry! ¡A comer mientras está bien caliente!',
    },
    afterBlank: {
      ruby: '！おいしそうですね。',
      kana: '！おいしそうですね。',
      romaji: '! Oishisou desu ne.',
      tts: 'おいしそうですね',
    },
    correctExpressionId: 'tr_itadakimasu',
    optionIds: [
      'tr_itadakimasu',
      'tr_gochisousama',
      'tr_ojamashimasu',
      'tr_tadaima',
    ],
    fullReply: {
      ruby: 'いただきます！おいしそうですね。',
      kana: 'いただきます！おいしそうですね。',
      romaji: 'Itadakimasu! Oishisou desu ne.',
      tts: 'いただきます、おいしそうですね',
    },
    fullReplyTranslation: {
      en: 'Thank you for the meal! It looks delicious!',
      es: '¡Gracias por la comida! ¡Se ve riquísimo!',
    },
    explanation: {
      en: 'Always say いただきます right BEFORE eating to express gratitude for the meal. Save ごちそうさまでした for after your last bite!',
      es: 'Siempre se dice いただきます justo ANTES de empezar a comer para agradecer la comida. Guarda ごちそうさまでした para cuando termines.',
    },
  },
  {
    id: 'dr_tr_04',
    category: 'traditions',
    register: 'everyday',
    setting: {
      en: 'Leaving a cozy counter ramen shop after finishing your bowl',
      es: 'Saliendo de un pequeño local de ramen tras terminar tu plato',
    },
    leadLine: {
      ruby: 'ありがとうございました！また どうぞ！',
      kana: 'ありがとうございました！また どうぞ！',
      romaji: 'Arigatou gozaimashita! Mata douzo!',
      tts: 'ありがとうございました、またどうぞ',
    },
    leadTranslation: {
      en: 'Thank you very much! Please visit us again!',
      es: '¡Muchas gracias! ¡Vuelve cuando quieras!',
    },
    afterBlank: {
      ruby: '！とても おいしかったです。',
      kana: '！とても おいしかったです。',
      romaji: '! Totemo oishikatta desu.',
      tts: 'とてもおいしかったです',
    },
    correctExpressionId: 'tr_gochisousama',
    optionIds: [
      'tr_gochisousama',
      'tr_itadakimasu',
      'tr_itterasshai',
      'tr_odaijini',
    ],
    fullReply: {
      ruby: 'ごちそうさまでした！とても おいしかったです。',
      kana: 'ごちそうさまでした！とても おいしかったです。',
      romaji: 'Gochisousama deshita! Totemo oishikatta desu.',
      tts: 'ごちそうさまでした、とてもおいしかったです',
    },
    fullReplyTranslation: {
      en: 'Thank you for the meal! It was so delicious.',
      es: '¡Gracias por la comida! Estuvo riquísimo.',
    },
    explanation: {
      en: 'Calling out ごちそうさまでした to the chef as you leave a restaurant is one of the warmest, most natural habits you can pick up in Japan.',
      es: 'Decirle ごちそうさまでした al cocinero al salir de un restaurante es uno de los gestos más cálidos y apreciados que puedes incorporar en Japón.',
    },
  },
  {
    id: 'dr_tr_05',
    category: 'traditions',
    register: 'everyday',
    setting: {
      en: 'Your host brother grabs his backpack and heads out the front door',
      es: 'Tu hermano anfitrión agarra la mochila y sale por la puerta',
    },
    leadLine: {
      ruby: 'そろそろ 学校[がっこう]に 行[い]くね。いってきます！',
      kana: 'そろそろ がっこうに いくね。いってきます！',
      romaji: 'Sorosoro gakkou ni iku ne. Ittekimasu!',
      tts: 'そろそろがっこうにいくね、いってきます',
    },
    leadTranslation: {
      en: 'Time to head to school. I am off!',
      es: 'Ya me voy yendo a la escuela. ¡Hasta luego!',
    },
    afterBlank: {
      ruby: '！気[き]をつけてね。',
      kana: '！きをつけてね。',
      romaji: '! Ki o tsukete ne.',
      tts: 'きをつけてね',
    },
    correctExpressionId: 'tr_itterasshai',
    optionIds: [
      'tr_itterasshai',
      'tr_ittekimasu',
      'tr_okaerinasai',
      'tr_tadaima',
    ],
    fullReply: {
      ruby: 'いってらっしゃい！気[き]をつけてね。',
      kana: 'いってらっしゃい！きをつけてね。',
      romaji: 'Itterasshai! Ki o tsukete ne.',
      tts: 'いってらっしゃい、きをつけてね',
    },
    fullReplyTranslation: {
      en: 'Have a great day! Take care!',
      es: '¡Que te vaya bien! ¡Cuídate!',
    },
    explanation: {
      en: 'Role pairing! The person leaving says いってきます, and the person staying behind sends them off with いってらっしゃい.',
      es: '¡Par complementario! Quien sale dice いってきます, y quien se queda en casa le responde con いってらっしゃい.',
    },
  },
  {
    id: 'dr_tr_06',
    category: 'traditions',
    register: 'everyday',
    setting: {
      en: 'Your sharehouse roommate walks through the front door after work',
      es: 'Tu compañero de casa llega por la puerta después de trabajar',
    },
    leadLine: {
      ruby: 'ただいまー！今日[きょう]は すごく 疲[つか]れたよ。',
      kana: 'ただいまー！きょうは すごく つかれたよ。',
      romaji: 'Tadaimaa! Kyou wa sugoku tsukareta yo.',
      tts: 'ただいまー、きょうはすごくつかれたよ',
    },
    leadTranslation: {
      en: 'I am home! Today was exhausting.',
      es: '¡Ya volví! Hoy terminé agotado.',
    },
    afterBlank: {
      ruby: '！お茶[ちゃ] 入[い]れようか？',
      kana: '！おちゃ いれようか？',
      romaji: '! Ocha ireyou ka?',
      tts: 'おちゃいれようか？',
    },
    correctExpressionId: 'tr_okaerinasai',
    optionIds: [
      'tr_okaerinasai',
      'tr_tadaima',
      'tr_itterasshai',
      'tr_ojamashimasu',
    ],
    fullReply: {
      ruby: 'おかえりなさい！お茶[ちゃ] 入[い]れようか？',
      kana: 'おかえりなさい！おちゃ いれようか？',
      romaji: 'Okaerinasai! Ocha ireyou ka?',
      tts: 'おかえりなさい、おちゃいれようか？',
    },
    fullReplyTranslation: {
      en: 'Welcome home! Shall I put the kettle on for tea?',
      es: '¡Bienvenido a casa! ¿Te preparo un té?',
    },
    explanation: {
      en: 'おかえりなさい ("welcome home") is the exact counterpart to ただいま ("I am home"). Don’t echo ただいま back unless you are the one walking in!',
      es: 'おかえりなさい ("bienvenido a casa") es la respuesta exacta a ただいま ("ya volví"). No repitas ただいま si eres quien ya estaba en casa.',
    },
  },
  {
    id: 'dr_tr_07',
    category: 'traditions',
    register: 'formal',
    setting: {
      en: 'Visiting a Japanese friend’s apartment for the first time',
      es: 'Visitando el departamento de un amigo japonés por primera vez',
    },
    leadLine: {
      ruby: 'いらっしゃい！どうぞ、上[あ]がってください。',
      kana: 'いらっしゃい！どうぞ、あがってください。',
      romaji: 'Irasshai! Douzo, agatte kudasai.',
      tts: 'いらっしゃい、どうぞあがってください',
    },
    leadTranslation: {
      en: 'Welcome! Please, come right on in.',
      es: '¡Bienvenido! Pasa, adelante.',
    },
    afterBlank: {
      ruby: '！素敵[すてき]な お部屋[へや]ですね。',
      kana: '！すてきな おへやですね。',
      romaji: '! Suteki na oheya desu ne.',
      tts: 'すてきなおへやですね',
    },
    correctExpressionId: 'tr_ojamashimasu',
    optionIds: [
      'tr_ojamashimasu',
      'tr_tadaima',
      'tr_itadakimasu',
      'tr_itterasshai',
    ],
    fullReply: {
      ruby: 'おじゃまします！素敵[すてき]な お部屋[へや]ですね。',
      kana: 'おじゃまします！すてきな おへやですね。',
      romaji: 'Ojamashimasu! Suteki na oheya desu ne.',
      tts: 'おじゃまします、すてきなおへやですね',
    },
    fullReplyTranslation: {
      en: 'Excuse me for intruding! What a lovely apartment.',
      es: '¡Con permiso! Qué lindo departamento.',
    },
    explanation: {
      en: 'Always say おじゃまします when stepping into someone else’s home at the 玄関[げんかん]. ただいま is only for your own residence!',
      es: 'Siempre di おじゃまします al cruzar el 玄関[げんかん] de una casa ajena. ただいま solo se usa al entrar a tu propio hogar.',
    },
  },
  {
    id: 'dr_tr_08',
    category: 'traditions',
    register: 'formal',
    setting: {
      en: 'A coworker heads home early after coming down with a fever',
      es: 'Una colega se retira temprano porque le subió la fiebre',
    },
    leadLine: {
      ruby: 'すみません、ちょっと 熱[ねつ]があるので 早退[そうたい]します。',
      kana: 'すみません、ちょっと ねつがあるので そうたいします。',
      romaji: 'Sumimasen, chotto netsu ga aru no de soutai shimasu.',
      tts: 'すみません、ちょっとねつがあるのでそうたいします',
    },
    leadTranslation: {
      en: 'Sorry, I have a slight fever, so I am heading home early.',
      es: 'Disculpa, tengo algo de fiebre así que me retiro temprano.',
    },
    afterBlank: {
      ruby: '。ゆっくり 休[やす]んでくださいね。',
      kana: '。ゆっくり やすんでくださいね。',
      romaji: '. Yukkuri yasunde kudasai ne.',
      tts: 'ゆっくりやすんでくださいね',
    },
    correctExpressionId: 'tr_odaijini',
    optionIds: [
      'tr_odaijini',
      'tr_omedetou',
      'tr_yoi_otoshi_o',
      'tr_ojamashimasu',
    ],
    fullReply: {
      ruby: 'お大事[だいじ]に。ゆっくり 休[やす]んでくださいね。',
      kana: 'おだいじに。ゆっくり やすんでくださいね。',
      romaji: 'Odaiji ni. Yukkuri yasunde kudasai ne.',
      tts: 'おだいじに、ゆっくりやすんでくださいね',
    },
    fullReplyTranslation: {
      en: 'Get well soon. Please get plenty of rest.',
      es: '¡Que te mejores! Descansa bien, por favor.',
    },
    explanation: {
      en: 'お大事[だいじ]に ("take good care / get well soon") is the warm, polite phrase for anyone who is under the weather.',
      es: 'お大事[だいじ]に ("que te mejores / cuídate mucho") es la frase amable y adecuada cuando alguien no se siente bien de salud.',
    },
  },
  {
    id: 'dr_tr_09',
    category: 'traditions',
    register: 'formal',
    setting: {
      en: 'Finishing a big group workshop with your Japanese team',
      es: 'Cerrando un taller en equipo con tus compañeros japoneses',
    },
    leadLine: {
      ruby: 'みなさん、今日[きょう]は 本当[ほんとう]に ありがとうございました！',
      kana: 'みなさん、きょうは ほんとうに ありがとうございました！',
      romaji: 'Minasan, kyou wa hontou ni arigatou gozaimashita!',
      tts: 'みなさん、きょうはほんとうにありがとうございました',
    },
    leadTranslation: {
      en: 'Everyone, thank you so much for all your hard work today!',
      es: '¡Muchas gracias a todos por el trabajo de hoy!',
    },
    afterBlank: {
      ruby: '！とても いい 発表[はっぴょう]でしたね。',
      kana: '！とても いい はっぴょうでしたね。',
      romaji: '! Totemo ii happyou deshita ne.',
      tts: 'とてもいいはっぴょうでしたね',
    },
    correctExpressionId: 'tr_otsukaresama',
    optionIds: [
      'tr_otsukaresama',
      'tr_itadakimasu',
      'tr_odaijini',
      'tr_tadaima',
    ],
    fullReply: {
      ruby: 'おつかれさまです！とても いい 発表[はっぴょう]でしたね。',
      kana: 'おつかれさまです！とても いい はっぴょうでしたね。',
      romaji: 'Otsukaresama desu! Totemo ii happyou deshita ne.',
      tts: 'おつかれさまです、とてもいいはっぴょうでしたね',
    },
    fullReplyTranslation: {
      en: 'Great work everyone! That was an awesome presentation.',
      es: '¡Buen trabajo! Fue una presentación excelente.',
    },
    explanation: {
      en: 'おつかれさまです (or おつかれさまでした when finishing up) acknowledges everyone’s shared effort after a project, class, or workday.',
      es: 'おつかれさまです (o おつかれさまでした al terminar) reconoce con calidez el esfuerzo compartido después de un proyecto, una clase o una jornada.',
    },
  },
  {
    id: 'dr_tr_10',
    category: 'traditions',
    register: 'formal',
    setting: {
      en: 'Knocking on your university professor’s office door',
      es: 'Tocando la puerta de la oficina de tu profesor universitario',
    },
    leadLine: {
      ruby: 'はい、どうぞ。入[はい]ってください。',
      kana: 'はい、どうぞ。はいってください。',
      romaji: 'Hai, douzo. Haitte kudasai.',
      tts: 'はい、どうぞ、はいってください',
    },
    leadTranslation: {
      en: 'Yes, please come in.',
      es: 'Sí, adelante, pasa.',
    },
    afterBlank: {
      ruby: '。今[いま]、少[すこ]し よろしいでしょうか。',
      kana: '。いま、すこし よろしいでしょうか。',
      romaji: '. Ima, sukoshi yoroshii deshou ka.',
      tts: 'いますこしよろしいでしょうか',
    },
    correctExpressionId: 'tr_shitsureishimasu',
    optionIds: [
      'tr_shitsureishimasu',
      'tr_ojamashimasu',
      'tr_tadaima',
      'tr_itterasshai',
    ],
    fullReply: {
      ruby: '失礼[しつれい]します。今[いま]、少[すこ]し よろしいでしょうか。',
      kana: 'しつれいします。いま、すこし よろしいでしょうか。',
      romaji: 'Shitsurei shimasu. Ima, sukoshi yoroshii deshou ka.',
      tts: 'しつれいします、いますこしよろしいでしょうか',
    },
    fullReplyTranslation: {
      en: 'Excuse me. Do you have a brief moment right now?',
      es: 'Con permiso. ¿Tendría un momento ahora?',
    },
    explanation: {
      en: 'Setting trap! Use 失礼[しつれい]します when entering a professor’s office or workplace room—おじゃまします is specifically for visiting someone’s private home.',
      es: '¡Ojo con el lugar! Usa 失礼[しつれい]します al entrar a la oficina de un profesor o a una sala de reuniones; おじゃまします se reserva para entrar a una casa particular.',
    },
  },
];
