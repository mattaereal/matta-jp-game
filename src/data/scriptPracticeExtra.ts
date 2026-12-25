import type { BilingualText, JpPhrase } from '../types/game';
import type { KanjiEntry } from './scriptPractice';

export interface ConfusableTwinItem {
  glyph: string;
  reading: string;
  meaning?: BilingualText;
  cue: BilingualText;
}

export interface ConfusableTwinGroup {
  id: string;
  system: 'hiragana' | 'katakana' | 'kanji';
  title: BilingualText;
  tip: BilingualText;
  items: ConfusableTwinItem[];
}

export interface RealWorldReadingItem {
  id: string;
  system: 'katakana' | 'kanji';
  chapter?: number;
  category: BilingualText;
  jp: JpPhrase;
  meaning: BilingualText;
  hint: BilingualText;
}

/**
 * 24 high-confusion visual twin groups across Hiragana (8), Katakana (8), and Kanji N5 (8).
 */
export const CONFUSABLE_TWINS: ConfusableTwinGroup[] = [
  // ===================== HIRAGANA TWINS (8) =====================
  {
    id: 'twin-h-nu-me',
    system: 'hiragana',
    title: { en: 'ぬ vs め (nu / me)', es: 'ぬ vs め (nu / me)' },
    tip: {
      en: 'Both swirl into a round shape, so check the bottom-right tail: ぬ (nu) ties a little closed loop like tangled noodles, while め (me) stops cleanly with no loop like an open eye.',
      es: 'Ambas forman una espiral redondeada, así que fíjate en el extremo inferior derecho: ぬ (nu) cierra un pequeño rulo como un nudo, mientras que め (me) termina abierta y limpia, sin rulo.',
    },
    items: [
      {
        glyph: 'ぬ',
        reading: 'nu',
        cue: {
          en: 'Ends with a tiny closed loop at the bottom-right ("nu" = noodle loop).',
          es: 'Termina con un pequeño rulo cerrado abajo a la derecha («nu» de nudo).',
        },
      },
      {
        glyph: 'め',
        reading: 'me',
        cue: {
          en: 'No tail loop—sweeps open smoothly like an eye (め, me).',
          es: 'Sin rulo al final: trazo abierto y limpio, como un ojo (め, me).',
        },
      },
    ],
  },
  {
    id: 'twin-h-wa-re-ne',
    system: 'hiragana',
    title: { en: 'わ vs れ vs ね (wa / re / ne)', es: 'わ vs れ vs ね (wa / re / ne)' },
    tip: {
      en: 'All three start with the exact same vertical pole and zigzag crossing—only the bottom-right ending changes: round inward (わ), kick outward (れ), or tie a cat-tail loop (ね).',
      es: 'Las tres arrancan con el mismo poste vertical y zigzag a la izquierda; solo cambia la terminación a la derecha: curva hacia adentro (わ), patada hacia afuera (れ) o rulo cerrado (ね).',
    },
    items: [
      {
        glyph: 'わ',
        reading: 'wa',
        cue: {
          en: 'Curls smoothly inward underneath like a round wave.',
          es: 'Se curva suavemente hacia adentro abajo, sin punta ni rulo.',
        },
      },
      {
        glyph: 'れ',
        reading: 're',
        cue: {
          en: 'Kicks its tail straight out to the right with a crisp flick—no loop.',
          es: 'Estira la cola hacia afuera a la derecha con un pequeño giro abierto, sin rulo.',
        },
      },
      {
        glyph: 'ね',
        reading: 'ne',
        cue: {
          en: 'Tucks into a neat closed loop like a curled cat tail (neko).',
          es: 'Cierra un rulo prolijo abajo a la derecha, como la cola enroscada de un gato (neko).',
        },
      },
    ],
  },
  {
    id: 'twin-h-ha-ho',
    system: 'hiragana',
    title: { en: 'は vs ほ (ha / ho)', es: 'は vs ほ (ha / ho)' },
    tip: {
      en: 'Count the horizontal bars on the right side and check the top: は (ha) has 1 bar with the stem poking above it, while ほ (ho) has 2 bars and stops cleanly under the top roof.',
      es: 'Cuenta las barras horizontales de la derecha y mira arriba: は (ha) tiene 1 sola barra y el trazo vertical sobresale, mientras que ほ (ho) tiene 2 barras y no atraviesa la de arriba.',
    },
    items: [
      {
        glyph: 'は',
        reading: 'ha',
        cue: {
          en: '1 horizontal bar on the right; vertical line pokes above it.',
          es: '1 sola barra horizontal a la derecha; el palito vertical asoma por arriba.',
        },
      },
      {
        glyph: 'ほ',
        reading: 'ho',
        cue: {
          en: '2 horizontal bars like a roof hat; vertical line stays underneath.',
          es: '2 barras horizontales como un techo; la línea vertical queda debajo sin cruzar.',
        },
      },
    ],
  },
  {
    id: 'twin-h-ru-ro',
    system: 'hiragana',
    title: { en: 'る vs ろ (ru / ro)', es: 'る vs ろ (ru / ro)' },
    tip: {
      en: 'Both look just like the numeral 3—look straight at the bottom tip: る (ru) closes into a small loop ("ruby"), while ろ (ro) stays completely open.',
      es: 'Ambas parecen un número 3; mira directo a la punta de abajo: る (ru) cierra un rulito al final («ru» de rulo), mientras que ろ (ro) queda completamente abierta.',
    },
    items: [
      {
        glyph: 'る',
        reading: 'ru',
        cue: {
          en: 'Number 3 holding a tiny closed loop at the bottom ("ru" = ruby).',
          es: 'Un número 3 con un rulito cerrado abajo («ru» de rulo).',
        },
      },
      {
        glyph: 'ろ',
        reading: 'ro',
        cue: {
          en: 'Plain open number 3—no loop at the end.',
          es: 'Un número 3 abierto, sin rulo al final.',
        },
      },
    ],
  },
  {
    id: 'twin-h-sa-ki',
    system: 'hiragana',
    title: { en: 'さ vs き (sa / ki)', es: 'さ vs き (sa / ki)' },
    tip: {
      en: 'Both share the slanted spine and smiling bottom curve—simply count the horizontal crossbars: さ (sa) has 1 bar, き (ki) has 2 parallel bars like the teeth on a key.',
      es: 'Ambas comparten el trazo diagonal y la curva inferior; solo cuenta las barras horizontales: さ (sa) tiene 1 barra y き (ki) tiene 2 barras paralelas.',
    },
    items: [
      {
        glyph: 'さ',
        reading: 'sa',
        cue: {
          en: 'Single horizontal crossbar across the slanted line.',
          es: 'Una sola barra horizontal cruzando el trazo inclinado.',
        },
      },
      {
        glyph: 'き',
        reading: 'ki',
        cue: {
          en: 'Two parallel crossbars like two notches on a key ("ki").',
          es: 'Dos barras horizontales paralelas, como los dientes de una llave.',
        },
      },
    ],
  },
  {
    id: 'twin-h-a-o',
    system: 'hiragana',
    title: { en: 'あ vs お (a / o)', es: 'あ vs お (a / o)' },
    tip: {
      en: 'Look to the upper-right corner first: お (o) always carries a floating dash off to the right, whereas あ (a) has no extra dash and crosses through its lower oval.',
      es: 'Mira primero arriba a la derecha: お (o) siempre lleva una rayita suelta a la derecha, mientras que あ (a) no tiene marca flotante y cruza su óvalo inferior.',
    },
    items: [
      {
        glyph: 'あ',
        reading: 'a',
        cue: {
          en: 'No floating dot on the right; the bottom stroke crosses over itself.',
          es: 'Sin rayita suelta a la derecha; el trazo inferior se cruza formando un óvalo.',
        },
      },
      {
        glyph: 'お',
        reading: 'o',
        cue: {
          en: 'Has a distinct floating dash on the upper-right and a tight left loop.',
          es: 'Tiene una rayita flotando arriba a la derecha y un bucle cerrado a la izquierda.',
        },
      },
    ],
  },
  {
    id: 'twin-h-i-ri',
    system: 'hiragana',
    title: { en: 'い vs り (i / ri)', es: 'い vs り (i / ri)' },
    tip: {
      en: 'Compare which of the two strokes is longer: in い (i) the LEFT stroke is longer and wider, while in り (ri) the RIGHT stroke is longer and sweeps downward.',
      es: 'Compara cuál de los dos trazos es más largo: en い (i) el trazo IZQUIERDO es más largo y la letra es más ancha, mientras que en り (ri) el trazo DERECHO cae más abajo.',
    },
    items: [
      {
        glyph: 'い',
        reading: 'i',
        cue: {
          en: 'Longer left stroke with a hook, shorter right stroke; wide stance.',
          es: 'Trazo izquierdo más largo con gancho y derecho más corto; forma más ancha.',
        },
      },
      {
        glyph: 'り',
        reading: 'ri',
        cue: {
          en: 'Longer right stroke sweeping down past the left; tall and narrow.',
          es: 'Trazo derecho más largo cayendo hacia abajo; forma alta y angosta.',
        },
      },
    ],
  },
  {
    id: 'twin-h-chi-ra',
    system: 'hiragana',
    title: { en: 'ち vs ら (chi / ra)', es: 'ち vs ら (chi / ra)' },
    tip: {
      en: 'Both resemble the number 5, so check the top stroke: ち (chi) cuts straight through the stem in one connected cross, while ら (ra) floats a detached dash up above.',
      es: 'Ambas recuerdan al número 5, así que mira la parte superior: en ち (chi) la barra horizontal cruza el trazo vertical, mientras que en ら (ra) la rayita flota separada arriba.',
    },
    items: [
      {
        glyph: 'ち',
        reading: 'chi',
        cue: {
          en: 'Horizontal top bar crosses right through the stem like a tight 5.',
          es: 'La barra superior cruza el tallo vertical en una sola pieza, como un 5.',
        },
      },
      {
        glyph: 'ら',
        reading: 'ra',
        cue: {
          en: 'Small detached dash floats above an open sweeping curve below.',
          es: 'Una rayita corta flota arriba, separada de la curva de abajo.',
        },
      },
    ],
  },

  // ===================== KATAKANA TWINS (8) =====================
  {
    id: 'twin-k-shi-tsu',
    system: 'katakana',
    title: { en: 'シ vs ツ (shi / tsu)', es: 'シ vs ツ (shi / tsu)' },
    tip: {
      en: 'Watch the stroke direction! シ (shi) stacks its two short dashes on the left and sweeps UPWARD left-to-right like a smiling face looking right; ツ (tsu) puts its two dashes across the top and drops DOWNWARD top-to-bottom.',
      es: 'Fíjate en la dirección de los trazos: en シ (shi) las dos rayitas se apilan a la izquierda y el trazo largo SUBE hacia la derecha (como una cara mirando a la derecha); en ツ (tsu) las dos rayitas van arriba y el trazo largo BAJA desde arriba.',
    },
    items: [
      {
        glyph: 'シ',
        reading: 'shi',
        cue: {
          en: 'Dashes stacked vertically on the left; long stroke sweeps UP to the right.',
          es: 'Dos rayitas apiladas a la izquierda; el trazo largo sube hacia la derecha.',
        },
      },
      {
        glyph: 'ツ',
        reading: 'tsu',
        cue: {
          en: 'Dashes lined up side-by-side at the top; long stroke drops DOWN from top-right.',
          es: 'Dos rayitas una al lado de la otra arriba; el trazo largo baja desde arriba.',
        },
      },
    ],
  },
  {
    id: 'twin-k-so-n',
    system: 'katakana',
    title: { en: 'ソ vs ン (so / n)', es: 'ソ vs ン (so / n)' },
    tip: {
      en: 'The exact same direction rule as ツ vs シ, with one dash instead of two: ソ (so) drops DOWN from the top, while ン (n) lies flatter and sweeps UPWARD toward the right.',
      es: 'La misma regla de dirección que ツ vs シ, pero con un solo trazo corto: ソ (so) cae desde arriba en vertical, mientras que ン (n) parte más horizontal y sube hacia la derecha.',
    },
    items: [
      {
        glyph: 'ソ',
        reading: 'so',
        cue: {
          en: 'Steep top dash + long stroke sweeping DOWNWARD from top-right (like ツ).',
          es: 'Trazo corto vertical arriba y trazo largo bajando desde arriba (como ツ).',
        },
      },
      {
        glyph: 'ン',
        reading: 'n',
        cue: {
          en: 'Flatter left dash + long stroke sweeping UPWARD from bottom-left (like シ).',
          es: 'Trazo corto más horizontal a la izquierda y trazo largo subiendo (como シ).',
        },
      },
    ],
  },
  {
    id: 'twin-k-ku-ta',
    system: 'katakana',
    title: { en: 'ク vs タ (ku / ta)', es: 'ク vs タ (ku / ta)' },
    tip: {
      en: 'Look straight inside the hollow space: ク (ku) is completely empty inside, while タ (ta) has an extra short cross-stroke tucked in the middle.',
      es: 'Mira directo al centro de la letra: ク (ku) está completamente vacía por dentro, mientras que タ (ta) lleva un trazo corto extra cruzando por el medio.',
    },
    items: [
      {
        glyph: 'ク',
        reading: 'ku',
        cue: {
          en: 'Clean and empty inside—just two strokes.',
          es: 'Limpia y vacía por dentro: solo dos trazos.',
        },
      },
      {
        glyph: 'タ',
        reading: 'ta',
        cue: {
          en: 'Adds a short diagonal bar cutting across the middle.',
          es: 'Suma un trazo corto diagonal cruzando por el centro.',
        },
      },
    ],
  },
  {
    id: 'twin-k-ko-yu',
    system: 'katakana',
    title: { en: 'コ vs ユ (ko / yu)', es: 'コ vs ユ (ko / yu)' },
    tip: {
      en: 'Check the bottom-right corner: コ (ko) stops flush like a tidy corner bracket, while ユ (yu) extends its bottom line out past the right wall like a shelf.',
      es: 'Fíjate en la esquina inferior derecha: コ (ko) termina justo al ras de la pared derecha, mientras que ユ (yu) extiende su base hacia afuera como una repisa.',
    },
    items: [
      {
        glyph: 'コ',
        reading: 'ko',
        cue: {
          en: 'Tidy 3-sided corner—bottom stroke stops flush at the edge.',
          es: 'Esquina prolija: la línea de abajo termina justo en el borde derecho.',
        },
      },
      {
        glyph: 'ユ',
        reading: 'yu',
        cue: {
          en: 'Bottom bar sticks out noticeably past the right corner.',
          es: 'La base sobresale con claridad más allá de la esquina derecha.',
        },
      },
    ],
  },
  {
    id: 'twin-k-fu-wa-u',
    system: 'katakana',
    title: { en: 'フ vs ワ vs ウ (fu / wa / u)', es: 'フ vs ワ vs ウ (fu / wa / u)' },
    tip: {
      en: 'Think of building a house one stroke at a time: フ (fu) is just the roof corner (1 stroke), ワ (wa) adds a left wall (2 strokes), and ウ (u) adds a little chimney on top (3 strokes).',
      es: 'Piensa en armar una casita trazo por trazo: フ (fu) es solo el ángulo del techo (1 trazo), ワ (wa) suma una pared izquierda (2 trazos) y ウ (u) agrega una chimenea arriba (3 trazos).',
    },
    items: [
      {
        glyph: 'フ',
        reading: 'fu',
        cue: {
          en: '1 stroke: open corner with nothing on the left or top.',
          es: '1 trazo: un solo ángulo abierto, sin pared ni marca arriba.',
        },
      },
      {
        glyph: 'ワ',
        reading: 'wa',
        cue: {
          en: '2 strokes: adds a short vertical wall on the left.',
          es: '2 trazos: agrega una pared vertical corta a la izquierda.',
        },
      },
      {
        glyph: 'ウ',
        reading: 'u',
        cue: {
          en: '3 strokes: left wall plus a short vertical crest right on top.',
          es: '3 trazos: pared izquierda más un pequeño trazo vertical arriba.',
        },
      },
    ],
  },
  {
    id: 'twin-k-me-na-no',
    system: 'katakana',
    title: { en: 'メ vs ナ vs ノ (me / na / no)', es: 'メ vs ナ vs ノ (me / na / no)' },
    tip: {
      en: 'Check stroke count and angle: ノ (no) is a single curved slash, メ (me) crosses it diagonally into an X, and ナ (na) crosses flat horizontally into a neat +.',
      es: 'Observa la cantidad de trazos y el ángulo: ノ (no) es una sola curva diagonal, メ (me) la cruza en X y ナ (na) forma una cruz derecha con una barra superior horizontal.',
    },
    items: [
      {
        glyph: 'メ',
        reading: 'me',
        cue: {
          en: 'Diagonal X—short tilted slash cuts right through the middle.',
          es: 'Una X inclinada: un trazo corto diagonal cruza por el medio.',
        },
      },
      {
        glyph: 'ナ',
        reading: 'na',
        cue: {
          en: 'Upright + cross—flat horizontal bar across a curving vertical line.',
          es: 'Cruz derecha: barra superior bien horizontal sobre un trazo vertical curvo.',
        },
      },
      {
        glyph: 'ノ',
        reading: 'no',
        cue: {
          en: 'Just 1 smooth diagonal sweep—no crossing stroke at all.',
          es: 'Un solo trazo diagonal suave, sin ningún cruce.',
        },
      },
    ],
  },
  {
    id: 'twin-k-ri-ru',
    system: 'katakana',
    title: { en: 'リ vs ル (ri / ru)', es: 'リ vs ル (ri / ru)' },
    tip: {
      en: 'Look at the bottom of the right stroke: リ (ri) glides smoothly downward to the left with no corner, while ル (ru) bends sharply and kicks upward to the right like a foot.',
      es: 'Mira el final del trazo derecho: リ (ri) cae suave hacia abajo a la izquierda sin doblar, mientras que ル (ru) hace una esquina firme y sube hacia la derecha.',
    },
    items: [
      {
        glyph: 'リ',
        reading: 'ri',
        cue: {
          en: 'Right stroke curves smoothly down-left—no sharp bottom hook.',
          es: 'El trazo derecho cae suave hacia abajo a la izquierda, sin gancho.',
        },
      },
      {
        glyph: 'ル',
        reading: 'ru',
        cue: {
          en: 'Left stroke flares left; right stroke hooks sharply up-right like two legs.',
          es: 'El trazo izquierdo se abre a la izquierda y el derecho hace un gancho hacia arriba a la derecha.',
        },
      },
    ],
  },
  {
    id: 'twin-k-a-ma',
    system: 'katakana',
    title: { en: 'ア vs マ (a / ma)', es: 'ア vs マ (a / ma)' },
    tip: {
      en: 'Both share the angled top bar, so follow the second stroke: ア (a) drops down-left in a tall curved leg, while マ (ma) adds a short angled tick pointing down-right.',
      es: 'Ambas comparten la barra superior en ángulo, así que sigue el segundo trazo: ア (a) baja en una pierna curva hacia la izquierda, mientras que マ (ma) cierra con una marca corta hacia abajo a la derecha.',
    },
    items: [
      {
        glyph: 'ア',
        reading: 'a',
        cue: {
          en: 'Second stroke drops cleanly down-left from the center.',
          es: 'El segundo trazo baja curvo hacia la izquierda desde el centro.',
        },
      },
      {
        glyph: 'マ',
        reading: 'ma',
        cue: {
          en: 'Second stroke is a short tick angled down-right, forming a corner.',
          es: 'El segundo trazo es una rayita diagonal corta hacia abajo a la derecha.',
        },
      },
    ],
  },

  // ===================== KANJI N5 TWINS (8) =====================
  {
    id: 'twin-j-matsu-motsu',
    system: 'kanji',
    title: { en: '待 vs 持 (Wait / Hold)', es: '待 vs 持 (esperar / tener)' },
    tip: {
      en: 'Both share the exact same right half (寺, temple)—the LEFT radical tells the whole story: steps on a road (彳) means to wait (待), while a hand (扌) means to hold or carry (持).',
      es: 'Ambos comparten exactamente la misma mitad derecha (寺, templo); el radical IZQUIERDO define el significado: pasos en un camino (彳) significa esperar (待), mientras que una mano (扌) significa sostener o llevar (持).',
    },
    items: [
      {
        glyph: '待',
        reading: 'まつ / タイ',
        meaning: { en: 'Wait', es: 'Esperar' },
        cue: {
          en: 'Left radical 彳 (steps / road): pausing along the road to wait.',
          es: 'Radical izquierdo 彳 (pasos/camino): detenerse en el camino a esperar.',
        },
      },
      {
        glyph: '持',
        reading: 'もつ / ジ',
        meaning: { en: 'Hold / Have / Carry', es: 'Tener / Llevar' },
        cue: {
          en: 'Left radical 扌 (hand): holding or carrying something in your hand.',
          es: 'Radical izquierdo 扌 (mano): sostener o llevar algo en la mano.',
        },
      },
    ],
  },
  {
    id: 'twin-j-migi-hidari',
    system: 'kanji',
    title: { en: '右 vs 左 (Right / Left)', es: '右 vs 左 (derecha / izquierda)' },
    tip: {
      en: 'Look inside the roof shape: 右 (right) holds a mouth (口)—imagine eating with your right hand—while 左 (left) holds 工, shaped like a capital "I" for "izquierda" (left)!',
      es: 'Mira qué hay debajo del techo: 右 (derecha) encierra una boca (口) —piensa en comer con la mano derecha—, mientras que 左 (izquierda) encierra 工, con forma de «I» mayúscula de izquierda.',
    },
    items: [
      {
        glyph: '右',
        reading: 'みぎ / ウ',
        meaning: { en: 'Right', es: 'Derecha' },
        cue: {
          en: 'Has 口 (mouth) tucked inside: bringing food to your mouth with the right hand.',
          es: 'Tiene 口 (boca) adentro: llevar la comida a la boca con la mano derecha.',
        },
      },
      {
        glyph: '左',
        reading: 'ひだり / サ',
        meaning: { en: 'Left', es: 'Izquierda' },
        cue: {
          en: 'Has 工 (craft tool) inside, shaped like an "I" (easy cue for izquierda!).',
          es: 'Tiene 工 adentro, parecido a una «I» mayúscula: truco directo para «izquierda».',
        },
      },
    ],
  },
  {
    id: 'twin-j-dai-futo-inu',
    system: 'kanji',
    title: { en: '大 vs 太 vs 犬 (Big / Thick / Dog)', es: '大 vs 太 vs 犬 (grande / grueso / perro)' },
    tip: {
      en: 'All three use the exact same 大 (big) body—watch where the single dot lands: no dot = big (大), dot low between the legs = thick/plump (太), dot high on the right shoulder = dog (犬).',
      es: 'Los tres comparten el mismo cuerpo 大 (grande); fíjate dónde cae el único punto extra: sin punto = grande (大), punto abajo entre las piernas = grueso (太), punto arriba a la derecha = perro (犬).',
    },
    items: [
      {
        glyph: '大',
        reading: 'おおきい / ダイ',
        meaning: { en: 'Big / Large', es: 'Grande' },
        cue: {
          en: 'No dot at all—a person stretching both arms wide.',
          es: 'Sin ningún punto: una persona abriendo bien los brazos.',
        },
      },
      {
        glyph: '太',
        reading: 'ふとい / タイ',
        meaning: { en: 'Thick / Plump', es: 'Grueso / Gordo' },
        cue: {
          en: 'Extra dot sits LOW between the legs, adding extra girth.',
          es: 'El punto extra va ABAJO, entre las piernas, dando más volumen.',
        },
      },
      {
        glyph: '犬',
        reading: 'いぬ / ケン',
        meaning: { en: 'Dog', es: 'Perro' },
        cue: {
          en: 'Extra dot sits HIGH on the upper-right like a perked-up dog ear.',
          es: 'El punto extra va ARRIBA a la derecha, como la oreja parada de un perro.',
        },
      },
    ],
  },
  {
    id: 'twin-j-hito-hairu',
    system: 'kanji',
    title: { en: '人 vs 入 (Person / Enter)', es: '人 vs 入 (persona / entrar)' },
    tip: {
      en: 'Check which stroke starts higher at the top! In 人 (person) the LEFT stroke leads from the top; in 入 (enter) the RIGHT stroke starts higher and overhangs left like a doorway.',
      es: 'Mira qué trazo arranca más arriba en la punta: en 人 (persona) nace primero el trazo IZQUIERDO; en 入 (entrar) el trazo DERECHO empieza más arriba y se inclina hacia la izquierda como una entrada.',
    },
    items: [
      {
        glyph: '人',
        reading: 'ひと / ジン',
        meaning: { en: 'Person', es: 'Persona' },
        cue: {
          en: 'Left stroke starts highest; right leg branches off its middle.',
          es: 'El trazo izquierdo es el más alto; el derecho nace desde la mitad.',
        },
      },
      {
        glyph: '入',
        reading: 'はいる / ニュウ',
        meaning: { en: 'Enter', es: 'Entrar' },
        cue: {
          en: 'Right stroke starts higher with a top overhang pointing inward.',
          es: 'El trazo derecho nace más arriba con un pequeño techo hacia adentro.',
        },
      },
    ],
  },
  {
    id: 'twin-j-hi-me-shiro',
    system: 'kanji',
    title: { en: '日 vs 目 vs 白 (Sun / Eye / White)', es: '日 vs 目 vs 白 (sol / ojo / blanco)' },
    tip: {
      en: 'Count the horizontal bars inside the tall box and check the top: 1 bar + flat top = sun/day (日), 2 bars = eye (目), 1 bar + a ray on top = white (白).',
      es: 'Cuenta las barras horizontales adentro del rectángulo y revisa la parte superior: 1 barra y techo plano = sol/día (日), 2 barras = ojo (目), 1 barra con un rayito arriba = blanco (白).',
    },
    items: [
      {
        glyph: '日',
        reading: 'ひ / ニチ',
        meaning: { en: 'Sun / Day', es: 'Sol / Día' },
        cue: {
          en: '1 inner bar and a flat top—compact window to the sun.',
          es: '1 sola barra horizontal adentro y techo plano.',
        },
      },
      {
        glyph: '目',
        reading: 'め / モク',
        meaning: { en: 'Eye', es: 'Ojo' },
        cue: {
          en: '2 inner bars dividing the rectangle into three stacked boxes.',
          es: '2 barras horizontales adentro formando tres casillas apiladas.',
        },
      },
      {
        glyph: '白',
        reading: 'しろ / ハク',
        meaning: { en: 'White', es: 'Blanco' },
        cue: {
          en: 'Like 日 (1 inner bar) plus a bright ray of white light sticking out on top.',
          es: 'Como 日 (1 barra adentro), pero con un rayo de luz blanca saliendo por arriba.',
        },
      },
    ],
  },
  {
    id: 'twin-j-ki-hon-yasumu',
    system: 'kanji',
    title: { en: '木 vs 本 vs 休 (Tree / Book / Rest)', es: '木 vs 本 vs 休 (árbol / libro / descansar)' },
    tip: {
      en: 'All three grow from 木 (tree): leave it plain for tree (木), mark the roots with a low horizontal bar for book/origin (本), or lean a person (亻) beside it to rest (休).',
      es: 'Los tres nacen de 木 (árbol): solo es árbol (木), con una raya en la raíz indica origen o libro (本), y con una persona (亻) apoyada a la izquierda significa descansar (休).',
    },
    items: [
      {
        glyph: '木',
        reading: 'き / モク',
        meaning: { en: 'Tree / Wood', es: 'Árbol / Madera' },
        cue: {
          en: 'Plain tree with trunk, branches, and spreading roots.',
          es: 'Árbol limpio con tronco, ramas y raíces.',
        },
      },
      {
        glyph: '本',
        reading: 'ほん / もと',
        meaning: { en: 'Book / Origin', es: 'Libro / Origen' },
        cue: {
          en: 'Tree 木 with an extra horizontal mark across the root (origin; paper comes from trees).',
          es: 'Árbol 木 con una raya horizontal marcando la raíz (origen y libro).',
        },
      },
      {
        glyph: '休',
        reading: 'やすむ / キュウ',
        meaning: { en: 'Rest', es: 'Descansar' },
        cue: {
          en: 'Person radical 亻 resting in the shade right next to a tree 木.',
          es: 'Una persona (亻) descansando a la sombra junto a un árbol (木).',
        },
      },
    ],
  },
  {
    id: 'twin-j-sen-juu',
    system: 'kanji',
    title: { en: '千 vs 十 (Thousand / Ten)', es: '千 vs 十 (mil / diez)' },
    tip: {
      en: 'Look straight at the top of the vertical stroke: 十 (ten) is a bare upright cross, while 千 (thousand) wears a slanted roof tick across the very top.',
      es: 'Mira directo a la punta superior: 十 (diez) es una cruz simple y recta, mientras que 千 (mil) lleva un trazo inclinado arriba como un sombrerito.',
    },
    items: [
      {
        glyph: '千',
        reading: 'せん / ち',
        meaning: { en: 'Thousand', es: 'Mil' },
        cue: {
          en: 'Slanted top tick sweeping down-left above the cross (3 strokes).',
          es: 'Lleva un trazo inclinado arriba hacia la izquierda sobre la cruz (3 trazos).',
        },
      },
      {
        glyph: '十',
        reading: 'じゅう / とお',
        meaning: { en: 'Ten', es: 'Diez' },
        cue: {
          en: 'Bare straight plus sign with nothing on top (2 strokes).',
          es: 'Signo más simple y recto, sin nada arriba (2 trazos).',
        },
      },
    ],
  },
  {
    id: 'twin-j-kiku-aida-mon',
    system: 'kanji',
    title: { en: '聞 vs 間 vs 門 (Hear / Between / Gate)', es: '聞 vs 間 vs 門 (escuchar / entre / portón)' },
    tip: {
      en: 'All three frame a double-door gate (門)—check what stands inside: empty frame = gate (門), the sun (日) peeking through the gap = interval/between (間), an ear (耳) pressed to the door = listen/ask (聞).',
      es: 'Los tres comparten el marco de un portón (門); mira qué hay adentro: vacío = portón (門), el sol (日) pasando por la rendija = espacio/entre (間), una oreja (耳) pegada a la puerta = escuchar/preguntar (聞).',
    },
    items: [
      {
        glyph: '聞',
        reading: 'きく / ブン',
        meaning: { en: 'Hear / Listen / Ask', es: 'Escuchar / Preguntar' },
        cue: {
          en: 'An ear (耳) tucked inside the gate 門 listening carefully.',
          es: 'Una oreja (耳) adentro del portón 門 escuchando con atención.',
        },
      },
      {
        glyph: '間',
        reading: 'あいだ / カン',
        meaning: { en: 'Between / Interval / Space', es: 'Entre / Espacio / Intervalo' },
        cue: {
          en: 'The sun (日) shining through the space between the gate doors 門.',
          es: 'El sol (日) entrando por el espacio entre las hojas del portón 門.',
        },
      },
      {
        glyph: '門',
        reading: 'もん',
        meaning: { en: 'Gate', es: 'Portón / Puerta' },
        cue: {
          en: 'Empty double-door gate frame with nothing inside.',
          es: 'Marco de portón de dos hojas, vacío por dentro.',
        },
      },
    ],
  },
];

/**
 * 60 real-world reading drills: 32 iconic Katakana Japan signs & everyday loanwords
 * + 28 authentic Minna no Nihongo I (Ch. 1–25) Kanji compound readings.
 */
export const REAL_WORLD_READINGS: RealWorldReadingItem[] = [
  // ===================== KATAKANA SIGNS & EVERYDAY WORDS (32) =====================
  {
    id: 'rw-k-01-ice-coffee',
    system: 'katakana',
    category: { en: 'Café & Drinks', es: 'Café y bebidas' },
    jp: {
      ruby: 'アイスコーヒー',
      kana: 'アイスコーヒー',
      romaji: 'aisukoohii',
    },
    meaning: { en: 'Iced coffee', es: 'Café frío' },
    hint: {
      en: 'Break it into two parts: アイス (aisu = ice) + コーヒー (koohii = coffee, with two long ー vowels).',
      es: 'Divídelo en dos partes: アイス (aisu = hielo) + コーヒー (koohii = café, con dos vocales largas ー).',
    },
  },
  {
    id: 'rw-k-02-konbini',
    system: 'katakana',
    category: { en: 'City & Signs', es: 'Ciudad y carteles' },
    jp: {
      ruby: 'コンビニ',
      kana: 'コンビニ',
      romaji: 'konbini',
    },
    meaning: { en: 'Convenience store', es: 'Tienda de conveniencia (konbini)' },
    hint: {
      en: 'Shortened from "convenience store": コ-ン-ビ-ニ (kon-bi-ni). Watch the upward sweep of ン!',
      es: 'Forma abreviada de «convenience store»: コ-ン-ビ-ニ (kon-bi-ni). Fíjate en el trazo ascendente de ン.',
    },
  },
  {
    id: 'rw-k-03-elevator',
    system: 'katakana',
    category: { en: 'City & Signs', es: 'Ciudad y carteles' },
    jp: {
      ruby: 'エレベーター',
      kana: 'エレベーター',
      romaji: 'erebeetaa',
    },
    meaning: { en: 'Elevator', es: 'Ascensor' },
    hint: {
      en: 'Seen on every station and mall sign: エ-レ-ベー-ター (e-re-bee-taa). Note the two long ー bars.',
      es: 'En todos los carteles de estaciones y centros comerciales: エ-レ-ベー-ター (e-re-bee-taa). Lleva dos barras largas ー.',
    },
  },
  {
    id: 'rw-k-04-escalator',
    system: 'katakana',
    category: { en: 'City & Signs', es: 'Ciudad y carteles' },
    jp: {
      ruby: 'エスカレーター',
      kana: 'エスカレーター',
      romaji: 'esukareetaa',
    },
    meaning: { en: 'Escalator', es: 'Escalera mecánica' },
    hint: {
      en: 'Contrast エスカ (esuka = esca-) with エレベ (erebe = ele-): エ-ス-カ-レー-ター.',
      es: 'Compara el comienzo エスカ (esuka) con エレベ (erebe): エ-ス-カ-レー-ター.',
    },
  },
  {
    id: 'rw-k-05-smartphone',
    system: 'katakana',
    category: { en: 'Tech & Daily Life', es: 'Tecnología y vida diaria' },
    jp: {
      ruby: 'スマートフォン',
      kana: 'スマートフォン',
      romaji: 'sumaatofon',
    },
    meaning: { en: 'Smartphone', es: 'Celular inteligente / Smartphone' },
    hint: {
      en: 'Notice フォ (fu + small o = fo) near the end: ス-マー-ト-フォ-ン (often nicknamed スマホ).',
      es: 'Presta atención a フォ (fu + o chica = fo) al final: ス-マー-ト-フォ-ン (en el habla diaria también se dice スマホ).',
    },
  },
  {
    id: 'rw-k-06-restaurant',
    system: 'katakana',
    category: { en: 'Dining & Menus', es: 'Restaurantes y menús' },
    jp: {
      ruby: 'レストラン',
      kana: 'レストラン',
      romaji: 'resutoran',
    },
    meaning: { en: 'Restaurant', es: 'Restaurante' },
    hint: {
      en: 'Read syllable by syllable: レ-ス-ト-ラ-ン (re-su-to-ra-n). Great practice distinguishing ラ and ン.',
      es: 'Léelo sílaba por sílaba: レ-ス-ト-ラ-ン (re-su-to-ra-n). Excelente para practicar ラ y ン.',
    },
  },
  {
    id: 'rw-k-07-passport',
    system: 'katakana',
    category: { en: 'Travel & Lodging', es: 'Viajes y alojamiento' },
    jp: {
      ruby: 'パスポート',
      kana: 'パスポート',
      romaji: 'pasupooto',
    },
    meaning: { en: 'Passport', es: 'Pasaporte' },
    hint: {
      en: 'Notice the handakuten circles (°) turning ハ/ホ into パ (pa) and ポ (po): パ-ス-ポー-ト.',
      es: 'Fíjate en los circulitos (°) que convierten ハ y ホ en パ (pa) y ポ (po): パ-ス-ポー-ト.',
    },
  },
  {
    id: 'rw-k-08-credit-card',
    system: 'katakana',
    category: { en: 'Tech & Daily Life', es: 'Tecnología y vida diaria' },
    jp: {
      ruby: 'クレジットカード',
      kana: 'クレジットカード',
      romaji: 'kurejittokaado',
    },
    meaning: { en: 'Credit card', es: 'Tarjeta de crédito' },
    hint: {
      en: 'Two chunks: クレジット (kurejitto, with small ッ pause before ト) + カード (kaado = card).',
      es: 'Dos bloques: クレジット (kurejitto, con pequeña pausa ッ antes de ト) + カード (kaado = tarjeta).',
    },
  },
  {
    id: 'rw-k-09-ticket',
    system: 'katakana',
    category: { en: 'Travel & Lodging', es: 'Viajes y alojamiento' },
    jp: {
      ruby: 'チケット',
      kana: 'チケット',
      romaji: 'chiketto',
    },
    meaning: { en: 'Ticket', es: 'Entrada / Boleto' },
    hint: {
      en: 'Small ッ doubles the "t" sound: チ-ケ-ッ-ト (chi-ke-tto). Used for concerts, museums, and travel.',
      es: 'La ッ chica duplica la «t»: チ-ケ-ッ-ト (chi-ke-tto). Se usa para recitales, museos y viajes.',
    },
  },
  {
    id: 'rw-k-10-arubaito',
    system: 'katakana',
    category: { en: 'Work, Home & Fun', es: 'Trabajo, casa y ocio' },
    jp: {
      ruby: 'アルバイト',
      kana: 'アルバイト',
      romaji: 'arubaito',
    },
    meaning: { en: 'Part-time job', es: 'Trabajo de medio tiempo' },
    hint: {
      en: 'Borrowed from German "Arbeit" (work): ア-ル-バ-イ-ト (a-ru-ba-i-to), often shortened to バイト.',
      es: 'Viene del alemán «Arbeit» (trabajo): ア-ル-バ-イ-ト (a-ru-ba-i-to), muchas veces abreviado a バイト.',
    },
  },
  {
    id: 'rw-k-11-supermarket',
    system: 'katakana',
    category: { en: 'City & Signs', es: 'Ciudad y carteles' },
    jp: {
      ruby: 'スーパー',
      kana: 'スーパー',
      romaji: 'suupaa',
    },
    meaning: { en: 'Supermarket', es: 'Supermercado' },
    hint: {
      en: 'Just two stretched syllables: スー (suu) + パー (paa). Hold both vowels long!',
      es: 'Solo dos sílabas largas: スー (suu) + パー (paa). Alarga bien ambas vocales.',
    },
  },
  {
    id: 'rw-k-12-department-store',
    system: 'katakana',
    category: { en: 'City & Signs', es: 'Ciudad y carteles' },
    jp: {
      ruby: 'デパート',
      kana: 'デパート',
      romaji: 'depaato',
    },
    meaning: { en: 'Department store', es: 'Tienda por departamentos' },
    hint: {
      en: 'Shortened from "department store": デ-パー-ト (de-paa-to). Don’t miss the long ー after パ.',
      es: 'Abreviatura de «department store»: デ-パー-ト (de-paa-to). No olvides la barra larga ー después de パ.',
    },
  },
  {
    id: 'rw-k-13-hotel',
    system: 'katakana',
    category: { en: 'Travel & Lodging', es: 'Viajes y alojamiento' },
    jp: {
      ruby: 'ホテル',
      kana: 'ホテル',
      romaji: 'hoteru',
    },
    meaning: { en: 'Hotel', es: 'Hotel' },
    hint: {
      en: 'Three crisp Katakana: ホ (ho) + テ (te) + ル (ru). Notice the hooked right leg on ル.',
      es: 'Tres katakana bien claros: ホ (ho) + テ (te) + ル (ru). Fíjate en el gancho inferior de ル.',
    },
  },
  {
    id: 'rw-k-14-taxi',
    system: 'katakana',
    category: { en: 'Travel & Lodging', es: 'Viajes y alojamiento' },
    jp: {
      ruby: 'タクシー',
      kana: 'タクシー',
      romaji: 'takushii',
    },
    meaning: { en: 'Taxi / Cab', es: 'Taxi' },
    hint: {
      en: 'Twin alert! タ has the inner dash, ク is empty inside, and シ sweeps upward: タ-ク-シー.',
      es: 'Atención a los pares confusos: タ lleva rayita adentro, ク está vacía y シ sube hacia la derecha: タ-ク-シー.',
    },
  },
  {
    id: 'rw-k-15-internet',
    system: 'katakana',
    category: { en: 'Tech & Daily Life', es: 'Tecnología y vida diaria' },
    jp: {
      ruby: 'インターネット',
      kana: 'インターネット',
      romaji: 'intaanetto',
    },
    meaning: {
      en: 'Internet',
      es: 'Internet',
    },
    hint: {
      en: 'Watch the long vowel ー in ター and the small ッ pause in ネット: イ-ン-ター-ネ-ッ-ト.',
      es: 'Fíjate en la vocal larga ー de ター y en la pausa ッ de ネット: イ-ン-ター-ネ-ッ-ト.',
    },
  },
  {
    id: 'rw-k-16-menu',
    system: 'katakana',
    category: { en: 'Dining & Menus', es: 'Restaurantes y menús' },
    jp: {
      ruby: 'メニュー',
      kana: 'メニュー',
      romaji: 'menyuu',
    },
    meaning: { en: 'Menu', es: 'Menú' },
    hint: {
      en: 'メ (X-shaped me) + ニュ (ni + small yu = nyu) + long ー: メ-ニュー (me-nyuu).',
      es: 'メ (me en forma de X) + ニュ (ni + yu chica = nyu) + barra larga ー: メ-ニュー (me-nyuu).',
    },
  },
  {
    id: 'rw-k-17-beer',
    system: 'katakana',
    category: { en: 'Café & Drinks', es: 'Café y bebidas' },
    jp: {
      ruby: 'ビール',
      kana: 'ビール',
      romaji: 'biiru',
    },
    meaning: { en: 'Beer', es: 'Cerveza' },
    hint: {
      en: 'Hold the ー long! ビール (biiru) is beer, whereas ビル (biru, short i) means "building"!',
      es: 'Alarga bien la ー: ビール (biiru) es cerveza, mientras que ビル (biru, sin alargar) significa «edificio».',
    },
  },
  {
    id: 'rw-k-18-ramen',
    system: 'katakana',
    category: { en: 'Food & Desserts', es: 'Comida y postres' },
    jp: {
      ruby: 'ラーメン',
      kana: 'ラーメン',
      romaji: 'raamen',
    },
    meaning: { en: 'Ramen', es: 'Ramen' },
    hint: {
      en: 'Seen on glowing shop curtains everywhere in Japan: ラー (raa) + メ (me) + ン (n).',
      es: 'En los carteles y cortinas de todo Japón: ラー (raa) + メ (me) + ン (n).',
    },
  },
  {
    id: 'rw-k-19-cake',
    system: 'katakana',
    category: { en: 'Food & Desserts', es: 'Comida y postres' },
    jp: {
      ruby: 'ケーキ',
      kana: 'ケーキ',
      romaji: 'keeki',
    },
    meaning: { en: 'Cake', es: 'Torta / Pastel' },
    hint: {
      en: 'Stretched "e" sound: ケー (kee) + キ (ki). Look for it in bakery windows!',
      es: 'Vocal «e» larga: ケー (kee) + キ (ki). Un clásico de las vidrieras de panaderías en Japón.',
    },
  },
  {
    id: 'rw-k-20-camera',
    system: 'katakana',
    category: { en: 'Tech & Daily Life', es: 'Tecnología y vida diaria' },
    jp: {
      ruby: 'カメラ',
      kana: 'カメラ',
      romaji: 'kamera',
    },
    meaning: { en: 'Camera', es: 'Cámara' },
    hint: {
      en: 'Three quick syllables: カ (ka) + メ (me) + ラ (ra). Notice カ looks just like Hiragana か without its dot.',
      es: 'Tres sílabas directas: カ (ka) + メ (me) + ラ (ra). Fíjate que カ es igual a か en hiragana pero sin el punto.',
    },
  },
  {
    id: 'rw-k-21-toilet',
    system: 'katakana',
    category: { en: 'City & Signs', es: 'Ciudad y carteles' },
    jp: {
      ruby: 'トイレ',
      kana: 'トイレ',
      romaji: 'toire',
    },
    meaning: { en: 'Restroom / Toilet', es: 'Baño' },
    hint: {
      en: 'Essential travel sign! ト (to) + イ (i) + レ (re). Often paired with お手洗い in formal buildings.',
      es: 'Cartel imprescindible al viajar: ト (to) + イ (i) + レ (re). En lugares formales también aparece お手洗い.',
    },
  },
  {
    id: 'rw-k-22-sandwich',
    system: 'katakana',
    category: { en: 'Food & Desserts', es: 'Comida y postres' },
    jp: {
      ruby: 'サンドイッチ',
      kana: 'サンドイッチ',
      romaji: 'sandoitchi',
    },
    meaning: { en: 'Sandwich', es: 'Sándwich' },
    hint: {
      en: 'Split it as サンド (sando) + イッチ (itchi, with small ッ before チ). A konbini staple!',
      es: 'Sepáralo en サンド (sando) + イッチ (itchi, con ッ chica antes de チ). Clásico de los konbini.',
    },
  },
  {
    id: 'rw-k-23-ice-cream',
    system: 'katakana',
    category: { en: 'Food & Desserts', es: 'Comida y postres' },
    jp: {
      ruby: 'アイスクリーム',
      kana: 'アイスクリーム',
      romaji: 'aisukuriimu',
    },
    meaning: { en: 'Ice cream', es: 'Helado' },
    hint: {
      en: 'アイス (aisu = ice) + クリーム (kuriimu = cream). Notice ク (empty inside) + リ + long ー + ム.',
      es: 'アイス (aisu = hielo) + クリーム (kuriimu = crema). Observa ク (vacía) + リ + ー + ム.',
    },
  },
  {
    id: 'rw-k-24-orange-juice',
    system: 'katakana',
    category: { en: 'Café & Drinks', es: 'Café y bebidas' },
    jp: {
      ruby: 'オレンジジュース',
      kana: 'オレンジジュース',
      romaji: 'orenjijuusu',
    },
    meaning: { en: 'Orange juice', es: 'Jugo de naranja' },
    hint: {
      en: 'Two clear halves: オレンジ (orenji) + ジュース (juusu, using ジ + small ュ + long ー).',
      es: 'Dos mitades claras: オレンジ (orenji) + ジュース (juusu, con ジ + ュ chica + barra larga ー).',
    },
  },
  {
    id: 'rw-k-25-chocolate',
    system: 'katakana',
    category: { en: 'Food & Desserts', es: 'Comida y postres' },
    jp: {
      ruby: 'チョコレート',
      kana: 'チョコレート',
      romaji: 'chokoreeto',
    },
    meaning: { en: 'Chocolate', es: 'Chocolate' },
    hint: {
      en: 'Starts with チョ (chi + small yo = cho), followed by コ-レー-ト (ko-ree-to).',
      es: 'Empieza con チョ (chi + yo chica = cho), seguido de コ-レー-ト (ko-ree-to).',
    },
  },
  {
    id: 'rw-k-26-pc',
    system: 'katakana',
    category: { en: 'Tech & Daily Life', es: 'Tecnología y vida diaria' },
    jp: {
      ruby: 'パソコン',
      kana: 'パソコン',
      romaji: 'pasokon',
    },
    meaning: { en: 'Personal computer / PC', es: 'Computadora' },
    hint: {
      en: 'Classic Japanese clipping of "personal computer": パソ (perso-) + コン (com-). Great ソ vs ン test!',
      es: 'Abreviatura clásica de «personal computer»: パソ (perso-) + コン (com-). Gran prueba de ソ vs ン.',
    },
  },
  {
    id: 'rw-k-27-aircon',
    system: 'katakana',
    category: { en: 'Tech & Daily Life', es: 'Tecnología y vida diaria' },
    jp: {
      ruby: 'エアコン',
      kana: 'エアコン',
      romaji: 'eakon',
    },
    meaning: { en: 'Air conditioner', es: 'Aire acondicionado' },
    hint: {
      en: 'Shortened from "air conditioner": エア (ea = air) + コン (kon = con-). Seen on every hotel remote!',
      es: 'Abreviatura de «air conditioner»: エア (ea = aire) + コン (kon = acon-). En todos los controles de hotel.',
    },
  },
  {
    id: 'rw-k-28-calendar',
    system: 'katakana',
    category: { en: 'Work, Home & Fun', es: 'Trabajo, casa y ocio' },
    jp: {
      ruby: 'カレンダー',
      kana: 'カレンダー',
      romaji: 'karendaa',
    },
    meaning: { en: 'Calendar', es: 'Calendario' },
    hint: {
      en: 'Read smoothly: カ-レ-ン-ダー (ka-re-n-daa). Notice the voiced ダ (ta + dakuten) stretched with ー.',
      es: 'Léelo de corrido: カ-レ-ン-ダー (ka-re-n-daa). Fíjate en ダ (ta con dakuten) alargada con ー.',
    },
  },
  {
    id: 'rw-k-29-sports',
    system: 'katakana',
    category: { en: 'Work, Home & Fun', es: 'Trabajo, casa y ocio' },
    jp: {
      ruby: 'スポーツ',
      kana: 'スポーツ',
      romaji: 'supootsu',
    },
    meaning: { en: 'Sports', es: 'Deportes' },
    hint: {
      en: 'Ends with ツ (tsu, dropping downward from the top): ス-ポー-ツ (su-poo-tsu).',
      es: 'Termina con ツ (tsu, trazos que bajan desde arriba): ス-ポー-ツ (su-poo-tsu).',
    },
  },
  {
    id: 'rw-k-30-table',
    system: 'katakana',
    category: { en: 'Work, Home & Fun', es: 'Trabajo, casa y ocio' },
    jp: {
      ruby: 'テーブル',
      kana: 'テーブル',
      romaji: 'teeburu',
    },
    meaning: { en: 'Table', es: 'Mesa' },
    hint: {
      en: 'Hold the opening "e" long: テー (tee) + ブ (bu) + ル (ru).',
      es: 'Alarga la «e» inicial: テー (tee) + ブ (bu) + ル (ru).',
    },
  },
  {
    id: 'rw-k-31-present',
    system: 'katakana',
    category: { en: 'Work, Home & Fun', es: 'Trabajo, casa y ocio' },
    jp: {
      ruby: 'プレゼント',
      kana: 'プレゼント',
      romaji: 'purezento',
    },
    meaning: { en: 'Gift / Present', es: 'Regalo' },
    hint: {
      en: 'Watch the handakuten プ (pu) and dakuten ゼ (ze): プ-レ-ゼ-ン-ト (pu-re-ze-n-to).',
      es: 'Atención al circulito de プ (pu) y las comillas de ゼ (ze): プ-レ-ゼ-ン-ト (pu-re-ze-n-to).',
    },
  },
  {
    id: 'rw-k-32-shower',
    system: 'katakana',
    category: { en: 'Travel & Lodging', es: 'Viajes y alojamiento' },
    jp: {
      ruby: 'シャワー',
      kana: 'シャワー',
      romaji: 'shawaa',
    },
    meaning: { en: 'Shower', es: 'Ducha' },
    hint: {
      en: 'シャ (shi + small ya = sha) + ワー (wa with left wall + long ー): シャ-ワー (sha-waa).',
      es: 'シャ (shi + ya chica = sha) + ワー (wa con pared izquierda + barra larga ー): シャ-ワー (sha-waa).',
    },
  },

  // ===================== MNN I KANJI COMPOUND READINGS (28) =====================
  {
    id: 'rw-j-01-basho',
    system: 'kanji',
    chapter: 13,
    category: { en: 'City & Public Signs', es: 'Ciudad y carteles públicos' },
    jp: {
      ruby: '場所[ばしょ]',
      kana: 'ばしょ',
      romaji: 'basho',
      tts: 'ばしょ',
    },
    meaning: { en: 'Place / Location', es: 'Lugar / Ubicación' },
    hint: {
      en: '場 (ば, ground/spot) + 所 (しょ, place)—two "place" kanji teamed up to mean location.',
      es: '場 (ば, terreno/sitio) + 所 (しょ, lugar): dos kanji de lugar unidos para decir ubicación.',
    },
  },
  {
    id: 'rw-j-02-taisetsu',
    system: 'kanji',
    chapter: 17,
    category: { en: 'Daily Life & Plans', es: 'Vida diaria y planes' },
    jp: {
      ruby: '大切[たいせつ]',
      kana: 'たいせつ',
      romaji: 'taisetsu',
      tts: 'たいせつ',
    },
    meaning: { en: 'Important / Precious', es: 'Importante / Valioso' },
    hint: {
      en: '大 (たい, big) + 切 (せつ, pressing/urgent)—a な-adjective for people or things you treasure.',
      es: '大 (たい, grande) + 切 (せつ, esencial): adjetivo -な para personas o cosas que valoras mucho.',
    },
  },
  {
    id: 'rw-j-03-kuukou',
    system: 'kanji',
    chapter: 12,
    category: { en: 'Transit & Travel', es: 'Transporte y viajes' },
    jp: {
      ruby: '空港[くうこう]',
      kana: 'くうこう',
      romaji: 'kuukou',
      tts: 'くうこう',
    },
    meaning: { en: 'Airport', es: 'Aeropuerto' },
    hint: {
      en: '空 (くう, sky/air) + 港 (こう, harbor/port)—literally an "air port"!',
      es: '空 (くう, cielo/aire) + 港 (こう, puerto): literalmente «puerto aéreo».',
    },
  },
  {
    id: 'rw-j-04-toshokan',
    system: 'kanji',
    chapter: 4,
    category: { en: 'City & Public Signs', es: 'Ciudad y carteles públicos' },
    jp: {
      ruby: '図書館[としょかん]',
      kana: 'としょかん',
      romaji: 'toshokan',
      tts: 'としょかん',
    },
    meaning: { en: 'Library', es: 'Biblioteca' },
    hint: {
      en: '図書 (としょ, books & illustrations) + 館 (かん, public building/hall).',
      es: '図書 (としょ, libros e ilustraciones) + 館 (かん, edificio público o salón).',
    },
  },
  {
    id: 'rw-j-05-bijutsukan',
    system: 'kanji',
    chapter: 4,
    category: { en: 'City & Public Signs', es: 'Ciudad y carteles públicos' },
    jp: {
      ruby: '美術館[びじゅつかん]',
      kana: 'びじゅつかん',
      romaji: 'bijutsukan',
      tts: 'びじゅつかん',
    },
    meaning: { en: 'Art museum', es: 'Museo de arte' },
    hint: {
      en: '美術 (びじゅつ, fine art—美 beauty + 術 craft) + 館 (かん, hall/building).',
      es: '美術 (びじゅつ, bellas artes: 美 belleza + 術 técnica) + 館 (かん, edificio público).',
    },
  },
  {
    id: 'rw-j-06-chikatetsu',
    system: 'kanji',
    chapter: 5,
    category: { en: 'Transit & Travel', es: 'Transporte y viajes' },
    jp: {
      ruby: '地下鉄[ちかてつ]',
      kana: 'ちかてつ',
      romaji: 'chikatetsu',
      tts: 'ちかてつ',
    },
    meaning: { en: 'Subway / Underground', es: 'Subte / Metro' },
    hint: {
      en: '地下 (ちか, underground: 地 earth + 下 below) + 鉄 (てつ, iron/railway).',
      es: '地下 (ちか, subterráneo: 地 tierra + 下 abajo) + 鉄 (てつ, hierro/ferrocarril).',
    },
  },
  {
    id: 'rw-j-07-shinkansen',
    system: 'kanji',
    chapter: 5,
    category: { en: 'Transit & Travel', es: 'Transporte y viajes' },
    jp: {
      ruby: '新幹線[しんかんせん]',
      kana: 'しんかんせん',
      romaji: 'shinkansen',
      tts: 'しんかんせん',
    },
    meaning: { en: 'Bullet train (Shinkansen)', es: 'Tren bala (Shinkansen)' },
    hint: {
      en: '新 (しん, new) + 幹 (かん, trunk/main) + 線 (せん, line)—literally "New Main Line".',
      es: '新 (しん, nuevo) + 幹 (かん, troncal) + 線 (せん, línea): literalmente «nueva línea troncal».',
    },
  },
  {
    id: 'rw-j-08-shuumatsu',
    system: 'kanji',
    chapter: 13,
    category: { en: 'Daily Life & Plans', es: 'Vida diaria y planes' },
    jp: {
      ruby: '週末[しゅうまつ]',
      kana: 'しゅうまつ',
      romaji: 'shuumatsu',
      tts: 'しゅうまつ',
    },
    meaning: { en: 'Weekend', es: 'Fin de semana' },
    hint: {
      en: '週 (しゅう, week) + 末 (まつ, end)—notice 末 has a longer top bar than 未!',
      es: '週 (しゅう, semana) + 末 (まつ, final): literalmente el final de la semana.',
    },
  },
  {
    id: 'rw-j-09-kaishain',
    system: 'kanji',
    chapter: 1,
    category: { en: 'People & Family', es: 'Personas y familia' },
    jp: {
      ruby: '会社員[かいしゃいん]',
      kana: 'かいしゃいん',
      romaji: 'kaishain',
      tts: 'かいしゃいん',
    },
    meaning: { en: 'Company employee', es: 'Empleado de empresa' },
    hint: {
      en: '会社 (かいしゃ, company) + 員 (いん, staff member)—one of the first words in MNN I!',
      es: '会社 (かいしゃ, empresa) + 員 (いん, miembro/personal): una de las primeras palabras de MNN I.',
    },
  },
  {
    id: 'rw-j-10-ryuugakusei',
    system: 'kanji',
    chapter: 11,
    category: { en: 'People & Family', es: 'Personas y familia' },
    jp: {
      ruby: '留学生[りゅうがくせい]',
      kana: 'りゅうがくせい',
      romaji: 'ryuugakusei',
      tts: 'りゅうがくせい',
    },
    meaning: { en: 'International / Exchange student', es: 'Estudiante de intercambio' },
    hint: {
      en: '留 (りゅう, stay abroad) + 学生 (がくせい, student)—a student staying in another country.',
      es: '留 (りゅう, quedarse en el exterior) + 学生 (がくせい, estudiante): estudiante extranjero.',
    },
  },
  {
    id: 'rw-j-11-tenki',
    system: 'kanji',
    chapter: 12,
    category: { en: 'Nature & Seasons', es: 'Naturaleza y estaciones' },
    jp: {
      ruby: '天気[てんき]',
      kana: 'てんき',
      romaji: 'tenki',
      tts: 'てんき',
    },
    meaning: { en: 'Weather', es: 'Clima / Tiempo' },
    hint: {
      en: '天 (てん, heaven/sky) + 気 (き, spirit/mood)—literally the "mood of the sky".',
      es: '天 (てん, cielo) + 気 (き, ánimo/aire): literalmente el «ánimo del cielo».',
    },
  },
  {
    id: 'rw-j-12-byouin',
    system: 'kanji',
    chapter: 1,
    category: { en: 'City & Public Signs', es: 'Ciudad y carteles públicos' },
    jp: {
      ruby: '病院[びょういん]',
      kana: 'びょういん',
      romaji: 'byouin',
      tts: 'びょういん',
    },
    meaning: { en: 'Hospital', es: 'Hospital' },
    hint: {
      en: '病 (びょう, illness) + 院 (いん, institution)—hold びょう long so it doesn’t sound like 美容院 (びよういん, hair salon)!',
      es: '病 (びょう, enfermedad) + 院 (いん, institución): pronuncia bien びょう para no confundirlo con 美容院 (びよういん, peluquería).',
    },
  },
  {
    id: 'rw-j-13-ryouri',
    system: 'kanji',
    chapter: 9,
    category: { en: 'Food & Cafés', es: 'Comida y cafés' },
    jp: {
      ruby: '料理[りょうり]',
      kana: 'りょうり',
      romaji: 'ryouri',
      tts: 'りょうり',
    },
    meaning: { en: 'Cooking / Cuisine / Dish', es: 'Cocina / Comida preparada' },
    hint: {
      en: '料 (りょう, ingredients/measure) + 理 (り, arrange/reason)—combining ingredients thoughtfully.',
      es: '料 (りょう, ingredientes) + 理 (り, organizar): preparar y combinar alimentos.',
    },
  },
  {
    id: 'rw-j-14-shashin',
    system: 'kanji',
    chapter: 6,
    category: { en: 'Daily Life & Plans', es: 'Vida diaria y planes' },
    jp: {
      ruby: '写真[しゃしん]',
      kana: 'しゃしん',
      romaji: 'shashin',
      tts: 'しゃしん',
    },
    meaning: { en: 'Photograph', es: 'Fotografía / Foto' },
    hint: {
      en: '写 (しゃ, copy) + 真 (しん, truth/reality)—literally "capturing the truth".',
      es: '写 (しゃ, copiar) + 真 (しん, verdad): literalmente «copiar la realidad».',
    },
  },
  {
    id: 'rw-j-15-yakusoku',
    system: 'kanji',
    chapter: 9,
    category: { en: 'Daily Life & Plans', es: 'Vida diaria y planes' },
    jp: {
      ruby: '約束[やくそく]',
      kana: 'やくそく',
      romaji: 'yakusoku',
      tts: 'やくそく',
    },
    meaning: { en: 'Promise / Appointment', es: 'Promesa / Compromiso' },
    hint: {
      en: '約 (やく, tie/agreement) + 束 (そく, bundle)—binding two people to a plan or promise.',
      es: '約 (やく, acuerdo) + 束 (そく, atar/unir): un compromiso o cita acordada.',
    },
  },
  {
    id: 'rw-j-16-benkyou',
    system: 'kanji',
    chapter: 4,
    category: { en: 'Daily Life & Plans', es: 'Vida diaria y planes' },
    jp: {
      ruby: '勉強[べんきょう]',
      kana: 'べんきょう',
      romaji: 'benkyou',
      tts: 'べんきょう',
    },
    meaning: { en: 'Study', es: 'Estudio' },
    hint: {
      en: '勉 (べん, endeavor) + 強 (きょう, strong)—pushing yourself steadily; add します to say "study".',
      es: '勉 (べん, esfuerzo) + 強 (きょう, fuerte): esforzarse aprendiendo; con します forma el verbo «estudiar».',
    },
  },
  {
    id: 'rw-j-17-kaimono',
    system: 'kanji',
    chapter: 13,
    category: { en: 'Daily Life & Plans', es: 'Vida diaria y planes' },
    jp: {
      ruby: '買[か]い物[もの]',
      kana: 'かいもの',
      romaji: 'kaimono',
      tts: 'かいもの',
    },
    meaning: { en: 'Shopping', es: 'Compras' },
    hint: {
      en: '買 (か, buy) + い + 物 (もの, things)—kun’yomi stem of 買います paired with 物.',
      es: '買 (か, comprar) + い + 物 (もの, cosas): la raíz de 買います unida a 物.',
    },
  },
  {
    id: 'rw-j-18-sanpo',
    system: 'kanji',
    chapter: 13,
    category: { en: 'Daily Life & Plans', es: 'Vida diaria y planes' },
    jp: {
      ruby: '散歩[さんぽ]',
      kana: 'さんぽ',
      romaji: 'sanpo',
      tts: 'さんぽ',
    },
    meaning: { en: 'Walk / Stroll', es: 'Paseo / Caminata' },
    hint: {
      en: '散 (さん, leisurely/scatter) + 歩 (ぽ, walk)—note ほ voices to ぽ after ん!',
      es: '散 (さん, sin apuro) + 歩 (ぽ, caminar): recuerda que ほ cambia a ぽ después de ん.',
    },
  },
  {
    id: 'rw-j-19-kissaten',
    system: 'kanji',
    chapter: 10,
    category: { en: 'Food & Cafés', es: 'Comida y cafés' },
    jp: {
      ruby: '喫茶店[きっさてん]',
      kana: 'きっさてん',
      romaji: 'kissaten',
      tts: 'きっさてん',
    },
    meaning: { en: 'Coffee shop / Traditional café', es: 'Cafetería tradicional' },
    hint: {
      en: '喫茶 (きっさ, enjoying tea/coffee) + 店 (てん, shop)—classic Japanese retro café sign.',
      es: '喫茶 (きっさ, tomar té o café) + 店 (てん, local): el cartel típico de las cafeterías clásicas japonesas.',
    },
  },
  {
    id: 'rw-j-20-yuubinkyoku',
    system: 'kanji',
    chapter: 4,
    category: { en: 'City & Public Signs', es: 'Ciudad y carteles públicos' },
    jp: {
      ruby: '郵便局[ゆうびんきょく]',
      kana: 'ゆうびんきょく',
      romaji: 'yuubinkyoku',
      tts: 'ゆうびんきょく',
    },
    meaning: { en: 'Post office', es: 'Correo / Oficina postal' },
    hint: {
      en: '郵便 (ゆうびん, mail/postal service) + 局 (きょく, bureau/office)—marked with the red 〒 symbol.',
      es: '郵便 (ゆうびん, correo postal) + 局 (きょく, oficina): siempre identificada con el símbolo rojo 〒.',
    },
  },
  {
    id: 'rw-j-21-denwabangou',
    system: 'kanji',
    chapter: 14,
    category: { en: 'Daily Life & Plans', es: 'Vida diaria y planes' },
    jp: {
      ruby: '電話番号[でんわばんごう]',
      kana: 'でんわばんごう',
      romaji: 'denwabangou',
      tts: 'でんわばんごう',
    },
    meaning: { en: 'Telephone number', es: 'Número de teléfono' },
    hint: {
      en: 'Split into 2 familiar pairs: 電話 (でんわ, telephone) + 番号 (ばんごう, number).',
      es: 'Divídelo en dos pares conocidos: 電話 (でんわ, teléfono) + 番号 (ばんごう, número).',
    },
  },
  {
    id: 'rw-j-22-tanjoubi',
    system: 'kanji',
    chapter: 5,
    category: { en: 'Daily Life & Plans', es: 'Vida diaria y planes' },
    jp: {
      ruby: '誕生日[たんじょうび]',
      kana: 'たんじょうび',
      romaji: 'tanjoubi',
      tts: 'たんじょうび',
    },
    meaning: { en: 'Birthday', es: 'Cumpleaños' },
    hint: {
      en: '誕生 (たんじょう, birth) + 日 (び, day, voiced from ひ)—used in お誕生日おめでとう!',
      es: '誕生 (たんじょう, nacimiento) + 日 (び, día, con dakuten): la palabra clave de お誕生日おめでとう.',
    },
  },
  {
    id: 'rw-j-23-kazoku',
    system: 'kanji',
    chapter: 5,
    category: { en: 'People & Family', es: 'Personas y familia' },
    jp: {
      ruby: '家族[かぞく]',
      kana: 'かぞく',
      romaji: 'kazoku',
      tts: 'かぞく',
    },
    meaning: { en: 'Family', es: 'Familia' },
    hint: {
      en: '家 (か, house/home) + 族 (ぞく, clan/group)—use 家族 for your own family and ご家族 for someone else’s.',
      es: '家 (か, hogar) + 族 (ぞく, grupo familiar): usa 家族 para tu familia y ご家族 para la de otra persona.',
    },
  },
  {
    id: 'rw-j-24-ryoushin',
    system: 'kanji',
    chapter: 11,
    category: { en: 'People & Family', es: 'Personas y familia' },
    jp: {
      ruby: '両親[りょうしん]',
      kana: 'りょうしん',
      romaji: 'ryoushin',
      tts: 'りょうしん',
    },
    meaning: { en: 'Parents (both)', es: 'Padres (mamá y papá)' },
    hint: {
      en: '両 (りょう, both) + 親 (しん, parent)—means both mother and father together.',
      es: '両 (りょう, ambos) + 親 (しん, progenitor): se refiere a mamá y papá juntos.',
    },
  },
  {
    id: 'rw-j-25-kisetsu',
    system: 'kanji',
    chapter: 12,
    category: { en: 'Nature & Seasons', es: 'Naturaleza y estaciones' },
    jp: {
      ruby: '季節[きせつ]',
      kana: 'きせつ',
      romaji: 'kisetsu',
      tts: 'きせつ',
    },
    meaning: { en: 'Season (of the year)', es: 'Estación del año' },
    hint: {
      en: '季 (き, season) + 節 (せつ, period/node)—covers 春 (spring), 夏 (summer), 秋 (autumn), and 冬 (winter).',
      es: '季 (き, temporada) + 節 (せつ, período): abarca 春 (primavera), 夏 (verano), 秋 (otoño) y 冬 (invierno).',
    },
  },
  {
    id: 'rw-j-26-momiji',
    system: 'kanji',
    chapter: 12,
    category: { en: 'Nature & Seasons', es: 'Naturaleza y estaciones' },
    jp: {
      ruby: '紅葉[もみじ]',
      kana: 'もみじ',
      romaji: 'momiji',
      tts: 'もみじ',
    },
    meaning: { en: 'Autumn leaves / Japanese maple', es: 'Hojas de otoño / Arce japonés' },
    hint: {
      en: 'Special kun’yomi reading: 紅 (crimson) + 葉 (leaf) reads もみじ for red autumn maples (also こうよう for autumn foliage in general).',
      es: 'Lectura especial muy usada en Japón: 紅 (carmesí) + 葉 (hoja) se lee もみじ para el arce rojo de otoño.',
    },
  },
  {
    id: 'rw-j-27-eigakan',
    system: 'kanji',
    chapter: 13,
    category: { en: 'City & Public Signs', es: 'Ciudad y carteles públicos' },
    jp: {
      ruby: '映画館[えいがかん]',
      kana: 'えいがかん',
      romaji: 'eigakan',
      tts: 'えいがかん',
    },
    meaning: { en: 'Movie theater / Cinema', es: 'Cine' },
    hint: {
      en: '映画 (えいが, movie) + 館 (かん, public building)—just like 図書館 and 美術館!',
      es: '映画 (えいが, película) + 館 (かん, edificio público): igual que 図書館 y 美術館.',
    },
  },
  {
    id: 'rw-j-28-shiyakusho',
    system: 'kanji',
    chapter: 13,
    category: { en: 'City & Public Signs', es: 'Ciudad y carteles públicos' },
    jp: {
      ruby: '市役所[しやくしょ]',
      kana: 'しやくしょ',
      romaji: 'shiyakusho',
      tts: 'しやくしょ',
    },
    meaning: { en: 'City hall / Municipal office', es: 'Municipalidad / Edificio municipal' },
    hint: {
      en: '市 (し, city) + 役 (やく, public duty) + 所 (しょ, office)—where residents register their address in Japan.',
      es: '市 (し, ciudad) + 役 (やく, función pública) + 所 (しょ, oficina): el edificio municipal en Japón.',
    },
  },
];

/**
 * 25 additional unique Minna no Nihongo I (Ch. 1–25) Kanji entries,
 * strictly disjoint from the 100 base kanji in KANJI_N5_ENTRIES.
 */
export const EXTRA_KANJI_N5_ENTRIES: KanjiEntry[] = [
  // ===================== CH. 1–5 (4) =====================
  {
    id: 'k-101-shitsu',
    kanji: '室',
    group: 'ch1-5',
    chapter: 3,
    meaning: { en: 'Room / Chamber', es: 'Sala / Aula' },
    onyomi: ['シツ'],
    kunyomi: ['むろ'],
    primaryReading: 'しつ',
    examples: [
      {
        jp: {
          ruby: '教室[きょうしつ]',
          kana: 'きょうしつ',
          romaji: 'kyoushitsu',
          tts: 'きょうしつ',
        },
        meaning: { en: 'Classroom', es: 'Aula / Salón de clase' },
      },
      {
        jp: {
          ruby: '会議室[かいぎしつ]',
          kana: 'かいぎしつ',
          romaji: 'kaigishitsu',
          tts: 'かいぎしつ',
        },
        meaning: { en: 'Conference room', es: 'Sala de reuniones' },
      },
    ],
    hint: {
      en: 'A roof (宀) over 至 (arrive)—an indoor room where people gather and arrive.',
      es: 'Un techo (宀) sobre 至 (llegar): una sala cerrada adonde llegan las personas.',
    },
    strokes: 9,
  },
  {
    id: 'k-102-kai',
    kanji: '階',
    group: 'ch1-5',
    chapter: 3,
    meaning: { en: 'Floor / Story / Level', es: 'Piso / Planta' },
    onyomi: ['カイ'],
    kunyomi: [],
    primaryReading: 'かい',
    examples: [
      {
        jp: {
          ruby: '二階[にかい]',
          kana: 'にかい',
          romaji: 'nikai',
          tts: 'にかい',
        },
        meaning: { en: 'Second floor', es: 'Segundo piso' },
      },
      {
        jp: {
          ruby: '何階[なんがい]',
          kana: 'なんがい',
          romaji: 'nangai',
          tts: 'なんがい',
        },
        meaning: { en: 'Which floor?', es: '¿Qué piso?' },
      },
    ],
    hint: {
      en: 'Steps/mound (阝) on the left with 皆 (everyone) on the right—stairs leading up to every floor.',
      es: 'Escalones (阝) a la izquierda junto a 皆 (todos): pisos y escaleras de un edificio.',
    },
    strokes: 12,
  },
  {
    id: 'k-103-kan',
    kanji: '館',
    group: 'ch1-5',
    chapter: 4,
    meaning: { en: 'Public building / Hall', es: 'Edificio público / Museo' },
    onyomi: ['カン'],
    kunyomi: ['やかた'],
    primaryReading: 'かん',
    examples: [
      {
        jp: {
          ruby: '図書館[としょかん]',
          kana: 'としょかん',
          romaji: 'toshokan',
          tts: 'としょかん',
        },
        meaning: { en: 'Library', es: 'Biblioteca' },
      },
      {
        jp: {
          ruby: '美術館[びじゅつかん]',
          kana: 'びじゅつかん',
          romaji: 'bijutsukan',
          tts: 'びじゅつかん',
        },
        meaning: { en: 'Art museum', es: 'Museo de arte' },
      },
    ],
    hint: {
      en: 'Food/hospitality (飠) beside an official hall (官)—originally a grand inn, now used for museums, libraries, and cinemas.',
      es: 'Hospitalidad (飠) junto a un recinto oficial (官): se usa en bibliotecas, museos y cines.',
    },
    strokes: 16,
  },
  {
    id: 'k-104-aruku',
    kanji: '歩',
    group: 'ch1-5',
    chapter: 5,
    meaning: { en: 'Walk / Step', es: 'Caminar / Paso' },
    onyomi: ['ホ', 'ブ'],
    kunyomi: ['ある.く', 'あゆ.む'],
    primaryReading: 'あるく / ほ',
    examples: [
      {
        jp: {
          ruby: '歩[ある]きます',
          kana: 'あるきます',
          romaji: 'arukimasu',
          tts: 'あるきます',
        },
        meaning: { en: 'To walk', es: 'Caminar' },
      },
      {
        jp: {
          ruby: '散歩[さんぽ]',
          kana: 'さんぽ',
          romaji: 'sanpo',
          tts: 'さんぽ',
        },
        meaning: { en: 'Stroll / Walk', es: 'Paseo / Caminata' },
      },
    ],
    hint: {
      en: 'Stop (止) stacked over little (少)—taking small, steady steps forward as you walk.',
      es: 'Detenerse (止) sobre poco (少): avanzar paso a paso con calma.',
    },
    strokes: 8,
  },

  // ===================== CH. 6–10 (6) =====================
  {
    id: 'k-105-toru',
    kanji: '撮',
    group: 'ch6-10',
    chapter: 6,
    meaning: { en: 'Take a photo / Film', es: 'Sacar foto / Filmar' },
    onyomi: ['サツ'],
    kunyomi: ['と.る'],
    primaryReading: 'とる / とります',
    examples: [
      {
        jp: {
          ruby: '写真[しゃしん]を 撮[と]ります',
          kana: 'しゃしんを とります',
          romaji: 'shashin o torimasu',
          tts: 'しゃしんをとります',
        },
        meaning: { en: 'To take a photo', es: 'Sacar una foto' },
      },
      {
        jp: {
          ruby: '撮影[さつえい]',
          kana: 'さつえい',
          romaji: 'satsuei',
          tts: 'さつえい',
        },
        meaning: { en: 'Photography / Filming', es: 'Fotografía / Filmación' },
      },
    ],
    hint: {
      en: 'A hand (扌) capturing the very best (最) moment—the exact verb for taking photos!',
      es: 'Una mano (扌) atrapando lo mejor (最) de un instante: el verbo exacto para sacar fotos.',
    },
    strokes: 15,
  },
  {
    id: 'k-106-kasu',
    kanji: '貸',
    group: 'ch6-10',
    chapter: 7,
    meaning: { en: 'Lend / Rent out', es: 'Prestar / Alquilar' },
    onyomi: ['タイ'],
    kunyomi: ['か.す'],
    primaryReading: 'かす / かします',
    examples: [
      {
        jp: {
          ruby: '貸[か]します',
          kana: 'かします',
          romaji: 'kashimasu',
          tts: 'かします',
        },
        meaning: { en: 'To lend / rent out', es: 'Prestar / Alquilar (dar)' },
      },
      {
        jp: {
          ruby: '貸[か]し出[だ]し',
          kana: 'かしだし',
          romaji: 'kashidashi',
          tts: 'かしだし',
        },
        meaning: { en: 'Lending / Rental checkout', es: 'Préstamo / Alquiler' },
      },
    ],
    hint: {
      en: 'Substitute/hand over (代) above money/shell (貝)—handing money or an item out to someone.',
      es: 'Reemplazar o entregar (代) sobre moneda antigua (貝): prestar algo o darlo en alquiler.',
    },
    strokes: 12,
  },
  {
    id: 'k-107-kariru',
    kanji: '借',
    group: 'ch6-10',
    chapter: 7,
    meaning: { en: 'Borrow / Rent', es: 'Pedir prestado / Alquilar' },
    onyomi: ['シャク'],
    kunyomi: ['か.りる'],
    primaryReading: 'かりる / かります',
    examples: [
      {
        jp: {
          ruby: '借[か]ります',
          kana: 'かります',
          romaji: 'karimasu',
          tts: 'かります',
        },
        meaning: { en: 'To borrow / rent', es: 'Pedir prestado / Alquilar' },
      },
      {
        jp: {
          ruby: '借[か]り物[もの]',
          kana: 'かりもの',
          romaji: 'karimono',
          tts: 'かりもの',
        },
        meaning: { en: 'Borrowed item', es: 'Objeto prestado' },
      },
    ],
    hint: {
      en: 'A person (亻) beside "past days" (昔)—remembering what you borrowed from a friend earlier.',
      es: 'Una persona (亻) junto a «antes» (昔): recordar lo que pediste prestado.',
    },
    strokes: 10,
  },
  {
    id: 'k-108-uta',
    kanji: '歌',
    group: 'ch6-10',
    chapter: 9,
    meaning: { en: 'Song / Sing', es: 'Canción / Cantar' },
    onyomi: ['カ'],
    kunyomi: ['うた', 'うた.う'],
    primaryReading: 'うた / うたいます',
    examples: [
      {
        jp: {
          ruby: '歌[うた]',
          kana: 'うた',
          romaji: 'uta',
          tts: 'うた',
        },
        meaning: { en: 'Song', es: 'Canción' },
      },
      {
        jp: {
          ruby: '歌[うた]います',
          kana: 'うたいます',
          romaji: 'utaimasu',
          tts: 'うたいます',
        },
        meaning: { en: 'To sing', es: 'Cantar' },
      },
    ],
    hint: {
      en: 'Two stacked "possible" melodies (可 + 可) beside a wide-open singing mouth (欠)!',
      es: 'Dos melodías apiladas (可 + 可) junto a una boca bien abierta cantando (欠).',
    },
    strokes: 14,
  },
  {
    id: 'k-109-inu',
    kanji: '犬',
    group: 'ch6-10',
    chapter: 10,
    meaning: { en: 'Dog', es: 'Perro' },
    onyomi: ['ケン'],
    kunyomi: ['いぬ'],
    primaryReading: 'いぬ',
    examples: [
      {
        jp: {
          ruby: '犬[いぬ]',
          kana: 'いぬ',
          romaji: 'inu',
          tts: 'いぬ',
        },
        meaning: { en: 'Dog', es: 'Perro' },
      },
      {
        jp: {
          ruby: '子犬[こいぬ]',
          kana: 'こいぬ',
          romaji: 'koinu',
          tts: 'こいぬ',
        },
        meaning: { en: 'Puppy', es: 'Cachorro' },
      },
    ],
    hint: {
      en: 'Just like 大 (big) with a single dot perched on its right shoulder—like a dog’s perked ear!',
      es: 'Igual que 大 (grande), pero con un punto arriba a la derecha como la oreja parada de un perro.',
    },
    strokes: 4,
  },
  {
    id: 'k-110-mado',
    kanji: '窓',
    group: 'ch6-10',
    chapter: 10,
    meaning: { en: 'Window', es: 'Ventana' },
    onyomi: ['ソウ'],
    kunyomi: ['まど'],
    primaryReading: 'まど',
    examples: [
      {
        jp: {
          ruby: '窓[まど]',
          kana: 'まど',
          romaji: 'mado',
          tts: 'まど',
        },
        meaning: { en: 'Window', es: 'Ventana' },
      },
      {
        jp: {
          ruby: '窓口[まどぐち]',
          kana: 'まどぐち',
          romaji: 'madoguchi',
          tts: 'まどぐち',
        },
        meaning: { en: 'Ticket window / Service counter', es: 'Ventanilla de atención / Boletería' },
      },
    ],
    hint: {
      en: 'An opening/hole (穴) high in the wall letting fresh air reach your heart (心)—a window!',
      es: 'Una abertura (穴) arriba que deja entrar luz y aire hacia el corazón (心): una ventana.',
    },
    strokes: 11,
  },

  // ===================== CH. 11–15 (8) =====================
  {
    id: 'k-111-oyogu',
    kanji: '泳',
    group: 'ch11-15',
    chapter: 13,
    meaning: { en: 'Swim', es: 'Nadar' },
    onyomi: ['エイ'],
    kunyomi: ['およ.ぐ'],
    primaryReading: 'およぐ / およぎます',
    examples: [
      {
        jp: {
          ruby: '泳[およ]ぎます',
          kana: 'およぎます',
          romaji: 'oyogimasu',
          tts: 'およぎます',
        },
        meaning: { en: 'To swim', es: 'Nadar' },
      },
      {
        jp: {
          ruby: '水泳[すいえい]',
          kana: 'すいえい',
          romaji: 'suiei',
          tts: 'すいえい',
        },
        meaning: { en: 'Swimming (sport)', es: 'Natación' },
      },
    ],
    hint: {
      en: 'Water drops (氵) on the left plus flowing eternity (永) on the right—gliding smoothly through water.',
      es: 'Gotas de agua (氵) a la izquierda junto a un flujo continuo (永): deslizarse nadando en el agua.',
    },
    strokes: 8,
  },
  {
    id: 'k-112-asobu',
    kanji: '遊',
    group: 'ch11-15',
    chapter: 13,
    meaning: { en: 'Play / Hang out', es: 'Jugar / Pasear' },
    onyomi: ['ユウ', 'ユ'],
    kunyomi: ['あそ.ぶ'],
    primaryReading: 'あそぶ / あそびます',
    examples: [
      {
        jp: {
          ruby: '遊[あそ]びます',
          kana: 'あそびます',
          romaji: 'asobimasu',
          tts: 'あそびます',
        },
        meaning: { en: 'To play / hang out', es: 'Jugar / Salir a pasear' },
      },
      {
        jp: {
          ruby: '遊園地[ゆうえんち]',
          kana: 'ゆうえんち',
          romaji: 'yuuenchi',
          tts: 'ゆうえんち',
        },
        meaning: { en: 'Amusement park', es: 'Parque de diversiones' },
      },
    ],
    hint: {
      en: 'A child (子) roaming freely under a waving banner (方) along a road (辶)—playing and having fun!',
      es: 'Un niño (子) recorriendo un camino (辶) bajo una bandera (方): jugar y divertirse.',
    },
    strokes: 12,
  },
  {
    id: 'k-113-tsukareru',
    kanji: '疲',
    group: 'ch11-15',
    chapter: 13,
    meaning: { en: 'Get tired / Fatigue', es: 'Cansarse / Cansancio' },
    onyomi: ['ヒ'],
    kunyomi: ['つか.れる'],
    primaryReading: 'つかれる / つかれました',
    examples: [
      {
        jp: {
          ruby: '疲[つか]れました',
          kana: 'つかれました',
          romaji: 'tsukaremashita',
          tts: 'つかれました',
        },
        meaning: { en: 'I am tired / got tired', es: 'Estoy cansado / Me cansé' },
      },
      {
        jp: {
          ruby: '疲[つか]れ',
          kana: 'つかれ',
          romaji: 'tsukare',
          tts: 'つかれ',
        },
        meaning: { en: 'Fatigue / Tiredness', es: 'Cansancio / Fatiga' },
      },
    ],
    hint: {
      en: 'The sickness/weariness canopy (疒) draped over skin/body (皮)—feeling worn out after a long day.',
      es: 'El radical de malestar (疒) cubriendo el cuerpo/piel (皮): agotamiento tras un día largo.',
    },
    strokes: 10,
  },
  {
    id: 'k-114-kon',
    kanji: '婚',
    group: 'ch11-15',
    chapter: 13,
    meaning: { en: 'Marriage / Marry', es: 'Matrimonio / Casarse' },
    onyomi: ['コン'],
    kunyomi: [],
    primaryReading: 'こん',
    examples: [
      {
        jp: {
          ruby: '結婚[けっこん]',
          kana: 'けっこん',
          romaji: 'kekkon',
          tts: 'けっこん',
        },
        meaning: { en: 'Marriage', es: 'Matrimonio / Casamiento' },
      },
      {
        jp: {
          ruby: '新婚[しんこん]',
          kana: 'しんこん',
          romaji: 'shinkon',
          tts: 'しんこん',
        },
        meaning: { en: 'Newlywed', es: 'Recién casados' },
      },
    ],
    hint: {
      en: 'Woman (女) on the left beside dusk (昏, family name + sun)—traditionally weddings were celebrated at twilight.',
      es: 'Mujer (女) a la izquierda junto al atardecer (昏): las bodas tradicionales se celebraban al caer la tarde.',
    },
    strokes: 11,
  },
  {
    id: 'k-115-san',
    kanji: '散',
    group: 'ch11-15',
    chapter: 13,
    meaning: { en: 'Scatter / Stroll', es: 'Pasear / Dispersarse' },
    onyomi: ['サン'],
    kunyomi: ['ち.る', 'ち.らす'],
    primaryReading: 'さん / ちる',
    examples: [
      {
        jp: {
          ruby: '散歩[さんぽ]',
          kana: 'さんぽ',
          romaji: 'sanpo',
          tts: 'さんぽ',
        },
        meaning: { en: 'Stroll / Walk', es: 'Paseo / Caminata' },
      },
      {
        jp: {
          ruby: '桜[さくら]が 散[ち]ります',
          kana: 'さくらが ちります',
          romaji: 'sakura ga chirimasu',
          tts: 'さくらがちります',
        },
        meaning: { en: 'Cherry blossoms fall / scatter', es: 'Los cerezos sueltan sus pétalos' },
      },
    ],
    hint: {
      en: 'Used both for drifting cherry petals (散る) and wandering leisurely on a stroll (散歩).',
      es: 'Se usa tanto para los pétalos que caen suavemente (散る) como para salir a pasear sin rumbo (散歩).',
    },
    strokes: 12,
  },
  {
    id: 'k-116-tomeru',
    kanji: '止',
    group: 'ch11-15',
    chapter: 14,
    meaning: { en: 'Stop / Halt', es: 'Detener / Parar' },
    onyomi: ['シ'],
    kunyomi: ['と.まる', 'と.める'],
    primaryReading: 'とめる / とまる',
    examples: [
      {
        jp: {
          ruby: '止[と]めます',
          kana: 'とめます',
          romaji: 'tomemasu',
          tts: 'とめます',
        },
        meaning: { en: 'To stop / park (something)', es: 'Detener / Estacionar' },
      },
      {
        jp: {
          ruby: '止[と]まります',
          kana: 'とまります',
          romaji: 'tomarimasu',
          tts: 'とまります',
        },
        meaning: { en: 'To stop (by itself)', es: 'Detenerse / Parar' },
      },
    ],
    hint: {
      en: 'Originally a footprint planted firmly on the ground—you will see 止まれ on every red stop sign in Japan!',
      es: 'Originalmente una huella plantada firme en el suelo: aparece en cada señal roja de 止まれ («Pare») en Japón.',
    },
    strokes: 4,
  },
  {
    id: 'k-117-shi',
    kanji: '市',
    group: 'ch11-15',
    chapter: 13,
    meaning: { en: 'City / Market', es: 'Ciudad / Mercado' },
    onyomi: ['シ'],
    kunyomi: ['いち'],
    primaryReading: 'し / いち',
    examples: [
      {
        jp: {
          ruby: '市役所[しやくしょ]',
          kana: 'しやくしょ',
          romaji: 'shiyakusho',
          tts: 'しやくしょ',
        },
        meaning: { en: 'City hall', es: 'Municipalidad' },
      },
      {
        jp: {
          ruby: '市民[しみん]',
          kana: 'しみん',
          romaji: 'shimin',
          tts: 'しみん',
        },
        meaning: { en: 'Citizen / City resident', es: 'Ciudadano / Residente' },
      },
    ],
    hint: {
      en: 'A market stall canopy (亠) over a hanging cloth banner (巾)—bustling town markets grew into cities.',
      es: 'Un toldo de puesto callejero (亠) sobre una tela colgada (巾): los mercados dieron origen a las ciudades.',
    },
    strokes: 5,
  },
  {
    id: 'k-125-mon',
    kanji: '門',
    group: 'ch11-15',
    chapter: 15,
    meaning: { en: 'Gate', es: 'Portón / Puerta' },
    onyomi: ['モン'],
    kunyomi: ['かど'],
    primaryReading: 'もん',
    examples: [
      {
        jp: {
          ruby: '正門[せいもん]',
          kana: 'せいもん',
          romaji: 'seimon',
          tts: 'せいもん',
        },
        meaning: { en: 'Main gate', es: 'Portón principal' },
      },
      {
        jp: {
          ruby: '専門[せんもん]',
          kana: 'せんもん',
          romaji: 'senmon',
          tts: 'せんもん',
        },
        meaning: { en: 'Specialty / Academic major', es: 'Especialidad / Carrera' },
      },
    ],
    hint: {
      en: 'Two symmetrical swinging doors standing face to face—the classic gate radical inside 間 and 聞!',
      es: 'Dos hojas simétricas de portón enfrentadas: es el marco que también aparece en 間 y 聞.',
    },
    strokes: 8,
  },

  // ===================== CH. 16–25 (7) =====================
  {
    id: 'k-118-arau',
    kanji: '洗',
    group: 'ch16-25',
    chapter: 18,
    meaning: { en: 'Wash', es: 'Lavar' },
    onyomi: ['セン'],
    kunyomi: ['あら.う'],
    primaryReading: 'あらう / あらいます',
    examples: [
      {
        jp: {
          ruby: '洗[あら]います',
          kana: 'あらいます',
          romaji: 'araimasu',
          tts: 'あらいます',
        },
        meaning: { en: 'To wash', es: 'Lavar' },
      },
      {
        jp: {
          ruby: 'お手洗[てあら]い',
          kana: 'おてあらい',
          romaji: 'otearai',
          tts: 'おてあらい',
        },
        meaning: { en: 'Restroom ("hand-washing place")', es: 'Baño (lit. lugar para lavarse las manos)' },
      },
    ],
    hint: {
      en: 'Water drops (氵) beside first (先)—the very first thing you do with water when coming home: wash up!',
      es: 'Gotas de agua (氵) junto a primero (先): lo primero al llegar a casa es lavarse las manos.',
    },
    strokes: 9,
  },
  {
    id: 'k-119-kaesu',
    kanji: '返',
    group: 'ch16-25',
    chapter: 17,
    meaning: { en: 'Return (an item) / Reply', es: 'Devolver / Responder' },
    onyomi: ['ヘン'],
    kunyomi: ['かえ.す', 'かえ.る'],
    primaryReading: 'かえす / かえします',
    examples: [
      {
        jp: {
          ruby: '返[かえ]します',
          kana: 'かえします',
          romaji: 'kaeshimasu',
          tts: 'かえします',
        },
        meaning: { en: 'To return (something)', es: 'Devolver algo' },
      },
      {
        jp: {
          ruby: '返事[へんじ]',
          kana: 'へんじ',
          romaji: 'henji',
          tts: 'へんじ',
        },
        meaning: { en: 'Reply / Answer', es: 'Respuesta' },
      },
    ],
    hint: {
      en: 'Reverse/turn back (反) on a road (辶)—sending an item or a message right back where it came from.',
      es: 'Dar la vuelta (反) en un camino (辶): enviar un objeto o una respuesta de regreso.',
    },
    strokes: 7,
  },
  {
    id: 'k-120-noboru',
    kanji: '登',
    group: 'ch16-25',
    chapter: 19,
    meaning: { en: 'Climb / Ascend', es: 'Subir / Escalar' },
    onyomi: ['トウ', 'ト'],
    kunyomi: ['のぼ.る'],
    primaryReading: 'のぼる / のぼります',
    examples: [
      {
        jp: {
          ruby: '山[やま]に 登[のぼ]ります',
          kana: 'やまに のぼります',
          romaji: 'yama ni noborimasu',
          tts: 'やまにのぼります',
        },
        meaning: { en: 'To climb a mountain', es: 'Subir una montaña' },
      },
      {
        jp: {
          ruby: '登山[とざん]',
          kana: 'とざん',
          romaji: 'tozan',
          tts: 'とざん',
        },
        meaning: { en: 'Mountain climbing / Hiking', es: 'Montañismo / Senderismo' },
      },
    ],
    hint: {
      en: 'Two climbing feet (癶) stepping up onto a high ceremonial platform (豆)—ascending to the peak!',
      es: 'Dos pies subiendo (癶) sobre un pedestal alto (豆): escalar hacia la cima.',
    },
    strokes: 12,
  },
  {
    id: 'k-121-tomaru',
    kanji: '泊',
    group: 'ch16-25',
    chapter: 19,
    meaning: { en: 'Stay overnight', es: 'Alojarse / Pasar la noche' },
    onyomi: ['ハク'],
    kunyomi: ['と.まる', 'と.める'],
    primaryReading: 'とまる / とまります',
    examples: [
      {
        jp: {
          ruby: '泊[と]まります',
          kana: 'とまります',
          romaji: 'tomarimasu',
          tts: 'とまります',
        },
        meaning: { en: 'To stay overnight (at a hotel)', es: 'Alojarse / Pasar la noche' },
      },
      {
        jp: {
          ruby: '一泊[いっぱく]',
          kana: 'いっぱく',
          romaji: 'ippaku',
          tts: 'いっぱく',
        },
        meaning: { en: 'One night’s stay', es: 'Una noche de estadía' },
      },
    ],
    hint: {
      en: 'Water (氵) beside crisp white sheets (白)—dropping anchor at a port or resting overnight at a hotel.',
      es: 'Agua (氵) junto a sábanas blancas (白): detenerse a pasar la noche en un hotel o posada.',
    },
    strokes: 8,
  },
  {
    id: 'k-122-futoi',
    kanji: '太',
    group: 'ch16-25',
    chapter: 22,
    meaning: { en: 'Thick / Plump / Great', es: 'Grueso / Gordo' },
    onyomi: ['タイ', 'タ'],
    kunyomi: ['ふと.い', 'ふと.る'],
    primaryReading: 'ふとい / たい',
    examples: [
      {
        jp: {
          ruby: '太[ふと]い',
          kana: 'ふとい',
          romaji: 'futoi',
          tts: 'ふとい',
        },
        meaning: { en: 'Thick / Fat', es: 'Grueso / Ancho' },
      },
      {
        jp: {
          ruby: '太陽[たいよう]',
          kana: 'たいよう',
          romaji: 'taiyou',
          tts: 'たいよう',
        },
        meaning: { en: 'The sun', es: 'El sol' },
      },
    ],
    hint: {
      en: 'Big (大) with an extra dot placed low between the legs—even bigger and thicker than 大!',
      es: 'Grande (大) con un punto extra abajo entre las piernas: aún más grueso y amplio que 大.',
    },
    strokes: 4,
  },
  {
    id: 'k-123-osu',
    kanji: '押',
    group: 'ch16-25',
    chapter: 16,
    meaning: { en: 'Push / Press', es: 'Empujar / Presionar' },
    onyomi: ['オウ'],
    kunyomi: ['お.す'],
    primaryReading: 'おす / おします',
    examples: [
      {
        jp: {
          ruby: '押[お]します',
          kana: 'おします',
          romaji: 'oshimasu',
          tts: 'おします',
        },
        meaning: { en: 'To push / press', es: 'Empujar / Apretar' },
      },
      {
        jp: {
          ruby: '押[お]しボタン',
          kana: 'おしボタン',
          romaji: 'oshibotan',
          tts: 'おしぼたん',
        },
        meaning: { en: 'Push button', es: 'Botón pulsador' },
      },
    ],
    hint: {
      en: 'A hand (扌) pressing squarely against a flat shield/panel (甲)—spot 押す on doors and crosswalk buttons!',
      es: 'Una mano (扌) empujando contra un panel plano (甲): verás 押す en puertas y botones de semáforos.',
    },
    strokes: 8,
  },
  {
    id: 'k-124-hiku',
    kanji: '引',
    group: 'ch16-25',
    chapter: 23,
    meaning: { en: 'Pull / Draw / Look up', es: 'Tirar / Consultar' },
    onyomi: ['イン'],
    kunyomi: ['ひ.く', 'ひ.ける'],
    primaryReading: 'ひく / ひきます',
    examples: [
      {
        jp: {
          ruby: '引[ひ]きます',
          kana: 'ひきます',
          romaji: 'hikimasu',
          tts: 'ひきます',
        },
        meaning: { en: 'To pull / look up (in a dictionary)', es: 'Tirar / Buscar (en el diccionario)' },
      },
      {
        jp: {
          ruby: '引[ひ]っ越[こ]し',
          kana: 'ひっこし',
          romaji: 'hikkoshi',
          tts: 'ひっこし',
        },
        meaning: { en: 'Moving house', es: 'Mudanza' },
      },
    ],
    hint: {
      en: 'A bow (弓) next to a taut vertical string (丨)—drawing a bowstring back toward yourself! Seen as 引く on doors.',
      es: 'Un arco (弓) junto a una cuerda tensa (丨): tirar hacia uno mismo. En puertas se lee 引く («Tire»).',
    },
    strokes: 4,
  },
];
