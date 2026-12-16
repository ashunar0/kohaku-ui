import type { Meta, StoryObj } from "@storybook/react-vite"
import { Alert, Button, Icon, Link } from "@kohaku/react"

const meta = {
  title: "Feedback/Alert",
  component: Alert,
  args: {
    tone: "info",
    title: "メンテナンスのお知らせ",
    children: "3 月 12 日 2:00〜4:00 の間、一部機能が利用できません。",
  },
  argTypes: {
    tone: {
      control: "inline-radio",
      options: ["neutral", "accent", "success", "danger", "warning", "info"],
    },
    emphasis: { control: "inline-radio", options: [undefined, "surface"] },
    icon: { control: false },
  },
} satisfies Meta<typeof Alert>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/**
 * アイコンは tone ごとに CSS が描く。`icon` を渡す必要はない。
 * 一般に UI ライブラリはここを同梱しないが、kohaku は利用者が
 * Lucide に揃える前提なので既定で出す（経緯は docs/notes.md）。
 */
export const Tones: Story = {
  render: () => (
    <div style={{ display: "grid", gap: ".75rem" }}>
      <Alert tone="accent" title="新しい集計画面を公開しました">部門ごとの支出を月別に比較できます。</Alert>
      <Alert tone="info" title="メンテナンスのお知らせ">3 月 12 日 2:00〜4:00 は一部機能が使えません。</Alert>
      <Alert tone="success" title="デプロイが完了しました">2 分 14 秒で 3 件の変更が反映されました。</Alert>
      <Alert tone="warning" title="容量が残りわずかです">80% を超えました。不要なファイルを削除してください。</Alert>
      <Alert tone="danger" title="支払いが確認できませんでした">3 日以内に更新されない場合、サービスが停止します。</Alert>
      <Alert tone="neutral" title="neutral は絵柄を持たない">中立なのでアイコンを出さない。</Alert>
    </div>
  ),
}

/** 地を塗る版。情報量は同じで主張だけ強い。1 画面に 1 枚まで */
export const Surface: Story = {
  render: () => (
    <div style={{ display: "grid", gap: ".75rem" }}>
      <Alert tone="accent" emphasis="surface" title="新しい集計画面を公開しました">部門ごとの支出を月別に比較できます。</Alert>
      <Alert tone="info" emphasis="surface" title="メンテナンスのお知らせ">3 月 12 日 2:00〜4:00 は一部機能が使えません。</Alert>
      <Alert tone="success" emphasis="surface" title="デプロイが完了しました">2 分 14 秒で 3 件の変更が反映されました。</Alert>
      <Alert tone="warning" emphasis="surface" title="容量が残りわずかです">80% を超えました。不要なファイルを削除してください。</Alert>
      <Alert tone="danger" emphasis="surface" title="支払いが確認できませんでした">3 日以内に更新されない場合、サービスが停止します。</Alert>
      <Alert tone="neutral" emphasis="surface" title="neutral は絵柄を持たない">中立なのでアイコンを出さない。</Alert>
    </div>
  ),
}

/** icon を渡すと :empty が外れて既定のグリフが引っ込む */
export const CustomIcon: Story = {
  args: {
    title: "icon を渡した場合はそちらが勝つ",
    children: undefined,
    icon: <Icon><path d="M12 2v20" /><path d="m19 9-7 7-7-7" /></Icon>,
  },
}

/** 細かく組みたいときは part を直接使う */
export const WithActions: Story = {
  render: () => (
    <Alert.Root tone="warning">
      <Alert.Icon />
      <Alert.Title>請求先情報が未入力です</Alert.Title>
      <Alert.Description>次回の請求までに入力してください。</Alert.Description>
      <Alert.Actions>
        <Button emphasis="outline" size="sm">あとで</Button>
        <Button size="sm">入力する</Button>
      </Alert.Actions>
    </Alert.Root>
  ),
}

/**
 * Description の中に Alert.List で箇条書きを置ける。フォームのエラーの一覧はこの形で、1 件ずつ入力欄へのリンクにする。
 * 点は付けない（区切りはリンクの青と行の間で足りる）
 *
 * 送ったときにこの一覧へフォーカスを移すなら tabIndex={-1} を付ける。キーボードで来たときだけ、
 * 枠が青になる（枠の外にもう 1 本描くと二重になるので、枠に重ねる）
 */
export const List: Story = {
  render: () => (
    <div style={{ display: "grid", gap: ".75rem" }}>
      <Alert.Root tone="danger" tabIndex={-1}>
        <Alert.Icon />
        <Alert.Title>3 件の入力に問題があります</Alert.Title>
        <Alert.Description>
          <Alert.List>
            <li><Link href="#">姓を入力してください</Link></li>
            <li><Link href="#">メールアドレスの形式が正しくありません</Link></li>
            <li><Link href="#">利用規約への同意が必要です</Link></li>
          </Alert.List>
        </Alert.Description>
      </Alert.Root>
      <Alert.Root tone="danger" emphasis="surface">
        <Alert.Icon />
        <Alert.Title>3 件の入力に問題があります</Alert.Title>
        <Alert.Description>
          <Alert.List>
            <li><Link href="#">姓を入力してください</Link></li>
            <li><Link href="#">メールアドレスの形式が正しくありません</Link></li>
            <li><Link href="#">利用規約への同意が必要です</Link></li>
          </Alert.List>
        </Alert.Description>
      </Alert.Root>
    </div>
  ),
}
