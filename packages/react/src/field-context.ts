import { useFieldContext } from "@ark-ui/react"

/**
 * 実際に操作する要素に付ける aria-describedby。Field の補足文・エラー文と、直接渡された id（own）をつなげる。
 * Ark の部品は直接渡した値で Field の分を上書きするので、渡す側でつなげておく
 */
export function useDescribedBy(own?: string): string | undefined {
  const field = useFieldContext()
  return [field?.ariaDescribedby, own].filter(Boolean).join(" ") || undefined
}
