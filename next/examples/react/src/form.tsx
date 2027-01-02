import { Actions, Alert, Button, Field, FileUpload, Link, NumberInput, RadioGroup } from "@kerf-ui/react";
import { app, files, form, list } from "../../shared/content";
import { Approver, Dates, Picker } from "./pickers";
import { Shell } from "./shell";

/** 入力エラーのある状態 */
export function Form() {
  return (
    <Shell name="form" crumbs={[app.home, list.title, form.title]}>
      <header className="page-head"><h1>{form.title}</h1></header>
      <form className="form" noValidate onSubmit={(event) => event.preventDefault()}>
        <Alert tone="danger" variant="outline" title={form.errorTitle}>
          <Alert.List>
            {form.errors.map(({ id, text }) => <li key={id}><Link href={`#${id}`}>{text}</Link></li>)}
          </Alert.List>
        </Alert>
        <Dates label={form.date.label} value={[form.date.value]} required />
        <Picker id="category" label={form.category.label} items={form.category.items} error={form.category.error} required />
        <Field.Root id="amount" required invalid>
          <Field.Label>{form.amount.label}<Field.RequiredIndicator /></Field.Label>
          <div className="amount"><NumberInput unit={form.amount.unit} /></div>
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
        <RadioGroup label={form.payment.label} items={form.payment.items} defaultValue={form.payment.value} />
        <Field.Root>
          <Field.Label>{form.receipt.label}</Field.Label>
          <FileUpload accept={files.accept} maxFiles={5} />
        </Field.Root>
        <Approver label={form.approver.label} optional />
        <Actions align="start">
          <Button type="submit">{form.submit}</Button>
          <Button variant="outline">{form.draft}</Button>
        </Actions>
      </form>
    </Shell>
  );
}
