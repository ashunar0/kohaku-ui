// 3 つのアプリ（current・react・hono）で共通の文言とデータ。
// 書き方が違っても同じ内容で並ぶように、画面に表示する文字はここに書く。

/** 部品の一覧。この順に並べる。1 つが 1 枚の画像になる */
export const parts = {
  button: "Button",
  "button-size": "Button（大きさ）",
  "button-state": "Button（無効・処理中・リンク）",
  "icon-button": "IconButton",
  link: "Link",
  actions: "Actions",
  badge: "Badge",
  tag: "Tag",
  avatar: "Avatar",
  icon: "Icon",
  spinner: "Spinner",
  field: "Field",
  "field-state": "Field（エラー・読み取り専用・無効）",
  fieldset: "Fieldset",
  "fieldset-state": "Fieldset（エラー・無効）",
  input: "Input",
  "input-icon": "Input（アイコン）",
  "number-input": "金額の入力欄",
  textarea: "Textarea",
  "password-input": "PasswordInput",
  select: "Select",
  combobox: "Combobox",
  "combobox-multiple": "Combobox（複数選択）",
  "date-picker": "DatePicker",
  checkbox: "Checkbox",
  "radio-group": "RadioGroup",
  switch: "Switch",
  "file-upload": "FileUpload",
  "file-upload-selected": "FileUpload（選択後）",
  alert: "Alert",
  "alert-surface": "Alert（surface）",
  "alert-default": "Alert（標準の種類）",
  "alert-content": "Alert（ボタン・箇条書き）",
  progress: "Progress",
  card: "Card",
  table: "Table",
  "table-plain": "Table（枠なし・plain）",
  "table-empty": "Table（該当なし）",
  "description-list": "DescriptionList",
  timeline: "Timeline",
  steps: "Steps",
  tabs: "Tabs",
  "tabs-subtle": "Tabs（背景付き・subtle）",
  breadcrumbs: "Breadcrumbs",
  pagination: "Pagination",
  sidebar: "Sidebar",
} as const;
export type PartName = keyof typeof parts;

/** 撮影のときに、フォーカスを移す・マウスを重ねるもの */
export const states = {
  "focus-button": "フォーカス: Button",
  "focus-button-outline": "フォーカス: Button（outline）",
  "focus-link": "フォーカス: Link",
  "focus-input": "フォーカス: Input",
  "focus-input-invalid": "フォーカス: Input（エラー）",
  "focus-select": "フォーカス: Select",
  "focus-checkbox": "フォーカス: Checkbox",
  "focus-radio-group": "フォーカス: RadioGroup",
  "focus-switch": "フォーカス: Switch",
  "focus-tabs": "フォーカス: Tabs",
  "hover-button": "ホバー: Button",
  "hover-button-outline": "ホバー: Button（outline）",
  "hover-button-ghost": "ホバー: Button（ghost）",
  "hover-button-danger": "ホバー: Button（danger）",
  "hover-link": "ホバー: Link",
  "hover-checkbox": "ホバー: Checkbox",
  "hover-table-row": "ホバー: Table の行",
  "hover-table-row-selected": "ホバー: Table の選択中の行",
  "hover-sidebar": "ホバー: Sidebar",
} as const;
export type StateName = keyof typeof states;

/** 開いた状態を撮るもの。1 つずつ別のページに置く */
export const overlays = {
  dialog: "Dialog（開いた状態）",
  "dialog-danger": "Dialog（削除の確認）",
  select: "Select（開いた状態）",
  combobox: "Combobox（開いた状態）",
  "combobox-empty": "Combobox（該当なし）",
  "date-picker": "DatePicker（開いた状態）",
  "date-picker-hover": "DatePicker（期間の中の日に重ねた状態）",
  menu: "Menu（開いた状態）",
  popover: "Popover（開いた状態）",
  tooltip: "Tooltip（表示）",
  toast: "Toast（表示）",
} as const;
export type OverlayName = keyof typeof overlays;

export const screens = {
  list: "画面: 経費申請の一覧",
  form: "画面: 新規申請",
} as const;
export type ScreenName = keyof typeof screens;

/* ---- 部品の一覧 ---------------------------------------------------------- */

/** primary は、今の kohaku では accent */
export const tones = ["neutral", "primary", "success", "danger", "warning", "info"] as const;
export const variants = ["solid", "outline", "ghost"] as const;
export const buttonSizes = ["xs", "sm", "md", "lg"] as const;
export const inputSizes = ["sm", "md", "lg"] as const;
export const iconSizes = ["xs", "sm", "md", "lg", "xl"] as const;

export const badges = [
  ["neutral", "下書き"],
  ["primary", "新着"],
  ["success", "承認済み"],
  ["danger", "差し戻し"],
  ["warning", "承認待ち"],
  ["info", "確認中"],
] as const;

export const tags = [
  { type: "状態", label: "承認待ち", removable: true },
  { type: undefined, label: "タクシー", removable: true },
  { type: "期間", label: "11/1〜11/30", removable: false },
  { type: undefined, label: "営業部", removable: false },
] as const;

/** 横長の画像。中央を切り抜いて表示する */
export const photo = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="160" height="90"><rect width="160" height="90" fill="#b4c8f0"/><circle cx="80" cy="38" r="18" fill="#285ac8"/><circle cx="80" cy="92" r="32" fill="#285ac8"/></svg>',
)}`;
export const people = ["山田 太郎", "佐藤 めぐみ", "Smith"] as const;

export const text = {
  save: "保存",
  cancel: "キャンセル",
  add: "追加",
  search: "検索",
  disabled: "無効",
  loading: "処理中",
  asLink: "リンク",
  loadingLabel: "読み込み中",
  linkBefore: "交通費は",
  link: "経費精算の規程",
  linkAfter: "に沿って申請してください。",
  searchPlaceholder: "申請・メンバーを検索",
} as const;

export const fields = {
  company: { label: "会社名", value: "株式会社サンプル商事", helper: "請求書の宛名に使用します。" },
  dept: { label: "部署" },
  memo: { label: "備考", value: "11 月分から請求先が変わります。\n請求書は郵送で送付してください。" },
  email: {
    label: "メールアドレス",
    value: "yamada@",
    readOnlyValue: "yamada@example.com",
    helper: "ログインに使用します。",
    error: "メールアドレスの形式が正しくありません。",
  },
  amount: { label: "金額", value: "12800", unit: "円", error: "金額を入力してください。" },
  password: { label: "パスワード", value: "abcd1234", error: "8 文字以上で入力してください。" },
  placeholder: "例: 株式会社サンプル",
} as const;

export const fieldsets = {
  name: {
    legend: "氏名",
    last: { label: "姓", value: "山田" },
    first: { label: "名", value: "太郎" },
    helper: "本人確認書類と同じ表記で入力してください。",
    error: "名を入力してください。",
  },
  address: {
    legend: "請求先",
    postal: { label: "郵便番号", value: "530-0001" },
    street: { label: "住所", value: "大阪府大阪市北区梅田 1-1" },
    helper: "会社の所在地と同じ場合は変更できません。",
  },
} as const;

export const plans = [
  { label: "フリー", value: "free" },
  { label: "スタンダード", value: "standard" },
  { label: "エンタープライズ", value: "enterprise" },
];
export const planLabel = "プラン";
export const selectPlaceholder = "選択してください";

/** kana は絞り込みにだけ使い、表示しない */
export const approvers = [
  ["田中 彩（コーポレート）", "たなか あや"],
  ["高橋 健（開発部）", "たかはし けん"],
  ["中村 ひかり（営業部）", "なかむら ひかり"],
  ["小林 誠（開発部）", "こばやし まこと"],
  ["加藤 由美（人事部）", "かとう ゆみ"],
  ["吉田 拓也（営業部）", "よしだ たくや"],
].map(([label, kana]) => ({ label: label!, value: label!, kana: kana! }));
export const approverLabel = "承認者";
export const approverPlaceholder = "氏名・部署で検索";
export const approverError = "承認者を選択してください。";

export const dates = {
  label: "利用日",
  value: "2026-11-05",
  error: "利用日を入力してください。",
  rangeLabel: "期間",
  range: ["2026-11-04", "2026-11-13"],
} as const;

export const checks = {
  off: "未選択",
  on: "選択中",
  some: "一部選択",
  disabled: "無効",
  disabledOn: "無効（選択中）",
  invalid: "利用規約に同意する",
  described: "承認依頼",
  description: "自分宛ての承認依頼が届いたときに、メールで通知します。",
} as const;
export const payments = {
  label: "支払方法",
  items: [
    { label: "立替払い", value: "self" },
    { label: "法人カード", value: "card" },
    { label: "請求書払い", value: "invoice", disabled: true },
  ],
};
export const switches = { off: "オフ", on: "オン" } as const;
export const files = { label: "領収書", accept: "image/*,application/pdf" } as const;

export const alerts = [
  ["primary", "集計画面を公開しました", "部署ごとの支出を月別に比較できます。"],
  ["info", "メンテナンスのお知らせ", "11 月 12 日 2:00〜4:00 は一部の機能を利用できません。"],
  ["success", "取り込みが完了しました", "24 件の明細を登録しました。"],
  ["warning", "保存容量が残りわずかです", "不要なファイルを削除してください。"],
  ["danger", "保存できませんでした", "通信環境を確認し、再度お試しください。"],
  ["neutral", "締め日の変更", "12 月から、毎月 25 日が締め日になります。"],
] as const;
export const alertActions = {
  title: "請求先情報が未入力です",
  body: "次回の請求までに入力してください。",
  later: "後で入力",
  now: "入力",
} as const;
export const alertErrors = {
  title: "2 件の入力に問題があります",
  items: ["金額を入力してください。", "科目を選択してください。"],
} as const;

export const progress = [
  { label: "取り込み中", value: 40 },
  { label: "取り込み完了", value: 100 },
  { label: "サーバーに接続中", value: null },
] as const;
export const progressLabel = "構成比";

export const card = {
  title: "ログイン中の端末",
  description: "すべての端末からログアウトします。",
  body: "3 台の端末でログインしています。",
  cancel: "一覧を表示",
  action: "ログアウト",
} as const;

export const details = {
  applicant: ["申請者", "山田 太郎"],
  status: ["状態", "承認待ち"],
  items: [
    ["部署", "営業部"],
    ["金額", "¥1,240"],
    ["摘要", "大阪支社との打ち合わせ（往復）。新幹線の指定席と、新大阪駅から支社までのタクシー代を含む"],
  ],
} as const;

export const timeline = [
  { state: "done", name: "申請（完了）", note: "山田 太郎・2026/11/10" },
  { state: "rejected", name: "部署承認（差し戻し）", note: "中村 ひかり・2026/11/10" },
  { state: "current", name: "経理承認（承認待ち）", note: "田中 彩" },
  { state: "waiting", name: "支払（未着手）", note: "" },
] as const;

export const steps = ["ファイル選択", "内容確認", "完了"];

export const tabs = [
  { value: "profile", label: "プロフィール", body: "氏名と所属部署を表示します。" },
  { value: "notify", label: "通知", body: "" },
  { value: "account", label: "アカウント", body: "" },
  { value: "audit", label: "監査ログ", body: "", disabled: true },
] as const;

export const crumbs = ["ホーム", "経費申請", "EX-1042"] as const;
export const longCrumbs = ["ホーム", "組織の設定", "部署とメンバー", "マーケティング部の承認ルート"] as const;

/** ページ送り。1 ページ 10 件 */
export const pages = [
  { label: "先頭のページ送り", count: 200, page: 1 },
  { label: "途中のページ送り", count: 200, page: 10 },
  { label: "少ないページ送り", count: 30, page: 3 },
] as const;

export const channels = {
  label: "チャンネル",
  items: [
    { label: "全体連絡", unread: true },
    { label: "経費申請", current: true },
    { label: "開発" },
    { label: "カスタマーサポート-問い合わせの共有と対応状況" },
  ] as { label: string; unread?: boolean; current?: boolean }[],
};

/* ---- 前面に表示する部品 -------------------------------------------------- */

export const dialog = {
  trigger: "プロフィールを編集",
  title: "プロフィールの編集",
  description: "変更した内容は、すべてのメンバーに表示されます。",
  name: "表示名",
  nameValue: "山田 太郎",
  bio: "自己紹介",
} as const;
export const deleteDialog = {
  trigger: "アカウントを削除",
  title: "アカウントを削除しますか",
  description: "申請履歴と添付ファイルもすべて削除されます。この操作は取り消せません。",
  action: "削除",
} as const;
export const menu = {
  trigger: "操作",
  view: "詳細を表示",
  copy: "複製",
  archive: "アーカイブ",
  remove: "削除",
} as const;
export const popover = {
  trigger: "表示項目",
  title: "表示項目",
  description: "一覧に表示する列を選択してください。",
  items: ["氏名", "メールアドレス", "最終ログイン"],
} as const;
export const tooltip = { trigger: "再計算", body: "明細の金額をもとに、合計金額を計算し直します。" } as const;
export const toasts = {
  trigger: "通知を表示",
  success: { title: "申請しました", description: "EX-2026-1043" },
  error: { title: "保存できませんでした", description: "通信環境を確認し、再度お試しください。" },
  plain: { title: "下書きを削除しました", action: "取り消す" },
} as const;

/* ---- 業務の画面 ---------------------------------------------------------- */

export const app = {
  name: "Keihi",
  user: "山田 太郎",
  role: "経理担当",
  home: "ホーム",
  nav: [
    { label: "経費申請", icon: "receipt", current: true },
    { label: "メンバー", icon: "users" },
    { label: "勘定科目", icon: "book" },
    { label: "レポート", icon: "chart" },
    { label: "設定", icon: "settings" },
  ] as { label: string; icon: "receipt" | "users" | "book" | "chart" | "settings"; current?: boolean }[],
  search: "検索",
  notifications: "通知",
  help: "ヘルプ",
} as const;

type Status = "pending" | "approved" | "rejected" | "draft";
export const statuses: Record<Status, { label: string; tone: "warning" | "success" | "danger" | "neutral" }> = {
  pending: { label: "承認待ち", tone: "warning" },
  approved: { label: "承認済み", tone: "success" },
  rejected: { label: "差し戻し", tone: "danger" },
  draft: { label: "下書き", tone: "neutral" },
};

export const expenses = (
  [
    ["EX-2026-1043", "2026/11/10", "山田 太郎", "営業部", "交通費", "¥1,240", "pending"],
    ["EX-2026-1042", "2026/11/10", "佐藤 めぐみ", "開発部", "書籍", "¥3,740", "pending"],
    ["EX-2026-1041", "2026/11/09", "鈴木 一郎", "営業部", "接待交際費", "¥42,800", "pending"],
    ["EX-2026-1040", "2026/11/09", "田中 彩", "コーポレート", "備品", "¥8,980", "approved"],
    ["EX-2026-1039", "2026/11/08", "高橋 健", "開発部", "ソフトウェア", "¥15,000", "approved"],
    ["EX-2026-1038", "2026/11/08", "伊藤 さくら", "マーケティング", "広告費", "¥220,000", "pending"],
    ["EX-2026-1037", "2026/11/07", "渡辺 涼", "開発部", "交通費", "¥680", "rejected"],
    ["EX-2026-1036", "2026/11/07", "中村 ひかり", "営業部", "宿泊費", "¥11,500", "draft"],
  ] satisfies [string, string, string, string, string, string, Status][]
).map(([id, date, applicant, dept, category, amount, status]) => ({
  id, date, applicant, dept, category, amount, status: statuses[status as Status],
}));
export type Expense = (typeof expenses)[number];

export const list = {
  title: "経費申請",
  actions: { csv: "CSV 出力", import: "明細の取り込み", create: "新規申請" },
  stats: [
    { label: "承認待ち", value: "6 件" },
    { label: "今月の確定額", value: "¥682,420" },
    { label: "差し戻し", value: "2 件" },
  ],
  search: { label: "申請を検索", placeholder: "申請者・摘要・申請番号で検索" },
  status: [
    { label: "すべての状態", value: "all" },
    { label: "承認待ち", value: "pending" },
    { label: "承認済み", value: "approved" },
  ],
  statusLabel: "状態",
  dept: [
    { label: "すべての部署", value: "all" },
    { label: "営業部", value: "sales" },
    { label: "開発部", value: "dev" },
  ],
  deptLabel: "部署",
  period: { label: "期間", value: ["2026-11-01", "2026-11-30"] },
  selected: ["EX-2026-1042", "EX-2026-1041"],
  selectedCount: (count: number) => `${count} 件を選択中`,
  approve: "一括承認",
  clear: "選択を解除",
  selectAll: "表示中のすべてを選択",
  selectRow: (id: string) => `${id} を選択`,
  rowMenu: (id: string) => `${id} の操作`,
  columns: { id: "申請番号", date: "申請日", applicant: "申請者", dept: "部署", category: "科目", amount: "金額", status: "状態", menu: "操作" },
  count: "15 件中 1–8 件を表示",
  total: 15,
  perPage: 8,
  pagination: "ページ送り",
  menu: { view: "詳細を表示", approve: "承認", reject: "差し戻し" },
} as const;

export const form = {
  title: "新規申請",
  errorTitle: "2 件の入力に問題があります",
  errors: [
    { id: "category", text: "科目を選択してください。" },
    { id: "amount", text: "金額を入力してください。" },
  ],
  date: { label: "利用日", value: "2026-11-05" },
  category: {
    label: "科目",
    error: "科目を選択してください。",
    items: ["交通費", "宿泊費", "接待交際費", "書籍"].map((label) => ({ label, value: label })),
  },
  amount: { label: "金額", unit: "円", error: "金額を入力してください。" },
  payee: { label: "支払先", value: "株式会社サンプル交通" },
  purpose: { label: "摘要", value: "大阪支社との打ち合わせ（往復）" },
  payment: { label: "支払方法", value: "self", items: payments.items.slice(0, 2) },
  receipt: { label: "領収書" },
  approver: { label: "承認者" },
  submit: "申請",
  draft: "下書きを保存",
};
