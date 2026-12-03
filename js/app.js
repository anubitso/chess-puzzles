// === Scoring rules ===
const TIME_LIMIT_MS = 60 * 1000;      // 1 minute per puzzle
const LEGENDARY_MS = 10 * 1000;       // solved in under 10 seconds => legendary
const POINTS = { legendary: 20, normal: 10, late: 5 };
const LEGACY_POINTS = POINTS.normal;  // puzzles solved in older versions (no timing data)

// === Translations ===
const LANG_META = {
  en: { dir: 'ltr', locale: 'en-US' },
  fa: { dir: 'rtl', locale: 'fa-IR' },
  ru: { dir: 'ltr', locale: 'ru-RU' },
  zh: { dir: 'ltr', locale: 'zh-CN' }
};

const LANGS = {
  en: {
    pageTitle: "Chess Puzzles",
    appTitle: "♟ Chess Puzzles ♟",
    subtitle: "Chess puzzles – over 500 challenges",
    progress: "Progress:",
    puzzleNum: "Puzzle {n} of {total}",
    type_mate1: "Mate in 1",
    type_mate2: "Mate in 2",
    type_capture: "Win material",
    difficulty: "Difficulty: {d}",
    diff1: "Easy", diff2: "Medium", diff3: "Hard",
    turnWhite: "White to move",
    turnBlack: "Black to move",
    solvedBadge: "✓ Solved",
    btnPrev: "Previous", btnNext: "Next", btnReset: "Reset",
    btnHint: "Hint", btnFlip: "Flip board", btnLevels: "Levels",
    helpTitle: "How to play:",
    helpClick: "• Click a piece, then click the destination square.",
    helpScoring: "• <b>Scoring</b>: every puzzle is worth {base} points. Solve it within {minutes} min or you only get {late}. Solve it in under {fast} seconds for a legendary {legend} points! Reset does not restart the timer.",
    helpHint: "• <b>Hint</b>: shows the correct move.",
    helpReset: "• <b>Reset</b>: restart the puzzle position.",
    helpFlip: "• <b>Flip board</b>: the side to move is automatically shown at the bottom; use this button to view the current puzzle from the other side.",
    helpSave: "• Progress is saved automatically.",
    helpKeys: "• Keys: {next} next, {prev} previous, R reset, H hint, F flip.",
    modalTitle: "Select a level",
    filterAll: "All", filterTodo: "Unsolved", filterDone: "Solved",
    legUnsolved: "Unsolved", legSolved: "Solved", legCurrent: "Current puzzle",
    legBadge: "Corner badge: <b>{n1}</b> = mate in 1, <b>{n2}</b> = mate in 2, <b>×</b> = win material",
    scoreTotal: "Total score",
    scoreSub: "{solved} scored · {legend} ★ legendary",
    tier_legendary: "★ Legendary", tier_normal: "On time", tier_late: "Overtime",
    earned: "{pts} points",
    secUnit: "s",
    illegalMove: "Illegal move",
    notMate: "Not checkmate! Wrong move.",
    notBest: "That is not the best move.",
    mate2Wrong: "This move does not lead to mate in two.",
    notMateNow: "This move is not checkmate.",
    greatWait: "Great! Waiting for the opponent's move...",
    nowMate: "Now deliver checkmate in one move!",
    drawn: "The game ended in a draw – press Reset.",
    gameOver: "The game is over – press Reset.",
    hintToast: "Hint: {from} → {to}",
    resetToast: "Puzzle reset",
    flipBlack: "Board flipped – black at the bottom",
    flipWhite: "Board flipped – white at the bottom (standard)",
    lastPuzzle: "This is the last puzzle",
    firstPuzzle: "This is the first puzzle",
    solvedLegendary: "🌟 Legendary! Puzzle {n} solved in {time}",
    solvedNormal: "🎉 Puzzle {n} solved in {time}",
    solvedLate: "⏰ Puzzle {n} solved in {time} – time was up",
    pointsGain: "{gain} points",
    pointsKept: "best score stays {best}",
    replayNoChange: "Already solved – your score does not change",
    boardClassic: "Board: Classic",
    boardGreen: "Board: Green & White",
    boardOrange: "Board: Orange & White",
    boardBlue: "Board: Blue & White",
    boardGray: "Board: Light Gray & White",
    settingsTitle: "Settings",
    settingsLang: "Language",
    settingsBoard: "Board colours",
    settingsMode: "Game mode",
    modeNormal: "Normal (no timer, no points)",
    modeChallenge: "Challenge (timer & points)",
    normalSolved: "Solved!",
    boardDarkGray: "Board: Dark Gray & Light Gray",
    boardBrownYellow: "Board: Dark Brown & Dark Yellow",
    boardDarkGreen: "Board: Dark Green & Light Green",
  },
  fa: {
    pageTitle: "شطرنج پازل - Chess Puzzles",
    appTitle: "♟ شطرنج پازل ♟",
    subtitle: "پازل‌های شطرنج - بیش از ۵۰۰ معما",
    progress: "پیشرفت:",
    puzzleNum: "پازل {n} از {total}",
    type_mate1: "مات در یک حرکت",
    type_mate2: "مات در دو حرکت",
    type_capture: "بردن مهره",
    difficulty: "سختی: {d}",
    diff1: "آسان", diff2: "متوسط", diff3: "سخت",
    turnWhite: "نوبت سفید",
    turnBlack: "نوبت سیاه",
    solvedBadge: "✓ حل‌شده",
    btnPrev: "قبلی", btnNext: "بعدی", btnReset: "ریست",
    btnHint: "راهنما", btnFlip: "چرخش تخته", btnLevels: "مراحل",
    helpTitle: "راهنمای بازی:",
    helpClick: "• روی مهره کلیک کن، سپس روی خانه مقصد.",
    helpScoring: "• <b>امتیاز</b>: هر پازل {base} امتیاز دارد. اگر در {minutes} دقیقه حل نشود فقط {late} امتیاز می‌گیری و اگر زیر {fast} ثانیه حلش کنی امتیاز افسانه‌ای {legend} می‌گیری! ریست تایمر را از نو شروع نمی‌کند.",
    helpHint: "• <b>راهنما</b>: حرکت درست را نشان می‌دهد.",
    helpReset: "• <b>ریست</b>: پازل را از ابتدا شروع کن.",
    helpFlip: "• <b>چرخش تخته</b>: تخته به‌صورت خودکار طوری قرار می‌گیرد که مهره‌های نوبت‌دار پایین باشند؛ با این دکمه می‌توانی نمای همین پازل را برعکس کنی.",
    helpSave: "• پیشرفت خودکار ذخیره می‌شود.",
    helpKeys: "• کلیدها: {next} بعدی، {prev} قبلی، R ریست، H راهنما، F چرخش.",
    modalTitle: "انتخاب مرحله",
    filterAll: "همه", filterTodo: "حل‌نشده", filterDone: "حل‌شده",
    legUnsolved: "حل‌نشده", legSolved: "حل‌شده", legCurrent: "پازل فعلی",
    legBadge: "نشان گوشه: <b>{n1}</b>=مات در یک، <b>{n2}</b>=مات در دو، <b>×</b>=بردن مهره",
    scoreTotal: "مجموع امتیاز",
    scoreSub: "{solved} پازل امتیازدار · {legend} ★ افسانه‌ای",
    tier_legendary: "★ افسانه‌ای", tier_normal: "در زمان مقرر", tier_late: "خارج از زمان",
    earned: "{pts} امتیاز",
    secUnit: "ثانیه",
    illegalMove: "حرکت غیرمجاز است",
    notMate: "مات نشد! حرکت درست نیست.",
    notBest: "این بهترین حرکت نیست.",
    mate2Wrong: "این حرکت مات در دو حرکت نمی‌شود.",
    notMateNow: "این حرکت مات نمی‌شود.",
    greatWait: "آفرین! منتظر حرکت حریف...",
    nowMate: "حالا مات در یک حرکت کن!",
    drawn: "بازی مساوی شد - ریست بزن",
    gameOver: "بازی تمام شده - ریست بزن",
    hintToast: "راهنما: {from} → {to}",
    resetToast: "پازل ریست شد",
    flipBlack: "تخته چرخید - نمای سیاه (مهره‌ها پایین)",
    flipWhite: "تخته چرخید - نمای سفید (استاندارد)",
    lastPuzzle: "این آخرین پازل است",
    firstPuzzle: "این اولین پازل است",
    solvedLegendary: "🌟 افسانه‌ای! پازل {n} در {time} حل شد",
    solvedNormal: "🎉 آفرین! پازل {n} در {time} حل شد",
    solvedLate: "⏰ پازل {n} در {time} حل شد – زمان تمام شده بود",
    pointsGain: "{gain} امتیاز",
    pointsKept: "بهترین امتیاز شما {best} می‌ماند",
    replayNoChange: "قبلاً حل شده – امتیاز تغییری نمی‌کند",
    boardClassic: "تخته: کلاسیک",
    boardGreen: "تخته: سبز و سفید",
    boardOrange: "تخته: نارنجی و سفید",
    boardBlue: "تخته: آبی و سفید",
    boardGray: "تخته: خاکستری روشن و سفید",
    settingsTitle: "تنظیمات",
    settingsLang: "زبان",
    settingsBoard: "رنگ تخته",
    settingsMode: "حالت بازی",
    modeNormal: "نرمال (بدون تایمر و امتیاز)",
    modeChallenge: "چالشی (تایمر و امتیاز)",
    normalSolved: "حل شد!",
    boardDarkGray: "تخته: خاکستری تیره و خاکستری روشن",
    boardBrownYellow: "تخته: قهوه‌ای تیره و زرد تیره",
    boardDarkGreen: "تخته: سبز تیره و سبز روشن",
  },
  ru: {
    pageTitle: "Шахматные задачи - Chess Puzzles",
    appTitle: "♟ Шахматные задачи ♟",
    subtitle: "Шахматные головоломки — более 500 задач",
    progress: "Прогресс:",
    puzzleNum: "Задача {n} из {total}",
    type_mate1: "Мат в 1 ход",
    type_mate2: "Мат в 2 хода",
    type_capture: "Выигрыш материала",
    difficulty: "Сложность: {d}",
    diff1: "Лёгкая", diff2: "Средняя", diff3: "Трудная",
    turnWhite: "Ход белых",
    turnBlack: "Ход чёрных",
    solvedBadge: "✓ Решено",
    btnPrev: "Назад", btnNext: "Далее", btnReset: "Сброс",
    btnHint: "Подсказка", btnFlip: "Повернуть", btnLevels: "Уровни",
    helpTitle: "Как играть:",
    helpClick: "• Нажмите на фигуру, затем на клетку назначения.",
    helpScoring: "• <b>Очки</b>: каждая задача стоит {base} очков. Если не решить её за {minutes} мин, дадут только {late}. Решите быстрее чем за {fast} секунд — получите легендарные {legend} очков! Сброс не перезапускает таймер.",
    helpHint: "• <b>Подсказка</b>: показывает верный ход.",
    helpReset: "• <b>Сброс</b>: начать задачу заново.",
    helpFlip: "• <b>Повернуть</b>: сторона, которая ходит, автоматически показывается внизу; кнопка переворачивает доску для текущей задачи.",
    helpSave: "• Прогресс сохраняется автоматически.",
    helpKeys: "• Клавиши: {next} далее, {prev} назад, R сброс, H подсказка, F поворот.",
    modalTitle: "Выбор уровня",
    filterAll: "Все", filterTodo: "Нерешённые", filterDone: "Решённые",
    legUnsolved: "Не решена", legSolved: "Решена", legCurrent: "Текущая задача",
    legBadge: "Значок в углу: <b>{n1}</b> = мат в 1 ход, <b>{n2}</b> = мат в 2 хода, <b>×</b> = выигрыш материала",
    scoreTotal: "Всего очков",
    scoreSub: "Задач с очками: {solved} · {legend} ★ легендарных",
    tier_legendary: "★ Легендарно", tier_normal: "В срок", tier_late: "Время вышло",
    earned: "{pts} очков",
    secUnit: "с",
    illegalMove: "Недопустимый ход",
    notMate: "Это не мат! Неверный ход.",
    notBest: "Это не лучший ход.",
    mate2Wrong: "Этот ход не ведёт к мату в 2 хода.",
    notMateNow: "Этот ход не ставит мат.",
    greatWait: "Отлично! Ждём ход соперника...",
    nowMate: "Теперь поставьте мат в один ход!",
    drawn: "Партия закончилась вничью — нажмите «Сброс».",
    gameOver: "Игра окончена — нажмите «Сброс».",
    hintToast: "Подсказка: {from} → {to}",
    resetToast: "Задача сброшена",
    flipBlack: "Доска повёрнута — чёрные внизу",
    flipWhite: "Доска повёрнута — белые внизу (стандарт)",
    lastPuzzle: "Это последняя задача",
    firstPuzzle: "Это первая задача",
    solvedLegendary: "🌟 Легендарно! Задача {n} решена за {time}",
    solvedNormal: "🎉 Задача {n} решена за {time}",
    solvedLate: "⏰ Задача {n} решена за {time} — время вышло",
    pointsGain: "{gain} очков",
    pointsKept: "лучший результат остаётся {best}",
    replayNoChange: "Задача уже решена — очки не меняются",
    boardClassic: "Доска: классика",
    boardGreen: "Доска: зелёная и белая",
    boardOrange: "Доска: оранжевая и белая",
    boardBlue: "Доска: синяя и белая",
    boardGray: "Доска: светло-серая и белая",
    settingsTitle: "Настройки",
    settingsLang: "Язык",
    settingsBoard: "Цвет доски",
    settingsMode: "Режим игры",
    modeNormal: "Обычный (без таймера и очков)",
    modeChallenge: "Испытание (таймер и очки)",
    normalSolved: "Решено!",
    boardDarkGray: "Доска: тёмно-серая и светло-серая",
    boardBrownYellow: "Доска: тёмно-коричневая и тёмно-жёлтая",
    boardDarkGreen: "Доска: тёмно-зелёная и светло-зелёная",
  },
  zh: {
    pageTitle: "国际象棋谜题 - Chess Puzzles",
    appTitle: "♟ 国际象棋谜题 ♟",
    subtitle: "国际象棋谜题 - 超过 500 道挑战",
    progress: "进度：",
    puzzleNum: "第 {n} 题 / 共 {total} 题",
    type_mate1: "一步杀",
    type_mate2: "两步杀",
    type_capture: "赢子",
    difficulty: "难度：{d}",
    diff1: "简单", diff2: "中等", diff3: "困难",
    turnWhite: "白方走棋",
    turnBlack: "黑方走棋",
    solvedBadge: "✓ 已解决",
    btnPrev: "上一题", btnNext: "下一题", btnReset: "重置",
    btnHint: "提示", btnFlip: "翻转棋盘", btnLevels: "关卡",
    helpTitle: "游戏说明：",
    helpClick: "• 先点击一枚棋子，再点击目标格。",
    helpScoring: "• <b>计分</b>：每道题 {base} 分。如果 {minutes} 分钟内没有解出，只能得 {late} 分；在 {fast} 秒内解出可获得传奇 {legend} 分！重置不会重新开始计时。",
    helpHint: "• <b>提示</b>：显示正确的走法。",
    helpReset: "• <b>重置</b>：重新开始本题。",
    helpFlip: "• <b>翻转棋盘</b>：棋盘会自动把走棋一方放在下方；用此按钮可从另一方视角查看当前题目。",
    helpSave: "• 进度会自动保存。",
    helpKeys: "• 快捷键：{next} 下一题，{prev} 上一题，R 重置，H 提示，F 翻转。",
    modalTitle: "选择关卡",
    filterAll: "全部", filterTodo: "未解决", filterDone: "已解决",
    legUnsolved: "未解决", legSolved: "已解决", legCurrent: "当前题目",
    legBadge: "角标：<b>{n1}</b> = 一步杀，<b>{n2}</b> = 两步杀，<b>×</b> = 赢子",
    scoreTotal: "总积分",
    scoreSub: "已得分 {solved} 题 · {legend} 题 ★ 传奇",
    tier_legendary: "★ 传奇", tier_normal: "按时", tier_late: "超时",
    earned: "{pts} 分",
    secUnit: "秒",
    illegalMove: "非法走法",
    notMate: "没有将死！走法不对。",
    notBest: "这不是最佳走法。",
    mate2Wrong: "这步棋无法在两步内将死。",
    notMateNow: "这步棋不能将死。",
    greatWait: "太棒了！等待对手走棋…",
    nowMate: "现在一步将死！",
    drawn: "对局和棋——请点击重置。",
    gameOver: "对局已结束——请点击重置。",
    hintToast: "提示：{from} → {to}",
    resetToast: "题目已重置",
    flipBlack: "棋盘已翻转——黑方在下",
    flipWhite: "棋盘已翻转——白方在下（标准）",
    lastPuzzle: "这是最后一题",
    firstPuzzle: "这是第一题",
    solvedLegendary: "🌟 传奇！第 {n} 题用时 {time} 解决",
    solvedNormal: "🎉 第 {n} 题用时 {time} 解决",
    solvedLate: "⏰ 第 {n} 题用时 {time} 解决——已超时",
    pointsGain: "{gain} 分",
    pointsKept: "最高分仍为 {best}",
    replayNoChange: "此题已解决——积分不变",
    boardClassic: "棋盘：经典",
    boardGreen: "棋盘：绿白",
    boardOrange: "棋盘：橙白",
    boardBlue: "棋盘：蓝白",
    boardGray: "棋盘：浅灰白",
    settingsTitle: "设置",
    settingsLang: "语言",
    settingsBoard: "棋盘颜色",
    settingsMode: "游戏模式",
    modeNormal: "普通（无计时和积分）",
    modeChallenge: "挑战（计时和积分）",
    normalSolved: "已解决！",
    boardDarkGray: "棋盘：深灰浅灰",
    boardBrownYellow: "棋盘：深棕深黄",
    boardDarkGreen: "棋盘：深绿浅绿",
  }
};

// === Game state ===
const STORAGE_KEY = 'chessPuzzleProgress_v2';
const STORAGE_CURRENT = 'chessPuzzleCurrent_v2';
const STORAGE_ATTEMPTS = 'chessPuzzleAttempts_v2';
const STORAGE_CURRENT_ID = 'chessPuzzleCurrentId_v3'; // stable puzzle id (survives list re-ordering)
const STORAGE_SCORES = 'chessPuzzleScores_v1';        // best score per puzzle id
const STORAGE_LANG = 'chessPuzzleLang_v1';
const STORAGE_BOARD = 'chessPuzzleBoard_v1';        // board colour theme
const STORAGE_TIMES = 'chessPuzzleSolveTimes_v1';   // solve time (ms) per puzzle id
const STORAGE_MODE = 'chessPuzzleMode_v1';            // 'normal' or 'challenge'

const PIECE_GLYPHS = { 'k':'♚','q':'♛','r':'♜','b':'♝','n':'♞','p':'♟' };

// Board colour themes: light squares, dark squares, coordinate colour on dark squares
const BOARD_THEMES = {
  classic: { light: '#f0d9b5', dark: '#b58863', coord: 'rgba(240, 217, 181, 0.9)' },
  green:   { light: '#ffffff', dark: '#6a9b4c', coord: 'rgba(255, 255, 255, 0.95)' },
  orange:  { light: '#ffffff', dark: '#e8862a', coord: 'rgba(255, 255, 255, 0.95)' },
  blue:    { light: '#ffffff', dark: '#5b8fc7', coord: 'rgba(255, 255, 255, 0.95)' },
  gray:    { light: '#ffffff', dark: '#c4c8cc', coord: 'rgba(40, 40, 40, 0.8)' },
  darkgray:    { light: '#d9dcdf', dark: '#5f6368', coord: 'rgba(255, 255, 255, 0.92)' },
  brownyellow: { light: '#c9a227', dark: '#5c3a1e', coord: 'rgba(245, 230, 200, 0.92)' },
  darkgreen:   { light: '#c6e3a1', dark: '#3e7233', coord: 'rgba(255, 255, 255, 0.95)' }
};
let currentBoardTheme = 'classic';
function applyBoardTheme(name) {
  if (!BOARD_THEMES[name]) name = 'classic';
  currentBoardTheme = name;
  const th = BOARD_THEMES[name];
  const st = document.documentElement.style;
  st.setProperty('--sq-light', th.light);
  st.setProperty('--sq-dark', th.dark);
  st.setProperty('--coord-on-dark', th.coord);
  try { localStorage.setItem(STORAGE_BOARD, name); } catch(e) {}
}

let chess = null;
let currentPuzzleIdx = 0;
let selectedSquare = null;
let legalMovesForSelected = [];
let lastMove = null;
let hintActive = false;
let waitingForOpponent = false;
let mate2State = null;
let currentFilter = 'all';
let boardFlipped = false;   // true => black pieces at the bottom
let manualFlip = false;     // player pressed the flip button for the current puzzle
let currentLang = 'en';

// Timer state (per puzzle)
let timerElapsed = 0;       // ms of active play on the current puzzle
let timerLast = Date.now();
let timerRunning = false;
let solvedThisRun = false;
let solvedElapsed = null;
let solvedPoints = null;
let alreadySolved = false;  // solved in an earlier attempt: no timer, no score change

// === i18n helpers ===
function digitsFa(str) {
  const map = ['۰','۱','۲','۳','۴','۵','۶','۷','۸','۹'];
  return String(str).replace(/\d/g, d => map[parseInt(d)]);
}
function localDigits(str) {
  return currentLang === 'fa' ? digitsFa(str) : String(str);
}
function fmt(n) {            // plain number, no grouping
  try { return new Intl.NumberFormat(LANG_META[currentLang].locale, { useGrouping: false }).format(n); }
  catch(e) { return localDigits(n); }
}
function fmtScore(n) {       // number with thousands separators
  try { return new Intl.NumberFormat(LANG_META[currentLang].locale).format(n); }
  catch(e) { return localDigits(n); }
}
function fmtSeconds(ms) {    // e.g. "7.4 s"
  let v;
  try {
    v = new Intl.NumberFormat(LANG_META[currentLang].locale, { minimumFractionDigits: 1, maximumFractionDigits: 1, useGrouping: false }).format(ms / 1000);
  } catch(e) { v = localDigits((ms / 1000).toFixed(1)); }
  return v + ' ' + t('secUnit');
}
// "+20" kept left-to-right (isolated) so the sign stays in front of the number in RTL text too
function plusN(n) { return '\u2066+' + fmt(n) + '\u2069'; }
function fmtClock(totalSeconds) {   // m:ss
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return localDigits(m + ':' + (s < 10 ? '0' : '') + s);
}
function t(key, vars) {
  const dict = LANGS[currentLang] || LANGS.en;
  let s = (dict[key] !== undefined) ? dict[key] : (LANGS.en[key] !== undefined ? LANGS.en[key] : key);
  const rtl = LANG_META[currentLang].dir === 'rtl';
  const defaults = {
    next: rtl ? '←' : '→', prev: rtl ? '→' : '←',
    n1: fmt(1), n2: fmt(2),
    base: fmt(POINTS.normal), late: fmt(POINTS.late), legend: fmt(POINTS.legendary),
    fast: fmt(LEGENDARY_MS / 1000), minutes: fmt(TIME_LIMIT_MS / 60000)
  };
  const all = Object.assign(defaults, vars || {});
  return s.replace(/\{(\w+)\}/g, (m, k) => (k in all) ? all[k] : m);
}

function isModalOpen() {
  return document.getElementById('modalOverlay').classList.contains('active') ||
         document.getElementById('settingsOverlay').classList.contains('active');
}

// === Progress storage ===
function loadProgress() {
  try {
    const completed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    const current = parseInt(localStorage.getItem(STORAGE_CURRENT) || '0', 10);
    const rawId = localStorage.getItem(STORAGE_CURRENT_ID);
    const currentId = rawId !== null ? parseInt(rawId, 10) : null;
    const attempts = JSON.parse(localStorage.getItem(STORAGE_ATTEMPTS) || '{}');
    return { completed, current, currentId, attempts };
  } catch(e) {
    return { completed: {}, current: 0, currentId: null, attempts: {} };
  }
}
function saveProgress() {
  try {
    localStorage.setItem(STORAGE_CURRENT, String(currentPuzzleIdx));
    localStorage.setItem(STORAGE_CURRENT_ID, String(PUZZLES[currentPuzzleIdx].id));
  } catch(e) {}
}
function markCompleted(puzzleId) {
  const progress = loadProgress();
  progress.completed[puzzleId] = true;
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(progress.completed)); } catch(e) {}
}
function isCompleted(puzzleId) {
  return !!loadProgress().completed[puzzleId];
}
function recordAttempt(puzzleId, success) {
  const progress = loadProgress();
  if (!progress.attempts[puzzleId]) progress.attempts[puzzleId] = { tries: 0, solved: false };
  progress.attempts[puzzleId].tries += 1;
  if (success) progress.attempts[puzzleId].solved = true;
  try { localStorage.setItem(STORAGE_ATTEMPTS, JSON.stringify(progress.attempts)); } catch(e) {}
}

// === Score storage (best score per puzzle) ===
function getScores() {
  try { return JSON.parse(localStorage.getItem(STORAGE_SCORES) || '{}') || {}; }
  catch(e) { return {}; }
}
function saveScores(scores) {
  try { localStorage.setItem(STORAGE_SCORES, JSON.stringify(scores)); } catch(e) {}
}
// Puzzles solved in older versions have no timing data: give them the standard score once.
// (They can be replayed to improve the score.)
function migrateScores() {
  const done = loadProgress().completed;
  const scores = getScores();
  let changed = false;
  PUZZLES.forEach(p => {
    if (done[p.id] && scores[p.id] === undefined) { scores[p.id] = LEGACY_POINTS; changed = true; }
  });
  if (changed) saveScores(scores);
}
function totalScore() {
  const scores = getScores();
  let total = 0, solved = 0, legend = 0;
  PUZZLES.forEach(p => {
    const v = scores[p.id];
    if (v) { total += v; solved++; if (v >= POINTS.legendary) legend++; }
  });
  return { total, solved, legend };
}
function pointsForElapsed(ms) {
  if (ms < LEGENDARY_MS) return POINTS.legendary;
  if (ms <= TIME_LIMIT_MS) return POINTS.normal;
  return POINTS.late;
}
function tierForPoints(p) {   // used for puzzles solved before solve times were stored
  if (p >= POINTS.legendary) return 'legendary';
  if (p <= POINTS.late) return 'late';
  return 'normal';
}
function tierForElapsed(ms) {
  if (ms < LEGENDARY_MS) return 'legendary';
  if (ms <= TIME_LIMIT_MS) return 'normal';
  return 'late';
}

function getSolveTimes() {
  try { return JSON.parse(localStorage.getItem(STORAGE_TIMES) || '{}') || {}; }
  catch(e) { return {}; }
}
function saveSolveTimes(times) {
  try { localStorage.setItem(STORAGE_TIMES, JSON.stringify(times)); } catch(e) {}
}

// === Timer ===
function tickTimer() {
  const now = Date.now();
  // the clock only runs while the player can actually play (tab visible, level menu closed)
  if (timerRunning && !document.hidden && !isModalOpen()) {
    timerElapsed += Math.min(now - timerLast, 1000);
  }
  timerLast = now;
}
function updateTimerUI() {
  const chip = document.getElementById('timerChip');
  const timeEl = document.getElementById('timerTime');
  const tierEl = document.getElementById('timerTier');
  if (!chip) return;
  if (!isChallenge()) return;
  if (solvedThisRun || alreadySolved) {
    const hasTime = solvedElapsed !== null;
    const tier = hasTime ? tierForElapsed(solvedElapsed) : tierForPoints(solvedPoints || 0);
    chip.className = 'timer-chip done ' + tier;
    timeEl.textContent = hasTime ? '✓ ' + fmtSeconds(solvedElapsed) : t('solvedBadge');
    tierEl.textContent = (solvedPoints !== null) ? t('earned', { pts: plusN(solvedPoints) }) : '';
  } else {
    const remain = Math.max(0, Math.ceil((TIME_LIMIT_MS - timerElapsed) / 1000));
    const tier = tierForElapsed(timerElapsed);
    chip.className = 'timer-chip ' + tier;
    timeEl.textContent = '⏱ ' + fmtClock(remain);
    tierEl.textContent = t('tier_' + tier) + ' · ' + plusN(pointsForElapsed(timerElapsed));
  }
}
setInterval(() => { tickTimer(); updateTimerUI(); }, 200);

// Orient the board so the side that has to move is always at the bottom:
// white to move -> white pieces at the bottom, black to move -> black pieces at the bottom.
function applyAutoOrientation() {
  boardFlipped = (chess.turn() === 'b');
  manualFlip = false;
}

// === Board rendering ===
function renderBoard() {
  const boardEl = document.getElementById('board');
  boardEl.innerHTML = '';
  const turn = chess.turn();
  // Board orientation is chosen automatically when a puzzle loads (see applyAutoOrientation):
  // the side to move is shown at the bottom. The flip button only overrides it for the current puzzle.
  // Not flipped: a1 at bottom-left, h1 at bottom-right (white at the bottom).
  // Flipped: 180° rotation — h1 top-left, a1 top-right, h8 bottom-left, a8 bottom-right (black at the bottom).
  const flip = boardFlipped;
  const files = flip ? ['h','g','f','e','d','c','b','a'] : ['a','b','c','d','e','f','g','h'];
  const ranks = flip ? [1,2,3,4,5,6,7,8] : [8,7,6,5,4,3,2,1];

  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const sqName = files[f] + ranks[r];
      const square = document.createElement('div');
      const isLight = (r + f) % 2 === 0;
      square.className = 'square ' + (isLight ? 'light' : 'dark');
      square.dataset.square = sqName;

      if (r === 7) {
        const fc = document.createElement('div');
        fc.className = 'coord-file';
        fc.textContent = files[f];
        square.appendChild(fc);
      }
      if (f === 0) {
        const rc = document.createElement('div');
        rc.className = 'coord-rank';
        rc.textContent = ranks[r];
        square.appendChild(rc);
      }

      if (lastMove && (lastMove.from === sqName || lastMove.to === sqName)) {
        square.classList.add('last-move');
      }
      if (selectedSquare === sqName) {
        square.classList.add('selected');
      }
      if (selectedSquare && legalMovesForSelected.some(m => m.to === sqName)) {
        const isCapture = chess.get(sqName) !== null;
        square.classList.add(isCapture ? 'legal-capture' : 'legal-dot');
      }
      if (hintActive) {
        if (hintActive.from === sqName) square.classList.add('hint-from');
        if (hintActive.to === sqName) square.classList.add('hint-to');
      }
      if (chess.in_check()) {
        const piece = chess.get(sqName);
        if (piece && piece.type === 'k' && piece.color === turn) {
          square.classList.add('check');
        }
      }

      const piece = chess.get(sqName);
      if (piece) {
        const pieceEl = document.createElement('span');
        pieceEl.textContent = PIECE_GLYPHS[piece.type.toLowerCase()];
        pieceEl.className = 'piece ' + (piece.color === 'w' ? 'white' : 'black');
        pieceEl.style.textShadow = piece.color === 'w' ?
          '0 0 2px #000, 0 0 2px #000, 0 0 2px #000, 0 0 2px #000, 0 1px 1px rgba(0,0,0,0.6)' :
          '0 0 2px #fff, 0 1px 2px rgba(0,0,0,0.7)';
        square.appendChild(pieceEl);
      }
      square.addEventListener('click', () => onSquareClick(sqName));
      boardEl.appendChild(square);
    }
  }

  // Update flip button visual state
  const flipBtn = document.getElementById('btnFlip');
  if (flipBtn) {
    // highlighted only when the player manually overrode the automatic orientation
    if (manualFlip) flipBtn.classList.add('active');
    else flipBtn.classList.remove('active');
  }
}

// === Click handling ===
function onSquareClick(sqName) {
  if (waitingForOpponent) return;
  if (chess.game_over()) return;
  if (hintActive) { hintActive = null; }

  const piece = chess.get(sqName);
  const turn = chess.turn();

  if (selectedSquare) {
    if (sqName === selectedSquare) {
      selectedSquare = null;
      legalMovesForSelected = [];
      renderBoard();
      return;
    }
    const move = tryMakeMove(selectedSquare, sqName);
    if (move) {
      selectedSquare = null;
      legalMovesForSelected = [];
      return;
    } else {
      if (piece && piece.color === turn) {
        selectedSquare = sqName;
        legalMovesForSelected = chess.moves({ square: sqName, verbose: true });
        renderBoard();
        return;
      }
      selectedSquare = null;
      legalMovesForSelected = [];
      renderBoard();
      return;
    }
  } else {
    if (piece && piece.color === turn) {
      selectedSquare = sqName;
      legalMovesForSelected = chess.moves({ square: sqName, verbose: true });
      renderBoard();
    }
  }
}

function tryMakeMove(from, to) {
  const puzzle = PUZZLES[currentPuzzleIdx];
  const piece = chess.get(from);
  let promotion = null;
  if (piece && piece.type === 'p') {
    if ((piece.color === 'w' && to[1] === '8') ||
        (piece.color === 'b' && to[1] === '1')) {
      promotion = 'q';
    }
  }
  let move;
  try { move = chess.move({ from, to, promotion }); } catch(e) { move = null; }
  if (!move) {
    showToast(t('illegalMove'));
    return null;
  }
  lastMove = { from, to };
  recordAttempt(puzzle.id, false);
  checkMoveCorrectness(move);
  return move;
}

function checkMoveCorrectness(move) {
  const puzzle = PUZZLES[currentPuzzleIdx];
  const uci = move.from + move.to + (move.promotion || '');

  if (puzzle.type === 'mate1') {
    const isMate = chess.in_checkmate();
    if (isMate && puzzle.solution.indexOf(uci) >= 0) {
      onPuzzleSolved();
    } else if (isMate) {
      onPuzzleSolved();
    } else {
      onWrongMove(t('notMate'));
    }
  } else if (puzzle.type === 'capture') {
    if (puzzle.solution.indexOf(uci) >= 0) {
      onPuzzleSolved();
    } else {
      onWrongMove(t('notBest'));
    }
  } else if (puzzle.type === 'mate2') {
    if (mate2State && mate2State.phase === 'mateInOne') {
      if (chess.in_checkmate()) {
        onPuzzleSolved();
      } else {
        onWrongMove(t('notMateNow'));
      }
    } else {
      if (puzzle.solution.indexOf(uci) >= 0) {
        mate2State = { phase: 'awaitingAi' };
        showToast(t('greatWait'));
        waitingForOpponent = true;
        renderBoard();
        const runIdx = currentPuzzleIdx;
        setTimeout(() => {
          if (runIdx !== currentPuzzleIdx || !mate2State || mate2State.phase !== 'awaitingAi') return; // puzzle changed meanwhile
          const moves = chess.moves({ verbose: true });
          if (moves.length === 0) {
            waitingForOpponent = false;
            renderBoard();
            return;
          }
          const aiMove = moves[Math.floor(Math.random() * moves.length)];
          chess.move(aiMove);
          lastMove = { from: aiMove.from, to: aiMove.to };
          waitingForOpponent = false;
          mate2State = { phase: 'mateInOne' };
          if (chess.in_checkmate()) {
            onPuzzleSolved();
          } else if (chess.game_over()) {
            showToast(t('drawn'));
            renderBoard();
          } else {
            showToast(t('nowMate'), 2500);
            renderBoard();
          }
        }, 800);
      } else {
        onWrongMove(t('mate2Wrong'));
      }
    }
  }
}

function onWrongMove(msg) {
  showToast(msg);
  renderBoard();
}

function onPuzzleSolved() {
  if (solvedThisRun) return;
  const puzzle = PUZZLES[currentPuzzleIdx];

  // Normal mode: no clock and no points, only the progress is recorded
  if (!isChallenge()) {
    if (!alreadySolved) {
      markCompleted(puzzle.id);
      recordAttempt(puzzle.id, true);
    }
    alreadySolved = true;
    solvedThisRun = true;
    updateProgressUI();
    updateSolvedBadge();
    showToast(t('normalSolved'), 2500);
    renderBoard();
    return;
  }

  // Replaying a puzzle that was already solved: nothing changes (no clock, no points)
  if (alreadySolved) {
    showToast(t('replayNoChange'), 3000);
    renderBoard();
    return;
  }

  tickTimer();
  solvedThisRun = true;
  alreadySolved = true;
  timerRunning = false;
  solvedElapsed = timerElapsed;
  solvedPoints = pointsForElapsed(solvedElapsed);

  markCompleted(puzzle.id);
  recordAttempt(puzzle.id, true);

  const scores = getScores();
  scores[puzzle.id] = solvedPoints;
  saveScores(scores);
  const times = getSolveTimes();
  times[puzzle.id] = solvedElapsed;
  saveSolveTimes(times);

  const tier = tierForElapsed(solvedElapsed);
  const headKey = tier === 'legendary' ? 'solvedLegendary' : (tier === 'normal' ? 'solvedNormal' : 'solvedLate');
  const head = t(headKey, { n: fmt(currentPuzzleIdx + 1), time: fmtSeconds(solvedElapsed) });
  showToast(head + ' · ' + t('pointsGain', { gain: plusN(solvedPoints) }), 3500);

  updateProgressUI();
  updateSolvedBadge();
  updateTimerUI();
  if (isModalOpen()) updateScoreBox();
  renderBoard();
}

// === Puzzle info (re-rendered when the language changes) ===
function updatePuzzleInfo() {
  const puzzle = PUZZLES[currentPuzzleIdx];
  if (!puzzle) return;
  document.getElementById('puzzleNum').textContent =
    t('puzzleNum', { n: fmt(currentPuzzleIdx + 1), total: fmt(PUZZLES.length) });
  document.getElementById('puzzleTitle').textContent = t('type_' + puzzle.type);
  document.getElementById('puzzleDifficulty').textContent =
    t('difficulty', { d: t('diff' + puzzle.difficulty) });
  const turnEl = document.getElementById('turnIndicator');
  if (puzzle.color === 'w') {
    turnEl.textContent = t('turnWhite');
    turnEl.className = 'turn-indicator white';
  } else {
    turnEl.textContent = t('turnBlack');
    turnEl.className = 'turn-indicator black';
  }
}

// === Puzzle loading ===
// opts.keepTimer: keep the elapsed time (used by Reset so it cannot be abused to restart the clock)
function loadPuzzle(idx, opts) {
  if (idx < 0 || idx >= PUZZLES.length) return;
  currentPuzzleIdx = idx;
  const puzzle = PUZZLES[idx];
  chess = new Chess();
  chess.load(puzzle.fen);
  applyAutoOrientation();
  selectedSquare = null;
  legalMovesForSelected = [];
  lastMove = null;
  hintActive = null;
  waitingForOpponent = false;
  mate2State = null;

  const solvedBefore = isCompleted(puzzle.id);
  if (solvedBefore || !(opts && opts.keepTimer)) timerElapsed = 0;
  timerLast = Date.now();
  alreadySolved = solvedBefore;
  timerRunning = !solvedBefore && isChallenge();
  solvedThisRun = false;
  solvedElapsed = null;
  solvedPoints = null;
  if (solvedBefore) {
    const sc = getScores()[puzzle.id];
    const tm = getSolveTimes()[puzzle.id];
    solvedPoints = (sc !== undefined) ? sc : null;
    solvedElapsed = (tm !== undefined) ? tm : null;
  }

  updatePuzzleInfo();
  saveProgress();
  updateProgressUI();
  updateSolvedBadge();
  updateTimerUI();
  renderBoard();
}

// === Toast ===
function showToast(msg, duration) {
  const el = document.getElementById('toast');
  el.textContent = msg;
  el.classList.add('show');
  if (el._timer) clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), duration || 2000);
}

// === Solved badge ===
function updateSolvedBadge() {
  const puzzle = PUZZLES[currentPuzzleIdx];
  const badge = document.getElementById('solvedBadge');
  if (!badge) return;
  badge.style.display = isCompleted(puzzle.id) ? 'inline-block' : 'none';
}

// === Progress UI ===
function updateProgressUI() {
  const progress = loadProgress();
  const total = PUZZLES.length;
  const done = Object.keys(progress.completed).filter(k => parseInt(k) <= total).length;
  const pct = Math.round(done / total * 100);
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressText').textContent = fmt(done) + ' / ' + fmt(total);
}

// === Hint ===
function showHint() {
  const puzzle = PUZZLES[currentPuzzleIdx];
  if (chess.game_over()) {
    showToast(t('gameOver'));
    return;
  }
  let from, to;
  if (puzzle.type === 'mate2' && mate2State && mate2State.phase === 'mateInOne') {
    const mateMove = chess.moves({ verbose: true }).find(m => {
      chess.move(m); const mate = chess.in_checkmate(); chess.undo(); return mate;
    });
    if (mateMove) { from = mateMove.from; to = mateMove.to; }
  }
  if (!from) {
    const sol = puzzle.solution[0];
    from = sol.substring(0, 2);
    to = sol.substring(2, 4);
  }
  hintActive = { from, to };
  showToast(t('hintToast', { from, to }), 2500);
  renderBoard();
  setTimeout(() => { hintActive = null; renderBoard(); }, 2500);
}

// === Reset ===
function resetPuzzle() {
  // The clock keeps running through a reset, unless the puzzle was already solved
  // (then Reset starts a fresh attempt for a better score).
  loadPuzzle(currentPuzzleIdx, { keepTimer: !solvedThisRun });
  showToast(t('resetToast'));
}

// === Flip ===
function toggleFlip() {
  boardFlipped = !boardFlipped;
  manualFlip = !manualFlip;
  renderBoard();
  showToast(boardFlipped ? t('flipBlack') : t('flipWhite'));
}

// === Navigation ===
function nextPuzzle() {
  if (currentPuzzleIdx < PUZZLES.length - 1) loadPuzzle(currentPuzzleIdx + 1);
  else showToast(t('lastPuzzle'));
}
function prevPuzzle() {
  if (currentPuzzleIdx > 0) loadPuzzle(currentPuzzleIdx - 1);
  else showToast(t('firstPuzzle'));
}

// === Level modal ===
function updateScoreBox() {
  const s = totalScore();
  document.getElementById('scoreTotal').textContent = fmtScore(s.total);
  document.getElementById('scoreSub').textContent =
    t('scoreSub', { solved: fmt(s.solved), legend: fmt(s.legend) });
}
function openModal() {
  document.getElementById('modalOverlay').classList.add('active');
  updateScoreBox();
  renderPuzzleGrid();
}
function closeModal() {
  tickTimer();   // don't count the time spent in the menu
  document.getElementById('modalOverlay').classList.remove('active');
  timerLast = Date.now();
}
function renderPuzzleGrid() {
  const grid = document.getElementById('puzzleGrid');
  grid.innerHTML = '';
  const progress = loadProgress();
  PUZZLES.forEach((p, idx) => {
    const cell = document.createElement('div');
    cell.className = 'puzzle-cell';
    if (idx === currentPuzzleIdx) cell.classList.add('current');
    if (progress.completed[p.id]) cell.classList.add('completed');
    let visible = true;
    if (currentFilter === 'mate1' && p.type !== 'mate1') visible = false;
    else if (currentFilter === 'mate2' && p.type !== 'mate2') visible = false;
    else if (currentFilter === 'capture' && p.type !== 'capture') visible = false;
    else if (currentFilter === 'done' && !progress.completed[p.id]) visible = false;
    else if (currentFilter === 'todo' && progress.completed[p.id]) visible = false;
    if (!visible) { cell.classList.add('locked'); cell.style.display = 'none'; }
    cell.textContent = fmt(idx + 1);
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = p.type === 'mate1' ? fmt(1) : (p.type === 'mate2' ? fmt(2) : '×');
    cell.appendChild(badge);
    cell.addEventListener('click', () => {
      if (cell.classList.contains('locked')) return;
      closeModal();
      loadPuzzle(idx);
    });
    grid.appendChild(cell);
  });
}

// === Language ===
function applyLanguage(code) {
  if (!LANGS[code]) code = 'en';
  currentLang = code;
  const meta = LANG_META[code];
  const root = document.documentElement;
  root.lang = code;
  root.dir = meta.dir;
  document.title = t('pageTitle');

  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = t(el.dataset.i18nHtml); });

  // direction-aware arrows on the prev/next buttons
  const rtl = meta.dir === 'rtl';
  document.getElementById('iconPrev').textContent = rtl ? '▶' : '◀';
  document.getElementById('iconNext').textContent = rtl ? '◀' : '▶';

  const sel = document.getElementById('langSelect');
  if (sel) sel.value = code;
  try { localStorage.setItem(STORAGE_LANG, code); } catch(e) {}

  if (chess) {
    updatePuzzleInfo();
    updateProgressUI();
    updateTimerUI();
    if (isModalOpen()) { updateScoreBox(); renderPuzzleGrid(); }
  }
}

// === Settings panel and game mode ===
function isChallenge() { return gameMode === 'challenge'; }
let gameMode = 'challenge';   // 'challenge': clock + points | 'normal': neither

function openSettings() {
  document.getElementById('langSelect').value = currentLang;
  document.getElementById('boardSelect').value = currentBoardTheme;
  updateModeUI();
  document.getElementById('settingsOverlay').classList.add('active');
}
function closeSettings() {
  document.getElementById('settingsOverlay').classList.remove('active');
}
function applyGameMode(mode) {
  gameMode = (mode === 'normal') ? 'normal' : 'challenge';
  try { localStorage.setItem(STORAGE_MODE, gameMode); } catch(e) {}
  if (!isChallenge()) timerRunning = false;
  else timerRunning = !alreadySolved && !solvedThisRun;
  updateModeUI();
  updateTimerUI();
}
function updateModeUI() {
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === gameMode);
  });
  const chip = document.getElementById('timerChip');
  if (chip) chip.style.display = isChallenge() ? '' : 'none';
  const sb = document.getElementById('scoreBox');
  if (sb) sb.style.display = isChallenge() ? '' : 'none';
}

// === Event listeners ===
document.getElementById('btnPrev').addEventListener('click', prevPuzzle);
document.getElementById('btnNext').addEventListener('click', nextPuzzle);
document.getElementById('btnReset').addEventListener('click', resetPuzzle);
document.getElementById('btnHint').addEventListener('click', showHint);
document.getElementById('btnFlip').addEventListener('click', toggleFlip);
document.getElementById('btnLevels').addEventListener('click', openModal);
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('modalOverlay').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeModal();
});
document.getElementById('langSelect').addEventListener('change', (e) => {
  applyLanguage(e.target.value);
});
document.getElementById('boardSelect').addEventListener('change', (e) => {
  applyBoardTheme(e.target.value);
});
document.querySelectorAll('.mode-btn').forEach(btn => {
  btn.addEventListener('click', () => applyGameMode(btn.dataset.mode));
});
document.querySelectorAll('[data-open-settings]').forEach(btn => {
  btn.addEventListener('click', openSettings);
});
document.getElementById('settingsClose').addEventListener('click', closeSettings);
document.getElementById('settingsOverlay').addEventListener('click', (e) => {
  if (e.target === e.currentTarget) closeSettings();
});
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = btn.dataset.filter;
    renderPuzzleGrid();
  });
});

document.addEventListener('keydown', (e) => {
  if (e.target && e.target.tagName === 'SELECT') return;
  if (isModalOpen()) {
    if (e.key === 'Escape') { closeSettings(); closeModal(); }
    return;
  }
  const rtl = LANG_META[currentLang].dir === 'rtl';
  // RTL: → is "previous", ← is "next". LTR: the other way round.
  if (e.key === 'ArrowRight') (rtl ? prevPuzzle : nextPuzzle)();
  else if (e.key === 'ArrowLeft') (rtl ? nextPuzzle : prevPuzzle)();
  else if (e.key === 'r' || e.key === 'R') resetPuzzle();
  else if (e.key === 'h' || e.key === 'H') showHint();
  else if (e.key === 'f' || e.key === 'F') toggleFlip();
});

// === Init ===
(function init() {
  let lang = 'en';   // default language
  try {
    const saved = localStorage.getItem(STORAGE_LANG);
    if (saved && LANGS[saved]) lang = saved;
  } catch(e) {}

  let board = 'classic';
  try {
    const sb = localStorage.getItem(STORAGE_BOARD);
    if (sb && BOARD_THEMES[sb]) board = sb;
  } catch(e) {}
  applyBoardTheme(board);

  migrateScores();

  let mode = 'challenge';
  try {
    if (localStorage.getItem(STORAGE_MODE) === 'normal') mode = 'normal';
  } catch(e) {}
  gameMode = mode;
  updateModeUI();
  const progress = loadProgress();
  let startIdx = 0;
  if (progress.currentId !== null) {
    // new versions remember the puzzle by its stable id
    startIdx = PUZZLES.findIndex(p => p.id === progress.currentId);
  } else {
    // saved by an older version: it stored the index in the OLD order, where id === index + 1
    startIdx = PUZZLES.findIndex(p => p.id === (progress.current || 0) + 1);
  }
  if (startIdx < 0 || startIdx >= PUZZLES.length) startIdx = 0;
  loadPuzzle(startIdx);
  applyLanguage(lang);
})();
