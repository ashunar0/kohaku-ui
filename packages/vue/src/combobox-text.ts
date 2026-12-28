import type { CollectionItem, ComboboxRootProps } from "@ark-ui/vue"

/** Ark の既定は英語なので日本語にする（@kohaku/react と同じ） */
export const translations: ComboboxRootProps<CollectionItem>["translations"] = {
  triggerLabel: "候補を表示",
  clearTriggerLabel: "選択を解除",
  // ここから下は読み上げだけ
  resultsCount: (count) => `候補 ${count} 件`,
  noResults: "該当する候補がありません",
  loading: "読み込み中",
  highlightedItem: ({ label, selected }) => (selected ? `${label}、選択中` : label),
}
