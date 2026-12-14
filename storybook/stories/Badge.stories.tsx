import type { Meta, StoryObj } from "@storybook/react-vite"
import { Badge, Group } from "@kohaku/react"

const meta = {
  title: "Base/Badge",
  component: Badge,
  args: { children: "公開中" },
  argTypes: {
    tone: {
      control: "inline-radio",
      options: [undefined, "accent", "success", "warning", "danger", "info"],
    },
    emphasis: {
      control: "inline-radio",
      options: [undefined, "solid", "outline"],
    },
  },
} satisfies Meta<typeof Badge>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {}

/**
 * tone は色の意味、emphasis は塗り方（docs/contract.md）。既定は neutral の subtle。
 * solid は accent だけ用意している
 */
export const States: Story = {
  render: () => (
    <Group>
      <Badge>neutral</Badge>
      <Badge emphasis="outline">outline</Badge>
      <Badge tone="accent" emphasis="solid">accent</Badge>
      <Badge tone="success">公開中</Badge>
      <Badge tone="warning">承認待ち</Badge>
      <Badge tone="danger">停止中</Badge>
      <Badge tone="info">ベータ</Badge>
    </Group>
  ),
}
