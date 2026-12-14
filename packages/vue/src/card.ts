import CardRoot from "./CardRoot.vue"
import { part } from "./part"

export const Card = {
  Root: CardRoot,
  Header: part("header", "div", "card"),
  Body: part("body", "div", "card"),
  Footer: part("footer", "div", "card"),
  Title: part("title", "h3", "card"),
  Description: part("description", "p", "card"),
}
