# kohaku と design-css のコンポーネントの対応表

kohaku の土台を design-css に替えた場合に、今の書き方がどう変わるかをまとめる。

| 項目 | 内容 |
|---|---|
| kohaku | `@kohaku/react` / `@kohaku/vue` / `@kohaku/styles` の `f888677` の時点。Ark UI 5.40 |
| design-css | 0.2.0（タグ `v0.2.0`）。コンポーネントは 61 個。React 版と Hono 版があり、Vue 版はない |
| デザイン | Kerf のデザイン（`next/packages/css`）を使う前提で比べる。値は、design-css のリポジトリにある `designs/kohaku/` と同じ |
| 調べ方 | 両方のソース（TSX と CSS）を読んで比べた。design-css の書き方の例は 0.1.2 の型定義で、ないと書いた主な props と、0.2.0 で変わった名前は 0.2.0 の型定義で確認した。画面での比較の結果は[確認用アプリの README](../next/examples/README.md) にある |

## 使用箇所の数え方

「使用箇所」の列は、次の 4 つの数を `examples / playground（React） / playground（Vue） / storybook` の順に並べたもの。

- `@kohaku/react` か `@kohaku/vue` から読み込んだコンポーネントのタグを、構文解析で数えた。ループの中のタグは 1 と数える
- props は、そのタグに直接書いたものだけを数えた。スプレッド（`{...props}`）で渡したものは含まない
- `playground（React）` には、hisui の CSS と見比べるためのページ（`src/swap/frame.tsx`）を含む。ここは全種類を並べるページなので、画面での必要性を判断する材料にはならない。**必要性は examples の数で見る**

## 結果の概要

- design-css に対応するものがないコンポーネントは、Stack・VStack・HStack・Group・Portal・Toast・`createToaster`・`parseDate`。このうち examples で使っているのは、VStack（30）・HStack（12）・Group（7）と、`createToaster`（2）・`parseDate`（2）。Affix・Collapsible・Fieldset は 0.2.0 で加わった
- props の単位でないもののうち、examples で使っているのは、Input の `numeric`（5）、`Field.Select`（1）、IconButton の `indicator`（1）、FileUpload の `label`（3）、DatePicker の `label`（1）、Dialog の `onExitComplete`（1）など
- design-css は、並べるためのコンポーネントの代わりに Tailwind の `flex` と `gap` を使う方針。**examples・playground・storybook では Tailwind を使っていない**（hisui と見比べるページの CSS を除く）ので、移行するときに Tailwind を入れるか、アプリの CSS に書くかを決める必要がある
- 書き方の変更が多いのは、フォームのコンポーネント（Checkbox・Switch・RadioGroup・Select・Combobox・DatePicker）、Dialog、Tag、Toaster
- 名前の変更が 2 つある。見た目の種類の `emphasis` は `variant` に、`tone` の `accent` は `primary` になる。影響するコンポーネントは[一覧](#variant-と-primary-への改名)にまとめた

## 同じ書き方で使えるもの

kohaku の props がすべてそのまま通るもの。「増えるもの」は design-css だけにある props や値。

| コンポーネント | 使用箇所 | 増えるもの | 注意点 |
|---|---|---|---|
| `Actions` | 17 / 4 / 1 / 13 | なし | `align` の値も、標準の右寄せも同じ |
| `AppShell`（`Root`・`Sidebar`・`Main`・`Panel`・`Header`・`Body`） | 2 / 1 / 1 / 2 | `sidebarDrawer`（狭い画面で左の欄をボタンで開閉する） | 幅を変える CSS 変数がない。[CSS 変数](#css-変数)を参照 |
| `Avatar` | 5 / 6 / 6 / 7 | `size`（`xs`〜`2xl`）、`loading` | 標準の大きさが 32px から 40px になる。32px にする場合は `size="sm"` を指定する。単独で置く場合は `aria-label` だけでよく、`aria-hidden={false}` は不要 |
| `Breadcrumbs`（`Item`・`Link`） | 1 / 5 / 2 / 4 | なし | `href`・`current`・`asChild` と、名前「現在の位置」が同じ |
| `DescriptionList`（`Item`） | 1 / 3 / 1 / 1 | なし | `term`・`align` が同じ |
| `Link` | 9 / 4 / 2 / 12 | なし | |
| `Sidebar`（`Content`・`Group`・`MenuItem`・`MenuButton`・`MenuLabel`） | 2 / 1 / 1 / 5 | `size="md"` | 「メインメニュー」「未読あり」の読み上げも同じ |
| `Spinner` | 0 / 6 / 4 / 5 | `xs`・`xl` が見た目に反映される | 標準の大きさが 24px から 16px に、色が青から灰色になる |
| `Steps`（`Content`） | 1 / 1 / 1 / 2 | なし | `steps`・`step`・`onStepChange`・`linear` が同じ。完了した段階に「完了」の読み上げが付く。組み立て用のコンポーネントは[一部がない](#組み立て用のコンポーネント) |
| `Textarea` | 0 / 2 / 0 / 8 | `size="xs"`、`invalid` | |
| `Timeline`（`Item`） | 1 / 3 / 1 / 2 | なし | `state` の 4 つの値が同じ |
| `VisuallyHidden` | 5 / 2 / 1 / 1 | なし | |
| `createListCollection` | 10 / 1 / 1 / 2 | なし | 1 つだけ選択する Select では、`items` を直接渡せるので不要になる |
| `useComboboxCollection` | 2 / 2 / 2 / 2 | なし | 返り値を `Combobox.Root` に渡す使い方が同じ。design-css は全角と半角も区別しない。1 つだけ選択する Combobox では不要になる |

`asChild` は、渡した要素の属性の扱いが違う。kohaku は、子の要素に書いた `className` や `onClick` が、コンポーネント側の値を置き換える。design-css は、`className` を連結し、`onClick` などは両方を呼ぶ。

## 書き方が変わるもの

### variant と primary への改名

| 今 | design-css | 対象 |
|---|---|---|
| `emphasis` | `variant` | Button・IconButton・Badge・Alert |
| `tone="accent"` | `tone="primary"` | Button・IconButton・Badge・Alert |
| `data-emphasis` | `data-variant` | CSS のセレクタに書いている場合 |

Alert・Table・Tabs は、`variant` を省略したときの見た目が今の kohaku と違う。今と同じ種類にするには、次のように指定する。

| コンポーネント | 省略した場合 | 今と同じ種類にする指定 |
|---|---|---|
| Alert | 色の付いた背景（`surface`） | `variant="outline"` |
| Table | 枠なし（`plain`） | `variant="outline"` |
| Tabs | 灰色の背景の上に並べる（`subtle`） | `variant="plain"` |

### 一覧

| コンポーネント | 使用箇所 | 主な変更 |
|---|---|---|
| `Affix` | 5 / 5 / 2 / 10 | 入力欄を中に入れ、`before`・`after` で渡す |
| `Alert` | 簡易形 0 / 5 / 5 / 12、`Alert.Root` 4 / 9 / 0 / 3 | `icon` が真偽値になる。種類の指定が変わる |
| `Badge` | 7 / 21 / 4 / 14 | `variant` は 3 つ、`size` は 3 つだけ受け取る |
| `Button` | 32 / 50 / 30 / 76 | `emphasis` → `variant`、`tone="accent"` → `tone="primary"`。ほかは同じ |
| `Card` | 6 / 13 / 1 / 6 | `divided`・`emphasis`・`size` がない |
| `Checkbox` | 6 / 12 / 13 / 20 | `onCheckedChange` → `onChange`、`indeterminate` が別の prop |
| `Collapsible` | 0 / 1 / 1 / 4 | `Root`・`Trigger`・`Content` の 3 つになる |
| `Combobox` | 2 / 2 / 2 / 2 | 短い書き方か、`Control`・`Trigger`・`Empty` を自分で置く書き方になる |
| `DatePicker` | 2 / 3 / 3 / 6 | 1 つのタグで書けなくなる。値が文字列になる |
| `Dialog` | 5 / 1 / 1 / 9 | × と本文の余白を自分で置く。閉じる操作の指定が変わる |
| `Field` | 33 / 15 / 7 / 44 | 任意の印、数字の欄、標準の select |
| `Fieldset` | 3 / 1 / 0 / 4 | 必須と任意の印の指定が変わる |
| `FileUpload` | 3 / 3 / 3 / 4 | `label` を `Field.Label` で付ける。エラー文が変わる |
| `Icon` | 16 / 10 / 8 / 14 | `asChild` がなくなり、svg を中に置くだけになる |
| `IconButton` | 10 / 10 / 6 / 19 | `indicator` がない。`emphasis` → `variant` |
| `Input` | 4 / 16 / 7 / 12 | `numeric` がない |
| `Menu` | 3 / 1 / 1 / 4 | `variant="danger"` → `tone="danger"` |
| `Pagination` | 1 / 4 / 5 / 5 | `Pagination.Root` になる。`showEdges`・`type`・`translations` がない |
| `PasswordInput` | 1 / 2 / 2 / 4 | `label`・`visible` などがない |
| `Popover` | 0 / 1 / 1 / 3 | `Root` の props が減る |
| `Progress` | 2 / 5 / 5 / 6 | `value` が必須。`defaultValue` がない |
| `RadioGroup` | 3 / 2 / 3 / 3 | `items` で渡す。`onValueChange` → `onChange` |
| `Select` | 10 / 1 / 1 / 4 | 短い書き方になる。組み立てる場合は `Control` を自分で置く |
| `Switch` | 2 / 4 / 5 / 13 | `onCheckedChange` → `onChange` |
| `Table` | 6 / 4 / 1 / 10 | 該当なしの行が `Table.Empty` になる。枠を付けるには `variant` を指定する |
| `Tabs` | 3 / 1 / 1 / 3 | `Tabs.Indicator` を置く。下線にするには `variant` を指定する |
| `Tag` | 1 / 9 / 5 / 7 | `Tag.Root`・`Tag.Type`・`Tag.Remove` に分かれる |
| `Toaster` | 3 / 1 / 1 / 2 | `toaster` が組み込みになる |
| `Tooltip` | 1 / 2 / 2 / 5 | 大部分は同じ。`positioning` は `placement` だけになり、`interactive` がない |

以下の表では、左が今の書き方、右が design-css の書き方。「—」は対応するものがないことを示す。

### Affix

```tsx
// 今
<Group>
  <Field.Input numeric />
  <Affix>年</Affix>
</Group>

// design-css
<Affix after="年">
  <Field.Input inputMode="numeric" />
</Affix>
```

`before` と `after` に文字を渡すと、入力欄の説明として読み上げる。入力欄の `size` を変える場合は、`Affix` にも同じ `size` を指定する。金額は `<NumberInput unit="円">` でもよい。この場合の単位は、枠の内側の右に表示する。

### Alert

| 今 | design-css |
|---|---|
| `<Alert icon={<Foo />} tone="info">` | `<Alert.Root tone="info"><Alert.Icon><Foo /></Alert.Icon>…</Alert.Root>` |
| 簡易形でアイコンだけを消す指定はない | `<Alert icon={false}>` |
| `<Alert.Actions>` を組み立てて置く | 同じ。簡易形でも `<Alert actions={<Button size="sm">確認</Button>}>` と書ける |
| `emphasis="surface"`（型は 6 つの値を受け取る） | `variant="surface"`。受け取るのは `surface` と `outline` だけ |
| 指定なし（中立の背景） | `variant="outline"`。指定しない場合は `surface` になる |

`Alert.Root`・`Icon`・`Title`・`Description`・`List`・`Actions` の名前は同じ。`role` を付けないことも同じ。`Alert.List` に `as="ol"` が増える。

### Badge

| 今 | design-css |
|---|---|
| `emphasis="subtle" / "solid" / "outline"` | `variant` に同じ値を指定する |
| `emphasis="surface" / "ghost" / "plain"`（CSS がなく、標準と同じ見た目） | 型エラー |
| `size="sm" / "md" / "lg"`（CSS がなく、大きさは変わらない） | 同じ値で、大きさが変わる |
| `size="xs" / "xl"`（CSS がなく、大きさは変わらない） | 型エラー |

examples で `emphasis` と `size` を指定している Badge はない。

### Card

| 今 | design-css |
|---|---|
| `<Card.Root elevated>` | 同じ |
| `<Card.Root divided>` | — |
| `<Card.Root emphasis size>`（CSS がなく、見た目は変わらない） | — |

`Header`・`Title`（`asChild` も）・`Description`・`Body`・`Footer` は同じ。

### Checkbox

| 今 | design-css |
|---|---|
| `onCheckedChange={(d) => set(d.checked === true)}` | `onChange={(e) => set(e.target.checked)}` |
| `checked={all ? true : some ? "indeterminate" : false}` | `checked={all} indeterminate={some}` |
| `ids={{ hiddenInput: "agree" }}` | `id="agree"` |
| `indicator={…}`・`indeterminateIndicator={…}` | — |
| `description="…"`、`children` がラベル、`aria-label` | 同じ |
| 属性はラベルを含む全体（`<label>`）に付く | `className` と `style` だけが全体に付き、ほかは `<input>` に付く |

### Collapsible

kohaku は Ark の Collapsible をそのまま公開している。design-css にあるのは `Root`・`Trigger`・`Content` だけで、`open`・`defaultOpen`・`onOpenChange`・`disabled` は同じ。

### Combobox

1 つだけ選択する場合は、1 つのタグで書ける。

```tsx
// 今
const approver = useComboboxCollection({ items: approvers, keywords: (a) => a.kana })
<Combobox.Root {...approver}>
  <Combobox.Label>承認者</Combobox.Label>
  <Combobox.Input placeholder="氏名・部署で検索" />
  <Combobox.Content>
    {approver.collection.items.map((a) => (
      <Combobox.Item key={a.value} item={a}>
        <Combobox.ItemText>{a.label}</Combobox.ItemText>
        <Combobox.ItemIndicator />
      </Combobox.Item>
    ))}
  </Combobox.Content>
</Combobox.Root>

// design-css
<Field.Root>
  <Field.Label>承認者</Field.Label>
  <Combobox items={approvers} keywords={(a) => a.kana} placeholder="氏名・部署で検索" />
</Field.Root>
```

複数選択などで組み立てる場合の違い。

| 今 | design-css |
|---|---|
| `<Combobox.Input size="sm">` が枠と開閉のボタンを含む | `<Combobox.Root size="sm">` の中に `<Combobox.Control><Combobox.Input /><Combobox.Trigger /></Combobox.Control>` |
| `<Combobox.Input>{選択した項目の Tag}</Combobox.Input>` | `<Combobox.Input tags />` |
| `<Combobox.Content emptyText="…">`（省略すると標準の文） | `<Combobox.Content>` の中に `<Combobox.Empty>該当する候補がありません</Combobox.Empty>` |
| `<Combobox.Label data-optional>` | `Field.Root` の中で `<Field.Label optional>` |
| `translations` | 同じ |

選択の解除（`ClearTrigger`）は「選択を解除」、件数は「候補 N 件」など、読み上げの文言は同じ。

### DatePicker

```tsx
// 今
<Field.Root required invalid={!!error}>
  <DatePicker label={<>利用日<Field.RequiredIndicator /></>} value={date} onValueChange={(d) => setDate(d.value)} />
</Field.Root>

// design-css
<Field.Root required invalid={!!error}>
  <Field.Label>利用日<Field.RequiredIndicator /></Field.Label>
  <DatePicker.Root value={date} onValueChange={(d) => setDate(d.value)}>
    <DatePicker.Control>
      <DatePicker.Input />
      <DatePicker.Trigger />
    </DatePicker.Control>
    <DatePicker.Content />
  </DatePicker.Root>
</Field.Root>
```

| 今 | design-css |
|---|---|
| 値は `DateValue[]`。`defaultValue={[parseDate("2026-12-28")]}` | 値は `string[]`。`defaultValue={["2026-12-28"]}` |
| `min`・`max` も `parseDate("…")` | `min="2026-12-01"` |
| `label="利用日"` | Field の中は `Field.Label`、外は `DatePicker.Label` |
| `selectionMode="range"` だけで欄が 2 つになる | `selectionMode="range"` に加えて、`<DatePicker.Input />`・`<DatePicker.RangeSeparator />`・`<DatePicker.Input index={1} />` を並べる |
| 期間の片方だけを入力すると、値は 1 つの配列 | `["2026-12-28", ""]` のように、未入力の側が空の文字列になる |
| `inputLabels={["開始", "終了"]}` | `<DatePicker.Input aria-label="開始" />` |
| `selectionMode="multiple"` | — |
| `closeOnSelect`・`defaultOpen`・`locale`・`translations`・`positioning` など Ark の props | — |

読み上げと表示の文言の違い。

| 場所 | 今 | design-css |
|---|---|---|
| 未入力の欄 | yyyy/mm/dd | 年/月/日 |
| 月・年の切り替え | 月を選ぶ／年を選ぶ | 月を選択／年を選択 |
| 今日の日付 | 今日、2026年12月28日… | 2026年12月28日…、今日 |
| 選択中・開始日・終了日 | 日付の前に付ける | 日付の後ろに付ける。今日と重なる場合は両方を読む |
| 選択できない日 | 選べません。（日付） | （日付）、選択不可 |

### Dialog

```tsx
// 今
<Dialog.Root open={open} onOpenChange={(d) => setOpen(d.open)} initialFocusEl={() => input.current}>
  <Dialog.Content>
    <Dialog.Title>メンバーを招待</Dialog.Title>
    <Field.Root>…</Field.Root>
    <Actions>…</Actions>
  </Dialog.Content>
</Dialog.Root>

// design-css
<Dialog.Root open={open} onOpenChange={(d) => setOpen(d.open)} initialFocusTo={input}>
  <Dialog.Content>
    <Dialog.CloseButton />
    <Dialog.Title>メンバーを招待</Dialog.Title>
    <Dialog.Body><Field.Root>…</Field.Root></Dialog.Body>
    <Dialog.Footer>…</Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
```

| 今 | design-css | examples |
|---|---|---|
| × は自動で付く | `<Dialog.CloseButton />` を `Dialog.Content` の先頭に置く | 5 |
| `<Dialog.Content withoutCloseTrigger>` | `Dialog.CloseButton` を置かない | 0 |
| `<Dialog.Content closeLabel="…">` | `<Dialog.CloseButton label="…" />`（標準は同じ「閉じる」） | 0 |
| `<Dialog.Content withoutBackdrop>` | `<Dialog.Root modal={false}>`。背景を操作できるようになる点が違う | 0 |
| 中身の間隔は `Dialog.Content` が 16px 空ける | `Dialog.Body` と `Dialog.Footer` に入れる。直接並べると間隔が空かない | 5 |
| ボタンは `Actions` で並べる | `Dialog.Footer`。Dialog の外でも使うフォームでは `Actions` のままでもよい | 5 |
| `initialFocusEl={() => ref.current}` | `initialFocusTo={ref}` | 5 |
| `finalFocusEl` | `returnFocusTo={ref}`。開いたボタンがなくなったか、無効になった場合だけ移す | 0 |
| `closeOnInteractOutside={false}` | `closedby="closerequest"` | 0 |
| `closeOnInteractOutside={false} closeOnEscape={false}` | `closedby="none"` | 0 |
| `onExitComplete={() => setValue([])}` | —（`unmountOnExit` を付けると、閉じたあとに中身が消え、中で持つ状態は最初に戻る） | 1 |
| `role="alertdialog"` | 同じ。外側を押しても閉じない | 1 |
| `lazyMount` | — | 0 |

`Trigger`・`Title`・`Description`・`CloseTrigger` の使い方は同じ。

### Field

| 今 | design-css | examples |
|---|---|---|
| `<Field.Label data-optional>` | `<Field.Label optional>` | 1 |
| `<Select.Label data-optional>`・`<Combobox.Label data-optional>` | `Field.Root` で囲み、`<Field.Label optional>` | 2 |
| Field の中の Select・Combobox・DatePicker に、それぞれの `Label` を置く | `Field.Label` を置く | 4 |
| `{error && <Field.ErrorText>…}` | 条件を付けずに置く。`invalid` の間だけ文が表示される | 0（すでに条件なし） |
| `<Field.RequiredIndicator />` の文は CSS 変数 `--kh-field-required-text` | `<Field.RequiredIndicator>必須</Field.RequiredIndicator>` の中身で変える | 0 |
| `<Field.Input numeric>` | `NumberInput` か、`inputMode` と CSS の指定（[Input](#input)） | 5 |
| `<Field.Select>` | `Select`（[値と props](#値と-props)） | 1 |
| `ids` | `Field.Root` の `id` だけ | 0 |

`Root`（`required`・`invalid`・`disabled`・`readOnly`・`id`）・`HelperText`・`Input`・`Textarea` は同じ。

### Fieldset

| 今 | design-css |
|---|---|
| `<Fieldset.Legend data-required>氏名</Fieldset.Legend>` | `<Fieldset.Root required>` の中に `<Fieldset.Legend>氏名<Fieldset.RequiredIndicator /></Fieldset.Legend>` |
| `<Fieldset.Legend data-optional>` | `<Fieldset.Legend optional>` |
| `<Fieldset.Root invalid disabled>`・`HelperText`・`ErrorText` | 同じ。`disabled` は中の入力欄にも伝わる。`invalid` と `required` は、中の入力欄にも指定する |
| 中の入力欄を `Group` で並べる | `Group` がないので、間隔は `Fieldset.Root` に任せる |

### FileUpload

| 今 | design-css |
|---|---|
| `<FileUpload label="領収書">` | `<Field.Root><Field.Label>領収書</Field.Label><FileUpload /></Field.Root>` か `aria-label` |
| `defaultAcceptedFiles`・`minFileSize`・`validate`・`translations` など Ark の props | — |
| `formatError={(error, file) => …}`。Ark のエラーをすべて受け取る | 同じ名前。エラーは `FILE_INVALID_TYPE`・`FILE_TOO_LARGE`・`FILE_EXISTS`・`TOO_MANY_FILES` の 4 つ |
| `accept`・`maxFiles`・`maxFileSize`・`acceptedFiles`・`onFileChange`・`dropzoneText`・`triggerText` | 同じ |

| エラー | 今 | design-css |
|---|---|---|
| 形式 | この形式のファイルは選べません | この形式のファイルは選択できません。 |
| 大きさ | ファイルが大きすぎます | 上限の 10 MB を超えています。 |
| 重複 | 同じファイルがすでに選ばれています | 同じファイルを選択済みです。 |
| 件数 | ファイルの数が上限を超えています | 選択できるファイルは 5 件までです。 |

### Icon

| 今 | design-css |
|---|---|
| `<Icon asChild><Search /></Icon>` | `<Icon><Search /></Icon>` |
| `<Icon><path d="…" /></Icon>` | `<Icon><svg viewBox="0 0 24 24" …><path d="…" /></svg></Icon>` |
| `<Icon className="…">` など svg の属性 | 中に置く svg に書く。`Icon` が受け取るのは `size` と `children` だけ |

### IconButton

| 今 | design-css |
|---|---|
| `<IconButton indicator>` | —（[値と props](#値と-props)） |
| `label`・`size`・`tone`・`loading`・`asChild` | 同じ |
| `emphasis` | `variant`。標準も同じ `ghost` |

### Input

| 今 | design-css |
|---|---|
| `<Input numeric value onChange>`（金額・数量） | `<NumberInput value onValueChange={({ value }) => …} />` |
| `<Input numeric>`（年・月・日など、桁区切りを付けない数字） | `<Input inputMode="numeric">` に、右寄せと `font-variant-numeric: tabular-nums` の CSS を付ける |
| `size`・`icon` | 同じ |

`NumberInput` は桁区切りを必ず付けるため、西暦は「1,990」と表示される。年の欄には使えない。

### Menu

| 今 | design-css |
|---|---|
| `<Menu.Item value="delete" variant="danger">` | `<Menu.Item value="delete" tone="danger">` |
| `<Menu.Root onSelect={(d) => …d.value}>` | 同じ。項目ごとの `<Menu.Item onSelect={() => …}>` も使える |
| `positioning`・`Separator`・`ItemGroup`・`CheckboxItem`・`RadioItem`・`TriggerItem` | 同じ。チェックとラジオの印は自動で付く |

`Menu.Root` は閉じている間も一覧の要素を HTML に残す。`Menu.Trigger` の隣の要素との間隔を CSS で付けている場合は、`div` で囲む。

### Pagination

| 今 | design-css |
|---|---|
| `<Pagination count pageSize page onPageChange siblingCount />` | `<Pagination.Root count pageSize page onPageChange siblingCount />` |
| `<Pagination showEdges />` | `<Pagination.Root>` の中に `FirstTrigger`・`PrevTrigger`・`Items`・`NextTrigger`・`LastTrigger` を並べる |
| `type="link" getPageUrl={…}` | `getPageUrl={…}` |
| `translations` | 各コンポーネントの `aria-label` |

最後のページの読み上げが「最後のページ、8 ページ目」から「8 ページ目」になる。ほかの文言は同じ。

### PasswordInput

| 今 | design-css |
|---|---|
| `<PasswordInput label="パスワード">` | `<Field.Root><Field.Label>…</Field.Label><PasswordInput /></Field.Root>` |
| `visible`・`defaultVisible`・`onVisibilityChange`・`ignorePasswordManagers`・`translations` | — |
| `autoComplete="new-password"` | 同じ |

表示を切り替えるボタンの読み上げが「パスワードを隠す」から「パスワードを非表示」になる。フォームを送信すると、隠した状態に戻る。`size`・`flushed`・`invalid` が増える。

### Popover

| 今 | design-css |
|---|---|
| `positioning={{ placement, … }}`。Ark の指定をすべて受け取る | `placement` だけ |
| `closeOnInteractOutside`・`modal`・`autoFocus` など Ark の props | — |
| `Root`・`Trigger`・`Anchor`・`Content`・`Title`・`Description`・`CloseTrigger` | 同じ |

### Progress

| 今 | design-css |
|---|---|
| `<Progress label="…" />`（`value` を省略すると、終わりがわからない処理） | `<Progress label="…" value={null} />` |
| `defaultValue={40}` | `value={40}`。`defaultValue` は `<div>` の属性として扱われ、`value` があると型エラーにならない |
| `label`・`showValue`・`formatOptions`・`min`・`max` | 同じ |

### RadioGroup

```tsx
// 今
<RadioGroup label="利用形態" value={plan} onValueChange={(d) => setPlan(d.value ?? "personal")}>
  <RadioGroup.Item value="personal">個人</RadioGroup.Item>
  <RadioGroup.Item value="corp">法人</RadioGroup.Item>
</RadioGroup>

// design-css
<RadioGroup
  label="利用形態"
  items={[
    { label: "個人", value: "personal" },
    { label: "法人", value: "corp" },
  ]}
  value={plan}
  onChange={(e) => setPlan(e.target.value)}
/>
```

組み立てる場合は `RadioGroup.Root` の中に `<RadioGroup.Item value><RadioGroup.ItemControl /><RadioGroup.ItemText>…</RadioGroup.ItemText></RadioGroup.Item>` を並べる。`items` の `description` で、選択肢ごとの補足文を付けられる。`orientation="horizontal"` は同じ。

`value` の型は、`items` に書いた値に限られる。examples の会員登録のように `useState("personal")`（型は `string`）で持っている場合は、`useState<"personal" | "corp">("personal")` に変えないと型エラーになる。

### Select

1 つだけ選択する場合は、1 つのタグで書ける。examples の 10 か所は、どれも 1 つだけ選択し、選択肢の中身も文字だけなので、この形にできる。

```tsx
// 今
const roles = createListCollection({ items })
<Select.Root collection={roles} value={[role]} onValueChange={(d) => setRole(d.value[0])}>
  <Select.Label>権限</Select.Label>
  <Select.Trigger size="sm">
    <Select.ValueText placeholder="選択してください" />
    <Select.Indicator />
  </Select.Trigger>
  <Select.Content>
    {roles.items.map((r) => (
      <Select.Item key={r.value} item={r}>
        <Select.ItemText>{r.label}</Select.ItemText>
        <Select.ItemIndicator />
      </Select.Item>
    ))}
  </Select.Content>
</Select.Root>

// design-css
<Field.Root>
  <Field.Label>権限</Field.Label>
  <Select items={items} value={role} onValueChange={({ value }) => setRole(value)} placeholder="選択してください" size="sm" />
</Field.Root>
```

| 今（組み立てる場合） | design-css（組み立てる場合） |
|---|---|
| `<Select.Trigger size="sm">` が `Control` を含む | `<Select.Root size="sm">` の中に `<Select.Control><Select.Trigger>…</Select.Trigger></Select.Control>` |
| 値は文字列の配列 | 同じ。短い書き方では文字列か `null` |
| `<Select.ItemGroup id="…">` と `<Select.ItemGroupLabel htmlFor="…">` | `id` と `htmlFor` は不要 |
| `HiddenSelect`・`ValueText`・`Indicator`・`ClearTrigger`・`ItemText`・`ItemIndicator` | 同じ |

### Switch

| 今 | design-css |
|---|---|
| `onCheckedChange={(d) => set(d.checked)}` | `onChange={(e) => set(e.target.checked)}` |
| `description`・`disabled`・`invalid`・`aria-label`、`children` がラベル | 同じ |
| 属性はラベルを含む全体に付く | `className` と `style` だけが全体に付き、ほかは `<input>` に付く |

### Table

| 今 | design-css |
|---|---|
| `<Table.Row empty><Table.Cell colSpan={7}>該当する申請はありません</Table.Cell></Table.Row>`（examples 3） | `<Table.Empty colSpan={7}>該当する申請はありません</Table.Empty>` |
| 指定なし（枠あり） | `<Table.Root variant="outline">` |
| `numeric`・`fit`・`align`・`selected`・`RowHeader`・`Footer` | 同じ |

### Tabs

| 今 | design-css |
|---|---|
| 指定なし（下線） | `<Tabs.Root variant="plain">` |
| `<Tabs.List><Tabs.Trigger>…` | `<Tabs.List>` の直下に `<Tabs.Indicator />` を足す。置かないと、選択中の印が表示されない |
| `lazyMount`・`unmountOnExit`・`loopFocus`・`deselectable` | — |
| `value`・`defaultValue`・`onValueChange`・`orientation`・`activationMode` | 同じ |

### Tag

| 今 | design-css |
|---|---|
| `<Tag type="状態" onRemove={clear}>承認待ち</Tag>` | `<Tag.Root><Tag.Type>状態</Tag.Type>承認待ち<Tag.Remove aria-label="状態「承認待ち」を外す" onClick={clear} /></Tag.Root>` |
| `removeLabel`。省略すると中身から「状態「承認待ち」を外す」を作る | `Tag.Remove` の `aria-label`。必須で、自動では作らない |
| 外したあとのフォーカスは、使う側が移す | `Tag.Group` で囲むと、次の Tag に移る |

### Toaster

| 今 | design-css |
|---|---|
| `const toaster = createToaster({ placement: "bottom-end", gap: 12 })` | `import { toaster } from "@design-css/react"` |
| `<Toaster toaster={toaster} />` | `<Toaster />` |
| `toaster.create({ title })`（`type` なし） | 同じ。`type` が `info` ではなく `neutral` になる。どちらもアイコンは付かない |
| `toaster.success` / `error` / `warning` / `promise` | 同じ |
| `placement`・`max`・`overlap`・`gap` | —（右下、3 つまで、重ねない） |
| `<Toaster>{(toast) => …}</Toaster>` で中身を組み立てる | — |
| 名前「通知」「通知を閉じる」 | 同じ。`label` と `closeLabel` で変えられる |

### Tooltip

| 今 | design-css |
|---|---|
| `interactive`（標準は `true`） | 指定なしで同じ動作。無効にはできない |
| `positioning`。Ark の指定をすべて受け取る | `placement` だけ |
| `openDelay`・`closeDelay`・`open`・`disabled` | 同じ。時間の標準も同じ 400ms と 150ms |
| `Root`・`Trigger`・`Content` | 同じ |

`IconButton` の `label` と同じ文を入れた場合、design-css は説明として読み上げない。

### 型の名前

| 今 | design-css |
|---|---|
| `ButtonProps` `IconButtonProps` `BadgeProps` `LinkProps` `BreadcrumbsProps` `BreadcrumbsItemProps` `BreadcrumbsLinkProps` `AlertProps` `InputProps` `PasswordInputProps` `TextareaProps` `ActionsProps` `CheckboxProps` `SwitchProps` `RadioGroupProps` `AvatarProps` `DescriptionListProps` `DescriptionListItemProps` `ProgressProps` `TimelineProps` `TimelineItemProps` `StepsProps` `FileUploadProps` | 同じ名前で公開している。中身は、上の props の違いに応じて変わる |
| `Tone` | `ButtonTone`・`BadgeTone`・`AlertTone`（`accent` が `primary` になり、ほかの 5 つは同じ） |
| `Emphasis` | `ButtonVariant`・`BadgeVariant`・`AlertVariant`・`TableVariant`・`TabsVariant` |
| `Size` | `ButtonSize`・`BadgeSize`・`AvatarSize`・`TableSize` |
| `FieldSize` | `InputSize`（`xs` が増える） |
| `DatePickerProps` | `DatePickerRootProps` |
| `TimelineState` | `TimelineItemProps["state"]` |
| `AlertRootProps` `CardRootProps` `CardTitleProps` `TableRootProps` `TableRowProps` `TableHeadProps` `TableCellProps` `SidebarContentProps` `SidebarGroupProps` `SidebarMenuButtonProps` `DialogContentProps` `SelectTriggerProps` `SelectContentProps` `ComboboxRootProps` `ComboboxInputProps` `ComboboxContentProps` `TooltipRootProps` `TooltipContentProps` `PopoverContentProps` `MenuContentProps` `MenuItemProps` `PaginationProps` `TagProps` `ToasterProps` `RadioGroupItemProps` `SpinnerProps` `IconProps` `VisuallyHiddenProps` | 公開していない。`ComponentProps<typeof Card.Root>` のように取り出す |
| `StackProps` `VStackProps` `HStackProps` `GroupProps` `Gap` | コンポーネントごとない |
| `AffixProps` | 同じ名前で公開している。中身は違う |

`RadioGroupItem` という型は design-css にもあるが、`items` に渡す値の型で、`RadioGroupItemProps` とは別のもの。

## design-css にないもの

### コンポーネントと関数

| 名前 | 役割 | 使用箇所 | 代わりの書き方 |
|---|---|---|---|
| `VStack` | 縦に並べ、間隔を決める | 30 / 2 / 2 / 5 | Tailwind の `flex flex-col gap-4`。design-css は「追加しない」と決めている（`docs/decisions.md`） |
| `HStack` | 横に並べ、間隔を決める | 12 / 13 / 8 / 13 | `flex items-center gap-2`。`wrap` は `flex-wrap`、`justify="between"` は `justify-between` |
| `Stack` | 縦横を `direction` で決める | 0 / 7 / 0 / 0 | 同上。ほかに examples の 6 つの画面で、`header` に `data-scope="stack"` を直接書いている |
| `Group` | 入力欄とボタンを横に並べる。`size` で高さをまとめて指定し、`attached` で隙間なくつなげる | 7 / 8 / 5 / 24 | `flex items-center gap-2`。大きさは、中のコンポーネントにそれぞれ `size` を付ける。つなげる場合は、角丸と枠の重なりを CSS で書く |
| `Portal` | 中身を `body` の直下に描画する | 0 / 0 / 0 / 0 | React の `createPortal`。Dialog や一覧は最前面に表示されるので、そのための指定は不要 |
| `Toast` | `Toaster` の中身を自分で組み立てるときのコンポーネント | 0 / 0 / 0 / 0 | なし。通知の中身は `title`・`description`・`action` に限られる |
| `createToaster` | 通知を表示する `toaster` を作る | 2 / 1 / 1 / 1 | 組み込みの `toaster` |
| `parseDate` | 文字列を DatePicker の値に変える | 2 / 2 / 0 / 8 | 不要。値が `"2026-12-28"` の文字列になる |

`VStack` の `gap` と Tailwind のクラスの対応（examples で使っている値の数は `VStack` / `HStack`）。

| `gap` | 長さ | Tailwind | examples |
|---|---|---|---|
| `none` | 0 | `gap-0` | 0 / 0 |
| `2xs` | 4px | `gap-1` | 2 / 2 |
| `xs` | 8px | `gap-2` | 0 / 3 |
| `sm` | 12px | `gap-3` | 3 / 5 |
| `md`（標準） | 16px | `gap-4` | 12 / 2 |
| `lg` | 24px | `gap-6` | 11 / 0 |
| `xl` | 32px | `gap-8` | 2 / 0 |
| `2xl` | 48px | `gap-12` | 0 / 0 |

### 値と props

| 名前 | 役割 | 使用箇所 | 代わりの書き方 |
|---|---|---|---|
| Input・`Field.Input` の `numeric` | 右寄せ、等幅の数字、数字のキーボード | `Input` 0 / 4 / 2 / 1、`Field.Input` 5 / 2 / 0 / 1 | 金額（examples 2）は `NumberInput`。年・月・日（examples 3）は [Affix](#affix) を参照 |
| `Field.Select` | ブラウザ標準の select を、入力欄と同じ見た目で表示する。スマートフォンでは OS の選択画面が開き、ブラウザの自動入力も使える | 1 / 1 / 0 / 2 | `Select`。examples では都道府県の欄で `autoComplete="address-level1"` と一緒に使っている。`Select` で自動入力が動くかは未確認 |
| IconButton の `indicator` | 右上に点を表示する（未読など） | 1 / 2 / 1 / 2 | `position: relative` の要素で囲み、点を自分で重ねる。examples ではヘッダーの通知のボタンで使っている |
| Card の `divided` | 見出し・ボタンの行と本文の間に線を引く | 0 / 2 / 0 / 0 | `Card.Header` などに `className` で線を付ける |
| `data-label-position="side"`（Field・Fieldset、または囲む要素） | ラベルを入力欄の左に置く。狭い幅では上に戻す | 0 / 0 / 0 / 4 | なし。`Field.Root` の `className` で grid にする |
| Pagination の `showEdges` | 最初と最後のページへのボタン | 0 / 1 / 1 / 1 | `FirstTrigger` と `LastTrigger` を並べる |
| DatePicker を 1 つのタグで書く形、`label` | 欄とカレンダーの組み立てを省く | 2 / 3 / 3 / 6 | [DatePicker](#datepicker) の形。アプリの中で 1 つのコンポーネントにまとめる |
| DatePicker の `closeOnSelect`・`defaultOpen` | 選択しても閉じない、最初から開く | 0 / 0 / 0 / 1 | なし |
| DatePicker の `selectionMode="multiple"` | 複数の日を選択する | 0 / 0 / 0 / 0 | なし |
| Checkbox の `indicator` | チェックの絵柄を替える | 0 / 1 / 0 / 0 | なし |
| Dialog の `onExitComplete` | 閉じるアニメーションのあとに処理を呼ぶ | 1 / 0 / 0 / 0 | 中身を別のコンポーネントに分けて状態を持たせ、`unmountOnExit` を付ける |
| Dialog の `withoutBackdrop` | 背面を暗くしない | 0 / 0 / 0 / 1 | `modal={false}`。背景を操作できるようになる |
| PasswordInput の `defaultVisible`・`visible` | 最初から文字を表示する | 0 / 0 / 0 / 1 | なし |
| Popover の `closeOnInteractOutside` | 外側を押しても閉じない | 0 / 0 / 0 / 1 | `open` を使う側で持ち、`onOpenChange` を無視する（動作は未確認） |
| Progress の `defaultValue` | 最初の値を渡す | 0 / 5 / 5 / 6 | `value` |
| Toaster の `overlap`・`placement`・`max` | 通知を重ねる、位置と数を変える | `overlap` 0 / 1 / 1 / 1 | なし |
| Alert の `icon` に渡す要素 | アイコンを差し替える | 0 / 1 / 0 / 0 | `Alert.Root` と `Alert.Icon` |
| `translations`（DatePicker・Pagination・PasswordInput・FileUpload） | 読み上げの文をまとめて変える | 0 / 0 / 0 / 0 | コンポーネントごとの `aria-label`。変えられない文もある |

### 組み立て用のコンポーネント

kohaku が Ark から再公開しているもののうち、design-css にないもの。**使用箇所は、どれも 0。**

| コンポーネント | design-css にないコンポーネント |
|---|---|
| Checkbox | `Indicator` `HiddenInput` `Context` |
| Switch | `Thumb` `HiddenInput` `Context` |
| RadioGroup | `RawItem` `ItemHiddenInput` `Indicator` `Context` `ItemContext` |
| Dialog | `Backdrop` `Positioner` `RawContent` `RootProvider`（`Context` はあるが、渡す値は `open` と `setOpen` だけ） |
| Select | `RawTrigger` `RawContent` `Positioner` `List` `Context` `ItemContext` `RootProvider` |
| Combobox | `RawRoot` `RawInput` `RawContent` `Positioner` `List` `Context` `ItemContext` `RootProvider` |
| Popover | `Arrow` `ArrowTip` `Indicator` `Positioner` `RawContent` `Context` `RootProvider` |
| Tooltip | `Arrow` `ArrowTip` `Positioner` `RawRoot` `RawContent` `Context` `RootProvider` |
| Menu | `Arrow` `ArrowTip` `Indicator` `ItemIndicator` `Positioner` `RawContent` `RawItem` `Context` `ItemContext` `RootProvider` |
| Field | `Context` `Item` `RootProvider` |
| DatePicker | `ClearTrigger` `Positioner` `Context` `Calendar` `translations` |
| PasswordInput | `Root` `Label` `Control` `Input` `VisibilityTrigger` `Indicator` `Context` `translations` |
| Avatar | `Root` `Image` `Fallback` `Context` |
| Progress | `Context` |
| Steps | `Separator` `CompletedContent` `NextTrigger` `PrevTrigger` `Context` |
| FileUpload | `Label` `HiddenInput` `ItemGroup` `Item` `ItemPreview` `ItemPreviewImage` `ItemName` `ItemSizeText` `ItemDeleteTrigger` `ClearTrigger`（一覧は `FileList` が描画し、`Context` の `clearFiles` ですべて削除できる） |
| Tabs | `RootProvider` |

### CSS 変数

kohaku の `--kh-*` は、どれもそのままでは使えない。色などの共通の値は `--ui-*` に対応するものがある。コンポーネントごとの変数は、次のものを上書きしている。

| 今 | 上書きしている場所 | 代わりの書き方 |
|---|---|---|
| `--kh-app-shell-sidebar-width` | examples 1 | `AppShell.Sidebar` の `className` で幅を指定する |
| `--kh-app-shell-header-padding` | examples 1 | `AppShell.Header` の `className` |
| `--kh-app-shell-height`・`--kh-app-shell-panel-width` | playground（React・Vue）各 1、storybook は `height` だけ 1 | `AppShell.Root`・`AppShell.Panel` の `className` |
| `--kh-avatar-size: 1.25rem` | examples 1 | `size` の最小は `xs`（24px）なので、20px は `className` で幅と高さを指定する |
| `--kh-button-radius` | playground（React）1、storybook 1 | IconButton は `round`、Button は `className` |
| `--kh-badge-bg`・`--kh-badge-fg` | playground（React）各 1 | `className` |
| `--kh-switch-width`・`--kh-switch-height` | storybook 各 2 | `--ui-switch-width`・`--ui-switch-height` |

Tailwind のクラスは、**同じ名前で大きさが変わるもの**がある。

| 今（`@kohaku/styles/tailwind`） | design-css |
|---|---|
| `text-sm` は 12px | `text-xs` が 12px、`text-sm` は 14px |
| `text-base` は 14px | `text-sm` が 14px、`text-base` は 16px |
| `text-fg-body` | `text-fg-soft` |
| `bg-accent` | `bg-primary-solid` |
| `bg-accent-soft` / `text-accent-deep` | `bg-primary-subtle` / `text-primary-fg` |

## design-css にしかないもの

| コンポーネント | 内容 |
|---|---|
| 0.2.0 で加わったもの（19 個） | `Accordion`・`Clipboard`・`Command`・`Drawer`・`Empty`・`Heading`・`HoverCard`・`Kbd`・`PinInput`・`SegmentGroup`・`Separator`・`Skeleton`・`Slider`・`Splitter`・`TagsInput`・`TimeInput`・`Toggle`・`ToggleGroup`・`TreeView` |
| AppShell | `sidebarDrawer`、`SidebarTrigger`、`SidebarCloseTrigger` |
| `NumberInput` | 金額や数量の欄。桁区切り、単位、`min`・`max`、小数、マイナス、全角の入力 |
| Alert | 簡易形の `actions`、`icon={false}`、`Alert.List as="ol"` |
| Avatar | `size`、`loading="lazy"` |
| Badge | `size` による大きさの違い、`solid` のすべての tone |
| Button | `subtle`・`surface`・`plain` と `size="xl"` の見た目（kohaku は型だけで、CSS がない） |
| Combobox・Select | `items` を渡す短い書き方、`clearable`。Combobox は `tags` |
| DatePicker | `size` |
| Dialog | `Body`・`Footer`・`CloseButton`、`returnFocusTo`、`closedby` |
| IconButton | `round`（円形） |
| Input・PasswordInput | `flushed`（下線だけの形） |
| 入力欄のすべて | `size="xs"` |
| Popover | `anchor`（1 つの Popover を複数のボタンで共用する） |
| RadioGroup | `items`、選択肢ごとの `description` |
| Table | `SortableHead`（並べ替え）、`Empty`、`size="sm"`、`maxHeight`（見出しの固定）、`pinnedColumns`（列の固定）、`variant` |
| Tabs | `variant`（`subtle` / `plain`） |
| Tag | `Group`（外したあとのフォーカスの移動） |
| `toaster` | 組み込み。Dialog を開いている間は、Dialog の中に表示する |
| `@design-css/react/functions` | `focusFirstInvalid`（エラーの欄への移動）、`useSubmitGuard`（二重送信の防止）、`useLeaveWarning`（離脱の警告）、`useCopy`、`useHotkey`、`useVisible`、`useCurrentHeading`、`isComposing`、`readStorage`・`writeStorage` |
| `@design-css/hono` | Hono JSX 版。61 個すべて |

## 見た目の違い

CSS を読んでわかるもの。左が今の kohaku、右が Kerf（design-css に Kerf のデザインを付けたもの）。「決定」は、design-css の `docs/decisions.md` に理由が書かれていて、デザインの側では変えられないもの。

画面で確認した違いは、計画書の[変わった見た目の一覧](design-css-plan.md#変わった見た目の一覧)にある。

### 配置が変わるもの

| コンポーネント | 今 | design-css | 決定 |
|---|---|---|---|
| Switch | ラベルが左、スイッチは右端 | スイッチが左、ラベルはその右 | ○ |
| Alert | ボタンは文の右 | ボタンは文の下 | ○ |
| Dialog（長い場合） | Dialog ごと画面の中でスクロールする | 画面に収まる高さにし、Dialog の中でスクロールする | ○ |
| Affix → NumberInput | 単位は枠の外 | 単位は枠の内側の右。`Affix` を使う場合は枠の外 | |
| DatePicker | 幅は中身に合わせる | 幅は親の幅いっぱい | |
| Toast | 重ねて表示できる（`overlap`） | 重ねずに 3 つまで並べる | ○ |
| FileUpload | 長いファイル名は「…」で省略する | 折り返す | ○ |
| Tabs | 中身の上下に 16px の余白がある | 余白がない | |
| Steps | 段階の一覧と中身の間隔は使う側が空ける | 24px 空ける | |

### 大きさと余白が変わるもの

| コンポーネント | 今 | design-css | 決定 |
|---|---|---|---|
| Card | 外側 16px、区画の間 12px | 外側 24px、区画の間 16px | ○ |
| Avatar（標準） | 32px | 40px | |
| Spinner（標準） | 24px | 16px | |
| Alert のアイコン | 16px | 20px | |
| Badge | 角丸 6px、左右の余白 8px | 角丸 8px、左右の余白 6px | |
| Textarea | 上下の余白 12px | 上下の余白 8px | |
| Table のセル | 上下の余白なし（高さ 48px で決まる） | 上下の余白 4px（高さは同じ 48px） | |
| Table の該当なしの文字 | 12px | 14px | |
| Progress の数字（ラベルあり） | 12px | 14px | |
| Field の「必須」「任意」 | 10px | 12px | |
| Select・Combobox の一覧の高さ | 最大 18rem | 画面に収まる高さまで | |
| Pagination の番号 | 左右の余白 8px | 左右の余白 4px（1 桁では同じ 36px） | |
| タッチ端末の入力欄 | 指定した大きさのまま | 文字を 16px 以上にする | ○ |
| 押せる範囲 | 見た目の大きさ | 24px 未満のものは 24px に広げる（見た目は同じ） | ○ |

### 色・線・太さが変わるもの

| コンポーネント | 今 | design-css | 決定 |
|---|---|---|---|
| Timeline | 完了は緑、進行中は黄。線は 2px | 完了も進行中も青。線は 1px | ○（色） |
| Spinner | 青。弧が伸び縮みする | 灰色。弧の長さは一定 | |
| Button の `subtle`・`surface`・`plain`、`size="xl"` | CSS がなく、`solid`・`md` と同じ見た目 | 種類ごとの見た目になる | |
| Button の処理中 | 弧が伸び縮みする | 弧の長さは一定 | |
| Badge の `solid` | 青だけ | すべての tone | |
| Badge の `outline` | 枠は共通の灰色 | 枠も tone の色（文字はどちらも tone の色） | |
| Tag | 枠は濃い灰色。× は円で囲んだ形（16px） | 枠は入力欄と同じ薄い灰色。× だけの形（12px） | |
| Switch のエラー | スイッチの背景を赤くする | 枠だけを赤くする | ○ |
| 無効な欄のラベルと補足文 | 薄くする | 薄くしない | ○ |
| エラーの欄のフォーカス | 枠と同じ太さの輪 | 輪を太くする | ○ |
| Alert・Toast のエラーのアイコン | 円に × | 円に ! | |
| Toast の `info` | アイコンなし | アイコンあり。`type` を省略した場合はアイコンなし | |
| Checkbox のチェック | 線の太さ 2 | 線の太さ 3 | |
| Card の `divided` | 線あり | なし | |
| Breadcrumbs の現在のページ | 太さは標準 | 太さ 500 | |
| Sidebar の現在のページ | 太さ 500 | 太さ 600 | |
| Table の合計の行 | 太さは標準 | 太さ 500 | |
| Tooltip の文字 | 太さは標準 | 太さ 500 | |
| FileUpload の説明（タッチ端末） | 「ここにファイルをドロップ」を表示する | 表示しない | |

### 和文の位置の補正

kohaku には、和文の文字が箱の中心より上に見えるのを補正する変数がある（`--kh-icon-optical-shift`・`--kh-field-optical-shift`・`--kh-badge-optical-shift` など）。design-css には補正がない。Button のアイコン、入力欄の文字、Badge、Tag、Tooltip で、文字とアイコンの上下の位置が 1px 前後変わる。

### 同じもの

| 項目 | 値 |
|---|---|
| Button の高さ | `xs` 28px、`sm` 36px、`md` 40px、`lg` 44px |
| 入力欄の高さ | `sm` 36px、`md` 40px、`lg` 44px |
| IconButton のアイコン | `sm` 18px、`md` 20px、`lg` 22px |
| Checkbox・Switch | 18px（角丸 5px）、30 × 18px |
| Dialog・Popover・Tooltip・Toast の幅 | 28rem、最大 20rem、最大 16rem、22rem |
| AppShell | 左の欄 16rem、右の欄 24rem、ヘッダー 56px |
| Table の行 | 48px、見出し 40px、外枠と角丸 |
| DatePicker の日 | 36px |
| Actions・DescriptionList・Link・VisuallyHidden | 配置も値も同じ |

## Vue 版

`@kohaku/vue` が公開しているコンポーネントは React 版と同じで、Vue 版だけにあるものはない。逆に、React 版にある `Portal` は Vue 版にない（Vue の `Teleport` を使う）。型は `Tone`・`Emphasis`・`Size`・`Gap`・`FieldSize` だけを公開している。

Vue 版だけの書き方は次のとおり。

| 書き方 | 対象 |
|---|---|
| `v-model` | Input・Textarea・PasswordInput |
| `v-model:checked`・`v-model:visible`・`v-model:page` など | Checkbox・Switch・PasswordInput・Pagination |
| slot で渡す文（`#label`・`#description`・`#icon`・`#title`・`#empty`・`#indicator`） | RadioGroup・Checkbox・Switch・Alert・Input・Combobox など |

**design-css には Vue 版がない。** 土台を design-css に替えると、`@kohaku/vue` に当たるものがなくなる。design-css の CSS は `data-scope` と `data-part` に当たるので、同じ HTML を出力すれば Vue でも見た目は使えるが、動作（フォーカス、開閉、キーボードの操作）は作り直しになる。

## design-css のコンポーネントとの対応

0.2.0 で加わった 19 個（[一覧](#design-css-にしかないもの)）は、kohaku に対応するものがない。残りの 42 個の対応は次のとおり。

| design-css | kohaku | 分類 |
|---|---|---|
| Actions | Actions | 同じ |
| Affix | Affix | 変わる |
| Alert | Alert | 変わる |
| AppShell | AppShell | 同じ |
| Avatar | Avatar | 同じ |
| Badge | Badge | 変わる |
| Breadcrumbs | Breadcrumbs | 同じ |
| Button | Button | 変わる |
| Card | Card | 変わる |
| Checkbox | Checkbox | 変わる |
| Collapsible | Collapsible | 変わる |
| Combobox | Combobox | 変わる |
| DatePicker | DatePicker | 変わる |
| DescriptionList | DescriptionList | 同じ |
| Dialog | Dialog | 変わる |
| Field | Field | 変わる |
| Fieldset | Fieldset | 変わる |
| FileUpload | FileUpload | 変わる |
| Icon | Icon | 変わる |
| IconButton | IconButton | 変わる |
| Input | Input | 変わる |
| Link | Link | 同じ |
| Menu | Menu | 変わる |
| NumberInput | Input の `numeric` と Affix | design-css だけ |
| Pagination | Pagination | 変わる |
| PasswordInput | PasswordInput | 変わる |
| Popover | Popover | 変わる |
| Progress | Progress | 変わる |
| RadioGroup | RadioGroup | 変わる |
| Select | Select、`Field.Select` | 変わる |
| Sidebar | Sidebar | 同じ |
| Spinner | Spinner | 同じ |
| Steps | Steps | 同じ |
| Switch | Switch | 変わる |
| Table | Table | 変わる |
| Tabs | Tabs | 変わる |
| Tag | Tag | 変わる |
| Textarea | Textarea | 同じ |
| Timeline | Timeline | 同じ |
| Toaster | Toaster | 変わる |
| Tooltip | Tooltip | 変わる |
| VisuallyHidden | VisuallyHidden | 同じ |

## 未確認の内容

- design-css の `Select` で、ブラウザの住所の自動入力が動くか
- Popover の `onOpenChange` を無視して、外側を押しても閉じないようにできるか
- `Group attached` の代わりの書き方の見た目
- Affix と Collapsible の、Kerf での見た目
- `Select`・`Combobox`・`Menu` で、Zag.js の props のうち、この文書に書いていないものの動作
