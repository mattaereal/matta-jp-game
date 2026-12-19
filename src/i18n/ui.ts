import type { Lang } from '../types/game';

export const UI_TEXT = {
  brandSub: {
    en: 'Minna no Nihongo I · Ch. 1–25 Companion',
    es: 'Minna no Nihongo I · Cap. 1–25',
  },
  navStory: {
    en: 'Story',
    es: 'Historia',
  },
  navVisual: {
    en: 'Visual Match',
    es: 'Visual',
  },
  chapter13Tab: {
    en: 'Ch. 13 · Desires',
    es: 'Cap. 13 · Deseos',
  },
  chapter14Tab: {
    en: 'Ch. 14 · て-Form',
    es: 'Cap. 14 · Forma て',
  },
  navArcade: {
    en: 'Review Arcade',
    es: 'Repaso',
  },
  navNotebook: {
    en: 'Notebook & SRS',
    es: 'Cuaderno',
  },
  scriptLabel: {
    en: 'Script',
    es: 'Escritura',
  },
  scriptRomaji: {
    en: 'Romaji',
    es: 'Romaji',
  },
  scriptKana: {
    en: 'Kana',
    es: 'Kana',
  },
  scriptFurigana: {
    en: 'Furigana',
    es: 'Furigana',
  },
  scriptKanji: {
    en: 'Kanji',
    es: 'Kanji',
  },
  audioOn: {
    en: 'Voice On',
    es: 'Voz Activa',
  },
  audioOff: {
    en: 'Muted',
    es: 'Silencio',
  },
  audioEngineNeural: {
    en: 'HD Japanese Voice',
    es: 'Voz Japonesa HD',
  },
  audioEngineWebSpeech: {
    en: 'Browser Voice',
    es: 'Voz del Navegador',
  },
  audioEngineNoJaVoice: {
    en: 'Browser voice (no ja-JP voice installed)',
    es: 'Voz del navegador (sin voz japonesa instalada)',
  },
  audioPlaying: {
    en: 'Playing',
    es: 'Reproduciendo',
  },
  audioAutoplayBlocked: {
    en: 'Click Listen to unlock audio',
    es: 'Toca Escuchar para activar el audio',
  },
  audioErrorPrefix: {
    en: 'Audio error',
    es: 'Error de audio',
  },
  voiceSpeedLabel: {
    en: 'Voice Speed',
    es: 'Velocidad',
  },
  speedNormal: {
    en: '1.0×',
    es: '1.0×',
  },
  speedSlow: {
    en: '0.75× Slow',
    es: '0.75× Lento',
  },
  listen: {
    en: 'Listen',
    es: 'Escuchar',
  },
  exploreTab: {
    en: 'Explore Scene',
    es: 'Explorar',
  },
  dialogueTab: {
    en: 'Story Dialogue',
    es: 'Historia',
  },
  exploreHint: {
    en: 'Click glowing spots in the scene to collect vocabulary stamps and hear Japanese.',
    es: 'Toca los puntos iluminados del lugar para juntar sellos de vocabulario y escuchar japonés.',
  },
  stampsCollected: {
    en: 'Scene Stamps',
    es: 'Sellos del Lugar',
  },
  startDialogue: {
    en: 'Talk to',
    es: 'Hablar con',
  },
  introContinue: {
    en: 'Start Conversation',
    es: 'Empezar Conversación',
  },
  actClear: {
    en: 'Clear!',
    es: '¡Completado!',
  },
  yourTurn: {
    en: 'Your reply',
    es: 'Tu respuesta',
  },
  answerModeTiles: {
    en: 'Color Tiles',
    es: 'Con Colores',
  },
  answerModeClean: {
    en: 'Hard Tiles',
    es: 'Sin Colores',
  },
  answerModeType: {
    en: 'Type Answer',
    es: 'Escribir',
  },
  hideTranslation: {
    en: 'Hide Translation',
    es: 'Ocultar Traducción',
  },
  peekTranslation: {
    en: 'Peek Translation',
    es: 'Ver Traducción',
  },
  listeningFirst: {
    en: 'Listening-First',
    es: 'Modo Escucha',
  },
  showTileGlosses: {
    en: 'Glosses On',
    es: 'Pistas en Fichas',
  },
  hideTileGlosses: {
    en: 'Glosses Off',
    es: 'Sin Pistas',
  },
  goldHankoBadge: {
    en: '特優 · 2× XP',
    es: '特優 · 2× XP',
  },
  goldHankoEarned: {
    en: 'Gold Hanko! Solved cleanly without peeking or hints (2× XP).',
    es: '¡Sello Dorado! Lo resolviste sin pistas ni traducciones (2× XP).',
  },
  trayPlaceholder: {
    en: 'Tap word tiles below in Japanese order...',
    es: 'Arma la oración tocando las fichas en orden japonés...',
  },
  trayReorderHint: {
    en: 'Drag tiles to reorder · Click between tiles to insert · Click a tile to remove',
    es: 'Arrastra para reordenar · Toca entre fichas para insertar · Toca una ficha para quitarla',
  },
  trayInsertAtStart: {
    en: 'Inserting at start',
    es: 'Insertando al inicio',
  },
  trayInsertAtPos: {
    en: 'Inserting at position {n}',
    es: 'Insertando en posición {n}',
  },
  trayInsertEndAction: {
    en: 'Back to end',
    es: 'Ir al final',
  },
  ariaInsertAtStart: {
    en: 'Insert next tile at the start',
    es: 'Insertar la siguiente ficha al inicio',
  },
  ariaInsertAtPos: {
    en: 'Insert next tile at position {n}',
    es: 'Insertar la siguiente ficha en la posición {n}',
  },
  ariaInsertAtEnd: {
    en: 'Return to adding tiles at the end',
    es: 'Volver a agregar fichas al final',
  },
  ariaTrayTileMoveHint: {
    en: 'Click to remove, drag or press Left/Right arrows to reorder',
    es: 'Toca para quitar, arrastra o usa las flechas Izquierda/Derecha para reordenar',
  },
  typePlaceholder: {
    en: 'Type in Hiragana/Kanji or Romaji (e.g. kamera ga hoshii desu)...',
    es: 'Escribe en hiragana, kanji o romaji (ej. kamera ga hoshii desu)...',
  },
  checkAnswer: {
    en: 'Check Answer',
    es: 'Verificar',
  },
  clearTray: {
    en: 'Clear',
    es: 'Limpiar',
  },
  showHint: {
    en: 'Grammar Tip',
    es: 'Pista Gramatical',
  },
  hideHint: {
    en: 'Hide Tip',
    es: 'Ocultar Pista',
  },
  saveToNotebook: {
    en: 'Save to Notebook',
    es: 'Guardar en Cuaderno',
  },
  savedInNotebook: {
    en: 'Saved in Notebook',
    es: 'Guardado',
  },
  correctTitle: {
    en: 'Great Japanese!',
    es: '¡Muy bien!',
  },
  wrongTitle: {
    en: 'Almost — check the grammar!',
    es: '¡Casi! Revisa este detalle:',
  },
  addedToSrs: {
    en: 'Added to your Pocket SRS Notebook for quick review.',
    es: 'Agregado a tu Cuaderno SRS para repasarlo pronto.',
  },
  showAnswer: {
    en: 'Show Answer',
    es: 'Ver Respuesta',
  },
  hideAnswerBanner: {
    en: 'Hide Answer',
    es: 'Ocultar Respuesta',
  },
  correctAnswerLabel: {
    en: 'Correct answer',
    es: 'Respuesta correcta',
  },
  yourAnswerLabel: {
    en: 'Your answer:',
    es: 'Tu respuesta:',
  },
  diagKeyCorrect: {
    en: 'Right spot',
    es: 'Lugar correcto',
  },
  diagKeyMisplaced: {
    en: 'Wrong order',
    es: 'Orden incorrecto',
  },
  diagKeyExtra: {
    en: 'Wrong/extra',
    es: 'Incorrecta/extra',
  },
  nextStep: {
    en: 'Continue',
    es: 'Continuar',
  },
  nextAct: {
    en: 'Next Location',
    es: 'Siguiente Lugar',
  },
  replayAct: {
    en: 'Replay Scene',
    es: 'Repetir Escena',
  },
  episodeCompleteTitle: {
    en: 'Chapter 13 Episode Complete!',
    es: '¡Completaste el Episodio del Capítulo 13!',
  },
  episodeCompleteBody: {
    en: 'You practiced desires (ほしい / たい), movement with purpose (〜へ〜に行きます), and everyday expressions across Tokyo.',
    es: 'Practicaste cómo expresar deseos (ほしい / たい), ir o venir con un propósito (〜へ〜に行きます) y expresiones del día a día en Tokio.',
  },
  ch14EpisodeCompleteTitle: {
    en: 'Chapter 14 Episode Complete!',
    es: '¡Episodio del Cap. 14 Completado!',
  },
  ch14EpisodeCompleteBody: {
    en: 'You mastered て-form requests (〜てください), ongoing actions (〜ています), and polite offers (〜ましょうか) across rainy Tokyo.',
    es: 'Practicaste pedidos con forma て (〜てください), acciones en curso (〜ています) y ofrecimientos amables (〜ましょうか) por Tokio bajo la lluvia.',
  },
  goToArcade: {
    en: 'Open Review Arcade',
    es: 'Ir al Arcade de Repaso',
  },

  // Branching Desires & Keepsakes
  branchTitle: {
    en: 'Choose Your Desire',
    es: 'Elige qué quieres hoy',
  },
  branchTitleCh14: {
    en: 'Choose How to Help',
    es: 'Elige cómo ayudar',
  },
  branchSubtitle: {
    en: 'Pick what you want — your choice becomes a keepsake carried into later acts!',
    es: 'Escoge lo que prefieras: ¡tu elección se guarda como recuerdo para los próximos actos!',
  },
  keepsakeLabel: {
    en: 'Keepsake',
    es: 'Recuerdo',
  },
  changeChoice: {
    en: 'Change Choice',
    es: 'Cambiar Elección',
  },

  // Interactive Hotspot Puzzles
  puzzleTitle: {
    en: 'Interactive Scene Challenge',
    es: 'Desafío Interactivo',
  },
  puzzleTryAgain: {
    en: 'Not quite — listen closely and try another option!',
    es: '¡Casi! Escucha bien y prueba otra opción.',
  },
  puzzleSuccess: {
    en: 'Stamp Earned!',
    es: '¡Ganaste un Sello!',
  },
  puzzleSolvedBadge: {
    en: 'Solved',
    es: 'Resuelto',
  },

  // Tokyo Stamp Book & Diary Postcards
  stampBookTitle: {
    en: 'Tokyo Stamp Book (スタンプ帳)',
    es: 'Álbum de Sellos de Tokio (スタンプ帳)',
  },
  stampBookSubtitle: {
    en: 'Collect scene stamps and clear acts to unlock Tokyo diary postcards.',
    es: 'Junta los sellos de cada lugar y completa los actos para desbloquear postales de tu diario en Tokio.',
  },
  stampBookButton: {
    en: 'Stamp Book',
    es: 'Sellos',
  },
  diaryPostcardTitle: {
    en: 'Diary Postcard',
    es: 'Postal del Diario',
  },
  stampLocked: {
    en: 'Explore scenes & solve challenges to earn this stamp.',
    es: 'Explora el lugar y resuelve los desafíos para conseguir este sello.',
  },
  closeLabel: {
    en: 'Close',
    es: 'Cerrar',
  },

  // Review Arcade & Sub-Modes
  arcadeTitle: {
    en: 'Memory Flashback Arcade',
    es: 'Arcade de Repaso (Cap. 1–25)',
  },
  arcadeSubtitle: {
    en: 'Keep every Minna no Nihongo chapter razor-sharp alongside your classes. Switch between Flashback, Verb Stem Forge, and Particle Rush!',
    es: 'Mantén al día todos tus capítulos de Minna no Nihongo junto a tus clases. ¡Alterna entre Repaso Clásico, Forja de Raíces y Lluvia de Partículas!',
  },
  arcadeTabFlashback: {
    en: 'Flashback',
    es: 'Repaso Clásico',
  },
  arcadeTabStemForge: {
    en: 'Verb Stem Forge',
    es: 'Forja de Raíces',
  },
  arcadeTabParticleRush: {
    en: 'Particle Rush 60s',
    es: 'Partículas 60s',
  },
  filterAll: {
    en: 'All Chapters (1–25)',
    es: 'Todo el Libro (1–25)',
  },
  filterCh13: {
    en: 'Ch. 1–3 · Basics & Places',
    es: 'Cap. 1–3 · Bases y Lugares',
  },
  filterCh46: {
    en: 'Ch. 4–6 · Time & Actions',
    es: 'Cap. 4–6 · Horarios y Verbos',
  },
  filterCh79: {
    en: 'Ch. 7–9 · Adj & Likes',
    es: 'Cap. 7–9 · Adj. y Gustos',
  },
  filterCh1012: {
    en: 'Ch. 10–12 · Counters & Comp.',
    es: 'Cap. 10–12 · Contadores y Comp.',
  },
  arcadeFilterTailored: {
    en: 'Up to My Class',
    es: 'Hasta mi Clase',
  },
  arcadeFilter15: {
    en: 'Ch. 1–5 · Basics & Rhythm',
    es: 'Cap. 1–5 · Bases y Rutina',
  },
  arcadeFilter610: {
    en: 'Ch. 6–10 · Verbs & Places',
    es: 'Cap. 6–10 · Verbos y Lugares',
  },
  arcadeFilter1115: {
    en: 'Ch. 11–15 · Desires & て-Form',
    es: 'Cap. 11–15 · Deseos y Forma て',
  },
  arcadeFilter1620: {
    en: 'Ch. 16–20 · Skills & Plain Form',
    es: 'Cap. 16–20 · Habilidades y Llano',
  },
  arcadeFilter2125: {
    en: 'Ch. 21–25 · Opinions & Conditionals',
    es: 'Cap. 21–25 · Opiniones y Cond.',
  },
  streakLabel: {
    en: 'Streak',
    es: 'Racha',
  },
  bestLabel: {
    en: 'Best',
    es: 'Récord',
  },
  skipQuestion: {
    en: 'Skip',
    es: 'Saltar',
  },

  // Verb Stem Forge
  stemForgeTitle: {
    en: 'Verb Stem Forge',
    es: 'Forja de Raíces Verbales',
  },
  stemForgeSubtitle: {
    en: 'Drop ます from each verb and attach the exact Chapter 13 desire or purpose ending.',
    es: 'Quita ます de cada verbo y combínalo con la terminación correcta del Cap. 13 para expresar deseo o propósito.',
  },
  stemForgePrompt: {
    en: 'Forge this meaning:',
    es: 'Arma este significado:',
  },
  stemForgeNext: {
    en: 'Next Verb',
    es: 'Siguiente Verbo',
  },
  stemForgeRestart: {
    en: 'Forge Again',
    es: 'Practicar de Nuevo',
  },
  stemForgeCompleted: {
    en: 'All stems forged!',
    es: '¡Completaste todas las raíces!',
  },
  forgeDeckCh13: {
    en: 'Ch. 13 · Stems & Desires',
    es: 'Cap. 13 · Raíces y Deseos',
  },
  forgeDeckCh14: {
    en: 'Ch. 14 · て-Form Forge',
    es: 'Cap. 14 · Forma て',
  },
  teFormPromptLabel: {
    en: 'Convert to て-form:',
    es: 'Convierte a forma て:',
  },

  // Particle Rush 60s
  blitzTitle: {
    en: 'Particle Rush · 60s',
    es: 'Lluvia de Partículas · 60s',
  },
  blitzSubtitle: {
    en: 'Choose the right particle (は・が・を・に・で・へ) as fast as you can before 60 seconds run out!',
    es: '¡Elige la partícula correcta (は・が・を・に・で・へ) tan rápido como puedas antes de que se acaben los 60 segundos!',
  },
  blitzStart: {
    en: 'Start 60s Blitz',
    es: 'Empezar 60s',
  },
  blitzPlayAgain: {
    en: 'Play Again',
    es: 'Jugar de Nuevo',
  },
  blitzTimer: {
    en: 'Time',
    es: 'Tiempo',
  },
  blitzScore: {
    en: 'Score',
    es: 'Puntos',
  },
  blitzCombo: {
    en: 'Combo',
    es: 'Combo',
  },
  blitzTimesUp: {
    en: "Time's Up!",
    es: '¡Se acabó el tiempo!',
  },
  blitzNewRecord: {
    en: 'New Personal Best!',
    es: '¡Nuevo Récord Personal!',
  },

  // Pocket Notebook, Leitner SRS & Ch. 14 Bridge
  notebookTitle: {
    en: 'Pocket Notebook & Grammar Guide',
    es: 'Cuaderno y Guía Gramatical',
  },
  srsSectionTitle: {
    en: 'Review Queue (SRS)',
    es: 'Tarjetas de Repaso (SRS)',
  },
  activeCount: {
    en: 'active',
    es: 'activas',
  },
  missedCount: {
    en: '× missed',
    es: '× errores',
  },
  srsDueNow: {
    en: 'Due Now',
    es: 'Pendientes Hoy',
  },
  srsPracticeDue: {
    en: 'Practice Due Cards',
    es: 'Practicar Pendientes',
  },
  srsMorningWarmup: {
    en: 'Morning Coffee Warmup',
    es: 'Repaso Rápido',
  },
  srsMorningWarmupDesc: {
    en: 'Clear 3 due SRS cards for a warm-up bonus before your Tokyo walk!',
    es: '¡Completa 3 tarjetas pendientes para ganar un bono antes de recorrer Tokio!',
  },
  srsLeitnerBox: {
    en: 'Box',
    es: 'Caja',
  },
  srsAllCaughtUp: {
    en: 'All caught up! No cards due right now.',
    es: '¡Estás al día! No tienes tarjetas pendientes por ahora.',
  },
  srsNextIn: {
    en: 'Next in',
    es: 'Próxima en',
  },
  srsDaysShort: {
    en: 'd',
    es: 'd',
  },
  srsMasteredBadge: {
    en: 'Mastered',
    es: 'Dominada',
  },
  srsBackToNotebook: {
    en: 'Back to Notebook',
    es: 'Volver al Cuaderno',
  },
  srsSessionDone: {
    en: 'Review session complete!',
    es: '¡Terminaste la sesión de repaso!',
  },
  srsEmpty: {
    en: 'Your review queue is sparkling clean! Any sentence you miss—or bookmark manually—will appear here for quick recall drills.',
    es: '¡Tu lista de repaso está al día! Cualquier oración en la que te equivoques —o que guardes manualmente— aparecerá aquí para practicarla.',
  },
  markMastered: {
    en: 'Mark Mastered',
    es: 'Marcar Dominada',
  },
  restoreReview: {
    en: 'Review Again',
    es: 'Repasar de Nuevo',
  },
  revealAnswer: {
    en: 'Show Japanese',
    es: 'Ver en Japonés',
  },
  hideAnswer: {
    en: 'Hide',
    es: 'Ocultar',
  },
  grammarRefTitle: {
    en: 'Chapter 13 Core Grammar Patterns',
    es: 'Gramática Clave del Capítulo 13',
  },
  vocabRefTitle: {
    en: 'Chapter 13 Essential Vocabulary',
    es: 'Vocabulario Esencial del Capítulo 13',
  },
  ch14GrammarRefTitle: {
    en: 'Chapter 14 Core Grammar (て-Form)',
    es: 'Gramática Clave del Cap. 14 (Forma て)',
  },
  ch14VocabRefTitle: {
    en: 'Chapter 14 Essential Vocabulary',
    es: 'Vocabulario Esencial del Cap. 14',
  },
  ch14BridgeTitle: {
    en: 'Chapter 14 Preview · Verb Groups & て-Form Bridge',
    es: 'Adelanto Cap. 14 · Grupos Verbales y Forma て',
  },
  ch14BridgeSubtitle: {
    en: 'See how your Chapter 13 ます-stems connect directly to Chapter 14 て-form requests (〜てください) and ongoing actions (〜ています).',
    es: 'Mira cómo las raíces ます del Cap. 13 te preparan para pedir favores (〜てください) y hablar de acciones en curso (〜ています) en el Cap. 14.',
  },
  ch14MasuCol: {
    en: 'ます-form',
    es: 'Forma ます',
  },
  ch14StemCol: {
    en: 'Ch. 13 Stem',
    es: 'Raíz Cap. 13',
  },
  ch14TeCol: {
    en: 'Ch. 14 て-form',
    es: 'Forma て (Cap. 14)',
  },
  verbGroupLabel: {
    en: 'Group',
    es: 'Grupo',
  },

  // Legend & Save Data
  legendNoun: { en: 'Noun / Place', es: 'Sustantivo / Lugar' },
  legendParticle: { en: 'Particle', es: 'Partícula' },
  legendVerb: { en: 'Verb / Adj', es: 'Verbo / Adj.' },
  legendDesire: { en: 'Desire / Ending', es: 'Deseo / Final' },
  legendTime: { en: 'Time / Expr', es: 'Tiempo / Expr.' },
  exportSave: { en: 'Export Save', es: 'Exportar Progreso' },
  importSave: { en: 'Import Save', es: 'Importar Progreso' },
  resetSave: { en: 'Reset', es: 'Reiniciar' },
  confirmReset: { en: 'Confirm Reset?', es: '¿Confirmar Reinicio?' },
  cancel: { en: 'Cancel', es: 'Cancelar' },
  importSuccess: {
    en: 'Progress imported successfully!',
    es: '¡Progreso importado con éxito!',
  },
  importInvalidJson: {
    en: 'Invalid save file — please select a valid Matta JSON export.',
    es: 'Archivo no válido: elige un archivo JSON exportado desde Matta.',
  },

  // Localized ARIA labels
  ariaPrimaryNav: { en: 'Primary navigation', es: 'Navegación principal' },
  ariaScriptSelector: {
    en: 'Japanese script level',
    es: 'Nivel de escritura japonesa',
  },
  ariaLangSelector: {
    en: 'Interface language',
    es: 'Idioma de la interfaz',
  },
  ariaStoryActs: {
    en: 'Story acts',
    es: 'Actos de la historia',
  },
  ariaArcadeCategories: {
    en: 'Review chapter categories',
    es: 'Categorías de repaso por capítulo',
  },
  ariaArcadeModes: {
    en: 'Arcade modes',
    es: 'Modos del arcade',
  },
  ariaProgress: { en: 'Progress', es: 'Progreso' },
  ariaAnswerMode: { en: 'Answer mode', es: 'Modo de respuesta' },
  ariaToggleAudio: {
    en: 'Toggle Japanese voice',
    es: 'Activar o silenciar voz japonesa',
  },
  ariaToggleSpeed: {
    en: 'Toggle slow audio speed',
    es: 'Alternar velocidad lenta de audio',
  },
  ariaListen: {
    en: 'Listen to Japanese audio',
    es: 'Escuchar audio en japonés',
  },
  ariaChapterSwitch: {
    en: 'Select Minna no Nihongo chapter',
    es: 'Seleccionar capítulo de Minna no Nihongo',
  },
  // Chapter Map & Class Progress
  chapterMapTitle: {
    en: 'Minna no Nihongo I · Chapter Map (Ch. 1–25)',
    es: 'Minna no Nihongo I · Mapa de Capítulos (Cap. 1–25)',
  },
  chapterMapSubtitle: {
    en: 'Pick any chapter to play its story, or mark where you are in class to tailor Visual Match and Review Arcade automatically.',
    es: 'Elige cualquier capítulo para jugar su historia, o marca en qué capítulo vas en clase para adaptar automáticamente el modo Visual y el Repaso.',
  },
  currentClassBadge: {
    en: 'Your Class · Ch.',
    es: 'Tu Clase · Cap.',
  },
  setCurrentChapter: {
    en: 'Set as My Current Class',
    es: 'Marcar como mi capítulo actual',
  },
  statusCompleted: {
    en: 'Completed',
    es: 'Completado',
  },
  statusCurrent: {
    en: 'Current Class',
    es: 'Clase Actual',
  },
  statusReviewed: {
    en: 'Reviewed',
    es: 'Repasado',
  },
  statusAhead: {
    en: 'Ahead',
    es: 'Adelante',
  },
  tailoredScopeLabel: {
    en: 'Up to Ch.',
    es: 'Hasta Cap.',
  },
  onlyCurrentChapter: {
    en: 'Only Ch.',
    es: 'Solo Cap.',
  },
  allBookChapters: {
    en: 'Full Book (1–25)',
    es: 'Todo el Libro (1–25)',
  },
  unit1: {
    en: 'Unit 1 · Ch. 1–5 · Foundations & Daily Rhythm',
    es: 'Unidad 1 · Cap. 1–5 · Bases y Rutina Diaria',
  },
  unit2: {
    en: 'Unit 2 · Ch. 6–10 · Actions, Descriptions & Places',
    es: 'Unidad 2 · Cap. 6–10 · Acciones, Adjetivos y Lugares',
  },
  unit3: {
    en: 'Unit 3 · Ch. 11–15 · Counters, Desires & て-Form',
    es: 'Unidad 3 · Cap. 11–15 · Contadores, Deseos y Forma て',
  },
  unit4: {
    en: 'Unit 4 · Ch. 16–20 · Connections, Abilities & Plain Form',
    es: 'Unidad 4 · Cap. 16–20 · Secuencias, Habilidades y Forma Llana',
  },
  unit5: {
    en: 'Unit 5 · Ch. 21–25 · Opinions, Clauses & Conditionals',
    es: 'Unidad 5 · Cap. 21–25 · Opiniones, Cláusulas y Condicionales',
  },
  openChapterMap: {
    en: 'Ch. {n} · Map',
    es: 'Cap. {n} · Mapa',
  },

  // Visual Match Studio
  visualTitle: {
    en: 'Visual Match Studio',
    es: 'Estudio Visual',
  },
  visualSubtitle: {
    en: 'Associate watercolor illustrations directly with Japanese words, natural audio, and Minna no Nihongo example sentences.',
    es: 'Asocia ilustraciones en acuarela directamente con palabras en japonés, audio natural y oraciones de ejemplo de Minna no Nihongo.',
  },
  visualTabLearn: {
    en: 'Learn & Associate',
    es: 'Aprender y Asociar',
  },
  visualTabImgToJp: {
    en: 'Image → Japanese',
    es: 'Imagen → Japonés',
  },
  visualTabJpToImg: {
    en: 'Japanese → Image',
    es: 'Japonés → Imagen',
  },
  visualFilterAll: {
    en: 'All Cards',
    es: 'Todas',
  },
  visualFilterObject: {
    en: 'Objects',
    es: 'Objetos',
  },
  visualFilterAction: {
    en: 'Actions',
    es: 'Acciones',
  },
  visualFilterPlace: {
    en: 'Places & Nature',
    es: 'Lugares y Clima',
  },
  visualPromptImgToJp: {
    en: 'What is shown in this illustration?',
    es: '¿Qué muestra esta ilustración?',
  },
  visualPromptJpToImg: {
    en: 'Choose the matching illustration:',
    es: 'Elige la ilustración correcta:',
  },
  visualMastered: {
    en: 'Mastered',
    es: 'Dominada',
  },
  visualMarkLearned: {
    en: 'Mark as Learned',
    es: 'Marcar Aprendida',
  },
  visualNextCard: {
    en: 'Next Card',
    es: 'Siguiente Tarjeta',
  },
  visualAudioPrompt: {
    en: 'Listen & Match',
    es: 'Escucha y Asocia',
  },
  visualNeedMoreCards: {
    en: 'This filter has fewer than 4 cards. Switch to a wider chapter scope or "All Cards" to start practicing!',
    es: 'Este filtro tiene menos de 4 tarjetas. ¡Cambia a un rango más amplio o a "Todas" para empezar la práctica!',
  },
  visualStreak: {
    en: 'Visual Streak',
    es: 'Racha Visual',
  },
  visualBestStreak: {
    en: 'Best Visual Streak',
    es: 'Mejor Racha Visual',
  },
  visualChapterScope: {
    en: 'Chapter Scope',
    es: 'Capítulos',
  },
  visualAllBook: {
    en: 'Full Book (1–25)',
    es: 'Libro (1–25)',
  },

  // Quick Search & Instant Dictionary (Command Palette)
  searchButton: {
    en: 'Search',
    es: 'Buscar',
  },
  cmdkTitle: {
    en: 'Quick Jump & Instant Dictionary',
    es: 'Búsqueda Rápida y Diccionario',
  },
  cmdkPlaceholder: {
    en: 'Jump to chapter, grammar (て-form, ほしい), or word (くるま)...',
    es: 'Ir a capítulo, gramática (て, ほしい) o palabra (くるま)...',
  },
  cmdkEmpty: {
    en: 'No matching chapters, grammar, or words found.',
    es: 'No se encontraron capítulos, gramática ni palabras.',
  },
  cmdkFooterNav: {
    en: '↑↓ Navigate · ↵ Select · Esc Close',
    es: '↑↓ Navegar · ↵ Elegir · Esc Cerrar',
  },
  cmdkFooterScope: {
    en: 'Your class (Ch. 1–{n}) prioritized',
    es: 'Tu clase (Cap. 1–{n}) primero',
  },
  cmdkGroupQuick: {
    en: 'Quick Actions',
    es: 'Accesos Rápidos',
  },
  cmdkGroupChapters: {
    en: 'Chapters (Minna no Nihongo I)',
    es: 'Capítulos (Minna no Nihongo I)',
  },
  cmdkGroupVocab: {
    en: 'Vocabulary & Audio',
    es: 'Vocabulario y Audio',
  },
  cmdkGroupGrammar: {
    en: 'Grammar Patterns',
    es: 'Patrones Gramaticales',
  },
  cmdkGroupVisual: {
    en: 'Visual Match Cards',
    es: 'Tarjetas Visuales',
  },
  cmdkListenBadge: {
    en: 'Listen',
    es: 'Escuchar',
  },
  cmdkOpenNotebook: {
    en: 'Open in Notebook',
    es: 'Abrir en Cuaderno',
  },
  cmdkOpenVisual: {
    en: 'Open Visual Card',
    es: 'Abrir Tarjeta Visual',
  },
  cmdkYourClassBadge: {
    en: 'Your Class',
    es: 'Tu Clase',
  },
  cmdkQuickStorySub: {
    en: 'Interactive Tokyo episodes & dialogues',
    es: 'Episodios y diálogos interactivos en Tokio',
  },
  cmdkQuickVisualSub: {
    en: 'Watercolor flashcards & visual association',
    es: 'Tarjetas en acuarela y asociación visual',
  },
  cmdkQuickArcadeSub: {
    en: 'Flashback, Verb Stem Forge & Particle Rush',
    es: 'Repaso clásico, Forja de Raíces y Partículas 60s',
  },
  cmdkQuickNotebookSub: {
    en: 'Grammar reference, vocabulary & Leitner SRS',
    es: 'Guía gramatical, vocabulario y repaso SRS',
  },

  // Toast Notifications (Sonner)
  toastGoldHanko: {
    en: 'Gold Hanko! +{xp} XP (2×)',
    es: '¡Sello de Oro! +{xp} XP (2×)',
  },
  toastAddedSrs: {
    en: 'Saved to Pocket SRS',
    es: 'Guardado en Cuaderno SRS',
  },
  toastRemovedSrs: {
    en: 'Removed from Pocket SRS',
    es: 'Quitado del Cuaderno SRS',
  },
  toastStampUnlocked: {
    en: 'Tokyo Stamp Unlocked',
    es: '¡Nuevo Sello Desbloqueado!',
  },
  toastActComplete: {
    en: 'Act Completed!',
    es: '¡Acto Completado!',
  },
  toastChapterComplete: {
    en: 'Chapter Completed!',
    es: '¡Capítulo Completado!',
  },
  toastVisualMastered: {
    en: 'Card marked as learned',
    es: 'Tarjeta marcada como aprendida',
  },
  toastUiStyleWoodblock: {
    en: 'Switched to Woodblock (0px) style',
    es: 'Estilo cambiado a Xilografía (0px)',
  },
  toastUiStyleKeycap: {
    en: 'Switched to Tactile Keycap (6px) style',
    es: 'Estilo cambiado a Tecla táctil (6px)',
  },

  // UI Style Toggle (Woodblock 0px vs Tactile Keycap 6px)
  uiStyleLabel: {
    en: 'UI Style',
    es: 'Estilo visual',
  },
  uiStyleWoodblock: {
    en: 'Woodblock',
    es: 'Xilografía',
  },
  uiStyleKeycap: {
    en: 'Keycap',
    es: 'Tecla táctil',
  },
  cmdkUiStyleWoodblockLabel: {
    en: 'UI Style · Woodblock (0px)',
    es: 'Estilo visual · Xilografía (0px)',
  },
  cmdkUiStyleWoodblockSub: {
    en: 'Sharp 0px print corners & offset ink-stamp shadows',
    es: 'Bordes rectos de 0px y sombras de sello en tinta',
  },
  cmdkUiStyleKeycapLabel: {
    en: 'UI Style · Tactile Keycap (6px)',
    es: 'Estilo visual · Tecla táctil (6px)',
  },
  cmdkUiStyleKeycapSub: {
    en: 'Uniform 6px soft-square keycaps with subtle bottom lip',
    es: 'Teclas suaves de 6px con relieve táctil uniforme',
  },
  cmdkActiveBadge: {
    en: 'Active',
    es: 'Activo',
  },

  // Visual Flip Cards Mode & Mobile Compact Labels
  visualFlipMode: {
    en: 'Flip Cards',
    es: 'Tarjetas Giratorias',
  },
  visualFlipModeCompact: {
    en: 'Flip',
    es: 'Girar',
  },
  visualFlipFrontHint: {
    en: 'Tap to flip',
    es: 'Toca para girar',
  },
  visualFlipBackHint: {
    en: 'Tap to flip back',
    es: 'Toca para volver',
  },
  visualTabLearnCompact: {
    en: 'Learn',
    es: 'Aprender',
  },
  visualTabImgToJpCompact: {
    en: 'Img → JP',
    es: 'Img → JP',
  },
  visualTabJpToImgCompact: {
    en: 'JP → Img',
    es: 'JP → Img',
  },
  visualFiltersBtn: {
    en: 'Filters',
    es: 'Filtros',
  },
  visualFiltersSheetTitle: {
    en: 'Filter Visual Cards',
    es: 'Filtrar Tarjetas',
  },
  visualShowCards: {
    en: 'Show',
    es: 'Ver',
  },
  arcadeTabFlashbackCompact: {
    en: 'Flashback',
    es: 'Repaso',
  },
  arcadeTabStemForgeCompact: {
    en: 'Verb Forge',
    es: 'Verbos',
  },
  arcadeTabParticleRushCompact: {
    en: 'Rush 60s',
    es: 'Partículas',
  },
  langLabel: {
    en: 'Language',
    es: 'Idioma',
  },

  ariaUiStyleSelector: {
    en: 'Interface visual style',
    es: 'Estilo visual de la interfaz',
  },
  ariaForgeDeck: {
    en: 'Select verb forge deck',
    es: 'Seleccionar bloque de verbos',
  },
  ariaChapterMap: {
    en: 'Minna no Nihongo chapter map',
    es: 'Mapa de capítulos de Minna no Nihongo',
  },
  ariaVisualTabs: {
    en: 'Visual match study modes',
    es: 'Modos del estudio visual',
  },
  ariaVisualFilters: {
    en: 'Visual card categories',
    es: 'Categorías de tarjetas visuales',
  },
  ariaVisualScope: {
    en: 'Visual card chapter range',
    es: 'Rango de capítulos de tarjetas visuales',
  },
  ariaSearchOpen: {
    en: 'Open quick search and dictionary',
    es: 'Abrir búsqueda rápida y diccionario',
  },
  ariaCloseDrawer: {
    en: 'Close panel',
    es: 'Cerrar panel',
  },
  ariaNotifications: {
    en: 'Notifications',
    es: 'Notificaciones',
  },

  // Travel Encounters (Viaje / Travel)
  navTravel: {
    en: 'Travel',
    es: 'Viaje',
  },
  cmdkQuickTravelSub: {
    en: 'Branching Japan travel encounters & real-world roleplay',
    es: 'Encuentros interactivos de viaje por Japón y roleplay real',
  },
  travelTitle: {
    en: 'Travel Encounters',
    es: 'Encuentros de Viaje',
  },
  travelSubtitle: {
    en: 'Navigate real Japan moments with branching choices, natural reactions, and cultural nuance.',
    es: 'Vive situaciones reales en Japón con decisiones ramificadas, reacciones naturales y matices culturales.',
  },
  travelCatAll: {
    en: 'All Encounters',
    es: 'Todos',
  },
  travelCatTransit: {
    en: 'Arrival & Transit',
    es: 'Llegada y Traslados',
  },
  travelCatFood: {
    en: 'Food & Nightlife',
    es: 'Comida y Salidas',
  },
  travelCatSocial: {
    en: 'Social & Connections',
    es: 'Vínculos y Gente',
  },
  travelCatDaily: {
    en: 'Shopping & Curveballs',
    es: 'Compras e Imprevistos',
  },
  travelDiffSurvival: {
    en: 'Survival',
    es: 'Supervivencia',
  },
  travelDiffEveryday: {
    en: 'Everyday',
    es: 'Cotidiano',
  },
  travelDiffNuanced: {
    en: 'Social Nuance',
    es: 'Matiz social',
  },
  travelModeLabel: {
    en: 'Play Mode',
    es: 'Modo de juego',
  },
  travelModeFlow: {
    en: 'Roleplay Flow',
    es: 'Flujo libre',
  },
  travelModePractice: {
    en: 'Practice Builder',
    es: 'Práctica con fichas',
  },
  travelModeFlowHint: {
    en: 'Pick your reply directly and stay immersed in the conversation.',
    es: 'Elige tu respuesta directamente y mantente inmerso en la conversación.',
  },
  travelModePracticeHint: {
    en: 'Choose your intent, then assemble the Japanese reply with word tiles.',
    es: 'Elige tu intención y arma la respuesta en japonés con fichas.',
  },
  travelTonePolite: {
    en: 'Polite',
    es: 'Cortés',
  },
  travelToneWarm: {
    en: 'Warm',
    es: 'Cercano',
  },
  travelToneDirect: {
    en: 'Direct',
    es: 'Directo',
  },
  travelToneCasual: {
    en: 'Casual',
    es: 'Informal',
  },
  travelTonePlayful: {
    en: 'Playful',
    es: 'Juguetón',
  },
  travelRapportLabel: {
    en: 'Comfort',
    es: 'Sintonía',
  },
  travelRapportWarm: {
    en: 'Warm Connection',
    es: 'Gran sintonía',
  },
  travelRapportSteady: {
    en: 'Comfortable',
    es: 'Buen clima',
  },
  travelRapportGuarded: {
    en: 'Cautious',
    es: 'Cauteloso',
  },
  travelMoodNeutral: {
    en: 'Calm',
    es: 'Tranquilo',
  },
  travelMoodWarm: {
    en: 'Warm',
    es: 'Amable',
  },
  travelMoodCurious: {
    en: 'Curious',
    es: 'Curioso',
  },
  travelMoodHesitant: {
    en: 'Hesitant',
    es: 'Dudoso',
  },
  travelMoodDelighted: {
    en: 'Delighted',
    es: 'Encantado',
  },
  travelCulturalTip: {
    en: 'Reading the Air',
    es: 'Matiz cultural',
  },
  travelCulturalTakeaway: {
    en: 'Cultural Takeaway',
    es: 'Clave cultural',
  },
  travelStepOf: {
    en: 'Turn {current} of {total}',
    es: 'Turno {current} de {total}',
  },
  travelStartEncounter: {
    en: 'Start Encounter',
    es: 'Empezar encuentro',
  },
  travelReplayEncounter: {
    en: 'Replay Encounter',
    es: 'Volver a jugar',
  },
  travelReplayAnotherPath: {
    en: 'Try Another Path',
    es: 'Probar otro camino',
  },
  travelBackToHub: {
    en: 'All Encounters',
    es: 'Todos los encuentros',
  },
  travelYourChoice: {
    en: 'Your Response',
    es: 'Tu respuesta',
  },
  travelBuildReply: {
    en: 'Build Your Reply',
    es: 'Arma tu respuesta',
  },
  travelChangeIntent: {
    en: 'Pick Another Response',
    es: 'Elegir otra respuesta',
  },
  travelSeeOutcome: {
    en: 'See Outcome',
    es: 'Ver desenlace',
  },
  travelEndingGold: {
    en: 'Warm Connection',
    es: 'Gran conexión',
  },
  travelEndingSilver: {
    en: 'Friendly Moment',
    es: 'Buen momento',
  },
  travelEndingDetour: {
    en: 'Polite Detour',
    es: 'Desvío cultural',
  },
  travelPathRecap: {
    en: 'Path Recap',
    es: 'Resumen del recorrido',
  },
  travelKeyPhrases: {
    en: 'Key Travel Phrases',
    es: 'Frases clave del viaje',
  },
  travelSaveToSrs: {
    en: 'Save to Notebook SRS',
    es: 'Guardar en Cuaderno SRS',
  },
  travelSavedToSrs: {
    en: 'Saved in SRS',
    es: 'Guardada en SRS',
  },
  travelEndingsUnlocked: {
    en: 'Endings Unlocked',
    es: 'Finales desbloqueados',
  },
  travelEndingsFound: {
    en: '{found}/{total} endings',
    es: '{found}/{total} finales',
  },
  travelPlayedFlow: {
    en: 'Flow',
    es: 'Flujo',
  },
  travelPlayedPractice: {
    en: 'Practice',
    es: 'Práctica',
  },
  travelEmptyCategory: {
    en: 'No encounters in this category yet.',
    es: 'Todavía no hay encuentros en esta categoría.',
  },
  ariaTravelCategories: {
    en: 'Travel encounter categories',
    es: 'Categorías de encuentros de viaje',
  },
  ariaTravelPlayMode: {
    en: 'Travel encounter play mode',
    es: 'Modo de juego en encuentros de viaje',
  },
  travelExploredCount: {
    en: '{explored} / {total} explored',
    es: '{explored} / {total} explorados',
  },
  travelEndingsTotalCount: {
    en: '{unlocked} / {total} endings',
    es: '{unlocked} / {total} finales',
  },
  travelNextScenario: {
    en: 'Next Scenario',
    es: 'Siguiente encuentro',
  },
  travelMysteryEnding: {
    en: 'Undiscovered Path',
    es: 'Final por descubrir',
  },
  travelPreviewAudio: {
    en: 'Preview line audio',
    es: 'Escuchar vista previa',
  },
  travelIntentStepHint: {
    en: 'Choose what you want to say — you will build the Japanese reply next.',
    es: 'Elige qué quieres decir; luego armarás la respuesta en japonés.',
  },
  travelToastEndingUnlocked: {
    en: 'New ending unlocked! +{xp} XP',
    es: '¡Nuevo final desbloqueado! +{xp} XP',
  },
  travelToastReplayComplete: {
    en: 'Encounter replayed · +{xp} XP',
    es: 'Encuentro completado · +{xp} XP',
  },

  roleNames: {
    noun: { en: 'Noun', es: 'Sust.' },
    particle: { en: 'Particle', es: 'Partícula' },
    verb: { en: 'Verb', es: 'Verbo' },
    adj: { en: 'Adj', es: 'Adj.' },
    desire: { en: 'Pattern', es: 'Patrón' },
    time: { en: 'Time', es: 'Tiempo' },
    expr: { en: 'Expr', es: 'Expr.' },
  },
} as const;

export function t(obj: { en: string; es: string }, lang: Lang): string {
  return obj[lang];
}
