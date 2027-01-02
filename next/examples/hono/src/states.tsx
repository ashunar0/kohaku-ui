import { Button, Checkbox, Input, Link, RadioGroup, Switch, Tabs } from "@kerf-ui/hono";
import type { Child } from "hono/jsx";
import * as c from "../../shared/content";
import { PlainPicker } from "./pickers";
import { Channels, ExpenseRows } from "./parts";

/** 撮影のスクリプトが、focus- は中の最初の要素にフォーカスを移し、hover- は data-target にマウスを重ねる */
function State({ name, children }: { name: c.StateName; children: Child }) {
  return (
    <section>
      <h2 class="parts-title">{c.states[name]}</h2>
      <div class="shot" data-shot={name} data-title={c.states[name]} tabindex={-1}>{children}</div>
    </section>
  );
}

export function States() {
  const { text, fields } = c;
  return (
    <div class="parts">
      <State name="focus-button"><div class="row"><Button>{text.save}</Button></div></State>
      <State name="focus-button-outline"><div class="row"><Button variant="outline">{text.save}</Button></div></State>
      <State name="focus-link"><p class="plain">{text.linkBefore}<Link href="#link">{text.link}</Link>{text.linkAfter}</p></State>
      <State name="focus-input"><Input aria-label={fields.company.label} defaultValue={fields.company.value} /></State>
      <State name="focus-input-invalid">
        <Input aria-label={fields.company.label} defaultValue={fields.company.value} invalid />
      </State>
      <State name="focus-select"><PlainPicker ariaLabel={c.planLabel} items={c.plans} value="standard" /></State>
      <State name="focus-checkbox"><Checkbox>{c.checks.off}</Checkbox></State>
      <State name="focus-radio-group">
        <RadioGroup label={c.payments.label} items={c.payments.items} defaultValue="self" />
      </State>
      <State name="focus-switch"><Switch defaultChecked>{c.switches.on}</Switch></State>
      <State name="focus-tabs">
        <Tabs.Root variant="plain" defaultValue="profile">
          <Tabs.List>
            {c.tabs.map((tab) => <Tabs.Trigger key={tab.value} value={tab.value}>{tab.label}</Tabs.Trigger>)}
            <Tabs.Indicator />
          </Tabs.List>
        </Tabs.Root>
      </State>
      <State name="hover-button"><div class="row"><Button data-target="">{text.save}</Button></div></State>
      <State name="hover-button-outline">
        <div class="row"><Button variant="outline" data-target="">{text.save}</Button></div>
      </State>
      <State name="hover-button-ghost">
        <div class="row"><Button variant="ghost" data-target="">{text.save}</Button></div>
      </State>
      <State name="hover-button-danger">
        <div class="row"><Button tone="danger" data-target="">{text.save}</Button></div>
      </State>
      <State name="hover-link">
        <p class="plain">{text.linkBefore}<Link href="#link" data-target="">{text.link}</Link>{text.linkAfter}</p>
      </State>
      <State name="hover-checkbox"><div class="row"><Checkbox data-target="">{c.checks.off}</Checkbox></div></State>
      <State name="hover-table-row"><ExpenseRows variant="outline" selected={c.expenses[3]!.id} target={c.expenses[4]!.id} /></State>
      <State name="hover-table-row-selected"><ExpenseRows variant="outline" selected={c.expenses[3]!.id} target={c.expenses[3]!.id} /></State>
      <State name="hover-sidebar"><Channels target={c.channels.items[2]!.label} /></State>
    </div>
  );
}
