import { Button, Checkbox, Input, Link, RadioGroup, Switch, Tabs } from "@kohaku/react";
import type { ReactNode } from "react";
import * as c from "../../shared/content";
import { Picker } from "./pickers";
import { Channels, ExpenseRows } from "./parts";

/** 撮影のスクリプトが、focus- は中の最初の要素にフォーカスを移し、hover- は data-target にマウスを重ねる */
function State({ name, children }: { name: c.StateName; children: ReactNode }) {
  return (
    <section>
      <h2 className="parts-title">{c.states[name]}</h2>
      <div className="shot" data-shot={name} data-title={c.states[name]} tabIndex={-1}>{children}</div>
    </section>
  );
}

export function States() {
  const { text, fields } = c;
  return (
    <div className="parts">
      <State name="focus-button"><div className="row"><Button>{text.save}</Button></div></State>
      <State name="focus-button-outline"><div className="row"><Button emphasis="outline">{text.save}</Button></div></State>
      <State name="focus-link"><p className="plain">{text.linkBefore}<Link href="#link">{text.link}</Link>{text.linkAfter}</p></State>
      <State name="focus-input"><Input aria-label={fields.company.label} defaultValue={fields.company.value} /></State>
      <State name="focus-input-invalid">
        <Input aria-label={fields.company.label} defaultValue={fields.company.value} aria-invalid />
      </State>
      <State name="focus-select"><Picker ariaLabel={c.planLabel} items={c.plans} value="standard" /></State>
      <State name="focus-checkbox"><Checkbox>{c.checks.off}</Checkbox></State>
      <State name="focus-radio-group">
        <RadioGroup label={c.payments.label} defaultValue="self">
          {c.payments.items.map((item) => (
            <RadioGroup.Item key={item.value} value={item.value} disabled={item.disabled}>{item.label}</RadioGroup.Item>
          ))}
        </RadioGroup>
      </State>
      <State name="focus-switch"><Switch defaultChecked>{c.switches.on}</Switch></State>
      <State name="focus-tabs">
        <Tabs.Root defaultValue="profile">
          <Tabs.List>
            {c.tabs.map((tab) => <Tabs.Trigger key={tab.value} value={tab.value}>{tab.label}</Tabs.Trigger>)}
          </Tabs.List>
        </Tabs.Root>
      </State>
      <State name="hover-button"><div className="row"><Button data-target="">{text.save}</Button></div></State>
      <State name="hover-button-outline">
        <div className="row"><Button emphasis="outline" data-target="">{text.save}</Button></div>
      </State>
      <State name="hover-button-ghost">
        <div className="row"><Button emphasis="ghost" data-target="">{text.save}</Button></div>
      </State>
      <State name="hover-button-danger">
        <div className="row"><Button tone="danger" data-target="">{text.save}</Button></div>
      </State>
      <State name="hover-link">
        <p className="plain">{text.linkBefore}<Link href="#link" data-target="">{text.link}</Link>{text.linkAfter}</p>
      </State>
      <State name="hover-checkbox"><div className="row"><Checkbox data-target="">{c.checks.off}</Checkbox></div></State>
      <State name="hover-table-row"><ExpenseRows selected={c.expenses[3]!.id} target={c.expenses[4]!.id} /></State>
      <State name="hover-table-row-selected"><ExpenseRows selected={c.expenses[3]!.id} target={c.expenses[3]!.id} /></State>
      <State name="hover-sidebar"><Channels target={c.channels.items[2]!.label} /></State>
    </div>
  );
}
