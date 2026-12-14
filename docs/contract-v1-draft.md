# マークアップの契約 v1 の案（Button / Actions / Stack / Group）

`docs/contract.md`（v0: Badge と Card）に足す部品の案。contract.md の 4・5 章と同じ形で書く。
決めきれないところは「決めること」に選択肢を並べ、推す案に **（推し）** を付けた。

元にしたもの:

- kohaku: `packages/react/src/button.tsx` / `layout.tsx`（Group・Actions）/ `stack.tsx`（VStack・HStack）と、それぞれの CSS
- hisui: `src/components/ui/button.tsx` / `icon-button.tsx` / `stack.tsx`（hisui-styles の worktree、2873dc9 の時点）
- kohaku の examples での使われ方（HStack / VStack 41 か所、Actions 13 か所、Group 7 か所）

`data-scope` の名前（`button` / `actions` / `stack` / `group`）は、どれも Ark UI の部品名と重ならない（`docs/ark-components.md` で確認した）。

---

## 4. 部品ごとの取り決め（足す分）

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
- emphasis に **`ghost`** を足す（下の「決めること 1」）

その部品だけの属性:

| 属性 | 意味 |
|---|---|
| `data-loading` | 処理中。押しても何も起きない。マークアップ層は `aria-busy="true"` も付ける |
| `data-icon` | アイコンだけのボタン（正方形）。名前は `aria-label` で持つ |
| `data-indicator` | 右上に点を出す（未読など）。用意しないデザインシステムは無視してよい |

押せない状態は、属性ではなく `disabled`（`button`）か `aria-disabled="true"`（`a` や、処理中でフォーカスを残したいとき）で表す。
CSS は両方に当てる（`:disabled, [aria-disabled="true"]`）。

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
  CSS は `[data-scope="card"][data-part="footer"] > [data-scope="actions"]` で当てる（下の「決めること 4」）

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
| `data-gap` | 間隔 | 下の「決めること 3」 |
| `data-align` | 交差軸の揃え | `start` / `center` / `end` / `stretch` / `baseline` |
| `data-justify` | 主軸の揃え | `start` / `center` / `end` / `between` |
| `data-wrap` | 幅が足りないとき折り返す | 真偽 |

- **Stack の属性の既定値は契約が決める**（デザインシステムに任せない）。並べ方は画面の構造で、差し替えで
  変わると画面が崩れるため。既定: 縦、折り返さない、`align` は `stretch`（縦）・`center`（横）、`justify` は `start`
- 間隔の実際の長さは、デザインシステムが決める（「決めること 3」の推し案の場合）

### Group

入力欄とボタンを横に並べて、高さをそろえる・くっつける箱（検索欄 + 実行ボタンなど）。Stack とは役割が違う。

```html
<div data-scope="group" data-part="root" data-attached>
  <input data-scope="field" data-part="input" />
  <button data-scope="button" data-part="root">検索</button>
</div>
```

| part | 要素 |
|---|---|
| `root` | `div` |

使う軸: `data-size`（中の入力欄とボタンの高さを一括で寄せる）

その部品だけの属性:

| 属性 | 意味 |
|---|---|
| `data-attached` | 隙間なく連結する（角丸は両端だけ） |

- hisui には今これに当たる部品が無い。v1 に入れるかは「決めること 5」

---

## 5. 今の API からの読み替え（足す分）

### kohaku

| 今 | 契約 |
|---|---|
| `data-kh="button"` | `data-scope="button" data-part="root"` |
| Button `variant` なし / `"solid"` | 指定なし |
| Button `variant="outline"` | `emphasis="outline"` |
| Button `variant="ghost"` | `emphasis="ghost"` |
| Button `variant="danger"` | `tone="danger"`（emphasis は既定の solid） |
| Button `size` | そのまま |
| Button `loading` | `data-loading` + `aria-busy`。今の `aria-disabled` はそのまま |
| IconButton | Button に `data-icon`。`label` は `aria-label` |
| IconButton `indicator` | `data-indicator` |
| `data-kh="actions"` / `align` | `data-scope="actions" data-part="root"` / そのまま |
| `data-kh="hstack"` | `data-scope="stack" data-direction="row"`。**今の既定の折り返しは `data-wrap` を付ける**（`wrap={false}` のときは付けない） |
| `data-kh="vstack"` | `data-scope="stack"`（direction なし） |
| VStack / HStack `gap={n}` | 「決めること 3」次第 |
| `data-kh="group"` / `size` / `attached` | `data-scope="group" data-part="root"` / そのまま |

### hisui

| 今 | 契約 |
|---|---|
| Button / IconButton の `variant` | `emphasis`（`ghost` を含む） |
| Button / IconButton の `colorPalette` | `tone` |
| Button の既定 `variant="solid"` `colorPalette="neutral"` | 指定なし |
| IconButton | Button に `data-icon`（既定の emphasis が ghost なのは、hisui の CSS が `[data-icon]` に対して決める） |
| Button `loading` / `loadingText` | `data-loading` + `aria-busy`。文言の扱いは「決めること 2」 |
| Stack `direction="row"` | `data-direction="row"` |
| Stack の既定 `direction="column"` `gap="md"` | 指定なし |
| Stack `gap` / `align` / `justify` / `wrap` | `data-gap` / `data-align` / `data-justify` / `data-wrap`（`around` / `evenly` は契約に無い） |
| Stack `direction="row-reverse"` / `"column-reverse"` | 契約に無い（使っていなければ外す） |

---

## 決めること

### 1. Button の「背景なし・hover で地が出る」をどの emphasis にするか

kohaku の ghost と hisui の ghost は同じもの。hisui の `plain` は「文字だけ・hover で下線」でリンクに近く、ghost とは別物。

- **A. emphasis の値に `ghost` を足す（推し）** — Badge では使わないが、用意する値はデザインシステムごとに決めてよい（2 章）ので、
  Badge が ghost を描かなくても困らない。両方の今の意味をそのまま残せる
- B. ghost を `plain` に寄せる — 値は増えないが、hisui の plain（下線）と ghost の 2 つが 1 つに潰れる

### 2. 処理中のくるくるをマークアップに置くか

kohaku は文字を透明にして幅を残し、中央に Spinner（`role="status"` と読み上げの文言付き）を重ねる。
hisui は Spinner と `loadingText` で文字を入れ替える（幅が変わる）。

- **A. 属性だけにして、くるくるは CSS が描く（推し）** — `data-loading` と `aria-busy="true"` だけを出し、
  くるくるは `::after` で描く。マークアップが 1 つに決まり、幅を残すかどうかもデザインシステムが決められる。
  読み上げは `aria-busy` に任せる（kohaku の「処理中」の読み上げは失う）
- B. 子に `data-part="loading"` の要素を置く — 読み上げの文言を持てる。ただし中身（Spinner）は契約の外の部品になる
- C. `loadingText` を契約に入れる — hisui のやり方。文字が替わると幅が変わり、並んだボタンが動く

### 3. Stack の間隔の値

kohaku は間隔のトークンの番号（`gap={4}` = 16px）、hisui は名前（`xs`〜`xl`、md = 16px）。
kohaku の examples では 0 / 1 / 2 / 3 / 4 / 6 / 8 を使っていて、**3（12px）が 9 か所**ある。

- **A. 名前（`none` / `xs` / `sm` / `md` / `lg` / `xl`）（推し）** — 実際の長さをデザインシステムが決めるので、
  差し替えたときに詰まり具合もそのデザインシステムのものになる（size を属性に書く 2 章の考え方と同じ）。
  ただし kohaku の 3（12px）と 5（20px）に当たる名前が無い。`sm` と `md` の間を足すか、kohaku 側で 3 を 2 か 4 に寄せる
- B. 番号（`0`〜`8`。1 = 0.25rem の何倍か）— kohaku の今の書き方のまま、hisui の名前も全部写せる（xs=1, sm=2, md=4, lg=6, xl=8）。
  ただし長さがマークアップに固定され、差し替えても間隔は変わらない

### 4. 部品をまたぐ結合子を認めるか

Card の footer の中の Actions を伸ばすには、Card の CSS が Actions を指す必要がある
（`[data-scope="card"][data-part="footer"] > [data-scope="actions"]`）。今の 1 章は「root の状態で子を変えるとき」だけ結合子を認めている。

- **A. 「契約に入っている部品どうしなら、直下の結合子で指してよい」を足す（推し）** — 指す相手が契約にあれば、差し替えても両方に当たる
- B. Card の footer 自体に Actions の役目を持たせる（footer に `data-align` を付ける）— 結合子は要らないが、
  Dialog などほかの部品の下でも同じものが要るので、Actions を部品として持つほうが筋がいい

### 5. Group を v1 に入れるか

Card の中で使うのは主に Stack と Actions。Group は入力欄と一緒に使うもので、入力欄（Ark の Field）は契約の外（6 章の「Ark UI に被せる部品の扱い」）。

- **A. v1 では入れない（推し）** — 入力欄の扱いを決めてから、入力欄と一緒に入れる
- B. v1 で入れる — kohaku の examples に 7 か所あるので、差し替えの確認ページで崩れが見える

### 6. Button のアイコンの大きさを、タグ名を使わずにどう当てるか

ボタンの中の `<svg>` の大きさは、kohaku は `[data-kh="icon"]`（Icon 部品）で、hisui は `className="size-4"` で決めている。
3 章で「タグ名で当てない」と決めたので、`[data-scope="button"] svg` は書けない。

- **A. Icon を契約に入れる（`data-scope="icon"`）（推し）** — ボタンの中で大きさを決める相手が属性で指せる
- B. 「部品の中に差し込まれる svg だけはタグ名で当ててよい」を例外として足す — Icon 部品が要らないが、例外が増える

### 7. Button の tone をいくつ描き分けるか

2 章の決まりでは、tone の 6 つを既定の emphasis で描き分ける。Button の既定は solid なので、
kohaku は success / warning / info の塗りのボタンを新しく作ることになる（今は accent と danger だけ）。

- **A. Button も 6 つ描き分ける（推し）** — 例外を作らない。kohaku には status の塗りの色（`--kh-color-success` など）がもうあるので、Button の CSS に足すだけで済む
- B. Button の tone は neutral / accent / danger の 3 つに限る — 「普通・主・壊す」で操作の色は足りる。
  ただし部品ごとに使える tone が違う、という例外が契約に入る
