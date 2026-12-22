import { useRef, useState, type FormEvent } from "react"
import {
  Actions,
  Affix,
  Alert,
  Button,
  Combobox,
  DatePicker,
  Field,
  FileUpload,
  Group,
  Link,
  RadioGroup,
  Select,
  VStack,
  createListCollection,
  useComboboxCollection,
} from "@kohaku/react"
import type { DateValue } from "@ark-ui/react"
import { toaster } from "./App"

/* 経費の新しい申請（#/new）。日付・金額・区分・領収書を 1 つのフォームで組んで、
   kohaku の部品を混ぜたときの穴を探すための画面 */

const categories = createListCollection({
  items: ["交通費", "宿泊費", "接待交際費", "書籍", "備品", "ソフトウェア", "研修費", "通信費"]
    .map((c) => ({ label: c, value: c })),
})

/* よみがなでも探せるようにする。表示はしない */
const approvers = [
  { label: "田中 彩（コーポレート）", kana: "たなか あや" },
  { label: "高橋 健（開発部）", kana: "たかはし けん" },
  { label: "中村 ひかり（営業部）", kana: "なかむら ひかり" },
  { label: "小林 誠（開発部）", kana: "こばやし まこと" },
  { label: "加藤 由美（人事部）", kana: "かとう ゆみ" },
  { label: "吉田 拓也（営業部）", kana: "よしだ たくや" },
  { label: "山田 花子（コーポレート）", kana: "やまだ はなこ" },
  { label: "佐々木 亮（開発部）", kana: "ささき りょう" },
  { label: "松本 さくら（営業部）", kana: "まつもと さくら" },
  { label: "井上 直樹（情報システム部）", kana: "いのうえ なおき" },
].map((a) => ({ ...a, value: a.label }))

const order = ["date", "category", "amount", "payee", "purpose"]

/** Field の id は入力欄に付く。Select は隠れた <select> に付くので、見えている表示欄に移る */
function focusField(id: string) {
  const el = document.getElementById(id)
  const trigger = el?.closest('[data-scope="select"][data-part="root"]')?.querySelector<HTMLElement>('[data-part="trigger"]')
  ;(trigger ?? el)?.focus()
}

export function NewExpensePage() {
  const approver = useComboboxCollection({ items: approvers, keywords: (a) => a.kana })
  const [date, setDate] = useState<DateValue[]>([])
  const [amount, setAmount] = useState("")
  const [payee, setPayee] = useState("")
  const [purpose, setPurpose] = useState("")
  const [category, setCategory] = useState<string[]>([])
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [busy, setBusy] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    const next: Record<string, string> = {}
    if (!date.length) next.date = "利用日を入力してください。"
    if (!category.length) next.category = "科目を選択してください。"
    if (!amount.trim()) next.amount = "金額を入力してください。"
    if (!payee.trim()) next.payee = "支払先を入力してください。"
    if (!purpose.trim()) next.purpose = "摘要を入力してください。"
    setErrors(next)
    if (Object.keys(next).length) {
      // エラーのまとめに移る。どこを直せばいいかを先に伝える（会員登録と同じ。デジタル庁の方針）
      requestAnimationFrame(() => summary.current?.focus())
      return
    }
    setBusy(true)
    setTimeout(() => {
      setBusy(false)
      toaster.success({ title: "申請しました" })
    }, 800)
  }

  const summary = useRef<HTMLDivElement>(null)
  // 並びは画面の上から。まとめのリンクもこの順に出す
  const listed = order.filter((id) => errors[id])

  return (
    <VStack gap="md" className="page new-expense">
      <header className="page-head">
        <h1>新規申請</h1>
      </header>

      <form noValidate onSubmit={submit} className="new-expense-form">
        <VStack gap="lg">
          {listed.length > 0 && (
            <Alert.Root tone="danger" ref={summary} tabIndex={-1}>
              <Alert.Icon />
              <Alert.Title>{listed.length} 件の入力に問題があります</Alert.Title>
              <Alert.Description>
                <Alert.List>
                  {listed.map((id) => (
                    <li key={id}>
                      <Link href={`#${id}`} onClick={(ev) => { ev.preventDefault(); focusField(id) }}>
                        {errors[id]}
                      </Link>
                    </li>
                  ))}
                </Alert.List>
              </Alert.Description>
            </Alert.Root>
          )}

          <Field.Root required invalid={!!errors.date} id="date">
            <DatePicker label={<>利用日<Field.RequiredIndicator /></>} value={date} onValueChange={(d) => setDate(d.value)} />
            <Field.ErrorText>{errors.date}</Field.ErrorText>
          </Field.Root>

          {/* Select は Ark の Field と連携する（required / invalid / ラベルの紐付けを Field から受け取る） */}
          <Field.Root required invalid={!!errors.category} id="category">
            <Select.Root collection={categories} value={category} onValueChange={(d) => setCategory(d.value)}>
              <Select.Label>科目<Field.RequiredIndicator /></Select.Label>
              <Select.Trigger>
                <Select.ValueText placeholder="選択してください" />
                <Select.Indicator />
              </Select.Trigger>
              <Select.Content>
                {categories.items.map((c) => (
                  <Select.Item key={c.value} item={c}>
                    <Select.ItemText>{c.label}</Select.ItemText>
                    <Select.ItemIndicator />
                  </Select.Item>
                ))}
              </Select.Content>
              <Select.HiddenSelect />
            </Select.Root>
            <Field.ErrorText>{errors.category}</Field.ErrorText>
          </Field.Root>

          <Field.Root required invalid={!!errors.amount} id="amount">
            <Field.Label>金額<Field.RequiredIndicator /></Field.Label>
            <Group>
              <Field.Input numeric value={amount} onChange={(e) => setAmount(e.currentTarget.value)} style={{ width: "12rem" }} />
              <Affix>円</Affix>
            </Group>
            <Field.ErrorText>{errors.amount}</Field.ErrorText>
          </Field.Root>

          <Field.Root required invalid={!!errors.payee} id="payee">
            <Field.Label>支払先<Field.RequiredIndicator /></Field.Label>
            <Field.Input value={payee} onChange={(e) => setPayee(e.currentTarget.value)} />
            <Field.ErrorText>{errors.payee}</Field.ErrorText>
          </Field.Root>

          <Field.Root required invalid={!!errors.purpose} id="purpose">
            <Field.Label>摘要<Field.RequiredIndicator /></Field.Label>
            <Field.Textarea rows={3} value={purpose} onChange={(e) => setPurpose(e.currentTarget.value)} />
            <Field.ErrorText>{errors.purpose}</Field.ErrorText>
          </Field.Root>

          <RadioGroup label="支払方法" defaultValue="self">
            <RadioGroup.Item value="self">立替払い</RadioGroup.Item>
            <RadioGroup.Item value="card">法人カード</RadioGroup.Item>
          </RadioGroup>

          <FileUpload label="領収書" accept="image/*,application/pdf" maxFiles={5} maxFileSize={10 * 1024 * 1024} />

          <Combobox.Root {...approver}>
            <Combobox.Label data-optional>承認者</Combobox.Label>
            <Combobox.Input placeholder="氏名・部署で検索" />
            <Combobox.Content>
              {approver.collection.items.map((a) => (
                <Combobox.Item key={a.value} item={a}>
                  <Combobox.ItemText>{a.label}</Combobox.ItemText>
                  <Combobox.ItemIndicator />
                </Combobox.Item>
              ))}
            </Combobox.Content>
          </Combobox.Root>

          <Actions align="start">
            <Button type="submit" loading={busy}>申請する</Button>
            <Button type="button" emphasis="outline" onClick={() => toaster.create({ title: "下書きを保存しました" })}>
              下書きを保存
            </Button>
          </Actions>
        </VStack>
      </form>
    </VStack>
  )
}
