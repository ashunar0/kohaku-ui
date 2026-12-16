import AlertVue from "./Alert.vue"
import AlertRoot from "./AlertRoot.vue"
import { part } from "./part"

export const Alert = Object.assign(AlertVue, {
  Root: AlertRoot,
  // 空なら tone ごとの絵柄を CSS が描く。svg を入れるとそちらを表示する
  Icon: part("icon", "span", "alert"),
  Title: part("title", "div", "alert"),
  Description: part("description", "div", "alert"),
  // Description の中に置く箇条書き。中は <li> をそのまま書く。点は付けない
  List: part("list", "ul", "alert"),
  Actions: part("actions", "div", "alert"),
})
