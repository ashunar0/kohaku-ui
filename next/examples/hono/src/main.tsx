import { render } from "hono/jsx/dom";
import { applyTheme, readPage } from "../../shared/params";
import "./app.css";
import { Form } from "./form";
import { List } from "./list";
import { Open } from "./open";
import { Parts } from "./parts";
import { States } from "./states";

applyTheme();

const page = readPage();
render(
  page.page === "open" ? <Open name={page.name} />
  : page.page === "states" ? <States />
  : page.page === "screen" ? (page.name === "list" ? <List /> : <Form />)
  : <Parts />,
  document.getElementById("root")!,
);
