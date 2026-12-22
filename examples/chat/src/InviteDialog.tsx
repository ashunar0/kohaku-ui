import { Actions, Button, Combobox, Dialog, Field, Icon, IconButton, Tag, useComboboxCollection } from "@kohaku/react"
import { UserPlus } from "lucide-react"
import { useRef, useState, type FormEvent } from "react"
import { people } from "./data"

export function InviteDialog({ room, onInvite }: { room: string; onInvite: (count: number) => void }) {
  const input = useRef<HTMLInputElement>(null)
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState<string[]>([])
  const members = useComboboxCollection({ items: people, keywords: (p) => p.kana })
  const submit = (e: FormEvent) => {
    e.preventDefault()
    onInvite(value.length)
    setOpen(false)
  }
  return (
    <Dialog.Root open={open} onOpenChange={(d) => setOpen(d.open)} onExitComplete={() => setValue([])} initialFocusEl={() => input.current}>
      <Dialog.Trigger asChild>
        <IconButton className="push" emphasis="ghost" size="sm" label="メンバーを招待"><Icon asChild><UserPlus /></Icon></IconButton>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>「{room}」にメンバーを招待</Dialog.Title>
        <form onSubmit={submit}>
          <Field.Root required>
            <Combobox.Root {...members} multiple value={value} onValueChange={(d) => setValue(d.value)}>
              <Combobox.Label>メンバー<Field.RequiredIndicator /></Combobox.Label>
              <Combobox.Input ref={input} placeholder={value.length ? undefined : "氏名で検索"}>
                {value.map((v) => <Tag key={v} onRemove={() => setValue(value.filter((x) => x !== v))}>{v}</Tag>)}
              </Combobox.Input>
              <Combobox.Content>
                {members.collection.items.map((p) => (
                  <Combobox.Item key={p.value} item={p}>
                    <Combobox.ItemText>{p.label}</Combobox.ItemText>
                    <Combobox.ItemIndicator />
                  </Combobox.Item>
                ))}
              </Combobox.Content>
            </Combobox.Root>
          </Field.Root>
          <Actions className="invite-actions">
            <Button emphasis="outline" onClick={() => setOpen(false)}>キャンセル</Button>
            <Button type="submit">招待する</Button>
          </Actions>
        </form>
      </Dialog.Content>
    </Dialog.Root>
  )
}
