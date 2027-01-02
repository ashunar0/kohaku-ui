# design-css への載せ替え

kohaku を、design-css のコンポーネントに今の kohaku のデザインを付けたライブラリ「Kerf」にする計画（2027-01-02）。載せ替えは決定済みで、今は公開前の準備の段階。今の `packages/` は変更していない。使い方は [next/packages/react](../next/packages/react/README.md) と [next/packages/hono](../next/packages/hono/README.md) の README にある。

## 構成

アプリが読み込むのは Kerf だけで、design-css は Kerf の依存として入る。

名前は Kerf（2027-01-02 決定）。のこぎりで切った溝の幅のことで、足すより削るという考えを表す。npm の `@kohaku-ui` と `@kohaku` は、ほかの人が使っている。

```tsx
import { Button, Dialog, Field } from "@kerf-ui/react"; // Hono は "@kerf-ui/hono"
```

```css
@import "@kerf-ui/react/styles.css"; /* コンポーネント・Kerf のデザイン */
@import "tailwindcss";
@import "@kerf-ui/react/page.css"; /* 省略可 */
@import "@kerf-ui/react/tailwind.css"; /* 省略可 */
```

| 場所 | 内容 |
|---|---|
| `next/packages/react` | design-css の React 版を、すべて公開し直す |
| `next/packages/hono` | 同じものの Hono 版 |
| `next/packages/css/design.css` | Kerf のデザイン。色・書体・角丸などの値 |
| `next/packages/css/adjustments.css` | 値では表せない Kerf の見た目。アイコンの形、文字の位置の補正など |
| `next/scripts/build-packages.mjs` | ビルドと `.tgz` の作成 |

`next/` は独立した pnpm のワークスペースで、ルートの `package.json` とロックファイルには影響しない。CSS は、ビルドのときに React 版と Hono 版の両方のパッケージに入れる。

Kerf だけのコンポーネントがまだないので、hisui にある `components/` と、React 版から Hono 版への変換は入れていない。最初の 1 つを作るときに追加する。

## 今の kohaku との違い

### デザインの値

`design.css` の 140 の変数を、今の `packages/styles/src` の値と light・dark の両方で照合した（280 件）。**違う値はなかった。** 対応する値が今の kohaku にない変数（`xl` の大きさなど）は、照合の対象に入れていない。

### 合わせていない見た目

今の kohaku と画像で比べ、`design.css` と `adjustments.css` で合わせられるものは合わせた。残っているのは、design-css で決定済みの動作によるものと、CSS では変えられないもの。一覧、画像の一致した数、判断が必要なものは、[確認用アプリの README](../next/examples/README.md#今の-kohaku-との違い) にある。

### design-css にないもの

Vue 版、並べるためのコンポーネント（Stack・VStack・HStack・Group）、Affix、Collapsible、Fieldset がない。props では、Input の `numeric`、`Field.Select`、IconButton の `indicator`、Card の `divided` などがない。

使用箇所の数と、書き方の対応は、[コンポーネントの対応表](design-css-components.md) にある。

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

## 調整の一覧

`adjustments.css` の内容。今の kohaku に合わせるために 30 以上のコンポーネントの細部を変えていて、hisui の 2 か所と比べて多い。次のバージョンでなくす（[決まったこと](#決まったこと)）。下の表は、なくしたときに変わる見た目の一覧として残す。

`adjustments.css` がある場合とない場合を、同じ画面の画像（light・dark、Chromium）で比べて分類した。

### 外すと見た目の違いがわかるもの

| コンポーネント | 調整 | 外した場合 |
|---|---|---|
| Spinner | 大きさ、色、弧が伸び縮みする形 | 24px の青い弧が、16px の灰色の輪になる |
| Button（処理中） | Spinner と同じ形 | 弧の長さと動きが変わる |
| Alert | アイコンの大きさ・色・形、`surface` の neutral の背景 | アイコンが 16px から 20px になり、warning が黄から茶、danger が × から ! になる。neutral の灰色の背景が白になる |
| Toast | アイコンの色・形、ボタンの大きさ | danger が × から ! になる。× が小さくなり、操作のボタンが 4px 高くなる |
| Badge | 文字の大きさ、余白、角丸 | 文字が 12px から 14px になる。表の中で目立つ |
| Tag | 枠の色、× の形 | 枠が薄くなり、丸付きの × が小さい × になる |
| Avatar | 標準の大きさ | 32px から 40px になる |
| Field | 「必須」「任意」の大きさと位置 | 文字が 10px から 12px になる |
| Textarea | 上下の余白 | 12px から 8px になる |
| Select | 未選択の文字の色 | 黒から灰色になり、未選択とわかりやすくなる |
| Tabs | 内容の上下の余白 | 余白がなくなり、タブの線と内容が接する |
| Pagination | 数字の色 | 灰色から黒になる |
| Timeline | 輪と線の太さ、輪の背景 | 2px から 1px になる |
| Progress | 値の文字の大きさと色 | ラベルがある場合は 12px から 14px、ない場合は濃い色から灰色になる |
| FileUpload | 文字の大きさ、無効の表示、ファイルの間隔 | 文字が 12px から 14px になる。無効の場合は、薄くなる代わりに灰色の背景になる |
| Table | 「該当なし」の文字の大きさ、選択中の行のボタンの色 | 文字が 12px から 14px になる。選択中の行の「…」が薄くなる |
| Dialog | ボタンの上の余白 | 16px から 24px になる |
| Tooltip | 文字の太さと位置 | 文字が太くなり、約 1.5px 上に寄る |
| Breadcrumbs | 現在のページの太さ、上下の余白 | 現在のページが太くなり、高さが 4px 増える |
| Sidebar | 現在のページの太さ、見出しの行間 | 現在のページが太くなり、見出しの高さが 3px 減る |

dark の Alert と Toast のアイコンは、外したほうが見やすい。今の kohaku の色は背景とのコントラストが 3:1 に届かず（success 2.00:1、info 2.55:1、danger 2.61:1。[notes.md](notes.md) の既知の課題）、design-css の標準は明るい色になる。

### 外しても 1px 前後しか変わらないもの

| コンポーネント | 調整 |
|---|---|
| Button・Select・Tabs・Pagination・Tag | 文字を 1px 上げる |
| Button（アイコン付き） | アイコンの位置と、`xs`・`sm`・`lg` での大きさ（2px の差） |
| Input・Combobox・NumberInput・PasswordInput | 文字の位置。和文は 0.5px 下、数字は 0.5px 上 |
| Input（アイコン付き） | アイコンの位置 |
| PasswordInput・DatePicker | 右端のアイコンの位置。「〜」の位置 |
| Checkbox・Steps・Timeline | チェックの線の太さ（3 から 2） |
| Card・Dialog・Popover | 説明文の行間。本文の色（黒から、わずかに薄い黒） |
| Table | 本文の色 |
| Toast | タイトルと説明の間隔（2px） |

### 比較した画像では違いがないもの

操作中だけに表示されるものと、比較した画面にない組み合わせ。外した場合の見た目は確認していない。

| コンポーネント | 調整 |
|---|---|
| Switch・RadioGroup・Tabs | 切り替えるときの動きの速さ |
| DatePicker | 選択した日の太さ、ボタンのフォーカスの枠 |
| PasswordInput・Alert | フォーカスの枠の位置 |
| Select・Combobox・Menu | 無効な項目の色、選択中の項目の色 |
| Button（neutral の `solid`） | ホバーしても色を変えない |
| Table | 選択中の行のホバーの色、合計の行の太さ |
| Badge（`outline` の accent・danger）、Alert（`surface` の中のリンク） | 文字の色 |
| Sidebar・Tabs・Menu | アイコンの大きさ（16px から 14px） |
| 無効な入力欄 | プレースホルダーの色 |
| Link | 下線の太さを 1px に固定する。Chromium では外しても変わらない |

## 決まったこと

2027-01-02 にあさひが決めた。反映は、design-css の次のバージョンに上げるときに行う。

| 項目 | 内容 |
|---|---|
| 見た目の合わせ方 | 今の kohaku と細部まで同じにはしない。`adjustments.css` はなくし、デザインの違いは `design.css` とコンポーネントごとの CSS だけで表す |
| 合わせていない見た目 | [判断が必要なもの](../next/examples/README.md#判断が必要なもの)の 5 件は、design-css に合わせる |
| dark の Alert と Toast のアイコンの色 | design-css の明るい色にする |
| Vue 版 | 今の `packages/vue` をそのまま残し、コンポーネントは増やさない。design-css に Vue 版は作らない |

## design-css の次のバージョンで必要な変更

design-css の main（bd60be9、npm には未公開）に入った変更への対応。決定の一覧は、design-css の `docs/decisions.md` の「CSS を書く場所」にある。

- `emphasis` を `variant` に、`data-emphasis` を `data-variant` に変える。値は同じ
- `accent` を `primary` に変える（`--ui-color-accent-*`、`tone="accent"`、Tailwind のクラス）。`--ui-input-border` は `--ui-color-input` に変える
- 廃止された変数を削除する: `--ui-button-bg`・`-bg-hover`・`-fg`、`--ui-checked-*`、`--ui-tabs-emphasis`・`--ui-alert-emphasis`・`--ui-table-emphasis`
- コンポーネントだけの変数を `design.css` から外し、`button.css` などに `@layer ui.design` で書く。design-css の `designs/kohaku/` に例がある
- `variant` を省略したときの見た目が変わる（Alert は色付きの背景、Table は枠なし、Tabs は背景付き）。今と同じ見た目にする画面では `variant` を指定する
- Fieldset は design-css のものを使う（動作は未確認）

## 決まっていないこと

| 項目 | 内容 |
|---|---|
| design-css にないコンポーネント | Stack・Group などを Tailwind で書くか、Kerf で作るか |
| Tailwind を使わないアプリ | リセット用の CSS を Kerf で用意するか、Tailwind を前提にするか |
| Tailwind のクラス名 | 今の名前も使えるようにするか、アプリを書き換えるか。同じ名前で値が違うものは、両方の名前を残せない |
| 公開 | npm で公開する時期と手順 |

## design-css に必要な修正

### 最初の表示の直後に呼んだ通知が表示されない（React 版）

**再現の手順**: 次のコンポーネントを、クライアントだけで描画する（`createRoot`）。通知が表示されない。

```tsx
import { useEffect } from "react";
import { Toaster, toaster } from "@design-css/react";

export function App() {
  useEffect(() => {
    toaster.create({ title: "保存しました" });
  }, []);
  return <Toaster />;
}
```

呼ぶ場所を変えて確認した結果（Chromium、`@zag-js/toast` と `@zag-js/react` は 1.49.2）:

| 呼ぶ場所 | 今の kohaku（Ark UI） | design-css の React 版 | design-css の Hono 版 |
|---|---|---|---|
| コンポーネントの外（描画の前） | 表示される | 表示される | 表示される |
| `useLayoutEffect` | 表示される | 表示される | 表示される |
| **`useEffect`** | **表示されない** | **表示されない** | 表示される |
| `useEffect` の中の `queueMicrotask`・`setTimeout` | 表示される | 表示される | 表示される |

ボタンを押したときなど、画面の表示が終わったあとに呼ぶ場合は影響しない。

**原因**: design-css ではなく、Zag.js の `@zag-js/toast` にある。`dist/toast-group.machine.mjs` の 148〜149 行目（`subscribeToStore`）は、表示中の通知を読んだあとで、通知の追加を受け取り始める。

```js
context.set("toasts", store.getVisibleToasts()); // 148 行目
return store.subscribe((toast) => { /* … */ });  // 149 行目
```

1. 148 行目の `getVisibleToasts()` が、空の一覧を返す
2. `context.set` が `flushSync` を呼ぶ（`@zag-js/react` の `dist/bindable.mjs` の 37 行目）。React は `flushSync` の中で、まだ実行していない `useEffect` を実行する
3. アプリの `useEffect` が通知を追加する。まだ 149 行目に進んでいないので、誰も受け取らない

通知を追加したときの呼び出し履歴が、`subscribeToStore` → `flushSync` → アプリの `useEffect` の順になっていることを確認した。Hono 版は `@zag-js/react` を使わない。

**修正案**: どちらも、ビルドのときにコードを置き換えて試し、上の表の React 版の呼び方（`setTimeout` は 100 ミリ秒）で通知が表示されることを確認した。

1. Zag.js を修正する。`store.subscribe` を先に呼び、そのあとで `context.set("toasts", store.getVisibleToasts())` を呼ぶ。今の kohaku も、この修正で解消する
2. Zag.js の修正を待たない場合は、design-css の `packages/react/src/components/toast/toast.tsx` の 172 行目で、`Group` に渡す `store` の `subscribe` だけを置き換える。受け取り始めた直後に、表示中の通知を古い順に渡す。同じ通知が 2 回届いても、Zag.js は `id` を見て上書きするので、重複しない

```ts
const groupStore = {
  ...toaster,
  subscribe: (listener: (toast: ToastOptions) => void) => {
    const stop = toaster.subscribe(listener);
    for (const toast of toaster.getVisibleToasts().reverse()) listener(toast);
    return stop;
  },
};
```

2 は、`toaster.subscribe` 自体を変えない。アプリが `toaster.subscribe` を使っている場合に、同じ通知が 2 回届くため。Hono 版は同じソースから変換されるので、修正するときに Hono 版でも確認する。

修正するまでは、アプリの `useEffect` の中で `queueMicrotask(() => toaster.create(…))` と書けば表示される。

### 最初に開いた DatePicker でフォーカスがボタンに戻らない（React 版）

**再現の手順**: 確認用アプリの `?page=open&name=date-picker` を表示し、カレンダーのボタンで開いて、外側を押す。フォーカスがページの先頭（`body`）に移る。6 回中 6 回再現した。

| 操作 | 今の kohaku（Ark UI） | design-css の React 版 | design-css の Hono 版 |
|---|---|---|---|
| 最初に開いて、外側を押す | `body` | `body` | カレンダーのボタン |
| 2 回目に開いて、外側を押す | カレンダーのボタン | カレンダーのボタン | カレンダーのボタン |

**原因**: Zag.js の `@zag-js/date-picker`（1.49.2）にある。`dist/date-picker.machine.mjs` の `trackDismissableElement` は、外側が押されると `restoreFocus` を `true` にし、続けて `INTERACT_OUTSIDE` を送る。

```js
onInteractOutside(event) {
  context.set("restoreFocus", !event.detail.focusable);
},
onDismiss() {
  send({ type: "INTERACT_OUTSIDE" }); // ガードの shouldRestoreFocus が restoreFocus を読む
},
```

React では、`context.set` の値は次の描画まで読めない。ガードが最初の値の `false` を読み、フォーカスを戻さずに閉じる。2 回目は、1 回目の `true` が残っているので戻る。

**修正案**: Zag.js で、値をイベントに入れて送り（`send({ type: "INTERACT_OUTSIDE", restoreFocus })`）、`shouldRestoreFocus` がその値を先に読む。コードを置き換えたアプリで、最初の 1 回目からボタンに戻ることを確認した（6 回中 6 回）。今の kohaku も同じ `@zag-js/date-picker` を使うので、この修正で解消する見込み（未確認）。

### Toast どうしの間隔を指定できない

`toaster` が組み込みになっていて、間隔（`gap`）を変える方法がない。`toast.tsx` の `createNeutralToaster` は `gap` を指定していないので、Zag.js の標準の 16px になる。表示の位置と同じように、CSS 変数で変えることはできない（位置を JavaScript で計算するため）。今の kohaku の 12px に合わせる場合は、design-css に指定の方法を足す必要がある。

### AppShell の幅と余白を変えられない

左の欄の幅と、ヘッダーの左右の余白を変える CSS 変数がない。今の kohaku には `--kh-app-shell-sidebar-width` と `--kh-app-shell-header-padding` がある。design-css に変数を足すまでは、アプリの CSS に直接書く（[確認用アプリ](../next/examples/react/src/app.css)の `.app-sidebar` と `.app-header`）。

## 確認した内容

- リポジトリの外のアプリで、インストール、型チェック、ビルドができる（React 版と Hono 版、pnpm と npm）。Hono のアプリに `react`・`react-dom`・`@zag-js/react` は入らない
- 今の kohaku・React 版・Hono 版の画像（light・dark、Chromium）。React 版と Hono 版は 144 枚すべて一致する
- Dialog・Popover・Select・Combobox・DatePicker・Menu・Toast の開閉、キーボードの操作、フォーカスの戻り（Chromium）。React 版と Hono 版の違いは、上の DatePicker の 1 件だけ

画像と操作の確認は、どちらも最後の `adjustments.css` で行った。方法と結果は[確認用アプリの README](../next/examples/README.md#確認の結果) にある。

## 未確認の内容

- ハイコントラスト表示、動きを減らす設定
- Firefox・WebKit、実機の Safari・iPhone・Android、読み上げソフト
- サーバーでの描画
- 実際のアプリの載せ替え
