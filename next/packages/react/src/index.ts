// アプリは Kerf だけを読み込む。design-css のコンポーネントは、ここからそのまま公開する
export * from "@design-css/react";
// 標準の種類が違うもの。同じ名前なら、design-css のものより優先される
export { Alert } from "./alert.js";
export { Table } from "./table.js";
export { Tabs } from "./tabs.js";
