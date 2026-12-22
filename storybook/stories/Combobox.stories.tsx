import type { Meta, StoryObj } from "@storybook/react-vite"
import { Combobox, Field, Tag, useComboboxCollection, type ComboboxInputProps } from "@kohaku/react"
import { useState } from "react"

const items = [
  ["佐藤 美咲", "さとう みさき"], ["鈴木 健太", "すずき けんた"], ["高橋 直子", "たかはし なおこ"], ["田中 翔", "たなか しょう"],
  ["伊藤 真由", "いとう まゆ"], ["渡辺 大輔", "わたなべ だいすけ"], ["山本 結衣", "やまもと ゆい"], ["中村 蓮", "なかむら れん"],
].map(([label, kana]) => ({ label: label!, value: label!, kana: kana! }))

/**
 * 入力した文字で候補を絞り込んで選ぶ。候補が少なく、打つ必要が無ければ Select を使う。
 *
 * - `useComboboxCollection` が絞り込みを持つ。`keywords` に渡したよみがななどでも探せる
 * - 文字を全部消すと選択も外れる。候補に無い文字のまま離れると、前の値に戻る
 * - `name` で送信されるのは表示名。値を送るときは `onValueChange` で受け取る
 */
const meta = {
  title: "Form/Combobox",
  decorators: [(Story) => <div style={{ maxWidth: "24rem" }}><Story /></div>],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

type Options = { root?: Record<string, unknown>; size?: ComboboxInputProps["size"]; label?: string; required?: boolean }

function Person({ root, size, label = "承認者", required }: Options) {
  const people = useComboboxCollection({ items, keywords: (p) => p.kana })
  return (
    <Combobox.Root {...people} {...root}>
      <Combobox.Label>{label}{required ? <Field.RequiredIndicator /> : null}</Combobox.Label>
      <Combobox.Input size={size} placeholder="氏名で検索" />
      <Combobox.Content>
        {people.collection.items.map((p) => (
          <Combobox.Item key={p.value} item={p}>
            <Combobox.ItemText>{p.label}</Combobox.ItemText>
            <Combobox.ItemIndicator />
          </Combobox.Item>
        ))}
      </Combobox.Content>
    </Combobox.Root>
  )
}

function People({ init, size }: { init: string[]; size?: ComboboxInputProps["size"] }) {
  const [value, setValue] = useState(init)
  const people = useComboboxCollection({ items, keywords: (p) => p.kana })
  return (
    <Combobox.Root {...people} multiple value={value} onValueChange={(d) => setValue(d.value)}>
      <Combobox.Label>招待するメンバー</Combobox.Label>
      <Combobox.Input size={size} placeholder={value.length ? undefined : "氏名で検索"}>
        {value.map((v) => <Tag key={v} onRemove={() => setValue(value.filter((x) => x !== v))}>{v}</Tag>)}
      </Combobox.Input>
      <Combobox.Content>
        {people.collection.items.map((p) => (
          <Combobox.Item key={p.value} item={p}>
            <Combobox.ItemText>{p.label}</Combobox.ItemText>
            <Combobox.ItemIndicator />
          </Combobox.Item>
        ))}
      </Combobox.Content>
    </Combobox.Root>
  )
}

const stack = { display: "grid", gap: "1.5rem" }

export const Default: Story = { render: () => <Person /> }

export const States: Story = {
  render: () => (
    <div style={stack}>
      <Person label="未選択" />
      <Person label="選択済み" root={{ defaultValue: ["高橋 直子"] }} />
      <Person label="エラー" root={{ invalid: true }} />
      <Person label="読み取り専用" root={{ readOnly: true, defaultValue: ["高橋 直子"] }} />
      <Person label="無効" root={{ disabled: true, defaultValue: ["高橋 直子"] }} />
    </div>
  ),
}

/** 複数選ぶときは、選んだものを Tag で Combobox.Input の中に並べる。入りきらなければ行が増える */
export const Multiple: Story = {
  render: () => <div style={stack}><People init={["佐藤 美咲"]} /><People init={items.slice(0, 6).map((p) => p.value)} /></div>,
}

/** Input・Select の size と同じ高さ（sm 36 / md 40 / lg 44px） */
export const Sizes: Story = {
  render: () => (
    <div style={stack}>
      {(["sm", "md", "lg"] as const).map((size) => <div key={size} style={stack}><Person size={size} label={size} /><People size={size} init={["佐藤 美咲"]} /></div>)}
    </div>
  ),
}

/** 必須の印とエラー文は Field で包んで出す */
export const InField: Story = {
  render: () => (
    <Field.Root required invalid>
      <Person required />
      <Field.ErrorText>承認者を選択してください。</Field.ErrorText>
    </Field.Root>
  ),
}
