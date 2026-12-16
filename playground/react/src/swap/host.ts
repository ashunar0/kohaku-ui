/* 左右の iframe に同じテーマを同時に送る。iframe の高さは中身に合わせる */
const iframes = [...document.querySelectorAll<HTMLIFrameElement>("iframe")]
const button = document.getElementById("theme")!
let theme: "light" | "dark" = new URLSearchParams(location.search).get("theme") === "dark" ? "dark" : "light"

function apply() {
  document.body.classList.toggle("dark", theme === "dark")
  button.textContent = theme === "light" ? "dark にする" : "light にする"
  for (const f of iframes) f.contentWindow?.postMessage({ type: "theme", theme }, location.origin)
}

button.addEventListener("click", () => {
  theme = theme === "light" ? "dark" : "light"
  apply()
})

window.addEventListener("message", (e) => {
  if (e.origin !== location.origin) return
  if (e.data?.type === "ready") apply()
  if (e.data?.type === "height") {
    // 送り元（e.source）では見分けない。Safari は ResizeObserver の中から送ると、iframe と一致しない
    const f = iframes.find((f) => f.id === e.data.ds)
    if (f) f.style.height = `${e.data.height}px`
  }
})

apply()
