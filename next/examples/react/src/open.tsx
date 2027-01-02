import { Button, Checkbox, Dialog, Field, Menu, Popover, Toaster, Tooltip, toaster } from "@kerf-ui/react";
import type { ReactNode } from "react";
import * as c from "../../shared/content";
import { Approver, Dates, Picker } from "./pickers";

const views: Record<c.OverlayName, () => ReactNode> = {
  dialog: () => (
    <Dialog.Root>
      <Dialog.Trigger asChild><Button>{c.dialog.trigger}</Button></Dialog.Trigger>
      <Dialog.Content>
        <Dialog.CloseButton />
        <Dialog.Title>{c.dialog.title}</Dialog.Title>
        <Dialog.Description>{c.dialog.description}</Dialog.Description>
        <Dialog.Body className="fields">
          <Field.Root required>
            <Field.Label>{c.dialog.name}<Field.RequiredIndicator /></Field.Label>
            <Field.Input defaultValue={c.dialog.nameValue} />
          </Field.Root>
          <Field.Root>
            <Field.Label>{c.dialog.bio}</Field.Label>
            <Field.Textarea rows={3} />
          </Field.Root>
        </Dialog.Body>
        <Dialog.Footer>
          <Dialog.CloseTrigger asChild><Button variant="outline">{c.text.cancel}</Button></Dialog.CloseTrigger>
          <Dialog.CloseTrigger asChild><Button>{c.text.save}</Button></Dialog.CloseTrigger>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  ),
  "dialog-danger": () => (
    <Dialog.Root role="alertdialog">
      <Dialog.Trigger asChild><Button tone="danger">{c.deleteDialog.trigger}</Button></Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>{c.deleteDialog.title}</Dialog.Title>
        <Dialog.Description>{c.deleteDialog.description}</Dialog.Description>
        <Dialog.Footer>
          <Dialog.CloseTrigger asChild><Button variant="outline">{c.text.cancel}</Button></Dialog.CloseTrigger>
          <Dialog.CloseTrigger asChild><Button tone="danger">{c.deleteDialog.action}</Button></Dialog.CloseTrigger>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog.Root>
  ),
  select: () => <div className="open-field"><Picker label={c.planLabel} items={c.plans} value="standard" /></div>,
  combobox: () => <div className="open-field"><Approver label={c.approverLabel} value={[c.approvers[2]!.value]} /></div>,
  "combobox-empty": () => <div className="open-field"><Approver label={c.approverLabel} /></div>,
  "date-picker": () => <div style={{ width: "fit-content" }}><Dates label={c.dates.rangeLabel} range value={c.dates.range} /></div>,
  "date-picker-hover": () => <div style={{ width: "fit-content" }}><Dates label={c.dates.rangeLabel} range value={c.dates.range} /></div>,
  menu: () => (
    <Menu.Root positioning={{ placement: "bottom-start" }}>
      <Menu.Trigger asChild><Button variant="outline">{c.menu.trigger}</Button></Menu.Trigger>
      <Menu.Content>
        <Menu.Item value="view">{c.menu.view}</Menu.Item>
        <Menu.Item value="copy">{c.menu.copy}</Menu.Item>
        <Menu.Separator />
        <Menu.Item value="archive" disabled>{c.menu.archive}</Menu.Item>
        <Menu.Item value="remove" tone="danger">{c.menu.remove}</Menu.Item>
      </Menu.Content>
    </Menu.Root>
  ),
  popover: () => (
    <Popover.Root positioning={{ placement: "bottom-start" }}>
      <Popover.Trigger asChild><Button variant="outline">{c.popover.trigger}</Button></Popover.Trigger>
      <Popover.Content>
        <Popover.Title>{c.popover.title}</Popover.Title>
        <Popover.Description>{c.popover.description}</Popover.Description>
        <div className="popover-checks">
          {c.popover.items.map((name, index) => <Checkbox key={name} defaultChecked={index < 2}>{name}</Checkbox>)}
        </div>
      </Popover.Content>
    </Popover.Root>
  ),
  tooltip: () => (
    <div className="open-center">
      <Tooltip.Root positioning={{ placement: "bottom" }}>
        <Tooltip.Trigger asChild><Button variant="outline">{c.tooltip.trigger}</Button></Tooltip.Trigger>
        <Tooltip.Content>{c.tooltip.body}</Tooltip.Content>
      </Tooltip.Root>
    </div>
  ),
  toast: () => (
    <>
      <Button
        variant="outline"
        onClick={() => {
          toaster.create({ title: c.toasts.plain.title, action: { label: c.toasts.plain.action, onClick: () => {} } });
          toaster.success(c.toasts.success);
          toaster.error(c.toasts.error);
        }}
      >
        {c.toasts.trigger}
      </Button>
      <Toaster />
    </>
  ),
};

export const Open = ({ name }: { name: c.OverlayName }) => {
  const View = views[name];
  return <div className="open" data-open={name} data-title={c.overlays[name]}><View /></div>;
};
