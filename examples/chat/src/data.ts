export type Message = { id: string; author: string; at: string; body: string; replies?: Message[] }
export type Room = { id: string; name: string; unread?: boolean; topic?: string }

export const channels: Room[] = [
  { id: "general", name: "全体連絡", topic: "全社へのお知らせ", unread: true },
  { id: "random", name: "雑談" },
  { id: "dev", name: "開発", topic: "開発の相談と共有" },
  { id: "dev-frontend", name: "開発-フロントエンド", unread: true },
  { id: "dev-backend", name: "開発-バックエンド" },
  { id: "dev-review", name: "開発-レビュー依頼" },
  { id: "release", name: "リリース" },
  { id: "incident", name: "障害対応" },
  { id: "design", name: "デザイン", unread: true },
  { id: "sales", name: "営業" },
  { id: "support", name: "カスタマーサポート-問い合わせ共有" },
  { id: "hiring", name: "採用" },
  { id: "general-affairs", name: "総務" },
  { id: "study", name: "勉強会" },
]

export const members: Room[] = [
  { id: "sato", name: "佐藤 美咲", unread: true },
  { id: "suzuki", name: "鈴木 健太" },
  { id: "takahashi", name: "高橋 直子" },
  { id: "tanaka", name: "田中 翔" },
  { id: "ito", name: "伊藤 真由" },
  { id: "watanabe", name: "渡辺 大輔" },
]

export const initialMessages: Message[] = [
  { id: "m1", author: "鈴木 健太", at: "9:32", body: "おはようございます。昨日のリリースは問題なく完了しています。" },
  {
    id: "m2", author: "佐藤 美咲", at: "9:45", body: "ありがとうございます。申請一覧の表示が速くなったと、営業から連絡がありました。",
    replies: [
      { id: "r1", author: "鈴木 健太", at: "9:48", body: "よかったです。検索の処理を見直した効果だと思います。" },
      { id: "r2", author: "田中 翔", at: "9:52", body: "計測結果は、午後の定例で共有します。" },
    ],
  },
  { id: "m3", author: "高橋 直子", at: "10:10", body: "設定画面の改善案を作成しました。項目が増えてきたので、通知・表示・アカウントの 3 つに分けています。本日中に確認をお願いします。" },
  {
    id: "m4", author: "田中 翔", at: "10:24", body: "定例の議題を募集しています。",
    replies: [{ id: "r3", author: "伊藤 真由", at: "10:30", body: "問い合わせの件数について相談させてください。" }],
  },
  { id: "m5", author: "渡辺 大輔", at: "10:41", body: "15 時から来客のため、会議室 A を使用します。" },
]

/** 招待の候補。kana は検索にだけ使う */
export const people = [
  ["佐藤 美咲", "さとう みさき"], ["鈴木 健太", "すずき けんた"], ["高橋 直子", "たかはし なおこ"], ["田中 翔", "たなか しょう"],
  ["伊藤 真由", "いとう まゆ"], ["渡辺 大輔", "わたなべ だいすけ"], ["山本 結衣", "やまもと ゆい"], ["中村 蓮", "なかむら れん"],
  ["小林 陽菜", "こばやし ひな"], ["加藤 悠斗", "かとう ゆうと"],
].map(([label, kana]) => ({ label, value: label, kana }))
