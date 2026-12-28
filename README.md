# kohaku

FW 非依存の UI ライブラリ。**本体は CSS** で、振る舞いと a11y は [Ark UI](https://ark-ui.com) に任せる。

Ark UI が出す DOM は React / Vue / Solid / Svelte のどれでも同じなので、
`[data-scope][data-part]` を狙う CSS 1 セットで全部に効く。

```
@kohaku/styles   CSS。どの FW でも同じものを使う ← 本体
@kohaku/react    書き味レイヤー。見た目のコードは持たない
@kohaku/vue      同じ API の Vue 版
```

> 開発中。配布はプロジェクトごとにいじれるよう、shadcn のようなコピペ方式にする予定。

## 方針

- **色は freee の指定カラーを使う。** 割り当ては freee Vibes に従い、決まっていない役割と dark は kohaku が決める
- **利用側の CSS / Tailwind が必ず勝つ。** kohaku の CSS はすべて `@layer kohaku` の中にある
- **和文が基準。** 行間 1.75 / 字送り 0.02em / `palt`
- **a11y は WCAG 2.2 AA が目標**

## コンポーネント

| 種類 | コンポーネント |
|---|---|
| kohaku 独自 | Button / Badge / Card / Alert / Icon / Group / Affix |
| Ark に被せる | Field / Fieldset / Input / Textarea / Checkbox / Switch / RadioGroup / Dialog / Select |

Badge / Card / Button など、[`docs/contract.md`](docs/contract.md) の 4 章に載っている部品は、hisui と共通のマークアップの取り決めに従う。
kohaku が見た目を用意している値は次のとおり。ほかの値は既定の見た目になる。

| | 値 |
|---|---|
| Badge `data-tone` | `accent` / `success` / `warning` / `danger` / `info`。既定は neutral。emphasis なしで 6 つとも描き分ける |
| Badge `data-emphasis` | `solid`（accent だけ）/ `outline`。既定は subtle |
| Badge `data-size` | 無し |
| Card | `data-elevated` / `data-divided`。`data-emphasis` / `data-size` は無し |
| Button `data-tone` | 6 つとも。既定は主な操作の青（accent と同じ） |
| Button `data-emphasis` | `outline` / `ghost`。既定は solid |
| Button `data-size` | `xs` / `sm` / `lg`。既定は md |
| Button | `data-loading` / `data-icon` / `data-indicator` |
| Actions | `data-align`（`start` / `between`）。既定は右寄せ |
| Stack | 契約の値をすべて。`data-gap` は none 0 / 2xs 4 / xs 8 / sm 12 / md 16 / lg 24 / xl 32 / 2xl 48px |
| Icon `data-size` | `sm` / `lg` / `xl`。指定がどこにも無ければ 1em |
| DescriptionList | `item` の `data-align`（`center`）。既定は baseline |
| Timeline | `item` の `data-state`（`done` / `current` / `rejected` / `waiting`）。既定は waiting |
| Input / Textarea | `data-size`（`sm` / `lg`。既定は md）、`data-numeric`（Input）。契約の「用意しなくてよいもの」のうち、塗り方と下線だけの形は無し |
| Field / Fieldset | 入力欄の `data-size` / `data-numeric`、`label` と `legend` の `data-optional`、`legend` の `data-required`、ラベルを横に置く `data-label-position="side"` |
| Group | `data-size`（`sm` / `lg`）/ `data-attached` |
| Table | `head` / `cell` の `data-numeric` / `data-fit` / `data-align`（`center` / `end`）、`row` の `data-selected` / `data-empty`。契約の「用意しなくてよいもの」は無し |

`@kohaku/react` / `@kohaku/vue` は、CSS が用意していない値も含めて契約の値をすべて受けて属性に出す。

ダークテーマは `data-theme="dark"` を付けた要素の中で効く。`<html>` に付ければページ全体、任意の要素に付ければその中だけ。
Dialog や Toaster のように `<body>` の直下に描画する部品は、その要素の外に出るので対象にならない。Toaster は `<Toaster data-theme="dark" />` のように直接付けられる。
書体は OS に入っているもの（ヒラギノ・Noto Sans JP・游ゴシックなど）を使うので、読み込む書体のファイルは無い。

## 使い方

```css
@import "@kohaku/styles";
```

レイヤーの外に書いた CSS（Vue の `<style scoped>`、CSS Modules など）は、詳細度に関係なく
kohaku に勝つ。

### Tailwind v4 と使う

```css
@import "tailwindcss";
@import "@kohaku/styles" layer(components);  /* Tailwind の components 層に入れる */
@import "@kohaku/styles/tailwind";           /* トークンを Tailwind のテーマに流す */
```

`layer(components)` を付けないと、kohaku が Tailwind の utilities 層より後ろに並び、
`class="h-12"` が効かなくなる。Tailwind v3 は `@layer` を出力時に消すので対象外。

### 既存プロダクトに入れる

`@kohaku/styles` はページ全体に効く 2 つを含む。

| | 中身 |
|---|---|
| `reset.css` | ブラウザ既定のうち困るもの（余白・リストの点など）を消す |
| `base.css` | kohaku の文字組み（行間 1.75 など）と地の色を body に広げる |

`@kohaku/styles/components` はこの 2 つを抜いた入口。既存の画面が残っているうちは
こちらを使う（全部入れ替え終わったら既存の reset を消して `@kohaku/styles` に切り替える）。

既存のグローバル CSS は kohaku より手前の層に閉じ込める。レイヤーの外に置いたままだと、
`button { }` のような要素セレクタが kohaku の部品を上書きしてしまう。

```scss
@use "sass:meta";
@layer legacy, kohaku;

@layer legacy {
  @include meta.load-css("./global");  // 今までのグローバル SCSS（reset 含む）
}
```

```ts
// main.ts — main.scss を先に読んで層の順番を決めておく
import "./main.scss"
import "@kohaku/styles/components"
```

部品は box-sizing と文字組みを自分で持っているので、既存の reset の上でも崩れない。

### React

```tsx
import { Button, Dialog } from "@kohaku/react"

<Dialog.Root>
  <Dialog.Trigger asChild>
    <Button>開く</Button>
  </Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Title>タイトル</Dialog.Title>
  </Dialog.Content>
</Dialog.Root>
```

### Vue

`@kohaku/react` と同じ名前・同じ組み立て。kohaku が足す props 以外は Ark にそのまま流れるので、
`v-model:checked` / `v-model:page` なども Ark と同じように書ける。

```vue
<script setup lang="ts">
import { Button, Dialog } from "@kohaku/vue"
</script>

<template>
  <Dialog.Root>
    <Dialog.Trigger as-child>
      <Button>開く</Button>
    </Dialog.Trigger>
    <Dialog.Content>
      <Dialog.Title>タイトル</Dialog.Title>
    </Dialog.Content>
  </Dialog.Root>
</template>
```

`.vue` のまま配っているので、利用側の Vite（`@vitejs/plugin-vue`）でコンパイルされる。

### React も Vue も使わない HTML

契約（[`docs/contract.md`](docs/contract.md) の 4 章）の `data-scope` と `data-part` を自分で書けば、部品を使ったときと同じ見た目になる。
入力欄では、`id` の結び付けと状態の属性も自分で書く。

```html
<div data-scope="field" data-part="root" data-invalid>
  <label data-scope="field" data-part="label" for="email">メールアドレス</label>
  <input data-scope="field" data-part="input" id="email" type="email" aria-invalid="true" aria-describedby="email-error email-help">
  <span data-scope="field" data-part="helper-text" id="email-help">会社のメールアドレス</span>
  <span data-scope="field" data-part="error-text" id="email-error">メールアドレスの形式で入力してください</span>
</div>
```

エラーは入力欄の `aria-invalid="true"`、無効は `disabled`、読み取り専用は `readonly` で表す。
無効のときにラベルと補足文も薄くするには、`root` に `data-disabled` を付ける。

## トークン

```
L1 primitive   --kh-blue-7          生の値
L2 semantic    --kh-color-accent    役割。利用側が触るのはここ
L3 component   --kh-button-bg       個別調整の逃げ道
```

## 開発

```bash
pnpm install
pnpm storybook    # 確定したもの   http://localhost:6006
pnpm dev:react    # React playground http://localhost:5174
pnpm dev:vue      # Vue playground   http://localhost:5175
pnpm lint:tokens  # component CSS に生の色が無いか
```

設計判断の記録は [`docs/notes.md`](docs/notes.md)。
