import {
  Actions, Affix, Alert, Avatar, Badge, Breadcrumbs, Button, Card, Checkbox, DescriptionList, Field, Fieldset, FileUpload,
  Group, IconButton, Input, Link, Pagination, PasswordInput, Progress, RadioGroup, Sidebar, Spinner, Steps, Switch, Table, Tabs,
  Tag, Textarea, Timeline,
} from "@kohaku/react";
import type { ReactNode } from "react";
import * as c from "../../shared/content";
import { Glyph } from "./glyph";
import { Approver, Dates, Picker } from "./pickers";

function Shot({ name, children }: { name: c.PartName; children: ReactNode }) {
  return (
    <section>
      <h2 className="parts-title">{c.parts[name]}</h2>
      <div className="shot" data-shot={name} data-title={c.parts[name]}>{children}</div>
    </section>
  );
}

const noop = () => {};

/** Kerf の primary は、今の kohaku では accent */
const toneOf = <T extends string>(tone: T) => (tone === "primary" ? "accent" : tone) as Exclude<T, "primary"> | "accent";

export const ExpenseRows = ({ selected, target }: { selected?: string; target?: string }) => (
  <Table.Root>
    <Table.Header>
      <Table.Row>
        <Table.Head fit><Checkbox aria-label={c.list.selectAll} checked="indeterminate" /></Table.Head>
        <Table.Head>{c.list.columns.category}</Table.Head>
        <Table.Head numeric>{c.list.columns.amount}</Table.Head>
        <Table.Head fit>{c.list.columns.status}</Table.Head>
        <Table.Head fit />
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {c.expenses.slice(2, 7).map((row) => (
        <Table.Row key={row.id} selected={row.id === selected} data-target={row.id === target ? "" : undefined}>
          <Table.Cell fit><Checkbox aria-label={c.list.selectRow(row.id)} defaultChecked={row.id === selected} /></Table.Cell>
          <Table.Cell>{row.category}</Table.Cell>
          <Table.Cell numeric>{row.amount}</Table.Cell>
          <Table.Cell fit><Badge tone={row.status.tone}>{row.status.label}</Badge></Table.Cell>
          <Table.Cell fit>
            <IconButton size="sm" label={c.list.rowMenu(row.id)}><Glyph name="more" /></IconButton>
          </Table.Cell>
        </Table.Row>
      ))}
    </Table.Body>
  </Table.Root>
);

const ProfileTabs = () => (
  <Tabs.Root defaultValue="profile">
    <Tabs.List>
      {c.tabs.map((tab) => (
        <Tabs.Trigger key={tab.value} value={tab.value} disabled={"disabled" in tab}>{tab.label}</Tabs.Trigger>
      ))}
    </Tabs.List>
    {c.tabs.map((tab) => <Tabs.Content key={tab.value} value={tab.value}>{tab.body}</Tabs.Content>)}
  </Tabs.Root>
);

const Address = ({ optional, disabled }: { optional?: boolean; disabled?: boolean }) => {
  const { legend, postal, street, helper } = c.fieldsets.address;
  return (
    <Fieldset.Root disabled={disabled}>
      <Fieldset.Legend data-optional={optional || undefined}>{legend}</Fieldset.Legend>
      <Group>
        <Field.Root>
          <Field.Label>{postal.label}</Field.Label>
          <Field.Input defaultValue={postal.value} />
        </Field.Root>
      </Group>
      <Group>
        <Field.Root>
          <Field.Label>{street.label}</Field.Label>
          <Field.Input defaultValue={street.value} />
        </Field.Root>
      </Group>
      {disabled && <Fieldset.HelperText>{helper}</Fieldset.HelperText>}
    </Fieldset.Root>
  );
};

export function Parts() {
  const { text, fields } = c;
  const { name } = c.fieldsets;
  return (
    <div className="parts">
      <Shot name="button">
        <div className="matrix">
          {[undefined, ...c.tones.map(toneOf)].map((tone) => [
            <span key={`${tone}-name`} className="muted">{tone ?? "標準"}</span>,
            ...c.variants.map((emphasis) => (
              <Button key={`${tone}-${emphasis}`} tone={tone} emphasis={emphasis}>{emphasis}</Button>
            )),
          ])}
        </div>
      </Shot>
      <Shot name="button-size">
        <div className="row">
          {c.buttonSizes.map((size) => <Button key={size} size={size}><Glyph name="plus" />{text.add}</Button>)}
        </div>
        <div className="row">
          {c.buttonSizes.map((size) => <Button key={size} size={size} emphasis="outline">{text.save}</Button>)}
        </div>
      </Shot>
      <Shot name="button-state">
        <div className="row">
          {c.variants.map((emphasis) => <Button key={emphasis} emphasis={emphasis} disabled>{text.disabled}</Button>)}
          <Button tone="danger" disabled>{text.disabled}</Button>
        </div>
        <div className="row">
          {c.variants.map((emphasis) => <Button key={emphasis} emphasis={emphasis} loading>{text.loading}</Button>)}
          <Button tone="danger" loading>{text.loading}</Button>
        </div>
        <div className="row">
          {c.variants.map((emphasis) => (
            <Button key={emphasis} emphasis={emphasis} asChild><a href="#link">{text.asLink}</a></Button>
          ))}
        </div>
      </Shot>
      <Shot name="icon-button">
        <div className="row">
          {c.buttonSizes.map((size) => <IconButton key={size} size={size} label={text.search}><Glyph name="search" /></IconButton>)}
          {c.buttonSizes.map((size) => (
            <IconButton key={size} size={size} emphasis="outline" label={text.search}><Glyph name="search" /></IconButton>
          ))}
        </div>
        <div className="row">
          <IconButton emphasis="solid" label={text.search}><Glyph name="search" /></IconButton>
          <IconButton tone="danger" label={text.search}><Glyph name="search" /></IconButton>
          <IconButton disabled label={text.search}><Glyph name="search" /></IconButton>
          <IconButton emphasis="outline" disabled label={text.search}><Glyph name="search" /></IconButton>
          <IconButton loading label={text.search}><Glyph name="search" /></IconButton>
          <IconButton emphasis="outline" loading label={text.search}><Glyph name="search" /></IconButton>
          <IconButton emphasis="solid" loading label={text.search}><Glyph name="search" /></IconButton>
        </div>
      </Shot>
      <Shot name="link">
        <p className="plain">{text.linkBefore}<Link href="#link">{text.link}</Link>{text.linkAfter}</p>
        <p className="plain muted">{text.linkBefore}<Link href="#link">{text.link}</Link>{text.linkAfter}</p>
      </Shot>
      <Shot name="actions">
        {([undefined, "start", "between"] as const).map((align) => (
          <Actions key={align ?? "end"} align={align}>
            <Button emphasis="outline">{text.cancel}</Button>
            <Button>{text.save}</Button>
          </Actions>
        ))}
      </Shot>
      <Shot name="badge">
        <div className="row">
          {c.badges.map(([tone, label]) => <Badge key={tone} tone={toneOf(tone)}>{label}</Badge>)}
        </div>
        <div className="row">
          <Badge>標準</Badge>
          <Badge emphasis="outline">outline</Badge>
          <Badge tone="accent" emphasis="solid">solid</Badge>
        </div>
      </Shot>
      <Shot name="tag">
        <div className="row">
          {c.tags.map((tag) => (
            <Tag key={tag.label} type={tag.type} onRemove={tag.removable ? noop : undefined}>{tag.label}</Tag>
          ))}
        </div>
      </Shot>
      <Shot name="avatar">
        <div className="row">
          {c.people.map((name) => <Avatar key={name} name={name} />)}
          <Avatar name={c.people[1]} src={c.photo} />
        </div>
      </Shot>
      <Shot name="icon">
        <div className="row">
          {c.iconSizes.map((size) => <Glyph key={size} name="bell" size={size} />)}
        </div>
      </Shot>
      <Shot name="spinner">
        <div className="row row-wide">
          {c.inputSizes.map((size) => <Spinner key={size} size={size} label={text.loadingLabel} />)}
        </div>
      </Shot>

      <Shot name="field">
        <div className="fields">
          <Field.Root required>
            <Field.Label>{fields.company.label}<Field.RequiredIndicator /></Field.Label>
            <Field.Input defaultValue={fields.company.value} />
            <Field.HelperText>{fields.company.helper}</Field.HelperText>
          </Field.Root>
          <Field.Root>
            <Field.Label data-optional>{fields.dept.label}</Field.Label>
            <Field.Input placeholder="例: 営業部" />
          </Field.Root>
          <Field.Root>
            <Field.Label>{fields.memo.label}</Field.Label>
            <Field.Textarea rows={3} defaultValue={fields.memo.value} />
          </Field.Root>
        </div>
      </Shot>
      <Shot name="field-state">
        <div className="fields">
          <Field.Root required invalid>
            <Field.Label>{fields.email.label}<Field.RequiredIndicator /></Field.Label>
            <Field.Input defaultValue={fields.email.value} />
            <Field.HelperText>{fields.email.helper}</Field.HelperText>
            <Field.ErrorText>{fields.email.error}</Field.ErrorText>
          </Field.Root>
          <Field.Root readOnly>
            <Field.Label>{fields.email.label}</Field.Label>
            <Field.Input defaultValue={fields.email.readOnlyValue} />
            <Field.HelperText>{fields.email.helper}</Field.HelperText>
          </Field.Root>
          <Field.Root disabled>
            <Field.Label>{fields.email.label}</Field.Label>
            <Field.Input defaultValue={fields.email.readOnlyValue} />
            <Field.HelperText>{fields.email.helper}</Field.HelperText>
          </Field.Root>
        </div>
      </Shot>
      <Shot name="fieldset">
        <div className="fields">
          <Fieldset.Root>
            <Fieldset.Legend data-required>{name.legend}</Fieldset.Legend>
            <div className="two">
              <Field.Root required><Field.Input aria-label={name.last.label} defaultValue={name.last.value} /></Field.Root>
              <Field.Root required><Field.Input aria-label={name.first.label} defaultValue={name.first.value} /></Field.Root>
            </div>
            <Fieldset.HelperText>{name.helper}</Fieldset.HelperText>
          </Fieldset.Root>
          <Address optional />
        </div>
      </Shot>
      <Shot name="fieldset-state">
        <div className="fields">
          <Fieldset.Root invalid>
            <Fieldset.Legend data-required>{name.legend}</Fieldset.Legend>
            <div className="two">
              <Field.Root required><Field.Input aria-label={name.last.label} defaultValue={name.last.value} /></Field.Root>
              <Field.Root required invalid><Field.Input aria-label={name.first.label} /></Field.Root>
            </div>
            <Fieldset.HelperText>{name.helper}</Fieldset.HelperText>
            <Fieldset.ErrorText>{name.error}</Fieldset.ErrorText>
          </Fieldset.Root>
          <Address disabled />
        </div>
      </Shot>
      <Shot name="input">
        <div className="two">
          {c.inputSizes.map((size) => (
            <Input key={size} size={size} aria-label={fields.company.label} defaultValue={fields.company.value} />
          ))}
          <Input aria-label={fields.company.label} placeholder={fields.placeholder} />
          <Input aria-label={fields.company.label} defaultValue={fields.company.value} aria-invalid />
          <Input aria-label={fields.company.label} defaultValue={fields.company.value} readOnly />
          <Input aria-label={fields.company.label} defaultValue={fields.company.value} disabled />
          <Input aria-label={fields.company.label} placeholder={fields.placeholder} disabled />
        </div>
      </Shot>
      <Shot name="input-icon">
        <div className="two">
          {c.inputSizes.map((size) => (
            <Input key={size} size={size} icon={<Glyph name="search" />} aria-label={text.search} placeholder={text.searchPlaceholder} />
          ))}
          <Input icon={<Glyph name="search" />} aria-label={text.search} defaultValue={c.people[0]} />
        </div>
      </Shot>
      <Shot name="number-input">
        <div className="two">
          <Field.Root>
            <Field.Label>{fields.amount.label}</Field.Label>
            <Group>
              <Field.Input numeric defaultValue={fields.amount.value} />
              <Affix>{fields.amount.unit}</Affix>
            </Group>
          </Field.Root>
          <Field.Root invalid>
            <Field.Label>{fields.amount.label}</Field.Label>
            <Group>
              <Field.Input numeric />
              <Affix>{fields.amount.unit}</Affix>
            </Group>
            <Field.ErrorText>{fields.amount.error}</Field.ErrorText>
          </Field.Root>
        </div>
      </Shot>
      <Shot name="textarea">
        <Textarea aria-label={fields.memo.label} rows={2} defaultValue={fields.memo.value} />
        <Textarea aria-label={fields.memo.label} rows={2} placeholder="社内向けのメモ" />
        <Textarea aria-label={fields.memo.label} rows={2} defaultValue={fields.memo.value} aria-invalid />
        <Textarea aria-label={fields.memo.label} rows={2} defaultValue={fields.memo.value} disabled />
      </Shot>
      <Shot name="password-input">
        <div className="two">
          <PasswordInput label={fields.password.label} defaultValue={fields.password.value} />
          <PasswordInput label={fields.password.label} defaultValue={fields.password.value} defaultVisible />
          <Field.Root invalid>
            <Field.Label>{fields.password.label}</Field.Label>
            <PasswordInput defaultValue="abcd" />
            <Field.ErrorText>{fields.password.error}</Field.ErrorText>
          </Field.Root>
          <Field.Root disabled>
            <Field.Label>{fields.password.label}</Field.Label>
            <PasswordInput defaultValue={fields.password.value} />
          </Field.Root>
        </div>
      </Shot>
      <Shot name="select">
        <div className="two">
          {c.inputSizes.map((size) => <Picker key={size} label={c.planLabel} items={c.plans} value="standard" size={size} />)}
          <Picker label={c.planLabel} items={c.plans} />
          <Picker label={c.planLabel} items={c.plans} value="standard" invalid />
          <Picker label={c.planLabel} items={c.plans} value="standard" readOnly />
          <Picker label={c.planLabel} items={c.plans} value="standard" disabled />
        </div>
      </Shot>
      <Shot name="combobox">
        <div className="two">
          {c.inputSizes.map((size) => <Approver key={size} label={c.approverLabel} value={[c.approvers[2]!.value]} size={size} />)}
          <Approver label={c.approverLabel} />
          <Approver label={c.approverLabel} invalid />
          <Approver label={c.approverLabel} value={[c.approvers[2]!.value]} readOnly />
          <Approver label={c.approverLabel} value={[c.approvers[2]!.value]} disabled />
        </div>
      </Shot>
      <Shot name="combobox-multiple">
        <Approver label={c.approverLabel} multiple value={c.approvers.slice(0, 1).map((item) => item.value)} />
        <Approver label={c.approverLabel} multiple value={c.approvers.slice(0, 4).map((item) => item.value)} />
      </Shot>
      <Shot name="date-picker">
        <div className="two">
          <Dates label={c.dates.label} value={[c.dates.value]} />
          <Dates label={c.dates.label} />
          <Field.Root invalid>
            <Dates label={c.dates.label} />
            <Field.ErrorText>{c.dates.error}</Field.ErrorText>
          </Field.Root>
          <Dates label={c.dates.label} value={[c.dates.value]} disabled />
          <Dates label={c.dates.label} value={[c.dates.value]} readOnly />
        </div>
        <Dates label={c.dates.rangeLabel} selectionMode="range" value={c.dates.range} />
      </Shot>
      <Shot name="checkbox">
        <div className="two">
          <Checkbox>{c.checks.off}</Checkbox>
          <Checkbox defaultChecked>{c.checks.on}</Checkbox>
          <Checkbox checked="indeterminate">{c.checks.some}</Checkbox>
          <Checkbox invalid>{c.checks.invalid}</Checkbox>
          <Checkbox disabled>{c.checks.disabled}</Checkbox>
          <Checkbox disabled defaultChecked>{c.checks.disabledOn}</Checkbox>
        </div>
        <Checkbox defaultChecked description={c.checks.description}>{c.checks.described}</Checkbox>
      </Shot>
      <Shot name="radio-group">
        <RadioGroup label={c.payments.label} defaultValue="self">
          {c.payments.items.map((item) => (
            <RadioGroup.Item key={item.value} value={item.value} disabled={item.disabled}>{item.label}</RadioGroup.Item>
          ))}
        </RadioGroup>
        <RadioGroup label={c.payments.label} defaultValue="self" orientation="horizontal">
          {c.payments.items.map((item) => (
            <RadioGroup.Item key={item.value} value={item.value} disabled={item.disabled}>{item.label}</RadioGroup.Item>
          ))}
        </RadioGroup>
      </Shot>
      <Shot name="switch">
        <div className="narrow stack" style={{ justifyItems: "stretch" }}>
          <Switch>{c.switches.off}</Switch>
          <Switch defaultChecked>{c.switches.on}</Switch>
          <Switch invalid>{c.checks.invalid}</Switch>
          <Switch disabled>{c.checks.disabled}</Switch>
          <Switch disabled defaultChecked>{c.checks.disabledOn}</Switch>
          <Switch defaultChecked description={c.checks.description}>{c.checks.described}</Switch>
        </div>
      </Shot>
      <Shot name="file-upload">
        <FileUpload label={c.files.label} accept={c.files.accept} maxFiles={3} />
        <FileUpload label={c.files.label} accept={c.files.accept} disabled />
      </Shot>
      <Shot name="file-upload-selected">
        <FileUpload label={c.files.label} accept={c.files.accept} maxFiles={3} />
      </Shot>

      <Shot name="alert">
        {c.alerts.map(([tone, title, body]) => <Alert key={tone} tone={toneOf(tone)} title={title}>{body}</Alert>)}
      </Shot>
      <Shot name="alert-surface">
        {c.alerts.map(([tone, title, body]) => <Alert key={tone} tone={toneOf(tone)} emphasis="surface" title={title}>{body}</Alert>)}
      </Shot>
      <Shot name="alert-default">
        {c.alerts.map(([tone, title, body]) => <Alert key={tone} tone={toneOf(tone)} title={title}>{body}</Alert>)}
      </Shot>
      <Shot name="alert-content">
        <Alert.Root tone="warning">
          <Alert.Icon />
          <Alert.Title>{c.alertActions.title}</Alert.Title>
          <Alert.Description>{c.alertActions.body}</Alert.Description>
          <Alert.Actions>
            <Button size="sm" emphasis="outline">{c.alertActions.later}</Button>
            <Button size="sm">{c.alertActions.now}</Button>
          </Alert.Actions>
        </Alert.Root>
        <Alert.Root tone="danger">
          <Alert.Icon />
          <Alert.Title>{c.alertErrors.title}</Alert.Title>
          <Alert.Description>
            <Alert.List>
              {c.alertErrors.items.map((item) => <li key={item}><Link href="#field">{item}</Link></li>)}
            </Alert.List>
          </Alert.Description>
        </Alert.Root>
      </Shot>
      <Shot name="progress">
        {c.progress.map(({ label, value }) => <Progress key={label} label={label} showValue={value !== null} value={value} />)}
        <Progress aria-label={c.progressLabel} value={70} />
        <Progress aria-label={c.progressLabel} value={58} showValue />
      </Shot>
      <Shot name="card">
        {[false, true].map((elevated) => (
          <Card.Root key={String(elevated)} elevated={elevated}>
            <Card.Header>
              <Card.Title>{c.card.title}</Card.Title>
              <Card.Description>{c.card.description}</Card.Description>
            </Card.Header>
            <Card.Body>{c.card.body}</Card.Body>
            <Card.Footer>
              <Button emphasis="outline">{c.card.cancel}</Button>
              <Button>{c.card.action}</Button>
            </Card.Footer>
          </Card.Root>
        ))}
      </Shot>
      <Shot name="table"><ExpenseRows selected={c.expenses[3]!.id} /></Shot>
      <Shot name="table-default"><ExpenseRows selected={c.expenses[3]!.id} /></Shot>
      <Shot name="table-empty">
        <Table.Root>
          <Table.Header>
            <Table.Row>
              <Table.Head>{c.list.columns.category}</Table.Head>
              <Table.Head numeric>{c.list.columns.amount}</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row empty><Table.Cell colSpan={2}>該当する申請はありません。</Table.Cell></Table.Row>
          </Table.Body>
        </Table.Root>
      </Shot>
      <Shot name="description-list">
        <DescriptionList>
          <DescriptionList.Item term={c.details.applicant[0]} align="center">
            <div className="row"><Avatar name={c.details.applicant[1]} />{c.details.applicant[1]}</div>
          </DescriptionList.Item>
          <DescriptionList.Item term={c.details.status[0]} align="center">
            <Badge tone="warning">{c.details.status[1]}</Badge>
          </DescriptionList.Item>
          {c.details.items.map(([term, value]) => <DescriptionList.Item key={term} term={term}>{value}</DescriptionList.Item>)}
        </DescriptionList>
      </Shot>
      <Shot name="timeline">
        <Timeline>
          {c.timeline.map((item) => (
            <Timeline.Item key={item.name} state={item.state}>
              {item.name}
              {item.note && <div className="muted">{item.note}</div>}
            </Timeline.Item>
          ))}
        </Timeline>
      </Shot>
      <Shot name="steps">
        {c.steps.map((name, step) => <Steps key={name} steps={c.steps} step={step} />)}
      </Shot>
      <Shot name="tabs"><ProfileTabs /></Shot>
      <Shot name="tabs-default"><ProfileTabs /></Shot>
      <Shot name="breadcrumbs">
        {[c.crumbs, c.longCrumbs].map((names) => (
          <Breadcrumbs key={names.length} className="narrow">
            {names.map((name, index) =>
              index === names.length - 1 ? (
                <Breadcrumbs.Item key={name} current>{name}</Breadcrumbs.Item>
              ) : (
                <Breadcrumbs.Item key={name} href="#breadcrumbs">{name}</Breadcrumbs.Item>
              ),
            )}
          </Breadcrumbs>
        ))}
      </Shot>
      <Shot name="pagination">
        {c.pages.map(({ label, count, page }) => <Pagination key={label} aria-label={label} count={count} defaultPage={page} />)}
      </Shot>
      <Shot name="sidebar"><Channels /></Shot>
    </div>
  );
}

export const Channels = ({ target }: { target?: string }) => (
  <Sidebar.Content className="sidebar-sample">
    <Sidebar.Group label={c.channels.label}>
      {c.channels.items.map(({ label, current, unread }) => (
        <Sidebar.MenuItem key={label}>
          <Sidebar.MenuButton href="#sidebar" current={current} unread={unread} data-target={label === target ? "" : undefined}>
            <Sidebar.MenuLabel>{label}</Sidebar.MenuLabel>
          </Sidebar.MenuButton>
        </Sidebar.MenuItem>
      ))}
    </Sidebar.Group>
  </Sidebar.Content>
);
