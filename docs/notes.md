# 決定ログ

DESIGN.md を書くための素材置き場。判断が出るたびに追記する。
「なぜそうしたか」だけを書く。値そのものは `src/tokens.css` を見ればよい。

---

## 角丸は単一スケールで決めない

角丸の見え方は絶対値ではなく **要素の高さに対する比率** で決まる。
小さい要素ほど比率を上げないと角が立って見える。

| | 高さ | 角丸 | 比 | |
|---|---|---|---|---|
| Button md | 36px | 8px | 0.22 | ちょうど |
| Badge | 22px | 4px | 0.18 | 足りない |
| Badge | 22px | **6px** | **0.27** | ちょうど |
| Badge | 22px | 8px | 0.36 | 丸すぎる |

→ 角丸はコンポーネントごとに光学的に決める。L3 トークン（`--kh-badge-radius`）に持たせ、
   スケール外の値になってもよい。スケールはあくまで出発点。

## アイコンは同梱せず、幾何の規約だけ決める

アイコンは CSS ではなくマークアップなので、CSS だけのライブラリが抱えると
FW 非依存が崩れる。Lucide の幾何（viewBox 24 / stroke-width 2 / round / currentColor）
を基準として、サイズと位置だけ CSS が管理する。

Lucide の絵柄は 24 グリッドのうち約 20 しか使わないため、`1em` 指定では
em を丸ごと埋める和文グリフより一回り小さく見える。文字サイズより一段大きい
実寸を当てる（14px 文字 → 16px アイコン）。

## Alert の既定は中立。色を持つのはアイコンだけ

左のカラーバーと地の塗りは主張が強すぎ、画面に複数置くと全部が効かなくなる。
既定は `surface` + `border` の中立な面にして、status はアイコンの色だけで伝える。
地を塗る版は `data-tone="soft"` に隔離し、1 画面に 1 枚までとする。

## ブランド色を持たない

accent は無彩色（light = #18181a / dark = #fafafb）。
ブランド色は利用側が L2 を 3 行上書きして注入する。
意味が固定されている status（danger / warning / success / info）だけ既定値を持つ。

## 和文を基準にタイポグラフィを組む

和文は字面が大きく密度が高いので、欧文と同じ行間・字送りでは詰まって見える。
行間 1.75 / 字送り 0.02em / `font-feature-settings: "palt"` を既定とする。

また和文スタックの ink box は em より縦に大きく、中心が em 中心よりわずかに上に出る。
flex 中央揃えでアイコンと並べると約 0.036em ずれるため、`--kh-icon-optical-shift` で補正する。

## 影より先に線で区切る

flat が既定。`border` で面を分け、持ち上げる必要があるときだけ影を足す。
暗い地の上では影がほとんど見えないため、dark では影トークンを 1px の輪郭に差し替える。

## 区切り線は既定で引かない

Card の header / footer の境界線は既定では出さない。padding のリズムだけで
区画は十分に伝わる。線を足すと情報量が増えていないのに視覚的な密度だけ上がる。

本当に別物の区画を分けるときだけ `data-divided` で明示的に引く。
「影より先に線」と同じ原則の一段下 —— **線より先に余白**。

## 使えない濃さはトークンに置かない

`--kh-color-border-soft` (#f4f4f5) は白い面 (#ffffff) との差が L で 0.03 しかなく、
dark では surface と同色になって完全に不可視だった。「控えめな区切り線」のつもりが
「無い線」になっていた。

→ 廃止し、border は 2 段（`border` / `border-strong`）にした。
   **トークンは「使える値」だけを持つ。** 選べる選択肢が全部使えることが、
   選ぶ側の判断を速くする。

## focus リングは「離す」か「重ねる」かを要素ごとに決める

まず前提として、`box-shadow: 0 0 0 2px canvas, 0 0 0 4px ring` のように
**リングの隙間を地の色で塗る**方式は使わない。地の色を決め打ちすることになり、
白い Card の上に置いた瞬間に灰色の輪が浮いて「枠線がずれている」ように見える。

その上で、枠線を持つかどうかで方式が分かれる。

**枠線を持つ要素（Input / Textarea / Select）→ 枠に重ねる**

```css
border-color: var(--kh-color-ring);
box-shadow: inset 0 0 0 var(--kh-ring-inset) var(--kh-color-ring);
```

離して描くと隙間の分だけ「ずれている」と読まれる。要素自身の角丸矩形を
そのまま使えば構造上ずれようがない。inset shadow は padding box に沿うので
角も完全に同心。border 1px + inset 1px = 見た目 2px の枠。

**枠線を持たない要素（Button）→ 離して描く**

```css
outline: var(--kh-ring-width) solid var(--kh-color-ring);
outline-offset: var(--kh-ring-offset);
```

塗りつぶしの上に重ねてもリングが埋もれるため、外に出す。
`outline-offset` の隙間は透明なので地の色を決め打ちしない。

**合成済みの値をトークンにしない**

`--kh-focus-ring: 0 0 0 2px ... var(--kh-color-ring)` を `:root` で組み立てていたとき、
要素側で `--kh-color-ring` を赤に上書きしてもリングは黒のままだった。
custom property は**宣言された場所**で var() が解決されるため。
使う場所で var() を並べること。

## Ark にあるものは自作しない（Field の取りこぼし）

`data-kh="label"` / `help` / `error` を自作していたが、**Field は Ark UI のコンポーネント**
（Field.Root / Label / Input / Textarea / Select / HelperText / ErrorText / RequiredIndicator）。
kohaku のルールは「Ark にあるものは Ark の属性を狙う」なので、これは方針違反だった。

→ CSS は `[data-scope="field"][data-part="label"]` を第一に狙い、
   Ark を使わない素の HTML 用に `data-kh="label"` を併記する。
   （2026-12-16 に併記をやめた。Ark と同じ属性を書けば同じ見た目になるので、別の名前は要らない）

**新しいコンポーネントを作る前に、Ark の一覧に無いか確認する。**

## Field と Group は別物

| | 役割 | 方向 |
|---|---|---|
| Field | label + control + help/error を束ね、invalid / disabled を全 part に配る | 縦 |
| Group | コントロールを横に並べ、高さを揃える・連結する | 横 |

## コントロールの高さは 40px で統一する

Button 単体は 36px の方が締まって見えたが、40px に統一した。理由は 2 つ。

1. **フォームで必ず Input と並ぶ。** 揃っていない方が後で効いてくる
2. **日本のデザインシステムはボタンを大きめに取る傾向がある。**
   SmartHR はモバイルで「小」サイズを使わないよう明記している（操作ミスが増えるため）

サイズの段は Button と Field で完全に一致させる（36 / 40 / 44）。
密なツールバー用に Button だけ `xs`（28px）を持つ。

| | xs | sm | md（既定） | lg |
|---|---|---|---|---|
| Button | 28px | 36px | **40px** | 44px |
| Field | — | 36px | **40px** | 44px |

「Button 単体は詰まっている方が良い」という観察自体は正しい。
**一貫性がその差分より価値がある**と判断した、という記録。

サイズの既定値は要素に宣言せず `var(--kh-button-height, 2.25rem)` と fallback で持つ。
こうすると祖先から一括で寄せられる。`data-size` を明示したものは要素側が勝つ。

## 和文は「中央揃え」しても中央に来ない

和文フォントの ink box は em より縦に大きく、中心が em 中心よりわずかに**上**に出る。
ブラウザは行ボックスを中央に置くが、その中でグリフが中央に来ない。
結果、高さ固定の Input では文字が 1px 上にずれる（実測 @14px / 40px）。

これは Input に限らず、**縦中央揃えをする全ての場所**で起きる。
既に 2 箇所で補正している。

| 場所 | 補正 | 値 |
|---|---|---|
| Button 内のアイコン | `margin-bottom` | `--kh-icon-optical-shift: 0.072em` |
| Input の文字 | `padding-block` を非対称に | `--kh-field-optical-shift: 0.07em` |

高さ固定の要素では、上下 padding の**差の半分**だけ中心が動く。
差 `2 × shift` で `shift` ぶん下がる。

### 測り方

目視では判断できないので、要素だけをスクリーンショットして
ピクセルのインク位置を測る。`scripts/ink.mjs` がそれをやる。

```bash
pnpm ink .playwright-mcp/input-jp.png
```

インク行の上端・下端から中心を出し、枠の中心との差を px で返す。
**フォントを変えたら測り直す。** 補正値はフォント固有の値なので。

## focus リングは青 1px

黒 2px は「太い」と読まれた。原因は太さではなく**明度差**だった。
白地との差が黒は 0.86、青は 0.38 と半分以下になるため、同じ太さでも圧が全く違う。

さらに 1px まで落としても、非フォーカスとの差が**色相**になるので気づける。
黒 1px は明度差だけになるため見つけにくい。

```css
--kh-color-ring:  var(--kh-blue-500);
--kh-ring-inset:  0;        /* border の 1px だけ */
--kh-ring-width:  1px;      /* Button 等、離して描く場合 */
```

太さは Input（枠線 1px）と Button（離して 1px）で揃える。
片方だけ 2px だと、同じ「フォーカス」という状態なのに強さが違って見える。

青は `--kh-color-info` ではなく **L1 primitive から直接引く**。
focus は「状態」であって「意味」ではないので、info の色を変えたときに
focus が追従してはいけない。

### 未決: accent に連動させるか

`--kh-color-ring: var(--kh-color-accent)` にすると、ブランド色を注入した利用者は
focus リングも自動でブランド色になる（Chakra / Radix はこの作り）。
一方で「focus は常に青」の方が予測しやすいという利点もある。
利用側で 1 行変えれば済むので、既定は青のままにして保留。

## a11y の到達点と、意図的に見送ったもの

方針: **WCAG 2.2 AA を目標**。AAA は追わない。

### 満たしているもの

| 基準 | 内容 | 状態 |
|---|---|---|
| 2.4.7 Focus Visible (AA) | フォーカスが見えること | ✅ |
| 1.4.3 Contrast (AA) | テキスト 4.5:1 | ✅ placeholder を fg-muted に修正して達成 |
| 1.4.11 Non-text Contrast (AA) | focus リング | ✅ 青 #2b7fff は白地 3.76:1 |

focus リングは 1px だが、**色で 3:1 を超えている**ので Focus Visible としては十分。

### 意図的に見送ったもの（Known Gaps）

**1.4.11 Non-text Contrast (AA) — 枠線**

| 対象 | 現在 | 白地とのコントラスト | 必要 |
|---|---|---|---|
| input の枠線 `border-strong` | S5 `#d7d2d2` | 1.50:1 | 3:1 |
| card の枠線 `border` | S4 `#e1dcdc` | 1.36:1 | 3:1 |

3:1 を満たすには S8 `#8c8989`（3.47:1）まで濃くする必要があり、トンマナが「線が強い」方向に
大きく振れる。shadcn / Vercel / Linear も同様に満たしていない。
個人利用のため現状維持とし、**必要になった時点でトークン 1 行で切り替える**。

```css
:root {
  --kh-color-border:        var(--kh-gray-8);
  --kh-color-border-strong: var(--kh-gray-8);
}
```

**2.4.13 Focus Appearance (AAA)** — 2px 以上を求めるが 1px を採用。AAA なので追わない。
必要になったら `--kh-ring-width: 2px; --kh-ring-inset: 1px;`。

### 測り方

`scripts/` には入れていない。コントラスト比は
`(明るい方の相対輝度 + 0.05) / (暗い方 + 0.05)` で出す。

## Ark UI への CSS 適用を実機で検証した（2026-09-22）

`playground/react`（Vite + React 19 + @ark-ui/react 5.39）で確認。

### 確認できたこと

**1. part 名は推測どおりだった**

```
field  : root / label / input / helper-text / error-text / required-indicator
dialog : trigger / backdrop / positioner / content / title / description / close-trigger
select : root / label / control / trigger / value-text / indicator /
         positioner / content / item / item-text / item-indicator
```

**2. 状態は root から全 part に配られる**

`<Field.Root invalid>` だけで:

```
root       : data-invalid
label      : data-required data-invalid
input      : data-invalid aria-invalid="true" aria-errormessage="..."
error-text : aria-live="polite"（invalid のときだけ描画される）
```

kohaku 側は `[data-part="input"][data-invalid]` を書くだけでよい。
`aria-*` は一切書かなくてよい。

disabled は input には `data-disabled` ではなく **native の `disabled`** が付く。
`:disabled` で拾えばよい（root / label / helper-text には `data-disabled` が付く）。

**3. Portal を越えても CSS が当たる**

Dialog の content は `<body>` 直下に移動するが、kohaku のセレクタは
`[data-scope][data-part]` という**グローバルな属性セレクタ**なので影響を受けない。
子孫セレクタに依存していたら壊れていた。これが data 属性方式の効きどころ。

**4. Ark が面倒を見てくれる部分**

`Select.ItemIndicator` は未選択時に `hidden` 属性が付く。CSS で隠す必要はない。

### 結論

> **Ark の DOM に CSS を当てれば、FW を問わず 1 枚で効く**

という kohaku の前提は成立している。残る検証は「React 以外でも同じ DOM が出るか」で、
これは Solid の playground を立てて確かめる。

## React と Vue で DOM が一致することを実測（2026-09-22）

`playground/react`（React 19 / @ark-ui/react 5.39）と
`playground/vue`（Vue 3.5 / @ark-ui/vue 5.39）で、Field・Dialog・Select を
同じ構成で描画し、`[data-scope]` を持つ全ノードの署名を突き合わせた。

**結果: 41 ノード、構造・属性・computed style すべて一致。**

```
dialog content : backgroundColor / borderRadius / maxWidth / padding / boxShadow  完全一致
select trigger : height / borderRadius / paddingInlineStart / borderColor        完全一致
field label    : fontSize / fontWeight / color / marginBottom                    完全一致
field input    : height / padding / borderColor / fontSize                       完全一致
```

差分は 2 つだけで、どちらも CSS に影響しない。

1. **id 生成が違う**（React `_r_3_` / Vue `v-3`）。`data-ownedby` や
   `data-activedescendant` に現れるが、kohaku の CSS は id を一切見ていない
2. マークアップの書き方が違う（React は `<Portal>`、Vue は `<Teleport to="body">`。
   `defaultValue` は Vue の Field.Input が受け取らないので `value` を使う）
   → **書き方は違っても出力される DOM は同じ**

### これで確定したこと

> **kohaku の CSS は 1 枚で React でも Vue でも同じ見た目になる。**

ライブラリの前提が実測で裏付けられた。Solid / Svelte も Ark が同じ Zag の
machine を使っている以上、同じ DOM が出るはず（未検証）。

## @kohaku/react を作った（2026-09-22）

CSS が固まった 10 個について React の書き味レイヤーを用意した。
**見た目のコードは 1 行も入れない。**やることは 2 つだけ。

1. `data-*` を型付きの props にする（補完が効き、タイポが型エラーになる）
2. Ark の組み立て（Portal / Backdrop / Positioner / Control）を隠す

```tsx
// 素の Ark
<Dialog.Root>
  <Portal><Dialog.Backdrop /><Dialog.Positioner>
    <Dialog.Content>…</Dialog.Content>
  </Dialog.Positioner></Portal>
</Dialog.Root>

// @kohaku/react
<Dialog.Root>
  <Dialog.Content>…</Dialog.Content>
</Dialog.Root>
```

### 出力 DOM が変わらないことを実測

ラッパー経由で描画した Dialog（8 ノード）と Select（17 ノード）の署名が、
素の Ark で書いたものと**完全に一致**した。つまり:

- ラッパーは DOM を一切変えない → CSS は書き方に依存しない
- ラッパーを使わない FW（Vue / Solid）でも同じ CSS がそのまま効く

### 逃げ道を残す

隠した部品は `Dialog.Backdrop` / `Dialog.Positioner` / `Dialog.RawContent`、
`Select.Control` / `Select.RawTrigger` / `Select.RawContent` として再輸出してある。
Portal を使いたくない場合などに素の構造で組める。
**隠すことで選択肢を奪わない。**

### Known Gap

`exports` が `./src/index.ts` を直接指している（TSX をそのまま配っている）。
publish する前にビルド（tsup など）が必要。playground は Vite が解決するので今は動く。

## checkbox / switch / radio-group を入れた（2026-09-22）

Ark にある 3 つ。anatomy は `@zag-js/*` の `*.anatomy.mjs` から直接取った。

```
checkbox    : root / label / control / indicator      （+ group、今は未使用）
switch      : root / label / control / thumb
radio-group : root / label / item / item-text / item-control / indicator
```

`data-state` は `checked` / `unchecked`（checkbox だけ `indeterminate`）。
`data-hover` / `data-focus-visible` / `data-disabled` / `data-invalid` は全 part に配られる。

radio-group の `indicator` は「選択位置を滑らせるハイライト」で segmented control 用。
素のラジオでは使わないので CSS も持たない。

### Ark が `hidden` を付ける part に `display` を書かない

**Dialog が閉じているのに画面中央に出たまま消えない**バグが見つかった。原因は
kohaku の CSS が `[data-part="content"] { display: flex }` と書いていたこと。

`hidden` 属性そのものに要素を消す力は無い。効いているのは UA スタイルシートの
`[hidden] { display: none }` という 1 行だけ。そして CSS のカスケードは詳細度や
レイヤーより先に **origin**（どこで宣言されたか）を見る。

```
UA スタイルシート  <  利用者スタイル  <  author（kohaku の CSS）
```

つまり author の `display` 宣言は、詳細度が何であれ `@layer` の何段目であれ、
**UA の `display: none` に無条件で勝ってしまう**。Ark は `hidden` を付けるところまでが
仕事で、その先は CSS 側の責任。Ark が `display: none !important` を差し込めば防げるが、
それをやると利用側がアニメーションも位置調整もできなくなるので、付けていないのが正しい。

気づかなかったのは、閉じた content に `kh-dialog-out` が当たっていて**読み込み直後に
1 回だけ走る**から。`forwards` が無いので走り終わると opacity が 1 に戻り、出っぱなしになる。
前回の検証は「開いたときの見た目」しか測っておらず、**閉じている状態を測っていなかった**。

対処は `display` だけを `:not([hidden])` に限ること。

```css
[data-scope="dialog"][data-part="content"]:not([hidden]) { display: flex; }
```

**これは Ark を CSS で狙うライブラリの構造的な罠なので、規約として扱う。**
select の content は `display` を書いていなかったので無事だった。checkbox の
indicator は最初からこの形で書いてある。機械的に検出できるはず（lint 候補）。

### 円の中の点は「直径」ではなく「縁からの距離」で持つ

radio の白い点が中心からずれて見えた。幾何は合っていて、原因はラスタライズだった。

```
外径 18px − border 1px × 2 = 中身 16px
(16 − 7) / 2 = 4.5px        ← デバイスピクセルに乗らない
```

`place-items: center` は余白を数学的に等分するが、0.5px はどちらかに寄せるしかない。
点が小さいほど 1px の比重が大きく、7px の点では直径の 14% のズレになる。
DPR 2 では 9 デバイスpx で割り切れるためズレず、**画面によって出たり出なかったりする**。

直径ではなく inset を持てば、余白は定義上いつも整数になる。

```css
--kh-radio-dot-size: calc(
  var(--kh-radio-size, 1.125rem)
  - var(--kh-radio-border, 1px) * 2
  - var(--kh-radio-dot-inset, 4px) * 2
);
```

16 / 18 / 20 / 24 / 32px で振って、全て余白 4px ちょうどを確認した。
checkbox（余白 2px）と switch（上下 2px / 移動 12px）は元から整数だった。

### 和文の光学補正は入れない

Button のアイコンには `--kh-icon-optical-shift` を入れたので、ラベルと control の
あいだにも同じ補正が要ると思って測った。**要らなかった。**

ラベル 17 本でインク中心と control 中心のズレを測ると **−0.18px 〜 +0.60px、
中央値 +0.12px**。符号が文字列ごとに反転する（「週次の〜」−0.18、「Enterprise — 監査
ログつき」+0.60）。これはフォントの系統誤差ではなく、**その文字列にディセンダや欧文
大文字が入るかどうかの差**。固定値で補正すると特定の文字列に過剰適合する。

Button と違うのは、あちらが `line-height: 1` の箱に置いたアイコンで、こちらが
行ボックス同士の突き合わせだから。**補正が要るかどうかは毎回測って決める。**

### switch の off トラックは border-strong、つまみは影で分ける

off のトラックを濃くする案（fg-muted / 4.6:1・1.4.11 を満たす）と薄くする案
（border-strong / 1.42:1・input の枠線と同じ濃さ）を並べて、**薄い方を選んだ**。
濃いトラックは off の switch が黒く重すぎた。

薄くすると白いつまみとの差が 1.48:1 しか残らないので、つまみを分離する必要が出る。
線と影を並べて **影**を選んだ。つまみは物理的に「トラックの中で浮いている」ものなので、
kohaku で影を使ってよい数少ない場面。

`--kh-shadow-thumb` として持つ。`--kh-shadow-sm`（4%）では薄いトラックとの差を
作れないため専用に用意した。面が小さいので 30% でも重く見えない。

**dark で一度やらかした。** 最初つまみを `--kh-color-surface` にしたため、dark で
`#18181a` になって暗いトラックに沈んだ（1.69:1）。そこを `--kh-shadow-sm` が dark で
線に置き換わるのと同じ方針で「1px の明るい輪」にしたら、**つまみが縁取られて
見た目が壊れた**。輪郭のあるノブは物として見えない。

Chakra の switch recipe を見たら off のつまみは light / dark とも `bg: white` だった。
**つまみは物理的なノブなので、明るいことがそもそも常態**で、トラックとの差は色自体が
作る。`--kh-color-thumb`（light 白 / dark gray-300）として持ち直したら、dark の
off は 7.09:1、on は 17:1 になり、**dark では影に仕事をさせなくて済む**。

沈んだのは「つまみはトラックの反対側の明度」という当初の規則が間違っていたからで、
影の置き換え方の問題ではなかった。**`--kh-shadow-thumb` は dark でも影のまま**。
影を線に置き換えるのは面を持ち上げるとき（card / dialog）の作法であって、
中で動く部品には当てはまらない。

on のときはトラックが accent なのでつまみとの差が 17:1 あり、分離は要らないが、
滑る途中で影が消えると目立つので両状態とも同じ影を保つ。

### Known Gaps に追加

**1.4.11 Non-text Contrast (AA) — switch の off トラック**

| 対象 | 現在 | 地とのコントラスト | 必要 |
|---|---|---|---|
| off トラック `border-strong` | `#d4d4d6` | 1.42:1 | 3:1 |

塗りなので枠線より厳しいが、input の枠線と濃さが揃うことを優先した。
**つまみが明るいノブとして立つので、状態の判別自体はできる**
（light は影で 1.48:1 を補い、dark は色だけで 7.09:1）。
1.4.11 が本来求めているのは「コントロールの状態と境界が知覚できること」で、
塗りの濃さそのものではない。濃い方に振るなら 1 行で切り替わる。

```css
:root { --kh-switch-track-off: var(--kh-color-fg-muted); }  /* 4.6:1 */
```

### playground にテーマ切り替えを付けた

dark を目で確認する手段が無かったので、React playground の上部に sticky の
トグルを置いた。`data-theme` を `<html>` に付け外しするだけ。
地の色（`--kh-color-canvas`）はページ側の責任なので playground が指定している。
**kohaku は body に何も指定しない。**

## アイコンをどこまで kohaku が持つか（2026-09-22）

checkbox のチェックマークで「同梱しない方針」と衝突した。自己流で決める前に
**CSS-only と Web Components で 1 つずつ、実物のソースを読んだ。**

### Bootstrap が CSS に同梱している SVG（`scss/_variables.scss`・全 16 個）

チェック / 横棒 / 丸（checkbox・indeterminate・radio）、丸 ×3（switch のつまみ）、
▾（select）、▾ ×2（accordion）、‹ ›（carousel）、ハンバーガー ×2（navbar）、
×（close）、チェックと ! （バリデーション表示）。

**Bootstrap Icons（同じ組織の 2000 個のセット）からすら引いていない。**
scss に手で書いた文字列で、`viewBox 0 0 20 20` / `stroke-width 3` と、
Bootstrap Icons とも揃っていない。外部依存ゼロを優先している。

### Shoelace の `system` ライブラリ（全 18 個）

`caret` `check` `chevron-down/left/right` `copy` `eye` `eye-slash` `eyedropper`
`grip-vertical` `indeterminate` `person-fill` `play-fill` `pause-fill` `radio`
`star-fill` `x-lg` `x-circle-fill`

Bootstrap Icons を 1500 個同梱しているのに、そこから独立した system を別に持つ。
ソースのコメントいわく「利用者がアイコンライブラリをどう設定しても、解決に
失敗しても、**常に使えることを保証するため**」。

### 一致した線引き

設計が全く違う 2 つが、ほぼ同じ集合を持っていた。

> **その部品を操作するために要る図形は同梱する。
> 中身を説明するアイコンは同梱しない。**

Alert のアイコンは **Bootstrap も daisyUI も持っていない**（docs が「自分で svg を
書け」と言い、daisyUI は全例が手書き svg）。理由は後付けではなく説明がつく。
チェックマークはどのセットでもほぼ同じ形で 16px、セットが違っても気づかれない。
Alert のアイコンは 24px で目立ち、**セットごとに絵柄が明確に違う**ので、
利用側が Heroicons で揃えている所に Lucide の三角を出すとそこだけ浮く。

Shoelace が同梱できるのは 1500 個 + 差し替え API を持っているから。規模が違う。

### ただし kohaku には当てはまらなかった

上の線引きは「**誰が使うかわからないライブラリ**」の前提で成り立っている。
Alert のアイコンを同梱しない理由は「利用側が別のセットで揃えていると絵柄が割れる」
だが、**kohaku の利用者はあさひ 1 人で、アイコンは Lucide で揃える。**
割れる相手が存在しない。

なので **Alert の 4 つも同梱する**。`info` / `circle-x` / `triangle-alert` /
`circle-check` を variant ごとに割り当て、`<Alert variant="danger" title="…">`
だけでアイコンが出るようにした。`icon` を渡せば `:empty` が外れてそちらが勝つ。
neutral は「中立」なので絵柄を持たない。

**配る相手が増えたらここを見直す。** 外すのは `alert.css` の variant ごとの
`--kh-alert-glyph` を消すだけで、4 行で戻せる。

調べたこと自体は無駄ではなかった。checkbox / select の判断は同梱側で正しかったし、
「なぜ普通は同梱しないのか」を知った上で外れる方が、知らずに外れるより安全。

### kohaku の実装

`tokens.css` に `--kh-glyph-*` として data URI で持つ。絵柄は Lucide から
path だけ写す（Bootstrap は自前で座標を書いているが、kohaku は利用側が
Button / Alert に差す Lucide と線の太さ・端の丸めを揃えたいので同じ出典から取る）。

**`background-image` ではなく `mask` を使う。** Bootstrap は background-image な
ため svg に色を焼き込んでおり、その結果 dark 対応に `--bs-btn-close-filter` で
`invert()` をかけるハックを持つ羽目になっている。mask なら形だけ借りて塗りは
`currentColor` が決めるので、`--kh-color-accent-fg` を上書きすれば追従するし、
dark も 1 つの定義で済む。

使う側は `:empty` で判定する。利用側が `<svg>` を入れたらグリフは引っ込むので、
**差し替えの邪魔をしない。**

```css
[data-part="indicator"]:empty {
  background: currentColor;
  mask: var(--kh-glyph-chevron-down) center / contain no-repeat;
}
```

`item-indicator` は Ark が `hidden` を付けるので `:not([hidden])` で囲う。
**dialog の content で踏んだ罠と同じ。**

### 現状と残り

| 図形 | 状態 |
|---|---|
| check / minus | ✅ checkbox と select の item-indicator で使用 |
| radio の点 | ✅ CSS の `::after` で描画（図形なので data URI すら不要） |
| chevron-down | ✅ select。`▾` という**文字**の直打ちをやめた |
| info / circle-x / triangle-alert / circle-check | ✅ Alert の variant ごと |
| ‹ › / « » | ✅ pagination の前後・最初最後のボタン |
| × | ✅ toast の閉じるボタン |
| eye / star / grip | ⬜ password-input / rating / 並べ替えを作るとき |

React と Vue の両方で `m6 9 6 6 6-6` が出ることを実測した。
**CSS 1 枚で FW を問わず同じ図形が出る**ことの裏付けにもなっている。

## invalid を danger から切り出した（2026-09-22）

input の invalid で、枠線 (#e7000b) とエラー文言 (#9b2421) の色が揃っていなかった。
「そういう仕様か」と聞かれて調べたら、**トークンの使い方を間違えていた。**

### 塗りは反転しなくてよく、線と文字は反転が要る

danger ボタンは light / dark とも「白文字 vs 赤地 = 4.57:1」で変わらない。
**自分で地を作るのでページの地に依存しない。** だから `--kh-color-danger` は
テーマで反転しなくてよかった。

枠線とエラー文言は**ページの地の上に直接**置かれる。地が
`#fafafb` ⇄ `#09090a` と反転する以上、こちらも反転しないと沈む。
エラー文言が `danger-deep`（反転する）だったのは正しく、**枠線が塗り用の
`danger` を使っていたのが間違い**だった。

### danger-deep には相乗りできなかった

「枠線も danger-deep にすれば揃う」では済まなかった。あさひの判断は
「鮮やかな方が読みやすいので、文字を枠線に揃えたい」だったが、
`danger-deep` は **soft 地 (#ffe2dd) の上の文字も兼ねている**。

| light の候補 | canvas の上 | soft 地の上 |
|---|---|---|
| `#9b2421`（当時） | 7.55 ✓ | 6.44 ✓ |
| `#d91c0b` | 4.88 ✓ | 4.17 ✗ |
| `#e7000b` | 4.57 ✓ | 3.90 ✗ |

鮮やかにすると soft 地に近づいて落ちる。**「薄い赤地の上」と「ページの地の上」は
要求が違う。** 1 本では両立しない。

dark は逆に 1 本で足りる（`#ff6055` は canvas 6.69 / surface 5.96 / soft 5.36）。
暗い地同士なので差が開くため。

### CyberAgent (Spindle) も同じ構造だった

`caution color` が light `#d91c0b` / dark `#ff6a59` で切り替わる。
L1 の名前が `Caution Red 100` と `Caution Red **Vivid** 100` で、
**dark 用に別のランプを持っている。** kohaku の L1 / L2 と同じ構造。

暗い地の上で赤を読ませるには明度も彩度も上げる必要がある、という同じ結論に
別々に辿り着いている。実測でも light の `#e7000b` は dark canvas で 4.17:1 しか
出ず AA を落ちる。**赤は 1 つの値で両テーマを賄えない色。**

### 採用

`--kh-color-invalid` を L2 に立てた。danger の 3 段目ではなく**別の役割**として持つ。
danger =「破壊的操作・警告」、invalid =「フォームの検証状態」。

```
light  #e7000b  canvas 4.57:1
dark   #ff6055  canvas 6.69 / surface 5.96   oklch(0.70 0.20 27.3)
```

参照するのは input / checkbox / radio の枠線、invalid のリング、
error-text、required-indicator。**switch の invalid だけはトラックが「塗り」**
なので `danger` のまま残してある。この 1 箇所が線引きをよく表している。

dark の値は Spindle の `#ff6a59` に寄せた。従来の `danger-deep` の dark
(`#ff9f93`) はコントラストを取りすぎて赤さが抜け、サーモンピンクに見えていた。

| | 枠線 | 文言 | 一致 | 地とのコントラスト |
|---|---|---|---|---|
| light | `#e7000b` | `#e7000b` | ✓ | 4.57:1 |
| dark | `#ff6055` | `#ff6055` | ✓ | 6.69:1 |

danger ボタン（塗り）と soft alert の文字（dark で 7.65:1）は無傷。

## checkbox / switch / radio-group の書き味レイヤー（2026-09-22）

CSS が固まったので @kohaku/react に 3 つ足した。見た目のコードは 1 行も入れない。
隠すのは定型だけで、隠した部品は `Checkbox.Control` などで再輸出してある。

```tsx
<Checkbox defaultChecked>メールで通知を受け取る</Checkbox>
<Switch>ゲストの招待を許可する</Switch>
<RadioGroup label="プラン" defaultValue="pro">
  <RadioGroup.Item value="pro">Pro</RadioGroup.Item>
</RadioGroup>
```

`RadioGroup` だけ label を props で受ける。root の中で label と item が
並ぶ構造なので、children に混ぜると位置を間違えられる。

### Ark の React 実装は zag と違うことがある

**checkbox の Indicator は 2 つ要る。** zag の `getIndicatorProps` は
`hidden: !indeterminate && !checked` で、checked でも indeterminate でも
1 つの indicator を出す。ところが Ark の React 側がこれを上書きしている。

```tsx
// @ark-ui/react/checkbox-indicator.tsx
const isVisible = indeterminate ? checkbox.indeterminate : checkbox.checked
```

`indeterminate` prop を付けない Indicator は **indeterminate のとき隠れる**。
1 つで足りると思って書いたら横棒が出なくなった。ラッパーでは両方置いてある。

**zag の anatomy と connect を読んだだけでは足りない。** Ark の各 FW 実装が
振る舞いを足していることがある。DOM は実測で確かめる。

### 出力 DOM が素の Ark と一致することを実測

ラッパー経由の署名を取り、素の Ark で書いたときと同じ構造・同じ属性であることを
確認した（id など Ark が毎回変えるものは除外）。
CSS の当たり方も checked / unchecked / indeterminate / disabled / invalid と
`indicator` を渡した場合まで含めて変わっていない。

## Storybook に 13 個すべて落とした（2026-09-22）

`storybook/` をワークスペースに足した。renderer は `@storybook/react-vite`（v10）。
全 59 story が描画され、型エラーは 0。

テーマはツールバーから `<html data-theme>` を切り替える。地の色は decorator が
当てる（kohaku は body に触らないため）。Storybook の `backgrounds` は
kohaku 自身が canvas を持つので無効にした。二重管理になる。

### story を書いたら実バグが 2 つ出た

**1. `Input` の `size` が HTML の size 属性と衝突していた。**
`ComponentPropsWithoutRef<"input">` には `size?: number`（表示幅）が含まれる。
そこに `& { size?: FieldSize }` を交差させると `number & "sm"` = `never` になり、
**`<Input size="sm" />` が型エラーになっていた。** playground では `size` を
渡していなかったので気づいていなかった。`Omit<..., "size">` で先に落とす。

**2. `@kohaku/react` に `@types/react` が無かった。**
pnpm は厳格なので、他パッケージから型を覗けない。playground が動いていたのは
playground 側に型があったからで、パッケージ単体では型が付いていなかった。

**story は「使う側の型」を通す最初の場所**だった。playground は自分で書いた
呼び出ししか含まないが、story は props を網羅するので当たり方が違う。

### 分類

```
Base/      Button / Badge / Icon
Form/      Field / Input / Checkbox / Switch / RadioGroup / Select
Layout/    Card / Group
Feedback/  Alert
Overlay/   Dialog
```

各コンポーネントに `Default` と、状態を並べた `States`（または `Variants`）を置く。
argTypes は Controls で触れる意味のあるものだけ出す（`indicator` のような
ReactNode は `control: false`）。

### 素の HTML ギャラリーを畳んだ（2026-09-22）

`preview/index.html` と `scripts/dev.mjs` を削除した。Storybook と役割が被るため。

**「Ark 無しで CSS だけが効くか」を確かめる唯一の場所ではあった**が、
FW 非依存の裏付けは `playground/vue` が担っている（同じ CSS で React と Vue が
同じ DOM・同じ見た目になることは実測済み）。素の HTML での確認が必要になったら
そのとき作り直す。git に残っている。

CLAUDE.md の「新しいコンポーネントを作ったら必ずギャラリーに足す」も
「確定したコンポーネントは必ず Storybook に落とす」に書き換えた。

## Alert の actions は文と同じ行の右端に置く（2026-09-23）

文の下で左揃えにしていたのを、右端に移した。あさひの感覚は「ボタンは右」。

他のライブラリは 2 通りに分かれる。**「文の下で右寄せ」はどこもやっていない。**

| 置き方 | 採用 |
|---|---|
| 文の下・左揃え | Polaris / Atlassian / Primer の既定 |
| 文と同じ行の右端 | Carbon / Primer の `inline` |

右に寄せるなら、文の下ではなく**文と同じ行の右端**にする。下に置いて右寄せすると
読み終えた位置からもボタンの位置からも遠い。

### 列は数字で決め打ちしない

以前は `grid-column: 2` だった。icon が無いと Alert は 1 列なので、
**暗黙の 2 列目ができて description がそこへ流れていた**（WithActions の story で発覚）。
今は `grid-column: -2`（最後の列）で、icon の有無どちらでも同じ位置に来る。

### 見送り: 狭い幅で縦に積む

Primer は狭い画面で actions を文の下へ落とす。kohaku はまだやらない。
サイドバーのような狭い場所に actions 付きの Alert を置く場面が出たら、
container query で足す。

## Card の余白は外 16 / 区画の間 12（2026-09-23）

以前は外周も区画の間も 20px だった。本文が 1 行のカードだと中身より余白が勝ち、
縦に間延びして見えた。外 20 / 間 20、外 20 / 間 12、外 16 / 間 12 を
狭い幅（235px）と広い幅（736px）の両方で並べて、外 16 / 間 12 に決めた。
**区画の間を外周より狭くする**と、中身どうしが 1 つのまとまりに見える。

### 区画の間は root の gap で作る

以前は header / body / footer の padding で間を作っていた。そのため
**body を省くと header と footer の間が 0 になっていた**（InLayout の story で発覚）。
root に `gap` と `padding-block` を持たせ、part は `padding-inline` だけにした。

divided の線は、線の上下どちらも gap（12px）になるようにしてある。

## Badge neutral の地を色つき soft と同じ明度にする（2026-09-23）

neutral の地は `surface-muted`（L 0.967）だった。canvas と 1.05:1、白と 1.10:1 しか
差がなく、白と見分けられなかった。色つき soft は L 0.945 で白と 1.16:1 あるので、
**neutral だけ地から浮いていなかった。**

L 0.967 / 0.945 / 0.920 を並べて、0.945 に決めた。色つきの Badge と同じだけ浮く。

`surface-muted` 自体は変えずに、L2 に `--kh-color-neutral-soft` を立てた。
`surface-muted` は input や button など他でも「沈んだ面」として使っていて、
役割が違う。**Badge の地は soft の仲間**なので、soft と明度を揃える。

dark は gray-800（L 0.274）がもともと soft の明度（0.275）と揃っていたので、そのまま。

## Textarea を Input から分けた（2026-09-23）

部品としては最初から `Input` と `Textarea` の 2 つだったが、ファイルと
Storybook が一緒だった。HTML のタグも役割も別なので分けた。

名前は TextField / TextArea にしなかった。他のライブラリで TextField は
**ラベルと補足文まで含んだ部品**を指すことが多く、kohaku ではそれが Ark の `Field`。
`Field` と `TextField` が並ぶと紛らわしい。HTML のタグ名と Ark の part 名
（`input` / `textarea`）に揃える。

CSS は `input.css` に共通の枠・focus・disabled・invalid・size を残し、
複数行だけの指定を `textarea.css` に出した。共通部分まで複製すると、
focus や invalid を直すたびに 2 箇所触ることになる。

### Field.Textarea が 1 行になっていた

複数行の指定が `[data-kh="textarea"]` にしか当たっておらず、**Ark の
`Field.Textarea` は高さ 40px・resize 自由の 1 行**になっていた。
`textarea.css` では Ark の part と `data-kh` の両方に当てている。
実測で 80px / 上下 12px / resize vertical。

## ラベルのルールと、必須の印（2026-09-23）

日本語 5 つ（デジタル庁・SmartHR・Spindle・Ubie・freee）と海外 7 つ
（GOV.UK・Polaris・Carbon・Atlassian・Primer・Spectrum・M3）＋ NN/g を調べた。

### どこも同じだったので、そのまま採る

- placeholder をラベルの代わりにしない
- 必須の印はラベル文字の後ろ
- ラベルは入力欄の上が既定。左置きは作らない（認めるのは Spectrum・Polaris・DADS くらい）
- ラベルの末尾にコロンを付けない（GOV.UK・Carbon・Spectrum が明文で禁止）
- ラベルと入力欄の間は 4〜8px（kohaku は 8px）

### 必須の印は「必須」の文字バッジ、10px

**和文の 5 つはすべて「必須」という文字で書き、`*` だけのものは無かった。**
海外は `*` が多い。和文基準なので文字にした。バッジ（SmartHR・Spindle・Ubie・freee）と
「※必須」テキスト（DADS）を並べてバッジに、12 / 11 / 10px を並べて 10px に決めた。
ラベル（14px）の脇役なので、小さくてよい。

Ark の RequiredIndicator は React でも Vue でも中身に `*` を入れ、`aria-hidden` が付く。
**見た目専用なので CSS の `::before` で描き替えた。** FW を問わず同じに出る
（React / Vue とも 28.7 × 15px を実測）。文言は `--kh-field-required-text` で変える。
読み上げは input の `required` が担う。

色は invalid ではなく danger の soft / deep。**自分で地を作る塗り**だから
（「塗り」と「地の上の線・文字」の線引き）。文字と地は light 6.44 / dark 7.65。

縦位置: 箱の中心はラベルと 0.00px。インクで見るとラベル文字より 0.6px 下だが、
checkbox の −0.18〜+0.60px と同じ幅なので補正しない。

### 補足文は入力欄の下のまま

DADS と GOV.UK はラベルと入力欄の間に置くが、他の大半は下。SmartHR と Spindle は
内容で上下を使い分ける。並べて見て、下のままにした。

### 未決: 任意の印

「どちらに印を付けるか」は完全に割れていた（必須だけ / 任意だけ / 両方 / 少ない方だけ）。
今は必須だけ。任意を示したくなったら Ark の `fallback`（required でないとき描かれる）で
出せるが、fallback は data-part を持たないので CSS で狙う手段を別に考える必要がある。

## ラベルを横に置けるようにした（2026-09-23）

最初は「認めるところが少ない」と作らない判断をしたが、あさひから
「PC 前提の SaaS だと横並びもよくある」と言われて作った。調べた中でも
Spectrum（縦のスペースが限られるとき）、NN/g（非常に長いデスクトップのフォーム）、
DADS が認めている。**kohaku の用途は SaaS なので、ちょうど当てはまる。**

### 使い方は祖先に 1 つ

`data-label-position="side"` を form などの祖先か Field.Root 自身に付ける。
1 項目ずつ指定させると、フォームの中で縦と横が混ざる事故が起きる。
ラベル列の幅は `--kh-field-label-width`（既定 9rem）を祖先で上書きし、
フォーム全体で入力欄の左端を揃える。

Ark の Field.Root に向きの prop は無いので、`data-*` をそのまま流すだけで、
React 側にラッパーは足していない。

### 左寄せ

左寄せと右寄せを並べて左寄せにした。

### ラベルは入力欄の 1 行目と中心を揃える

ラベルに入力欄と同じ高さ（`--kh-field-height`）の箱を持たせ、その中で中央に置く。
textarea は箱の高さを「上下 padding + 1 行 + 枠線 2 本」にして 1 行目に合わせる。
実測で input / textarea とも中心のずれ 0.0px。

補足文とエラーは入力欄の列（2 列目）の下に出る。

### ラベル列は 9rem。バッジは次の行へ送らない（2026-09-23 追記）

最初は 8rem（128px）だったが、「氏名（カタカナ）」＋必須バッジが 131px で入らず、
**和文が 1 文字ずつに潰れ、バッジも「必」「須」と縦に並んだ。** flex の子が
両方とも縮んでいたため。

8 / 9 / 10rem を並べて 9rem（144px）にした。バッジを次の行へ送る案もあったが、
文字が入力欄の中心から 8.5px 上にずれるので却下（「次行には行ってほしくない」）。
今はバッジに `flex-shrink: 0` を付け、入りきらないときは**文字の方が折り返す**。
バッジは文字の右に元の大きさで残る。

### 見送り: 狭い幅で縦に戻す

container query で、幅が足りないときに上置きへ戻すのが筋。
狭い画面で横並びフォームを使う場面が出たら足す。

## Fieldset を入れた（2026-09-23）

氏名を「姓」「名」の 2 欄にしたいという話から。

### 1 つの Field に入力欄を 2 つ入れない

Ark の Field は中の入力欄すべてに**同じ id** を振る（`use-field.js` で確認）。
2 つ入れると id が重複し、ラベルのクリックも読み上げも壊れる。
姓・名は Field を 2 つ作り、Fieldset で「氏名」として束ねる。横に並べるのは Group。

### 姓・名の小ラベルは入力欄の上

小ラベルを上 / 横 を、縦並び・横並びのフォームの両方で並べて、上に決めた。
横に置くと、横並びフォームの中で入力欄が 79px まで細る。
小ラベルは legend より一段下げる（text-sm / 400 / fg-muted）。

### 横並びフォームの中の Fieldset

legend を左の列に立て、中の Field は横にしない（`field.css` の横並びの
セレクタに `:not([data-scope="fieldset"] *)` を足した）。

**描画上の legend は fieldset の枠に特別扱いで置かれ、grid に参加しない。**
`float: left` を付けると普通の子に戻り、grid に載る。legend は小ラベルの高さ分
下げて、姓・名の入力欄と中心を揃えている（実測 0.0px）。

### Ark の Fieldset がやらないこと

- **invalid は中の Field に伝わらない。** 赤くしたい Field に invalid を付ける
- **disabled は中の入力欄まで効く**（素の fieldset の disabled）が、中の Field は
  それを知らないので、ラベルを薄くするのは fieldset.css が持つ

### story は国内のよくあるフォームを再現する

氏名は姓・名に見える小ラベルを付けず、placeholder（「姓」「名」「セイ」「メイ」）で
示す。住所は「郵便番号・都道府県・市区町村 / 町名・番地 / 建物名・部屋番号」の 3 行。

「placeholder をラベルの代わりにしない」はどこも一致した原則だが、姓・名の欄は
legend（氏名）が問いを示していて、placeholder は「どちらの欄か」を補うだけ。
**入力すると消えるので、読み上げ用の名前は `aria-label` で別に持たせる。**
国内のフォームで最も見慣れた形なので、story はこれに合わせた（あさひの判断）。

行を分けるときは Group を縦に重ねる。行の間は `fieldset.css` が 12px 空ける。

### 必須バッジは「問い全体」か「項目ごと」か

氏名は「氏名」の legend に 1 つ、住所は郵便番号・都道府県など中のラベルごとに付ける
（あさひの判断）。氏名は姓・名の片方だけ必須ということが無く、住所は建物名だけ任意になる。

Field.RequiredIndicator は Field の外では動かない（Ark の field context は
strict: false で、外では `undefined.required` を読んで落ちる）。legend は
**`<Fieldset.Legend data-required>` を付けると CSS がバッジを描く。**
見た目は field.css の `::before` と同じ宣言を共有している（10px / 高さ 15px / 文字から 8px）。
読み上げ用には中の Field それぞれに required を付ける。

## 年齢・生年月日・数値の入力と Affix（2026-09-23）

日本語 5 つ（DADS・SmartHR・Spindle・Ubie・freee）と海外 6 つ
（GOV.UK・Polaris・Carbon・Atlassian・Primer・Spectrum）＋ NN/g・Ark を調べた。

### どこも同じだったので、そのまま採る

- **生年月日にカレンダーを使わない。** DADS「カレンダーボタンを置くべきではありません」。
  カレンダーは近い日付向け（NN/g「1 年以内」）
- **年齢に＋－ボタン（NumberInput）を使わない。** NN/g が age / date of birth を名指し。
  NumberInput は人数・数量のように小さく増減する値向け
- 欄の幅は桁数に合わせ、年を月・日より広くする（DADS 72 / 56px をそのまま採用）
- 3 欄の間でフォーカスを自動で移さない（DADS・Spindle・GOV.UK）
- 年は西暦で持つ。和暦は添えるだけ

### `type="number"` は使わない

`inputMode="numeric"` の普通の入力欄にする。Ubie（E 表記を受け入れる）・GOV.UK
（ホイールで値が変わる、音声入力で入らない）・Spectrum・DADS が同じ。
Ark の NumberInput も中身は text + `role="spinbutton"`。Polaris・Carbon・Primer は
使うので割れてはいるが、使う側も SmartHR のようにホイールを殺す処理を足している。

### 生年月日は年・月・日の 3 欄。セレクトにしない

DADS・Ubie・GOV.UK が 3 つの入力欄。セレクト 3 つ（freee）は DADS と NN/g が
退けている（何十年も遡るのに選択肢が長すぎる、a11y 上の問題）。
あさひの判断も「欄は分けたい」。

### 単位は枠の外（Affix）

「年」「歳」を枠の内側に置く（SmartHR・Polaris・Primer）か外（GOV.UK・Ubie・freee）かは
割れていた。あさひの判断で**外**。`<Affix>` を Group の中で入力欄の隣に置く。

- 読み上げには出さない（`aria-hidden`）。GOV.UK「Do not rely on prefixes or suffixes alone」。
  意味は入力欄のラベルか `aria-label`（年・月・日）で持たせる
- 入力欄と同じ高さの箱の中で中央に置き、入力欄と同じ光学補正（`--kh-field-optical-shift`）を
  入れる。Group は Field を含むと上揃えになるので、エラーで Field が伸びても単位は動かない。
  インクの中心は入力欄の数字と sm −0.13 / md 0.00 / lg 0.00px
- 単位は前の欄に寄せる。欄 → 単位は 8px、単位 → 次の欄は 16px（Ubie と同じ考え方）
- 文字の大きさは Group の size（`--kh-field-font-size`）に従う

## 2026-10-31 レイヤーと reset — 既存プロダクトに後から入れる

会社の既存 Vue（自前 reset + グローバル SCSS）と、Tailwind ありの新規 React の両方に
入れる前提で見直した。どれも「新しい CSS を既存のページに後から入れる」ときに起きる問題で、
kohaku 特有ではない。

### `utilities` をレイヤー宣言から外した

層の並びは**最初に名前が出た順**で決まる。Tailwind v4 は先頭で
`@layer theme, base, components, utilities;` を宣言するので、その後に kohaku を読むと
`utilities` は登録済みで、kohaku はその後ろに並ぶ。結果、kohaku が utility に勝って
`class="h-12"` が効かなかった（実測 40px、期待 48px）。

他人の層の名前を kohaku が宣言しても、並びは読み込み順に負けるので意味がない。外して、
Tailwind と併用するときは利用側が `@import "@kohaku/styles" layer(components)` で
読み込む形にした（実測 48px）。

### 既存のグローバル CSS は層に閉じ込めてもらう

レイヤーの外の CSS は全レイヤーに勝つ。「利用側が必ず勝つ」の裏返しで、既存アプリの
`.legacy button { height: 20px }` が kohaku の Button を壊した（実測 20px・角丸 0）。
既存 CSS を `@layer legacy` に入れて kohaku より手前に並べれば壊れない（実測 40px）。
dart-sass なら `@include meta.load-css()` を `@layer` で包むだけで済む。

### 部品は reset に頼らない（`components/base.css`）

既存プロダクトに kohaku の reset を入れると、kohaku と関係ない画面まで行間（1.75）や
フォントが変わる。だから既存側では reset を入れない。そのとき部品が崩れないよう、
部品が reset から受け取っていたもの（box-sizing、文字組み）を部品自身に持たせた。

- 全部 `:where()` で詳細度 0。各部品の CSS が必ず勝つ
- 内側の部品は `font: inherit` などを明示する。button / input はブラウザ既定で継承が切れ、
  既存 CSS の `* { font-family }` は継承より強いため
- 起点の部品（kohaku の部品の中にいないもの）で kohaku の文字組みを始める。
  Portal で body 直下に飛んだ部品もここに当たる
- **文字色は持たない。** 地の色と同じくページ側の責任。持たせると、周りの文字色を
  受け継いでいた部品（Checkbox のラベルなど）が黒くなった

意地悪な既存 CSS（`* { font-family: serif; box-sizing: content-box }`、
`button, input { font-size: 13px }`）の下でも、部品の値は reset ありと全部一致した。
base.css が無いと Button と Input が 4px 膨らみ、Input は明朝になる。

副作用で、Alert の字送りが 0.32px → 0.28px になった。`0.02em` を body（16px）で計算した
値を受け継いでいたのが、Alert 自身の 14px で計算されるようになったため。こちらが正しい。

既存プロダクト用に reset 抜きの入口 `@kohaku/styles/components` を足した。既存の reset を
消して kohaku の reset に替えればいい、とはならない。既存の reset（Meyer 系：余白 0・リストの点を消す）と
kohaku の reset（行間・フォント）はやることが違い、古い画面の scoped CSS は既存の reset を前提にしている。
入れ替えは画面単位で進むので、その間は既存の reset のまま部品だけ入れる。全部終わったら切り替える。

### reset.css を本来の意味に戻し、base.css を分けた

それまでの `reset.css` は、ブラウザ既定を消すものではなく、body に kohaku の文字組みを
**足す**もの（一般には base と呼ぶ）だった。ブラウザ既定を消していたのは box-sizing と
フォーム部品のフォント継承だけ。名前と中身がずれていたので分けた。

- `reset.css` = 消すだけ。値は足さない
- `base.css` = kohaku の文字組みと地の色を body に広げる

トークン（`tokens.css`）と base を同じファイルにしないのは、トークンは既存プロダクトにも
必ず読ませるから。変数の宣言は画面を変えないが、`body { line-height }` は変える。

reset は「困るものだけ消す」流派にした。部品は見た目を全部自分で持つので、見出しの大きさまで
消す流派（Meyer・destyle）にする理由がない。Tailwind の preflight とも重なりが少ない方がいい。
Tailwind v4 preflight / Josh Comeau / Andy Bell / kiso.css を読み、複数が揃って消しているものを採った。

- 採った: box-sizing、余白（body・見出し・p・リストなど）、リストの点とインデント、リンクの色、
  画像を block + 親幅まで、フォーム部品のフォント継承、fieldset の枠と余白、placeholder の薄さ、
  表の border-collapse、iOS の文字サイズ自動調整
- リストの点は `list-style-type: ""` で消す。`none` だと Safari がリストとして読み上げなくなる（kiso と同じ）
- 採らなかった: 見出しの大きさ・太さ（preflight だけが消す）、リンクの下線（Andy Bell・kiso は残すか
  リンクだけ戻す。リンクだと分かることを優先）、ボタンの背景・角丸（部品が持つ）
- 全部 `:where()` で詳細度 0。疑似要素は `:where()` に入れられないので外に出した

playground・Storybook は余白をインライン指定しているので、入れ替えても見た目の差分は 0 だった。

## 2026-10-31 Tabs

### 下線（line）にした。箱（contained）にしない

調べたら 2 系統に分かれていた。下線は SmartHR・Primer・Carbon の line、箱は DADS
（クリアフォルダのインデックス）・Carbon の contained。playground に並べて、あさひの判断で line。

- 業務 SaaS では line が主流
- 「影より先に線、線より先に余白」の順に合う。contained は線が多く、Card の中に置くと箱が二重になる。
  Carbon も「モーダルのような部品の中では line」としている
- 同じものの状態の切り替え・絞り込みには Tabs を使わない（SmartHR・Primer は Segmented Control に分けている。
  DADS も絞り込みはフォーム部品で、としている）

### 選択中の印は trigger 自身の下線。Ark の indicator は使わない

indicator は JS が位置（`--left` / `--width`）を計算するので、Ark を使わない素の HTML では出ない。
trigger の `border-bottom` なら CSS だけで済む。動く下線のアニメーションは捨てた。

### list の線は border ではなく背景で描く

入りきらないときは横にスクロールさせたい（Carbon・SmartHR と同じ。折り返さない）。
`overflow-x: auto` は border の手前で切り取るので、list の border に trigger の下線を
重ねると、重ねた 1px が消えた（実測: 下端 1px が list 側になっていた）。
list の線を `linear-gradient` の背景で内側に描き、trigger は重ねずに並べると、下線 2px が全部見える。

### 上にも透明な 2px の線を置く

下線の分だけ内容の箱が上に寄り、文字が 1px 上にずれる。`border-block` で上下に同じ太さを置いた。
同じ文字（「あとで」）で ghost Button と比べて、インク中心のずれは両方 0.00px。

### 高さは 40px（Button・Input の md と同じ）

Carbon の line も Medium 40px。サイズの段は作っていない（YAGNI）。L3 の `--kh-tabs-height` で寄せられる。

## 2026-10-31 Tooltip

### 白地に線だけ。影なし・矢印なし

反転（黒地。Primer・Carbon・shadcn）と白地（SmartHR）を並べて、あさひの判断で白地。
最初は白地に `--kh-shadow-md` を付けたが「ぼんやりして気持ち悪い」。12px のぼかしが輪郭を
ぼかしていた。線だけ / 線＋`--kh-shadow-sm` を並べて、線だけにした。

- 影より先に線、の順にも合う
- dark では `--kh-shadow-sm` が外側の 1px の線になり、枠線と二重になる
- dark は地（gray-950）の上に一段明るい面（gray-900）と線（gray-800）で分かれる

矢印は付けていない（Primer も無し）。

### interactive の既定を true にした（`@kohaku/react` だけ）

Ark の既定（false）は positioner に `pointer-events: none` を付け、Tooltip の上にポインタを
移すと閉じる。WCAG 1.4.13（ホバーで出た内容の上に移れる）を満たさない。kohaku は AA が目標なので
Root の既定を変えた。Ark を直接使う場合（Vue など）は自分で `interactive` を付ける。
Esc で閉じることは Ark がやる（実測）。

### 和文の光学補正を padding で入れた

行間 1.5 で組むと、同じ文字（「あとで」）でインクの中心が -1.5px 上に出た（13px）。
上の padding を `--kh-tooltip-optical-shift`（0.115em）足して下を同じだけ引き、高さを変えずに下げた。
補正後 -0.5px。Tooltip の高さが 29.5px で中央が画素の境目に来るので、これ以上は 1px 単位の丸めの範囲。

### z-index は content に書く（Select の不具合も直した）

Ark は content の computed z-index を読んで、positioner のインライン style
（`z-index: var(--z-index)`）に写す。positioner に書いた z-index はインラインに負けて `auto` になっていた。
Select も同じで、選択肢が sticky なヘッダー（z-index 10）の下に潜る状態だった。両方 content に移した。

## 2026-10-31 Popover

### Select の選択肢と同じ面（線＋shadow-lg）

線だけ（Tooltip と同じ）と並べて、こちらにした。Tooltip は読むだけの面なので線で足りるが、
Popover と Select は下の画面に重なったまま操作する面で、浮いていることが分かった方が迷わない
（「影は浮いていることを示すときだけ」の場面）。あさひの判断は「今は見た目より動くこと」。
影のぼかし（32px）が強すぎる件は、Select・Dialog と合わせて後で見直す余地がある。

閉じるボタンは付けていない。Esc と外のクリックで閉じる（Ark の既定）。
React / Vue とも、開く・中のチェックボックス・Esc・外クリック・フォーカスが trigger に戻る、を実測した。

## 2026-10-31 Collapsible

trigger は素のテキストボタン（枠なし）、indicator は Select と同じシェブロン（空なら kohaku が描く）。
開閉は Ark が content に入れる `--height` を keyframes で使う。`prefers-reduced-motion` では止める。
React / Vue とも、クリック・Space・Enter での開閉、`aria-expanded`、閉じたときの `hidden` を実測した。
開閉できる Card は Card の中に Collapsible を置けば組める。専用の部品は作っていない（YAGNI）。

## 2026-10-31 Progress

線形だけ。track は `--kh-color-neutral-soft`、range は accent、高さ 6px・角丸 full。
値が無いときは短い帯が流れる。`prefers-reduced-motion` では帯を全幅に薄く敷いて止める。

### progressbar の名前を label に結び付ける（`@kohaku/react`）

Ark は `role="progressbar"` を Track に付け、`aria-label` を値の文字列（"40%"）にする。
読み上げが「40%、プログレスバー」になり、何の進み具合か分からない。ラッパーで Track に
`aria-labelledby` を付けて label を指すようにした。label が無いときは Root の `aria-label` を Track に移す。
Ark を直接使う場合（Vue）は自分で付ける（playground/vue に書き方がある）。

## 2026-10-31 Vue での確認をやり直した

Tabs〜Collapsible で「React / Vue で一致」と書いたが、止めたつもりの開発サーバーが残っていて
5175 番で React の playground が動いており、Vue を測れていなかった（ページのタイトルで気づいた）。
サーバーを止めて本物の Vue で 5 つとも測り直し、動作・見た目の値が一致することを確認した。
再発しないよう、playground の dev に `--strictPort` を付けた（番号が埋まっていたらずれずに止まる）。

## 2026-10-31 Pagination

項目は ghost の Button、現在のページは solid の Button と同じ塗り。36px の正方形（Button の sm と同じ段）で、
桁が増えたら横に伸びる。端の前後ボタンは消さずに薄くする。消すと押す位置がずれるため。

矢印は前後ボタンが空のときに CSS が描く（`--kh-glyph-chevron-*`）。省略の「…」も空のときに
`content: "…" / ""` で描き、読み上げからは外す。どちらも Vue で何も書かずに出る。

### ラベルを日本語にする（`@kohaku/react`）

Ark の既定は "next page" / "page 3" のような英語で、読み上げがそのまま英語になる。ラッパーで
`translations` の既定を日本語にした。Ark を直接使う場合（Vue）は自分で渡す（playground/vue に書き方がある）。
Progress の aria-labelledby と同じく、Vue 版の書き味レイヤーを考えるときの材料。

### `type="link"` は `<a>` にする

Ark は `type="link"` でも既定で `<button>` に href を付けるだけなので、ラッパーで `asChild` の `<a>` にした。
端のボタンは href が外れ、フォーカスも当たらなくなる（実測）。

## 2026-10-31 Toast

面は Popover と同じ（白地＋線＋影）。画面に重なって浮くので影を使う。種類のアイコンは Alert と同じ
絵柄と色。Toast には icon の part が無いので root の `::before` に描く。**info は Ark の既定の種類**なので、
Alert の neutral と同じくアイコンを持たない（付けると普通の通知すべてに「i」が付く）。
loading は線の輪を回す（Spinner を作るときに揃える）。

位置・重なり・積み上げは Ark が root に入れる `--x` / `--y` / `--scale` などを使う（Ark の推奨 CSS のまま）。

### 列の間は gap ではなく margin で作る

列は icon / 文 / action / 閉じる。アイコンや action が無いときも列は残るので、`column-gap` だと
幅 0 の列の分だけ文が右に 12px ずれた（実測）。各要素の margin で間を作るようにした。

### 名前を日本語にする（`@kohaku/react`）

Ark の既定は group が "Notifications, bottom-end (altKey+T)"、閉じるボタンが "Dismiss notification"。
`<Toaster>` で「通知」「通知を閉じる」にした。閉じるボタンの名前は toast ごとの `translations` でしか
変えられないので、要素に `aria-label` を直接渡して上書きしている。Vue は自分で書く（playground/vue）。

## 2026-10-31 File Upload

ドロップ領域は破線の枠（「ここに置ける」の慣習）。ファイルを持ってきている間は実線の濃い線と薄い地にして
「受け取れる」を示す。label は Field の label と同じ見た目（field.css に並べた）。一覧の各行は
Toast と同じ列の作り方（無い列で文がずれないよう margin で間を作る）、削除ボタンも Toast の閉じると同じ。

### ドロップ領域をボタンにしない（`@kohaku/react`）

Ark の dropzone は既定で `role="button"` と `tabindex="0"` を持ち、領域ごとクリックで選択画面が開く。
その中に「ファイルを選択」ボタンを置くと**操作できる要素の入れ子**になり、読み上げで中のボタンに
届かない（axe の nested-interactive）。dropzone に `disableClick` と `role="group"` を付け、
ドロップを受けるだけにした。選ぶ操作はボタンに一本化。押せる見た目（cursor・hover）は
`[role="button"]` のときだけ付くので、Ark の既定のまま使う人にも矛盾しない。

### 却下されたファイルを黙って消さない

`maxFileSize` や `accept` に合わないファイルは Ark の `rejectedFiles` に入るだけで、何もしないと
消えたように見える。一覧に invalid の色で並べ、理由を日本語で出す（`formatError` で差し替えられる）。

### 大きさの表記

Ark は Intl の単位で "70 byte" / "2.05 kB" と出す。`ja-JP` でも "byte" のまま。Windows の
エクスプローラーと同じ 1024 区切り・KB / MB にした（業務の利用者がいちばん見慣れている）。

### ドロップは手で確かめる

合成イベントのドロップではファイルが入らない（ブラウザが合成ファイルからエントリを読めない）。
ドロップはあさひが手で確認した。ドラッグ中の見た目（`data-dragging`）は実測。
Playwright の MCP はファイル選択画面を横取りするので、そのブラウザでは「ファイルを選択」が
反応しないように見える（`browser_file_upload` で処理するまで止まっている）。

## 2026-10-31 @kohaku/vue を作った

会社の既存 Vue に入れるため。これまで Vue は Ark を直接使っていて、`@kohaku/react` が足している
a11y の既定（Tooltip の interactive、Progress の aria-labelledby、FileUpload の入れ子回避）と
日本語の文言（Pagination / Toast / FileUpload）を毎回自分で書く必要があった。
上の各項目にある「Vue は自分で書く（playground/vue）」は、ここで `@kohaku/vue` に置き換わった。

### 形

`@kohaku/react` と同じ名前・同じ組み立て（`Dialog.Content` は Teleport / Backdrop / Positioner を隠す、など）。
SFC で書き、kohaku が足す props だけを宣言する。残りは Vue の attrs のフォールスルーで Ark に流れる
（React の `{...props}` に当たる）。ReactNode を受けていた props（label / title / icon など）は
文字列の props と同名の slot の両方で受ける。

### Vue で踏んだもの

- **`<Checkbox default-checked>` が効かない。** Ark Vue の checked は `boolean | "indeterminate"` なので、
  値を書かない属性（`""`）が true に変換されない。ラッパーで `[Boolean, String]` として宣言し直した。
  素の Ark Vue でも同じことが起きる
- **その結果 `v-model:checked` が届かなくなった。** Vue は、自分が props として宣言した名前の
  `onUpdate:*` を下へ流さない（宣言した側が v-model を扱うとみなす）。`update:checked` を受けて emit し直した
- **Progress の track の `aria-label`。** Vue は `undefined` を明示すると Ark が付けた属性ごと消す。
  React と同じ DOM にするため、渡す属性そのものを分けた
- **vue-tsc は TypeScript 7 で動かない**（TS 5 系の内部 API を使う）。`@kohaku/vue` と playground/vue だけ TS 5.9

### 一致の確かめ方

playground/vue を React の playground と同じ内容にして、画面の全要素（265 個）の
タグ・data-*・role・aria-*・文字・大きさを突き合わせた。違いは見出しの文言（Portal → Teleport）だけ。
動き（ページ送り・開閉・キー操作・Tooltip の上に移っても閉じない・Toast の action と閉じる・
ファイルの選択と削除）も同じ操作を流して一致。`v-model` は Checkbox / Switch / RadioGroup /
Pagination / Input で両方向を確かめた（Vue だけの欄を playground の末尾に置いてある）。

## 2026-10-31 Pagination / Toast / File Upload を dark で測った

崩れは無し。文字は light / dark とも 4.5:1 以上（最小は light の Pagination の番号 4.6:1）。
3:1 を下回ったものは、どれも既存の判断の範囲にあるので直していない。

| 対象 | light / dark | 扱い |
|---|---|---|
| Pagination の端の前後ボタン（薄くしたもの） | 1.94 / 2.65 | 押せない部品は 1.4.11 の対象外 |
| ドロップ領域の破線 `border-strong` | 1.48 / 1.69 | input の枠線と同じ Known Gap。`--kh-color-border-strong` の 1 行で一緒に切り替わる |
| Toast の枠線 `border` | 1.22 / 1.33 | card・popover と同じ Known Gap。浮く面は影でも分かれる |
| Toast の warning アイコン | 2.14 / 8.27 | 意味は見出しの文字が持ち、アイコンは補助（1.4.11 は理解に必要な図形が対象）。Alert の warning と同じ |

## 2026-11-11 実アプリを置く場所を作った（examples/saas）

会社への導入が走り出したので、ここからは自分のプロダクトとして見た目を詰める段階に入った。
ただ「16px が良いか」は机の上では決まらない。公開されている DS の決め方を調べたら、
GOV.UK は部品を 1 つ足すのに「複数のチームで役に立つ証拠（動いているサービスのスクショやリンク）」を
要求していて、月 1 の working group が判定しているのは **useful か / unique か** だけだった。
美醜の合議はしていない。SmartHR も「ルールは妥当な意思決定を早めるための補助線であって法律ではない」
「小さくルールを作り、当てはまらない場合があればより妥当なルールに見直す」と言っている。

つまり決定の根拠は**使用実績**。kohaku にはそれが 1 つも無かった（利用者 1 人・実プロダクト 0 個）ので、
判断の基準が作れず値を触れない状態だった。そこで実アプリを置く場所を作った。

```
playground      部品を並べる作業台（比較セクションを足す・消す）
examples/saas   kohaku だけで組んだ実アプリ。壊れたところが部品を足す根拠になる
storybook       確定したものの置き場
```

### 題材

経費申請の承認画面（一覧 + 絞り込み + 一括操作 + 詳細）。業務 SaaS でいちばん出てくる形で、
Table / Badge / Select / Dialog / Pagination / Checkbox / Toast / Tooltip が一度に出る。
`pnpm dev:saas`（5176）。

### app.css は 2 つに分けてある

- **A. kohaku に無いので自分で書いた分** — ここに書かざるを得なかったものが roadmap の根拠
- **B. この画面固有のレイアウト** — kohaku に入れてはいけないもの

この線引きを CSS の中に残しておくと、あとで「どっちだったか」を思い出さずに済む。

### 1 枚組んで分かったこと（部品を足す根拠）

- **Table** は見た目だけでも毎回同じものを書く（行の高さ・罫線・`thead` の地・金額の右揃えと
  `tabular-nums`・hover・選択行の地）。並べ替えを TanStack に任せても、この分は残る
- **sr-only** と **Breadcrumbs**（区切りの `/` 含む）は毎回書き写すことになる
- **Link** は `--kh-color-link` というトークンがあるのに部品が無い。表の中のリンクに
  focus ring と `tabular-nums` を自分で付けた
- **Stack / Cluster** が無いので、B 側のほぼ全部が flex の直書きになった
- **Date Picker** が無いので期間の絞り込みが素の `input[type=date]` のまま。業務 SaaS の一覧に
  期間指定はほぼ必ず要るので、roadmap の順番としては妥当

## 2026-11-11 IconButton を足した（examples/saas で出た最初の穴）

経費画面の検索ボタンを虫眼鏡にしたら、**48×40 の横長**になった。アイコン 1 個でも横 padding が
文字用のままだったため。業務 SaaS の一覧には必ずアイコンだけのボタンが出るので kohaku が持つ。

### 別部品ではなく `data-icon` にした

Primer / Forma 36 / Gestalt は IconButton を別部品として立てている。kohaku は本体が CSS なので、
別部品にすると variant / size / state の CSS が二重になる。`[data-kh="button"][data-icon]` に
すると全部そのまま継承する。幅は `var(--kh-button-height)` を見るので、祖先で高さを寄せても
正方形のまま付いてくる（Group の `--kh-button-height` が効く）。

書き味レイヤー（React / Vue 両方）には `IconButton` を置き、**`label` を必須の prop にした**。
アイコンしか無いと読み上げが「ボタン」になる。SmartHR も「ラベルテキストがないため、アイコンには
必ず代替テキストを含めてください」と書いている。文言は Primer の言う通り**操作の名前**で、
絵柄の名前ではない（虫眼鏡なら「拡大」ではなく「探す」）。Tooltip は添えられるが既定では出さない
（Primer は既定で出す。kohaku は選択肢を奪わない方針なので利用側が決める）。

### 実測で 2 つ直した

- **和文の光学補正が邪魔だった。** Button の中のアイコンには `--kh-icon-optical-shift`
  （和文の ink box に合わせる 0.072em）が入っているが、隣に文字が無いと **0.5px 上にずれるだけ**。
  `[data-icon]` では `margin-bottom: 0` にした。補正は「文字と並ぶとき」の話だったと分かった
- **Group の中で潰れた。** 40px のはずが **36.92px**（入力欄に押されていた）。`flex: none` を足した。
  正方形が崩れたら意味が無い

直したあと、React / Vue の両 playground で 9 要素すべて 28/36/40/44 の正方形・dx dy = 0 を実測。
DOM も一致。

### 角丸は Button と同じにし、L3 で逃がす

並べて比べて（8px / 円形 / 6px）、**既定は 8px**（文字のボタンと揃う）。ツールバーの ghost などで
円にしたくなることはあるが、それは既定ではなく個別調整なので L3 に逃がす。
Button の角丸が `var(--kh-radius)` の直書きだったのを `var(--kh-button-radius, var(--kh-radius))`
に変えた。Tailwind 併用なら `rounded-full` でも勝つ（利用側は layer の外）。

### 利用側が Lucide を使うときの穴（2026-11-11）

examples/saas のアイコンを手書きの path から **lucide-react** に替えた。kohaku はアイコンを
同梱しない方針なので、利用側がライブラリを入れるのが正しい形（手書きは絵柄が崩れる）。

ただし `@kohaku/react` の `Icon` は **children にパスを書く前提**だったので、Lucide の
コンポーネント（自分で `<svg>` を出す）をそのまま通せなかった。最初は `data-kh="icon"` を
手で付ける定数を書いたが、Lucide 前提なら毎回これなので **`Icon` に `asChild` を足した**。

```tsx
<Icon asChild><Search /></Icon>
```

kohaku は `data-kh="icon"` / `data-size` / `aria-hidden` を足すだけで、幾何（viewBox・stroke）には
触らない。Lucide の既定は kohaku が期待するものと同じ（viewBox 24 / stroke-width 2 / round /
currentColor）なので、CSS のサイズ指定が svg の width/height 属性に勝ってそのまま収まる。
入れ子の `<svg>` は作らない（実測 0 個）。

Vue 側は vnode を複製する必要があるので、`Icon.vue` だけ template ではなく **render 関数**で
書き直した（`cloneVNode`）。slot の最初の要素ノードを拾う。React / Vue で属性も大きさも一致を実測。

## 2026-11-11 タイプスケールを 12 / 14 / 16 / 24 にした（freee と同じ形）

examples/saas のサイドバーの文字が小さいと言われ、測ったら 13px（`--kh-text-sm`）だった。
`<small>` がさらに 0.83 倍して 10.83px になっている所もあった。原因を追うと、
スケール 13 / 14 / 16 / 18 そのものに 2 つ問題があった。

- **13 と 14 が見分けられない。** 使い分けの基準が作れないので、どちらを使うかが場当たりになる
- **上の段が低い。** h1（18）と h2（16）の差が 2px で、ページ見出しが立たない

### 何を参考にしたか

最初はデジタル庁と SmartHR を見た（どちらも 16px 基準。SmartHR は 14px を非推奨にして 16px に上げている）。
ただ、この 2 つは「誰でも読めること」を最優先した DS で、文字が大きくなる方向にしか振れない。
kohaku は見た目の洗練も捨てたくないので、それだけを根拠にしなかった。

freee Vibes の Storybook を Playwright で開いて、部品ごとに実測した（描画されたことも確認した。
最初の 1 回は story が描画に失敗していて、Storybook 自身の見出しを測っていた。測る前に描画を確かめる）。

| freee | 大きさ |
|---|---|
| PageTitle / ダイアログのタイトル | 24px / 700 |
| SectionTitle | 16px / 700 |
| SubSectionTitle | 14px / 700（本文と同じ大きさ。太さで見出しにする） |
| 本文・表のセル | 14px |
| 注釈・フォームのラベル・表頭 | 12px |
| Button 24 / 36 / 48px | 12 / 14 / 16px |
| TextField 24 / 36px | 12 / 14px |

Text 部品のサイズは 12 / 14 / 16 / 24 の 4 つだけ。

### 決めたこと

- 値: **12 / 14 / 16 / 24**。下は 2px 刻み、ページ見出しだけ 1.5 倍に跳ぶ
- **操作する部品の文字は高さで決める**（freee と同じ規則）: 28px → 12 / 36・40px → 14 / 44px → 16。
  これまで 36px の Button・Input・Group・Pagination と、File Upload・Toast のボタンは 13px（sm）だったのを 14px（md）にした
- 補助の文字（ヘルプ・エラー・Tooltip・Badge・Fieldset のラベル・Progress の値）は 12px（sm）のまま
- 見出しの階層は大きさと太さの両方で作る。h3 は本文と同じ 14px の太字
- Dialog のタイトルは xl をそのまま使い、24px になる（freee の TaskDialog と同じ）

Tooltip と Badge は 13 → 12px になったので、文字の縦の位置を測り直した。どちらも −0.5px で、
1 倍の画像で測れる限界（半ピクセル）の範囲内。補正は em で書いてあるので、文字サイズに合わせて縮んでいる。

## 2026-11-11 Checkbox をチェックすると周りがガタつく（vertical-align）

examples/saas の表で行を選ぶと、表全体が上下に動いた。原因は 2 つあった。

1. **Checkbox のベースラインが中身で変わる。** root は `inline-flex` で、既定の `vertical-align: baseline`
   で行に乗っている。inline-flex のベースラインは最初の子から取られるが、印（✓ / −）が `hidden` だと
   拾えるものが無く**箱の下端**になり、印が見えると**印の位置**になる。チェックした瞬間に箱が上下にずれ、
   表頭の行が 48.5 → 45.5px に縮んだ。表のセルに限らず、文の中に置いた Checkbox でも起きる。
   root に `vertical-align: middle` を付けた。中身に左右されない
2. **一括操作の行が後から伸びる**（examples 側）。選択すると `size="sm"` のボタン（36px）が出るが、
   行の最低の高さが 32px だったので 4px 押し広げられた。最初から 36px 取っておく

直したあと、1 行選ぶ / 2 行選ぶ / 表頭で全選択 / 全解除 の 4 操作で、一括操作の行・表頭・各行・
各チェックボックスの位置がどれも 0px しか動かないことを実測。ラベル付きの Checkbox は
✓ / 空 / − のどれでも箱とラベルの縦の中心が一致（ずれ 0）。
RadioGroup は印を常に描いているので起きない（切り替えても項目の高さ・間隔・全体の高さは不変）。

## 2026-11-11 Table（行の高さは padding でなく高さで決める）

examples/saas の一覧は 1 行 70.5px あった。内訳は 上下 padding 12 + 12、2 段のセル（名前と部署）が
行間 1.75 で 24.5 × 2 = 45.5、罫線 1。2 段のセルが無くても 48.5、sm ボタン（36px）だけでも 60 になる。

### 調べたこと

既定の行の高さは 36〜48px に集まる（SmartHR・freee 40 / Carbon・MFUI 48 / shadcn 36 / Primer 36）。
行政系だけ広い（デジタル庁 67 / GOV.UK 45）。決め方は 2 系統あった。

- padding + 行間で決まる: SmartHR / shadcn / Primer
- 行の高さを固定（min-height）: freee（tr に 2.5rem）/ Carbon（xs〜xl）/ MFUI

表の中で行間を詰めるかは日本語 DS でも割れる（freee 1 / SmartHR 1.5 / デジタル庁 1.7、密な版だけ 1.3）。

### 決めたこと

- **行の高さは固定する（48px、表頭 40px）。** `td` の `height` は min-height として効くので、
  2 段のセル・チェックボックス・ボタンのどれが来ても全行がそろう。padding で決める案（56px）と
  40px 固定の案を実際と同じ 8 列の表で縦に並べて比べ、48px にした
- セルの行間は `--kh-leading-ui`（1.5）。本文の 1.75 を持ち込むと 2 段のセルで行が伸びる
- **行ごとの操作はボタンを並べず「…」1 つにまとめる。** 「内容を見る」と「承認」を並べた形は
  行ごとにボタンの有無が変わって落ち着かなかった。メニューの中身は未着手（examples ではいまは詳細を開く）
- 中身は素の `<table>`。`div[data-kh="table"]` で包む（`border-collapse` の表には角丸が効かないため）。
  TanStack などで包む div を自分で持つときは `data-kh="table"` を付ければ同じ見た目になる
  → 行やセルも部品にした（2026-12-16、「Table を契約に入れた」）
- 列は `data-numeric`（右揃え・等幅数字）と `data-fit`（中身の幅まで縮める）、行は `data-selected`
- 選択用のチェックボックスだけのセルは `:has()` で拾って縮め、右の padding を消す（毎回書かせない）
- 高さは `--kh-table-row-height` / `--kh-table-head-height` で祖先から寄せられる（40px にしたい画面用）

### fg-muted を少し濃くした

表頭（`surface-muted` の地）と、ホバー・選択中の行（`accent-subtle` の地）で補助文字が 4.36:1 になり、
AA（4.5:1）を割っていた。白の上では 4.8 あるが、1 段沈んだ地の上で落ちる。表頭の地を消す・
表頭の文字だけ濃くする案は行のほうが直らないので、`--kh-gray-500` を L 0.552 → 0.540 にした
（使っているのは fg-muted だけ）。沈んだ地の上で 4.62、白の上で 5.08。dark は元から 5.7 以上。

## 2026-11-11 Menu（表の行の「…」）

Table で行ごとの操作を「…」1 つにまとめたので、その中身として Ark の Menu に見た目を付けた。

- **面と項目は Select のドロップダウンにそろえた。** どちらも「押すと浮いて出る項目の一覧」で、
  同じ画面に並んで出る。項目の高さ（40.5px）・ホバーの地・角丸・影が違うと別物に見える
- 書き味レイヤーは Popover と同じで、Portal / Positioner を隠すだけ（`RawContent` で外せる）
- 足した見た目は item / separator だけ。グループの見出し・チェック付きの項目・サブメニュー・
  危険な操作の色は、要る画面が出てから足す
- 表の中では `placement: "bottom-end"` で、トリガーの右端にそろえて開く（右端の列なので、
  左にそろえると表の外にはみ出す）

React / Vue で DOM（違いは自動で振られる id だけ）・項目の高さ・幅が一致。
キーボード（↓ で移動・Enter で選択・閉じたらトリガーにフォーカスが戻る）も確認した。
light / dark とも文字は 4.5:1 以上。無効の項目（2.3〜2.6:1）は WCAG の対象外。

## 2026-11-11 Date Picker

### 調べてから決めたこと（日本語の DS に合わせた）

SmartHR / freee / デジタル庁 / MF / Park UI / shadcn / Atlassian / Carbon を見た。

- **週は日曜始まり。** SmartHR・freee・デジタル庁が日曜（MF だけ月曜）。Ark の既定も日曜
- **土日に色を付けない。** 日本語の DS 4 つとも、ピッカーでは付けていない（freee も大きな予定表でだけ付ける）
- **前後の月の日付は出さない。** 日本語の DS は 4 つ中 3 つが出さない。週の並びを崩さないよう場所は残す
- **選んだ日は塗り、今日は線。** 今日まで塗ると選んだ日と見分けられない（塗っているのは shadcn だけ）
- 見出しは「2026年11月」（ja-JP の既定がそのまま出る）。和暦は持たない

### 比較して決めたこと

日付のマスの形を 円（SmartHR・デジタル庁）/ 角丸の正方形（Park・shadcn）/ 罫線のマス目（freee・MF）で
並べ、**角丸の正方形**にした。Button・Select の項目と同じ形でそろう。1 マス 36px、カレンダー全体で 278px。

### 作りの判断

- 範囲の帯は td に、選んだ日の塗りと今日の線は中のボタンに持たせる。同じ要素に持たせると、
  今日が範囲の中にあるとき今日の角丸で帯が欠ける。端の日の td は半分だけ塗って四角とつなぐ
- 入力欄は Input と同じ枠を control が持ち、範囲なら 1 つの枠に input を 2 つ並べて「〜」でつなぐ（MF と同じ）。
  カレンダーを開くボタンは枠の中。アイコンは「部品を操作するために要る図形」なので `--kh-glyph-calendar` で同梱
- カレンダーは入力欄より広い（278px）ので、中央でなく左端にそろえて開く（`bottom-start`）
- 書き味レイヤーは入力欄・日／月／年の 3 つの表を組み立てて隠す（Pagination と同じ）。素の部品と
  `DatePicker.Calendar`（表だけ）を再輸出する
- 読み上げの文言を日本語にした（Ark の既定は "Choose …" "Switch to next month"）。今日には「今日、」を付ける

React / Vue で DOM（開いた状態で 172 要素）が一致。手入力（「2026/12/5」→「2026/12/05」）、
月・年への切り替えも確認。light / dark とも文字は 4.5:1 以上。期限の外の日（2.3〜2.6:1）は無効なので対象外。

### 範囲の「〜」と日付の縦の位置（実測して直した。4 往復かかった）

「〜がズレて見える」「日付が下に見える」「今度は上に見える」「〜と数字がずれてる」と 4 回言われた。

- **横: 入力欄が中身より広かった。** 6.5em（91px）に対して日付は 80.8px で、「〜」の左右の空きが
  18px / 6px だった。幅を 5.85em（空のときの yyyy/mm/dd 81.5px が収まる）にして 9px / 6px。
  残る 3px は開始日が「1」で終わるため（等幅の「1」は字の左右が空く）で、「…/03 〜 …/13」では 7 / 7
- **縦: 和文の補正が数字に逆向きに効いていた。** 入力欄は `--kh-field-optical-shift` で文字を 1px 下げるが、
  数字のインクはもともとベースライン寄り。日付の入力欄では和文の補正を使わない
- **測り方を 2 回まちがえた。** (1) 1 倍で「/」込みで測っていた。「/」はベースラインの下まで伸びるので
  数字の中心を 1px 低く見積もる。数字（2026）だけを 4 倍で測る。(2) 画像の上端を基準にしていた。
  要素の位置の端数で画像に 1px の余白が入ることがある。**枠線の上端を基準にする**
- **入力欄の中の文字は、ページ上の位置の端数しだいで 1px 上下する**（2 倍・4 倍とも）。入力欄の外に置いた
  「〜」は文字でも図形でも動かないので、場所によって数字とだけずれる。control に `will-change: transform` を
  付けて 1 枚のレイヤーにすると、どの位置でも数字と「〜」が同じ基準で描かれ、差 0 になった
- 「〜」は文字のまま。和文の「〜」は全角の箱の中央に描かれ、数字のインクより 1.5px 上に出るので 0.1em 下げる。
  （図形で描き直す案は形が変わって却下された。フォントの字形を変えない）

結果（2 倍、枠線基準、枠の中心 20.0）: 数字 21.0 / 〜 21.0 / 隣の Select の和文 20.5。examples と playground で同じ。
数字は和文より 0.5px 低いが、「下に見える」（約 2px 低い）と「上に見える」（0.1em 持ち上げ）の間にある。

数字だけが入る欄は和文の補正と逆になる。金額など数字専用の Input を作るときも同じことが起きるはず。

## 色を freee の指定カラーに差し替えた（2026-11-12）

kohaku の利用者はあさひ 1 人なので、「ブランド色を持たない・無彩色」をやめて、freee の指定カラー
（brand.freee.co.jp）をそのまま使うことにした。自前で色を組んで測り直すより確実で早い。

### パレットと割り当ての出どころ

- **ブランドサイトのパレット = L1。** P1〜10（青）、S1〜10（少し赤みのあるグレー）、GY（無彩色）、
  accent 7 色 × 5 段（2/4/5/7/10）。段の番号は freee と同じにした（P5 = `--kh-blue-5`）。元の表と突き合わせやすい
- **Vibes（プロダクトの DS）の割り当て = L2。** Vibes に別のパレットがあるわけではなく、「プロダクトの色は
  ブランドカラーから選ぶ」と書いてあり、役割だけ決めている: 現在地・成功 P5 / リンク・ボタン P7 /
  エラー・削除 RE5 / 注意 YE7（文字は YE10）/ 本文 GY7 / 薄い文字 S9 / 囲みの地 S1
- トークン名に freee は入れない。repo が public なので。Terms で縛っているのはロゴ・イラストの素材で、色コードではない

### Vibes が決めていないところ（kohaku が決めた）

- 枠線 S4 / input の枠 S5（前の無彩色と同じ濃さの段）。選んだ行・範囲の帯 P2（下の 2026-11-12 で P1 から変えた）
- 沈んだ面は S2。S3 だと fg-muted（S9）が 4.29:1 で AA を割る
- **成功は緑（GR7）のまま。** Vibes は成功を P5 で表すが、kohaku は info も青なので見分けがつかなくなる。
  塗りを GR5 にすると白文字が 3.87:1 なので GR7
- status は soft = 2、line = 4、deep = 7〜10。freee の accent は 2/4/5/7/10 しかないので、前の
  oklch で作った中間の明度は持たない。**パレットに無い色を作らない**
- **dark は freee に無いので同じパレットの暗い段で組んだ。** 地 GY10 / 面 GY7 / 沈んだ面 S10。
  accent は P7 が沈むので P4 に上げ、文字を GY10 にする（6.79:1）。status は soft = 10、line = 7、
  deep = 2（10 の上で 5.45〜9.69:1）。invalid は RE5 が GY10 の上で 3.39:1 なので RE4（6.12 / 4.71）

左右に並べて（左が前の無彩色、右が freee）、light / dark を見て決めた。


### 中身の地を白に、脇の地を S1 にした（同日）

examples で中身の地を S1 にすると、白い表と並んで地が濁って「気持ち悪い」と言われた。
中身の地 / サイドバーの組み合わせを並べた: S1・白 / 全部白 / GY1・白 / 白・S1。
あさひの候補は「全部白」か「サイドバーだけ色」。

サイドバーの色は S1 / S3 / P1 / P10 / GY10 を並べ、P10・GY10・S1 は dark も並べた。

- 青（P1・P10）は無し（あさひ）
- **GY10 は使わない。** freee の Don't に「背景に Primary・Secondary 以外を使う」があり、GY は Accent 側。
  dark では中身の地（GY10）と同じ色になって消えるので、結局 GY7 に逃がすことになり S1 の dark と同じになる
- S3 はサイドバーの補足の文字（S9）が 4.29:1 で割れる

→ 一度は中身を白・サイドバーを S1 にしたが、**サイドバーの選択中の青（P1）がグレーの上で濁った**。
グレーの地の上に青を乗せると濁るので、**地は全部白**にした。サイドバーは面（白）のまま線で区切る。
サイドバー用の「脇の地」トークンも一度足したが、使う場所が無くなったので消した。

## 2026-11-12 Breadcrumbs を足した

Ark に無いので kohaku が持つ。examples で区切りまで毎回書き写していたもの。

### 見た目

Vibes とデジタル庁を見た。どちらも **区切りはシェブロン、リンクは青＋下線、現在地はリンクにしない**。
文字は Vibes 14px / デジタル庁 16px（行政サイト向け）。デジタル庁は長くなったら改行する。

examples の今（`/`・12px・薄い文字）/ Vibes / シェブロン＋薄い文字 を見出しの上に置いて並べ、
**Vibes の形で、下線だけ hover のときに出す**ことにした（あさひ）。

- 区切りは新しい図形を足さず、既存の `--kh-glyph-chevron-right` を CSS が描く。読み上げに「>」が混ざらない
- 区切りの色は `currentColor` にしない。li の文字色を拾い、現在地の前の › だけ濃くなった（16.67:1）
- **区切りを 0.036em（0.5px）下げる。** 4 倍で測ると、行の中で文字のインクの中心は行の中心より
  0.5px 下（ホーム 11.38 / 経費申請 11.50 / 行の中心 10.88）で、› だけ行の中心にいた。
  Button のアイコン補正（和文が上に出るのでアイコンを上げる）とは向きが逆。直したあと › 11.38、
  ページ上の位置を 0.3px ずらしても変わらない

### 組み立て

`Breadcrumbs` が nav（aria-label の既定「現在の位置」）と ol を出し、`Breadcrumbs.Item` は
`href` で `<a>`、`current` で `aria-current="page"` を付ける。ルーターの Link は `href` を渡さず中に書けば、
出てくる `<a>` に同じ見た目が当たる（選択肢を奪わない）。React / Vue で DOM が一致。

examples の `.app a { color: inherit }` はレイヤーの外なので、kohaku のリンクの色に必ず勝つ。
サイドバー（`.app-nav a`）に絞った。利用側で `a` を全体に打ち消すと kohaku の部品の中まで効く。


## 2026-11-12 examples にヘッダー、Input に枠の内側のアイコン、IconButton のアイコンを大きく

examples の本文の上にヘッダー（左にパンくず、右に検索とヘルプ、下に線）を足したら、kohaku の穴が 2 つ出た。

### Input の icon（検索の虫眼鏡）

入力欄の中にアイコンを置く仕組みが無かった。`<Input icon={…}>`（Vue は `#icon`）で、kohaku が
`span[data-kh="input-icon"]` で包み、アイコンを `aria-hidden` の箱に入れる。属性は `<input>` に流す。
単位（年・歳・円）を枠の外に置く判断（Affix）とは別。こちらは入力欄の働きを示す絵なので内側。

- 虫眼鏡は文字より 0.5px 上に出た。入力欄の文字は `--kh-field-optical-shift` で下げてあり、インクの中心は
  枠の中心よりその半分下に来る。アイコンも半分だけ下げて差 0
- ページ上の位置の端数で文字だけ 1px 動くので、箱を `will-change: transform` で 1 枚のレイヤーにした
  （DatePicker と同じ）。0.1px 刻み 11 通りで差 0。**スタイルを変えた直後に撮ると前の描画が写る。待ってから撮る**

### IconButton の中のアイコンをボタンの高さの半分に

文字付きボタンと同じ大きさ（sm 36px に 14px、約 0.4）で、枠に対して小さく見えた。0.4 / 0.45 / 0.5 を全サイズで
並べて 0.5（xs 14 / sm 18 / md 20 / lg 22px）にした（あさひ）。Primer も 32px に 16px。

ヘッダーで虫眼鏡（16px）とヘルプ（18px）の数字はそろわないが、**数字でそろえない**。入力欄の中の飾りと
ボタンでは枠も役割も違い、数字が同じでも同じ大きさには見えない。置き場所ごとに見て決める（あさひ）。

### ヘッダーとサイドバーをそろえる

ヘッダーの線を高さに含めると中身の中心が 0.5px 上がるので、線より上を 56px にした（content-box）。
ロゴの行は上の余白を 12px にして、中心をヘッダーと同じ 28px にそろえた。

## 2026-11-12 Link を足した

examples の表で、申請番号の行リンク（中身は `<button>`）の色・hover・focus ring を自前で書いていたもの。

- **リンクの青（P7）と本文（GY7）の差は 2.07:1。** WCAG 1.4.1（A）は、文中のリンクを色だけで見分けさせるなら
  周りの文字と 3:1 を求める。届かないので**文中のリンクは下線を外せない**
- Vibes もデジタル庁も常に下線。hover は Vibes が色を濃く、デジタル庁は下線を 1px → 3px に太くする
- 常に下線＋色 / 常に下線＋太く / 文中だけ常に下線（単独は hover だけ）を、文中・表・単独の 3 か所で並べ、
  **どこでも常に下線、hover で色を濃く**（Vibes と同じ）にした（あさひ）。単独かどうかを区別する指定が要らない
- パンくずは nav の中なので Breadcrumbs が別に持つ（下線は hover だけ、のまま）
- `<a>` を出すのが既定。表の行を開く `<button>` やルーターの Link は `asChild` で子に見た目だけ渡す（Icon と同じ）。
  `<button>` の枠と背景は CSS が消す
- Vue は attrs を自分で渡すので `inheritAttrs: false`。自動のフォールスルーと重なるとクリックが 2 回走る

## 2026-11-12 Spinner を足した

Vibes の InlineSpinner は、薄い輪（S3）の上で青（P5）の弧が伸び縮みしながら回る（Lottie）。端は丸い。
kohaku の Toast の loading は、薄い輪＋灰色 1/4 の弧（border）で一定の速さだった。

- 形と動き: Toast の今 / Vibes / 輪なし・文字の色を並べ、**動きは Vibes**（あさひ）。
  そこへ色の決め方を組み合わせて、輪あり / なしを並べ、**輪なし**
- 色: 文字の色 / 青を並べ、**青のほうが読み込み中だと伝わる**（あさひ）。
  P5 は「動いていて小さいからか薄く見える」と言われ、P5 / P6 / P7 / P8 / P5 で線を太く、を並べて **P7**。
  ボタン・リンクと同じ青なので `--kh-color-accent` を使う（dark は P4）。`--kh-spinner-color` で変えられる
- 弧は SVG の stroke-dasharray を動かす（border では端を丸くできず、長さも変えられない）
- 動きを減らす設定: 止めると読み込み中だと伝わらないので、伸び縮みをやめて 2.4s で回す（Toast と同じ）
- `role="status"` と、画面に出ない読み上げの文言（既定「読み込み中」、`label` で変える）

### 保留

- **ボタンの中に置くとき。** 青いボタンの上では P7 の弧が 1.2:1 で消える。文字の色（currentColor）に
  切り替える必要がある。あさひの判断で一旦置いた
- **Toast の loading はまだ border の輪のまま。** 擬似要素なので SVG を入れられない。揃えるなら作り直しが要る

## 2026-11-12 VStack / HStack を足した

examples の B 側（画面固有）がほぼ全部 flex の直書きだった。縦に積む（ページ・名前と所属）と
横に並べる（見出しの行・絞り込み・一括操作・表の下・ヘッダー）の 2 種類に分かれた。

- **名前は Vibes に合わせて VStack / HStack**（Stack / Cluster は SmartHR・Every Layout）。freee に寄せる方針で、
  名前で向きが分かる（あさひ）。Vibes には direction で切り替える Stack もあるが、持たない
- **間隔は kohaku の間隔トークンの番号**（`gap={4}` = 16px）。Vibes は rem で指定するが、Tailwind の `gap-4` と
  数字がそろうほうを取った
- 既定: VStack は 16px・横幅いっぱい。HStack は 8px（Group・Actions と同じ）・縦は中央・折り返す（Vibes と同じ）
- **間隔は CSS 変数で渡さず data-gap ごとに gap を書く。** 変数だと入れ子の内側が外側の間隔を受け継ぐ。
  外が 24px でも内側は既定の 16px のままなのを確かめた
- Group（フォームの部品の高さ揃えと連結）と Actions（操作の行）は残す。それ以外の並べる箱が VStack / HStack
- header など意味のある要素には部品を使わず `data-kh="hstack"` を直接書く。CSS が本体なので同じ並べ方になる
- examples を置き換え、置き換え前後で 15 か所の位置が 0.01px 単位で同じだった

## 2026-11-12 Tag を足した（roadmap の「閉じるボタン付き Badge」）

Vibes では役割が分かれている。**Badge は状態**（承認待ち）で外さない。**TagBox は選んだ値**（取引先: フリー株式会社）で
外せる。見た目も違い、TagBox は白地に S8 の線のピル型・高さ 24px・種別は 12px の薄い文字・⊗ で外す。

絞り込みの「適用中」の条件に、今の Badge に × を足したもの / TagBox に寄せた別の部品 を並べ、**別の部品（Tag）**にした（あさひ）。
Badge に足すと、外せる条件と表の状態が同じ形になり、状態まで押せそうに見える。

- 線は S8（白地 3.47:1、dark の面 3.70:1）。kohaku の border（S4・S5）では薄すぎて札に見えない。
  L2 に S8 の役割が無いので L3 の `--kh-tag-border` が L1 を引く
- ⊗ は同梱の `--kh-glyph-circle-x`（Lucide の線の絵。Vibes は塗りの絵）。当たり判定は 22px の円
- `onRemove`（Vue は `@remove`）があるときだけ外すボタンを出す。読み上げは中身から「状態「承認待ち」を外す」を作る
- **⊗ を 0.5px 上げる。** 和文のインクは札の中心より 0.5px 上に出る（Button・Badge と同じ）。Button と同じく、
  文字は動かさず絵を文字に合わせた。測り直して ⊗ と「承認待ち」の中心が同じ行
- **測るときは枠線の上端を基準にする（2 回目）。** 要素のスクリーンショットの上に 1px の余白が入っていて、
  画像の中心を基準にすると 0.5px ずれた結果になった

## 2026-11-12 VisuallyHidden を足した（roadmap の sr-only）

名前は Vibes に合わせた。Vibes には中身が変わったときに読み上げる autoRead（aria-live）もあるが、
自動で読み上げたいものは今は Toast が持つので作らない。

- Tailwind を使う画面なら Tailwind の `sr-only` でも同じ。kohaku のほうは Tailwind なしの画面と部品の中用
- Spinner の中に同じ CSS を直書きしていたのを、これに置き換えた
- examples の `.sr-only`（表の操作の列の見出し）を置き換えた。列見出しは読み上げで「操作」のまま

これで roadmap の部品は全部済んだ。

## 2026-11-12 選んだ地を P1 → P2 にした

examples で表の選んだ行・カレンダーの範囲の帯を P1 と P2 で並べた。色味は P2 のほうが好み（あさひ）。

- **P2 そのものは濃すぎない。** 割れるのは P2 の上の補助文字（S9）だけで、4.28:1。黒い本文・リンク（5.03:1）・
  帯の上の数字は足りている
- **選んだ行の中だけ補助文字を S10 にする**（7.94:1）。パレットの中の色で直せるので、帯の色は好みのほうを取れる。
  L2 に `fg-muted-on-subtle` を置き、Table の選んだ行で `fg-muted` をそれに差し替える。名前（GY10）との差は残る
- dark は P10 の上でも S6 が 6.22:1 あるので、補助文字は変えない
- **帯の上の hover は P3 にした。** 前は S4 だったが、P2 との差が 1.1:1 で見分けられない。帯より 1 段濃い青なら
  帯の続きに見えて、灰色が混ざって濁ることもない（dark は P9）

## 2026-11-12 examples で穴探し → 空の表を kohaku に入れた

examples をダイアログ・メニュー・トースト・空の表・幅 1024px・dark・キーボードで通して触った。大きく崩れたところは無い。

- **空の表は `<tr data-empty>`。** examples で `.empty` を書いていたが、押せない行に hover の地が付いていた。
  Table は「素の table に data-* を付ける」形なので、行の属性にした（data-selected と同じ）。部品は増やさない
- **空のときに列の幅が変わるのは直さない。** 縮むのは data-fit の列だけで、見出しの幅まで縮むのは
  data-fit の仕組みそのもの。何 px 残すかは中身しだいで kohaku は決められない。行が消えて表がまるごと
  変わる場面なので、見出しが動いても気になりにくい（あさひ）
- examples 側の話として残したもの: ダイアログを開くとコメント欄にフォーカスが入る / 0 件のときの
  「0 件中 0–0 件」/ 幅 1024px で日付だけ 2 行目に落ちる / トーストがページ送りに重なる（数秒で消えるのでこのまま）
  → 3 つは直した（2026-11-12）。ダイアログは見出しにフォーカスを置く（読む前に書く欄へ飛ばさない）。
  0 件は「0 件」だけ。絞り込みの 3 つ（状態・部署・期間）は 1 かたまりにし、狭いときは 3 つ一緒に次の行へ落とす

## 2026-11-12 Button の loading（保留にしていた「Spinner をボタンの中に」）

Vibes の Button は処理中を持たない（くるくるは InlineSpinner を外に置く）。文字の前に置く / 文字と入れ替える /
前に置いて押せない見た目、の 3 つを並べて、**文字と入れ替える**にした（あさひ）。

- **幅を変えない。** 文字の前に置くとボタンが 24px 広がり、右に揃えたボタンの列（ダイアログの下など）で
  隣のボタンが動く。文字とアイコンを `color: transparent` で消して幅を残し、真ん中に Spinner を重ねる。
  ボタンは押した場所にあるので、文字が消えても何のボタンかは分かる
- **押せない見た目（opacity 0.5）にしない。** 薄くすると「処理中」より「押せない」に読める
- **disabled にしない。** disabled にするとフォーカスが body に飛んで、キーボードで操作していた人が迷子になる。
  `aria-disabled="true"` を付け、クリック（Enter・Space も click になる）を preventDefault で打ち消す。
  submit も止まる。Vue は attrs を自分で渡して onClick を差し替える（`inheritAttrs: false`）
- **色は文字の色（`--kh-button-fg`）。** 前回 accent のままだと青いボタンの上で消えた。大きさはアイコンと同じ
  （文字のボタン 16px、IconButton 20px）。真ん中に置くので和文の補正は付けない（測って中心のずれ 0）
- 読み上げは `loadingLabel`（既定「処理中」）。ボタンの名前は「承認する 処理中」になる

## 2026-11-12 Toast の読み込み中を Spinner にそろえた

前は root の ::before に灰色の輪を回していた（Spinner より前に作ったもの）。

- **::before では Spinner の動きが描けない。** 弧の伸び縮みは SVG の stroke-dasharray で、擬似要素には SVG を
  入れられない。書き味レイヤーの Toaster が、type が loading のときだけ root の中に Spinner を置く。
  置いたときは `:has()` で ::before を消す
- **Spinner の文言は付けない（aria-hidden）。** Toast 自身が title を読み上げるので、「読み込み中」が重なる
- 大きさは種類のアイコンと同じ 16px、位置も同じ（1 行目の中央。測ってずれ 0）。色は Spinner と同じ accent
- **素の Ark で組んだときのために ::before は残す。** 薄い輪は描かず、青い弧だけ回す（Spinner に寄せた）

## 2026-11-12 余白と dark を examples で通して見た

- **dark でブラウザが描く部品が明るいままだった。** スクロールバー・textarea のつまみなど。`color-scheme` を
  指定していなかった。tokens の `:root` に light、dark の差し替えに dark を置いた
- **ページの縦の間隔がどこも 20px だった。** 見出し・数字・絞り込み・表・ページ送りが等間隔で、絞り込みが
  どの表に効くのか読めない。まとまりの中（絞り込み・表・ページ送り）を 12px、まとまり同士を 32px にした
  （左右に並べて、あさひ）。kohaku の部品ではなく画面の組み方の話なので examples だけ直した。
  「線より先に余白」と同じく、**まとまりは間隔の差で作る**
- **dark の選んだ行・帯（P10）は濃い紺の大きな面になって重いが、そのまま。** パレットの青では P10 が一番暗く、
  灰色にすると hover（S10）と見分けられない

## 2026-11-12 数字だけが入る Input（numeric）

DatePicker で気づいた「数字だけの欄は和文の補正と逆になる」を、金額・数量の欄に当てた。

- **数字は今の補正のままだと 1px 下に出ていた。** 下の padding を 0.07em（14px で 0.98px）にして持ち上げると、
  ページ上の位置の端数を 0 / 0.3 / 0.6px と変えても、どれも枠の中心とずれ 0（4 倍・枠線基準。カンマは
  ベースラインの下に伸びるので、測るのは数字だけの値で）。2px だと端数しだいで 1px 上に出る
- **入力欄の中の文字は 1px 単位で描かれる。** padding を 1.96px（和文の補正）と 0 で比べても数字の位置は
  同じだった。小数の補正は切り捨てられることがある。**和文の補正（--kh-field-optical-shift）も 14px では
  効いていない可能性がある**（和文は補正あり・なしとも中心より 0.4px 上、端数しだいで 0.6px 下）。今回は触らない
- **右寄せも含める**（左右に並べて、あさひ）。右の単位（Affix の「円」）と数字がひと続きに読め、表の金額の列とも
  そろう。表と同じ `data-numeric` の名前にした。等幅数字も付ける
- React / Vue の `numeric` は inputMode を numeric にする（指定があればそちらが勝つ）。Field.Input には
  `data-numeric` を直接付ける

## 2026-11-12 和文の補正（--kh-field-optical-shift）を px の固定値にした

数字の欄を作っていて、入力欄の文字が 1px 単位で描かれると分かった。和文の補正が効いているかを測り直した。
ページ上の位置の端数を 0 / 0.25 / 0.5 / 0.75px と変え、4 倍・枠線基準で、枠の中心からのずれ（＋は下）。

| 14px（sm・md） | 前の補正 0.07em | 補正なし | 上 1px ちょうど |
|---|---|---|---|
| 和文の入力欄 | -0.38〜+0.63（揺れる） | -0.38〜-1.38 | **-0.38（揺れない）** |

16px（lg）は、前の補正だと和文が +1.00、数字が -0.75。**補正なしで和文 0・数字 +0.25** だった。

- **em 比例をやめる。** 0.07em は 14px で 0.98px で、1px にわずかに足りず、位置の端数しだいで切り捨てられて揺れた。
  既定を 0.5px（上の padding 1px）にし、lg では 0 にした（Input の lg と Group の lg が持つ）
- **部品ごとに文字の丸め方が違うので、それぞれ測って向きを決めた。** 同じ変数（14px で 1px、16px で 0）を使い、
  置く側だけ変える
  - input の和文: 上に置く → -0.38
  - input の数字（numeric）: 下に置く → 0
  - Ark の Select の表示欄（button）: 置かない → -0.50（16px は -0.25）。上に置くと揺れた
  - 素の select: 下に置く → -0.50（上だと +0.50）。Ark の Select にそろえた
  - Affix（span）: 下に置く → 入力欄の文字と -0.13（補正なしだと 0.88 下）
  - 入力欄の虫眼鏡（図形なので丸められない）: 0.375px 上げる → 隣の文字と 0
- examples の絞り込みの行で、同じ文字を入れた入力欄と Select のインクの位置が一致した
- -0.38 や -0.50 は 0 にできない。インクの高さが奇数 px 分あり、1px 単位でしか動かないため。近いほうを取った

## 2026-11-12 会員登録の画面（examples #/signup）と素の select

項目の多いフォームで穴を探すために、examples に会員登録を足した（氏名・生年月日・連絡先・住所・利用形態・
パスワード・同意。送信時に上へエラーの一覧を出し、フォーカスを移す。デジタル庁の方針）。

### 素の select（Field.Select）が半分しか整っていなかった

input と同じ枠は当たっていたが、エラー・フォーカス・無効の指定から漏れていて、矢印はブラウザのままだった。
左の余白と矢印の位置がそろわず、右が詰まって見えた（あさひ）。

- **Ark の Select の表示欄にそろえる。** `appearance: none` でブラウザの矢印を消し、右に 16px の矢印を描く。
  左右の余白は同じ（--kh-field-padding-x）、矢印と文字の間は 8px。並べて見て同じ位置
- **矢印は背景の絵で、色を入れたものを tokens が light / dark で持つ**（`--kh-select-chevron`）。select には
  擬似要素が無いので mask で currentColor を使う手が取れない
- **文字の縦位置は上に shift そのまま**（14px で 0.5px、lg で 0）。appearance: none の select は input とも button
  とも丸め方が違った。端数を 8 通り変えて -0.5px（lg -0.25px）で揺れず、Ark の Select と同じ
- 値が空の option（「選んでください」）の間は placeholder と同じ薄さ（`:has(option[value=""]:checked)`）

### Ark の Field の ids.control は入力欄の id ではない

`ids={{ control }}` は名前に反して Field の外側の箱（role=group）の id になる（Ark 5.39 の use-field.js）。
入力欄と label の htmlFor は `Field.Root` の `id` で決まる。エラーの一覧から入力欄へ飛ばすなら `id` を使う。
（Ark 5.40 で直り、`ids.control` は入力欄の id になった。`id` を使う書き方はそのままでよい）

## 2026-11-12 PasswordInput（Ark の password-input）

会員登録でパスワードの表示切り替えが無かった。Ark にあるので CSS を当てる。

- **目のアイコンにした**（「表示」「隠す」の文字ボタンと並べて、あさひ）。隠しているときは eye、見せているときは
  eye-off。位置と大きさは素の select の矢印と同じ（右から 16px の絵、16px）で、フォームの右端がそろう。
  文字ボタンは青い文字がリンクに見え、入力欄の右を 4.5rem 使う。絵は `--kh-glyph-eye` / `--kh-glyph-eye-off`
  （部品を操作するために要る図形なので同梱する）
- **Ark のボタンは Tab で止まらず、マウスでしか動かない**（tabIndex=-1、pointerdown だけ）。キーボードだけでは
  切り替えられないので、書き味レイヤーで tabIndex=0 にし、キーボード由来の click（detail が 0）で切り替える。
  マウスは Ark の pointerdown が受けるので二重には動かない
- 読み上げの文言は日本語（「パスワードを表示」「パスワードを隠す」）
- 入力欄の属性（value / onChange / placeholder）は input へ、表示の状態と autoComplete は Root へ流す。
  Field.Root の中に置くと invalid / required と入力欄の id を Field から受け取る
- Ark の Vue 版は `PasswordInput.Context` の型が `value` を必須にしている（型の誤り）。ボタンを小さい部品に分け、
  `usePasswordInputContext` で状態を受け取った


## Alert の中に箇条書きを置ける。点は付けない（2026-11-12）

会員登録の画面で、送ったときのエラーの一覧を Alert に入れようとしたら、description が `<p>` で
`<ul>` を入れられなかった。description を `<div>` にした（React / Vue とも、簡易形も part も）。

箇条書きには点を付けず、見出しと同じ左端に並べる（あさひの判断。点を付ける版と並べて選んだ）。
エラーの一覧は 1 件ずつが入力欄へのリンクで、区切りはリンクの青と行の間で足りる。GOV.UK の
error summary と同じ形。リンクでない箇条書きだと区切りが少し弱く見えるのは承知の上。

### soft の description を薄めるのをやめた

リンクの読みやすさを測ったら、soft の description が**リンクに限らず AA を割っていた**。
`opacity: 0.75` を掛けていたため。deep の色は「opacity 1 で soft の地の上 4.5:1 超え」で
選んであったのに、薄めて warning 3.3:1・success 3.22:1 まで落ちていた（light）。
opacity を外し、見出しとは太さだけで分ける。測り直して light / dark の 4 種すべて 5.04:1 以上。

soft の中のリンクは色を Alert の文字（deep）に合わせる。青のままだと danger の地で 3.8:1。
Link は常に下線があるので、色が同じでも見分けられる。

## スクリプトでフォーカスを移した先の輪（2026-11-12）

フォームのエラーの一覧（Alert）や、開いたダイアログの見出しには、スクリプトでフォーカスを移す（tabIndex=-1）。
kohaku はここに輪を持っておらず、ブラウザ既定の細い輪が出ていた。

輪は出す（あさひ。出さない版と並べて選んだ）。キーボードの人に、飛ばされた先が見て分かるようにするため。
GOV.UK も error summary にフォーカスを移したときは輪を出す。`:focus-visible` なので、マウスで送ったときは出ない。

描き方は要素で分ける。**枠のある箱（Alert）は枠に重ねて青にする。** ボタンと同じく 2px 離して描いたら、
灰色の枠の外にもう 1 本青い線が出て二重に見えた（あさひの指摘）。入力欄のフォーカスと同じ形にした。
枠の無い見出し（Dialog の title）はボタンと同じく離して描く。

ダイアログを開いたときのフォーカスを見出しに置くのは、Ark の既定（最初に押せるもの）では中身を読む前に
入力欄へ飛ばされる場面があるため。どこに置くかは画面しだいなので kohaku は決めず、輪だけ持つ。

## Switch はスイッチを右端に置き、補足文を持てる（2026-11-13）

設定画面（examples の `#/settings`）で通知の切り替えを並べたら、補足文の置き場所が無かった。
ラベルの中に押し込むと、読み上げで補足までラベル（名前）として読まれる。Ark の Switch には補足の部品が無く、
Field.HelperText を置いても zag の switch は `aria-describedby` をつながない。なので書き味レイヤーで
`description` を受けて、隠し input に `aria-describedby` をつなぐ（React / Vue とも）。

並びはラベルと補足が左、スイッチが右端（あさひ。スイッチ左と並べて選んだ。iPhone の設定が右だから）。
Primer の ToggleSwitch も同じ形。縦に並べたときスイッチの列が 1 本にそろう。Checkbox と並びが逆になるが、
Checkbox は「送ってから効く選択」、Switch は「その場で効く設定」で使う場面が違う。
DOM の順は Ark のまま（control が先）にして、grid で置き場所だけ決める。

スイッチはラベルの **1 行目の中央**に置く。補足で 2 行になったとき全体の中央に置くと、どの行の
スイッチか分かりにくい。ラベルの無いスイッチ（表のセルなど）は右端に飛ばさず、その場に置く。

## 読み取り専用は枠だけ点線にする（2026-11-13）

設定画面のメールアドレス（管理者しか変えられない）で、読み取り専用の欄がふつうの欄と見分けられなかった。
kohaku に読み取り専用の見た目が無かった。

枠だけ点線にする（デジタル庁と同じ。あさひが、沈んだ地・枠を消して文字だけ、と並べて選んだ）。
沈んだ地は disabled と同じ地になり、違いが文字の濃さだけになる。文字だけは入力欄の列の中で左端がずれる。

読み取り専用はフォーカスでき、読み上げられ、送信もされる（HTML の readonly の決まり。Carbon も同じ）。
フォームを Tab でたどって読む人に、値と「変えられない理由」の補足文を届けるため。
disabled はそのどれもしないので、文字を薄くしてよい。読み取り専用の文字は薄くしない。
フォーカス中も点線のまま（輪は枠の色が変わるだけ）。触れても書き換えられないことが伝わり続ける。

Input / Textarea / PasswordInput / Select / DatePicker に入れた。素の select（Field.Select）は
HTML に readonly が無いので対象外。デジタル庁はラベルに「編集不可」と出すが、kohaku は補足文に
理由を書くことで足りるとして持たない（要る画面が出たら考える）。

## Card.Footer の中の Actions は幅いっぱいに伸ばす（2026-11-13）

設定画面で、カードのボタンを見出しの左端にそろえようと `<Actions align="start">` を footer に置いたら、
右に寄ったままだった。footer が右寄せの flex で、Actions ごと右に押していた。
footer に `align` を足すのではなく、footer の直下の Actions を伸ばして Actions の align を効かせる。
寄せ方を決める部品は Actions 1 つにしておく（足すより削る）。

## Checkbox も補足文（description）を持てる（2026-11-13）

Switch と同じ穴（補足の置き場所が無く、aria-describedby もつながらない）なので、同じやり方で足した。
箱は左のまま（チェックボックスの決まり）。補足はラベルの下でラベルの左端にそろえ、箱はラベルの
1 行目の中央に置く。ラベルが折り返したときも 1 行目（以前は 2 行の真ん中に来ていた）。
root を inline-flex から inline-grid に変えたが、既存の画面（会員登録・表のセル）で箱の位置・行の高さ・幅は
変更前と同じことを測って確かめた。

## Dialog の右上に × を置く（2026-11-13）

「× だけ / × 閉じる（デジタル庁）/ × なし（SmartHR・それまでの kohaku）」を並べて、× だけにした
（あさひ「『閉じる』みたいなのはいらない」）。足もとには決める操作だけを置き、「閉じる」を並べない。
確認ダイアログの「やめる」は選ぶ操作なので足もとに残す。

Dialog.Content が空の CloseTrigger を先頭に置き、CSS が × を描く（Toast と同じ）。読み上げの名前は「閉じる」。
見た目は IconButton の ghost・sm（36px・絵柄 18px）。見出しの 1 行目の中央に置き、見出しは × の手前で折り返す。
CSS は content の直下の close-trigger に絞る。足もとの「やめる」（CloseTrigger asChild）を巻き込まないため。
出さないときは `withoutCloseTrigger`。

## Dialog の見出しは 16px（2026-11-13）

24px（ページ見出しと同じ・freee のダイアログと同じ）を、あさひが「デカい、ダサい」と言った。
24 / 20 / 16 を同じダイアログで並べて 16 にした（あさひ「太くしていれば大きくする必要性を感じない」）。
本文 14px との差は 2px だが、太さ（600）で見出しになる。Card の見出しと同じ大きさ・太さ。
L3 の `--kh-dialog-title-size` で変えられ、右上の × はこの大きさから 1 行目の中央を計算する。

## Menu の危険な操作は文字だけ赤くする（2026-11-13）

「色なし / 文字だけ赤 / 文字が赤・当てると赤い地（GitHub）」を並べて、文字だけ赤にした（あさひ）。
赤い地は、メニューの中で当てるたびにピンクの面が出て騒がしい。押したあとは確認ダイアログか
「取り消す」付きの通知が出るので、メニューの中では赤い文字で知らせるだけで足りる。

`Menu.Item` に `variant="danger"`（React / Vue）。地の上に置く赤い文字なので、塗りの danger ではなく
テーマで反転する invalid を使う（白の上 4.91:1、dark の面の上 4.71:1）。

当てたときの灰色の地の上では invalid が AA を割った（light 4.22 / dark 3.6）。当てたときだけ danger-deep に
する（6.61 / 7.12）。Link が当てると濃くなるのと同じ向き。dark では RE2 の薄いピンクになるが、
パレットの赤は 2・4・5・7・10 しかなく、RE4 は割れるので RE2 しかない。

examples の経費の表では、下書きの行だけに「削除する」を出す（他人の申請を経理が消すのは不自然なため）。

## 浮く面の影を小さく締める（2026-11-13）

`--kh-shadow-lg`（Menu・Select・Popover・DatePicker・Dialog・Toast）の 32px のぼかしが強いと、あさひが前から
気にしていた（Tooltip は「ぼんやり」と言われて影を外していた）。「いま / ぼかし 12px / 線だけ」を、
表の上に開いたメニューと暗い地の上のダイアログで並べて、12px にした（あさひ「浮いていることはわかるし、
影の主張もない」）。線だけは、表の上に重なったメニューが下の文字と同じ平面に見えて読みにくかった。

freee Vibes の浮く面の影（ぼかし 16〜32px の 10% に、近い影 20%）は kohaku の旧値より濃いので、
ここは freee に合わせていない。dark の影は 1px の輪郭が仕事をしているので変えていない。

## 横並びのフォームは、狭い箱ではラベルを上に戻す（2026-11-13）

`data-label-position="side"` の Field と Fieldset が、狭い画面でもラベル列 9rem を取ったままで、入力欄が
細くなっていた。箱が 26rem（ラベル列 9rem + 隙間 1rem + 入力欄が最低 16rem）より狭いと、ラベル（legend）を
上に戻して、ふつうの縦並びと同じ見た目（ラベルの下 8px に入力欄）にする。

画面の幅（@media）ではなく、置かれた箱の幅（@container）で決める。広い画面でもダイアログやサイドパネルの
中では狭くなるため。Field / Fieldset 自身を container にして、中身の置き場所だけを切り替える
（grid の列の定義は変えず、中身を 1 / -1 に広げる。自分自身は @container で狙えないため）。
ラベル列を `--kh-field-label-width` で広げても閾値は追従しない（@container に var() は書けない）。

広い箱の既存の story（Field / Fieldset の LabelSide）は、全要素の位置と大きさが変更前と同じことを測った。

狭い箱で、Group で横に並べた Field（郵便番号・都道府県・市区町村）が折り返さずに詰まるのは別の穴として残っている。

## 横に並べた Field は、狭い箱では次の行に落とす（2026-11-14）

上の続き。狭い箱で住所の 1 行目（郵便番号 7rem・都道府県 9rem・市区町村）が詰まり、市区町村の欄が 80px まで
細ってラベルが 2 行に割れていた。「折り返す / 全部を縦に積む」を並べて、折り返すにした（あさひ「普通 A」）。
縦に積むと郵便番号の欄まで箱の幅いっぱいに伸び、欄の幅が「入れる長さ」の手がかりにならなくなる。

Group の中の Field は `flex: 1 1 var(--kh-field-min-width, 8rem)` で wrap する。basis を 0 から 8rem に
変えても、等分（姓・名）は basis がそろっているので変わらない。落ちた行の間は Group を重ねたときと同じ 12px。
広い箱の story と会員登録の画面では、どの行も 1 行のままなのを測った。

## 任意の印（2026-11-14）

2026-09-23 の「未決: 任意の印」の答え。「灰色の塗り / 線だけ / 文字だけ」を必須と並べて、灰色の塗りにした
（あさひ「A でいい」）。必須と同じ形にしておくと、並んだときに印として同じ場所を見れば済む。文字だけは
必須だけがバッジになって形がばらつく。

どちらに印を付けるか（必須だけ / 任意だけ / 両方 / 少ない方）は調べた先でも割れていたので、kohaku は
決めない。opt-in で、ラベル（legend）に `data-optional` を付ける。Ark の fallback は data-part を持たず
CSS で狙えないので使わない。Ark のラベルは required のとき `data-required` を持つので、
`:not([data-required])` で両方付けたときは必須だけが出る。

地は S2（surface-muted）。Badge と同じ S3 の上の fg-muted は light で 4.29:1 で AA を割る。Badge のように
文字を fg-body にすると必須より濃く見えるので、地を薄くした（light 4.53 / dark 5.09）。

## 新しい申請の画面（#/new）で見つけた穴（2026-11-14）

会員登録・設定の次に、経費の新しい申請の画面を作った。日付・区分・金額・領収書を 1 つのフォームに混ぜた。

- **Select・DatePicker のラベルが 4px 高かった**（25px、Field は 21px）。line-height が抜けていて、欄どうしの
  間隔が場所でばらついた。ラベルの見た目を field.css の 1 か所にまとめた
- **Select の invalid で枠が赤くならなかった**（Story の Invalid も同じだった）。Input と同じ指定を足した
- **任意の印が Field のラベルにしか効かなかった**。どのラベル（legend）にも効くようにした。RadioGroup の
  ラベルだけ flex でなく印が 4px に寄るので、ほかと同じ flex + gap にした
- 必須の印とエラー文言を Select に出すには、Field で包む（Ark の Select は Field と連携する）。kohaku で
  別の仕組みは作らない（Ark にあるものは自作しない）

### DatePicker を Field とつなぐ（2026-11-14）

DatePicker には必須の印もエラー文言も出せなかった。Ark の Select・RadioGroup・FileUpload などは Field と連携
するが、DatePicker だけはしない（Ark 5.39 / Zag 1.43）。書き味レイヤーで Field の文脈を読み、Select と同じ
もの（状態・ラベルと入力欄の紐付け・aria-describedby / aria-errormessage）を DatePicker に渡した。
これで書き方が Select とそろう（Field で包み、ラベルに `<Field.RequiredIndicator />`）。
label は文字列から ReactNode に広げた（Vue は `#label` スロット）。必須の Field では Label に data-required を
付け、任意の印が出ないようにした。React と Vue で属性が一致することを測った。

あわせて、invalid のとき枠を赤くする CSS が一度も効いていなかった。`root[data-invalid]` を見ていたが、
Ark は invalid を input にだけ付ける。`control:has(input[data-invalid])` に直した（Story の States の「エラー」も
これで赤くなった）。Ark が Field と連携するようになったら、書き味レイヤーの受け渡しは消す。

### Button に asChild（2026-11-14）

一覧の「新しい申請」は画面を移る操作なので `<a>` にしたかったが、Button には Link のような asChild が
無かった。`<button>` で移動すると、新しいタブで開く・URL をコピーするができない。Link と同じ作りで
asChild を足した（見た目の属性だけ渡す。type と loading はリンクに無いので渡さない）。`<a>` の下線は
button.css で消す。<button> と `<a>` で大きさ・文字の位置・色が同じことを測った（React / Vue とも）。

Vue では IconButton → Button と slot を中継すると中身が Fragment に包まれて届き、asChild が空振りした。
Fragment をほどく `firstElement` を作って Button・Icon・Link で共有した。

## ページ見出しを 20px に（タイプスケールに 1 段足した。2026-11-14）

examples のページ見出しが 24px で「でかい」、16px にしたら右のボタン（40px・文字 14px）と並んで
「小さすぎる、高さがそろっていない」となった。16 / 20 / 24 を、見出しの行の高さをボタンと同じ 40px に
そろえて経費一覧に縦に並べ、20 にした（あさひが B）。行の高さを 40px にしたのは、上・中央・下の
どれでそろえても見出しの文字の下に空きが足され、カードまでの間隔が 32px より広く見えたため。
ボタンが無い画面でも同じ高さにして、見出しの下の空きを画面ごとに変えない。

12 / 14 / 16 / 24（freee Vibes と同じ形）から 20 を足して 12 / 14 / 16 / 20 / 24 にした。
名前は小さい順に並ぶよう `--kh-text-xl` を 20 にし、24 を `--kh-text-2xl` にずらした（使っていたのは
大きな数字と会員登録の見出しだけ）。24 は大きな数字と、ログイン前の 1 画面だけのページの見出しに残す。

## examples: 見出しの下の空き（2026-11-14）

見出しの行（40px）の下は 32px だと空きすぎ（あさひ）。24px も試して、16px にした。まとまりの間（カードの下）は
32px のまま。設定だけはタブが次に来るので、箱の間を 16px にすると「すごく空いて見える」。タブは高さ 40px の
真ん中に文字があって上の縁が見えず、文字まで 27px 離れていた。箱の間を 4px にして文字まで 15px にした
（ほかはカードの枠まで 16px、ラベルの文字まで 18px）。数字でそろえず、次に目に入るものまでの距離でそろえる。

## Avatar を足した（2026-11-14）

メンバー一覧（#/members）を作ったら、表の利用者のアイコンを画面側で自前の CSS で書くことになった
（サイドバーの「あ」も同じ）。Ark に Avatar があるので CSS を当て、書き味レイヤーで Image / Fallback の
組み立てを隠した（`<Avatar name src />`）。見た目は画面側で使っていた丸をそのまま引き継いだ
（32px・neutral-soft の地・fg-body の文字＝Badge の灰色と同じ組。dark も同じ組なので文字は 4.5:1 以上）。

- 1 文字目は名前の最初の文字（和文なら姓の 1 文字目）。和文の縦位置は「あ」で 0.25px 上、「山」で 0.125px 上、
  欧文「A」で 0.125px 下（4 倍で測った）。補正はいらない
- 名前の文字と並べるのがふつうなので既定で aria-hidden。単独で置くときは外して aria-label
- 大きさは 1 つだけ（`--kh-avatar-size` の fallback 2rem）。ほかの大きさは使う場所が出てから

## Steps を足した（2026-11-14）

申請の詳細の画面の承認状況を、行を並べただけで出したら「段階に順番があり、いまどこまで進んだか」が
伝わらなかった（あさひ「申請とか部署承認は何なの？ただの文字で書いていいの？」）。今の行 / 縦のステップ /
横のステップを並べて、縦にした（あさひが B）。段階が増えても縦に伸びるだけで、狭いカードに収まる。

Ark の Steps は入力を段階に分ける画面のための部品で、List が tablist・Trigger が tab になる。表示するだけの
経路に使うと、読み上げでタブの並びになってしまう。振る舞いを持たないので kohaku が持つ（Group・Card と同じ）。

- 状態は丸の形と色: 完了 = success の塗り + ✓ / いま = warning の輪 + 点 / 差し戻し = danger の塗り + × / まだ = border-strong の輪。
  色はバッジと同じ意味。形も変えるので色だけに頼らない。丸は aria-hidden で、状態の文字は中身に書く
- 線は丸の下端から次の丸の上端まで（すき間 0）。済んだ段階から出る線だけ success
- 丸は 1 行目の文字の中心にそろえる（`(1lh - 丸) / 2` 下げる。ずれ 0.00px）
- **見送り**: いまの段階の黄（warning）の輪は白地で 3:1 に届かない（WCAG 1.4.11）。状態は文字でも書くので
  丸だけで伝えているわけではない。気になったら輪を warning-deep にする

examples の日付は yyyy/MM/dd にそろえた（あさひ「少なくとも yyyy/MM/dd」）。

### Badge の文字を 0.5px 下げた（2026-11-14）

承認経路の比較で「バッジが真ん中からずれている」（あさひ）。測るとバッジの文字が箱の中心より 0.5〜1.0px 上
だった（和文のインクは箱の中心より上に出る。Button や Input には補正があったが Badge には無かった）。
上の余白を 0.5px 増やし下を 0.5px 減らして、高さを変えずに文字だけ下げた（`--kh-badge-optical-shift`）。
ページ上の位置の端数を 0 / 0.25 / 0.5 / 0.75 で測ると、補正前 −1.0 / −0.5 / −0.5 / −0.5px →
補正後 0 / −0.5 / −0.5 / +0.5px。文字は 1px 単位で描かれるので、±0.5px がこれ以上詰められない幅。

承認経路の状態もバッジにした（色の意味がほかの状態の表示とそろう）。段階名とバッジの行は高さを 1 行に
固定し、丸・段階名・バッジの中心を 0.00px でそろえた。

## DescriptionList を足した（2026-11-14）

申請の詳細の「申請者：山田 太郎」のような並びを、画面側の CSS で 2 回書いていた（一覧の詳細ダイアログと
詳細の画面）。「項目名を値の上に置いて 2 列」と「項目名を左に置いて 1 項目 1 行」を並べて、左にした
（あさひが B）。項目名が縦にそろって探しやすい。名前は freee Vibes に合わせた。Ark には無い。

- 項目名の列 8rem、行の間 12px、区切りは余白（線より先に余白）。文字は本文と同じ 14px
  （比較のときは利用側の 16px を受け継いでいた）
- 項目名は値の 1 行目とベースラインでそろえる（subgrid + align-items: baseline）。値が折り返しても 1 行目に付く
- アイコンと名前を横に並べた値だと、横に並べた箱の基準線がアイコンの中の 1 文字目で決まり、項目名が 2px 上に
  出た。アイコンを文字と同じ行に置く方法も試したが、`vertical-align: middle` は 1.8px、`baseline` は 1.5px
  アイコンが下に出た（和文の中心は欧文の基準で決まる位置より上）。その行だけ `align="center"` で真ん中に
  そろえることにした（項目名・アイコン・名前とも 0.00px）

### Steps の文字を 14px に（2026-11-14）

段階名（部署承認など）が「デカい。そんなに重要な情報じゃない」（あさひ）。Steps が文字の大きさを持たず、
利用側の 16px を受け継いでカードの見出しと同じ大きさになっていた。DescriptionList と同じ見落とし。
本文と同じ 14px を Steps 自身に持たせた（部品は base.css に頼らない）。

### base.css で本文を 14px に（2026-11-14）

base.css は行間やフォントを body に広げていたのに、大きさだけ広げていなかった。部品に入っていない文字は
ブラウザの既定の 16px になっていた（詳細の画面の領収書の一覧など）。body に本文の 14px を足した。
examples の 6 画面で、足す前と後の全部の文字の大きさを比べ、変わったのは領収書の一覧（狙いどおり）と
ロゴの「Keihi」だけ。ロゴは大きさを受け継いでいただけなので、画面側で 16px を書いた。
部品は base.css に頼らない方針のままで、Steps・DescriptionList は自分で 14px を持つ。

## Stepper を足した（2026-11-14）

カード明細の取り込み（examples の #/import）を作った。ファイル選択 → 内容確認 → 完了の 3 段階で、
上に段階を出す。これは Ark の Steps の守備範囲（入力を段階に分ける画面）なので、Ark の Steps に CSS を当てた。
表示だけの経路（承認経路）は今までどおり kohaku の Steps。

- **形は 3 つを実際の画面に縦に並べて B（あさひ）**: 番号の丸の下に段階名、丸どうしを線でつなぐ。
  A（丸の右に名前）/ C（丸なしで上の帯）より B。freee Vibes の Stepper も同じ形だった
- **名前は Vibes に合わせて Stepper。** kohaku の Steps（表示だけ）と同じ名前は使えない
- 段階は同じ幅に割り、丸と名前はその真ん中。線は丸の右から次の丸の左まで（丸とのすき間 8px）
- 色は accent だけ。承認経路の Steps は状態（完了・差し戻し）を緑や赤で示すが、こちらは
  「自分がどこまで進めたか」なので状態の色は使わない
- 済んだ段階は ✓、番号は文字色を透明にして残す（幅も読み上げも変わらない。丸は aria-hidden）
- 既定で linear。Ark は linear だと番号を押しても飛ばず、いまの段階以外は tabIndex -1 になる。
  進む・戻るは画面のボタンで step を変える
- 番号の縦位置は丸の中心から 0.375px 上（4 倍・ページ位置の端数 4 通りの平均）。0.5px 未満なので補正しない
- まだの段階の輪は border-strong で 3:1 に届かない。入力欄の枠線と同じ Known Gaps の範囲（番号の文字は 4.5:1 以上）

### 名前を入れ替えた: Stepper → Steps、Steps → Timeline（2026-11-14）

あさひ「Ark UI で steps なら steps なのでは」。kohaku の部品は FileUpload・Progress・Pagination と
Ark の名前のままなので、Ark の Steps を当てたものは **Steps**。名前が埋まっていた表示だけの経路
（承認経路）を **Timeline** に改名した（Chakra・Mantine と同じ呼び名。丸と線で縦につなぎ、担当者と日付を並べるもの）。
属性は `data-kh="timeline"` / `data-kh="timeline-item"`、L3 は `--kh-timeline-*` / `--kh-steps-*`。
上の 2 つの節の「Steps」「Stepper」は当時の名前。

## Select に size を足した（2026-11-14）

取り込み画面の表で、行ごとに科目を Select で選ばせたら、行 48px に Select 40px で上下 4px しか空かず窮屈だった。
40 / 36 / 32px を実際の表で縦に並べて **36px（あさひが B）**。Input の sm と同じ値なので、表の中に Input と
Select を並べても高さがそろう。

- 大きさは Trigger に付ける（`<Select.Trigger size="sm">`）。高さを持つのは Trigger で、Input も入力欄そのものに付けている
- 値は Input の size と同じ（sm 36 / md 40 / lg 44px、sm は左右 12px）。--kh-field-* を Trigger の上で差し替えるだけ
- 高さが偶数 px ずつ変わるだけなので、文字の縦位置（中心から -0.5px）は md と同じ

### Select が並ぶ列のただの文字は、Select の中の文字にそろえる（2026-11-14、examples）

取り込み画面の科目の列は、大半の行が Select で、取込済みの行だけただの文字。ただの文字は枠の左端（見出しと同じ線）に
出て、ほかの値より 13px 左にずれていた。列は値を縦に追って読むので、**値の線（枠の中の文字の頭）に乗せる**（あさひが B）。
見出しと枠の左端はそろったまま。逆にただの文字が大半で Select がたまに混ざる列なら、ただの文字の線のほうが強いので寄せない。
画面側の CSS（枠 1px + sm の左の余白 12px）。同じことが別の画面でも要ったら kohaku に持たせる

## Table に合計の行（tfoot）と行の見出しの見た目を足した（2026-11-14）

レポート（examples の #/reports）で部署別・科目別の集計表を作ったら、合計の行（tfoot）に見た目が無く、
ほかの行と見分けがつかなかった。上に線だけ / 上に線 + 表頭と同じ地 / 上に線 + 太字 を実際の表で縦に並べて
**表頭と同じ地（あさひが B）**。表頭と対になって表の上下が閉じる。太字は列の幅が変わるので使わない。

- 行の見出し（`<th scope="row">`）はブラウザの既定で太字になっていた。ほかのセルと同じ文字にする
  （見出しであることは読み上げに任せる）。比較の 3 つとも太字をやめた状態で見せた
- tfoot の最後の行は下の線を消す（表の枠と二重になる）

## ラベルの無い Progress は数字を棒の右に置く（2026-11-14）

レポートの構成比の列に Progress を置いたら、数字（58%）が棒の上に乗って 2 段になり、整数に丸められて合計の
「100.0%」と桁がそろわなかった。今のまま / 棒の右に数字 / 数字だけ を実際の表で縦に並べて **棒の右に数字（あさひが B）**。
1 行に収まり、数字の列が合計まで縦にそろう。棒があるので大きいところが一目でわかる。

- 切り替えは CSS だけ。数字を出していてラベルが無い（`:has(value-text):not(:has(label))`）ときに 1 行にする。
  ラベルがあるとき・数字を出さないときは今までどおり
- 数字の幅は固定（L3 `--kh-progress-value-width`、既定 3.5rem）。行が変わっても棒の長さと数字の右端がそろう
- 1 行のときの数字は表の数字と同じ 14px・本文の色（ラベルがあるときの数字は補助なので 12px・薄い色のまま）
- 小数の桁は利用側が Ark の `formatOptions` で決める（examples は小数 1 桁）

### 通知の一覧は表で組む（2026-11-14、examples）

通知（#/notifications）を、日付ごとに区切った一覧（未読の印・種別のバッジ・内容・時刻を 1 行に並べる）で組んだら、
種別のバッジの幅（承認 / 承認依頼）で内容の頭が行ごとにずれた。日時・種別・内容を列にした Table と並べて **表（あさひが B）**。
列なので頭がそろい、1 セル 1 値の方針ともそろう。一覧の部品は kohaku に足さない（要らなかった）。

## IconButton に未読の点（indicator）を足した（2026-11-14）

通知の画面を作ったら、ヘッダーのベルを見ても未読があるかわからなかった。点（青）/ 点（赤）/ 件数（赤）を
ヘッダーと同じ並びで縦に並べて **点（青）（あさひが A）**。未読があることだけ伝われば足り、件数は行き先の
「未読（3）」で見られる。赤は kohaku では失敗・危険な操作の色なので、通知の印に使うと意味が混ざる。

- `<IconButton indicator>` で `data-indicator`。点は `::after` で、アイコンの右上の角（端から高さの 1/4）に置く。
  アイコンはボタンの高さの半分なので、xs〜lg のどれでも角に来る
- 点は読み上げないので、label に状態を書く（examples は「通知（未読 3 件）」）
- 地の色の縁取り 2px でアイコンの線と切り離す（L3 `--kh-button-indicator-ring`、大きさは `--kh-button-indicator-size`）
- Ark に該当する部品は無い（見た目だけ）

## Switch の読み上げと、ラベルを出さないときの位置を直した（2026-11-14）

勘定科目（examples の #/categories）で、表の「有効」の列にラベルなしの Switch を置いたら 3 つ出た。

- **「チェックボックス」と読まれていた。** Ark の入力は type="checkbox" のままで role が無い。書き味レイヤーで
  role="switch" を付けた（React / Vue。ラベルのある Switch も同じ）
- **ラベルなしだと名前が入力に届いていなかった。** aria-label は Root の <label> に付くだけで、入力は
  出していない Label の id に aria-labelledby で結ばれていた（Chromium は外側の <label> から拾って
  読めていたが、たまたま）。aria-label を画面に出さない Label（visually-hidden・aria-hidden）にして、
  Ark の結び付けのまま名前が届くようにした。aria-hidden は文字として 2 回読ませないため
  （aria-labelledby は aria-hidden の要素も名前に使える）。aria-labelledby を undefined で消す方法は、
  Ark が undefined を無視して効かなかった
- **表のセルで中心から 1.5px 上にずれた。** ラベルなしは inline-flex で、行の中でベースラインに乗っていた。
  ブロック（flex + fit-content）にしてセルの縦中央に任せ、ずれ 0。画面に出さない Label は
  「ラベルあり」の判定から外す（数えると右端寄せの grid になる）

### Tooltip を反転した面（黒地に白文字）にした（2026-11-14）

2026-10-31 に白地と黒地を並べて白地にしたが、勘定科目の列の見出しの「?」で実際に使うと、表や本文の上で
面に紛れて読みにくかった（あさひ「黒字に白文字じゃないとみづらい」）。反転した面にした。

- L2 に `--kh-color-inverse` / `--kh-color-inverse-fg` を足した。light は GY10 に白、dark は S1 に GY10（明るい面に反転）
- 線は消した（地の色で縁が出る）。高さが 2px 減ったので和文の補正を測り直し、ずれは平均 +0.125px（4 倍・位置の端数 4 通り）。補正値はそのまま
- L3 `--kh-tooltip-bg` / `--kh-tooltip-fg` で個別に戻せる

### 右寄せの列に空きを持たせない（2026-11-14、examples の勘定科目）

勘定科目の表で「税区分が広すぎて、右の 2 列がギチギチ」（あさひ）。原因は 2 つ重なっていた。

- **右寄せの列（上限額）の空きは、金額の左に出る。** 税区分の文字の後ろに上限額の列の空きがつながって
  税区分が広く見え、金額は列の右端で隣の有効に詰まる。列の幅をどう配っても、右寄せの列に空きがある限り変わらない
- **有効と操作は data-fit で、余りを 1px ももらえなかった。**

上限額を金額ぴったりの幅にし、余りは科目名・税区分・有効で分け、有効はスイッチを列の真ん中に置いた（あさひ「よっぽどマシ」）。
途中、余りを 1 か所に集める案・全列に均等に配る案を出してあさひを混乱させた。**表の見え方は列の幅ではなく、
空きが「文字のどちら側に出るか」で決まる。** 右寄せ・左寄せ・中央を見て空きの出る場所から考える。

kohaku に「数値の列は既定で中身の幅」を入れるかは未決（経費申請の一覧の金額・レポートの表も右寄せの列に空きがある）。

#### 「右寄せの列は既定で中身ぴったり」は kohaku に入れない（2026-11-14）

経費申請の一覧とレポートで、今の形と並べた。

- 経費申請の一覧: 金額の列が 135 → 91px になり、空きが科目の右に移っただけ。ほぼ変わらない
- レポート: 件数・金額・前月比が縮み、余りを部署の列が全部吸った（617px）。構成比の棒も 152px に縮み、
  勘定科目で避けた「1 列に余りが集まる」形になった。今の形（右寄せの列が並び、間がそろう）のほうが読める

右寄せの列が隣り合う表では、空きは数字の左に出ても隣の数字との間なので困らない。困るのは、左寄せの文字の列と
右寄せの列が隣り合って、空きが片側に寄るとき。表ごとに見て、画面側で決める。

### Table に列の揃え（data-align）と、セルの中の HStack を足した（2026-11-14）

あさひ「とにかく見やすい表を作れるように。柔軟に対応できるように」。勘定科目で画面側に書いた CSS（nth-child の幅・
スイッチの中央寄せ・見出しと「?」の並べ方）を、属性だけで書けるようにした。

- `data-align="center" | "end"`。セルの中の箱（ラベルなしの Switch のような、幅が中身だけのブロック）も同じ側に寄せる。
  数字は今までどおり data-numeric（右 + 等幅数字。中の箱も右に寄せる）
- セルの直下の HStack は inline-flex にして、セルの揃えに従わせる。見出しの横の「?」はこれで並べる
  （文字の行に IconButton をじかに置くと、行が広がって文字が 1.3px 上に寄った）
- 幅は新しい属性を作らず、素の `style={{ width }}` で決める（割合でも rem でも）。考え方は table.css の先頭と
  Storybook の Columns に書いた: **空きは揃えの反対側に出る**
- 勘定科目は app.css の CSS を消して属性に置き換え、見た目は同じ（スイッチの中心のずれ 0）。ほかの画面の列の幅は変わらない

### Badge と Card をマークアップの契約（v0）に合わせた（2026-12-14）

hisui と同じマークアップに CSS を当てて、読み込む CSS だけでデザインシステムを入れ替えられるかを試すため
（取り決めは `docs/contract.md`）。見た目は変えていない。Storybook の Badge・Card と、Badge・Card を使う
Table / Menu / Tag / Timeline / Spinner のストーリーで、直す前と後の computed style と矩形を light / dark で比べて差は 0。

- **Badge の `variant` を `tone`（色の意味）と `emphasis`（塗り方）に分けた。** 1 つの variant に色と塗り方が
  混ざっていた（accent だけ塗り、outline だけ線、ほかは淡い地）。既定は neutral の subtle
- **accent の淡い地（tone="accent" だけ）は用意しない。** 近い色の `--kh-color-accent-subtle` は選択した行の帯の色で、
  意味が違う。tone="accent" だけを渡すと neutral の見た目になる。必要になったら足す
- **solid は accent だけ。** danger などの塗りのバッジは今の画面に無い
- **props の型は契約の値をすべて受ける**（surface / plain なども）。kohaku が見た目を用意していない値は既定の見た目になる。
  CSS を hisui に差し替えたとき、同じマークアップで hisui の値が使えるようにするため
- **Card の子にも `data-scope="card"` を付けた。** 子孫セレクタ（`[data-kh="card"] [data-part="title"]`）をやめ、
  要素単体で当てる。divided だけは root の状態を見るので子の結合子が残る（Card は Portal に飛ばないので困らない）
- Card の子は `[data-scope]` になったので、`part.css` の土台（`font: inherit` など）が当たるようになった。
  title・description は自分の CSS で上書きしているので見た目は同じ
- Card の `data-emphasis` / `data-size` は用意していない（今の 1 種だけ）

### 契約の更新に合わせた追加（2026-12-14）

`docs/contract.md` が更新された（tone は emphasis なしで 6 つとも描き分ける / マークアップ層は契約の値をすべて受ける /
CSS はタグ名で当てない）のに合わせた。上の「accent の淡い地は用意しない」「solid は accent だけ」のうち、前者は取り消し。

- **Badge の tone="accent" に淡い地を足した（仮）。** `--kh-color-accent-soft` / `--kh-color-accent-deep`。
  light は P3 地 / P10 字（7.07:1）、dark は P8 地 / P1 字（7.48:1）。info（P1 / P8、dark は P10 / P2）が同じ青なので、
  見分けやすさを優先して 1 段ずつ濃い組を選んだ。候補は P2 / P7、P3 / P10、P2 / P10 の 3 つを playground に並べた
- **この色は未決。** あさひ「あとで正確には決めるから、ここでは良しなにやって」。比較セクションは playground の先頭に
  残してある。決めたら tokens を直し、比較セクションを消す。info を青以外にする選択肢もある（そうすれば accent は P2 / P7 の控えめな組でも見分けられる）
- **Badge / Card の size と Card の emphasis を props に足した。** CSS はまだ当てていない（属性が出るだけ）。
  値の型（Tone / Emphasis / Size）は `types.ts` に置いた。Size は既存の型と同じ 4 段だったので共用した
- **Card の title の要素は `asChild` で替える。** Button / Link / Icon と同じ作法。`as="h2"` のような props は
  kohaku のどの部品にも無いので足さなかった。React と Vue で同じ（Vue は `as-child`）

### kohaku と hisui の CSS の差し替えを確かめるページ（2026-12-14）

`playground/react/swap.html`（`pnpm dev:react` → http://localhost:5174/swap.html）。同じ `@kohaku/react` の Badge と Card を
左右の iframe に置き、左は `@kohaku/styles`、右は hisui の CSS の書き写し（`playground/react/src/swap/hisui/`）だけを読む。
2 つの CSS が同じ文書に入らないよう、iframe ごとに別の文書にした。playground に置いたのは、契約が固まるまでの作業台だから。

- **テーマの切り替え方が違う。** kohaku は `<html data-theme="dark">`、hisui は `.dark` クラス（どの要素にも付けられる）。
  ページ側で両方に合わせて切り替えている。地の色（kohaku は `--kh-color-canvas`、hisui は `--hs-color-canvas`）もページ側で当てている
- **ページ全体の文字組みが入れ替わらない。** kohaku は base.css が body に行間 1.75・14px を持たせるが、hisui は持たない
  （周りから受け継ぐ前提）。hisui 側では Card の本文が 16px・行間 normal になる
- **hisui の書体（Wix Madefor Text）は CSS に入っていない。** フォントのファイルを別に読まないと system-ui で表示される
- **契約の外の部品は当たらない。** Button（`data-kh="button"`）と Actions（`data-kh="actions"`）は hisui 側でブラウザ既定の見た目になり、
  footer の `Actions align="between"` も効かない
- 入れ子の Card は、両方とも外側の状態（size・emphasis・divided）が中に漏れない。h2 に替えた title は両方とも h3 と同じ見た目

### ダークテーマを任意の要素で効くようにした（2026-12-14）

契約の 3 章（`data-theme="dark"` を付けた要素の中を dark にする）に合わせて、tokens.css の `:root` を `:root, [data-theme]`、
`:root[data-theme="dark"]` を `[data-theme="dark"]` にした。

- **light の宣言も `[data-theme]` の要素ごとにやり直す。** custom property は宣言された要素で `var()` が解決されて受け継がれるので、
  `--kh-color-link: var(--kh-color-accent)` のような合成は、テーマを替えた要素で組み直さないと外側のテーマの値のまま残る。
  dark の中に `data-theme="light"` を置けば light に戻る
- 確かめたこと: Storybook の Badge・Card で、要素ひとつに `data-theme="dark"` を付けたときと、html に付けたときの色が一致する
  （dark の中に light を置く形も一致）。html に付けたときの見た目は前と同じ（差 0）
- **文字色と地の色は受け継がれたまま。** Group のように自分で色を持たない箱は、外側（body）の文字色のままになる。
  範囲だけ dark にするときは、その要素に `color` と `background` をページ側で当てる（body に当てているのと同じ）
- **Portal で `<body>` 直下に飛ぶ部品（Dialog・Menu など）は、範囲の外に出るので light になる。** 範囲だけ dark にする使い方では、
  Portal の行き先をその要素の中にする
- 利用側が `:root { --kh-color-accent: … }` で L2 を上書きしていると、`data-theme` を付けた要素の中では kohaku の値に戻る。
  上書きは `:root, [data-theme]` に書く

### 起点の部品の文字組み（同日）

契約の 3 章「起点の部品は書体・文字サイズ・行間を自分で持つ」を確かめた。part.css の起点の指定は書体・行間・字送りを持つが、
文字サイズは持っていなかった。

- **part.css には足さず、Card の root に `font-size: var(--kh-text-md)` を足した。** part.css で全部の起点に持たせると、
  Link のように文の中に置く部品が、周りの大きさ（12px の補足文など）を無視して 14px になる。Badge・Button などは
  もともと自分で持っている。base.css を読むページでは body が 14px なので、見た目は変わらない（差 0）
- 契約の決まりは、文の中に置く部品（Link・Icon）には当てないほうがいい。brain-db に伝えた

### 契約 v1（Button / IconButton / Actions / Stack / Icon）に合わせた（2026-12-14）

`docs/contract.md` の v1 に合わせて、5 つの部品を `data-scope` / `data-part` と契約の軸に移した。
Storybook の全 164 ストーリーで、直す前と後の computed style と矩形を light / dark で比べた。差は次のものだけ:

- 処理中のくるくるの要素が無くなった（くるくるは CSS が描く。下）
- Icon の Default（文の外に置いた Icon）が 16px → 14px（契約の「指定が無いときは 1em」。周りは 14px）
- ストーリーの説明の文字（IconButton の「variant」→「tone / emphasis」、Stack の Gap の「gap={4}」→「gap="md"」）と、Button の States に足した段
- Spinner の回転中の矩形の 0.1px の揺れ（測るたびに出る）

判断:

- **Button の既定（tone なし）は、今までどおり青の塗り。** tone="accent" も同じ青。tone="neutral" の塗りは反転した面（Tooltip と同じ `--kh-color-inverse`）。
  契約は「指定なし」と「neutral」を別のものとして扱うので、kohaku の Badge（指定なし = neutral）と既定の意味が違ってよい
- **success / warning / info の塗りを足した。** status の塗りの色（`--kh-color-success` など）をそのまま使う。
  **info（P5）は light で accent（P7）と近い（仮）。** Badge の accent と同じ「info が青」の問題で、info の色を決めるときに一緒に見直す
- **outline / ghost に tone を付けると、文字の色が tone になる**（線は今までどおり border-strong）。tone の文字の色は「地の上の文字」の色
  （danger は `--kh-color-invalid`、ほかは `*-deep`）。tone を付けないときは今までどおり
- **subtle / surface / plain は用意していない**（solid になる）
- **処理中のくるくるは `::before` の `mask` で描く。** 絵は `--kh-glyph-spinner`（SVG の animate で弧を伸び縮みさせる）、回転は CSS。
  Spinner と同じ動きで、動きを減らす設定では弧を止めて 2.4s で回す（`--kh-glyph-spinner-still`）。読み上げは aria-busy に任せ、
  今までの「処理中」などの読み上げ（loadingLabel）は無くなった。examples の loadingLabel も外した
- **押せない状態は `:disabled` / `aria-disabled="true"` に当てる（契約）。ただし処理中（aria-disabled を付けている）は薄くしない**
- **VStack / HStack は Stack の薄い別名として残した。** 向きだけを決め、既定は Stack と同じ（gap は md、折り返さない）。
  freee Vibes と同じ名前で読みやすいため。今までの HStack の既定（8px・折り返す）は、使っている箇所に `gap="xs" wrap` と書いて残した
- **gap の名前と長さ:** none 0 / 2xs 4 / xs 8 / sm 12 / md 16 / lg 24 / xl 32 / 2xl 48px。今使っている番号（0/1/2/3/4/6/8）を順に当て、
  2xl のために `--kh-space-12`（3rem）を足した。20px（`--kh-space-5`）は Stack からは使えなくなった（使っている箇所は無かった）
- **Icon の大きさの既定は 1em**（契約）。Button などが `--kh-icon-size` を決めている場所は変えていない
- **Ark の部品に asChild で渡したときは、契約の data-scope / data-part を残す（契約 1 章の暫定）。** React は props より後ろに、
  Vue は `inheritAttrs: false` にして attrs を先に bind し、契約の属性を後ろに書いた。Badge / Card / Stack / Actions / Icon も同じにした。
  Ark の Trigger（Dialog・Menu・Popover・Tooltip）と Dialog の CloseTrigger に Button を渡して、開閉・Esc・外側のクリック・
  キーボード操作・フォーカスの戻りが直す前と同じに動くことを、React（Storybook）と Vue（playground）で確かめた。Ark は id で要素を探していた
- Card の footer の Actions は、契約の「部品をまたぐ結合子」（`[data-scope="card"][data-part="footer"] > [data-scope="actions"]`）で当てた
- Table のセルの中の HStack の扱い（行内の箱にする）は、`[data-scope="stack"][data-direction="row"]` に当てた

### 確認ページで v1 の差し替えを見た（2026-12-14）

hisui の CSS を v1（ashunar0/hisui の 9d9881c）に取り直し、`playground/react/swap.html` で左右を light / dark で比べた。
Button・Actions・Stack・Icon と、Card の footer の Actions は両側で当たる。前回の崩れ（テーマの切り替え方・契約外の部品・
hisui の文字組み・body だけの Card）は解消した。テーマはどちらも `data-theme` になったので、確認ページで hisui に付けていた `.dark` は外した。

残ったもの:

- **処理中のボタンが hisui で薄くなる（契約の問題）。** kohaku の書き味レイヤーは処理中に aria-disabled も付ける（5 章の読み替えのとおり）。
  契約は「CSS は aria-disabled="true" に押せない見た目を当てる」としているので、hisui は処理中を押せない見た目（opacity 0.5）にする。
  kohaku は処理中を除いている。処理中に aria-disabled を付けるか、押せない見た目から data-loading を除くかを契約で決める必要がある
- **kohaku の Stack と Actions は文字サイズを持っていない（kohaku で直すもの）。** 契約の 3 章では起点の部品は文字サイズを持つ。
  kohaku は base.css が body を 14px にしているので今は困らないが、base.css を読まないページでは周りの大きさになる
- 書体のファイル（hisui の Wix Madefor Text）は確認ページでは読み込んでいないので、hisui 側は system-ui で表示される（契約どおりページの責任）

### 処理中・アイコンだけのボタンの既定・並べる箱の文字組み（2026-12-14、契約の更新）

- **処理中:** 契約どおり data-loading + aria-busy + aria-disabled。押せない見た目は処理中を除く。kohaku はもともとこの形だった
- **アイコンだけのボタンは、emphasis を指定しなければ ghost**（契約）。`[data-icon]:not([data-emphasis])` を ghost と同じにし、塗りの hover から外した。
  塗りのまま残したい storybook / playground の IconButton には `emphasis="solid"` を書いた。Storybook で変わったのは
  IconButton の Default（青の塗り → ghost）と、States に足した「emphasis なし」の段だけ
- **Stack と Actions は文字組みを持たず、起点にも数えない**（契約の 3 章）。part.css の起点の指定から外し、
  Stack・Actions の中にある部品は、外にあるのと同じく起点として文字組みを始めるようにした。
  Storybook で変わったのは Avatar の字送りだけ（Stack の中で 0.28px → 0.24px）。今までは Stack が起点になって 14px の 0.02em を
  受け継いでいたのが、Avatar が自分の大きさ（12px）の 0.02em を持つようになった
- 確認ページの hisui の CSS を 4ac31df に取り直した。処理中のボタンは両側とも薄くならない（opacity 1）。emphasis なしのアイコンだけのボタンは両側とも ghost。
  12px・行間 1.2 の中に置いた Stack は両側とも周りのまま、Stack の中の Card と Badge は両側とも自分の文字組みを持つ

### 契約 v2（Alert）に合わせた（2026-12-16）

`data-kh="alert"` をやめ、すべての要素に `data-scope="alert"` を付けた。`variant` は `tone` に、`tone="soft"` は `emphasis="surface"` に替えた。
既定の見た目（中立の面で、色を持つのはアイコンだけ）と、actions を文の右に置く形は変えていない。

- **soft は subtle でなく surface にした。** 薄い地に同じ色の枠線が付く形で、hisui の Badge の surface と同じ意味のため
- **role は部品が付けない（あさひが了承）。** 読み上げが要るかは色の意味でなく、あとから表示されるかどうかで決まるため。
  examples で付けたのは取り込み画面だけ。読み込みが終わってから表示され、フォーカスも移らない。取り込む前に知らせたいので `role="alert"` にした。
  `alert` は要素が追加されたときに読み上げの対象になるので、空の入れ物は先に置いていない（入れ物が要るのは `status`）。
  新規申請と会員登録のエラーの一覧はフォーカスを移すので付けない。設定のダイアログの中の Alert は最初からあるので付けない
- **neutral の空の icon は表示しない。** 絵柄が無いまま塗られて、16px の灰色の四角が出ていた
- **列の間隔を gap から icon と actions の margin に替えた。** 省いた part の分の間隔が残らないので、`:has()` で列を 4 通り書き分けなくて済む
- **accent を足した（仮）。** 絵柄は Lucide の sparkles、アイコンの色は `--kh-color-accent`。surface の地と文字は Badge の accent と同じ組で、
  枠線の `--kh-color-accent-line`（light は P5、dark は P6）だけ足した。light の既定では info（P5）と色が近く、絵柄で見分ける。
  Storybook の Alert の Tones と Surface に 6 つ並べてある。絵柄はあさひが画面を見て決める
- **surface の neutral に地を付けた。** soft のときは tone を付けないと地が白いままだった。地は Badge の neutral と同じ、枠線は `--kh-color-border-strong`
  （`--kh-color-border` だと dark で地と同じ色になって見えない）
- **surface の中のリンクの色は、`--kh-color-link` を root で `currentColor` にして合わせる。** Link は契約にまだ無いので、Alert の CSS から直接指さない
- title は `p` から `div` にした（契約）

確かめたこと（Chromium）:

- Storybook の全 164 ストーリーを light / dark で比べた。Alert 以外の差は 0。Alert も、前からあったものは矩形と色の差が 0。
  ほかに WithActions に `Alert.Icon` を足した（tone を付けるなら icon も置く、という契約に合わせた）
- 同じ組み合わせを React と Vue で描き、DOM・computed style・矩形の差が 0

前から残っているもの: 既定の Alert のアイコンは、light の warning（1.72:1）と dark の success（2.00:1）・info（2.55:1）・danger（2.61:1）で 3:1 に届かない。
意味は文章が持つ前提で、今回は変えていない。

### 確認ページで v2 の差し替えを見た（2026-12-16）

hisui の CSS を afff209（Alert を契約 v2 に合わせたところ）に取り直し、`playground/react/swap.html` の左右を
Chromium・Firefox・WebKit の light / dark で測って比べた（契約の条件をスクリプトで確かめた。目では見ていない）。
v1 の部品と Alert は両側で当たり、契約の違反は下の箇条書きだけだった。

- **確認ページの kohaku 側は、reset と base を読まないようにした。** 今まで `@kohaku/styles` を丸ごと読んでいて、
  reset に頼った崩れが見えなかった。hisui 側と条件をそろえる
- **kohaku で直したもの: Alert の箇条書き。** reset を読まないページで、点と 40px の字下げが出ていた。alert.css が自分で消す
- **hisui に残るもの: 同じ箇条書き。** hisui には指定が無いので、点と 40px の字下げ、上下 14px の余白が出る。
  契約がまだ決めていない（6 章）ので、hisui の違反ではなく契約の問題
- hisui の Button の処理中のくるくるは、形と動きが `spinner.css` に移った。`button.css` だけを読むと表示されないので、写しにも入れた
- WebKit で確認ページの枠が 150px のままだった。高さの知らせを、送り元でなく左右の名前で見分けるようにした

デザインシステムの違いとして正しい差:

| | kohaku | hisui |
|---|---|---|
| Alert の既定の塗り方 | 中立の面。アイコンだけに色 | 地と枠線にも色（surface と同じ） |
| Alert の actions | 文の右 | 文の下 |
| Alert のアイコン | 16px。danger は ×、success は ✓ の形が少し違う | 20px。danger は ! |
| Button の既定 | accent（青） | neutral（黒） |
| Badge の emphasis | 既定のほかに solid（accent だけ）/ outline | 既定のほかに solid / outline / surface / plain |
| Button の emphasis | 既定のほかに outline / ghost | 既定のほかに subtle / outline / surface / ghost / plain |
| Stack の gap（none から 2xl） | 0 / 4 / 8 / 12 / 16 / 24 / 32 / 48px | 0 / 2 / 4 / 8 / 16 / 24 / 32 / 48px |
| Card の文字 | 14px | 16px |

見送り: ハイコントラスト表示（`forced-colors`）で、kohaku が mask で描く絵柄（Alert のアイコンなど）は背景と同じ色になって見えない。
hisui は `@media (forced-colors: active)` で色を指定している。kohaku は mask を使う部品すべてに関わるので、Alert だけでは直さなかった。
→ 同じ日に全部品で対応した（「ハイコントラスト表示に対応した」）

### Alert に list を足した（2026-12-16、契約 v3）

- **箇条書きを part にした。** `description > ul` とタグ名で当てていたのを `data-part="list"` に替えた。契約の 1 章（CSS はタグ名で当てない）に合い、
  hisui でも同じ見た目にできる。React / Vue は `Alert.List`
- **間隔は li の margin でなく list の gap で作る。** li は使う側が書く中身なので、属性を付けさせない
- 見た目は変えていない（Storybook と、examples の新規申請・会員登録のエラーの一覧で、矩形と色の差が 0）。
  `ul` を直接置いていた箇所は書き換えが要る。そのままだと項目の間隔が無くなり、reset を読まないページでは点と字下げも出る

### VisuallyHidden を契約に入れた（2026-12-16、契約 v3）

- **隠し方は契約が決める。** デザインシステムに任せると、差し替えたときに隠した文が画面に出る
- **Switch の画面に出さない Label は、VisuallyHidden で外から包む。** Ark の Label は `data-scope="switch"` を持っていて、2 組目を重ねられない。
  Label だけの属性（`data-hidden` など）を足す案は、隠す CSS が 2 か所に増えるのでやめた。
  包むと Label が root の直下から外れるので、「ラベルを出さない Switch」を見分ける `:has()` の条件も短くなった。
  入力の名前は Label の id で結ばれているので、包んでも変わらない

### Spinner を契約に入れた（2026-12-16、契約 v3）

- **中の svg をやめ、`::before` に mask で描く。** Button の処理中のために作った絵柄（`--kh-glyph-spinner`）をそのまま使う。
  止めた状態で前の svg と画素を比べ、16 / 24 / 32px とも差は 255 段階で 1 以下（Chromium・Firefox・WebKit）。3 つとも弧が伸び縮みする
- **root でなく `::before` に描く。** root に mask を掛けると、中の読み上げの文も切り抜かれて一緒に回る。
  ハイコントラスト表示に対応するときも、Button と同じく `::before` の `background-color` を替えるだけで済む
- **Toaster は Spinner を置かなくした。** 「::before では Spinner の動きが描けない」（2026-11-12）は、動く SVG を mask に使えば描けるので解消した。
  Toast の CSS が同じ絵柄を描く。素の Ark で組んだ Toast も同じ絵になり、代わりに回していた border の弧は無くした
- **role="status" は部品が付ける。** Alert と違い、Spinner はいつも処理中の状態を示し、場面で変わらないため。前からの動きのまま
- **読み上げの文は aria-label でなく、中に VisuallyHidden で置く。** 前からの形。あとから追加されたときに読まれるのは中の文のため
- **size は契約の値をすべて受ける。** xs と xl は用意していない（md になる）。sm / md / lg は変えていない
- Storybook の WithText と playground の「読み込み中…」の横の Spinner は、文言が重なるので `aria-hidden="true"` にした
- Button の中の Spinner は、直下に置いたときだけ文字の色になる（契約の 1 章。今まではどの深さでも当たっていた）
- Firefox では、Toast の読み込み中の絵が前より 0.5px 上に出る。mask が px 単位に丸められるため。success などのアイコンも mask で描いているので、種類の間ではそろう
- 確認ページで見た hisui 側（afff209 の写し。手元の main の f76fd4b でも同じ CSS）: Spinner は当たるが `data-size` が無く、全部 16px になる。
  VisuallyHidden と Alert の list は CSS が無く、隠すはずの文が見え、箇条書きに点と 40px の字下げが出る。どれも契約に足したばかりで、hisui がまだ対応していないもの

### ハイコントラスト表示に対応した（2026-12-16）

Windows のコントラスト テーマなど（`forced-colors: active`）。対応前は、mask で描く絵柄が全部、地と同じ色で見えなかった
（Storybook の全ストーリーを明暗で測って 228 個中 228 個。対応後は 0）。

- **部品ごとに書かず、`tokens.css` で L2 の色をシステムの色に差し替える。** 部品は色をすべてトークンで指定しているので、1 か所で全部に行き渡る。
  hisui のように部品ごとに書くと、部品を足したときに書き忘れる。部品の CSS に書くのは、淡い地が消えて形や状態が分からなくなるものだけ
  （Badge・Avatar の輪郭、Progress の溝、表の選んだ行、日付の範囲、エラーの枠）
- **書き忘れは `pnpm lint:tokens` で見つける。** L2 の色を足して forced-colors 側に書かないとエラーになる。
  部品の CSS が L1 を直接使うのもエラーにした（L1 は差し替わらない）。1 か所だけあった Tag の枠線は `--kh-color-border-tag` にした
- **部品ではブラウザの自動の置き換えを切る（`forced-color-adjust: none`）。** 切らないと、Chromium では塗った地の上の文字の後ろに
  地の色が敷かれ、選択中の項目やボタンの文字が消える。mask の絵柄と影も消える
- **利用側の中身は自動の置き換えに戻す。** Card や Dialog の中に利用側が直接置いた要素が対象。利用側が書いた色は kohaku では替えられないため。
  塗った地の上に文字を置く部品（Button・Menu の項目など）の中は戻さない
- **`!important` を付けた。** 利用側が `:root` で上書きしたブランド色より、利用者が選んだ配色を優先する
- 割り当て: 操作できるもの・選んだもの = Highlight、押せないもの = GrayText（薄くするのはやめる）、リンク = LinkText、
  danger などの塗り = CanvasText。種類は色で分けられないので、アイコンの形と文字で伝える
- **Menu と Select で指している項目の色を `--kh-color-highlight` に分けた。** ふだんは hover の地と同じ値。
  hover の地まで Highlight にすると、ボタンなどが当てただけで選択中に見える
- フォーカスの輪は 2px、枠に重ねる輪は 3px にする。エラーの枠を 2px の線で示すので、同じ太さだと見分けられなかった
- ネイティブの select の矢印は背景の絵で、システムの色を使えない。黒地でも白地でも 3:1 を超える灰色にした
- 確かめたのは Playwright のエミュレーション（Chromium、Firefox）だけ。Windows の実機では見ていない。
  Firefox のエミュレーションは Highlight と HighlightText の組がもともと 2.94:1 で、その組だけ 3:1 を割る（実際の色は利用者の設定で決まる）

### Link を契約に入れた（2026-12-16、契約 v4）

- **文字の大きさ・書体・行間・太さは持たない。** Icon と同じく文の中に置く部品で、周りに合わせる。
  今までは、kohaku の部品の外に置くと書体と行間だけ kohaku のものになっていた（12px・行間 1.3 の段落で、リンクのある行だけ高くなる）。`part.css` の起点から外した
- **`<button>` の既定の見た目を消す指定を、タグ名で分けずに全部に当てた。** 契約の 1 章（CSS はタグ名で当てない）に合わせるため。
  `<a>` にはもともと余白も枠も無いので変わらない
- **asChild では、`data-scope` / `data-part` だけを最後に書く。** ほかの属性は今までどおり、渡された要素に書いてあるほうが勝つ
- **「色のほかにも手がかりを付ける」を契約に書いた。** hisui が Link を作るときに、色だけの違いにしないため
- 見た目は変えていない（kohaku の部品の中と、base.css を読むページ）

### Breadcrumbs を契約に入れた（2026-12-16、契約 v4）

- **data-scope は単数形の `breadcrumb`、公開する名前は `Breadcrumbs` のまま。** hisui が単数形で公開する直前で、あとから変えると使う側に響く。
  kohaku の data-scope は部品の中にしか出てこない。使う側が書く名前は変えなくても差し替えに影響しない
- **区切りは今までどおり CSS が描き、`separator` を置いたときだけそれを使う。** 必ず要素で置く形にすると、`Breadcrumbs.Item` を並べるだけの書き方では
  部品が間に差し込むことになり、Fragment や条件で出し分けた項目を数え間違える。CSS だけにすると、hisui は公開した `Breadcrumb.Separator` を捨てることになる。
  `item + item` で描けば両方が成り立ち、hisui は CSS を足すだけで済む
- kohaku の React / Vue に Separator は足していない（使う場面が無い）。CSS は当たる
- **現在のページの `aria-current` を、`li` から中の `span` に移した。** hisui と同じ形。項目の枠ではなく、文字そのものに付く
- **`Breadcrumbs.Link` を足した。** 中の `<a>` をタグ名で当てるのをやめたので、ルーターの Link に属性を渡す入口が要る。
  `Breadcrumbs.Item` に `<a>` を直接書いていた箇所は包み直す（Storybook の 1 か所だけだった）
- 「…」の part（hisui の Ellipsis）は入れない。kohaku は省略せずに改行する。省略が要る画面では Button（アイコンだけ）を置けば足りる
- 見た目は変えていない

### Tag を契約に入れた（2026-12-16、契約 v5）

- **data-scope は `tag`。** Ark と hisui のどちらにも、この名前の部品は無い。hisui の TagsInput は `tags-input` で、
  `data-scope` を前方一致や部分一致で当てているセレクタも両方に無いので、混ざらない
- **軸（tone / emphasis / size）は入れない。** kohaku の Tag は 1 種類だけで、色や大きさを変える場面がまだ無い。
  色を付けると Badge と見分けにくくもなる。要るようになったら足す
- **part の名前は `type` と `remove` のまま。** Ark に合わせた `item-delete-trigger` などに替えることもできるが、
  TagsInput の part と同じ名前になって紛らわしい
- **「Badge と形で見分けられるようにする」を契約に書いた。** hisui が Tag を作るときに、Badge に × を足しただけの形にしないため（2026-11-12 の判断）
- props も見た目も変えていない。Storybook の全 165 ストーリーで、明暗とも差は 0

### DescriptionList を契約に入れた（2026-12-16、契約 v5）

- **`data-align` は kohaku だけのものにせず、契約に入れた。** 値が「アイコンと名前を並べた 1 行」かどうかは中身を書く人にしか分からず、
  CSS では見分けられない。ベースラインでそろえるデザインシステムなら、どこでも同じずれが出る。
  名前と値は Stack の `data-align`（交差軸の揃え）と同じ意味なので、新しい言葉も増えない。要らないデザインシステムは無視してよい
- **`item` の `div` を必ず置く形にした。** HTML では `dt` と `dd` を `dl` の直下に並べてもよいが、`div` で包む書き方とは混ぜられない。
  1 つにそろえると、CSS も 1 通りで済む
- **項目名の列の幅は契約に入れない。** 項目名を上に置くデザインシステムもありうる。kohaku は今までどおり `--kh-description-list-term-width`
- **ハイコントラスト表示で、値の中に利用側が置いた要素の色がシステムの色に替わっていなかったのを直した。**
  「利用側の中身は自動の置き換えに戻す」の指定が root の直下だけを見ていて、`dd` の中まで届いていなかった。`dt` と `dd` の直下を指すようにした
- props も見た目も変えていない。Storybook の全 165 ストーリーで、明暗とも差は 0

### Timeline を契約に入れた（2026-12-16、契約 v5）

- **`timeline` と `timeline-item` の 2 つに分けていたのを、`timeline` の 1 つにまとめた。** item は Timeline の外では使わない。
  契約の「1 つの部品に 1 つの data-scope」にそろえ、root / item / indicator / body の part にした
- **状態は `data-state` のままにし、`data-tone` にしない。** tone は色の意味で、状態は進み具合を表す。状態で変わるのは色だけでなく、
  丸の形（✓・×・点・輪）と、そこから出る線も変わる。tone にすると、`waiting` にあたる値が無く、
  「いま」が warning（黄）という kohaku の色の選び方まで、ほかのデザインシステムに決めてしまう。名前は Ark の部品の状態（`data-state`）とも同じ
- **丸は読み上げず、状態は中身に文字で書く。** 今までどおり。`aria-current="step"` とあわせて契約に書いた。
  丸に読み上げの文を持たせると、中身に「完了」のバッジを置いたときに二重に読まれる
- **ハイコントラスト表示で、中身に利用側が置いた要素の色がシステムの色に替わっていなかったのを直した**（DescriptionList と同じ原因）。
  `body` の直下を指すようにした
- ハイコントラスト表示では完了と差し戻しが同じ色の塗りになり、丸の中の ✓ と × で見分ける（Chromium と Firefox で、描いた結果を測って確かめた）
- props も見た目も変えていない。Storybook の全 165 ストーリーと、examples の申請の詳細で、明暗とも差は 0

前から残っているもの: 通常の表示の light では、いま（黄の輪、地と 1.72:1）と、まだ（灰の輪、1.50:1）の丸が 3:1 に届かない。
状態は中身の文字が伝える前提で、今回は変えていない。

### 確認ページで v5 の 3 部品を見た（2026-12-16）

`playground/react/swap.html` に Tag・DescriptionList・Timeline を足した。

- kohaku 側: reset と base を読まなくても、読んだときと矩形・色が同じ（Chromium・Firefox・WebKit の light / dark）
- React と Vue: 同じ内容で、DOM・computed style・矩形の差が 0（同じ 3 ブラウザ）
- hisui 側: 3 部品とも CSS がまだ無く、ブラウザの既定の表示になる。Tag の外すボタンは絵の無い小さなボタン、
  DescriptionList は値が 40px 字下げ、Timeline は番号付きの箇条書きで丸が出ない

### Table を契約に入れた（2026-12-16、契約 v6）

**素の `<table>` を包む形をやめ、行やセルも部品にした**（`Table.Row` / `Table.Cell` など。あさひが決めた）。
hisui がこの形で、契約の 1 章（CSS はタグ名で当てない）にも例外を作らずに済む。3 つの形を比べた。

| | 行やセルも部品 | タグ名で当てる例外を作る | 部品と素の書き方の両方 |
|---|---|---|---|
| 書き換え | 12 ファイル 300 要素 | ほぼ無し | 移した分だけ |
| 差し替え | できる | できる。hisui の表の CSS は 29 セレクタのうち 16 を直す | 素で書いた表はできない |
| 負荷 | 重くなる（下） | 変わらない | 部品の側は重くなる |

- **素の書き方は残さない。** 残すと CSS が 2 通りになり、素で書いた表だけ差し替えられない。素の `tr` に属性を自動で付ける方法も試したが、
  行を自作の部品に分けると、React でも Vue でも届かなかった
- **負荷:** React で 5000 行 × 8 列を一度に出すと、初回の配置が 206 → 294ms、HTML（圧縮前）が 0.7 → 2.3MB になる。1000 行なら初回の合計が 48 → 67ms。
  数千行を出す画面では、どの形でも仮想スクロールかページ送りが要る
- **行の見出しは `RowHeader`。** part は `cell` のまま、要素だけ `th` にする。見た目がほかのセルと同じで、読み上げだけが違うため
- **`scope` は部品が付ける。** 書き忘れないように、`Head` は `col`、`RowHeader` は `row`。渡せば替わる
- **並べ替えのボタン、1 行おきの塗り、固定の見出し、大きさ、hover を消す指定は足さない**（あさひが決めた）。使う画面がまだ無い。
  契約には「用意しなくてよいもの」として名前だけ残した。kohaku の部品は、これらの props も持たない
- **セルの中に別の表を置いても、外側の見た目が混ざらなくなった。** 前は `[data-kh="table"] td` が中の表にも当たり、高さ 48px と余白が付いていた。
  文字の大きさや揃えは、CSS の継承で中の表にも伝わる
- **文字サイズを、中の `table` でなく root に持たせた。** base.css を読まないページで、字送りが 16px を基準に決まり、0.28px のはずが 0.32px になっていた
- **ハイコントラスト表示では、表の要素もトークンの色で描く。** 前は中の `<table>` から先がブラウザの自動の置き換えに任されていた。
  利用側が書いた中身は、セルの直下から自動に戻す。選択中の行は今までどおり Highlight の枠で囲む

確かめたこと: Storybook の全 165 ストーリーと、examples の画面（行の選択、該当なし、取り込みの表を含む）で、明暗とも見た目の差は 0。読み上げの木も同じ。
React と Vue は 3 ブラウザで DOM・computed style・矩形が同じ（Checkbox の id とページ内の位置を除く）。

確認ページの hisui 側（f76fd4b の table.css）: 表の形、行の線、見出し、合計の行は当たる。数字の右揃え、中央揃え、選択中の行、該当なしの行、
行の見出しには指定がまだ無い（5 章の hisui の表）。

### 入力欄まわりを契約に入れた（2026-12-16、契約 v7）

Input / Textarea / Field / Fieldset / Group / Affix を `data-scope` に移した。`data-kh` はこれで無くなった。

- **Field は Ark のまま残す**（あさひが決めた）。hisui は自前の Field に替えたが、part の名前は `select-control` を除いて Ark と同じだった。
  離さなくても差し替えられるので、id と状態の受け渡しを自分で持つ理由が無い
- **入力欄の状態は `aria-invalid` などの標準の属性で見る。** `data-invalid` を付けないマークアップ層（hisui）では、エラーの赤い枠が出なかった
- **読み取り専用の点線の枠を `select` に当てない。** HTML の `readonly` は `select` に効かない。Ark の Vue 版は偽でも `readonly="false"` を付けるので、
  当てると、ふつうの状態でも点線になる
- **エラー文も `aria-describedby` で指す。** Ark は `aria-errormessage` だけで指すが、対応していない読み上げソフトがある。
  両方で指すと 2 回読まれうるので、`aria-errormessage` は消す
- **直すのは Field.Root が配る値だけ。** 入力欄を 1 つずつ直さなくても、Ark の部品は同じ値を読む。Ark の `RootProvider` に、エラー文の id を足した値を渡している。
  ただし Ark の部品は、直接渡した `aria-describedby`（空でも）で Field の分を上書きするので、kohaku の部品の中では両方をつなげて渡す
- **Select と FileUpload は、操作するボタンにも説明を付ける。** Ark は送信用の隠れた要素にだけ付けていて、フォーカスしても補足文が読まれなかった。
  Checkbox と React の Switch は、空の値で上書きして補足文が消えていた
- **`select-control` は `display: contents`。** kohaku の矢印は `select` の背景に描くので、箱に見た目は要らない。
  箱として並べると、`Field.Select` に書いた幅や、Group の中での並び方が変わる
- **Group は Stack や Actions と同じく、文字組みを持たない。** 中の部品が、Group の外に置いたときと同じ見た目になる。
  変わったのは Group の外側で大きさを決めていた lg だけで、字送りが 0.28 → 0.32px、単位の幅が 0.05px 広がる
- **RadioGroup は Field でなく Fieldset に置く。** Ark の RadioGroup は Field を見ないので、Field に入れると名前も説明も付かない
- **Field と Fieldset の root にも文字サイズを持たせた。** 無いと、base.css を読まないページで字送りが 16px を基準に決まり、0.28px のはずが 0.32px になる（Table と同じ）。
  そのページでは、Field の中に利用側が置いた素の文字が 16px から 14px になる。base.css を読むページでは変わらない
- **Fieldset の無効は `disabled` で見る。** `data-disabled` を付けないマークアップ層（hisui）では、legend が薄くならなかった

確かめたこと: Storybook の全 165 ストーリー（通常と強制配色）と examples の画面で、明暗とも、見た目の差は上の lg の字送りだけ（アイコン付きの入力欄の lg も同じ 0.04px）。
アクセシビリティツリーでは、エラー文と補足文が入力欄の説明として出て、エラーが消えると説明からも消える（React と Vue、PasswordInput・DatePicker・Select・Checkbox・Switch・FileUpload も同じ）。
kohaku と hisui のどちらのマークアップに、どちらの CSS を当てても、Field・Fieldset・単独の入力欄の見た目はマークアップの違いで変わらない（Chromium・Firefox・WebKit の明暗）。
実機の読み上げソフトでは確かめていない。

## 2026-12-23 チャットの画面（examples/chat）を作り始めた

Slack クローンと業務 SaaS で使う想定で、足りない部品を作りながら確かめる場所。最初にアプリの枠
（サイドバー・本文・右の欄）を組んだ。形が決まったので、同じ日に kohaku の AppShell と Sidebar にした（下）。

- **サイドバーの項目は 28px（あさひが B）。** 32px（examples/saas と同じ）と左右に並べて決めた。チャンネルと
  メンバーで何十個も並ぶので、一度に見える数を優先する。項目が 5 つのメニューの 32px はそのまま
- サイドバーの地は白のまま。2026-11-12 に決めたとおり
- 未読の項目は太字と濃い文字にする。件数は件数バッジを作るときに決める
- 画面の高さに固定し、3 つの欄がそれぞれスクロールする。3 列が入らない幅（64rem 以下）では、右の欄を本文の場所に出す
- 右の欄を閉じたら、開いたリンクにフォーカスを戻す

### AppShell と Sidebar を足した（2026-12-23）

- **枠と中のメニューを分けた。** 右の欄が無い画面や、設定画面の中だけのメニューでも片方だけ使えるようにするため
- **名前は AppShell。** Layout は意味が広く、Stack などと紛らわしい。Sidebar の part は hisui に合わせた
- **まとまりの見出しは部品（GroupLabel）でなく `Group` の `label`。** 項目を `ul` に入れ、見出しを `ul` の名前として
  結び付けるところまで Group が組み立てる。hisui の Group も `label` を受ける
- 項目は 32px を既定にし、何十個も並ぶ一覧は `size="sm"`（28px）
- AppShell は Stack と同じ「並べるための箱」として扱い、文字組みを持たない
- **Body は `position: relative`。** 無いと、中の Checkbox の隠れた input や VisuallyHidden（どちらも absolute）が枠の外を
  基準に置かれ、ページ全体にもスクロールが出る（examples/saas で 216px）
- **本文が Body の中でスクロールするので、画面を移っても位置が残る。** examples/saas は画面ごとに `key` を替えて先頭に戻している
- 印刷では高さの固定を外す。外さないと、画面に見えている分しか印刷されない
- 折りたたみと幅の変更は持たない。要る画面が出たら足す
- examples/saas も置き換えた。本文の位置は前と同じ。サイドバーのロゴの下にもヘッダーとそろう線が入り、メニューは 1px 下がった
- 未読の読み上げ（`aria-description`）は、実機の読み上げソフトでは確かめていない

### Combobox を足した（2026-12-23）

承認者・部署・勘定科目のように数十件を超える選択と、チャットのメンバー招待で使う。候補が少なければ Select のまま。

- **候補の面と項目は Select と同じ CSS。** 枠は input ではなく control が持つ。矢印も札も枠の中に入れるため
- **文字を全部消したら選択も外す。** Ark の既定では、欄を離れると前の値が戻り、任意の欄を空にできない。
  × のボタンは置かない（消せば外れるので要らない）
- **絞り込みは `useComboboxCollection` が持つ。** Ark の例のとおりに書くと、選んだときの表示名でも絞り込まれ、
  開き直したときに選んだ 1 件しか出ない。打った文字だけで絞り込む
- 漢字の氏名はよみがなで探すので、`keywords` で表示しない語も渡せる。ひらがなとカタカナは区別しない
- 打つと先頭の候補が選ばれた状態になり、Enter で決まる（`inputBehavior="autohighlight"`）
- **複数選んだものは、枠の中に Tag で並べる（あさひ）。** 枠の下に並べる形だと、候補を開いたときに選んだものが隠れる
- **入力欄だけの空の行を作らない。** 6 人で 96px（3 行）になり、見た目が悪いと言われた。原因は、入力欄が最低 6rem を
  取って次の行に落ちること・矢印が 3 行の中央に浮くこと。打つまでは 1 文字分だけ取って最後の札と同じ行に入れ、
  矢印は 1 行目にそろえた（68px）。使っていない間は 1 行に省略する形も並べたが、選んだ人が全員見えるほうにした
- `field-sizing` の無いブラウザでは、入力欄は既定の幅のまま次の行に回る（使えるが、空の行が残る）
- 複数選ぶときは、選んである間 `required` を外す。選ぶたびに入力欄が空になるので、そのままだと送信が止まる
- 札を外すと押したボタンごと消えるので、フォーカスを入力欄に移す
- **Playwright で試すときは、1 文字ごとに 30ms 空ける。** 間隔なしで打ってすぐ Enter や Tab を押すと、Ark が候補を更新する前に
  届き、違う候補が選ばれたり開いたままになったりする。30ms 以上では React・Vue とも 15 回中 15 回選べた
- 実際の日本語入力（変換中の候補の動き）は自動では試せていない

### React の部品すべてで ref を受ける型にした（2026-12-23）

実際には渡せるのに、型（`ComponentPropsWithoutRef`）が許していなかった。`ComponentProps` に替えた。
React 18 では関数の部品に ref が渡らないので、`@kohaku/react` の対応を React 19 以上にした。

### macOS で文字を細く描く設定を base.css に足した（2026-12-25）

同じヒラギノでも、Mantine と並べると kohaku のほうが垢抜けなく見えた（あさひ）。examples/saas で、文字の描き方・グレーの
赤み・青・字間・ボタンの太さを 1 つずつ切り替えて見比べ、まず文字の描き方だけを採った（青・字間・ボタンの太さは決めていない）。Mantine・MUI・hisui も同じ設定を持つ。

- **part.css でなく base.css に置いた。** ページ全体の文字の描き方なので、部品だけ細くすると、周りの文字と太さが割れる。
  既存のプロダクトは base.css を読まないので、変わらない
- 変わるのは macOS だけ。要素の位置と大きさは変わらない
- **グレーの赤みは残す。** ウォームグレーが好みなので（あさひ）

### 狭い画面のトーストの左右の余白をそろえた（2026-12-28）

枠（group）を `width: 100%` にしていたので、Ark が付ける左右の余白（`offsets`）の分だけ画面の外へずれていた。
390px で、`bottom` は左 32px・右 0px、`bottom-end` は左 0px・右 32px。

- **左右の余白は `offsets` だけで決める。** トーストの幅を `100% - gap * 2` にするのをやめ、枠の幅いっぱいにした
- **枠の左右の両方に位置を指定する。** `width: 100%` を外すだけだと、`*-start` / `*-end` では Ark が片側しか指定しないので、
  枠の幅が 0 になり、トーストが 34px につぶれる
- 境界は `width < 40rem`。`max-width: 40rem` は 640px を含み、Tailwind の `sm`（640px 以上）と 1px 重なっていた
- `offsets` の左右を 0 にしてずれを避けていた利用側は、その指定を外す。残すと、狭い画面でトーストが画面の端に付く

### 重ねて開いた Dialog を、開いた順に上へ出す（2026-12-28）

z-index がどの Dialog も 50 で、重なりは DOM の順で決まっていた。`lazyMount` が無いと閉じていても DOM にあるので、
後から開いたほうが後ろに隠れることがあった。Ark が開いた順に振る `--layer-index` を足した。

- **fallback は 9。** Ark は閉じ始めると番号を先に消す。0 にすると、閉じるアニメーションの間だけ下の Dialog の後ろに回る
- このときは Dialog だけに足した。Popover などは Ark 5.39 では直せず、下の節で Ark を上げて直した

### Popover・Menu・Select なども、開いた順に上へ出す（2026-12-28）

Popover の中から開いた Dialog と、`lazyMount` の無い Select・Menu・Combobox・DatePicker・Popover が、Popover の後ろに隠れていた。
原因は 2 つ。

- **基準の値が違っていた。** Dialog は 50 に番号を足し、Popover などは 60 で固定だった。番号は種類をまたいだ通しなので、
  Popover（60）の中の Dialog は 51 になって負ける
- **Ark 5.39 は、Popover・Menu・Select・Combobox の z-index を開いた直後に 1 回だけ読む。** `lazyMount` があると、番号が付く前に読む。
  Zag 1.46（Ark 5.40）で、番号が変わるたびに読み直すようになった（chakra-ui/zag の #3425 と #3426）

直し方は、同じ確認（React、128 通り）に 3 つの案をかけて選んだ。問題が出たのは、直す前が 77、CSS だけが 52、Ark を上げるだけが 67、両方が 18。
残った 18 は重なりの不具合ではない（確認のしかたの誤り、Tooltip の Esc、閉じる途中の Menu）。

- **Ark を 5.40.3 に上げ、`@kohaku/react` と `@kohaku/vue` の対応を Ark 5.40 以上にした。** 5.39 のまま CSS だけ新しくすると、
  `lazyMount` を付けた Popover の中の面が後ろに隠れる
- **基準は 50 でなく 60 にそろえた。** Popover を 50 に下げると、利用側が 50 番台に置いた要素に隠れるようになる。
  Dialog を上げるほうが影響が小さい。`--kh-z-overlay` と `--kh-z-popover` を変えるときは、2 つを同じ値にする
- 開いた面は 60 から 69 に入り、Tooltip（70）はその上に出る。10 枚以上重ねると Tooltip に届く
- **上に重ねる Dialog に `lazyMount` と `unmountOnExit` は要らなくなった。** Ark 5.40 は、後から開いた面の `aria-hidden` を外す
- 確かめた組み合わせは、Popover か Dialog の中の Popover・Dialog・Menu・Select・Combobox・DatePicker・Tooltip と、その 3 段から 5 段、
  サブメニュー、Menu から開く Dialog、トースト。`lazyMount` の有無、開き直し、Esc、外側のクリック、1280px と 390px を React と Vue で見た
- **変えていないこと。** 面の中の Tooltip が出ているときに Esc を押すと、Tooltip と下の面が一緒に閉じる（Ark の動き）。
  Menu の項目から Dialog を開くと、消えていく Menu が 0.13 秒ほど Dialog の上に残ることがある
- Drawer は kohaku に CSS が無いので対象外。足すときは、Dialog と同じく 60 に番号を足す

Ark を上げたことに合わせて直したもの。

- `Field` のエラー文を `aria-describedby` に足す処理を外した。Ark 5.40 が同じ順番で足すようになった
- Combobox の件数の読み上げが増えたので、日本語の文言を足した
- Storybook の全 178 ストーリーで、見た目の差は 0

### Dialog を開いている間のトーストを、読み上げの対象にする（2026-12-28）

モーダルの Dialog を開いている間、トーストがアクセシビリティツリーから外れていた。開く前からあるトーストも、開いてから出したトーストも同じ。

原因は Zag の `aria-hidden` の付け方（`@zag-js/aria-hidden` 1.49.2）。開いたときに `<body>` から下へたどり、Dialog の祖先でない要素に付ける。
`aria-live` の付いた要素は除かれるが、見るのはたどった要素自身だけで、その中は見ない。Toaster は置いた場所に描画していたので、`#root` ごと隠れた。
`inert` は使っていない。

**Toaster を `<body>` の直下に描画する。** 枠（group）は `aria-live` を持つので、除外の条件に当たる。

- **利用側が置き場所を変える案は採らない。** `<Portal>` で包めば直るが、利用側が気づかないと直らない。Dialog や Popover は初めから `<body>` の直下に描画している
- **Vue は、マウントしてから `<body>` に移す（`Teleport` の `disabled`）。** 最初から移すと、サーバーが返す `teleports` の中身を HTML に
  差し込んでいない利用側で、ハイドレーションに失敗する。これまでの Toaster は、差し込まなくても動いていた。
  React は Ark の `Portal` が同じことをする（サーバーとハイドレーションの間は、置いた場所に描画する）
- **`<html>` より内側の `data-theme` と CSS 変数は、Toaster に届かなくなる。** Dialog などと同じ扱い。`<Toaster data-theme="dark" />` のように
  直接付ければ、前と同じ色になる。Vue の `<style scoped>` のクラスを Toaster に付けている場合も、当たらなくなる
- `aria-hidden` を付けるのは Dialog（`alertdialog` を含む）と `modal` の Popover。どちらも直った。ふつうの Popover・Menu・Select・Combobox・DatePicker は
  付けないので、前から問題はない

確かめたこと: React と Vue の Chrome で、開く前・開いている間・重ねた Dialog・閉じたあとのトーストが、アクセシビリティツリーに出る。サーバーで描画した画面でも同じで、
ハイドレーションの警告は出ない。Chrome と WebKit の 1280px と 390px の明暗で、見た目の差は 0。**実機の読み上げソフトでは確かめていない。**

変えていないこと（前からの動き）。

- **Dialog を開いている間は、キーボードでトーストのボタンに届かない。** Tab は Dialog の中を回り、トーストに移るキー（Alt+T）を押してもフォーカスが Dialog に戻る。
  Zag の Dialog には、フォーカスを留める範囲にトーストを足す設定が無い。クリックはでき、Dialog も閉じない
- **Vue の Dialog・Popover・Menu などをサーバーで描画するときは、`teleports` の中身を `<body>` の先頭に差し込む必要がある。** 差し込まないと、
  ハイドレーションに失敗する。差し込めば警告は出ない
