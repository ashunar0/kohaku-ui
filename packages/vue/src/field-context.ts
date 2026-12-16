import { useFieldContext, type UseFieldReturn } from "@ark-ui/vue"
import { computed } from "vue"

type Field = UseFieldReturn["value"]

/**
 * 表示中のエラー文を、補足文と一緒に aria-describedby で指すようにする（docs/contract.md の Field）。
 * Ark は aria-errormessage だけで指すが、対応していない読み上げソフトがあり、
 * 入力欄に戻ったときにエラーの内容が読まれない。両方で指すと 2 回読まれうるので、片方だけにする
 */
export function linkErrorText(field: Field): Field {
  // invalid で、かつ ErrorText が置かれているときだけ付く。無い id を指さずに済む
  const errorTextId = field.getInputProps()["aria-errormessage"]
  if (!errorTextId) return field
  const ariaDescribedby = [errorTextId, field.ariaDescribedby].filter(Boolean).join(" ")
  const linked = { "aria-describedby": ariaDescribedby, "aria-errormessage": undefined }
  return {
    ...field,
    ariaDescribedby,
    getInputProps: () => ({ ...field.getInputProps(), ...linked }),
    getTextareaProps: () => ({ ...field.getTextareaProps(), ...linked }),
    getSelectProps: () => ({ ...field.getSelectProps(), ...linked }),
  }
}

/**
 * 実際に操作する要素に付ける aria-describedby。Field の補足文・エラー文と、直接渡された id（own）をつなげる。
 * Ark の部品は直接渡した値で Field の分を上書きするので、渡す側でつなげておく
 */
export function useDescribedBy(own?: () => unknown) {
  const field = useFieldContext()
  return computed(() => [field?.value && linkErrorText(field.value).ariaDescribedby, own?.()].filter(Boolean).join(" ") || undefined)
}
