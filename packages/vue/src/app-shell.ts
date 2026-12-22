import { part } from "./part"

/** アプリの画面全体の枠（@kohaku/react と同じ）。Panel は開いている間だけ置く（v-if） */
export const AppShell = {
  Root: part("root", "div", "app-shell"),
  Sidebar: part("sidebar", "aside", "app-shell"),
  Main: part("main", "main", "app-shell"),
  Panel: part("panel", "aside", "app-shell"),
  Header: part("header", "header", "app-shell"),
  Body: part("body", "div", "app-shell"),
}
