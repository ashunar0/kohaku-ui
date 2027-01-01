// 表示する画面とテーマは URL で指定する。例: ?page=open&name=dialog&theme=dark
import { overlays, screens, type OverlayName, type ScreenName } from "./content";

const params = new URLSearchParams(location.search);

export type Page =
  | { page: "parts" }
  | { page: "states" }
  | { page: "open"; name: OverlayName }
  | { page: "screen"; name: ScreenName };

export function readPage(): Page {
  const page = params.get("page");
  const name = params.get("name") ?? "";
  if (page === "states") return { page };
  if (page === "open" && Object.hasOwn(overlays, name)) return { page, name: name as OverlayName };
  if (page === "screen" && Object.hasOwn(screens, name)) return { page, name: name as ScreenName };
  return { page: "parts" };
}

export function applyTheme() {
  document.documentElement.dataset.theme = params.get("theme") === "dark" ? "dark" : "light";
}
