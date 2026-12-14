import type { Meta, StoryObj } from "@storybook/react-vite"
import { Button, HStack, VStack } from "@kohaku/react"

/**
 * docs/contract.md の Stack。VStack / HStack は Stack の向きだけを決める別名（freee Vibes と同じ名前）。
 * 既定は契約が決める: 縦 / 折り返さない / gap は md（16px）/ align は stretch（縦）・center（横）。
 * 間隔は名前（none / 2xs / xs / sm / md / lg / xl / 2xl）。名前は段の順番だけで、長さは kohaku が決める
 * （0 / 4 / 8 / 12 / 16 / 24 / 32 / 48px）。
 * header など意味のある要素には data-scope="stack" data-part="root" を直接書けば同じ並べ方になる。
 */
const meta = {
  title: "Layout/Stack",
  component: VStack,
} satisfies Meta<typeof VStack>

export default meta
type Story = StoryObj<typeof meta>

const Box = ({ children }: { children: React.ReactNode }) => (
  <span style={{ padding: "0.5rem 0.75rem", border: "1px dashed var(--kh-color-border-strong)", borderRadius: "0.25rem", fontSize: "0.875rem" }}>
    {children}
  </span>
)

/** VStack は 16px で横幅いっぱい。HStack は縦は中央（ここでは今までの HStack と同じ 8px・折り返しを指定している） */
export const States: Story = {
  render: () => (
    <VStack gap="lg">
      <VStack><Box>VStack</Box><Box>既定は 16px</Box></VStack>
      <HStack wrap gap="xs"><Box>HStack</Box><Box>既定は 8px</Box><Box>縦は中央</Box></HStack>
    </VStack>
  ),
}

export const Gap: Story = {
  render: () => (
    <VStack gap="lg">
      {(["none", "2xs", "xs", "sm", "md", "lg", "xl", "2xl"] as const).map((g) => (
        <HStack wrap key={g} gap={g}><Box>gap="{g}"</Box><Box>gap="{g}"</Box><Box>gap="{g}"</Box></HStack>
      ))}
    </VStack>
  ),
}

/** ページの見出しの行。両端に寄せ、下でそろえる */
export const PageHead: Story = {
  render: () => (
    <HStack wrap justify="between" align="end" gap="md">
      <VStack gap="2xs">
        <strong style={{ fontSize: "1.5rem" }}>経費申請</strong>
        <span style={{ fontSize: "0.75rem", color: "var(--kh-color-fg-muted)" }}>部署の申請を確認して承認します。</span>
      </VStack>
      <HStack wrap gap="xs"><Button emphasis="outline">CSV で書き出す</Button><Button>新しい申請</Button></HStack>
    </HStack>
  ),
}
