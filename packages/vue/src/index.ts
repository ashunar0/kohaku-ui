/**
 * @kohaku/vue — kohaku の Vue 向け書き味レイヤー（@kohaku/react と同じ API）
 *
 * 見た目は一切持たない。@kohaku/styles を別途読み込むこと:
 *   import "@kohaku/styles"
 *
 * このパッケージがやるのは 2 つだけ:
 *   1. data-* 属性を型付きの props にする（補完とタイポ検出）
 *   2. Ark の組み立て（Teleport / Positioner / Control）を隠し、a11y の既定と日本語の文言を足す
 *
 * kohaku が足す props 以外は、Vue の attrs のフォールスルーで Ark の部品にそのまま流れる。
 */
import {
  Avatar as ArkAvatar, Checkbox as ArkCheckbox, Combobox as ArkCombobox, DatePicker as ArkDatePicker, Dialog as ArkDialog, FileUpload as ArkFileUpload,
  Menu as ArkMenu, Pagination as ArkPagination, PasswordInput as ArkPasswordInput, Popover as ArkPopover, Progress as ArkProgress,
  RadioGroup as ArkRadioGroup, Select as ArkSelect, Steps as ArkSteps, Switch as ArkSwitch,
  Toast as ArkToast, Tooltip as ArkTooltip,
} from "@ark-ui/vue"

import BreadcrumbsVue from "./Breadcrumbs.vue"
import BreadcrumbsItem from "./BreadcrumbsItem.vue"
import BreadcrumbsLink from "./BreadcrumbsLink.vue"
import CheckboxVue from "./Checkbox.vue"
import ComboboxContent from "./ComboboxContent.vue"
import ComboboxInput from "./ComboboxInput.vue"
import ComboboxRoot from "./ComboboxRoot.vue"
import DatePickerVue from "./DatePicker.vue"
import DatePickerCalendar from "./DatePickerCalendar.vue"
import { translations as datePickerTranslations } from "./date-picker-text"
import DialogContent from "./DialogContent.vue"
import FileUploadVue from "./FileUpload.vue"
import PaginationVue from "./Pagination.vue"
import PasswordInputVue from "./PasswordInput.vue"
import { translations as passwordInputTranslations } from "./password-input-text"
import MenuContent from "./MenuContent.vue"
import MenuItem from "./MenuItem.vue"
import PopoverContent from "./PopoverContent.vue"
import AvatarVue from "./Avatar.vue"
import DescriptionListVue from "./DescriptionList.vue"
import DescriptionListItem from "./DescriptionListItem.vue"
import TimelineVue from "./Timeline.vue"
import TimelineItem from "./TimelineItem.vue"
import StepsVue from "./Steps.vue"
import ProgressVue from "./Progress.vue"
import RadioGroupVue from "./RadioGroup.vue"
import RadioGroupItem from "./RadioGroupItem.vue"
import SelectContent from "./SelectContent.vue"
import SelectTrigger from "./SelectTrigger.vue"
import SwitchVue from "./Switch.vue"
import TooltipContent from "./TooltipContent.vue"
import TooltipRoot from "./TooltipRoot.vue"

// kohaku 独自プリミティブ
export { default as Button } from "./Button.vue"
export { default as IconButton } from "./IconButton.vue"
export { default as Badge } from "./Badge.vue"
export { default as Tag } from "./Tag.vue"
export { default as VisuallyHidden } from "./VisuallyHidden.vue"
export { default as Input } from "./Input.vue"
export { default as Textarea } from "./Textarea.vue"
export { default as Icon } from "./Icon.vue"
export { default as Group } from "./Group.vue"
export { default as Actions } from "./Actions.vue"
export { default as Affix } from "./Affix.vue"
export { default as Stack } from "./Stack.vue"
export { default as VStack } from "./VStack.vue"
export { default as HStack } from "./HStack.vue"
export { Card } from "./card"
export { AppShell } from "./app-shell"
export { Sidebar } from "./sidebar"
export { Table } from "./table"
export { default as Link } from "./Link.vue"
export { default as Spinner } from "./Spinner.vue"
export const Breadcrumbs = Object.assign(BreadcrumbsVue, { Item: BreadcrumbsItem, Link: BreadcrumbsLink })
export { Alert } from "./alert"

// Ark に組み立て規約を被せたもの。隠した部品は同じ名前空間から素のまま出す（選択肢を奪わない）
export const Checkbox = Object.assign(CheckboxVue, {
  Root: ArkCheckbox.Root, Control: ArkCheckbox.Control, Indicator: ArkCheckbox.Indicator,
  Label: ArkCheckbox.Label, HiddenInput: ArkCheckbox.HiddenInput, Group: ArkCheckbox.Group,
  Context: ArkCheckbox.Context,
})
export const Switch = Object.assign(SwitchVue, {
  Root: ArkSwitch.Root, Control: ArkSwitch.Control, Thumb: ArkSwitch.Thumb,
  Label: ArkSwitch.Label, HiddenInput: ArkSwitch.HiddenInput, Context: ArkSwitch.Context,
})
export const RadioGroup = Object.assign(RadioGroupVue, {
  Item: RadioGroupItem,
  Root: ArkRadioGroup.Root, Label: ArkRadioGroup.Label, RawItem: ArkRadioGroup.Item,
  ItemControl: ArkRadioGroup.ItemControl, ItemText: ArkRadioGroup.ItemText,
  ItemHiddenInput: ArkRadioGroup.ItemHiddenInput, Indicator: ArkRadioGroup.Indicator,
  Context: ArkRadioGroup.Context, ItemContext: ArkRadioGroup.ItemContext,
})
export const Dialog = { ...ArkDialog, Content: DialogContent, RawContent: ArkDialog.Content }
export const Select = {
  ...ArkSelect, Trigger: SelectTrigger, Content: SelectContent,
  RawTrigger: ArkSelect.Trigger, RawContent: ArkSelect.Content,
}
export const Combobox = {
  ...ArkCombobox, Root: ComboboxRoot, Input: ComboboxInput, Content: ComboboxContent,
  RawRoot: ArkCombobox.Root, RawInput: ArkCombobox.Input, RawContent: ArkCombobox.Content,
}
export { useComboboxCollection } from "./use-combobox-collection"
export const Tooltip = {
  ...ArkTooltip, Root: TooltipRoot, Content: TooltipContent,
  RawRoot: ArkTooltip.Root, RawContent: ArkTooltip.Content,
}
export const Popover = { ...ArkPopover, Content: PopoverContent, RawContent: ArkPopover.Content }
export const Menu = { ...ArkMenu, Content: MenuContent, Item: MenuItem, RawContent: ArkMenu.Content, RawItem: ArkMenu.Item }
export const DatePicker = Object.assign(DatePickerVue, {
  Root: ArkDatePicker.Root, Label: ArkDatePicker.Label, Control: ArkDatePicker.Control,
  Input: ArkDatePicker.Input, Trigger: ArkDatePicker.Trigger, ClearTrigger: ArkDatePicker.ClearTrigger,
  Positioner: ArkDatePicker.Positioner, Content: ArkDatePicker.Content, Context: ArkDatePicker.Context,
  Calendar: DatePickerCalendar, translations: datePickerTranslations,
})
export * as Field from "./field"
export const PasswordInput = Object.assign(PasswordInputVue, {
  Root: ArkPasswordInput.Root, Label: ArkPasswordInput.Label, Control: ArkPasswordInput.Control,
  Input: ArkPasswordInput.Input, VisibilityTrigger: ArkPasswordInput.VisibilityTrigger,
  Indicator: ArkPasswordInput.Indicator, Context: ArkPasswordInput.Context,
  translations: passwordInputTranslations,
})
export const Avatar = Object.assign(AvatarVue, {
  Root: ArkAvatar.Root, Image: ArkAvatar.Image, Fallback: ArkAvatar.Fallback, Context: ArkAvatar.Context,
})
export const Timeline = Object.assign(TimelineVue, { Item: TimelineItem })
export const Steps = Object.assign(StepsVue, {
  Content: ArkSteps.Content,
  Root: ArkSteps.Root, List: ArkSteps.List, Item: ArkSteps.Item, Trigger: ArkSteps.Trigger,
  Indicator: ArkSteps.Indicator, Separator: ArkSteps.Separator, CompletedContent: ArkSteps.CompletedContent,
  NextTrigger: ArkSteps.NextTrigger, PrevTrigger: ArkSteps.PrevTrigger, Context: ArkSteps.Context,
})
export const DescriptionList = Object.assign(DescriptionListVue, { Item: DescriptionListItem })
export const Progress = Object.assign(ProgressVue, {
  Root: ArkProgress.Root, Label: ArkProgress.Label, ValueText: ArkProgress.ValueText,
  Track: ArkProgress.Track, Range: ArkProgress.Range, Context: ArkProgress.Context,
})
export const Pagination = Object.assign(PaginationVue, {
  Root: ArkPagination.Root, Item: ArkPagination.Item, Ellipsis: ArkPagination.Ellipsis,
  FirstTrigger: ArkPagination.FirstTrigger, PrevTrigger: ArkPagination.PrevTrigger,
  NextTrigger: ArkPagination.NextTrigger, LastTrigger: ArkPagination.LastTrigger,
  Context: ArkPagination.Context,
})
export { default as Toaster } from "./Toaster.vue"
export const Toast = ArkToast
export const FileUpload = Object.assign(FileUploadVue, {
  Root: ArkFileUpload.Root, Label: ArkFileUpload.Label, Dropzone: ArkFileUpload.Dropzone,
  Trigger: ArkFileUpload.Trigger, HiddenInput: ArkFileUpload.HiddenInput,
  ItemGroup: ArkFileUpload.ItemGroup, Item: ArkFileUpload.Item,
  ItemPreview: ArkFileUpload.ItemPreview, ItemPreviewImage: ArkFileUpload.ItemPreviewImage,
  ItemName: ArkFileUpload.ItemName, ItemSizeText: ArkFileUpload.ItemSizeText,
  ItemDeleteTrigger: ArkFileUpload.ItemDeleteTrigger, ClearTrigger: ArkFileUpload.ClearTrigger,
  Context: ArkFileUpload.Context,
})

// Ark をそのまま使うもの（隠すものが無いので再輸出）
export { Collapsible, Fieldset, Tabs, createListCollection, createToaster, parseDate } from "@ark-ui/vue"

export type { Tone, Emphasis, Size, Gap, FieldSize } from "./types"
