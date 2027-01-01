import { createRoot } from "react-dom/client";
import { applyTheme, readPage } from "../../shared/params";
import "./app.css";
import { Form } from "./form";
import { List } from "./list";
import { Open } from "./open";
import { Parts } from "./parts";
import { States } from "./states";

applyTheme();

const page = readPage();
createRoot(document.getElementById("root")!).render(
  page.page === "open" ? <Open name={page.name} />
  : page.page === "states" ? <States />
  : page.page === "screen" ? (page.name === "list" ? <List /> : <Form />)
  : <Parts />,
);
