# マークアップの契約（下書き）

kohaku と hisui の CSS を、同じマークアップに当てるための取り決め。
この契約を守っていれば、マークアップ（React 版・hono/jsx 版など）を書き換えずに、
読み込む CSS を差し替えるだけでデザインシステムを入れ替えられる。

```
マークアップ層   React 版 / hono/jsx 版 / …   ← 共通。この契約どおりの属性を出すだけ
                    ↓ この契約
CSS 層           kohaku の CSS  |  hisui の CSS   ← 差し替える
```

v0 の範囲は Badge と Card の 2 つ。振る舞いのない部品で、取り決めが成り立つかを先に確かめる。

## 1. 部品の見分け方

**すべての要素に `data-scope` と `data-part` を付ける。** Ark UI と同じ決まり。

```html
<div data-scope="card" data-part="root">
  <div data-scope="card" data-part="header">
    <h3 data-scope="card" data-part="title">…</h3>
  </div>
</div>
```

- ライブラリ名の入った属性（`data-kh` など）は使わない。入れると差し替えるときにマークアップが変わる
- 子の要素にも `data-scope` を付ける。CSS は `[data-scope="card"][data-part="title"]` のように
  要素単体で当てられ、子孫セレクタに頼らずに済む（Portal で `<body>` 直下に移っても当たる）
- 独自の部品の `data-scope` には、Ark UI にある名前を使わない（`docs/ark-components.md` で確認する）
- **root の状態で子の見た目を変えるときだけ、子の結合子を使ってよい。**
  例: `[data-scope="card"][data-divided] > [data-scope="card"][data-part="header"]`。
  root の属性を子に写すと、マークアップ層の仕事が増えるため
  root で CSS 変数を宣言し、子がそれを読む形（継承）でもよい。入れ子の部品で外側の状態が
  漏れないよう、変数は root ごとに宣言し直す
- **CSS はタグ名で当てない。** 要素は部品ごとに既定を決めるが、マークアップ層が替えてよい
  （見出しのレベルを画面に合わせる、など）

## 2. 見た目を切り替える属性

部品をまたいで同じ意味で使う軸を 3 つ決める。

| 属性 | 意味 | 値 |
|---|---|---|
| `data-tone` | 色が表す意味 | `neutral` / `accent` / `success` / `danger` / `warning` / `info` |
| `data-emphasis` | 塗り方 | `solid` / `subtle` / `outline` / `surface` / `plain` |
| `data-size` | 大きさ | `xs` / `sm` / `md` / `lg` |

この 3 つに当てはまらない、その部品だけの切り替えは、真偽の属性にする（例: `data-elevated`）。

### 値の書き方

- **指定しなかった軸は、属性ごと出さない。** 既定値をマークアップに書かない。
  何を既定にするかはデザインシステムが決める（hisui の Badge は subtle、など）
- 真偽の属性は、真なら空文字で付け、偽なら付けない
- **どの値を用意するかは、デザインシステムごとに決めてよい。** 用意していない値が来たら、
  セレクタが当たらないので既定の見た目で表示される。用意している値は各 CSS の README に書く
- **ただし tone は、既定の emphasis ですべて描き分ける。** どのデザインシステムも、
  `data-tone` の 6 つの値を、emphasis を指定しない状態で互いに見分けられる見た目にする。
  用意していない値が既定の見た目に戻ると、差し替えたときに色の意味が失われても気づけないため
- emphasis と size には、この決まりを当てない。既定の見た目に戻っても、塗り方や大きさが変わるだけで、
  色が表す意味は失われないため
- マークアップ層（React 版など）は、CSS が用意しているかどうかに関係なく、契約の値をすべて受けて属性に出す

## 3. テーマと文字組み

### ダークテーマ

**`data-theme="dark"` を付けた要素の中を dark にする。** `<html>` に付ければページ全体、
任意の要素に付ければその範囲だけが dark になる。付けない、または `data-theme="light"` なら light。

- クラス名（`.dark` など）では切り替えない。属性で当てる、という 1 章の作りにそろえる
- Tailwind の `dark:` を使う場合も、同じ属性を見るようにする
  （`@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));`）

### 文字組み

**起点の部品（ほかの部品の中にいない部品）は、書体・文字サイズ・行間を自分で持つ。**
ページの `body` の指定（reset や base）に頼らない。差し替えたときに、ページ側の CSS が
片方のデザインシステムに合わせて書かれていても、部品の見た目が崩れないようにするため。

- reset と base（ページ全体に効く CSS）は契約に含めない。入れるかどうかはページが決める
- 書体のファイルを読み込むのはページの責任。各デザインシステムは、必要な書体を README に書く

## 4. 部品ごとの取り決め

### Badge

```html
<span data-scope="badge" data-part="root" data-tone="danger" data-emphasis="solid">…</span>
```

| part | 要素 |
|---|---|
| `root` | `span` |

使う軸: `data-tone` / `data-emphasis` / `data-size`

### Card

```html
<div data-scope="card" data-part="root" data-elevated>
  <div data-scope="card" data-part="header">
    <h3 data-scope="card" data-part="title">…</h3>
    <p data-scope="card" data-part="description">…</p>
  </div>
  <div data-scope="card" data-part="body">…</div>
  <div data-scope="card" data-part="footer">…</div>
</div>
```

| part | 要素 |
|---|---|
| `root` | `div` |
| `header` | `div` |
| `title` | `h3`（見出しのレベルに合わせて替えてよい） |
| `description` | `p` |
| `body` | `div` |
| `footer` | `div` |

使う軸: `data-emphasis`（`outline` / `subtle`）/ `data-size`

その部品だけの属性:

| 属性 | 意味 |
|---|---|
| `data-elevated` | 地から浮かせる（影を付ける） |
| `data-divided` | header と footer の境界に線を引く |

## 5. 今の API からの読み替え

### kohaku

| 今 | 契約 |
|---|---|
| `data-kh="badge"` | `data-scope="badge" data-part="root"` |
| Badge `variant="neutral"` | 指定なし |
| Badge `variant="accent"` | `tone="accent" emphasis="solid"` |
| Badge `variant="danger"` など | `tone="danger"`（emphasis は既定の subtle） |
| Badge `variant="outline"` | `emphasis="outline"` |
| `data-kh="card"` / 子の `data-part` だけ | すべての要素に `data-scope="card"` |
| Card `elevated` / `divided` | そのまま |

`data-kh` は `components/part.css` の土台（`:where([data-kh], [data-scope])`）でも使っているので、
読み替えたら `[data-scope]` だけにする。

### hisui

| 今 | 契約 |
|---|---|
| Badge / Button の `variant` | `emphasis` |
| Badge / Button の `colorPalette` | `tone` |
| Card `variant="elevated"` | `elevated`（emphasis は既定） |
| Card `variant="outline"` / `"subtle"` | `emphasis="outline"` / `"subtle"` |
| Card `size` | そのまま |

## 6. まだ決めていないこと

- **v1 で足す部品。** Button、Actions（ボタンを並べる箱）、横に並べる箱（kohaku の Group / HStack）。
  Card の中にほぼ必ず入るため、これが無いと差し替えが実用にならない（差し替えの確認ページで判明）
- **契約の外の部品が中に入ったときの扱い。** kohaku の Card は footer の中の Actions（`data-kh="actions"`）を
  card.css から参照している。Actions を契約に入れるまで、差し替えるとそこだけ当たらなくなる

- **Tailwind に流すトークンの名前。** 差し替えたあとも利用側の Tailwind の指定（`bg-surface` など）が
  そのまま使えるように、共通の名前をそろえたい。今は fg / surface / border あたりが両方にある
- **Ark UI に被せる部品の扱い。** `data-scope` と `data-part` は Ark が出すので決まっているが、
  `data-tone` などの軸を Ark の部品にどう渡すか
- **この文書の置き場所。** kohaku にも hisui にも属さないので、いずれ別の場所に移す
