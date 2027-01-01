import { Actions, Affix, Alert, Button, Field, FileUpload, Group, Link, RadioGroup } from "@kohaku/react";
import { app, files, form, list } from "../../shared/content";
import { Approver, Dates, Picker } from "./pickers";
import { Shell } from "./shell";

/** 入力エラーのある状態 */
export function Form() {
  return (
    <Shell name="form" crumbs={[app.home, list.title, form.title]}>
      <header className="page-head"><h1>{form.title}</h1></header>
      <form className="form" noValidate onSubmit={(event) => event.preventDefault()}>
        <Alert.Root tone="danger">
          <Alert.Icon />
          <Alert.Title>{form.errorTitle}</Alert.Title>
          <Alert.Description>
            <Alert.List>
              {form.errors.map(({ id, text }) => <li key={id}><Link href={`#${id}`}>{text}</Link></li>)}
            </Alert.List>
          </Alert.Description>
        </Alert.Root>
        <Field.Root required>
          <Dates label={form.date.label} value={[form.date.value]} required />
        </Field.Root>
        <Field.Root required invalid id="category">
          <Picker label={form.category.label} items={form.category.items} required />
          <Field.ErrorText>{form.category.error}</Field.ErrorText>
        </Field.Root>
        <Field.Root required invalid id="amount">
          <Field.Label>{form.amount.label}<Field.RequiredIndicator /></Field.Label>
          <Group>
            <Field.Input numeric className="amount" />
            <Affix>{form.amount.unit}</Affix>
          </Group>
          <Field.ErrorText>{form.amount.error}</Field.ErrorText>
        </Field.Root>
        <Field.Root required>
          <Field.Label>{form.payee.label}<Field.RequiredIndicator /></Field.Label>
          <Field.Input defaultValue={form.payee.value} />
        </Field.Root>
        <Field.Root required>
          <Field.Label>{form.purpose.label}<Field.RequiredIndicator /></Field.Label>
          <Field.Textarea rows={3} defaultValue={form.purpose.value} />
        </Field.Root>
        <RadioGroup label={form.payment.label} defaultValue={form.payment.value}>
          {form.payment.items.map((item) => <RadioGroup.Item key={item.value} value={item.value}>{item.label}</RadioGroup.Item>)}
        </RadioGroup>
        <FileUpload label={form.receipt.label} accept={files.accept} maxFiles={5} />
        <Approver label={form.approver.label} optional />
        <Actions align="start">
          <Button type="submit">{form.submit}</Button>
          <Button emphasis="outline">{form.draft}</Button>
        </Actions>
      </form>
    </Shell>
  );
}
