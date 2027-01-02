import { Actions, Badge, Button, Card, Checkbox, IconButton, Input, Link, Menu, Pagination, Table, VisuallyHidden } from "@kerf-ui/react";
import { useState } from "react";
import { app, expenses, list } from "../../shared/content";
import { Glyph } from "./glyph";
import { PlainDates, PlainPicker } from "./pickers";
import { Shell } from "./shell";

export function List() {
  const [selected, setSelected] = useState<string[]>([...list.selected]);
  const all = selected.length === expenses.length;
  return (
    <Shell name="list" crumbs={[app.home, list.title]}>
      <header className="page-head">
        <h1>{list.title}</h1>
        <Actions>
          <Button variant="outline"><Glyph name="download" />{list.actions.csv}</Button>
          <Button variant="outline">{list.actions.import}</Button>
          <Button>{list.actions.create}</Button>
        </Actions>
      </header>
      <div className="stats">
        {list.stats.map(({ label, value }) => (
          <Card.Root key={label}>
            <Card.Body>
              <p className="plain muted">{label}</p>
              <p className="stat-value">{value}</p>
            </Card.Body>
          </Card.Root>
        ))}
      </div>
      <div className="list">
        <div className="filters">
          <Input icon={<Glyph name="search" />} placeholder={list.search.placeholder} aria-label={list.search.label} />
          <div className="filter-select"><PlainPicker ariaLabel={list.statusLabel} items={list.status} value="all" /></div>
          <div className="filter-select"><PlainPicker ariaLabel={list.deptLabel} items={list.dept} value="all" /></div>
          <div className="filter-period"><PlainDates range value={list.period.value} ariaLabel={list.period.label} /></div>
        </div>
        {selected.length > 0 && (
          <div className="bulk">
            <span>{list.selectedCount(selected.length)}</span>
            <Actions align="start">
              <Button size="sm">{list.approve}</Button>
              <Button size="sm" variant="outline" onClick={() => setSelected([])}>{list.clear}</Button>
            </Actions>
          </div>
        )}
        <Table.Root variant="outline">
          <Table.Header>
            <Table.Row>
              <Table.Head fit>
                <Checkbox
                  aria-label={list.selectAll}
                  checked={all}
                  indeterminate={selected.length > 0 && !all}
                  onChange={(event) => setSelected(event.currentTarget.checked ? expenses.map((row) => row.id) : [])}
                />
              </Table.Head>
              <Table.Head fit>{list.columns.id}</Table.Head>
              <Table.Head fit>{list.columns.date}</Table.Head>
              <Table.Head>{list.columns.applicant}</Table.Head>
              <Table.Head>{list.columns.dept}</Table.Head>
              <Table.Head>{list.columns.category}</Table.Head>
              <Table.Head numeric>{list.columns.amount}</Table.Head>
              <Table.Head fit>{list.columns.status}</Table.Head>
              <Table.Head fit><VisuallyHidden>{list.columns.menu}</VisuallyHidden></Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            {expenses.map((row) => (
              <Table.Row key={row.id} selected={selected.includes(row.id)}>
                <Table.Cell fit>
                  <Checkbox
                    aria-label={list.selectRow(row.id)}
                    checked={selected.includes(row.id)}
                    onChange={(event) =>
                      setSelected(event.currentTarget.checked ? [...selected, row.id] : selected.filter((id) => id !== row.id))
                    }
                  />
                </Table.Cell>
                <Table.Cell fit><Link href="#detail" className="tabular">{row.id}</Link></Table.Cell>
                <Table.Cell fit>{row.date}</Table.Cell>
                <Table.Cell>{row.applicant}</Table.Cell>
                <Table.Cell>{row.dept}</Table.Cell>
                <Table.Cell>{row.category}</Table.Cell>
                <Table.Cell numeric>{row.amount}</Table.Cell>
                <Table.Cell fit><Badge tone={row.status.tone}>{row.status.label}</Badge></Table.Cell>
                <Table.Cell fit>
                  <Menu.Root positioning={{ placement: "bottom-end" }}>
                    <Menu.Trigger asChild>
                      <IconButton size="sm" label={list.rowMenu(row.id)}><Glyph name="more" /></IconButton>
                    </Menu.Trigger>
                    <Menu.Content>
                      <Menu.Item value="view">{list.menu.view}</Menu.Item>
                      <Menu.Separator />
                      <Menu.Item value="approve">{list.menu.approve}</Menu.Item>
                      <Menu.Item value="reject">{list.menu.reject}</Menu.Item>
                    </Menu.Content>
                  </Menu.Root>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Root>
        <div className="list-foot">
          <p className="plain muted tabular">{list.count}</p>
          <Pagination.Root aria-label={list.pagination} count={list.total} pageSize={list.perPage} />
        </div>
      </div>
    </Shell>
  );
}
