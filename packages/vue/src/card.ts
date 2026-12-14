import CardRoot from "./CardRoot.vue"
import CardTitle from "./CardTitle.vue"
import { part } from "./part"

export const Card = {
  Root: CardRoot,
  Header: part("header", "div", "card"),
  Body: part("body", "div", "card"),
  Footer: part("footer", "div", "card"),
  Title: CardTitle,
  Description: part("description", "p", "card"),
}
