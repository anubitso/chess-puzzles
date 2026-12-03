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
  zh: { dir: 'ltr', locale: 'zh-CN' },
  ko: { dir: 'ltr', locale: 'ko-KR' },
  ja: { dir: 'ltr', locale: 'ja-JP' },
  es: { dir: 'ltr', locale: 'es-ES' }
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
    helpHint: "• <b>Hint</b>: shows the correct move. It becomes available 30 seconds after the puzzle starts.",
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
    boardClassic: "Classic",
    boardGreen: "Green & White",
    boardOrange: "Orange & White",
    boardBlue: "Blue & White",
    boardGray: "Light Gray & White",
    settingsTitle: "Settings",
    settingsLang: "Language",
    settingsBoard: "Board colours",
    settingsMode: "Game mode",
    modeNormal: "Normal",
    modeChallenge: "Challenge",
    normalSolved: "Solved!",
    boardDarkGray: "Dark Gray & Light Gray",
    boardBrownYellow: "Dark Brown & Dark Yellow",
    boardDarkGreen: "Dark Green & Light Green",
    boardPink: "Pink & White",
    boardPinkPurple: "Pink & Purple",
    hintLocked: "Hint unlocks 30 seconds after the puzzle starts.",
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
    helpHint: "• <b>راهنما</b>: حرکت درست را نشان می‌دهد. پس از ۳۰ ثانیه از شروع هر پازل فعال می‌شود.",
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
    boardClassic: "کلاسیک",
    boardGreen: "سبز و سفید",
    boardOrange: "نارنجی و سفید",
    boardBlue: "آبی و سفید",
    boardGray: "خاکستری روشن و سفید",
    settingsTitle: "تنظیمات",
    settingsLang: "زبان",
    settingsBoard: "رنگ تخته",
    settingsMode: "حالت بازی",
    modeNormal: "نرمال",
    modeChallenge: "چالشی",
    normalSolved: "حل شد!",
    boardDarkGray: "خاکستری تیره و خاکستری روشن",
    boardBrownYellow: "قهوه‌ای تیره و زرد تیره",
    boardDarkGreen: "سبز تیره و سبز روشن",
    boardPink: "صورتی و سفید",
    boardPinkPurple: "صورتی و بنفش",
    hintLocked: "راهنما ۳۰ ثانیه پس از شروع پازل فعال می‌شود.",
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
    helpHint: "• <b>Подсказка</b>: показывает верный ход. Становится доступна через 30 секунд после начала задачи.",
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
    boardClassic: "классика",
    boardGreen: "зелёная и белая",
    boardOrange: "оранжевая и белая",
    boardBlue: "синяя и белая",
    boardGray: "светло-серая и белая",
    settingsTitle: "Настройки",
    settingsLang: "Язык",
    settingsBoard: "Цвет доски",
    settingsMode: "Режим игры",
    modeNormal: "Обычный",
    modeChallenge: "Испытание",
    normalSolved: "Решено!",
    boardDarkGray: "тёмно-серая и светло-серая",
    boardBrownYellow: "тёмно-коричневая и тёмно-жёлтая",
    boardDarkGreen: "тёмно-зелёная и светло-зелёная",
    boardPink: "Розовая и белая",
    boardPinkPurple: "Розовая и фиолетовая",
    hintLocked: "Подсказка станет доступна через 30 секунд.",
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
    helpHint: "• <b>提示</b>：显示正确的走法。每道题开始 30 秒后可用。",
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
    boardClassic: "经典",
    boardGreen: "绿白",
    boardOrange: "橙白",
    boardBlue: "蓝白",
    boardGray: "浅灰白",
    settingsTitle: "设置",
    settingsLang: "语言",
    settingsBoard: "棋盘颜色",
    settingsMode: "游戏模式",
    modeNormal: "普通",
    modeChallenge: "挑战",
    normalSolved: "已解决！",
    boardDarkGray: "深灰浅灰",
    boardBrownYellow: "深棕深黄",
    boardDarkGreen: "深绿浅绿",
    boardPink: "粉白",
    boardPinkPurple: "粉紫",
    hintLocked: "提示将在题目开始 30 秒后可用。",
  },
  ko: {
    pageTitle: "체스 퍼즐",
    appTitle: "♟ 체스 퍼즐 ♟",
    subtitle: "체스 퍼즐 – 500개 이상의 도전",
    progress: "진행:",
    puzzleNum: "퍼즐 {n} / {total}",
    type_mate1: "1수 외통",
    type_mate2: "2수 외통",
    type_capture: "기물 획득",
    difficulty: "난이도: {d}",
    diff1: "쉬움",
    diff2: "보통",
    diff3: "어려움",
    turnWhite: "백 차례",
    turnBlack: "흑 차례",
    solvedBadge: "✓ 해결함",
    btnPrev: "이전",
    btnNext: "다음",
    btnReset: "초기화",
    btnHint: "힌트",
    btnFlip: "보드 뒤집기",
    btnLevels: "단계",
    helpTitle: "플레이 방법:",
    helpClick: "• 기물을 클릭한 다음 도착 칸을 클릭하세요.",
    helpScoring: "• <b>점수</b>: 모든 퍼즐은 {base}점입니다. {minutes}분 안에 풀면 {late}점만 받습니다. {fast}초 안에 풀면 전설 점수 {legend}점! 초기화해도 타이머는 다시 시작되지 않습니다.",
    helpHint: "• <b>힌트</b>: 올바른 수를 보여 줍니다. 각 퍼즐을 시작한 후 30초가 지나면 사용할 수 있습니다.",
    helpReset: "• <b>초기화</b>: 퍼즐 위치를 처음으로 되돌립니다.",
    helpFlip: "• <b>보드 뒤집기</b>: 둘 차례인 쪽이 자동으로 아래에 표시됩니다. 이 버튼으로 반대편 시점에서 볼 수 있습니다.",
    helpSave: "• 진행 상황은 자동으로 저장됩니다.",
    helpKeys: "• 단축키: {next} 다음, {prev} 이전, R 초기화, H 힌트, F 뒤집기.",
    modalTitle: "단계 선택",
    filterAll: "전체",
    filterTodo: "미해결",
    filterDone: "해결",
    legUnsolved: "미해결",
    legSolved: "해결",
    legCurrent: "현재 퍼즐",
    legBadge: "모서리 표시: <b>{n1}</b> = 1수 외통, <b>{n2}</b> = 2수 외통, <b>×</b> = 기물 획득",
    scoreTotal: "총점",
    scoreSub: "{solved}개 채점 · {legend} ★ 전설",
    tier_legendary: "★ 전설",
    tier_normal: "제시간 내",
    tier_late: "시간 초과",
    earned: "{pts}점",
    secUnit: "초",
    illegalMove: "불법 수",
    notMate: "외통이 아닙니다! 잘못된 수입니다.",
    notBest: "가장 좋은 수가 아닙니다.",
    mate2Wrong: "이 수는 2수 외통으로 이어지지 않습니다.",
    notMateNow: "이 수는 외통이 아닙니다.",
    greatWait: "좋습니다! 상대의 수를 기다리는 중...",
    nowMate: "이제 한 수로 외통을 두세요!",
    drawn: "게임이 무승부로 끝났습니다 – 초기화를 누르세요.",
    gameOver: "게임이 끝났습니다 – 초기화를 누르세요.",
    hintToast: "힌트: {from} → {to}",
    hintLocked: "힌트는 퍼즐 시작 30초 후에 사용할 수 있습니다.",
    resetToast: "퍼즐을 초기화했습니다",
    flipBlack: "보드를 뒤집었습니다 – 흑이 아래에",
    flipWhite: "보드를 뒤집었습니다 – 백이 아래에 (기본)",
    lastPuzzle: "마지막 퍼즐입니다",
    firstPuzzle: "첫 번째 퍼즐입니다",
    solvedLegendary: "🌟 전설! 퍼즐 {n}을 {time}에 해결",
    solvedNormal: "🎉 퍼즐 {n}을 {time}에 해결",
    solvedLate: "⏰ 퍼즐 {n}을 {time}에 해결 – 시간 초과",
    pointsGain: "{gain}점",
    pointsKept: "최고 점수 {best}점 유지",
    replayNoChange: "이미 해결한 퍼즐입니다 – 점수는 변하지 않습니다",
    boardClassic: "클래식",
    boardGreen: "초록 & 흰색",
    boardOrange: "주황 & 흰색",
    boardBlue: "파랑 & 흰색",
    boardGray: "밝은 회색 & 흰색",
    boardPink: "분홍 & 흰색",
    boardPinkPurple: "분홍 & 보라",
    settingsTitle: "설정",
    settingsLang: "언어",
    settingsBoard: "보드 색상",
    settingsMode: "게임 모드",
    modeNormal: "일반",
    modeChallenge: "도전",
    normalSolved: "해결!",
    boardDarkGray: "어두운 회색 & 밝은 회색",
    boardBrownYellow: "어두운 갈색 & 어두운 노랑",
    boardDarkGreen: "어두운 초록 & 밝은 초록",
  },
  ja: {
    pageTitle: "チェスパズル",
    appTitle: "♟ チェスパズル ♟",
    subtitle: "チェスパズル – 500問以上の挑戦",
    progress: "進捗:",
    puzzleNum: "パズル {n} / {total}",
    type_mate1: "1手詰め",
    type_mate2: "2手詰め",
    type_capture: "駒を取る",
    difficulty: "難易度: {d}",
    diff1: "易しい",
    diff2: "普通",
    diff3: "難しい",
    turnWhite: "白の手番",
    turnBlack: "黒の手番",
    solvedBadge: "✓ 解答済み",
    btnPrev: "前へ",
    btnNext: "次へ",
    btnReset: "リセット",
    btnHint: "ヒント",
    btnFlip: "盤を反転",
    btnLevels: "レベル",
    helpTitle: "遊び方:",
    helpClick: "• 駒をクリックし、移動先のマスをクリックします。",
    helpScoring: "• <b>採点</b>: すべてのパズルは {base} 点です。{minutes} 分以内に解くと {late} 点のみ。{fast} 秒未満で解くと伝説の {legend} 点! リセットしてもタイマーは再スタートしません。",
    helpHint: "• <b>ヒント</b>: 正しい手を表示します。各パズルを開始してから30秒後に使えるようになります。",
    helpReset: "• <b>リセット</b>: パズルの局面を最初に戻します。",
    helpFlip: "• <b>盤を反転</b>: 手番の側が自動的に下に表示されます。このボタンで反対側から見ることができます。",
    helpSave: "• 進捗は自動的に保存されます。",
    helpKeys: "• キー: {next} 次へ、{prev} 前へ、R リセット、H ヒント、F 反転。",
    modalTitle: "レベルを選択",
    filterAll: "すべて",
    filterTodo: "未解答",
    filterDone: "解答済み",
    legUnsolved: "未解答",
    legSolved: "解答済み",
    legCurrent: "現在のパズル",
    legBadge: "角のバッジ: <b>{n1}</b> = 1手詰め、<b>{n2}</b> = 2手詰め、<b>×</b> = 駒を取る",
    scoreTotal: "合計点",
    scoreSub: "{solved} 問採点済み · {legend} ★ 伝説",
    tier_legendary: "★ 伝説",
    tier_normal: "時間内",
    tier_late: "時間切れ",
    earned: "{pts} 点",
    secUnit: "秒",
    illegalMove: "不正な手",
    notMate: "詰みではありません! 間違った手です。",
    notBest: "それは最善手ではありません。",
    mate2Wrong: "この手では2手詰めになりません。",
    notMateNow: "この手は詰みではありません。",
    greatWait: "お見事! 相手の手を待っています...",
    nowMate: "次の一手で詰ませてください!",
    drawn: "引き分けで終了しました – リセットを押してください。",
    gameOver: "ゲームが終了しました – リセットを押してください。",
    hintToast: "ヒント: {from} → {to}",
    hintLocked: "ヒントはパズル開始の30秒後に使えます。",
    resetToast: "パズルをリセットしました",
    flipBlack: "盤を反転しました – 黒が手前",
    flipWhite: "盤を反転しました – 白が手前（標準）",
    lastPuzzle: "これが最後のパズルです",
    firstPuzzle: "これが最初のパズルです",
    solvedLegendary: "🌟 伝説! パズル {n} を {time} で解きました",
    solvedNormal: "🎉 パズル {n} を {time} で解きました",
    solvedLate: "⏰ パズル {n} を {time} で解きました – 時間切れ",
    pointsGain: "{gain} 点",
    pointsKept: "ベストスコア {best} 点を維持",
    replayNoChange: "解答済みです – スコアは変わりません",
    boardClassic: "クラシック",
    boardGreen: "緑と白",
    boardOrange: "オレンジと白",
    boardBlue: "青と白",
    boardGray: "ライトグレーと白",
    boardPink: "ピンクと白",
    boardPinkPurple: "ピンクと紫",
    settingsTitle: "設定",
    settingsLang: "言語",
    settingsBoard: "盤の色",
    settingsMode: "ゲームモード",
    modeNormal: "ノーマル",
    modeChallenge: "チャレンジ",
    normalSolved: "解答!",
    boardDarkGray: "ダークグレーとライトグレー",
    boardBrownYellow: "ダークブラウンとダークイエロー",
    boardDarkGreen: "ダークグリーンとライトグリーン",
  },
  es: {
    pageTitle: "Puzles de ajedrez",
    appTitle: "♟ Puzles de ajedrez ♟",
    subtitle: "Puzles de ajedrez – más de 500 desafíos",
    progress: "Progreso:",
    puzzleNum: "Puzle {n} de {total}",
    type_mate1: "Mate en 1",
    type_mate2: "Mate en 2",
    type_capture: "Ganar material",
    difficulty: "Dificultad: {d}",
    diff1: "Fácil",
    diff2: "Medio",
    diff3: "Difícil",
    turnWhite: "Juegan blancas",
    turnBlack: "Juegan negras",
    solvedBadge: "✓ Resuelto",
    btnPrev: "Anterior",
    btnNext: "Siguiente",
    btnReset: "Reiniciar",
    btnHint: "Pista",
    btnFlip: "Girar tablero",
    btnLevels: "Niveles",
    helpTitle: "Cómo jugar:",
    helpClick: "• Haz clic en una pieza y luego en la casilla de destino.",
    helpScoring: "• <b>Puntuación</b>: cada puzle vale {base} puntos. Resuélvelo en menos de {minutes} min o solo obtendrás {late}. ¡Resuélvelo en menos de {fast} segundos para {legend} puntos legendarios! Reiniciar no reinicia el cronómetro.",
    helpHint: "• <b>Pista</b>: muestra la jugada correcta. Se activa 30 segundos después de iniciar cada puzle.",
    helpReset: "• <b>Reiniciar</b>: vuelve a la posición inicial del puzle.",
    helpFlip: "• <b>Girar tablero</b>: el bando que mueve aparece automáticamente abajo; usa este botón para ver el puzle desde el otro lado.",
    helpSave: "• El progreso se guarda automáticamente.",
    helpKeys: "• Teclas: {next} siguiente, {prev} anterior, R reiniciar, H pista, F girar.",
    modalTitle: "Selecciona un nivel",
    filterAll: "Todos",
    filterTodo: "Sin resolver",
    filterDone: "Resueltos",
    legUnsolved: "Sin resolver",
    legSolved: "Resuelto",
    legCurrent: "Puzle actual",
    legBadge: "Insignia de la esquina: <b>{n1}</b> = mate en 1, <b>{n2}</b> = mate en 2, <b>×</b> = ganar material",
    scoreTotal: "Puntuación total",
    scoreSub: "{solved} puntuados · {legend} ★ legendarios",
    tier_legendary: "★ Legendario",
    tier_normal: "A tiempo",
    tier_late: "Fuera de tiempo",
    earned: "{pts} puntos",
    secUnit: "s",
    illegalMove: "Movimiento ilegal",
    notMate: "¡No es mate! Movimiento incorrecto.",
    notBest: "Ese no es el mejor movimiento.",
    mate2Wrong: "Este movimiento no lleva a mate en dos.",
    notMateNow: "Este movimiento no es mate.",
    greatWait: "¡Bien! Esperando la jugada del rival...",
    nowMate: "¡Da mate en una jugada!",
    drawn: "La partida terminó en tablas – pulsa Reiniciar.",
    gameOver: "La partida terminó – pulsa Reiniciar.",
    hintToast: "Pista: {from} → {to}",
    hintLocked: "La pista se activa 30 segundos después de iniciar el puzle.",
    resetToast: "Puzle reiniciado",
    flipBlack: "Tablero girado – negras abajo",
    flipWhite: "Tablero girado – blancas abajo (estándar)",
    lastPuzzle: "Este es el último puzle",
    firstPuzzle: "Este es el primer puzle",
    solvedLegendary: "🌟 ¡Legendario! Puzle {n} resuelto en {time}",
    solvedNormal: "🎉 Puzle {n} resuelto en {time}",
    solvedLate: "⏰ Puzle {n} resuelto en {time} – se acabó el tiempo",
    pointsGain: "{gain} puntos",
    pointsKept: "la mejor puntuación se mantiene en {best}",
    replayNoChange: "Ya resuelto – tu puntuación no cambia",
    boardClassic: "Clásico",
    boardGreen: "Verde y blanco",
    boardOrange: "Naranja y blanco",
    boardBlue: "Azul y blanco",
    boardGray: "Gris claro y blanco",
    boardPink: "Rosa y blanco",
    boardPinkPurple: "Rosa y morado",
    settingsTitle: "Ajustes",
    settingsLang: "Idioma",
    settingsBoard: "Colores del tablero",
    settingsMode: "Modo de juego",
    modeNormal: "Normal",
    modeChallenge: "Desafío",
    normalSolved: "¡Resuelto!",
    boardDarkGray: "Gris oscuro y gris claro",
    boardBrownYellow: "Marrón oscuro y amarillo oscuro",
    boardDarkGreen: "Verde oscuro y verde claro",
  },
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
  darkgreen:   { light: '#c6e3a1', dark: '#3e7233', coord: 'rgba(255, 255, 255, 0.95)' },
  pink:        { light: '#ffffff', dark: '#f08fb5', coord: 'rgba(255, 255, 255, 0.95)' },
  pinkpurple:  { light: '#f8c8dc', dark: '#7b4fa0', coord: 'rgba(255, 255, 255, 0.95)' }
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
  // hint clock: runs on the current puzzle while it is unsolved and no panel is open
  if (!alreadySolved && !solvedThisRun && !isModalOpen()) hintClockMs += now - hintLast;
  hintLast = now;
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
setInterval(() => { tickTimer(); updateTimerUI(); updateHintButton(); }, 200);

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
  hintClockMs = 0;
  hintLast = Date.now();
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
const HINT_DELAY_MS = 30 * 1000;   // hint unlocks 30 s after the puzzle starts
let hintClockMs = 0;               // time spent on the current puzzle
let hintLast = Date.now();

function hintUnlocked() {
  return alreadySolved || solvedThisRun || hintClockMs >= HINT_DELAY_MS;
}
function updateHintButton() {
  const btn = document.getElementById('btnHint');
  if (!btn) return;
  const ok = hintUnlocked();
  btn.disabled = !ok;
  btn.classList.toggle('locked', !ok);
}

function showHint() {
  if (!hintUnlocked()) {
    showToast(t('hintLocked'), 2500);
    return;
  }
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
