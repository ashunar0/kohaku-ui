import { AppShell, Avatar, Breadcrumbs, IconButton, Input, Sidebar } from "@kohaku-next/hono";
import type { Child } from "hono/jsx";
import { app, screens, text, type ScreenName } from "../../shared/content";
import { Glyph } from "./glyph";

/** アプリの枠。サイドバー・パンくず・検索 */
export function Shell({ name, crumbs, children }: { name: ScreenName; crumbs: string[]; children: Child }) {
  return (
    <AppShell.Root class="app" data-screen={name} data-title={screens[name]}>
      <AppShell.Sidebar class="app-sidebar">
        <AppShell.Header class="app-brand"><Glyph name="receipt" />{app.name}</AppShell.Header>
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
        <div class="app-me">
          <Avatar name={app.user} />
          <span><strong>{app.user}</strong><span class="muted">{app.role}</span></span>
        </div>
      </AppShell.Sidebar>
      <AppShell.Main class="app-main">
        <AppShell.Header class="app-header">
          <Breadcrumbs>
            {crumbs.map((label, index) =>
              index === crumbs.length - 1 ? (
                <Breadcrumbs.Item key={label} current>{label}</Breadcrumbs.Item>
              ) : (
                <Breadcrumbs.Item key={label} href="#nav">{label}</Breadcrumbs.Item>
              ),
            )}
          </Breadcrumbs>
          <div class="app-tools">
            <div class="app-search">
              <Input type="search" size="sm" icon={<Glyph name="search" />} placeholder={text.searchPlaceholder} aria-label={app.search} />
            </div>
            <IconButton size="sm" label={app.notifications}><Glyph name="bell" /></IconButton>
            <IconButton size="sm" label={app.help}><Glyph name="help" /></IconButton>
          </div>
        </AppShell.Header>
        <AppShell.Body class="app-body">{children}</AppShell.Body>
      </AppShell.Main>
    </AppShell.Root>
  );
}
