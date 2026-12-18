// ─── JanaOS central data ─────────────────────────────────────────────────────
// Every Arabic string, path, password and app scaffold lives here so content
// can be edited without touching any component.

export type AppId = 'notes' | 'whatsapp' | 'music' | 'folder' | 'corridor';

export type FlagKey =
  | 'notesOpened'
  | 'whatsappFirstPathDone'
  | 'musicOpened'
  | 'schoolFolderUnlocked';

export const TOTAL_FLAGS = 4;

export const STORAGE_KEY = 'janaos-state-v1';

// ─── OS / boot / login ───────────────────────────────────────────────────────
export const OS = {
  name: 'JanaOS',
  version: 'v1.0',
  bootLines: [
    'بدء التشغيل…',
    'تحميل واجهة الشتاء…',
    'تشغيل الأنظمة…',
    'تجهيز المفاجآت…',
  ],
  bootSkip: 'تخطي',
  userName: 'جنى عبد الهادي',
  userSubtitle: 'أو "يجنا" يعني',
  loginButton: 'دخول',
  loginHint: 'اضغطي دخول لتدخلي إلى مكتبكِ',
};

// ─── Flags / unlock ──────────────────────────────────────────────────────────
export const FLAG_LABELS: Record<FlagKey, string> = {
  notesOpened: 'اقريني_الأول.txt',
  whatsappFirstPathDone: 'محادثة واتساب',
  musicOpened: 'مشغل الموسيقى',
  schoolFolderUnlocked: 'المدرسة_سري 🔒',
};

export const UNLOCK_ALERT_TITLE = 'لسا باقي حاجات تستكشفيها!';
export const UNLOCK_ALERT_REMAINING = (done: number) =>
  `الباقي: ${TOTAL_FLAGS - done} من ${TOTAL_FLAGS}`;
export const UNLOCK_ALERT_FOOTER = 'كملي الاستكشاف عشان يفتح الممر السري';
export const UNLOCK_TOAST = 'اتفتح ممر المدرسة! روحي له دلوقتي';
export const UNLOCK_GLOW_TITLE = 'ممر_المدرسة.exe اتفتح';
export const TOAST_FLAG_DONE = (label: string) => `استكشفتِ: ${label}`;

export const FOLDER_PROMPT = 'الملف ده محمي… اكتبي كلمة السر:';
export const FOLDER_PASSWORD_HINT = 'مواعيد بسيطة… أرقام';
export const FOLDER_WRONG_PASSWORD = 'كلمة السر غلط… حاولي تاني';
export const PASSWORD = '2101';

export const DEV_RESET_LABEL = 'تصفير الجهاز (Dev)';
export const DEV_DONE_LABEL = 'تمه اللعبة (محاكاة)';

// ─── Desktop icons ───────────────────────────────────────────────────────────
export const ICONS: { id: AppId; label: string }[] = [
  { id: 'notes', label: 'اقريني_الأول.txt' },
  { id: 'whatsapp', label: 'WhatsApp' },
  { id: 'music', label: 'Music Player' },
  { id: 'folder', label: 'المدرسة_سري 🔒' },
  { id: 'corridor', label: 'ممر_المدرسة.exe' },
];

export const WINDOW_TITLES: Record<AppId, string> = {
  notes: 'اقريني_الأول.txt — المفكرة',
  whatsapp: 'WhatsApp',
  music: 'Music Player',
  folder: 'المدرسة_سري 🔒',
  corridor: 'ممر_المدرسة.exe',
};

// ─── Notes app ───────────────────────────────────────────────────────────────
export const CONTENT = {
  NOTES_TEXT: `أهلاً يا جنى 👋

ده جهازكِ الخاص… JanaOS.
كل حاجة هنا معمولة مخصوص ليكِ.

خدي بالك:
• فيه ملفات مخبية…
• فيه رسايل مستنياك…
• وفيه مكان مقفول لسه…

ابدئي من أي أيقونة على المكتب، وشوفي اللي هيحصل.

— M.`,
};

// ─── WhatsApp app ────────────────────────────────────────────────────────────
export const WHATSAPP = {
  headerName: 'marclieno👨‍💻',
  status: 'متصل',
  inputPlaceholder: 'اكتبي رسالة…',
  chat: [
    { from: 'them', text: 'هلا جنى 👋' },
    { from: 'them', text: 'وصلتي للجهاز؟ فيه حاجات مخبية فيه…' },
    { from: 'me', text: 'أهلاً! ايه الجراية ده 😄' },
    { from: 'them', text: 'استكشفي كل حاجة… المفكرة، الموسيقى، والملف السري' },
    { from: 'me', text: 'هجيبهم كلهم' },
    { from: 'them', text: 'ولما تخلصي… الممر هيبان لوحده 😉' },
  ] as { from: 'them' | 'me'; text: string }[],
};

// ─── Music app ───────────────────────────────────────────────────────────────
export const MUSIC = {
  tracks: [
    { id: 't1', title: 'هاتو فلوس الي عليكوووو', src: '/audio/hato-flos.mp3' },
    { id: 't2', title: 'قمة الاحراج', src: '/audio/qmet-elahrag.mp3' },
  ],
  fallbackNotice: 'الملفات الصوتية لسه مش موجودة في public/audio — شغال بوضع تجريبي.',
  nowPlaying: 'تشغيل الآن',
  paused: 'متوقف',
  play: 'تشغيل',
  pause: 'إيقاف',
};

// ─── Locked folder memories ──────────────────────────────────────────────────
export const MEMORY_TABS = [
  {
    id: 'trip',
    label: 'ذكرى الرحلة',
    text: 'الرحلة اللي راح فيها كل حاجة غلط بس ضحكنا لحد ما وجعنا… الباص، الغلطات، والصور اللي محدش كان واقف سديد فيهم. يوم مايتنسي.',
  },
  {
    id: 'dish',
    label: 'الديش بارتي',
    text: 'الديش بارتي اللي اتقلبت مهرجان… الأكل، الموسيقى عالية، والضحك اللي كان أعلى من كل حاجة. ليلة من أحلى اللي context.',
  },
  {
    id: 'third',
    label: 'ذكرى تالتة',
    text: 'وذكرى تالتة… اللي محدش كان متوقع إنها هتبقى كل ده حلوة. التفاصيل بينا، والباقي صوت ضحك في الخلفية.',
  },
];

// ─── Corridor (3D) placeholder ───────────────────────────────────────────────
export const CORRIDOR = {
  statusTitle: '3D Corridor (Three.js) — Next Pass',
  statusBody: 'الممر ثلاثي الأبعاد جه بناؤه في المرحلة الجاية. المكان محجوز ومستني.',
  loadingLabel: 'تحضير الممر…',
  readyLabel: 'جاهز للمرحلة الجاية',
  devToggleLabel: 'Simulate Finish Game (Dev)',
};

// ─── Taskbar / misc ──────────────────────────────────────────────────────────
export const TASKBAR = {
  muteTitle: 'كتم الصوت',
  unmuteTitle: 'تشغيل الصوت',
  notificationsTitle: 'التنبيهات',
  noNotifications: 'مفيش تنبيهات جديدة',
};
