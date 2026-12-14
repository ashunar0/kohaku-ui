/**
 * 差し替えの確認ページ（swap.html）の片側。?ds=kohaku か ?ds=hisui で、どちらの CSS を読むかを決める。
 * 1 つの文書には片方の CSS しか入らない。マークアップは両側とも @kohaku/react のまま
 */
import { Actions, Badge, Button, Card, type Emphasis, type Size, type Tone } from "@kohaku/react"
import { StrictMode, type CSSProperties, type ReactNode } from "react"
import { createRoot } from "react-dom/client"

const ds = new URLSearchParams(location.search).get("ds") === "hisui" ? "hisui" : "kohaku"

/* テーマの切り替え方がデザインシステムごとに違うので、ここで両方に合わせる。
   地の色と文字色は、どちらもページ側の責任なので、それぞれの変数で当てる */
const themes = {
  kohaku: {
    load: () => import("@kohaku/styles"),
    set: (dark: boolean) => document.documentElement.setAttribute("data-theme", dark ? "dark" : "light"),
    page: { background: "var(--kh-color-canvas)", color: "var(--kh-color-fg-body)" },
  },
  hisui: {
    load: async () => {
      await import("./hisui/index.css")
      await import("./hisui/components/badge.css")
      await import("./hisui/components/card.css")
    },
    set: (dark: boolean) => document.documentElement.classList.toggle("dark", dark),
    page: { background: "var(--hs-color-canvas)", color: "var(--hs-color-fg)" },
  },
}[ds]

const tones: (Tone | undefined)[] = [undefined, "neutral", "accent", "success", "danger", "warning", "info"]
const emphases: (Emphasis | undefined)[] = [undefined, "solid", "subtle", "outline", "surface", "plain"]
const sizes: (Size | undefined)[] = [undefined, "xs", "sm", "md", "lg"]
const cardEmphases: (Emphasis | undefined)[] = [undefined, "outline", "subtle"]
const cardStates = [
  { name: "flat" },
  { name: "elevated", elevated: true },
  { name: "divided", divided: true },
  { name: "elevated + divided", elevated: true, divided: true },
]

/* ラベルや見出しはどちらの CSS にも頼らない。data-scope を付けないので、どちらの部品の CSS も当たらない */
const label: CSSProperties = { fontSize: 11, opacity: 0.6, fontFamily: "ui-monospace, monospace", whiteSpace: "nowrap" }
const h2: CSSProperties = { fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", opacity: 0.6, margin: "32px 0 12px", fontFamily: "system-ui" }
const none = "（なし）"

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <h2 style={h2}>{title}</h2>
      {children}
    </>
  )
}

function SampleCard(props: { emphasis?: Emphasis; size?: Size; elevated?: boolean; divided?: boolean; name: string }) {
  const { name, ...rest } = props
  return (
    <Card.Root {...rest} data-testid={name}>
      <Card.Header>
        <Card.Title>{name}</Card.Title>
        <Card.Description>招待リンクは 7 日で失効します。</Card.Description>
      </Card.Header>
      <Card.Body>メンバーは 12 人です。</Card.Body>
      <Card.Footer>
        <Button variant="outline" size="sm">招待リンクを発行</Button>
      </Card.Footer>
    </Card.Root>
  )
}

function Page() {
  return (
    <div style={{ padding: "8px 16px 48px" }}>
      <Section title="Badge — tone × emphasis">
        <table style={{ borderCollapse: "separate", borderSpacing: "8px 8px" }}>
          <thead>
            <tr>
              <th />
              {emphases.map((e) => <th key={e ?? "none"} style={{ ...label, textAlign: "left" }}>{e ?? none}</th>)}
            </tr>
          </thead>
          <tbody>
            {tones.map((t) => (
              <tr key={t ?? "none"}>
                <th style={{ ...label, textAlign: "left" }}>{t ?? none}</th>
                {emphases.map((e) => (
                  <td key={e ?? "none"}><Badge tone={t} emphasis={e}>{t ?? "既定"}</Badge></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section title="Badge — size">
        {([undefined, "accent"] as const).map((t) => (
          <div key={t ?? "none"} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
            {sizes.map((s) => (
              <span key={s ?? "none"} style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
                <span style={label}>{s ?? none}</span>
                <Badge tone={t} size={s}>承認待ち</Badge>
              </span>
            ))}
          </div>
        ))}
      </Section>

      <Section title="Card — emphasis × elevated / divided">
        {cardEmphases.map((e) => (
          <div key={e ?? "none"} style={{ marginBottom: 16 }}>
            <div style={label}>emphasis: {e ?? none}</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 4 }}>
              {cardStates.map(({ name, ...s }) => <SampleCard key={name} name={name} emphasis={e} {...s} />)}
            </div>
          </div>
        ))}
      </Section>

      <Section title="Card — size">
        <div style={{ display: "grid", gap: 12 }}>
          {sizes.filter((s) => s !== "xs").map((s) => <SampleCard key={s ?? "none"} name={`size: ${s ?? none}`} size={s} divided />)}
        </div>
      </Section>

      <Section title="Card — title を h2 に替える">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Card.Root>
            <Card.Header>
              <Card.Title>h3（既定）</Card.Title>
              <Card.Description>見出しのレベルだけが違う。</Card.Description>
            </Card.Header>
          </Card.Root>
          <Card.Root>
            <Card.Header>
              <Card.Title asChild><h2>h2（asChild）</h2></Card.Title>
              <Card.Description>見出しのレベルだけが違う。</Card.Description>
            </Card.Header>
          </Card.Root>
        </div>
      </Section>

      <Section title="Card — 部分を省く（header だけ / body だけ / header + footer）">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          <Card.Root>
            <Card.Header><Card.Title>header だけ</Card.Title></Card.Header>
          </Card.Root>
          <Card.Root>
            <Card.Body>body だけ</Card.Body>
          </Card.Root>
          <Card.Root divided>
            <Card.Header><Card.Title>header + footer</Card.Title></Card.Header>
            <Card.Footer><Button size="sm" variant="outline">閉じる</Button></Card.Footer>
          </Card.Root>
        </div>
      </Section>

      <Section title="Card — 入れ子（外は lg・subtle・divided、中は既定）">
        <Card.Root size="lg" emphasis="subtle" divided>
          <Card.Header>
            <Card.Title>経費の内訳</Card.Title>
            <Card.Description>外側の状態が中に漏れないか。</Card.Description>
          </Card.Header>
          <Card.Body>
            <Card.Root>
              <Card.Header>
                <Card.Title>交通費</Card.Title>
                <Card.Description>中側は既定（emphasis・size・divided なし）。</Card.Description>
              </Card.Header>
              <Card.Body>¥12,800</Card.Body>
              <Card.Footer><Button size="sm" variant="outline">詳細</Button></Card.Footer>
            </Card.Root>
          </Card.Body>
          <Card.Footer><Button size="sm" variant="outline">閉じる</Button></Card.Footer>
        </Card.Root>
      </Section>

      <Section title="Card — 中に置くもの（Badge・footer の Actions）">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Card.Root>
            <Card.Header>
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <Card.Title>Pro</Card.Title>
                <Badge tone="warning">承認待ち</Badge>
              </div>
              <Card.Description>チームで使う</Card.Description>
            </Card.Header>
          </Card.Root>
          <Card.Root>
            <Card.Header><Card.Title>Actions align="between"</Card.Title></Card.Header>
            <Card.Footer>
              <Actions align="between">
                <Button variant="ghost" size="sm">キャンセル</Button>
                <Button variant="outline" size="sm">ログアウト</Button>
              </Actions>
            </Card.Footer>
          </Card.Root>
        </div>
      </Section>
    </div>
  )
}

/* テーマはホスト（swap.html）から受け取る。高さはホストに伝えて iframe を伸ばす */
window.addEventListener("message", (e) => {
  if (e.origin !== location.origin || e.data?.type !== "theme") return
  themes.set(e.data.theme === "dark")
})

await themes.load()
Object.assign(document.body.style, { margin: "0", ...themes.page })
createRoot(document.getElementById("root")!).render(<StrictMode><Page /></StrictMode>)
new ResizeObserver(() => parent.postMessage({ type: "height", height: document.documentElement.scrollHeight }, location.origin))
  .observe(document.documentElement)
parent.postMessage({ type: "ready" }, location.origin)
