import AlertVue from "./Alert.vue"
import AlertRoot from "./AlertRoot.vue"
import { part } from "./part"

export const Alert = Object.assign(AlertVue, {
  Root: AlertRoot,
  // 空なら tone ごとの絵柄を CSS が描く。svg を入れるとそちらを表示する
  Icon: part("icon", "span", "alert"),
  Title: part("title", "div", "alert"),
  // 中に箇条書き（ul）も置ける
  Description: part("description", "div", "alert"),
  Actions: part("actions", "div", "alert"),
})
