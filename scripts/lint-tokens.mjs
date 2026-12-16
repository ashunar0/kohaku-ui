/* component CSS に生の色が直書きされていないかを見る。コメント内は除外。
   あわせて、ハイコントラスト表示（forced-colors）で色が抜けないように 2 つを見る。
   - component CSS が L1（--kh-blue-7 など）を直接使っていない。L1 はシステムの色に替わらない
   - tokens.css の L2 の色が、forced-colors の中でも決めてある */
import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"

const DIR = "packages/styles/src/components"
const L1 = /var\(--kh-(?:blue|gray|mono|red|yellow|green)-\d+/g
const RE = /(oklch\(|oklab\(|rgba?\(|hsla?\(|#[0-9a-fA-F]{3,8}\b)/g
let bad = 0

for (const f of readdirSync(DIR).filter((f) => f.endsWith(".css"))) {
  const src = readFileSync(join(DIR, f), "utf8")
  // ブロックコメントを同じ長さの空白に置き換えて行番号を保つ
  const stripped = src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "))
  stripped.split("\n").forEach((line, i) => {
    for (const m of line.matchAll(RE)) {
      console.error(`✗ ${DIR}/${f}:${i + 1}  ${m[0]}  ← トークンを使ってください`)
      bad++
    }
    for (const m of line.matchAll(L1)) {
      console.error(`✗ ${DIR}/${f}:${i + 1}  ${m[0]})  ← L2 のトークンを使ってください`)
      bad++
    }
  })
}

const tokens = readFileSync("packages/styles/src/tokens.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "")
const [normal, forced = ""] = tokens.split("@media (forced-colors: active)")
const names = (css) => new Set([...css.matchAll(/(--kh-(?:color|shadow)-[\w-]+)\s*:/g)].map((m) => m[1]))
const forcedNames = names(forced)
for (const n of names(normal)) {
  if (forcedNames.has(n)) continue
  console.error(`✗ tokens.css  ${n}  ← @media (forced-colors: active) の中でも、システムの色を決めてください`)
  bad++
}

if (bad) {
  console.error(`\n${bad} 件。色は src/tokens.css に定義し、component からは var() で参照します。`)
  process.exit(1)
}
console.log("✓ component CSS に生の色なし。ハイコントラスト表示の色の抜けもなし")
