import { useFieldContext } from "@ark-ui/vue"
import { computed } from "vue"

/**
 * 実際に操作する要素に付ける aria-describedby。Field の補足文・エラー文と、直接渡された id（own）をつなげる。
 * Ark の部品は直接渡した値で Field の分を上書きするので、渡す側でつなげておく
 */
export function useDescribedBy(own?: () => unknown) {
  const field = useFieldContext()
  return computed(() => [field?.value?.ariaDescribedby, own?.()].filter(Boolean).join(" ") || undefined)
}
