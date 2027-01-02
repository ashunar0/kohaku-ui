# design-css への載せ替え

kohaku を、design-css のコンポーネントに今の kohaku のデザインを付けたライブラリ「Kerf」にする計画（2027-01-02）。載せ替えは決定済みで、今は公開前の準備の段階。design-css は 0.2.0 を使っている。今の `packages/` は変更していない。使い方は [next/packages/react](../next/packages/react/README.md) と [next/packages/hono](../next/packages/hono/README.md) の README にある。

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
| `next/packages/react` | design-css の React 版を、すべて公開し直す。Alert・Table・Tabs は、`variant` の標準だけを変える |
| `next/packages/hono` | 同じものの Hono 版 |
| `next/packages/css/design.css` | Kerf のデザイン。色・書体・角丸など、コンポーネント全般に共通する値だけを書く |
| `next/packages/css/button.css` など | コンポーネントごとの、design-css の標準と違うところ。`@layer ui.design` に書く。今は `badge`・`button`・`checkbox`・`dialog`・`heading`・`input`・`pagination`・`switch`・`table`・`tabs`・`timeline` の 11 個 |
| `next/packages/css/styles.css` | 上の CSS を読み込む入口 |
| `next/scripts/build-packages.mjs` | ビルドと `.tgz` の作成 |

`next/` は独立した pnpm のワークスペースで、ルートの `package.json` とロックファイルには影響しない。CSS は、ビルドのときに React 版と Hono 版の両方のパッケージに入れる。

Alert・Table・Tabs は、`Root` だけを包んで `variant` の標準を渡す（`alert.tsx`・`table.tsx`・`tabs.tsx`）。Alert は、`<Alert title="…">` の短い書き方でも同じ標準にする。React 版と Hono 版で同じ内容なので、どちらも手で書いている。hisui にある React 版から Hono 版への変換は、Kerf だけのコンポーネントを作るときに追加する。

## 今の kohaku との違い

### デザインの値

色・書体・角丸などの値は、今の `packages/styles/src` と同じ。0.1.2 のときに 140 の変数を light・dark の両方で照合し（280 件）、違う値はなかった。0.2.0 では変数の名前と書く場所だけを変え、値は変えていない。0.2.0 で加わった Heading の大きさは、design-css の `designs/kohaku/` の値を使っている。

### 見た目と動作

細部は今の kohaku に合わせない。大きさ・色・余白の違いは[変わった見た目の一覧](#変わった見た目の一覧)、配置・動作・文言の違いと、画像の一致した数は[確認用アプリの README](../next/examples/README.md#今の-kohaku-との違い) にある。

### design-css にないもの

Vue 版と、並べるためのコンポーネント（Stack・VStack・HStack・Group）がない。Affix・Collapsible・Fieldset は 0.2.0 で加わった。props では、Input の `numeric`、`Field.Select`、IconButton の `indicator`、Card の `divided` などがない。

使用箇所の数と、書き方の対応は、[コンポーネントの対応表](design-css-components.md) にある。

### reset.css・base.css・tailwind.css

| 今の kohaku | next | 不足しているもの |
|---|---|---|
| `reset.css` | Tailwind の preflight に任せる | Tailwind を使わないアプリでは、全要素の `box-sizing`、見出し・段落・リストの余白、リストの点、リンクの色、画像の `display` と最大幅、入力欄の書体の継承、`fieldset` の枠、表の `border-collapse` がリセットされない |
| `base.css` | `page.css` | `word-break: normal` だけ。`page.css` には、`body` の余白の削除と `:focus-visible` の枠が加わっている |
| `tailwind.css` | `tailwind.css` | `ease-kohaku` |

`styles.css` を読み込む位置も変わる。今の kohaku は Tailwind の後に `layer(components)` で読み込み、next は Tailwind より先に読み込む。

Tailwind のクラス名は、次のように変わる。**太字の行は、同じ名前のまま別の大きさになる。** ビルドのエラーにならないので、載せ替えるときに先に置き換える。

| 今の kohaku | next | 注意 |
|---|---|---|
| **`text-sm`（12px）・`text-base`（14px）・`text-lg`（16px）** | `text-xs`・`text-sm`・`text-base` | next の `text-sm` は 14px、`text-base` は 16px、`text-lg` は 18px |
| `accent`・`accent-hover`・`accent-fg` | `primary-solid`・`primary-solid-hover`・`primary-solid-fg` | |
| `accent-soft`・`accent-deep` | `primary-subtle`・`primary-fg` | |
| `accent-subtle` | `selected` | |
| `canvas` | `bg` | |
| `fg-body`・`fg-faint` | `fg-soft`・`fg-subtle` | |
| `neutral-soft` | `surface-sunken` | |
| `danger`・`danger-soft`・`danger-deep` | `danger-solid`・`danger-subtle`・`danger-fg` | `success`・`warning`・`info` も同じ |

## 変わった見た目の一覧

design-css 0.1.2 から 0.2.0 に上げたときに、細部を今の kohaku に合わせるための `adjustments.css` を削除した。それによって変わった見た目をまとめる。「変更前」は今の kohaku とほぼ同じ見た目。「変更後」は、Kerf で指定したものはその見た目で、指定していないものは design-css の標準の見た目。light・dark の画像（Chromium）を目で見て確認した。

文字が読めない、操作できないという問題はなかった。コントラストが足りない文字は 1 か所ある（[一覧](#コントラストが-451-に届かない文字)）。

### 見た目の違いがわかるもの

| コンポーネント | 変更前 | 変更後 |
|---|---|---|
| Spinner | 24px の青い弧。伸び縮みする | 16px の灰色の弧。長さは一定で、`sm`・`lg` も小さい |
| Button（処理中） | 弧が太く、伸び縮みする | 弧が細く、長さは一定 |
| Avatar | 32px | 40px |
| Tag | 枠が濃い。丸付きの × | 枠が薄い。小さい × |
| Alert | アイコン 16px。warning は黄、danger は × | アイコン 20px。warning は茶、danger は !。`surface` の neutral は、背景が灰色から白になる |
| Toast | danger は ×。1 行のときの高さ 56px、通知の間隔 16px | danger は !。× が小さく、操作のボタンが 4px 高い。1 行のときの高さは 55px |
| dark の Alert・Toast のアイコン | 背景とのコントラストが 3:1 に届かない色（[notes.md](notes.md) の既知の課題） | 明るい色になり、見やすい |
| Field・Fieldset の「必須」「任意」 | 文字 10px | 文字 12px |
| Textarea | 上下の余白 12px | 上下の余白 8px |
| Select（未選択） | 黒 | 灰色。未選択とわかりやすい |
| 無効な入力欄のプレースホルダー | 有効なときと同じ濃さ | 薄くなる |
| RadioGroup（横並び） | 見出しの下 16px | 見出しの下 8px |
| FileUpload | 文字 12px。無効の場合は全体が薄くなる | 文字 14px。無効の場合は灰色の背景になる。× が小さく、ファイルの間隔が狭い |
| Progress | 値の文字 12px。ラベルがない場合の値は濃い色 | 値の文字 14px。ラベルがない場合の値は灰色 |
| Pagination | 数字と矢印が灰色 | 黒（dark では白） |
| Timeline | 輪と線の太さ 2px | 1px。色は変わらない |
| Table | 「該当なし」の文字 12px | 14px。選択中の行の「…」が薄くなる |
| Table（選択中の行に重ねたとき） | 灰色 | 選択中の色のまま変わらない |
| Dialog | ボタンの上の余白 16px | 24px。説明の行間が狭い |
| Tooltip | 文字の太さは標準 | 文字が太く、約 1.5px 上に寄る |
| Breadcrumbs | 現在のページの太さは標準 | 太くなる。高さは 4px 増える |
| Sidebar | 現在のページの太さ 500 | 600。見出しの高さが 3px 減る |
| DatePicker | 選択した日の太さは標準 | 太くなる |

### 1px 前後だけ変わるもの

| コンポーネント | 変更後 |
|---|---|
| Button・Select・Tabs・Pagination・Tag | 文字が約 1px 下がる |
| Button（アイコン付き） | アイコンの位置が約 1px、`xs`・`sm`・`lg` での大きさが約 2px 変わる |
| Input・Combobox・NumberInput・PasswordInput | 文字の位置が 0.5px 変わる |
| Input（アイコン付き）・PasswordInput・DatePicker | アイコンの位置が 1〜4px 変わる |
| Checkbox・Steps・Timeline | チェックの線の太さが 2 から 3 になる |
| Badge（`outline`） | 枠がわずかに薄い |
| Card・Popover | 説明の行間が狭く、本文の色がわずかに濃い |

### 確認していないもの

確認用アプリの画像に含まれないので、変更後の見た目を見ていない。

- Switch・RadioGroup・Tabs を切り替えるときの動き
- Select・Combobox の無効な項目の色
- Badge（`outline` の primary・danger）と、Alert（`surface`）の中のリンクの色
- Table の合計の行の太さ
- Menu・Tabs・Sidebar のアイコンの大きさ

## 決まったこと

2027-01-02 にあさひが決めた。すべて反映した。見た目を決めるのは Kerf で、Kerf で何も指定していないところは design-css の標準になる。

| 項目 | 内容 |
|---|---|
| 見た目の合わせ方 | 今の kohaku と細部まで同じにはしない。`adjustments.css` はなくし、デザインの違いは `design.css` とコンポーネントごとの CSS だけで表す |
| 配置・文言の違い | NumberInput の単位の位置、DatePicker のプレースホルダー、1 行の Toast の高さ、FileUpload のエラーの文、Dialog の最後のボタンで Tab を押したときの動作は、今の kohaku と同じにしない。Kerf ではまだ指定していないので、design-css の標準のまま |
| dark の Alert と Toast のアイコンの色 | 今の kohaku より明るい色にする。Kerf ではまだ指定していないので、design-css の標準のまま |
| Timeline の色 | 完了は緑、進行中は黄、差し戻しは赤。Badge の色（承認済みは緑、承認待ちは黄）と意味をそろえる。線の太さなど、色以外は design-css の標準のまま |
| 選択中の行に重ねたときの色 | 変えない。`table.css` で、選択中の行の中だけ `--ui-color-selected-hover` を `--ui-color-selected` と同じ値にする。DatePicker の期間の中の日は、今の kohaku と同じく、重ねると一段濃い青になる |
| Tabs の内容の余白 | 上下に 16px。今の kohaku と同じ。画面ごとに変える場合は、`Tabs.Content` に `pt-0` などの Tailwind のクラスを付ける |
| Alert の標準の種類 | 白い背景に枠線（`outline`）。色付きの背景は `variant="surface"` を指定する |
| Table の標準の種類 | 枠あり（`outline`）。枠なしは `variant="plain"` を指定する |
| Tabs の標準の種類 | 下線（`plain`）。背景付きは `variant="subtle"` を指定する |
| Badge の大きさ | 文字 12px。余白と角丸も今の kohaku と同じ。`sm` と `lg` は、角丸だけを変える |
| Spinner | 灰色・16px。design-css の標準のまま |
| Vue 版 | 今の `packages/vue` をそのまま残し、コンポーネントは増やさない。design-css に Vue 版は作らない |

## design-css 0.2.0 への対応

| 変更点 | 対応 |
|---|---|
| `emphasis` が `variant` に、`data-emphasis` が `data-variant` に変わった | 確認用アプリを書き換えた。値は同じ |
| `accent` が `primary` に変わった（`tone`、`--ui-color-*`、Tailwind のクラス） | `design.css` と確認用アプリを書き換えた |
| `--ui-input-border` が `--ui-color-input` に変わった | `design.css` を書き換えた |
| `--ui-alert-emphasis`・`--ui-table-emphasis`・`--ui-tabs-emphasis`・`--ui-input-ring-width` が廃止された | 削除した。フォーカスの枠の太さは `--ui-ring-width` で決まる |
| コンポーネントだけの変数は、`design.css` に書かない | `button.css` など、コンポーネントごとのファイルに分け、`@layer ui.design` に書いた |
| 標準の種類を、CSS 変数で変えられなくなった | Alert・Table・Tabs は、Kerf のコンポーネントが標準の `variant` を渡す。CSS で変えると、`data-variant` の値と見た目が合わなくなるため（[標準の種類](../next/examples/README.md#標準の種類)） |
| コンポーネントが 39 個から 61 個に増えた | すべて同じ名前で使える。Kerf の画像で確認したのは Fieldset だけ |

選択中の項目や処理中のボタンの色を `@layer ui.design` で変える場合は、`@media not (forced-colors: active)` で囲む。囲まないと、ハイコントラスト表示で文字が読めなくなることがある。今は `timeline.css` だけが該当する。

### design-css を上げたときに確認するもの

次のものは、CSS 変数ではなくセレクタやコンポーネントで変えている。design-css の HTML や CSS の作りが変わると、反映されなくなることがある。

| 場所 | 確認する内容 |
|---|---|
| `timeline.css` | 色を変える公開の変数がないので、丸・印（`::before`）・線（`::after`）の色を直接書いている。4 つの状態の色を、light・dark・ハイコントラスト表示で確認する |
| `table.css` | 選択中の行で `--ui-color-selected-hover` の値を変えている。選択中の行に重ねても色が変わらず、DatePicker の期間の中の日では変わることを確認する。選択中の行の中に置いた DatePicker には、行の値が引き継がれる |
| `tabs.css` | 余白の変数がないので、`padding-block` を書いている。design-css に余白が付いた場合は削除する |
| `badge.css` | 標準の大きさ（`md`）の文字と余白を書いている |
| `alert.tsx`・`table.tsx`・`tabs.tsx` | `variant` の標準を渡している。`variant` の値の名前が変わっていないか確認する |

## 決まっていないこと

| 項目 | 内容 |
|---|---|
| design-css にないコンポーネント | Stack・Group などを Tailwind で書くか、Kerf で作るか |
| Tailwind を使わないアプリ | リセット用の CSS を Kerf で用意するか、Tailwind を前提にするか |
| Tailwind のクラス名 | 今の名前も使えるようにするか、アプリを書き換えるか。同じ名前で値が違うものは、両方の名前を残せない |
| 公開 | npm で公開する時期と手順 |

## コントラストが 4.5:1 に届かない文字

確認用アプリのコンポーネントの一覧と 2 つの画面で、無効なものを除くすべての文字を計測した（light・dark、Chromium）。読めないほどではないが、目標の WCAG 2.2 AA に届かない。今回は CSS を足さず、記録だけにした。

| 場所 | コントラスト | 原因 |
|---|---|---|
| 背景付きの Tabs（`variant="subtle"`）の、選択していないタブ | light 4.29:1 | 文字の `--ui-color-fg-muted` と、背景の `--ui-color-surface-sunken` の組み合わせ |

Table の選択中の行のリンクは、重ねたときも light 5.03:1、dark 4.87:1 になった（修正前は light 3.67:1、dark 3.88:1）。

文字以外では、Timeline の丸と線の色が、背景との 3:1 に届かないことがある。進行中の黄は light で 1.72:1、完了の緑は dark の面（`#323232`）の上で 2.00:1、ページの背景（`#1e1e1e`）の上で 2.59:1。今の kohaku と同じ色で、状態は丸の中の印と、アプリが書く文字でもわかる。

## design-css に必要な修正

0.2.0 でも、次の 4 件は残っている。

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
2. Zag.js の修正を待たない場合は、design-css の `packages/react/src/components/toast/toast.tsx` で、`Group` に渡す `store` の `subscribe` だけを置き換える。受け取り始めた直後に、表示中の通知を古い順に渡す。同じ通知が 2 回届いても、Zag.js は `id` を見て上書きするので、重複しない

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

`toaster` が組み込みになっていて、間隔（`gap`）を変える方法がない。`toast.tsx` の `createNeutralToaster` は `gap` を指定していないので、Zag.js の標準の 16px になる。表示の位置と同じように、CSS 変数で変えることはできない（位置を JavaScript で計算するため）。今の kohaku は 12px。変えられるようにするには、design-css に指定の方法を足す必要がある。

### AppShell の幅と余白を変えられない

左の欄の幅と、ヘッダーの左右の余白を変える CSS 変数がない。今の kohaku には `--kh-app-shell-sidebar-width` と `--kh-app-shell-header-padding` がある。design-css に変数を足すまでは、アプリの CSS に直接書く（[確認用アプリ](../next/examples/react/src/app.css)の `.app-sidebar` と `.app-header`）。

## 確認した内容

- リポジトリの外のアプリで、インストール、型チェック、ビルドができる（React 版と Hono 版、pnpm と npm）。Hono のアプリに `react`・`react-dom`・`@zag-js/react` は入らない
- 今の kohaku・変更前・変更後の画像（light・dark、Chromium）。今の kohaku にない種類の見本は、Kerf だけで撮影した。React 版と Hono 版は 154 枚すべて一致する
- Dialog・Popover・Select・Combobox・DatePicker・Menu・Toast の開閉、キーボードの操作、フォーカスの戻り（Chromium）。React 版と Hono 版の違いは、上の DatePicker の 1 件だけ
- 上の Toast（`useEffect`）と DatePicker の問題が、0.2.0 の React 版でも起きること

方法と結果は[確認用アプリの README](../next/examples/README.md#確認の結果) にある。

## 未確認の内容

- ハイコントラスト表示（Timeline の色は Chromium で確認した）、動きを減らす設定
- Firefox・WebKit、実機の Safari・iPhone・Android、読み上げソフト
- サーバーでの描画
- 実際のアプリの載せ替え
- 0.2.0 で加わった、Fieldset 以外のコンポーネントの Kerf での見た目
