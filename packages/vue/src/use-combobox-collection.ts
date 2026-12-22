import { useFilter, useListCollection, type CollectionItem, type ComboboxInputValueChangeDetails, type ComboboxOpenChangeDetails } from "@ark-ui/vue"
import { reactive } from "vue"

/**
 * 手元の一覧を、入力した文字で絞り込む。返り値をそのまま Combobox.Root に渡す（@kohaku/react と同じ）
 *
 *   const users = useComboboxCollection({ items, keywords: (u) => u.kana })
 *   <Combobox.Root v-bind="users">…</Combobox.Root>
 *
 * 大文字と小文字、ひらがなとカタカナは区別しない。keywords で、よみがななど表示しない語でも探せる。
 * 打った文字だけで絞り込み、開き直したら全部の候補を出す。サーバーで検索するときは使わない。
 */
export function useComboboxCollection<T extends CollectionItem>({ items, keywords }: { items: T[]; keywords?: (item: T) => string }) {
  const filters = useFilter({ locale: "ja", sensitivity: "base" })
  const { collection, filter } = useListCollection<T>({
    initialItems: items,
    filter: (text, query, item) => filters.value.contains(text, query) || (keywords ? filters.value.contains(keywords(item), query) : false),
  })
  return reactive({
    collection,
    onInputValueChange: (d: ComboboxInputValueChangeDetails) => {
      if (d.reason === "input-change" || d.inputValue === "") filter(d.inputValue)
    },
    onOpenChange: (d: ComboboxOpenChangeDetails) => {
      if (d.open && d.reason !== "input-change") filter("")
    },
  })
}
