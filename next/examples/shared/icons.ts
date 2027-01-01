// アイコンの図形。どれも Lucide と同じ形（viewBox 24・線の太さ 2）。
// React と Hono JSX のどちらでも描けるように、要素ではなくデータで持つ。
type Shape = ["path", { d: string }] | ["circle", { cx: number; cy: number; r: number }];
const path = (...ds: string[]): Shape[] => ds.map((d) => ["path", { d }]);
const circle = (cx: number, cy: number, r: number): Shape => ["circle", { cx, cy, r }];

export const shapes = {
  plus: path("M5 12h14", "M12 5v14"),
  search: [circle(11, 11, 8), ...path("m21 21-4.3-4.3")],
  more: [circle(12, 12, 1), circle(19, 12, 1), circle(5, 12, 1)],
  download: path("M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", "m7 10 5 5 5-5", "M12 15V3"),
  bell: path(
    "M10.268 21a2 2 0 0 0 3.464 0",
    "M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326",
  ),
  help: [circle(12, 12, 10), ...path("M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", "M12 17h.01")],
  receipt: path(
    "M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",
    "M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",
    "M12 17.5v-11",
  ),
  users: [
    ...path("M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"),
    circle(9, 7, 4),
    ...path("M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"),
  ],
  book: path("M12 7v14", "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"),
  chart: path("M3 3v16a2 2 0 0 0 2 2h16", "M18 17V9", "M13 17V5", "M8 17v-3"),
  settings: [...path("M20 7h-9", "M14 17H5"), circle(17, 17, 3), circle(7, 7, 3)],
} satisfies Record<string, Shape[]>;
export type IconName = keyof typeof shapes;
