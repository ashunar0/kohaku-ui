# マークアップの契約（下書き）

kohaku と hisui の CSS を、同じマークアップに当てるための取り決め。
この契約を守っていれば、マークアップ（React 版・hono/jsx 版など）を書き換えずに、
読み込む CSS を差し替えるだけでデザインシステムを入れ替えられる。

```
マークアップ層   React 版 / hono/jsx 版 / …   ← 共通。この契約どおりの属性を出すだけ
                    ↓ この契約
CSS 層           kohaku の CSS  |  hisui の CSS   ← 差し替える
```

v0 は Badge と Card。v1 で Button / Actions / Stack / Icon、v2 で Alert、v3 で Alert の `list` / VisuallyHidden / Spinner、v4 で Link / Breadcrumb、v5 で Tag / DescriptionList / Timeline、v6 で Table、v7 で Input / Textarea / Field / Fieldset / Group / Affix を足した。
Field と Fieldset は id と状態を中の入力欄に配る。ほかは振る舞いを持たない部品。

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
  漏れないよう、変数は root ごとに宣言し直す。
  root でない part が状態を持つとき（Timeline の `item`）も同じ
- **契約に入っている部品どうしなら、直下の結合子で指してよい。**
  例: `[data-scope="card"][data-part="footer"] > [data-scope="actions"]`。指す相手が契約にあれば、差し替えても両方に当たる
- **Ark の部品に `asChild` で契約の部品を渡したときは、契約の部品の `data-scope` / `data-part` を残す。**
  例: `AlertDialog.Trigger asChild` の中の Button は `data-scope="button" data-part="root"` になる。
  1 つの要素に 2 組は乗らないため。暫定の決まりで、6 章の「Ark UI に被せる部品の扱い」と一緒に見直す
- **CSS はタグ名で当てない。** 要素は部品ごとに既定を決めるが、マークアップ層が替えてよい
  （見出しのレベルを画面に合わせる、など）

## 2. 見た目を切り替える属性

部品をまたいで同じ意味で使う軸を 3 つ決める。

| 属性 | 意味 | 値 |
|---|---|---|
| `data-tone` | 色が表す意味 | `neutral` / `accent` / `success` / `danger` / `warning` / `info` |
| `data-emphasis` | 塗り方 | `solid` / `subtle` / `outline` / `surface` / `ghost` / `plain` |
| `data-size` | 大きさ | `xs` / `sm` / `md` / `lg` / `xl` |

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

- 文の中に置く部品（Icon、Link など）は、文字サイズを自分で持たない。周りの文字の大きさに合わせるため。
  Link は文字を持つので、書体と行間も持たない。持つと、文の途中で字が変わり、その行だけ高くなる
- 並べるための箱（Stack、Actions、Group、AppShell）は、文字組みを持たない。自分では文字を持たず、中身の大きさは中身か周りが決めるため。
  たとえば 12px の補足の中に置いた Stack が、16px に変わらないようにする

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

### Button

```html
<button type="button" data-scope="button" data-part="root" data-tone="danger" data-emphasis="outline" data-size="sm">削除</button>
<a href="/new" data-scope="button" data-part="root">新規申請</a>
```

| part | 要素 |
|---|---|
| `root` | `button`（画面を移る操作なら `a` に替えてよい） |

使う軸: `data-tone` / `data-emphasis` / `data-size`

- 既定（属性なし）は「その画面の主な操作」のボタン。見た目はデザインシステムが決める（kohaku は青の塗り、hisui は黒の塗り）

その部品だけの属性:

| 属性 | 意味 |
|---|---|
| `data-loading` | 処理中。押しても何も起きない。マークアップ層は `aria-busy="true"` と `aria-disabled="true"` も付ける（フォーカスを残したまま押せなくする）。くるくるはマークアップに置かず、CSS が描く |
| `data-icon` | アイコンだけのボタン（正方形）。名前は `aria-label` で持つ。emphasis を指定しなければ `ghost` の見た目にする |
| `data-indicator` | 右上に点を出す（未読など）。用意しないデザインシステムは無視してよい |

押せない状態は、属性ではなく `disabled`（`button`）か `aria-disabled="true"`（`a` や、処理中でフォーカスを残したいとき）で表す。
CSS は両方に当てる。ただし処理中は押せない見た目（薄くするなど）にしない（`:disabled, [aria-disabled="true"]:not([data-loading])`）。

### Actions

ボタンを並べる行。Card の footer や Dialog の下に置く。

```html
<div data-scope="actions" data-part="root" data-align="between">
  <button data-scope="button" data-part="root" data-emphasis="ghost">キャンセル</button>
  <button data-scope="button" data-part="root">保存</button>
</div>
```

| part | 要素 |
|---|---|
| `root` | `div` |

使う軸: なし

その部品だけの属性:

| 属性 | 意味 |
|---|---|
| `data-align` | `start` / `between`。指定しなければ右寄せ（`end`） |

- Card の footer の直下に置いた Actions は、footer の幅いっぱいに伸びる（`align` を効かせるため）。
  CSS は `[data-scope="card"][data-part="footer"] > [data-scope="actions"]` で当てる（1 章の部品をまたぐ結合子）

### Stack

縦に積む・横に並べる箱。振る舞いも見た目（色・線）も持たず、間隔と揃えだけを持つ。

```html
<div data-scope="stack" data-part="root" data-direction="row" data-gap="sm" data-align="center">…</div>
```

| part | 要素 |
|---|---|
| `root` | `div` |

使う軸: なし（`data-size` は使わない。部品の大きさではなく間隔なので）

その部品だけの属性:

| 属性 | 意味 | 値 |
|---|---|---|
| `data-direction` | 並べる向き | `row`（横）。指定しなければ縦 |
| `data-gap` | 間隔 | `none` / `2xs` / `xs` / `sm` / `md` / `lg` / `xl` / `2xl` |
| `data-align` | 交差軸の揃え | `start` / `center` / `end` / `stretch` / `baseline` |
| `data-justify` | 主軸の揃え | `start` / `center` / `end` / `between` |
| `data-wrap` | 幅が足りないとき折り返す | 真偽 |

- **Stack の属性の既定値は契約が決める**（デザインシステムに任せない）。並べ方は画面の構造で、差し替えで
  変わると画面が崩れるため。既定: 縦、折り返さない、`gap` は `md`、`align` は `stretch`（縦）・`center`（横）、`justify` は `start`
- `data-gap` の名前は段の順番だけを決める。実際の長さはデザインシステムが決める（小さい順に並んでいればよい）。
  差し替えたときに、詰まり具合もそのデザインシステムのものになる

### AppShell（案）

アプリの画面全体の枠。kohaku だけが用意している（2026-12-23）。hisui にはまだ無い。

```html
<div data-scope="app-shell" data-part="root">
  <aside data-scope="app-shell" data-part="sidebar">
    <header data-scope="app-shell" data-part="header">…</header>
    <div data-scope="app-shell" data-part="body">…</div>
  </aside>
  <main data-scope="app-shell" data-part="main">…</main>
  <aside data-scope="app-shell" data-part="panel" aria-label="スレッド">…</aside>
</div>
```

| part | 要素 |
|---|---|
| `root` | `div` |
| `sidebar` / `panel` | `aside`（省いてよい） |
| `main` | `main` |
| `header` | `header`（`sidebar` / `main` / `panel` の中） |
| `body` | `div`（中でスクロールする） |

使う軸: なし

- `panel` は開いている間だけ置く。閉じていることを表す属性は持たない

### Sidebar（案）

サイドバーに置くメニュー。part の名前は hisui の Sidebar に合わせたが、マークアップはまだ同じではない。

```html
<nav data-scope="sidebar" data-part="content" data-size="sm" aria-label="チャンネル">
  <div data-scope="sidebar" data-part="group">
    <h2 data-scope="sidebar" data-part="group-label" id="g1">チャンネル</h2>
    <ul data-scope="sidebar" data-part="menu" aria-labelledby="g1">
      <li data-scope="sidebar" data-part="menu-item">
        <a data-scope="sidebar" data-part="menu-button" href="/dev" aria-current="page">
          <span data-scope="sidebar" data-part="menu-label">開発</span>
        </a>
      </li>
    </ul>
  </div>
</nav>
```

使う軸: `data-size`（`content` に付ける。kohaku は `sm`）

- 現在のページは `menu-button` の `aria-current="page"`
- 未読は `menu-button` の `data-unread`。色と太さだけでは読み上げに伝わらないので、`aria-description` も付ける
- hisui との違い: hisui には `menu`（`ul`）・`menu-label`・`data-unread`・`data-size` が無く、`menu-item` は `div`

### Icon

ボタンなどの中に差し込む svg。大きさを属性で指せるようにするために契約に入れる（CSS はタグ名で当てないため）。

```html
<button data-scope="button" data-part="root">
  <svg data-scope="icon" data-part="root" aria-hidden="true">…</svg>
  保存
</button>
```

| part | 要素 |
|---|---|
| `root` | `svg` |

使う軸: `data-size`

- 絵柄は Lucide の幾何（viewBox 24 / stroke-width 2 / round / currentColor）を前提にする
- 大きさの指定がどこにも無いときは `1em`（周りの文字の大きさ）にする
- 部品の中に置いたときの大きさは、置かれた部品の CSS が決める（Button の size に合わせる、など）
- 文の中に置く部品なので、3 章の「文字サイズを自分で持つ」は当てない

### Alert

画面の中に表示し続ける通知。

```html
<div data-scope="alert" data-part="root" data-tone="danger">
  <span data-scope="alert" data-part="icon"></span>
  <div data-scope="alert" data-part="title">支払いが確認できませんでした</div>
  <div data-scope="alert" data-part="description">3 日以内に更新されない場合、サービスが停止します。</div>
  <div data-scope="alert" data-part="actions">
    <button type="button" data-scope="button" data-part="root" data-size="sm">支払い方法を変更</button>
  </div>
</div>
```

| part | 要素 |
|---|---|
| `root` | `div` |
| `icon` | `span` |
| `title` | `div`（見出しにするなら `h2` などに替えてよい） |
| `description` | `div`（`list` も置けるように、`p` にしない） |
| `list` | `ul`（順番に意味があるなら `ol` に替えてよい） |
| `actions` | `div` |

使う軸: `data-tone` / `data-emphasis`

- `root` 以外は省いてよい。置くときは上の順番で書く
- 既定（`data-tone` なし）は `neutral` と同じ見た目にする
- 既定の塗り方はデザインシステムが決める（kohaku は中立の地でアイコンだけに色を付け、hisui は地と枠線にも色を付ける）。
  `surface` は、tone の色を薄く塗った地に、同じ色の枠線を付ける（hisui の Badge の `surface` と同じ意味）
- `title` と `description` の余白は CSS が消す。`p` や `h2` に替えたときに、ブラウザの既定の余白が出ないようにするため

**アイコン**

- `icon` の中身を空にすると、CSS が tone に合った絵柄を描く。svg を入れると、それを表示する。
  空とは、空白や改行も入れない状態のこと（`:empty` で見分けるため）
- `neutral`（tone の指定なしを含む）には絵柄を用意しなくてよい。用意しないときは、空の `icon` を表示しない
- `icon` を省いたとき、または表示しないときは、アイコンの幅を空けない
- tone を付けるなら `icon` も置く。アイコンだけに色を付けるデザインシステムでは、`icon` が無いと tone を見分けられないため
- 絵柄は飾りとして扱い、読み上げない。svg を入れるときは `aria-hidden="true"` を付ける。重要なことは文章に書く

**list**

```html
<div data-scope="alert" data-part="description">
  <ul data-scope="alert" data-part="list">
    <li><a data-scope="link" data-part="root" href="#name">姓を入力してください</a></li>
    <li><a data-scope="link" data-part="root" href="#terms">利用規約への同意が必要です</a></li>
  </ul>
</div>
```

- `description` の中に置く箇条書き。入力エラーの一覧などに使う
- 点（番号）と字下げ、ブラウザの既定の余白は CSS が消す。項目の間隔は `list` の `gap` で作る。
  中の `li` は使う側が書く中身なので、属性を付けない

**actions**

- `actions` を置く位置はデザインシステムが決める（kohaku は文の右、hisui は文の下）
- 4 章の Actions とは別のもの。位置も揃え方も Alert の CSS が決めるので、中に Actions を重ねず、ボタンを直接置く

**role**

- マークアップ層は `role` を付けない。tone からも決めない。**使う側が、場面に合わせて付ける。**
  読み上げが要るかどうかは、色の意味ではなく、あとから表示されるかどうかで決まるため

| 場面 | 付けるもの |
|---|---|
| 最初から画面にある | なし |
| 操作のあとに表示され、すぐに伝える必要がある | `role="alert"` |
| 操作のあとに表示され、急がない | `role="status"`。読み上げられないことがあるので、`role` を付けた空の要素を先に置き、その中に Alert を表示する |
| 表示と同時にフォーカスを移す（入力エラーの一覧など） | なし（フォーカスで読み上げられる。付けると二重に読まれることがある） |

- CSS は `role` を見ない

### Spinner

読み込み中を示す、くるくる回る絵。

```html
<span data-scope="spinner" data-part="root" data-size="sm" role="status">
  <span data-scope="visually-hidden" data-part="root">読み込み中</span>
</span>
```

| part | 要素 |
|---|---|
| `root` | `span` |

使う軸: `data-size`

- 絵はマークアップに置かず、CSS が描く（Button の処理中と同じ）。形・動き・色・大きさはデザインシステムが決める
- 動きを減らす設定（`prefers-reduced-motion`）でも、絵を消したり完全に止めたりしない。読み込み中だと分からなくなるため
- 文の中に置く部品なので、3 章の「文字サイズを自分で持つ」は当てない

**読み上げ**

- 読み上げる文は、中に VisuallyHidden で置く。マークアップ層の既定は「読み込み中」で、使う側が替えられるようにする。
  `aria-label` にしないのは、あとから追加されたときに読み上げられるのは中の文で、`aria-label` は読まれないことがあるため
- **マークアップ層が `role="status"` を付ける。** Alert の role は使う側が付けるが、Spinner は分ける。
  Alert は最初から画面にあるお知らせにも使うので、場面によって要る role が変わる。Spinner はいつも「処理が進んでいる」という状態を示すので、変わらない。
  使う側が `role` を渡したら、そちらにする

| 場面 | 付けるもの |
|---|---|
| Spinner だけを置く | 既定のまま |
| 隣に「読み込み中」などの文字がある、または置いた部品が読み上げる | `aria-hidden="true"`（飾りになる。中の文は省いてよい） |
| 表示されたことを確実に知らせたい | `role="status"` を付けた空の要素を先に置き、その中に表示する（Alert と同じ） |

### VisuallyHidden

画面には出さず、読み上げにだけ出す文。

```html
<th><span data-scope="visually-hidden" data-part="root">操作</span></th>
```

| part | 要素 |
|---|---|
| `root` | `span` |

使う軸: なし

- **隠し方は契約が決める**（デザインシステムに任せない）。隠れなかったり、読み上げられなくなったりすると、画面の意味が変わるため。
  読み上げに残すため、`display: none` と `visibility: hidden` は使わない。`position: absolute` にして、並びの幅や間隔に影響させない
- フォーカスできるもの（リンクやボタン）は中に置かない。フォーカスの位置が見えなくなるため
- **ほかの部品の part を隠すときは、その part に属性を重ねず、外から包む。** 1 つの要素に `data-scope` は 2 組乗らないため。
  例: 文字を出さない Switch の、Ark の Label

```html
<span data-scope="visually-hidden" data-part="root">
  <span data-scope="switch" data-part="label" aria-hidden="true">通知を受け取る</span>
</span>
```

### Link

文の中や表に置くリンク。

```html
<p>交通費は<a data-scope="link" data-part="root" href="/rules">経費精算の規程</a>に沿って申請してください。</p>
<td><button type="button" data-scope="link" data-part="root">EX-1042</button></td>
```

| part | 要素 |
|---|---|
| `root` | `a`（画面を移らない操作なら `button` に替えてよい） |

使う軸: なし

- 文の中に置く部品なので、3 章の「書体・文字サイズ・行間を自分で持つ」は当てない。太さも含めて周りに合わせる
- **色のほかにも、リンクだと分かる手がかりを付ける**（下線など）。文の中で色だけの違いにすると、色を見分けにくい人に伝わらないため。
  下線をいつも引くかどうかなど、細かい見た目はデザインシステムが決める
- `button` に替えても同じ見た目にする。ブラウザの既定の余白・枠・背景は CSS が消す
- 置かれた部品が色を替えてよい（色の付いた地に置く Alert など）
- ボタンの見た目にしたいときは、Link ではなく Button を `a` にする
- パンくずの中では使わない。Breadcrumb の `link` を使う

**ルーターのリンクを使うとき**

- マークアップ層は、`a` を自分で出す代わりに、渡された要素へ属性だけを付ける方法（`asChild`）を用意する
- 渡された部品（Next.js や React Router の `Link` など）が、受け取った `data-*` を `a` にそのまま渡すことが前提。渡さない部品では見た目が当たらない
- 同じ属性が両方にあるときは、渡された要素に書いてあるほうを使う。`data-scope` と `data-part` だけは、いつも Link のものにする（1 章）

### Breadcrumb

パンくず。

```html
<nav data-scope="breadcrumb" data-part="root" aria-label="現在の位置">
  <ol data-scope="breadcrumb" data-part="list">
    <li data-scope="breadcrumb" data-part="item"><a data-scope="breadcrumb" data-part="link" href="/">ホーム</a></li>
    <li data-scope="breadcrumb" data-part="item"><a data-scope="breadcrumb" data-part="link" href="/expenses">経費申請</a></li>
    <li data-scope="breadcrumb" data-part="item"><span data-scope="breadcrumb" data-part="current-link" aria-current="page">EX-1042</span></li>
  </ol>
</nav>
```

| part | 要素 |
|---|---|
| `root` | `nav`（名前を `aria-label` で付ける。文言はマークアップ層が決める） |
| `list` | `ol` |
| `item` | `li` |
| `link` | `a` |
| `current-link` | `span`（現在のページ。`aria-current="page"` を付け、リンクにしない） |
| `separator` | `li`（省いてよい） |

使う軸: なし

- `data-scope` は単数形の `breadcrumb`。React などで公開する部品の名前は、マークアップ層が決めてよい（kohaku は `Breadcrumbs`）
- ルーターのリンクを使うときは、Link と同じく `link` の属性だけを渡す

**区切り**

- **隣り合う `item` の間に、CSS が区切りを描く**（`item + item::before`）。マークアップには置かない。読み上げには出ず、最後の項目の後ろに付くこともない
- 区切りの絵柄を替えたいときだけ、`item` の間に `separator` を置く。中身が空なら CSS の絵柄、文字や svg を入れるとそれを表示する。
  `item` が隣り合わなくなるので、二重には出ない
- `separator` には `role="presentation"` と `aria-hidden="true"` を付ける（`ol` の直下に置けるのは `li` だけで、項目として数えさせないため）

```html
<li data-scope="breadcrumb" data-part="separator" role="presentation" aria-hidden="true">/</li>
```

**途中を省略するとき**

- 「…」の専用の part は契約に入れない。`item` の中に Button（`data-icon`）を置く

### Tag

選んだ値を示す札。絞り込みの条件などに使い、外せる。

```html
<span data-scope="tag" data-part="root">
  <span data-scope="tag" data-part="type">状態</span>
  承認待ち
  <button type="button" data-scope="tag" data-part="remove" aria-label="状態「承認待ち」を外す"></button>
</span>
```

| part | 要素 |
|---|---|
| `root` | `span` |
| `type` | `span`（値の種別。省いてよい） |
| `remove` | `button`（外すボタン。外せないときは省く） |

使う軸: なし

- **Badge とは分ける。** Badge は状態を示すだけで外せず、Tag は選んだ値を示す。どのデザインシステムも、2 つを形で見分けられるようにする。
  同じ形にすると、表の状態まで外せるように見えるため
- 入力欄の中で値を足したり消したりする部品（Ark UI の TagsInput）とも別のもの。あちらは `data-scope="tags-input"` で、part の名前も重ならない
- `remove` の絵柄は CSS が描く。中身は空にし、何を外すのかまで分かる名前を `aria-label` で付ける（「外す」だけだと、札が並んだときに区別できない）。
  文言はマークアップ層が決める

### DescriptionList

項目名と値の並び（申請の詳細など）。

```html
<dl data-scope="description-list" data-part="root">
  <div data-scope="description-list" data-part="item">
    <dt data-scope="description-list" data-part="term">部署</dt>
    <dd data-scope="description-list" data-part="details">営業部</dd>
  </div>
</dl>
```

| part | 要素 |
|---|---|
| `root` | `dl` |
| `item` | `div` |
| `term` | `dt`（項目名） |
| `details` | `dd`（値） |

使う軸: なし

- **この 4 つの要素は替えない。** `dl` の直下に置けるのは `dt` と `dd` か、それを包む `div` だけで、2 つの書き方は混ぜられない（HTML の決まり）。
  契約は、必ず `item`（`div`）で包む形にそろえる。`root` の直下に `item` 以外を置かない
- `item` の中は `term`、`details` の順に 1 つずつ。`div` をさらに重ねない
- `term` の中に見出し（`h3` など）は置けない（HTML の決まり）。`details` には何を置いてもよい
- `dd` のブラウザの既定の字下げと、`dl` の上下の余白は CSS が消す
- 項目名を値の左に置くか上に置くか、項目名の列の幅、区切りの線は、デザインシステムが決める

その部品だけの属性:

| 属性 | 付ける part | 意味 |
|---|---|---|
| `data-align` | `item` | 項目名と値の縦のそろえ方。`baseline` / `center`。指定しなければ `baseline`（項目名を、値の 1 行目の文字とそろえる） |

- `center` は、値がアイコンと名前を横に並べた 1 行のときに使う。横に並べた箱の基準線はアイコンで決まるので、`baseline` だと項目名がずれる
- 項目名を値の上に置くデザインシステムは、`data-align` を無視してよい

### Timeline

決まった順番で進む段階と、いまどこまで進んだか（承認経路など）。表示するだけで、操作は無い。

```html
<ol data-scope="timeline" data-part="root">
  <li data-scope="timeline" data-part="item" data-state="done">
    <span data-scope="timeline" data-part="indicator" aria-hidden="true"></span>
    <div data-scope="timeline" data-part="body">申請（完了）</div>
  </li>
  <li data-scope="timeline" data-part="item" data-state="current" aria-current="step">
    <span data-scope="timeline" data-part="indicator" aria-hidden="true"></span>
    <div data-scope="timeline" data-part="body">部署承認（承認待ち）</div>
  </li>
</ol>
```

| part | 要素 |
|---|---|
| `root` | `ol` |
| `item` | `li` |
| `indicator` | `span`（状態を示す丸。中身は空にし、CSS が描く） |
| `body` | `div`（何を置いてもよい） |

使う軸: なし

その部品だけの属性:

| 属性 | 付ける part | 意味 | 値 |
|---|---|---|---|
| `data-state` | `item` | 段階の状態 | `done`（完了）/ `current`（いま）/ `rejected`（差し戻し）/ `waiting`（まだ）。指定しなければ `waiting` と同じ見た目 |

- **`data-tone` は使わない。** tone は色の意味だけを表す。`data-state` は段階がどこまで進んだかを表し、色のほかに丸の形と線も決める。
  どの状態を何色にするかは、デザインシステムが決める
- **4 つの状態は、色だけでなく丸の形でも見分けられるようにする。** 色を見分けにくい人と、ハイコントラスト表示のため
- 段階をつなぐ線は CSS が描く。最後の `item` の後ろには描かない
- 入力を段階に分けて進める画面の部品（Ark UI の Steps）とは別のもの

**読み上げ**

- `indicator` には `aria-hidden="true"` を付け、読み上げない。**状態は、使う側が `body` の中に文字でも書く**（「完了」など）
- マークアップ層は、`current` の `item` に `aria-current="step"` を付ける。ほかの状態には付けない

### Table

行と列に並べたデータ。並べ替えの処理やページ送りは持たず、見た目と表の構造だけを決める。

```html
<div data-scope="table" data-part="root">
  <table data-scope="table" data-part="table" aria-label="部署別の経費">
    <thead data-scope="table" data-part="header">
      <tr data-scope="table" data-part="row">
        <th scope="col" data-scope="table" data-part="head">部署</th>
        <th scope="col" data-scope="table" data-part="head" data-numeric>金額</th>
      </tr>
    </thead>
    <tbody data-scope="table" data-part="body">
      <tr data-scope="table" data-part="row" data-selected>
        <th scope="row" data-scope="table" data-part="cell">営業部</th>
        <td data-scope="table" data-part="cell" data-numeric>¥412,300</td>
      </tr>
    </tbody>
    <tfoot data-scope="table" data-part="footer">
      <tr data-scope="table" data-part="row">
        <th scope="row" data-scope="table" data-part="cell">合計</th>
        <td data-scope="table" data-part="cell" data-numeric>¥412,300</td>
      </tr>
    </tfoot>
  </table>
</div>
```

| part | 要素 |
|---|---|
| `root` | `div`（横にはみ出したときにスクロールする箱） |
| `table` | `table` |
| `header` / `body` / `footer` | `thead` / `tbody` / `tfoot`（`footer` は省いてよい） |
| `row` | `tr` |
| `head` | `th`（列の見出し。`scope="col"` を付ける） |
| `cell` | `td`。行の見出しにするセルは `th`（`scope="row"` を付ける） |

使う軸: なし（用意してよいものは、下の「用意しなくてよいもの」）

- **表の要素は `table` から `td` まで替えない。** `div` と `role` で組むと、読み上げで行と列をたどる操作を自分で作ることになるため
- `thead` / `tbody` / `tfoot` / `tr` / `th` / `td` にも、ほかの部品と同じく属性を付ける。タグ名で当てる例外は設けない（1 章）。
  セルの中に別の表を置いても、外側の見た目が混ざらない
- 行の見出しの `th` は `cell` なので、ほかのセルと同じ見た目にする。ブラウザの既定の太字と中央揃えは CSS が消す
- マークアップ層の部品は、`className` や `aria-label` などを `root` ではなく `table` に渡す
- 部品を使わず、上の属性を自分で書いてもよい。`root` の箱を自分で持ちたいとき（仮想スクロールなど）に使う。
  仮想スクロールの余白にする `tr` には、属性を付けず `aria-hidden="true"` を付ける

その部品だけの属性:

| 属性 | 付ける part | 意味 |
|---|---|---|
| `data-numeric` | `head` / `cell` | 金額や件数。右に寄せ、数字の幅をそろえる |
| `data-align` | `head` / `cell` | 横の揃え。`start` / `center` / `end`。指定しなければ `start` |
| `data-fit` | `head` / `cell` | 列を中身の幅まで縮め、折り返さない（番号、日付、操作など） |
| `data-selected` | `body` の `row` | 選択中の行 |
| `data-empty` | `body` の `row` | 該当なしの行。中の `cell` は 1 つだけで、`colspan` で全部の列をまたぐ。hover の色を付けない |

- **この 5 つは、どのデザインシステムも用意する。** 無いと、数字の桁がそろわない、選択中の行が分からないなど、表の意味が伝わりにくくなるため
- 列の幅は契約に入れない。使う側が `head` に `style` などで指定する

**読み上げ**

- 表に名前が要るときは、`table` に `aria-label` か `aria-labelledby` を付ける。`caption` の part は設けない（どちらのデザインシステムにも今は無い）
- `data-selected` は見た目だけを変える。選択中であることは、行の中のチェックボックスが伝える（`aria-selected` は、ただの表の行には使えない）
- 操作のボタンだけの列など、見出しを画面に出さない列にも、VisuallyHidden で見出しを置く

**用意しなくてよいもの**

次は、使う画面があるデザインシステムだけが用意する。マークアップ層も、CSS が用意していなければ props を持たなくてよい（2 章の決まりの例外）。
用意するときは、この名前を使う。

| 属性・part | 付ける場所 | 意味 |
|---|---|---|
| `data-emphasis="outline"` | `root` | 全体を枠で囲む。いつも枠があるデザインシステムには要らない |
| `data-size`（`sm` / `md` / `lg`） | `root` | 行の高さと余白 |
| `data-striped` | `root` | 1 行おきに塗る |
| `data-sticky-header` | `root` | 見出しの行を固定する。高さを決めてスクロールする箱を、`root` の外側に置く |
| `data-static` | `root` | 行の hover の色を消す |
| `sort-trigger` | `head` の中の `button` | 並べ替えのボタン |

`sort-trigger` を使うとき:

```html
<th scope="col" data-scope="table" data-part="head" aria-sort="descending">
  <button type="button" data-scope="table" data-part="sort-trigger">金額</button>
</th>
```

- 並べ替えの向きは、並べ替えに使っている列の `head` だけに `aria-sort`（`ascending` / `descending`）で付ける。`data-*` では持たない
- 矢印は、CSS が `aria-sort` を見て描く。マークアップには置かない
- `data-*` は用意していなくても表が読めるが、`sort-trigger` はブラウザの既定のボタンで表示される。差し替える画面で使うなら、両方に用意する

### 入力欄の共通の決まり

Input / Textarea / Field / Fieldset と、Ark UI の入力の部品に共通する決まり。

- **Field の中の入力欄は `data-scope="field"`、単独の入力欄は `data-scope="input"` / `"textarea"`。** 名前は分けるが、見た目は同じにする。
  CSS は両方を `:is()` で並べて、1 か所で当てる
- **入力欄の状態は、標準の属性で見る。** Ark UI などが `data-invalid` や `data-disabled` を足してもよいが、CSS は頼らない。
  付けないマークアップ層があるため

| 状態 | 入力欄（`input` / `textarea` / `select`） | Field の `root` |
|---|---|---|
| エラー | `aria-invalid="true"` | `data-invalid` |
| 無効 | `disabled` | `data-disabled` |
| 読み取り専用 | `readonly`（`select` には無い） | `data-readonly` |
| 必須 | `required` | なし |
| フォーカス | `:focus-visible` など | なし |

- ラベルや補足文の見た目を状態で変えるときは、`root` の属性を見る
- 読み取り専用の見た目を変えるかどうかは、デザインシステムが決める

### Input / Textarea

Field を使わず、単独で置く入力欄（検索など）。名前は `aria-label` などで付ける。

```html
<input data-scope="input" data-part="root" aria-label="金額" data-numeric inputmode="numeric">
<textarea data-scope="textarea" data-part="root" aria-label="備考"></textarea>

<span data-scope="input" data-part="control" data-size="sm">
  <span data-scope="input" data-part="icon" aria-hidden="true"><svg>…</svg></span>
  <input data-scope="input" data-part="root" data-size="sm" type="search" aria-label="検索">
</span>
```

| `data-scope` | part | 要素 |
|---|---|---|
| `input` | `root` | `input` |
| `input` | `control` | `span`（アイコンを入れるときだけ、`root` を囲む） |
| `input` | `icon` | `span`（枠の内側の左に置く飾り） |
| `textarea` | `root` | `textarea` |

使う軸: `data-size`（`control` にも同じ値を付ける）

- **`root` は、いつも入力欄そのもの。** アイコンがあるときは `root` が一番外側ではなくなるが、アイコンの有無で入力欄の part が変わらないほうを選ぶ
- `data-numeric` は、金額や数量だけを入れる欄。右に寄せ、数字の幅をそろえる（Table と同じ名前）

### Field

ラベル、入力欄、補足文、エラー文の組。入力欄 1 つにつき 1 つ置く。

```html
<div data-scope="field" data-part="root" data-invalid>
  <label data-scope="field" data-part="label" for="amount">金額<span data-scope="field" data-part="required-indicator" aria-hidden="true">*</span></label>
  <input data-scope="field" data-part="input" id="amount" required aria-invalid="true" aria-describedby="amount-error amount-help">
  <span data-scope="field" data-part="helper-text" id="amount-help">税込みの金額</span>
  <span data-scope="field" data-part="error-text" id="amount-error" aria-live="polite">金額を入力してください</span>
</div>
```

| part | 要素 |
|---|---|
| `root` | `div` |
| `label` | `label` |
| `required-indicator` | `span`（`aria-hidden="true"`。必須のときだけ置く） |
| `input` / `textarea` | `input` / `textarea` |
| `select-control` | `div`（`select` を囲む。矢印を箱に描くデザインシステムのためのもの） |
| `select` | `select` |
| `helper-text` | `span` |
| `error-text` | `span`（エラーのときだけ置く） |

使う軸: `data-size`（`input` / `textarea` / `select` に付ける）。`data-numeric` は `input` に付ける

- **part の名前は Ark UI の Field と同じ。** `select-control` だけは Ark に無いので、マークアップ層が足す
- `label` の `for` と入力欄の `id` を結び付ける。id の形はマークアップ層が決める
- **入力欄の `aria-describedby` は、表示中のエラー文と補足文の両方を、この順で指す。** 置いていないものは指さない。
  `aria-errormessage` は使わない。対応していない読み上げソフトがあり、両方で指すと 2 回読まれうるため
- `required-indicator` の中身は `*`。見た目の文言はデザインシステムが替えてよい（kohaku は「必須」と描く）
- `label` に `data-optional` を付けると「任意」の印を出す。必須の欄には付けない
- ほかの入力の部品（PasswordInput、Select、Checkbox など）を Field の中に置くときも、`id`、状態、`aria-describedby` を同じように渡す。
  `aria-describedby` は、送信用の隠れた要素だけでなく、実際に操作する要素（Select や FileUpload ではボタン）に付ける
- RadioGroup は Field ではなく Fieldset の中に置く。問いの名前は `legend` が持つ

### Fieldset

複数の Field を 1 つの問いとして束ねる（氏名の姓と名など）。

| part | 要素 |
|---|---|
| `root` | `fieldset`（無効は `disabled`、エラーは `data-invalid`） |
| `legend` | `legend`（束ねた問い全体が必須なら `data-required`、任意なら `data-optional`。印は CSS が描く） |
| `helper-text` / `error-text` | `span`（`root` の `aria-describedby` で指す） |

- CSS は、無効を `[disabled]` で見る（`:disabled` は、無効な Fieldset の中の Fieldset にも当たる）

### Group / Affix

入力欄とボタン、入力欄と単位を、横に並べる箱。

```html
<div data-scope="group" data-part="root" data-attached>
  <input data-scope="input" data-part="root" aria-label="申請を検索">
  <button type="button" data-scope="button" data-part="root" data-emphasis="outline">検索</button>
</div>

<div data-scope="group" data-part="root">
  <input data-scope="field" data-part="input" data-numeric>
  <span data-scope="affix" data-part="root" aria-hidden="true">円</span>
</div>
```

| `data-scope` | part | 要素 |
|---|---|---|
| `group` | `root` | `div` |
| `affix` | `root` | `span`（`aria-hidden="true"`） |

使う軸: `data-size`（`group` に付けると、中の入力欄とボタンの高さがそろう）

| 属性 | 付ける part | 意味 |
|---|---|---|
| `data-attached` | `group` の `root` | 隙間なく連結し、内側の角丸を消す |

- Group は並べるための箱なので、Stack と同じく文字組みを持たない（3 章）
- Affix は入力欄の枠の外に置く。読み上げないので、単位の意味はラベルか `aria-label` に書く
- Affix を Group の part にしないのは、Group の外でも使えるようにするため

### ほかの入力の部品

Select / DatePicker / PasswordInput / FileUpload / Checkbox / RadioGroup / Switch の `data-scope` と `data-part` は、Ark UI の名前を使う。
DatePicker の範囲指定で、2 つの入力欄の間に置く「〜」は Ark に無いので、次の part を足す。

```html
<span data-scope="date-picker" data-part="range-separator" aria-hidden="true">〜</span>
```

#### 用意しなくてよいもの（入力欄まわり）

| 属性 | 付ける場所 | 意味 |
|---|---|---|
| `data-emphasis`（`outline` / `subtle`） | 入力欄 | 塗り方 |
| `data-flushed` | 入力欄 | 下線だけの形 |
| `data-label-position="side"` | Field、Fieldset の `root` か、その祖先 | ラベルを入力欄の左に置く |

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

v1 で足した部品:

| 今 | 契約 |
|---|---|
| `data-kh="button"` | `data-scope="button" data-part="root"` |
| Button `variant` なし / `"solid"` | 指定なし |
| Button `variant="outline"` | `emphasis="outline"` |
| Button `variant="ghost"` | `emphasis="ghost"` |
| Button `variant="danger"` | `tone="danger"`（emphasis は既定の solid） |
| Button `size` | そのまま |
| Button `loading` | `data-loading` + `aria-busy` + `aria-disabled` |
| IconButton | Button に `data-icon`（emphasis を指定しなければ ghost）。`label` は `aria-label` |
| IconButton `indicator` | `data-indicator` |
| `data-kh="actions"` / `align` | `data-scope="actions" data-part="root"` / そのまま |
| `data-kh="hstack"` | `data-scope="stack" data-direction="row"`。**今の既定の折り返しは `data-wrap` を付ける**（`wrap={false}` のときは付けない） |
| `data-kh="vstack"` | `data-scope="stack"`（direction なし） |
| VStack / HStack `gap={n}` | `data-gap` の名前。どの番号をどの名前にするかは kohaku が決める |
| `data-kh="icon"` | `data-scope="icon" data-part="root"` |

v2 で足した部品:

| 今 | 契約 |
|---|---|
| `data-kh="alert"` / 子の `data-part` だけ | `data-scope="alert" data-part="root"` / すべての要素に `data-scope="alert"` |
| Alert `variant="danger"` など（`data-variant`） | `tone="danger"`（`data-tone`） |
| Alert `variant="neutral"` / 指定なし | 指定なし |
| （なし） | `tone="accent"`。kohaku の CSS に色と絵柄を足す |
| Alert `tone="soft"`（`data-tone="soft"`） | `emphasis="surface"`（`data-emphasis`） |
| 空の `icon`（CSS が絵柄を描く） | そのまま。`neutral` のときは表示しない |
| `title` の `p` | `div` |
| `role` なし | そのまま |

v3 で足したもの:

| 今 | 契約 |
|---|---|
| Alert の `description` の直下の `ul` | `data-scope="alert" data-part="list"` |
| `data-kh="visually-hidden"` | `data-scope="visually-hidden" data-part="root"` |
| `data-kh="spinner"` / `size` | `data-scope="spinner" data-part="root"` / そのまま |
| Spinner の中の `svg` | 無くす（CSS が描く） |
| Toaster が読み込み中の Toast に置いていた Spinner | 無くす（Toast の CSS が同じ絵を描く） |
| Switch の Label に重ねた `data-kh="visually-hidden"` | VisuallyHidden で Label を包む |

v4 で足した部品:

| 今 | 契約 |
|---|---|
| `data-kh="link"` | `data-scope="link" data-part="root"` |
| Link `asChild` | そのまま |
| `data-kh="breadcrumbs"` / 中の `ol`・`li`・`a` | `data-scope="breadcrumb"` の `root` / `list`・`item`・`link` |
| 現在のページの `li` に付けた `aria-current` | `li` の中の `current-link` に付ける |
| `Breadcrumbs.Item` に直接書いたルーターの Link | `Breadcrumbs.Link asChild` で包む |
| 区切り（CSS が描く） | そのまま |

v5 で足した部品:

| 今 | 契約 |
|---|---|
| `data-kh="tag"` / 子の `data-part` だけ | `data-scope="tag" data-part="root"` / すべての要素に `data-scope="tag"` |
| Tag の `type` / `remove` | そのまま |
| `data-kh="description-list"` / 子の `data-part` だけ | `data-scope="description-list" data-part="root"` / すべての要素に `data-scope="description-list"` |
| DescriptionList の `item` / `term` / `details` と、`item` の `align` | そのまま |
| `data-kh="timeline"` | `data-scope="timeline" data-part="root"` |
| `data-kh="timeline-item"` | `data-scope="timeline" data-part="item"` |
| Timeline の `indicator` / `body`（`data-part` だけ） | `data-scope="timeline"` を足す |
| Timeline.Item の `state` / `aria-current` | そのまま |

v6 で足した部品:

| 今 | 契約 |
|---|---|
| `data-kh="table"` / 中の `table` | `data-scope="table"` の `root` / `table` |
| `<Table>` | `<Table.Root>` |
| 素の `thead` / `tbody` / `tfoot` / `tr` | `Table.Header` / `Table.Body` / `Table.Footer` / `Table.Row`（`header` / `body` / `footer` / `row`） |
| `<th scope="col">` | `Table.Head`（`head`）。`scope="col"` は部品が付ける |
| `<th scope="row">` | `Table.RowHeader`（`cell`）。`scope="row"` は部品が付ける |
| `td` | `Table.Cell`（`cell`） |
| `data-numeric` / `data-fit` / `data-align` | `Table.Head` などの `numeric` / `fit` / `align`。属性の名前はそのまま |
| `data-selected` / `data-empty` | `Table.Row` の `selected` / `empty`。属性の名前はそのまま |

v7 で足した部品:

| 今 | 契約 |
|---|---|
| `data-kh="input"` / `data-kh="textarea"` | `data-scope="input"` / `"textarea"` の `root` |
| `data-kh="input-icon"` / 中の `data-part="icon"` | `data-scope="input"` の `control` / `icon` |
| `data-kh="group"` / `data-kh="affix"` | `data-scope="group"` / `"affix"` の `root` |
| 素の HTML 用の `data-kh="field"` / `"label"` / `"help"` / `"error"` | `data-scope="field"` の `root` / `label` / `helper-text` / `error-text` |
| `data-kh="date-range-sep"` | `data-scope="date-picker" data-part="range-separator"` |
| CSS が見ていた入力欄の `data-invalid` | `aria-invalid="true"` |
| `Field.Input` に直接付けた `data-numeric` と `inputMode` | そのまま使える。`numeric` でもよい |
| （なし） | `Field.Input` / `Field.Textarea` / `Field.Select` の `size` |
| `Field.Select` の `select` だけ | `select-control` で囲む |
| `aria-errormessage` | 無くす。エラー文も `aria-describedby` で指す |

### hisui

| 今 | 契約 |
|---|---|
| Badge / Button の `variant` | `emphasis` |
| Badge / Button の `colorPalette` | `tone` |
| Card `variant="elevated"` | `elevated`（emphasis は既定） |
| Card `variant="outline"` / `"subtle"` | `emphasis="outline"` / `"subtle"` |
| Card `size` | そのまま |

v1 で足した部品:

| 今 | 契約 |
|---|---|
| Button / IconButton の `variant` | `emphasis`（`ghost` を含む） |
| Button / IconButton の `colorPalette` | `tone` |
| Button の既定 `variant="solid"` `colorPalette="neutral"` | 指定なし |
| IconButton | Button に `data-icon`（emphasis を指定しなければ ghost） |
| Button `loading` / `loadingText` | `data-loading` + `aria-busy` + `aria-disabled`。`loadingText` は契約に入れない（くるくるは CSS が描く） |
| Stack `direction="row"` | `data-direction="row"` |
| Stack の既定 `direction="column"` `gap="md"` | 指定なし |
| Stack `gap` / `align` / `justify` / `wrap` | `data-gap` / `data-align` / `data-justify` / `data-wrap`（`around` / `evenly` は契約に無い） |
| Stack `direction="row-reverse"` / `"column-reverse"` | 契約に無い（使っていなければ外す） |
| Button の中の svg（`className="size-4"`） | `data-scope="icon" data-part="root"` |

v2 で足した部品（「今」は hisui の手元の main、ba1318e の時点）:

| 今 | 契約 |
|---|---|
| `data-scope` / `data-part` / `tone` | そのまま |
| （なし） | `emphasis` を受けて `data-emphasis` に出す |
| `role`（`danger` と `warning` は `alert`、ほかは `status`） | 付けない。使う側が付ける |
| 空の `icon`（何も描かれず、幅だけ空く） | tone に合った絵柄を CSS が描く |
| `icon` を省く（幅が空いたまま） | 幅を空けない |

v3 で足したもの（「今」は hisui の手元の main、f76fd4b の時点）:

| 今 | 契約 |
|---|---|
| （なし。`ul` を置くと、点・字下げ・上下の余白が出る） | `data-scope="alert" data-part="list"` |
| （VisuallyHidden は無い） | `data-scope="visually-hidden" data-part="root"` を足す |
| Spinner の `role="status"` | そのまま |
| Spinner の `aria-label="Loading"` | 中に VisuallyHidden で「読み込み中」を置く |
| Spinner の大きさ（`className="size-6"` など） | `data-size` |

v4 で足した部品（「今」は hisui の手元の main、f76fd4b の時点）:

| 今 | 契約 |
|---|---|
| （Link は無い） | `data-scope="link" data-part="root"` を足す |
| Breadcrumb の `root` / `list` / `item` / `link` / `current-link` | そのまま |
| 区切りは `separator` を置いたときだけ出る | 隣り合う `item` の間にも CSS が描く。`separator` はそのまま使える |
| Breadcrumb の `ellipsis` | 契約に無い。hisui だけの part として残してよい |

v5 で足した部品（「今」は hisui の手元の main、f76fd4b の時点）:

| 今 | 契約 |
|---|---|
| （Tag は無い） | `data-scope="tag"` の `root` / `type` / `remove` を足す |
| TagsInput（`data-scope="tags-input"`） | そのまま。Tag とは別のもの |
| （DescriptionList は無い） | `data-scope="description-list"` の `root` / `item` / `term` / `details` と、`item` の `data-align` を足す |
| （Timeline は無い） | `data-scope="timeline"` の `root` / `item` / `indicator` / `body` と、`item` の `data-state` を足す |

v6 で足した部品（「今」は hisui の手元の main、f76fd4b の時点）:

| 今 | 契約 |
|---|---|
| Table の part と、`data-emphasis` / `data-size` / `data-striped` / `data-sticky-header` / `data-static` / `sort-trigger` | そのまま |
| 数字の右揃え（使う側の `className="text-right tabular-nums"`） | `data-numeric` |
| （なし） | `data-fit` / `data-align` / `data-selected` / `data-empty` を足す |
| （行の見出しは無い。`cell` を `th` にすると、太字で中央揃えになる） | `cell` の `th` も、ほかのセルと同じ見た目にする |
| Head に `scope` が付かない | `scope="col"` を付ける |

v7 で足した部品（「今」は hisui の手元の main、f76fd4b の時点）:

| 今 | 契約 |
|---|---|
| Input / Textarea / Field / Fieldset の part と状態、Field の `select-control`、`data-emphasis` / `data-size` / `data-flushed` | そのまま |
| 補足文やエラー文を置いていなくても、`aria-describedby` がその id を指す | 置いたものだけを指す |
| （なし） | `data-numeric` を足す |
| （アイコン付きの入力欄は無い） | `data-scope="input"` の `control` / `icon` を足す |
| （Group と Affix は無い） | `data-scope="group"` / `"affix"` の `root` と、`group` の `data-attached` / `data-size` を足す |
| （なし） | `label` と `legend` の `data-optional`、`legend` の `data-required` に印を描く |
| （DatePicker の範囲の区切りは無い） | `data-scope="date-picker" data-part="range-separator"` を足す |

## 6. まだ決めていないこと

- **Tailwind に流すトークンの名前。** 差し替えたあとも利用側の Tailwind の指定（`bg-surface` など）が
  そのまま使えるように、共通の名前をそろえたい。今は fg / surface / border あたりが両方にある
- **Ark UI に被せる部品の扱い。** `data-scope` と `data-part` は Ark が出すので決まっているが、
  `data-tone` などの軸を Ark の部品にどう渡すか。
  入力欄まわりは v7 で決めた（Ark の名前をそのまま使い、軸は Ark の部品に属性として足す）。Dialog や Tabs などは残っている。
  あわせて、`asChild` で契約の部品を渡したときに Ark の `data-scope` / `data-part` が消える件（1 章の暫定の決まり）。
  Ark が自分の部品を `data-part` で探す場面があると、動かなくなるおそれがある
- **この文書の置き場所。** kohaku にも hisui にも属さないので、いずれ別の場所に移す
