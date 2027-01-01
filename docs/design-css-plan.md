# design-css への載せ替え

kohaku を、design-css のコンポーネントに kohaku のデザインを付けたライブラリにする計画（2027-01-02）。**試作の段階で、載せ替えるかどうかは決まっていない。** 今の `packages/` は変更していない。使い方は [next/packages/react](../next/packages/react/README.md) と [next/packages/hono](../next/packages/hono/README.md) の README にある。

## 構成

アプリが読み込むのは kohaku だけで、design-css は kohaku の依存として入る。パッケージ名は仮のもの。

```tsx
import { Button, Dialog, Field } from "@kohaku-next/react"; // Hono は "@kohaku-next/hono"
```

```css
@import "@kohaku-next/react/styles.css"; /* コンポーネント・kohaku のデザイン */
@import "tailwindcss";
@import "@kohaku-next/react/page.css"; /* 省略可 */
@import "@kohaku-next/react/tailwind.css"; /* 省略可 */
```

| 場所 | 内容 |
|---|---|
| `next/packages/react` | design-css の React 版を、すべて公開し直す |
| `next/packages/hono` | 同じものの Hono 版 |
| `next/packages/css/design.css` | kohaku のデザイン。色・書体・角丸などの値 |
| `next/packages/css/adjustments.css` | 値では表せない kohaku の見た目。アイコンの形、文字の位置の補正など |
| `next/scripts/build-packages.mjs` | ビルドと `.tgz` の作成 |

`next/` は独立した pnpm のワークスペースで、ルートの `package.json` とロックファイルには影響しない。CSS は、ビルドのときに React 版と Hono 版の両方のパッケージに入れる。

kohaku だけのコンポーネントがまだないので、hisui にある `components/` と、React 版から Hono 版への変換は入れていない。最初の 1 つを作るときに追加する。

## 今の kohaku との違い

### デザインの値

`design.css` の 140 の変数を、今の `packages/styles/src` の値と light・dark の両方で照合した（280 件）。**違う値はなかった。** 対応する値が今の kohaku にない変数（`xl` の大きさなど）は、照合の対象に入れていない。

### 合わせていない見た目

design-css で決定済みの動作によるもの。画像での比較の結果は、あとで追記する。

| 場所 | 今の kohaku | next |
|---|---|---|
| Card の余白 | 外側 16px、間隔 12px | 外側 24px、間隔 16px |
| Timeline の色 | 完了は緑、進行中は黄 | どちらもアクセントの青 |
| Select・Combobox の候補の高さ | 約 40px | 36px |
| 無効な Field | ラベルと補足文も薄くなる | 入力欄だけが薄くなる |
| Switch | ラベルが左。エラーは溝が赤 | スイッチが左。エラーは枠だけ赤 |
| Alert のボタン | 右 | 文の下 |
| Toast | 重ね方と動きが違う | design-css の動き |
| Dialog の長い本文 | スクロールする範囲が違う | design-css の範囲 |
| FileUpload | 余白を押しても選択画面が開く。長いファイル名は省略 | 開くのはボタンだけ。長いファイル名は折り返す |
| ハイコントラスト表示 | システムの色に置き換える | design-css の見た目。`adjustments.css` は適用しない |

### design-css にないもの

| 名前 | 内容 |
|---|---|
| Affix | 入力欄の前後に付ける単位など |
| Collapsible | 開閉する領域 |
| Fieldset | 入力欄のまとまり |
| Group・Stack | 横並び・縦並び。design-css では追加しないと決まっている |
| `Field.Select` | ブラウザ標準の `<select>` |
| Field の `data-label-position="side"` | ラベルを横に置く配置 |
| Card の `divided` | 区切り線 |
| IconButton の `indicator` | 未読の丸 |
| Vue 版 | React 版と Hono 版だけがある |

### reset.css・base.css・tailwind.css

| 今の kohaku | next | 不足しているもの |
|---|---|---|
| `reset.css` | Tailwind の preflight に任せる | Tailwind を使わないアプリでは、全要素の `box-sizing`、見出し・段落・リストの余白、リストの点、リンクの色、画像の `display` と最大幅、入力欄の書体の継承、`fieldset` の枠、表の `border-collapse` がリセットされない |
| `base.css` | `page.css` | `word-break: normal` だけ。`page.css` には、`body` の余白の削除と `:focus-visible` の枠が加わっている |
| `tailwind.css` | `tailwind.css` | `ease-kohaku` |

`styles.css` を読み込む位置も変わる。今の kohaku は Tailwind の後に `layer(components)` で読み込み、next は Tailwind より先に読み込む。

Tailwind のクラス名は、次のように変わる。**太字の 3 行は、同じ名前のまま別の値になる。** ビルドのエラーにならないので、載せ替えるときに先に置き換える。

| 今の kohaku | next | 注意 |
|---|---|---|
| **`text-sm`（12px）・`text-base`（14px）・`text-lg`（16px）** | `text-xs`・`text-sm`・`text-base` | next の `text-sm` は 14px、`text-base` は 16px、`text-lg` は 18px |
| **`accent-fg`** | `accent-solid-fg` | next の `accent-fg` は、淡い背景の上の文字の色 |
| **`accent-subtle`** | `selected` | next の `accent-subtle` は、1 段濃い青 |
| `accent`・`accent-hover` | `accent-solid`・`accent-solid-hover` | |
| `accent-soft`・`accent-deep` | `accent-subtle`・`accent-fg` | |
| `canvas` | `bg` | |
| `fg-body`・`fg-faint` | `fg-soft`・`fg-subtle` | |
| `neutral-soft` | `surface-sunken` | |
| `danger`・`danger-soft`・`danger-deep` | `danger-solid`・`danger-subtle`・`danger-fg` | `success`・`warning`・`info` も同じ |

## 決まっていないこと

| 項目 | 内容 |
|---|---|
| 載せ替えるかどうか | 今の kohaku を続けるか、next に替えるか |
| 正式な名前 | `@kohaku-next/…` は仮の名前 |
| Vue 版 | 今の kohaku には Vue 版がある。design-css にはないので、載せ替えると Vue のアプリで使えなくなる |
| design-css にないコンポーネント | どれを kohaku で作り、どれを design-css に足し、どれをやめるか |
| 合わせていない見た目 | design-css の動作を受け入れるか、design-css を変更するか |
| Tailwind を使わないアプリ | リセット用の CSS を kohaku で用意するか、Tailwind を前提にするか |
| Tailwind のクラス名 | 今の名前も使えるようにするか、アプリを書き換えるか。同じ名前で値が違うものは、両方の名前を残せない |
| Avatar の標準の大きさ | 今の kohaku に合わせて 32px にした。`size="md"` は 40px なので、標準と `md` が一致しない |
| 公開 | npm で公開するか、公開する場合の時期と手順 |

## 確認した内容

- リポジトリの外のアプリで、インストール、型チェック、ビルドができる（React 版と Hono 版、pnpm と npm）。Hono のアプリに `react`・`react-dom`・`@zag-js/react` は入らない
- そのアプリの同じ画面（Alert・Field・Checkbox・Badge・Button）の画像が、React 版と Hono 版で light・dark とも一致し、kohaku の色になっている（Chromium）
- React 版で、コンポーネントの一覧と、トースト・カレンダー・ファイル選択後の表示を light・dark の画像で見て、崩れがない（Chromium）

## 未確認の内容

- 今の kohaku と並べた画像での比較
- Dialog・Popover・Tooltip・Menu・Select を開いた状態と、フォーカス・ホバーの見た目
- Hono 版の、上の画面以外のコンポーネント
- キーボードとマウスの操作、ハイコントラスト表示、動きを減らす設定
- Firefox・WebKit、実機の Safari・iPhone・Android、読み上げソフト
- サーバーでの描画
- 実際のアプリの載せ替え

画面を最初に表示した直後の `useEffect` で `toaster` を呼ぶと、React 版では通知が表示されない。100 ミリ秒後に呼ぶと表示される（Chromium）。今の kohaku でも同じかどうかは確認していない。
