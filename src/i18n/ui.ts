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
    es: 'Voz activa',
  },
  audioOff: {
    en: 'Muted',
    es: 'Silencio',
  },
  audioEngineNeural: {
    en: 'HD Japanese Voice',
    es: 'Voz japonesa HD',
  },
  audioEngineWebSpeech: {
    en: 'Browser Voice',
    es: 'Voz del navegador',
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
    es: '0.75× lento',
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
    es: 'Diálogo',
  },
  exploreHint: {
    en: 'Click glowing spots in the scene to collect vocabulary stamps and hear Japanese.',
    es: 'Toca los puntos iluminados de la escena para juntar sellos de vocabulario y escuchar japonés.',
  },
  stampsCollected: {
    en: 'Scene Stamps',
    es: 'Sellos del lugar',
  },
  startDialogue: {
    en: 'Talk to',
    es: 'Hablar con',
  },
  introContinue: {
    en: 'Start Conversation',
    es: 'Empezar conversación',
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
    es: 'Con colores',
  },
  answerModeClean: {
    en: 'Hard Tiles',
    es: 'Sin colores',
  },
  answerModeType: {
    en: 'Type Answer',
    es: 'Escribir',
  },
  hideTranslation: {
    en: 'Hide Translation',
    es: 'Ocultar traducción',
  },
  peekTranslation: {
    en: 'Peek Translation',
    es: 'Ver traducción',
  },
  listeningFirst: {
    en: 'Listening-First',
    es: 'Modo escucha',
  },
  showTileGlosses: {
    en: 'Glosses On',
    es: 'Con pistas',
  },
  hideTileGlosses: {
    en: 'Glosses Off',
    es: 'Sin pistas',
  },
  goldHankoBadge: {
    en: '特優 · 2× XP',
    es: '特優 · 2× XP',
  },
  goldHankoEarned: {
    en: 'Gold Hanko! Solved cleanly without peeking or hints (2× XP).',
    es: '¡Sello dorado! Lo resolviste sin pistas ni traducción (2× XP).',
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
    es: 'Insertando en la posición {n}',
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
  ariaMissingSlotHint: {
    en: 'Missing a piece here — tap to insert',
    es: 'Falta una ficha aquí — toca para insertar',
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
    es: 'Pista gramatical',
  },
  hideHint: {
    en: 'Hide Tip',
    es: 'Ocultar pista',
  },
  saveToNotebook: {
    en: 'Save to Notebook',
    es: 'Guardar en cuaderno',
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
    es: 'Agregado a tu cuaderno de estudio para repasarlo pronto.',
  },
  showAnswer: {
    en: 'Show Answer',
    es: 'Ver respuesta',
  },
  hideAnswerBanner: {
    en: 'Hide Answer',
    es: 'Ocultar respuesta',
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
    en: 'In order',
    es: 'En orden',
  },
  diagKeyMisplaced: {
    en: 'Wrong order',
    es: 'Fuera de lugar',
  },
  diagKeyExtra: {
    en: 'Wrong/extra',
    es: 'No va aquí',
  },
  diagKeyMissing: {
    en: 'Missing here',
    es: 'Falta aquí',
  },
  nextStep: {
    en: 'Continue',
    es: 'Continuar',
  },
  nextAct: {
    en: 'Next Location',
    es: 'Siguiente escena',
  },
  replayAct: {
    en: 'Replay Scene',
    es: 'Repetir escena',
  },
  episodeCompleteTitle: {
    en: 'Chapter 13 Episode Complete!',
    es: '¡Completaste el episodio del Cap. 13!',
  },
  episodeCompleteBody: {
    en: 'You practiced desires (ほしい / たい), movement with purpose (〜へ〜に行きます), and everyday expressions across Tokyo.',
    es: 'Practicaste cómo expresar deseos (ほしい / たい), ir o venir con un propósito (〜へ〜に行きます) y expresiones del día a día en Tokio.',
  },
  ch14EpisodeCompleteTitle: {
    en: 'Chapter 14 Episode Complete!',
    es: '¡Completaste el episodio del Cap. 14!',
  },
  ch14EpisodeCompleteBody: {
    en: 'You mastered て-form requests (〜てください), ongoing actions (〜ています), and polite offers (〜ましょうか) across rainy Tokyo.',
    es: 'Practicaste pedidos con forma て (〜てください), acciones en curso (〜ています) y ofrecimientos amables (〜ましょうか) por Tokio bajo la lluvia.',
  },
  goToArcade: {
    en: 'Open Review Arcade',
    es: 'Ir a Repaso',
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
    es: 'Elige lo que prefieras: ¡tu elección queda como recuerdo para las próximas escenas!',
  },
  keepsakeLabel: {
    en: 'Keepsake',
    es: 'Recuerdo',
  },
  changeChoice: {
    en: 'Change Choice',
    es: 'Cambiar elección',
  },

  // Interactive Hotspot Puzzles
  puzzleTitle: {
    en: 'Interactive Scene Challenge',
    es: 'Desafío interactivo',
  },
  puzzleTryAgain: {
    en: 'Not quite — listen closely and try another option!',
    es: '¡Casi! Escucha bien y prueba otra opción.',
  },
  puzzleSuccess: {
    en: 'Stamp Earned!',
    es: '¡Ganaste un sello!',
  },
  puzzleSolvedBadge: {
    en: 'Solved',
    es: 'Resuelto',
  },

  // Tokyo Stamp Book & Diary Postcards
  stampBookTitle: {
    en: 'Tokyo Stamp Book (スタンプ帳)',
    es: 'Álbum de sellos de Tokio (スタンプ帳)',
  },
  stampBookSubtitle: {
    en: 'Collect scene stamps and clear acts to unlock Tokyo diary postcards.',
    es: 'Junta los sellos de cada lugar y completa las escenas para desbloquear postales de tu diario en Tokio.',
  },
  stampBookButton: {
    en: 'Stamp Book',
    es: 'Sellos',
  },
  diaryPostcardTitle: {
    en: 'Diary Postcard',
    es: 'Postal del diario',
  },
  stampLocked: {
    en: 'Explore scenes & solve challenges to earn this stamp.',
    es: 'Explora la escena y resuelve los desafíos para conseguir este sello.',
  },
  closeLabel: {
    en: 'Close',
    es: 'Cerrar',
  },

  // Review Arcade & Sub-Modes
  arcadeTitle: {
    en: 'Memory Flashback Arcade',
    es: 'Repaso y práctica (Cap. 1–25)',
  },
  arcadeSubtitle: {
    en: 'Keep every Minna no Nihongo chapter razor-sharp alongside your classes. Switch between Flashback, Verb Stem Forge, Particle Rush, and Kana & Kanji!',
    es: 'Mantén al día tus capítulos de Minna no Nihongo a la par de tus clases. Alterna entre Repaso mixto, Práctica de verbos, Partículas 60s y Escritura.',
  },
  arcadeTabFlashback: {
    en: 'Flashback',
    es: 'Repaso mixto',
  },
  arcadeTabStemForge: {
    en: 'Verb Stem Forge',
    es: 'Práctica de verbos',
  },
  arcadeTabParticleRush: {
    en: 'Particle Rush 60s',
    es: 'Partículas 60s',
  },
  arcadeTabScript: {
    en: 'Kana & Kanji',
    es: 'Escritura',
  },
  filterAll: {
    en: 'All Chapters (1–25)',
    es: 'Todo el libro (1–25)',
  },
  filterCh13: {
    en: 'Ch. 1–3 · Basics & Places',
    es: 'Cap. 1–3 · Bases y lugares',
  },
  filterCh46: {
    en: 'Ch. 4–6 · Time & Actions',
    es: 'Cap. 4–6 · Horarios y verbos',
  },
  filterCh79: {
    en: 'Ch. 7–9 · Adj & Likes',
    es: 'Cap. 7–9 · Adj. y gustos',
  },
  filterCh1012: {
    en: 'Ch. 10–12 · Counters & Comp.',
    es: 'Cap. 10–12 · Contadores y comp.',
  },
  arcadeFilterTailored: {
    en: 'Up to My Class',
    es: 'Hasta mi clase',
  },
  arcadeFilter15: {
    en: 'Ch. 1–5 · Basics & Rhythm',
    es: 'Cap. 1–5 · Bases y rutina',
  },
  arcadeFilter610: {
    en: 'Ch. 6–10 · Verbs & Places',
    es: 'Cap. 6–10 · Verbos y lugares',
  },
  arcadeFilter1115: {
    en: 'Ch. 11–15 · Desires & て-Form',
    es: 'Cap. 11–15 · Deseos y forma て',
  },
  arcadeFilter1620: {
    en: 'Ch. 16–20 · Skills & Plain Form',
    es: 'Cap. 16–20 · Habilidades y simple',
  },
  arcadeFilter2125: {
    en: 'Ch. 21–25 · Opinions & Conditionals',
    es: 'Cap. 21–25 · Opiniones y cond.',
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
    es: 'Práctica de verbos',
  },
  stemForgeSubtitle: {
    en: 'Drop ます from each verb and attach the exact Chapter 13 desire or purpose ending.',
    es: 'Quita ます de cada verbo y agrega la terminación correcta del Cap. 13 para expresar deseo o propósito.',
  },
  stemForgePrompt: {
    en: 'Forge this meaning:',
    es: 'Forma esta expresión:',
  },
  stemForgeNext: {
    en: 'Next Verb',
    es: 'Siguiente verbo',
  },
  stemForgeRestart: {
    en: 'Forge Again',
    es: 'Practicar de nuevo',
  },
  stemForgeCompleted: {
    en: 'All stems forged!',
    es: '¡Completaste todos los verbos!',
  },
  forgeDeckCh13: {
    en: 'Ch. 13 · Stems & Desires',
    es: 'Cap. 13 · Raíces y deseos',
  },
  forgeDeckCh14: {
    en: 'Ch. 14 · て-Form Forge',
    es: 'Cap. 14 · Forma て',
  },
  teFormPromptLabel: {
    en: 'Convert to て-form:',
    es: 'Pasa a forma て:',
  },

  // Particle Rush 60s
  blitzTitle: {
    en: 'Particle Rush · 60s',
    es: 'Contrarreloj de partículas · 60s',
  },
  blitzSubtitle: {
    en: 'Choose the right particle (は・が・を・に・で・へ) as fast as you can before 60 seconds run out!',
    es: 'Elige la partícula correcta (は・が・を・に・で・へ) lo más rápido que puedas antes de que se terminen los 60 segundos.',
  },
  blitzStart: {
    en: 'Start 60s Blitz',
    es: 'Empezar (60s)',
  },
  blitzPlayAgain: {
    en: 'Play Again',
    es: 'Jugar de nuevo',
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
    es: '¡Se terminó el tiempo!',
  },
  blitzNewRecord: {
    en: 'New Personal Best!',
    es: '¡Nuevo récord personal!',
  },

  // Pocket Notebook, Leitner SRS & Ch. 14 Bridge
  notebookTitle: {
    en: 'Pocket Notebook & Grammar Guide',
    es: 'Cuaderno de estudio y gramática',
  },
  srsSectionTitle: {
    en: 'Review Queue (SRS)',
    es: 'Tarjetas de repaso (SRS)',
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
    es: 'Pendiente hoy',
  },
  srsPracticeDue: {
    en: 'Practice Due Cards',
    es: 'Repasar pendientes',
  },
  srsMorningWarmup: {
    en: 'Morning Coffee Warmup',
    es: 'Repaso rápido del día',
  },
  srsMorningWarmupDesc: {
    en: 'Clear 3 due SRS cards for a warm-up bonus before your Tokyo walk!',
    es: 'Repasa 3 tarjetas rápidas para entrar en ritmo antes de recorrer Tokio.',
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
    es: 'Volver al cuaderno',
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
    es: 'Marcar dominada',
  },
  restoreReview: {
    en: 'Review Again',
    es: 'Repasar de nuevo',
  },
  revealAnswer: {
    en: 'Show Japanese',
    es: 'Ver en japonés',
  },
  hideAnswer: {
    en: 'Hide',
    es: 'Ocultar',
  },
  grammarRefTitle: {
    en: 'Chapter 13 Core Grammar Patterns',
    es: 'Gramática clave del Capítulo 13',
  },
  vocabRefTitle: {
    en: 'Chapter 13 Essential Vocabulary',
    es: 'Vocabulario esencial del Capítulo 13',
  },
  ch14GrammarRefTitle: {
    en: 'Chapter 14 Core Grammar (て-Form)',
    es: 'Gramática clave del Cap. 14 (forma て)',
  },
  ch14VocabRefTitle: {
    en: 'Chapter 14 Essential Vocabulary',
    es: 'Vocabulario esencial del Cap. 14',
  },
  ch14BridgeTitle: {
    en: 'Chapter 14 Preview · Verb Groups & て-Form Bridge',
    es: 'Adelanto Cap. 14 · Grupos verbales y forma て',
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
  legendNoun: { en: 'Noun / Place', es: 'Sustantivo / lugar' },
  legendParticle: { en: 'Particle', es: 'Partícula' },
  legendVerb: { en: 'Verb / Adj', es: 'Verbo / adj.' },
  legendDesire: { en: 'Desire / Ending', es: 'Deseo / final' },
  legendTime: { en: 'Time / Expr', es: 'Tiempo / expr.' },
  exportSave: { en: 'Export Save', es: 'Exportar progreso' },
  importSave: { en: 'Import Save', es: 'Importar progreso' },
  resetSave: { en: 'Reset', es: 'Reiniciar' },
  confirmReset: { en: 'Confirm Reset?', es: '¿Seguro que quieres reiniciar?' },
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
    es: 'Escenas de la historia',
  },
  ariaArcadeCategories: {
    en: 'Review chapter categories',
    es: 'Categorías de repaso por capítulo',
  },
  ariaArcadeModes: {
    en: 'Arcade modes',
    es: 'Modos de repaso',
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
  prevChapter: {
    en: 'Previous chapter',
    es: 'Capítulo anterior',
  },
  nextChapter: {
    en: 'Next chapter',
    es: 'Siguiente capítulo',
  },
  notebookGuideEyebrow: {
    en: 'Grammar & Vocabulary Guide',
    es: 'Guía de gramática y vocabulario',
  },
  // Chapter Map & Class Progress
  chapterMapTitle: {
    en: 'Minna no Nihongo I · Chapter Map (Ch. 1–25)',
    es: 'Minna no Nihongo I · Mapa de capítulos (Cap. 1–25)',
  },
  chapterMapSubtitle: {
    en: 'Pick any chapter to play its story, or mark where you are in class to tailor Visual Match and Review Arcade automatically.',
    es: 'Elige cualquier capítulo para jugar su historia o marca en cuál vas en clase para adaptar automáticamente el vocabulario visual y el repaso.',
  },
  currentClassBadge: {
    en: 'Your Class · Ch.',
    es: 'Tu clase · Cap.',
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
    es: 'Clase actual',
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
    es: 'Todo el libro (1–25)',
  },
  unit1: {
    en: 'Unit 1 · Ch. 1–5 · Foundations & Daily Rhythm',
    es: 'Unidad 1 · Cap. 1–5 · Bases y rutina diaria',
  },
  unit2: {
    en: 'Unit 2 · Ch. 6–10 · Actions, Descriptions & Places',
    es: 'Unidad 2 · Cap. 6–10 · Acciones, adjetivos y lugares',
  },
  unit3: {
    en: 'Unit 3 · Ch. 11–15 · Counters, Desires & て-Form',
    es: 'Unidad 3 · Cap. 11–15 · Contadores, deseos y forma て',
  },
  unit4: {
    en: 'Unit 4 · Ch. 16–20 · Connections, Abilities & Plain Form',
    es: 'Unidad 4 · Cap. 16–20 · Secuencias, habilidades y forma simple',
  },
  unit5: {
    en: 'Unit 5 · Ch. 21–25 · Opinions, Clauses & Conditionals',
    es: 'Unidad 5 · Cap. 21–25 · Opiniones, cláusulas y condicionales',
  },
  openChapterMap: {
    en: 'Ch. {n} · Map',
    es: 'Cap. {n} · Mapa',
  },

  // Visual Match Studio
  visualTitle: {
    en: 'Visual Match Studio',
    es: 'Vocabulario visual',
  },
  visualSubtitle: {
    en: 'Associate watercolor illustrations directly with Japanese words, natural audio, and Minna no Nihongo example sentences.',
    es: 'Relaciona ilustraciones en acuarela con palabras en japonés, audio natural y ejemplos de Minna no Nihongo.',
  },
  visualTabLearn: {
    en: 'Learn & Associate',
    es: 'Explorar tarjetas',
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
    es: 'Lugares y clima',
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
    es: 'Marcar aprendida',
  },
  visualNextCard: {
    en: 'Next Card',
    es: 'Siguiente tarjeta',
  },
  visualAudioPrompt: {
    en: 'Listen & Match',
    es: 'Escucha y elige',
  },
  visualNeedMoreCards: {
    en: 'This filter has fewer than 4 cards. Switch to a wider chapter scope or "All Cards" to start practicing!',
    es: 'Este filtro tiene menos de 4 tarjetas. Cambia a un rango más amplio o elige "Todas" para practicar.',
  },
  visualStreak: {
    en: 'Visual Streak',
    es: 'Racha actual',
  },
  visualBestStreak: {
    en: 'Best Visual Streak',
    es: 'Mejor racha',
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
    es: 'Búsqueda rápida y diccionario',
  },
  cmdkPlaceholder: {
    en: 'Jump to chapter, grammar (て-form, ほしい), or word (くるま)...',
    es: 'Busca un capítulo, gramática (て, ほしい) o palabra (くるま)...',
  },
  cmdkEmpty: {
    en: 'No matching chapters, grammar, or words found.',
    es: 'No encontramos capítulos, gramática ni palabras con esa búsqueda.',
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
    es: 'Accesos rápidos',
  },
  cmdkGroupChapters: {
    en: 'Chapters (Minna no Nihongo I)',
    es: 'Capítulos (Minna no Nihongo I)',
  },
  cmdkGroupVocab: {
    en: 'Vocabulary & Audio',
    es: 'Vocabulario y audio',
  },
  cmdkGroupGrammar: {
    en: 'Grammar Patterns',
    es: 'Estructuras gramaticales',
  },
  cmdkGroupVisual: {
    en: 'Visual Match Cards',
    es: 'Tarjetas visuales',
  },
  cmdkListenBadge: {
    en: 'Listen',
    es: 'Escuchar',
  },
  cmdkOpenNotebook: {
    en: 'Open in Notebook',
    es: 'Abrir en cuaderno',
  },
  cmdkOpenVisual: {
    en: 'Open Visual Card',
    es: 'Abrir tarjeta visual',
  },
  cmdkYourClassBadge: {
    en: 'Your Class',
    es: 'Tu clase',
  },
  cmdkQuickStorySub: {
    en: 'Interactive Tokyo episodes & dialogues',
    es: 'Episodios y diálogos interactivos en Tokio',
  },
  cmdkQuickVisualSub: {
    en: 'Watercolor flashcards & visual association',
    es: 'Tarjetas ilustradas y práctica de vocabulario',
  },
  cmdkQuickArcadeSub: {
    en: 'Flashback, Verb Stem Forge, Particle Rush & Script',
    es: 'Repaso mixto, verbos, partículas 60s y escritura',
  },
  cmdkQuickScriptLabel: {
    en: 'Kana & Kanji Practice',
    es: 'Práctica de hiragana, katakana y kanji',
  },
  cmdkQuickScriptSub: {
    en: 'Interactive Hiragana, Katakana & N5 Kanji charts and quiz',
    es: 'Tablas interactivas de hiragana, katakana, kanji N5 y práctica rápida',
  },
  cmdkQuickNotebookSub: {
    en: 'Grammar reference, vocabulary & Leitner SRS',
    es: 'Guía gramatical, vocabulario y repaso SRS',
  },

  // Toast Notifications (Sonner)
  toastGoldHanko: {
    en: 'Gold Hanko! +{xp} XP (2×)',
    es: '¡Sello dorado! +{xp} XP (2×)',
  },
  toastAddedSrs: {
    en: 'Saved to Pocket SRS',
    es: 'Guardado en el cuaderno',
  },
  toastRemovedSrs: {
    en: 'Removed from Pocket SRS',
    es: 'Quitado del cuaderno',
  },
  toastStampUnlocked: {
    en: 'Tokyo Stamp Unlocked',
    es: '¡Nuevo sello desbloqueado!',
  },
  toastActComplete: {
    en: 'Act Completed!',
    es: '¡Escena completada!',
  },
  toastChapterComplete: {
    en: 'Chapter Completed!',
    es: '¡Capítulo completado!',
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
    es: 'Estilo cambiado a Relieve (6px)',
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
    es: 'Relieve',
  },
  cmdkUiStyleWoodblockLabel: {
    en: 'UI Style · Woodblock (0px)',
    es: 'Estilo visual · Xilografía (0px)',
  },
  cmdkUiStyleWoodblockSub: {
    en: 'Sharp 0px print corners & offset ink-stamp shadows',
    es: 'Bordes rectos de 0px y sombras estilo sello en tinta',
  },
  cmdkUiStyleKeycapLabel: {
    en: 'UI Style · Tactile Keycap (6px)',
    es: 'Estilo visual · Relieve (6px)',
  },
  cmdkUiStyleKeycapSub: {
    en: 'Uniform 6px soft-square keycaps with subtle bottom lip',
    es: 'Botones suaves de 6px con relieve sutil',
  },
  cmdkActiveBadge: {
    en: 'Active',
    es: 'Activo',
  },

  // Visual Flip Cards Mode & Mobile Compact Labels
  visualFlipMode: {
    en: 'Flip Cards',
    es: 'Girar tarjetas',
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
    es: 'Explorar',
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
    es: 'Filtrar tarjetas',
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
    en: 'Verbs',
    es: 'Verbos',
  },
  arcadeTabParticleRushCompact: {
    en: 'Rush',
    es: 'Partículas',
  },
  arcadeTabScriptCompact: {
    en: 'Script',
    es: 'Escritura',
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
    es: 'Modos de vocabulario visual',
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
    es: 'Situaciones reales de viaje por Japón con diálogos interactivos',
  },
  travelTitle: {
    en: 'Travel Encounters',
    es: 'Encuentros de viaje',
  },
  travelSubtitle: {
    en: 'Navigate real Japan moments with branching choices, natural reactions, and cultural nuance.',
    es: 'Practica situaciones reales en Japón: elige cómo responder, descubre reacciones naturales y aprende sus matices culturales.',
  },
  travelCatAll: {
    en: 'All Encounters',
    es: 'Todos',
  },
  travelCatTransit: {
    en: 'Arrival & Transit',
    es: 'Llegada y traslados',
  },
  travelCatFood: {
    en: 'Food & Nightlife',
    es: 'Comida y salidas',
  },
  travelCatSocial: {
    en: 'Social & Connections',
    es: 'Charlas y gente',
  },
  travelCatDaily: {
    en: 'Shopping & Curveballs',
    es: 'Compras e imprevistos',
  },
  travelDiffSurvival: {
    en: 'Survival',
    es: 'Esencial',
  },
  travelDiffEveryday: {
    en: 'Everyday',
    es: 'Cotidiano',
  },
  travelDiffNuanced: {
    en: 'Social Nuance',
    es: 'Social',
  },
  travelModeLabel: {
    en: 'Play Mode',
    es: 'Modo de práctica',
  },
  travelModeFlow: {
    en: 'Roleplay Flow',
    es: 'Modo diálogo',
  },
  travelModePractice: {
    en: 'Practice Builder',
    es: 'Armar respuestas',
  },
  travelModeFlowHint: {
    en: 'Pick your reply directly and stay immersed in the conversation.',
    es: 'Elige cómo responder y sigue la conversación sin interrupciones.',
  },
  travelModePracticeHint: {
    en: 'Choose your intent, then assemble the Japanese reply with word tiles.',
    es: 'Elige qué quieres decir y arma la respuesta en japonés con fichas.',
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
    es: 'Con humor',
  },
  travelRapportLabel: {
    en: 'Comfort',
    es: 'Ambiente',
  },
  travelRapportWarm: {
    en: 'Warm Connection',
    es: 'Buena conexión',
  },
  travelRapportSteady: {
    en: 'Comfortable',
    es: 'Ambiente',
  },
  travelRapportGuarded: {
    en: 'Cautious',
    es: 'Con cautela',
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
    es: 'Con dudas',
  },
  travelMoodDelighted: {
    en: 'Delighted',
    es: 'Encantado',
  },
  travelCulturalTip: {
    en: 'Reading the Air',
    es: 'Nota cultural',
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
    es: 'Buena conexión',
  },
  travelEndingSilver: {
    en: 'Friendly Moment',
    es: 'Buen momento',
  },
  travelEndingDetour: {
    en: 'Polite Detour',
    es: 'Lección cultural',
  },
  travelPathRecap: {
    en: 'Path Recap',
    es: 'Resumen de la charla',
  },
  travelKeyPhrases: {
    en: 'Key Travel Phrases',
    es: 'Frases clave para tu viaje',
  },
  travelSaveToSrs: {
    en: 'Save to Notebook SRS',
    es: 'Guardar en cuaderno',
  },
  travelSavedToSrs: {
    en: 'Saved in SRS',
    es: 'Guardada',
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
    es: 'Diálogo',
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
    es: 'Modo de práctica en encuentros de viaje',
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
    es: 'Escuchar frase',
  },
  travelIntentStepHint: {
    en: 'Choose what you want to say — you will build the Japanese reply next.',
    es: 'Elige qué quieres decir y después arma la respuesta en japonés.',
  },
  travelToastEndingUnlocked: {
    en: 'New ending unlocked! +{xp} XP',
    es: '¡Nuevo final desbloqueado! +{xp} XP',
  },
  travelToastReplayComplete: {
    en: 'Encounter replayed · +{xp} XP',
    es: 'Encuentro completado · +{xp} XP',
  },

  // First-Visit Welcome / Onboarding Overlay
  onboardingTitle: {
    en: 'Welcome to Matta!',
    es: '¡Bienvenido a Matta!',
  },
  onboardingSubtitle: {
    en: "Looks like it's your first time here. Tell us where you are so we can tailor Matta to your level.",
    es: 'Parece que es tu primera vez aquí. Cuéntanos por dónde vas para adaptar el juego a tu ritmo.',
  },
  onboardingChapterHeading: {
    en: 'Which Minna no Nihongo chapter are you on?',
    es: '¿En qué capítulo de Minna no Nihongo estás?',
  },
  onboardingStartChapter: {
    en: 'Start at Chapter {n}',
    es: 'Empezar en el capítulo {n}',
  },
  onboardingAltHeading: {
    en: 'Not using Minna no Nihongo, or just exploring?',
    es: '¿No usas Minna no Nihongo o solo quieres explorar?',
  },
  onboardingTravelTitle: {
    en: 'Travel Encounters',
    es: 'Escenarios de viaje',
  },
  onboardingTravelDesc: {
    en: 'Interactive real-life dialogues in Japan — no textbook needed.',
    es: 'Diálogos interactivos en Japón (avión, café, restaurante, conocer gente) sin capítulos.',
  },
  onboardingVisualTitle: {
    en: 'Visual Vocabulary',
    es: 'Vocabulario visual',
  },
  onboardingVisualDesc: {
    en: 'Learn everyday words and actions with watercolor cards & native audio.',
    es: 'Aprende palabras y acciones con ilustraciones y audio nativo.',
  },
  onboardingScratchTitle: {
    en: 'Start from scratch (Ch. 1)',
    es: 'Empezar desde cero (Cap. 1)',
  },
  onboardingScratchDesc: {
    en: 'Try the story from the very beginning with romaji or furigana.',
    es: 'Prueba la historia desde el principio, con romaji o furigana.',
  },
  ariaOnboardingChapters: {
    en: 'Choose your Minna no Nihongo chapter (1 to 25)',
    es: 'Elige tu capítulo de Minna no Nihongo (1 al 25)',
  },

  // Single Translation Toggle (Story Mode)
  showTranslation: {
    en: 'Show Translation',
    es: 'Mostrar traducción',
  },
  translationToggleHide: {
    en: 'Hide',
    es: 'Ocultar',
  },
  translationToggleShow: {
    en: 'Translation',
    es: 'Traducción',
  },
  ariaToggleTranslation: {
    en: 'Show or hide translation',
    es: 'Mostrar u ocultar traducción',
  },
  tapToRevealTranslation: {
    en: 'Tap to reveal translation',
    es: 'Toca para ver la traducción',
  },

  // Voice Practice, Dictation & Voice Choice Speaking (Web Speech Recognition)
  voiceSpeak: {
    en: 'Speak',
    es: 'Repetir',
  },
  voiceListening: {
    en: 'Listening…',
    es: 'Escuchando…',
  },
  voiceStop: {
    en: 'Stop',
    es: 'Detener',
  },
  voiceGreat: {
    en: 'Great!',
    es: '¡Muy bien!',
  },
  voiceClose: {
    en: 'Almost!',
    es: '¡Casi!',
  },
  voiceRetry: {
    en: 'Try again',
    es: 'Intenta de nuevo',
  },
  voiceHeardLabel: {
    en: 'Heard',
    es: 'Escuchado',
  },
  voiceTryAgainAction: {
    en: 'Try again',
    es: 'Repetir',
  },
  voiceListenModel: {
    en: 'Hear model',
    es: 'Escuchar modelo',
  },
  voiceDismiss: {
    en: 'Dismiss feedback',
    es: 'Cerrar resultado',
  },
  voiceUnsupportedTooltip: {
    en: 'Microphone available in Chrome, Edge, or Safari',
    es: 'Micrófono disponible en Chrome, Edge o Safari',
  },
  ariaVoicePractice: {
    en: 'Practice speaking in Japanese',
    es: 'Practicar pronunciación en japonés',
  },
  ariaVoiceStop: {
    en: 'Stop listening',
    es: 'Detener micrófono',
  },
  voiceDictate: {
    en: 'Dictate in Japanese',
    es: 'Dictar en japonés',
  },
  voiceDictateListening: {
    en: 'Listening… tap to stop',
    es: 'Escuchando… toca para detener',
  },
  ariaVoiceDictate: {
    en: 'Dictate Japanese answer by voice',
    es: 'Dictar respuesta en japonés por voz',
  },
  voiceSpeakChoice: {
    en: 'Speak your reply',
    es: 'Di tu respuesta',
  },
  voiceSpeakChoiceListening: {
    en: 'Listening… say one of the replies',
    es: 'Escuchando… di una de las respuestas',
  },
  voiceChoiceMatched: {
    en: 'Matched reply!',
    es: '¡Respuesta reconocida!',
  },
  voiceChoiceNoMatch: {
    en: "Couldn't match a reply — try speaking again or tap an option.",
    es: 'No coincidió con ninguna opción. Intenta decirla de nuevo o tócala.',
  },
  ariaVoiceSpeakChoice: {
    en: 'Speak one of the Japanese replies aloud',
    es: 'Decir en voz alta una de las respuestas en japonés',
  },
  voiceErrUnsupported: {
    en: 'Microphone available in Chrome, Edge, or Safari.',
    es: 'Micrófono disponible en Chrome, Edge o Safari.',
  },
  voiceErrNotAllowed: {
    en: 'Microphone access was blocked. Allow it in your browser settings.',
    es: 'El permiso del micrófono está bloqueado. Habilítalo en tu navegador.',
  },
  voiceErrNoSpeech: {
    en: "Didn't hear any speech. Tap the mic and try again.",
    es: 'No se escuchó voz. Toca el micrófono e intenta de nuevo.',
  },
  voiceErrAudioCapture: {
    en: 'No microphone was found on this device.',
    es: 'No se encontró ningún micrófono en este dispositivo.',
  },
  voiceErrNetwork: {
    en: 'Connection error during voice recognition. Please try again.',
    es: 'Error de conexión al reconocer tu voz. Intenta de nuevo.',
  },
  voiceErrUnknown: {
    en: 'Could not recognize your voice. Please try again.',
    es: 'No se pudo reconocer tu voz. Intenta de nuevo.',
  },

  // Hiragana, Katakana & Kanji N5 Practice Studio
  scriptSysHiragana: {
    en: 'Hiragana',
    es: 'Hiragana',
  },
  scriptSysKatakana: {
    en: 'Katakana',
    es: 'Katakana',
  },
  scriptSysKanji: {
    en: 'Kanji N5',
    es: 'Kanji N5',
  },
  scriptModeChart: {
    en: 'Chart & Study',
    es: 'Tabla y estudio',
  },
  scriptModeQuiz: {
    en: 'Quick Quiz',
    es: 'Práctica rápida',
  },
  scriptKanaBasic: {
    en: 'Basic (46)',
    es: 'Básicos (46)',
  },
  scriptKanaDakuten: {
    en: 'Dakuten (25)',
    es: 'Con dakuten (25)',
  },
  scriptKanaYoon: {
    en: 'Combinations (33)',
    es: 'Combinaciones (33)',
  },
  scriptKanaAll: {
    en: 'All',
    es: 'Todos',
  },
  scriptKanjiUpTo: {
    en: 'Up to Ch. {n}',
    es: 'Hasta Cap. {n}',
  },
  scriptKanjiCh1_5: {
    en: 'Ch. 1–5',
    es: 'Cap. 1–5',
  },
  scriptKanjiCh6_10: {
    en: 'Ch. 6–10',
    es: 'Cap. 6–10',
  },
  scriptKanjiCh11_15: {
    en: 'Ch. 11–15',
    es: 'Cap. 11–15',
  },
  scriptKanjiCh16_25: {
    en: 'Ch. 16–25',
    es: 'Cap. 16–25',
  },
  scriptKanjiAll: {
    en: 'All (125)',
    es: 'Todos (125)',
  },
  scriptQuizKanaToRomaji: {
    en: 'Kana → Romaji',
    es: 'Kana → Romaji',
  },
  scriptQuizRomajiToKana: {
    en: 'Romaji / Audio → Kana',
    es: 'Audio / Romaji → Kana',
  },
  scriptQuizKanjiToMeaning: {
    en: 'Kanji → Meaning',
    es: 'Kanji → Significado',
  },
  scriptQuizKanjiToReading: {
    en: 'Kanji → Reading',
    es: 'Kanji → Lectura',
  },
  scriptStrokesLabel: {
    en: 'Strokes',
    es: 'Trazos',
  },
  scriptStrokeSingular: {
    en: '{n} stroke',
    es: '{n} trazo',
  },
  scriptStrokePlural: {
    en: '{n} strokes',
    es: '{n} trazos',
  },
  scriptOnyomi: {
    en: "On'yomi",
    es: "On'yomi",
  },
  scriptKunyomi: {
    en: "Kun'yomi",
    es: "Kun'yomi",
  },
  scriptMemoryTip: {
    en: 'Memory Tip',
    es: 'Truco para recordarlo',
  },
  scriptExampleWord: {
    en: 'Example Word',
    es: 'Palabra de ejemplo',
  },
  scriptExampleWords: {
    en: 'Example Words',
    es: 'Palabras de ejemplo',
  },
  scriptNextQuestion: {
    en: 'Next Question',
    es: 'Siguiente',
  },
  scriptChartTapHint: {
    en: 'Tap any character to hear it and view its memory tip.',
    es: 'Toca cualquier carácter para escucharlo y ver su truco.',
  },
  scriptKanjiTapHint: {
    en: 'Tap any kanji to inspect readings, strokes, and examples.',
    es: 'Toca cualquier kanji para ver sus lecturas, trazos y ejemplos.',
  },
  scriptPromptKanaToRomaji: {
    en: 'Choose the matching reading:',
    es: 'Elige la lectura correcta:',
  },
  scriptPromptRomajiToKana: {
    en: 'Listen and choose the matching character:',
    es: 'Escucha y elige el carácter correcto:',
  },
  scriptPromptKanjiToMeaning: {
    en: 'What does this kanji mean?',
    es: '¿Qué significa este kanji?',
  },
  scriptPromptKanjiToReading: {
    en: 'Choose the main reading for this kanji:',
    es: 'Elige la lectura principal de este kanji:',
  },
  scriptQuizCorrect: {
    en: 'Spot on!',
    es: '¡Exacto!',
  },
  scriptQuizWrong: {
    en: 'Not quite — check the answer below',
    es: '¡Casi! Revisa la respuesta abajo',
  },
  scriptQuizStreak: {
    en: 'Streak',
    es: 'Racha',
  },
  scriptQuizCorrectCount: {
    en: 'Correct',
    es: 'Aciertos',
  },
  scriptShortcutsHint: {
    en: '1–4 Answer · R Listen · Enter Next',
    es: '1–4 Elegir · R Escuchar · Enter Siguiente',
  },
  scriptPrevKanji: {
    en: 'Previous',
    es: 'Anterior',
  },
  scriptNextKanji: {
    en: 'Next',
    es: 'Siguiente',
  },
  ariaScriptSystem: {
    en: 'Japanese writing system',
    es: 'Sistema de escritura japonesa',
  },
  ariaScriptViewMode: {
    en: 'Chart or quiz mode',
    es: 'Modo tabla o práctica rápida',
  },
  ariaScriptFilter: {
    en: 'Character filter',
    es: 'Filtro de caracteres',
  },
  ariaScriptQuizDir: {
    en: 'Quiz direction',
    es: 'Dirección de la práctica',
  },
  ariaScriptKanaChart: {
    en: 'Interactive kana chart',
    es: 'Tabla interactiva de kana',
  },
  ariaScriptKanjiGrid: {
    en: 'JLPT N5 kanji grid',
    es: 'Cuadrícula de kanji N5',
  },

  // Travel Hub Section Switcher (Scenarios vs Real Japanese)
  travelTabScenarios: {
    en: 'Scenarios',
    es: 'Escenarios',
  },
  travelTabRealJp: {
    en: 'Real Japanese',
    es: 'Japonés real',
  },
  ariaTravelSectionTabs: {
    en: 'Travel hub sections',
    es: 'Secciones de viaje',
  },

  // Notebook Vocabulary Reference Toggle & Filter
  notebookVocabListTab: {
    en: 'List',
    es: 'Lista',
  },
  notebookVocabTrainTab: {
    en: 'Vocab Trainer',
    es: 'Entrenar',
  },
  ariaNotebookVocabMode: {
    en: 'Vocabulary study view',
    es: 'Vista de vocabulario',
  },
  ariaNotebookVocabFilter: {
    en: 'Filter vocabulary by word type',
    es: 'Filtrar vocabulario por tipo de palabra',
  },
  notebookVocabSearchPlaceholder: {
    en: 'Filter words (JP, romaji, EN/ES)...',
    es: 'Filtrar palabras (japonés, romaji, ES/EN)...',
  },
  notebookVocabFilterAll: {
    en: 'All',
    es: 'Todas',
  },
  notebookVocabFilterVerbs: {
    en: 'Verbs',
    es: 'Verbos',
  },
  notebookVocabFilterAdj: {
    en: 'Adj.',
    es: 'Adj.',
  },
  notebookVocabFilterNouns: {
    en: 'Nouns',
    es: 'Sust.',
  },
  notebookVocabFilterExpr: {
    en: 'Expr.',
    es: 'Expr.',
  },
  notebookVocabNoMatches: {
    en: 'No matching words in this chapter.',
    es: 'No hay palabras que coincidan en este capítulo.',
  },
  notebookVocabResetFilter: {
    en: 'Show all',
    es: 'Ver todas',
  },

  // Command Palette: Real Japanese & MNN Vocabulary Trainer
  cmdkQuickRealJpLabel: {
    en: 'Real Japanese — Connectors, Aizuchi & Traditions',
    es: 'Japonés real · Conectores, reacciones y tradiciones',
  },
  cmdkQuickRealJpSub: {
    en: '45 authentic expressions, registers & conversational drills',
    es: '45 expresiones cotidianas, registros y charlas interactivas',
  },
  cmdkQuickVocabTrainerLabel: {
    en: 'MNN Vocabulary Trainer',
    es: 'Entrenador de vocabulario MNN',
  },
  cmdkQuickVocabTrainerSub: {
    en: 'Fast 10-word recall drills across all 25 chapters',
    es: 'Rondas rápidas de 10 palabras de los 25 capítulos',
  },
  cmdkGroupRealJp: {
    en: 'Real Japanese Expressions',
    es: 'Expresiones de japonés real',
  },
  cmdkRealJpRegFormal: {
    en: 'Formal',
    es: 'Formal',
  },
  cmdkRealJpRegEveryday: {
    en: 'Everyday',
    es: 'Cotidiano',
  },
  cmdkRealJpRegCasual: {
    en: 'With Friends',
    es: 'Con amigos',
  },

  // Daily Study Streak (Calendar Streak)
  dailyStreakTitle: {
    en: 'Daily Study Streak',
    es: 'Racha diaria de estudio',
  },
  dailyStreakHudLabel: {
    en: 'Daily streak',
    es: 'Racha diaria',
  },
  dailyStreakDaySingular: {
    en: 'day',
    es: 'día',
  },
  dailyStreakDayPlural: {
    en: 'days',
    es: 'días',
  },
  dailyStreakBest: {
    en: 'Best',
    es: 'Mejor racha',
  },
  dailyStreakDoneToday: {
    en: 'Done today',
    es: 'Hoy completado',
  },
  dailyStreakTodoToday: {
    en: 'Do 1 exercise today',
    es: 'Haz 1 ejercicio hoy',
  },
  dailyStreakWeekAria: {
    en: 'Last 7 days of study activity',
    es: 'Últimos 7 días de actividad de estudio',
  },
  dailyStreakStudied: {
    en: 'Studied',
    es: 'Estudiado',
  },
  dailyStreakNotStudied: {
    en: 'Not studied yet',
    es: 'Sin estudiar todavía',
  },
  dailyStreakTodayTag: {
    en: 'Today',
    es: 'Hoy',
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
