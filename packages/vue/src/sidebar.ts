import { part } from "./part"
import SidebarContent from "./SidebarContent.vue"
import SidebarGroup from "./SidebarGroup.vue"
import SidebarMenuButton from "./SidebarMenuButton.vue"

/** サイドバーに置くメニュー（@kohaku/react と同じ）。列の幅やスクロールは AppShell が持つ */
export const Sidebar = {
  Content: SidebarContent,
  Group: SidebarGroup,
  MenuItem: part("menu-item", "li", "sidebar"),
  MenuButton: SidebarMenuButton,
  /** 項目の名前。長いときに「…」で省略する */
  MenuLabel: part("menu-label", "span", "sidebar"),
}
