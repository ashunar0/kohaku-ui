/**
 * 差し替えの確認ページ（swap.html）の片側。?ds=kohaku か ?ds=hisui で、どちらの CSS を読むかを決める。
 * 1 つの文書には片方の CSS しか入らない。マークアップは両側とも @kohaku/react のまま
 */
import { Actions, Affix, Alert, Badge, Breadcrumbs, Button, Card, DescriptionList, Field, Fieldset, Group, HStack, Icon, IconButton, Input, Link, Spinner, Stack, Table, Tag, Textarea, Timeline, VisuallyHidden, type Emphasis, type Gap, type Size, type Tone } from "@kohaku/react"
import { StrictMode, type CSSProperties, type ReactNode } from "react"
import { createRoot } from "react-dom/client"

const ds = new URLSearchParams(location.search).get("ds") === "hisui" ? "hisui" : "kohaku"

/* テーマはどちらも data-theme（契約の 3 章）。
   地の色と文字色は、どちらもページ側の責任なので、それぞれの変数で当てる */
const themes = {
  kohaku: {
    // hisui 側と条件をそろえるため、reset と base は読まない。読むと、reset に頼った崩れが見えなくなる
    load: () => import("@kohaku/styles/components"),
    set: (dark: boolean) => document.documentElement.setAttribute("data-theme", dark ? "dark" : "light"),
    page: { background: "var(--kh-color-canvas)", color: "var(--kh-color-fg-body)" },
  },
  hisui: {
    load: async () => {
      await import("./hisui/styles/index.css")
      await import("./hisui/alert/alert.css")
      await import("./hisui/badge/badge.css")
      await import("./hisui/breadcrumb/breadcrumb.css")
      await import("./hisui/card/card.css")
      await import("./hisui/spinner/spinner.css")
      await import("./hisui/button/button.css")
      await import("./hisui/actions/actions.css")
      await import("./hisui/stack/stack.css")
      await import("./hisui/icon/icon.css")
      await import("./hisui/table/table.css")
      await import("./hisui/input/input.css")
      await import("./hisui/textarea/textarea.css")
      await import("./hisui/field/field.css")
      await import("./hisui/fieldset/fieldset.css")
    },
    set: (dark: boolean) => document.documentElement.setAttribute("data-theme", dark ? "dark" : "light"),
    page: { background: "var(--hs-color-canvas)", color: "var(--hs-color-fg)" },
  },
}[ds]

const tones: (Tone | undefined)[] = [undefined, "neutral", "accent", "success", "danger", "warning", "info"]
const emphases: (Emphasis | undefined)[] = [undefined, "solid", "subtle", "outline", "surface", "ghost", "plain"]
const sizes: (Size | undefined)[] = [undefined, "xs", "sm", "md", "lg", "xl"]
const gaps: Gap[] = ["none", "2xs", "xs", "sm", "md", "lg", "xl", "2xl"]

/* Lucide の幾何（viewBox 24 / stroke 2 / round）。Icon が <svg> を出す */
const SaveIcon = ({ size }: { size?: Size }) => (
  <Icon size={size}>
    <path d="M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z" />
    <path d="M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7" />
    <path d="M7 3v4a1 1 0 0 0 1 1h7" />
  </Icon>
)
const BellIcon = () => (
  <Icon><path d="M10.268 21a2 2 0 0 0 3.464 0" /><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" /></Icon>
)
const Cell = ({ children }: { children: ReactNode }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 4, alignItems: "flex-start" }}>{children}</div>
)
/* Stack の間隔が見えるように置く箱。どちらの CSS も当たらない */
const Box = ({ children }: { children: ReactNode }) => (
  <span style={{ padding: "2px 8px", border: "1px dashed currentColor", opacity: 0.6, fontSize: 12, fontFamily: "system-ui" }}>{children}</span>
)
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
        <Actions>
          <Button emphasis="ghost" size="sm">キャンセル</Button>
          <Button size="sm">招待リンクを発行</Button>
        </Actions>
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

      <Section title="Button — tone × emphasis">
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
                  <td key={e ?? "none"}><Button tone={t} emphasis={e} size="sm">{t ?? "既定"}</Button></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Section>

      <Section title="Button — size">
        <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
          {sizes.map((s) => (
            <Cell key={s ?? "none"}><span style={label}>{s ?? none}</span><Button size={s}>保存する</Button></Cell>
          ))}
        </div>
      </Section>

      <Section title="Button — 状態（ふだん / disabled / aria-disabled のリンク / loading）とアイコン">
        <div style={{ display: "flex", gap: 12, alignItems: "flex-end", flexWrap: "wrap" }}>
          {([undefined, "outline", "ghost"] as const).map((e) => (
            <Cell key={e ?? "none"}>
              <span style={label}>{e ?? none}</span>
              <div style={{ display: "flex", gap: 8 }}>
                <Button emphasis={e}>保存</Button>
                <Button emphasis={e} disabled>保存</Button>
                <Button emphasis={e} asChild><a href="#" aria-disabled="true" onClick={(ev) => ev.preventDefault()}>一覧へ</a></Button>
                <Button emphasis={e} loading>保存</Button>
              </div>
            </Cell>
          ))}
          <Cell>
            <span style={label}>Icon + 文字 / data-icon / indicator / loading</span>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              <Button><SaveIcon />保存する</Button>
              <Button emphasis="outline" size="sm"><SaveIcon />下書き</Button>
              <IconButton label="保存" emphasis="outline"><SaveIcon /></IconButton>
              <IconButton label="通知（未読あり）" emphasis="ghost" indicator><BellIcon /></IconButton>
              <IconButton label="保存" loading><SaveIcon /></IconButton>
              {(["xs", "sm", "md", "lg"] as const).map((s) => (
                <IconButton key={s} label={`保存 ${s}`} emphasis="outline" size={s}><SaveIcon /></IconButton>
              ))}
            </div>
          </Cell>
        </div>
      </Section>

      <Section title="Actions — align">
        <div style={{ display: "grid", gap: 8, maxWidth: 480 }}>
          {([undefined, "start", "between"] as const).map((a) => (
            <Cell key={a ?? "none"}>
              <span style={label}>align: {a ?? none}</span>
              <div style={{ width: "100%", outline: "1px dashed #8888" }}>
                <Actions align={a}>
                  <Button emphasis="ghost">キャンセル</Button>
                  <Button>保存</Button>
                </Actions>
              </div>
            </Cell>
          ))}
        </div>
      </Section>

      <Section title="Stack — direction と gap（8 段）">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
          <div>
            <span style={label}>direction: row（gap ごと）</span>
            {gaps.map((g) => (
              <div key={g} style={{ display: "flex", gap: 8, alignItems: "center", marginTop: 4 }}>
                <span style={{ ...label, width: 40 }}>{g}</span>
                <Stack direction="row" gap={g}><Box>A</Box><Box>B</Box><Box>C</Box></Stack>
              </div>
            ))}
          </div>
          <div style={{ display: "flex", gap: 16 }}>
            <div>
              <span style={label}>（なし）= 縦・md</span>
              <Stack><Box>A</Box><Box>B</Box><Box>C</Box></Stack>
            </div>
            <div>
              <span style={label}>縦・xs・align end</span>
              <Stack gap="xs" align="end"><Box>A</Box><Box>BBBB</Box><Box>C</Box></Stack>
            </div>
          </div>
        </div>
      </Section>

      <Section title="Stack — wrap・justify・align（横）">
        <div style={{ display: "grid", gap: 8, maxWidth: 320 }}>
          <span style={label}>wrap（幅 320px）</span>
          <Stack direction="row" gap="xs" wrap>{gaps.map((g) => <Box key={g}>{g}</Box>)}</Stack>
          <span style={label}>wrap なし</span>
          <Stack direction="row" gap="xs">{gaps.map((g) => <Box key={g}>{g}</Box>)}</Stack>
          <span style={label}>justify: between / align: 既定（center）</span>
          <Stack direction="row" justify="between"><Box>左</Box><Button size="sm">右</Button></Stack>
        </div>
      </Section>

      <Section title="Stack の中の文字組み（周りは 12px・行間 1.2）">
        <div data-testid="small-region" style={{ fontSize: 12, lineHeight: 1.2, fontFamily: "serif" }}>
          <Stack direction="row" gap="sm" align="start">
            <span data-testid="text-in-stack">Stack の中の素の文字は周りのまま（12px・serif）</span>
            <Badge tone="info">Badge</Badge>
            <Card.Root data-testid="card-in-stack" style={{ width: 240 }}>
              <Card.Header><Card.Title>Stack の中の Card</Card.Title></Card.Header>
              <Card.Body>起点として自分の文字組みを持つ</Card.Body>
            </Card.Root>
          </Stack>
        </div>
      </Section>

      <Section title="Icon — size と、文の中（指定なしは 1em）">
        <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
          {sizes.map((s) => (
            <Cell key={s ?? "none"}><span style={label}>{s ?? none}</span><SaveIcon size={s} /></Cell>
          ))}
          {[12, 14, 16, 20, 24].map((px) => (
            <span key={px} style={{ fontSize: px, display: "inline-flex", gap: 4, alignItems: "center" }}><SaveIcon />{px}px の文</span>
          ))}
        </div>
      </Section>

      <Section title="Alert — tone × emphasis（icon は空。絵柄は CSS が描く）">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {([undefined, "surface"] as const).map((e) => (
            <div key={e ?? "none"} style={{ display: "grid", gap: 8, alignContent: "start" }}>
              <span style={label}>emphasis: {e ?? none}</span>
              {tones.map((t) => (
                <Alert.Root key={t ?? "none"} tone={t} emphasis={e} data-testid={`alert-${t ?? "none"}-${e ?? "none"}`}>
                  <Alert.Icon />
                  <Alert.Title>{t ?? "tone なし"}</Alert.Title>
                  <Alert.Description>招待リンクは 7 日で失効します。</Alert.Description>
                </Alert.Root>
              ))}
            </div>
          ))}
        </div>
      </Section>

      <Section title="Alert — part を省く・svg を入れる・actions">
        <div style={{ display: "grid", gap: 8 }}>
          <Alert.Root tone="danger"><Alert.Title>icon なし（幅が空かない）</Alert.Title></Alert.Root>
          <Alert.Root tone="info"><Alert.Icon /><Alert.Title>title だけ</Alert.Title></Alert.Root>
          <Alert.Root tone="info"><Alert.Icon /><Alert.Description>description だけ</Alert.Description></Alert.Root>
          <Alert.Root tone="info"><Alert.Description>description だけ・icon なし</Alert.Description></Alert.Root>
          <Alert.Root tone="danger">
            <Alert.Icon />
            <Alert.Title>2 件の入力に問題があります</Alert.Title>
            <Alert.Description>
              <Alert.List><li>姓を入力してください</li><li>利用規約への同意が必要です</li></Alert.List>
            </Alert.Description>
          </Alert.Root>
          {(["p", "h2"] as const).map((El) => (
            <Alert.Root key={El} tone="info">
              <Alert.Icon />
              <El data-scope="alert" data-part="title">title を {El} に替える</El>
              <p data-scope="alert" data-part="description">description を p に替える</p>
            </Alert.Root>
          ))}
          <Alert.Root tone="success">
            <Alert.Icon><SaveIcon /></Alert.Icon>
            <Alert.Title>svg を入れた icon</Alert.Title>
            <Alert.Description>既定の絵柄の代わりに表示する。</Alert.Description>
          </Alert.Root>
          <Alert.Root tone="warning">
            <Alert.Icon />
            <Alert.Title>請求先情報が未入力です</Alert.Title>
            <Alert.Description>次回の請求までに入力してください。</Alert.Description>
            <Alert.Actions>
              <Button emphasis="outline" size="sm">あとで</Button>
              <Button size="sm">入力する</Button>
            </Alert.Actions>
          </Alert.Root>
        </div>
      </Section>

      <Section title="Spinner — size と、文字の横（飾り）">
        <div style={{ display: "flex", gap: 16, alignItems: "center", flexWrap: "wrap" }}>
          {sizes.map((s) => (
            <Cell key={s ?? "none"}><span style={label}>{s ?? none}</span><Spinner size={s} /></Cell>
          ))}
          <span style={{ display: "inline-flex", gap: 8, alignItems: "center", fontSize: 14 }}><Spinner size="sm" aria-hidden="true" />読み込み中…</span>
        </div>
      </Section>

      <Section title="VisuallyHidden — ［ ］の中に何も見えず、間も空かない">
        <p style={{ margin: 0, fontSize: 14 }}>
          ［<VisuallyHidden>読み上げにだけ出る文</VisuallyHidden>］
        </p>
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
            <Card.Footer><Button size="sm" emphasis="outline">閉じる</Button></Card.Footer>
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
              <Card.Footer><Button size="sm" emphasis="outline">詳細</Button></Card.Footer>
            </Card.Root>
          </Card.Body>
          <Card.Footer><Button size="sm" emphasis="outline">閉じる</Button></Card.Footer>
        </Card.Root>
      </Section>

      <Section title="Card — 中に置くもの（Stack で並べた Badge・footer の Actions）">
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <Card.Root>
            <Card.Header>
              <HStack gap="xs">
                <Card.Title>Pro</Card.Title>
                <Badge tone="warning">承認待ち</Badge>
              </HStack>
              <Card.Description>チームで使う</Card.Description>
            </Card.Header>
          </Card.Root>
          <Card.Root>
            <Card.Header><Card.Title>Actions align="between"</Card.Title></Card.Header>
            <Card.Footer>
              <Actions align="between">
                <Button emphasis="ghost" size="sm">キャンセル</Button>
                <Button emphasis="outline" size="sm">ログアウト</Button>
              </Actions>
            </Card.Footer>
          </Card.Root>
        </div>
      </Section>

      <Section title="Link — 文の中（大きさ・書体・太さは周りに合わせる）/ button に替える">
        <p style={{ margin: 0, fontSize: 12, lineHeight: 1.4, fontFamily: "serif" }}>交通費は<Link href="#">経費精算の規程</Link>に沿って申請してください。</p>
        <p style={{ margin: "8px 0 0", fontSize: 18, fontWeight: 700, fontFamily: "system-ui" }}>申請 <Link asChild><button type="button">EX-1042</button></Link> を承認しました。</p>
      </Section>

      <Section title="Breadcrumbs — 区切りは CSS / separator を置く（空・文字）/ 折り返し">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Breadcrumbs>
            <Breadcrumbs.Item href="#">ホーム</Breadcrumbs.Item>
            <Breadcrumbs.Item><Breadcrumbs.Link asChild><a href="#">経費申請</a></Breadcrumbs.Link></Breadcrumbs.Item>
            <Breadcrumbs.Item current>EX-1042</Breadcrumbs.Item>
          </Breadcrumbs>
          {[undefined, "/"].map((mark) => (
            <Breadcrumbs key={mark ?? "none"}>
              <Breadcrumbs.Item href="#">ホーム</Breadcrumbs.Item>
              <li data-scope="breadcrumb" data-part="separator" role="presentation" aria-hidden="true">{mark}</li>
              <Breadcrumbs.Item href="#">経費申請</Breadcrumbs.Item>
              <li data-scope="breadcrumb" data-part="separator" role="presentation" aria-hidden="true">{mark}</li>
              <Breadcrumbs.Item current>EX-1042</Breadcrumbs.Item>
            </Breadcrumbs>
          ))}
          <Breadcrumbs style={{ maxWidth: "20rem" }}>
            <Breadcrumbs.Item href="#">ホーム</Breadcrumbs.Item>
            <Breadcrumbs.Item href="#">組織の設定</Breadcrumbs.Item>
            <Breadcrumbs.Item href="#">部署とメンバー</Breadcrumbs.Item>
            <Breadcrumbs.Item current>マーケティング部の承認ルート</Breadcrumbs.Item>
          </Breadcrumbs>
        </div>
      </Section>

      <Section title="Tag — 種別あり / なし、外せる / 外せない（外すボタンの絵は CSS）/ 隣に Badge">
        <HStack gap="xs" wrap>
          <Tag type="状態" onRemove={() => {}}>承認待ち</Tag>
          <Tag onRemove={() => {}}>タクシー</Tag>
          <Tag type="期間">11/1〜11/30</Tag>
          <Tag>外せない札</Tag>
          <Badge tone="warning">承認待ち</Badge>
        </HStack>
      </Section>

      <Section title="DescriptionList — 値の折り返し / align=center（アイコンと名前の 1 行）/ Card の中">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <DescriptionList style={{ maxWidth: "28rem" }}>
            <DescriptionList.Item term="申請者" align="center"><HStack gap="xs"><SaveIcon size="xl" /><span>山田 太郎</span></HStack></DescriptionList.Item>
            <DescriptionList.Item term="部署">営業部</DescriptionList.Item>
            <DescriptionList.Item term="状態"><Badge tone="warning">承認待ち</Badge></DescriptionList.Item>
            <DescriptionList.Item term="摘要">大阪支社との打ち合わせ（往復）。新幹線の指定席と、新大阪駅から支社までのタクシー代を含む</DescriptionList.Item>
          </DescriptionList>
          <Card.Root>
            <Card.Header><Card.Title>申請内容</Card.Title></Card.Header>
            <Card.Body>
              <DescriptionList>
                <DescriptionList.Item term="申請日">2026/11/10</DescriptionList.Item>
                <DescriptionList.Item term="科目">交通費</DescriptionList.Item>
              </DescriptionList>
            </Card.Body>
          </Card.Root>
        </div>
      </Section>

      <Section title="Timeline — 4 つの状態 / 中身が 2 行（右端に Badge）">
        <div style={{ display: "flex", flexDirection: "column", gap: 24, maxWidth: "20rem" }}>
          <Timeline>
            <Timeline.Item state="done">申請（完了）</Timeline.Item>
            <Timeline.Item state="rejected">部署承認（差し戻し）</Timeline.Item>
            <Timeline.Item state="current">経理承認（承認待ち）</Timeline.Item>
            <Timeline.Item>支払（未着手）</Timeline.Item>
          </Timeline>
          <Timeline>
            <Timeline.Item state="done">
              <HStack justify="between"><span>申請</span><Badge tone="success">完了</Badge></HStack>
              <span>山田 太郎・2026/11/10</span>
            </Timeline.Item>
            <Timeline.Item state="current">
              <HStack justify="between"><span>経理承認</span><Badge tone="warning">承認待ち</Badge></HStack>
              <span>中村 ひかり</span>
            </Timeline.Item>
          </Timeline>
        </div>
      </Section>

      <Section title="Table — numeric / fit / align・選択中の行・行の見出し・合計の行">
        <Table.Root aria-label="科目別の経費">
          <Table.Header>
            <Table.Row>
              <Table.Head>科目</Table.Head>
              <Table.Head fit>申請日</Table.Head>
              <Table.Head align="center">状態</Table.Head>
              <Table.Head numeric>金額</Table.Head>
            </Table.Row>
          </Table.Header>
          <Table.Body>
            <Table.Row>
              <Table.RowHeader>交通費</Table.RowHeader>
              <Table.Cell fit>2026/11/10</Table.Cell>
              <Table.Cell align="center"><Badge tone="warning">承認待ち</Badge></Table.Cell>
              <Table.Cell numeric>¥12,800</Table.Cell>
            </Table.Row>
            <Table.Row selected>
              <Table.RowHeader>会議費（選択中）</Table.RowHeader>
              <Table.Cell fit>2026/11/09</Table.Cell>
              <Table.Cell align="center"><Badge tone="success">承認済み</Badge></Table.Cell>
              <Table.Cell numeric>¥3,240</Table.Cell>
            </Table.Row>
          </Table.Body>
          <Table.Footer>
            <Table.Row>
              <Table.RowHeader>合計</Table.RowHeader>
              <Table.Cell />
              <Table.Cell />
              <Table.Cell numeric>¥16,040</Table.Cell>
            </Table.Row>
          </Table.Footer>
        </Table.Root>
      </Section>

      <Section title="Table — 該当なしの行 / セルの中の別の表（外側の見た目が混ざらない）">
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <Table.Root>
            <Table.Header>
              <Table.Row><Table.Head>科目</Table.Head><Table.Head numeric>金額</Table.Head></Table.Row>
            </Table.Header>
            <Table.Body>
              <Table.Row empty><Table.Cell colSpan={2}>該当する申請はありません。</Table.Cell></Table.Row>
            </Table.Body>
          </Table.Root>
          <Table.Root>
            <Table.Body>
              <Table.Row>
                <Table.Cell>素の表</Table.Cell>
                <Table.Cell><table><tbody><tr><th>内側</th><td>¥100</td></tr></tbody></table></Table.Cell>
              </Table.Row>
            </Table.Body>
          </Table.Root>
        </div>
      </Section>

      <Section title="Input / Textarea — 通常・エラー・無効・読み取り専用 / 大きさ / numeric・アイコン">
        <div style={{ display: "grid", gap: 12, gridTemplateColumns: "repeat(2, minmax(0, 1fr))", alignItems: "start" }}>
          <Input aria-label="通常" placeholder="例：山田 太郎" />
          <Input aria-label="エラー" aria-invalid defaultValue="山田" />
          <Input aria-label="無効" disabled defaultValue="山田 太郎" />
          <Input aria-label="読み取り専用" readOnly defaultValue="山田 太郎" />
          <Input aria-label="sm" size="sm" defaultValue="sm" />
          <Input aria-label="lg" size="lg" defaultValue="lg" />
          <Input aria-label="金額" numeric defaultValue="12,800" />
          <Input aria-label="検索" type="search" icon={<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>} placeholder="検索" />
          <Textarea aria-label="備考" defaultValue="備考" />
          <Textarea aria-label="備考（エラー）" aria-invalid defaultValue="備考" />
        </div>
      </Section>

      <Section title="Field — 必須・エラー・無効・読み取り専用 / textarea / select / 任意">
        <div style={{ display: "grid", gap: 16, gridTemplateColumns: "repeat(2, minmax(0, 1fr))", alignItems: "start" }}>
          <Field.Root required>
            <Field.Label>氏名<Field.RequiredIndicator /></Field.Label>
            <Field.Input placeholder="例：山田 太郎" />
            <Field.HelperText>戸籍上の氏名</Field.HelperText>
          </Field.Root>
          <Field.Root required invalid>
            <Field.Label>メールアドレス<Field.RequiredIndicator /></Field.Label>
            <Field.Input defaultValue="yamada" />
            <Field.HelperText>会社のメールアドレス</Field.HelperText>
            <Field.ErrorText>メールアドレスの形式で入力してください</Field.ErrorText>
          </Field.Root>
          <Field.Root disabled><Field.Label>社員番号</Field.Label><Field.Input defaultValue="1043" /><Field.HelperText>変更できません</Field.HelperText></Field.Root>
          <Field.Root readOnly><Field.Label>部署</Field.Label><Field.Input defaultValue="営業部" /></Field.Root>
          <Field.Root><Field.Label data-optional>備考</Field.Label><Field.Textarea defaultValue="備考" /></Field.Root>
          <Field.Root invalid><Field.Label>都道府県</Field.Label><Field.Select><option>東京都</option></Field.Select><Field.ErrorText>選択してください</Field.ErrorText></Field.Root>
        </div>
      </Section>

      <Section title="Fieldset / Group / Affix — 束ねた問い / 単位 / 連結">
        <div style={{ display: "grid", gap: 16 }}>
          <Fieldset.Root invalid>
            <Fieldset.Legend data-required>生年月日</Fieldset.Legend>
            <Group>
              <Field.Root style={{ flex: "0 0 5rem" }}><Field.Input numeric aria-label="年" defaultValue="1990" /></Field.Root>
              <Affix>年</Affix>
              <Field.Root style={{ flex: "0 0 4rem" }}><Field.Input numeric aria-label="月" defaultValue="4" /></Field.Root>
              <Affix>月</Affix>
            </Group>
            <Fieldset.HelperText>西暦で入力してください</Fieldset.HelperText>
            <Fieldset.ErrorText>日を入力してください</Fieldset.ErrorText>
          </Fieldset.Root>
          <Group><Input numeric aria-label="金額" defaultValue="12,800" style={{ width: 160 }} /><Affix>円</Affix></Group>
          <Group attached size="sm"><Input aria-label="申請を検索" placeholder="申請を検索" /><Button emphasis="outline">検索</Button></Group>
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
new ResizeObserver(() => parent.postMessage({ type: "height", ds, height: document.documentElement.scrollHeight }, location.origin))
  .observe(document.documentElement)
parent.postMessage({ type: "ready" }, location.origin)
