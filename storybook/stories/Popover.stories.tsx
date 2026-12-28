import type { Meta, StoryObj } from "@storybook/react-vite"
import { Actions, Button, Checkbox, Dialog, Field, Popover, Select, createListCollection } from "@kohaku/react"

const meta = {
  title: "Overlay/Popover",
  component: Popover.Root,
} satisfies Meta<typeof Popover.Root>

export default meta
type Story = StoryObj<typeof meta>

const body = (
  <>
    <Popover.Title>表示する列</Popover.Title>
    <Popover.Description>一覧に出す列を選んでください。</Popover.Description>
    <div style={{ display: "grid", gap: ".5rem", marginTop: ".75rem" }}>
      <Checkbox defaultChecked>氏名</Checkbox>
      <Checkbox defaultChecked>メールアドレス</Checkbox>
      <Checkbox>最終ログイン</Checkbox>
    </div>
  </>
)

/**
 * クリックで開き、中で操作できる面。Esc・外のクリックで閉じ、フォーカスはボタンに戻る。
 * 読むだけの短い補足なら Tooltip。
 */
export const Default: Story = {
  render: () => (
    <Popover.Root positioning={{ placement: "bottom-start" }}>
      <Popover.Trigger asChild>
        <Button emphasis="outline">表示項目</Button>
      </Popover.Trigger>
      <Popover.Content>{body}</Popover.Content>
    </Popover.Root>
  ),
}

/** Select の選択肢と同じ面（線＋shadow-lg）。ツールバーでテーマを切り替えて確認できる */
export const States: Story = {
  render: () => (
    <div style={{ paddingBottom: "12rem" }}>
      <Popover.Root open positioning={{ placement: "bottom-start" }} closeOnInteractOutside={false}>
        <Popover.Trigger asChild>
          <Button emphasis="outline">開いた状態</Button>
        </Popover.Trigger>
        <Popover.Content>{body}</Popover.Content>
      </Popover.Root>
    </div>
  ),
}

const departments = createListCollection({
  items: ["営業部", "開発部", "人事部", "経理部"].map((label) => ({ label, value: label })),
})

/** Popover の中から Select と Dialog を開く。後から開いた面が上に出て、Esc で上から 1 つずつ閉じる */
export const Nested: Story = {
  render: () => (
    <Popover.Root positioning={{ placement: "bottom-start" }}>
      <Popover.Trigger asChild>
        <Button emphasis="outline">絞り込み</Button>
      </Popover.Trigger>
      <Popover.Content>
        <Popover.Title>絞り込み</Popover.Title>
        <div style={{ display: "grid", gap: "1rem", marginTop: ".75rem", minWidth: "14rem" }}>
          <Select.Root collection={departments}>
            <Select.Label>部署</Select.Label>
            <Select.Trigger>
              <Select.ValueText placeholder="選択" />
              <Select.Indicator />
            </Select.Trigger>
            <Select.Content>
              {departments.items.map((item) => (
                <Select.Item key={item.value} item={item}>
                  <Select.ItemText>{item.label}</Select.ItemText>
                  <Select.ItemIndicator />
                </Select.Item>
              ))}
            </Select.Content>
          </Select.Root>
          <Checkbox>退職者を含む</Checkbox>
          <Dialog.Root>
            <Dialog.Trigger asChild><Button emphasis="outline">条件を保存</Button></Dialog.Trigger>
            <Dialog.Content>
              <Dialog.Title>条件を保存</Dialog.Title>
              <Field.Root>
                <Field.Label>条件名</Field.Label>
                <Field.Input />
              </Field.Root>
              <Actions>
                <Dialog.CloseTrigger asChild><Button emphasis="outline">キャンセル</Button></Dialog.CloseTrigger>
                <Dialog.CloseTrigger asChild><Button>保存する</Button></Dialog.CloseTrigger>
              </Actions>
            </Dialog.Content>
          </Dialog.Root>
        </div>
      </Popover.Content>
    </Popover.Root>
  ),
}
