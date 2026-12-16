/* 部品の名前と型は Ark の Field と同じ（docs/contract.md の Field）。
   包むのは、エラー文の読み上げと、size / numeric / select-control を足すものだけ（@kohaku/react と同じ） */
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
} from "@ark-ui/vue"
export { default as Root } from "./FieldRoot.vue"
export { default as Input, type FieldInputProps as InputProps } from "./FieldInput.vue"
export { default as Textarea, type FieldTextareaProps as TextareaProps } from "./FieldTextarea.vue"
export { default as Select, type FieldSelectProps as SelectProps } from "./FieldSelect.vue"
