import { DatePicker, Combobox, Field, Select, Tag, createListCollection, parseDate, useComboboxCollection, type FieldSize } from "@kohaku/react";
import { useState, type ComponentProps, type ReactNode } from "react";
import { approverPlaceholder, approvers, selectPlaceholder } from "../../shared/content";

type Item = { label: string; value: string };

type PickerProps = { label?: string; ariaLabel?: string; required?: boolean };

const Label = ({ label, required }: PickerProps) => (
  <>
    {label}
    {required && <Field.RequiredIndicator />}
  </>
);

export function Picker({
  items, value, size, label, ariaLabel, required, ...props
}: PickerProps & { items: readonly Item[]; value?: string; size?: FieldSize; disabled?: boolean; readOnly?: boolean; invalid?: boolean; className?: string }) {
  const collection = createListCollection({ items: [...items] });
  return (
    <Select.Root collection={collection} defaultValue={value ? [value] : []} {...props}>
      {label && <Select.Label><Label label={label} required={required} /></Select.Label>}
      <Select.Trigger size={size} aria-label={ariaLabel}>
        <Select.ValueText placeholder={selectPlaceholder} />
        <Select.Indicator />
      </Select.Trigger>
      <Select.Content>
        {collection.items.map((item) => (
          <Select.Item key={item.value} item={item}>
            <Select.ItemText>{item.label}</Select.ItemText>
            <Select.ItemIndicator />
          </Select.Item>
        ))}
      </Select.Content>
      <Select.HiddenSelect />
    </Select.Root>
  );
}

export function Approver({
  label, optional, size, value = [], ...props
}: { label: string; optional?: boolean; size?: FieldSize; value?: string[]; disabled?: boolean; readOnly?: boolean; invalid?: boolean; multiple?: boolean }) {
  const list = useComboboxCollection({ items: approvers, keywords: (item) => item.kana });
  const [selected, setSelected] = useState(value);
  return (
    <Combobox.Root {...list} value={selected} onValueChange={(details) => setSelected(details.value)} {...props}>
      <Combobox.Label data-optional={optional ? "" : undefined}>{label}</Combobox.Label>
      <Combobox.Input size={size} placeholder={props.multiple && selected.length > 0 ? undefined : approverPlaceholder}>
        {props.multiple &&
          selected.map((name) => (
            <Tag key={name} onRemove={() => setSelected(selected.filter((other) => other !== name))}>{name}</Tag>
          ))}
      </Combobox.Input>
      <Combobox.Content>
        {list.collection.items.map((item) => (
          <Combobox.Item key={item.value} item={item}>
            <Combobox.ItemText>{item.label}</Combobox.ItemText>
            <Combobox.ItemIndicator />
          </Combobox.Item>
        ))}
      </Combobox.Content>
    </Combobox.Root>
  );
}

export function Dates({
  label, value, required, ...props
}: Omit<ComponentProps<typeof DatePicker>, "label" | "value"> & { label?: ReactNode; value?: readonly string[]; required?: boolean }) {
  return (
    <DatePicker
      label={label && <>{label}{required && <Field.RequiredIndicator />}</>}
      defaultValue={value?.map((date) => parseDate(date))}
      {...props}
    />
  );
}
