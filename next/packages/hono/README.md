# @kohaku-next/hono

kohaku のデザインが付いた Hono JSX の UI コンポーネント。[design-css](https://github.com/ashunar0/design-css) のコンポーネントに、kohaku の色・書体・角丸などを設定している。React で使う場合は `@kohaku-next/react` を使う。

**`@kohaku-next/hono` は仮の名前で、npm では公開していない。** 正式な名前と公開の時期は決まっていない。

## インストール

`next/` で `.tgz` を作る。

```bash
pnpm install
pnpm build:packages --pack
```

`next/packages/.tarballs/` にできたファイルを、アプリの `package.json` に書く。

```json
{
  "dependencies": {
    "@kohaku-next/hono": "file:../kohaku-next-hono-0.0.0.tgz",
    "hono": "^5.0.6"
  }
}
```

- `hono` は 5.0.6 以上にする。それより前のバージョンでは、入力中に Dialog が閉じることがある
- `tsconfig.json` に `"jsx": "react-jsx"` と `"jsxImportSource": "hono/jsx"` を指定する
- `.tgz` を作り直したときは、アプリの `node_modules` とロックファイルを削除してからインストールする。バージョンが 0.0.0 のまま変わらないので、前の内容が残ることがある

## 使い方

CSS を読み込む。`styles.css` を最初に書く。

```css
/* src/app.css */
@import "@kohaku-next/hono/styles.css";
@import "@kohaku-next/hono/page.css";
```

`styles.css` には、コンポーネントの見た目と kohaku のデザインが入っている。`page.css` は省略できる。ページの背景・文字と、アプリで書いたリンクやボタンのフォーカスの枠を、kohaku の値にする。

Tailwind CSS 4 を使う場合は、次の順に書く。`tailwind.css` を読み込むと、`text-fg-muted`・`bg-surface`・`rounded-md` など、kohaku の値を使うクラスが追加される。

```css
@import "@kohaku-next/hono/styles.css";
@import "tailwindcss";
@import "@kohaku-next/hono/page.css";
@import "@kohaku-next/hono/tailwind.css";
```

コンポーネントは、すべて `@kohaku-next/hono` から import する。

```tsx
import { Button, Field } from "@kohaku-next/hono";

export function NameForm() {
  return (
    <form>
      <Field.Root required>
        <Field.Label>
          拠点名
          <Field.RequiredIndicator />
        </Field.Label>
        <Field.Input name="name" />
      </Field.Root>
      <Button type="submit">保存</Button>
    </form>
  );
}
```

ダークモードにする場合は、`<html>` に `data-theme="dark"` を付ける。

## コンポーネント

design-css のコンポーネントと関数は、すべて同じ名前で使える。一覧と使い方は、[@design-css/hono の README](https://github.com/ashunar0/design-css/tree/main/packages/hono#readme) にある。

kohaku で追加しているものは、まだない。

## 今の kohaku との違い

今の kohaku に Hono 版はない。`@kohaku/react` とは、コンポーネントの書き方、CSS 変数の名前（`--kh-*` から `--ui-*`）、Tailwind のクラス名の一部が違う。見た目の違い、まだないコンポーネント、クラス名の対応は、[計画書](../../../docs/design-css-plan.md) にある。

## ライセンス

MIT。アイコンの形に使っている [Lucide](https://lucide.dev) のライセンスは、`THIRD_PARTY_LICENSES` にある。
