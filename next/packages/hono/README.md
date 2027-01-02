# @kerf-ui/hono

Kerf のデザインが付いた Hono JSX の UI コンポーネント。[design-css](https://github.com/ashunar0/design-css) のコンポーネントに、Kerf の色・書体・角丸などを設定している。React で使う場合は `@kerf-ui/react` を使う。

**npm では公開していない。** 公開の時期は決まっていない。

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
    "@kerf-ui/hono": "file:../kerf-ui-hono-0.0.0.tgz",
    "hono": "^5.0.6"
  }
}
```

- `hono` は 5.0.6 以上にする。それより前のバージョンでは、入力中に Dialog が閉じることがある
- `tsconfig.json` に `"jsx": "react-jsx"` と `"jsxImportSource": "hono/jsx"` を指定する
- `.tgz` を作り直したときは、`pnpm update @kerf-ui/hono` を実行する。バージョンが 0.0.0 のまま変わらないので、`pnpm install` だけでは前の内容が残る。npm の場合は、`node_modules` とロックファイルを削除してからインストールする

## 使い方

CSS を読み込む。`styles.css` を最初に書く。

```css
/* src/app.css */
@import "@kerf-ui/hono/styles.css";
@import "@kerf-ui/hono/page.css";
```

`styles.css` には、コンポーネントの見た目と Kerf のデザインが入っている。`page.css` は省略できる。ページの背景・文字と、アプリで書いたリンクやボタンのフォーカスの枠を、Kerf の値にする。

Tailwind CSS 4 を使う場合は、次の順に書く。`tailwind.css` を読み込むと、`text-fg-muted`・`bg-surface`・`rounded-md` など、Kerf の値を使うクラスが追加される。

```css
@import "@kerf-ui/hono/styles.css";
@import "tailwindcss";
@import "@kerf-ui/hono/page.css";
@import "@kerf-ui/hono/tailwind.css";
```

コンポーネントは、すべて `@kerf-ui/hono` から import する。

```tsx
import { Button, Field } from "@kerf-ui/hono";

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

Alert・Table・Tabs は、`variant` を書かないときの種類が design-css と違う。

| コンポーネント | 標準の種類 | ほかの種類 |
|---|---|---|
| `Alert`・`Alert.Root` | `outline`（白い背景に枠線） | `variant="surface"`（色付きの背景） |
| `Table.Root` | `outline`（枠あり） | `variant="plain"`（枠なし） |
| `Tabs.Root` | `plain`（下線） | `variant="subtle"`（背景付き） |

Kerf だけのコンポーネントは、まだない。

## 見た目の変更

`styles.css` のあとに読み込む CSS の `@layer ui.design` で、CSS 変数の値を変える。変数の一覧は、[@design-css/styles の README](https://github.com/ashunar0/design-css/tree/main/packages/styles#readme) にある。

```css
@layer ui.design {
  :root,
  [data-theme] {
    --ui-button-radius: 9999px;
  }
}
```

## 今の kohaku との違い

今の kohaku に Hono 版はない。`@kohaku/react` とは、コンポーネントの書き方、CSS 変数の名前（`--kh-*` から `--ui-*`）、Tailwind のクラス名の一部が違う。見た目の違い、まだないコンポーネント、クラス名の対応は、[計画書](../../../docs/design-css-plan.md) にある。

## ライセンス

MIT。アイコンの形に使っている [Lucide](https://lucide.dev) のライセンスは、`THIRD_PARTY_LICENSES` にある。
