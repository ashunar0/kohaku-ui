# 確認用アプリ

今の kohaku と、design-css を土台にした新しい kohaku の見た目と動作を比べるためのアプリ。3 つとも同じ内容を表示する。

| フォルダ | 内容 | ポート |
|---|---|---|
| `current` | 今の kohaku（`@kohaku/react`） | 5181 |
| `react` | 新しい kohaku の React 版（`@kohaku-next/react`） | 5182 |
| `hono` | 新しい kohaku の Hono 版（`@kohaku-next/hono`） | 5183 |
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

`.tgz` を作り直したときは、各アプリの `node_modules` と `pnpm-lock.yaml` を削除してから `pnpm install` を実行する。バージョンが `0.0.0` のままなので、削除しないと前の内容が残る。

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
```

- 72 種類を light と dark で撮影する。React 版と Hono 版で違う画像があれば、最後に名前を表示する
- 日付は 2026-11-10 に固定している
- Spinner は回転の途中で止めて撮影するので、動きは画像では比べられない

## 確認の結果

Chromium だけで確認した。

| 項目 | 結果 |
|---|---|
| React 版と Hono 版の画像 | 144 枚すべて一致 |
| 今の kohaku と React 版の画像 | [画像の一致](#画像の一致)を参照 |
| 文字とアイコンの縦位置（light） | ボタン・入力欄・Badge・Tag・Tabs など 58 か所で、今の kohaku とのずれはない（0.5px 単位で計測） |
| 開閉・キーボード操作・フォーカスの戻り | Dialog・Popover・Select・Combobox・DatePicker・Menu・Toast を同じ手順で操作した。React 版と Hono 版の違いは、70 手順のうち DatePicker の[最初に外側を押したときのフォーカス](../../docs/design-css-plan.md#最初に開いた-datepicker-でフォーカスがボタンに戻らないreact-版)だけ。最後の CSS で、リポジトリの外でビルドしたアプリを使った |
| Spinner の動き | 回転の時間（1.4 秒）と SVG のアニメーションの時間は、3 つとも同じ。目では比べていない |
| リポジトリの外でのインストール | React 版・Hono 版とも、型チェックとビルドに成功。Hono 版の `node_modules` に `react`・`react-dom`・`@zag-js/react` はない |

未確認: Safari と Firefox、スクリーンリーダー、タッチ操作、ハイコントラスト表示。

### 画像の一致

今の kohaku と React 版の画像を、1 ピクセルずつ比べた数。差は、赤・緑・青のうち一番大きい差（0〜255）で見る。

| 条件 | light（72 種類） | dark（72 種類） |
|---|---|---|
| 完全に一致（差 0） | 23 | 24 |
| すべてのピクセルの差が 8 以下 | 33 | 31 |
| すべてのピクセルの差が 24 以下 | 37 | 39 |
| 25 以上の差があるか、画像の大きさが違う | 35 | 33 |

下の行は、上の行の数を含む（最後の行を除く）。24 以下の差は、主に文字と角丸の縁の描き方の違いで、並べて見てもわからない。25 以上の差の主な原因は、下の一覧の違い。数個のピクセルだけが違う画像（Alert など）も、ここに含む。

## 今の kohaku との違い

design-css に必要な修正は、[計画書](../../docs/design-css-plan.md#design-css-に必要な修正)にまとめた。

### 決定済みのもの

design-css の `docs/decisions.md` で決まっている動作と配置。合わせない。

| コンポーネント | 今 | 新しい kohaku |
|---|---|---|
| Card | 外側 16px、間隔 12px | 外側 24px、間隔 16px |
| Switch | ラベルが左、スイッチが右。エラーは溝を赤くする | スイッチが左。エラーは枠だけ赤くする |
| Alert | ボタンが文の右 | ボタンが文の下 |
| Timeline | 完了は緑、進行中は黄 | どちらも強調色 |
| 無効な Field | ラベルと補足文も薄くする | 薄くしない |
| エラーのある入力欄のフォーカス | 枠の太さは変わらない | 枠が太くなる |
| FileUpload | 余白を押しても開く | ボタンとラベルだけで開く |
| FileUpload の長いファイル名 | 省略する | 折り返す |
| 長い Dialog | Dialog ごと画面の中でスクロールする | Dialog の中でスクロールする |
| Toast の数 | すべて表示する | 3 つまで表示し、残りは空いてから表示する |
| DatePicker | 日付を選択すると、フォーカスが入力欄に移る | カレンダーのボタンに戻る |
| Select・Combobox・Menu の項目 | 高さ 約 40px | 高さ 36px（sm のボタンと同じ） |
| Breadcrumbs を 2 行に折り返したとき | 高さ 42px | 高さ 46px（リンクを押せる範囲を 24px 以上にするため） |
| Dialog | 開いた直後でも、背景を押すと閉じる | 開いてから 0.5 秒間は、背景を押しても閉じない |

### 判断が必要なもの

| コンポーネント | 今 | 新しい kohaku | 画像 |
|---|---|---|---|
| NumberInput の単位 | 枠の外に付ける。桁区切りなし | 枠の内側に置く。桁区切りあり | `number-input` |
| DatePicker のプレースホルダー | `yyyy/mm/dd` | `年/月/日` | `date-picker` |
| 1 行の Toast | 高さ 66px。文は上に寄る | 高さ 56px。文とボタンを縦の中央にそろえる | `open-toast` |
| FileUpload のエラーの文 | この形式のファイルは選べません | この形式のファイルは選択できません。 | `file-upload-selected` |
| Dialog の最後のボタンで Tab を押したとき | 先頭の × に移る | 一度 Dialog の外（ブラウザの操作部分）に移り、もう一度押すと戻る | — |

### そのほかの違い

そのままにしている。

- Table の見出しの行が約 1px 低く、その分だけ下の行が上にずれる。Checkbox は行の中央に近づいた
- Dialog の入力欄から下が約 1px 下にずれる
- 期間の DatePicker の欄の幅が約 3px 狭い
- Checkbox・Switch の補足文の文字の間隔が 0.28px（今は 0.24px）。アイコン付きの Input の `lg` は 0.28px（今は 0.32px）
- PasswordInput を Field の外で使ったときの、ラベルと欄の間隔。今の kohaku は Field の中より広く、新しい kohaku は Field の中と同じ
- Icon の `xs` が 12px。今の kohaku には `xs` がなく、指定すると 14px になる
- ハイコントラスト表示では `adjustments.css` を適用せず、design-css の見た目になる（画面では未確認）
- Toast どうしの間隔が 16px（今は 12px）。CSS では変えられない
- AppShell の左の欄の幅と、ヘッダーの左右の余白を変える CSS 変数がない。確認用アプリでは `app.css` に直接書いた

### design-css にないもの

確認用アプリに含めていない。代わりの書き方は [対応表](../../docs/design-css-components.md) を参照。

- Stack・VStack・HStack・Group・Affix・Collapsible・Fieldset
- `Field.Select`（ブラウザ標準の選択欄）
- Field のラベルを横に並べる指定
- Card の区切り線（`divided`）
- PasswordInput の `defaultVisible`、IconButton の `indicator`
