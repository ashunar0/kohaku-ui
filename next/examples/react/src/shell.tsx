import { AppShell, Avatar, Breadcrumbs, IconButton, Input, Sidebar } from "@kohaku-next/react";
import type { ReactNode } from "react";
import { app, screens, text, type ScreenName } from "../../shared/content";
import { Glyph } from "./glyph";

/** アプリの枠。サイドバー・パンくず・検索 */
export function Shell({ name, crumbs, children }: { name: ScreenName; crumbs: string[]; children: ReactNode }) {
  return (
    <AppShell.Root className="app" data-screen={name} data-title={screens[name]}>
      <AppShell.Sidebar className="app-sidebar">
        <AppShell.Header className="app-brand"><Glyph name="receipt" />{app.name}</AppShell.Header>
        <AppShell.Body>
          <Sidebar.Content>
            <Sidebar.Group>
              {app.nav.map(({ label, icon, current }) => (
                <Sidebar.MenuItem key={label}>
                  <Sidebar.MenuButton href="#nav" current={current}><Glyph name={icon} />{label}</Sidebar.MenuButton>
                </Sidebar.MenuItem>
              ))}
            </Sidebar.Group>
          </Sidebar.Content>
        </AppShell.Body>
        <div className="app-me">
          <Avatar name={app.user} />
          <span><strong>{app.user}</strong><span className="muted">{app.role}</span></span>
        </div>
      </AppShell.Sidebar>
      <AppShell.Main className="app-main">
        <AppShell.Header className="app-header">
          <Breadcrumbs>
            {crumbs.map((label, index) =>
              index === crumbs.length - 1 ? (
                <Breadcrumbs.Item key={label} current>{label}</Breadcrumbs.Item>
              ) : (
                <Breadcrumbs.Item key={label} href="#nav">{label}</Breadcrumbs.Item>
              ),
            )}
          </Breadcrumbs>
          <div className="app-tools">
            <div className="app-search">
              <Input type="search" size="sm" icon={<Glyph name="search" />} placeholder={text.searchPlaceholder} aria-label={app.search} />
            </div>
            <IconButton size="sm" label={app.notifications}><Glyph name="bell" /></IconButton>
            <IconButton size="sm" label={app.help}><Glyph name="help" /></IconButton>
          </div>
        </AppShell.Header>
        <AppShell.Body className="app-body">{children}</AppShell.Body>
      </AppShell.Main>
    </AppShell.Root>
  );
}
