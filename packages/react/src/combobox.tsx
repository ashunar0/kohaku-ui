import { Combobox as Ark, Portal, useComboboxContext, useFilter, useListCollection, type CollectionItem } from "@ark-ui/react"
import type { ChangeEvent, ComponentProps, MouseEvent, ReactNode } from "react"
import { useDescribedBy } from "./field-context"
import type { FieldSize } from "./types"

/** Ark の既定は英語なので日本語にする */
const translations: Ark.RootProps<CollectionItem>["translations"] = {
  triggerLabel: "候補を表示",
  clearTriggerLabel: "選択を解除",
  // ここから下は読み上げだけ
  resultsCount: (count) => `候補 ${count} 件`,
  noResults: "該当する候補がありません",
  loading: "読み込み中",
  highlightedItem: ({ label, selected }) => (selected ? `${label}、選択中` : label),
}

export type ComboboxRootProps<T extends CollectionItem> = Ark.RootProps<T>

/**
 * 入力した文字で候補を絞り込んで選ぶ欄。候補が少なければ Select を使う。
 *
 * Ark の既定から変えているもの:
 *   openOnClick    入力欄を押したら候補を出す（Select と同じ）
 *   inputBehavior  打つと先頭の候補が選ばれた状態になり、Enter で決まる
 */
function Root<T extends CollectionItem>({ translations: t, ...props }: ComboboxRootProps<T>) {
  return <Ark.Root openOnClick inputBehavior="autohighlight" translations={{ ...translations, ...t }} {...props} />
}

export type ComboboxInputProps = Omit<ComponentProps<typeof Ark.Input>, "size"> & {
  /** Input・Select の size と同じ高さ */
  size?: FieldSize
  /** 複数選ぶときに、選んだものを Tag で並べる。入力欄と同じ枠の中に入る */
  children?: ReactNode
}

/** Control と開閉のボタンを内側に隠す。Field の補足文とエラー文もつなぐ */
function Input({ size, onChange, children, ...props }: ComboboxInputProps) {
  const api = useComboboxContext()
  const describedBy = useDescribedBy(props["aria-describedby"])
  const change = (e: ChangeEvent<HTMLInputElement>) => {
    onChange?.(e)
    /* 文字を全部消したら選択も外す。Ark の既定では、欄を離れたときに前の値が戻り、空にできない */
    if (!e.defaultPrevented && !api.multiple && e.currentTarget.value === "") api.setValue([])
  }
  /* 札を外すと、押したボタンごと消えてフォーカスが行き場を失う。入力欄に移す。枠の余白を押したときも同じ */
  const focusInput = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget || (e.target as Element).closest('[data-scope="tag"][data-part="remove"]')) api.focus()
  }
  /* 複数選ぶときは、選ぶたびに入力欄が空になる。required のままだと、選んであっても送信が止まる */
  const filled = api.multiple && api.hasSelectedItems
  return (
    <Ark.Control data-size={size} onClick={focusInput}>
      {children}
      <Ark.Input {...(filled ? { required: false } : {})} {...props} onChange={change} aria-describedby={describedBy} />
      <Ark.Trigger />
    </Ark.Control>
  )
}

export type ComboboxContentProps = ComponentProps<typeof Ark.Content> & {
  /** 候補が 1 件も無いときの文言 */
  emptyText?: ReactNode
}

/** Portal / Positioner を内側に隠し、候補が無いときの文言を足す */
function Content({ emptyText = "該当する候補がありません", children, ...props }: ComboboxContentProps) {
  return (
    <Portal>
      <Ark.Positioner>
        <Ark.Content {...props}>
          {children}
          <Ark.Empty>{emptyText}</Ark.Empty>
        </Ark.Content>
      </Ark.Positioner>
    </Portal>
  )
}

/**
 * 手元の一覧を、入力した文字で絞り込む。返り値をそのまま Combobox.Root に渡す
 *
 *   const users = useComboboxCollection({ items, keywords: (u) => u.kana })
 *   <Combobox.Root {...users}>…{users.collection.items.map(…)}</Combobox.Root>
 *
 * 大文字と小文字、ひらがなとカタカナは区別しない。keywords で、よみがななど表示しない語でも探せる。
 * 打った文字だけで絞り込み、開き直したら全部の候補を出す。サーバーで検索するときは使わない。
 */
function useComboboxCollection<T extends CollectionItem>({ items, keywords }: { items: T[]; keywords?: (item: T) => string }) {
  const { contains } = useFilter({ locale: "ja", sensitivity: "base" })
  const { collection, filter } = useListCollection<T>({
    initialItems: items,
    filter: (text, query, item) => contains(text, query) || (keywords ? contains(keywords(item), query) : false),
  })
  return {
    collection,
    onInputValueChange: (d: Ark.InputValueChangeDetails) => {
      if (d.reason === "input-change" || d.inputValue === "") filter(d.inputValue)
    },
    onOpenChange: (d: Ark.OpenChangeDetails) => {
      if (d.open && d.reason !== "input-change") filter("")
    },
  }
}

export { useComboboxCollection }

export const Combobox = {
  ...Ark,
  Root,
  Input,
  Content,
  RawRoot: Ark.Root,
  RawInput: Ark.Input,
  RawContent: Ark.Content,
}
