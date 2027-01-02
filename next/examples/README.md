# 確認用アプリ

今の kohaku と、design-css を土台にした Kerf の見た目と動作を比べるためのアプリ。3 つとも同じ内容を表示する。

| フォルダ | 内容 | ポート |
|---|---|---|
| `current` | 今の kohaku（`@kohaku/react`） | 5181 |
| `react` | Kerf の React 版（`@kerf-ui/react`） | 5182 |
| `hono` | Kerf の Hono 版（`@kerf-ui/hono`） | 5183 |
| `shared` | 3 つで共通の文言・データ・配置の CSS | — |

## 起動

`react` と `hono` は、パッケージを固めた `.tgz` を読み込む。先に `next` でパッケージを作る。

```bash
cd next
pnpm install
pnpm build:packages --pack

cd examples/react   # current と hono も同じ
pnpm install
pnpm dev
```

`.tgz` を作り直したときは、アプリのフォルダで `pnpm update @kerf-ui/react`（Hono は `@kerf-ui/hono`）を実行する。バージョンが `0.0.0` のままなので、`pnpm install` だけでは前の内容が残る。

表示する内容は URL で指定する。

| URL | 内容 |
|---|---|
| `?page=parts` | コンポーネントの一覧 |
| `?page=open&name=dialog` | 開いた状態。`name` は `shared/content.ts` の `overlays` を参照 |
| `&theme=dark` | dark で表示 |

## 撮影

リポジトリのルートで実行する。ビルドから撮影まで行い、`<保存先>/index.html` に 3 つを横に並べたページを作る。

```bash
node next/scripts/shoot.mjs --out <保存先>         # 3 つとも
node next/scripts/shoot.mjs --out <保存先> react   # 1 つだけ
node next/scripts/shoot.mjs --out <保存先> --before <前の保存先>/react   # 変更の前と後を比べる
```

- `--before` を付けると、今の kohaku・変更前の Kerf・変更後の Kerf（React 版）の 3 つを並べる
- Kerf は 78 種類、今の kohaku は 76 種類を、light と dark で撮影する。React 版と Hono 版で違う画像があれば、最後に名前を表示する
- 日付は 2026-11-10 に固定している
- Spinner は回転の途中で止めて撮影するので、動きは画像では比べられない

## 確認の結果

design-css 0.2.0 で、Chromium だけで確認した。

| 項目 | 結果 |
|---|---|
| React 版と Hono 版の画像 | 156 枚すべて一致 |
| 今の kohaku・変更前の Kerf との画像の違い | [画像の一致](#画像の一致)を参照。文字が読めない、操作できないという問題はなかった |
| 文字と背景のコントラスト | コンポーネントの一覧と 2 つの画面で計測した。4.5:1 に届かないのは、背景付きの Tabs の 1 か所（[計画書](../../docs/design-css-plan.md#コントラストが-451-に届かない文字)） |
| 開閉・キーボード操作・フォーカスの戻り | Dialog・Popover・Select・Combobox・DatePicker・Menu・Toast を同じ手順で操作した。React 版と Hono 版の違いは、98 手順のうち DatePicker の[最初に外側を押したときのフォーカス](../../docs/design-css-plan.md#最初に開いた-datepicker-でフォーカスがボタンに戻らないreact-版)だけ。リポジトリの外でビルドしたアプリを使った |
| Table と Tabs の `variant` | 指定なし・標準ではないほうの種類・`ref` は、どちらの版でも動く。Hono 版は signal でも渡せて、値を変えると種類が切り替わる（design-css の型は signal を受け付けないので、型の変換が必要） |
| 選択中の色に重ねたとき | Table の選択中の行は変わらない。DatePicker の期間の中の日は、変更前・今の kohaku と同じ青になる（画像は `hover-table-row-selected` と `open-date-picker-hover`） |
| `Tabs.Content` の余白 | `pt-0`・`py-2`・`p-0` を付けると、Tailwind のクラスの値になる（React 版、Tailwind CSS 4） |
| リポジトリの外でのインストール | React 版・Hono 版とも、pnpm と npm で、型チェックとビルドに成功。Hono 版の `node_modules` に `react`・`react-dom`・`@zag-js/react` はない |

未確認: Safari と Firefox、スクリーンリーダー、タッチ操作、ハイコントラスト表示（Timeline の色は確認した）、Spinner の動き。

### 画像の一致

1 ピクセルずつ比べた数。差は、赤・緑・青のうち一番大きい差（0〜255）で見る。

| 条件 | 今の kohaku と比較（76 種類） | 変更前の Kerf と比較（72 種類） |
|---|---|---|
| 完全に一致（差 0） | light 6、dark 6 | light 12、dark 12 |
| すべてのピクセルの差が 24 以下 | light 9、dark 8 | light 15、dark 14 |
| 25 以上の差があるか、画像の大きさが違う | light 67、dark 68 | light 57、dark 58 |

2 行目は 1 行目の数を含む。変更前の Kerf は、design-css 0.1.2 と、細部を今の kohaku に合わせる `adjustments.css` を使っていたもの。Fieldset の 2 種類と、`alert-default`・`table-plain`・`tabs-subtle`・`open-date-picker-hover` は変更前の画像がないので、比較の対象に入れていない。

一致する数が少ないのは、細部を合わせることをやめたため。Button や Select では文字の位置が約 1px 変わり、それを含む画像がすべて不一致になる。

## 今の kohaku との違い

細部は今の kohaku に合わせない（[決まったこと](../../docs/design-css-plan.md#決まったこと)）。大きさ・色・余白の違いは、計画書の[変わった見た目の一覧](../../docs/design-css-plan.md#変わった見た目の一覧)にある。ここには、主に配置・動作・文言の違いを書く。

### Kerf の CSS で変えられるもの

Kerf ではまだ指定していないので、design-css の標準のまま。`@layer ui.design` に CSS を書くと変えられることを、Chromium で確認した。

| コンポーネント | 今 | Kerf |
|---|---|---|
| Card | 外側 16px、間隔 12px | 外側 24px、間隔 16px |
| Switch | ラベルが左、スイッチが右 | スイッチが左。右に移す場合は、説明文の位置も指定する |
| Switch のエラー | 溝を赤くする | 枠だけ赤くする |
| Alert | ボタンが文の右 | ボタンが文の下 |
| 無効な Field | ラベルと補足文も薄くする | 薄くしない |
| エラーのある入力欄のフォーカス | 枠の太さは変わらない | 枠が太くなる |
| FileUpload の長いファイル名 | 「…」で省略する | 折り返す |
| Select・Combobox・Menu の項目 | 高さ 約 40px | 高さ 36px（`sm` のボタンと同じ） |
| 1 行の Toast | 高さ 56px | 高さ 55px |

次のものは、CSS で変えられるかが未確認。

| コンポーネント | 今 | Kerf |
|---|---|---|
| 無効な Fieldset | ラベルと補足文も薄くする | 薄くしない |
| 長い Dialog | Dialog ごと画面の中でスクロールする | Dialog の中でスクロールする |
| NumberInput の単位 | 枠の外に付ける | 枠の内側に置く |

### CSS では変えられない動作

| コンポーネント | 今 | Kerf |
|---|---|---|
| FileUpload | 余白を押しても開く | ボタンとラベルだけで開く |
| Dialog | 開いた直後でも、背景を押すと閉じる | 開いてから 0.5 秒間は、背景を押しても閉じない |
| Dialog の最後のボタンで Tab を押したとき | 先頭の × に移る | 一度 Dialog の外（ブラウザの操作部分）に移り、もう一度押すと戻る |
| Toast の数 | すべて表示する | 3 つまで表示し、残りは空いてから表示する |
| DatePicker | 日付を選択すると、フォーカスが入力欄に移る | カレンダーのボタンに戻る |
| NumberInput の桁区切り | なし | あり |

### 文言

| コンポーネント | 今 | Kerf |
|---|---|---|
| DatePicker のプレースホルダー | `yyyy/mm/dd` | `年/月/日` |
| FileUpload のエラーの文 | この形式のファイルは選べません | この形式のファイルは選択できません。 |

### 標準の種類

`variant` を書かないときの種類。Table と Tabs は、Kerf で今の kohaku と同じ種類を標準にしている。Alert の標準は決まっていないので、design-css の標準のまま。

| コンポーネント | 今 | Kerf | ほかの種類の見本 |
|---|---|---|---|
| Table | 枠あり | 枠あり（`outline`） | `table-plain`（枠なし） |
| Tabs | 下線 | 下線（`plain`） | `tabs-subtle`（背景付き） |
| Alert | 白い背景 | 色の付いた背景（`surface`） | `alert`（白い背景。`variant="outline"`） |

`table-plain` と `tabs-subtle` は、今の kohaku にない種類なので、Kerf だけで撮影する。

### design-css にないもの

確認用アプリに含めていない。代わりの書き方は [対応表](../../docs/design-css-components.md) を参照。

- Stack・VStack・HStack・Group
- `Field.Select`（ブラウザ標準の選択欄）
- Field のラベルを横に並べる指定
- Card の区切り線（`divided`）
- PasswordInput の `defaultVisible`、IconButton の `indicator`
- AppShell の左の欄の幅と、ヘッダーの左右の余白を変える CSS 変数。確認用アプリでは `app.css` に直接書いた

Affix と Collapsible は design-css 0.2.0 で加わったが、確認用アプリにはまだ入れていない。
