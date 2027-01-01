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
| 今の kohaku と React 版の画像（light） | 72 種類のうち 38 種類は一致（色の差 24/255 以下は同じとみなす）。残りの違いは[下の一覧](#今の-kohaku-との違い)にまとめた |
| 文字とアイコンの縦位置（light） | ボタン・入力欄・Badge・Tag・Tabs など 58 か所で、今の kohaku とのずれはない（0.5px 単位で計測） |
| 開閉・キーボード操作・フォーカスの戻り | Dialog・Popover・Select・Combobox・DatePicker・Menu・Toast を同じ手順で操作した。React 版と Hono 版の違いは、[DatePicker の 1 件](#design-css-の修正が必要なもの)だけ。最後の CSS の修正（8670ed2）の前に確認した |
| Spinner の動き | 回転の時間（1.4 秒）と SVG のアニメーションの時間は、3 つとも同じ。目では比べていない |
| リポジトリの外でのインストール | React 版・Hono 版とも、型チェックとビルドに成功 |

未確認: Safari と Firefox、スクリーンリーダー、タッチ操作、ハイコントラスト表示。

## 今の kohaku との違い

### 決定済みのもの

design-css の `docs/decisions.md` で決まっている動作と配置。合わせない。

| コンポーネント | 今 | 新しい kohaku |
|---|---|---|
| Card | 外側 16px、間隔 12px | 外側 24px、間隔 16px |
| Switch | スイッチが右。エラーは溝を赤くする | スイッチが左。エラーは枠だけ赤くする |
| Alert | ボタンが文の右 | ボタンが文の下 |
| Timeline | 完了は緑、進行中は黄 | どちらも強調色 |
| 無効な Field | ラベルと補足文も薄くする | 薄くしない |
| エラーのある入力欄のフォーカス | 枠の太さは変わらない | 枠が太くなる |
| FileUpload | 余白を押しても開く | ボタンとラベルだけで開く |
| DatePicker | 日付を選択すると、フォーカスが入力欄に移る | カレンダーのボタンに戻る |
| Select・Combobox・Menu の項目 | 高さ 約 40px | 高さ 36px（sm のボタンと同じ） |
| Breadcrumbs を 2 行に折り返したとき | 高さ 42px | 高さ 46px（リンクを押せる範囲を 24px 以上にするため） |
| Dialog | 開いた直後でも、背景を押すと閉じる | 開いてから 0.5 秒間は、背景を押しても閉じない |

### design-css の修正が必要なもの

| 内容 | 再現の手順 | 場所 |
|---|---|---|
| 期間の DatePicker で、2 つの入力欄の名前がどちらも「期間」になる。今の kohaku は「開始日」「終了日」。スクリーンリーダーで区別できない | `?page=open&name=date-picker` を開き、2 つの入力欄のアクセシブルネームを見る。React 版・Hono 版とも同じ。使う側で `aria-label` を付ければ避けられる | `packages/react/src/components/date-picker/date-picker.tsx` |
| React 版の DatePicker で、ページを表示してから最初に開いたときだけ、外側を押して閉じるとフォーカスがページの先頭に戻る。Hono 版と、React 版の 2 回目以降は、カレンダーのボタンに戻る。今の kohaku も React 版と同じ | `?page=open&name=date-picker` を表示し、カレンダーのボタンを押して開き、外側を押す。6 回中 6 回再現した | 同上。原因は未調査 |
| AppShell の左の欄の幅と、ヘッダーの左右の余白を変える CSS 変数がない。確認用アプリでは `app.css` に直接書いた | `react/src/app.css` の `.app-sidebar` と `.app-header` | `packages/styles/components/app-shell/app-shell.css` |
| Toast どうしの間隔を変えられない。今の kohaku は 12px、新しい kohaku は 16px。位置を JavaScript で計算しているので、CSS でも変えられない | `?page=open&name=toast` を開き、「通知を表示」を押す | `packages/react/src/components/toast` の `createNeutralToaster` に `gap` の指定がない |

### 判断が必要なもの

| コンポーネント | 今 | 新しい kohaku | 画像 |
|---|---|---|---|
| NumberInput の単位 | 枠の外に付ける。桁区切りなし | 枠の内側に置く。桁区切りあり | `number-input` |
| DatePicker のプレースホルダー | `yyyy/mm/dd` | `年/月/日` | `date-picker` |
| 1 行の Toast | 高さ 66px。文は上に寄る | 高さ 56px。文とボタンを縦の中央にそろえる | `open-toast` |
| FileUpload のエラーの文 | この形式のファイルは選べません | この形式のファイルは選択できません。 | `file-upload-selected` |
| Dialog の最後のボタンで Tab を押したとき | 先頭の × に移る | 一度 Dialog の外（ブラウザの操作部分）に移り、もう一度押すと戻る | — |

### 1px 前後の違い

そのままにしている。

- Table の見出しの行が約 1px 低く、その分だけ下の行が上にずれる。Checkbox は行の中央に近づいた
- Dialog の入力欄から下が約 1px 下にずれる
- 期間の DatePicker の欄の幅が約 3px 狭い

### design-css にないもの

確認用アプリに含めていない。代わりの書き方は [対応表](../../docs/design-css-components.md) を参照。

- Stack・VStack・HStack・Group・Affix・Collapsible・Fieldset
- `Field.Select`（ブラウザ標準の選択欄）
- Field のラベルを横に並べる指定
- Card の区切り線（`divided`）
- PasswordInput の `defaultVisible`、IconButton の `indicator`
