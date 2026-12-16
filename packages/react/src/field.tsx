import { Field as Ark, useField } from "@ark-ui/react"
import { forwardRef, useCallback, type ForwardedRef } from "react"
import { linkErrorText, useDescribedBy } from "./field-context"
import type { FieldSize } from "./types"

/* 部品の名前と型は Ark の Field と同じ（docs/contract.md の Field）。
   包むのは、エラー文の読み上げと、size / numeric / select-control を足すものだけ */
export {
  FieldContext as Context, type FieldContextProps as ContextProps,
  FieldErrorText as ErrorText, type FieldErrorTextProps as ErrorTextProps, type FieldErrorTextBaseProps as ErrorTextBaseProps,
  FieldHelperText as HelperText, type FieldHelperTextProps as HelperTextProps, type FieldHelperTextBaseProps as HelperTextBaseProps,
  FieldItem as Item, type FieldItemProps as ItemProps, type FieldItemBaseProps as ItemBaseProps,
  FieldLabel as Label, type FieldLabelProps as LabelProps, type FieldLabelBaseProps as LabelBaseProps,
  FieldRequiredIndicator as RequiredIndicator, type FieldRequiredIndicatorProps as RequiredIndicatorProps, type FieldRequiredIndicatorBaseProps as RequiredIndicatorBaseProps,
  FieldRootProvider as RootProvider, type FieldRootProviderProps as RootProviderProps, type FieldRootProviderBaseProps as RootProviderBaseProps,
  type FieldRootProps as RootProps, type FieldRootBaseProps as RootBaseProps,
  type FieldInputBaseProps as InputBaseProps, type FieldTextareaBaseProps as TextareaBaseProps, type FieldSelectBaseProps as SelectBaseProps,
} from "@ark-ui/react"

type SizeProps = {
  /** 単独の Input と同じ高さ。数値は HTML の size 属性として渡す */
  size?: FieldSize | number
}
const sizeProps = (size: FieldSize | number | undefined) => (typeof size === "number" ? { size } : { "data-size": size })

/** 入力欄 1 つの組。id と状態は Ark が配る。エラー文も入力欄の説明として読まれるようにする */
export const Root = forwardRef(function FieldRoot(
  { id, ids, disabled, invalid, readOnly, required, target, ...props }: Ark.RootProps,
  ref: ForwardedRef<HTMLDivElement>,
) {
  const field = useField({ id, ids, disabled, invalid, readOnly, required, target })
  // RootProvider は rootRef を付けない。付けないと、補足文とエラー文があるかを Ark が調べられない
  const { rootRef } = field.refs
  const setRef = useCallback((node: HTMLDivElement | null) => {
    rootRef.current = node
    if (typeof ref === "function") return ref(node)
    if (ref) ref.current = node
  }, [ref, rootRef])
  return <Ark.RootProvider value={linkErrorText(field)} {...props} ref={setRef} />
})

export type InputProps = Omit<Ark.InputProps, "size"> & SizeProps & {
  /** 数字だけが入る欄（金額・数量）。単独の Input の numeric と同じ */
  numeric?: boolean
}
export const Input = forwardRef(function FieldInput({ size, numeric, ...props }: InputProps, ref: ForwardedRef<HTMLInputElement>) {
  const describedBy = useDescribedBy(props["aria-describedby"])
  return (
    <Ark.Input
      {...sizeProps(size)}
      data-numeric={numeric ? "" : undefined}
      inputMode={numeric ? "numeric" : undefined}
      {...props}
      aria-describedby={describedBy}
      ref={ref}
    />
  )
})

export type TextareaProps = Ark.TextareaProps & { size?: FieldSize }
export const Textarea = forwardRef(function FieldTextarea({ size, ...props }: TextareaProps, ref: ForwardedRef<HTMLTextAreaElement>) {
  const describedBy = useDescribedBy(props["aria-describedby"])
  return <Ark.Textarea data-size={size} {...props} aria-describedby={describedBy} ref={ref} />
})

export type SelectProps = Omit<Ark.SelectProps, "size"> & SizeProps
/** 素の select。外側の select-control は、矢印を箱に描くデザインシステムのためのもの。属性と ref は select に渡す */
export const Select = forwardRef(function FieldSelect({ size, ...props }: SelectProps, ref: ForwardedRef<HTMLSelectElement>) {
  const describedBy = useDescribedBy(props["aria-describedby"])
  return (
    <div data-scope="field" data-part="select-control">
      <Ark.Select {...sizeProps(size)} {...props} aria-describedby={describedBy} ref={ref} />
    </div>
  )
})
