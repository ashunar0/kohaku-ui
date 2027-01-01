import { Combobox, DatePicker, Field, Select, useComboboxCollection } from "@kohaku-next/react";
import type { ReactNode } from "react";
import { approverPlaceholder, approvers, selectPlaceholder } from "../../shared/content";

type Item = { label: string; value: string };
type Size = "sm" | "md" | "lg";
type FieldProps = {
  id?: string;
  label: string;
  error?: string;
  required?: boolean;
  optional?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  invalid?: boolean;
};

/** ラベルとエラーを付ける */
function Labeled({ label, error, optional, invalid, children, ...props }: FieldProps & { children: ReactNode }) {
  return (
    <Field.Root invalid={invalid || error !== undefined} {...props}>
      <Field.Label optional={optional}>
        {label}
        <Field.RequiredIndicator />
      </Field.Label>
      {children}
      <Field.ErrorText>{error}</Field.ErrorText>
    </Field.Root>
  );
}

type PickerProps = { items: readonly Item[]; value?: string; size?: Size };

const Options = ({ items, value, size, ariaLabel }: PickerProps & { ariaLabel?: string }) => (
  <Select items={items} defaultValue={value} size={size} placeholder={selectPlaceholder} aria-label={ariaLabel} />
);

export const Picker = ({ items, value, size, ...props }: PickerProps & FieldProps) => (
  <Labeled {...props}>
    <Options items={items} value={value} size={size} />
  </Labeled>
);

/** ラベルを表示しない Select */
export const PlainPicker = Options;

export function Approver({ size, value, multiple, ...props }: FieldProps & { size?: Size; value?: string[]; multiple?: boolean }) {
  return (
    <Labeled {...props}>
      {multiple ? (
        <Approvers value={value} />
      ) : (
        <Combobox
          items={approvers}
          keywords={(item) => item.kana}
          defaultValue={value?.[0]}
          size={size}
          placeholder={approverPlaceholder}
        />
      )}
    </Labeled>
  );
}

/** 複数選択は、短い書き方がないので組み立てる */
function Approvers({ value }: { value?: string[] }) {
  const list = useComboboxCollection({ items: approvers, keywords: (item) => item.kana });
  return (
    <Combobox.Root {...list} multiple defaultValue={value}>
      <Combobox.Control>
        <Combobox.Input tags placeholder={approverPlaceholder} />
        <Combobox.Trigger />
      </Combobox.Control>
      <Combobox.Content>
        {list.collection.items.map((item) => (
          <Combobox.Item key={item.value} item={item}>
            <Combobox.ItemText>{item.label}</Combobox.ItemText>
            <Combobox.ItemIndicator />
          </Combobox.Item>
        ))}
        <Combobox.Empty />
      </Combobox.Content>
    </Combobox.Root>
  );
}

type DateProps = { value?: readonly string[]; range?: boolean };

// undefined を渡すと、design-css が付ける「開始日」「終了日」が消えるので、名前がある場合だけ渡す
const inputName = (label?: string, side?: string | false) => label ? { "aria-label": side ? `${label} ${side}` : label } : {};

/** ラベルを表示しない日付の欄 */
export const PlainDates = ({ value, range, ariaLabel }: DateProps & { ariaLabel?: string }) => (
  <DatePicker.Root selectionMode={range ? "range" : "single"} defaultValue={value && [...value]}>
    <DatePicker.Control>
      <DatePicker.Input {...inputName(ariaLabel, range && "開始日")} />
      {range && <DatePicker.RangeSeparator />}
      {range && <DatePicker.Input index={1} {...inputName(ariaLabel, "終了日")} />}
      <DatePicker.Trigger />
    </DatePicker.Control>
    <DatePicker.Content />
  </DatePicker.Root>
);

export const Dates = ({ value, range, ...props }: DateProps & FieldProps) => (
  <Labeled {...props}>
    <PlainDates value={value} range={range} />
  </Labeled>
);
