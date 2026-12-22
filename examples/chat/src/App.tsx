import { AppShell, Avatar, HStack, Icon, IconButton, Input, Link, Sidebar, Toaster, createToaster } from "@kohaku/react"
import { Hash, SendHorizontal, X } from "lucide-react"
import { useEffect, useRef, useState, type FormEvent } from "react"
import { InviteDialog } from "./InviteDialog"
import { channels, initialMessages, members, type Message, type Room } from "./data"

const toaster = createToaster({ placement: "bottom-end", gap: 12 })

function useHash() {
  const [hash, setHash] = useState(location.hash)
  useEffect(() => {
    const on = () => setHash(location.hash)
    addEventListener("hashchange", on)
    return () => removeEventListener("hashchange", on)
  }, [])
  return hash
}

export function App() {
  const hash = useHash()
  const id = hash.startsWith("#/rooms/") ? decodeURIComponent(hash.slice("#/rooms/".length)) : "dev"
  const room = [...channels, ...members].find((r) => r.id === id) ?? channels[2]
  return (
    <>
      <Chat key={room.id} room={room} />
      <Toaster toaster={toaster} />
    </>
  )
}

function Chat({ room }: { room: Room }) {
  const isChannel = channels.includes(room)
  const [messages, setMessages] = useState(initialMessages)
  const [threadId, setThreadId] = useState<string | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  const thread = messages.find((m) => m.id === threadId)

  const close = () => {
    setThreadId(null)
    /* 狭い幅では、右の欄を閉じるまで本文が表示されていない。表示されてから戻す */
    requestAnimationFrame(() => opener.current?.focus())
  }
  const post = (body: string) => setMessages((list) => [...list, create(body)])
  const reply = (body: string) =>
    setMessages((list) => list.map((m) => (m.id === threadId ? { ...m, replies: [...(m.replies ?? []), create(body)] } : m)))

  return (
    <AppShell.Root>
      <AppShell.Sidebar>
        <AppShell.Header><span className="title">琥珀商事</span></AppShell.Header>
        <AppShell.Body>
          <Sidebar.Content size="sm" aria-label="チャンネルとメンバー">
            <Sidebar.Group label="チャンネル">
              {channels.map((r) => <NavItem key={r.id} room={r} current={r === room} channel />)}
            </Sidebar.Group>
            <Sidebar.Group label="ダイレクトメッセージ">
              {members.map((r) => <NavItem key={r.id} room={r} current={r === room} />)}
            </Sidebar.Group>
          </Sidebar.Content>
        </AppShell.Body>
      </AppShell.Sidebar>

      <AppShell.Main>
        <AppShell.Header>
          <h1 className="title">{isChannel ? `# ${room.name}` : room.name}</h1>
          {room.topic ? <span className="topic">{room.topic}</span> : null}
          {isChannel ? <InviteDialog room={room.name} onInvite={(n) => toaster.create({ title: `${n} 人を招待しました` })} /> : null}
        </AppShell.Header>
        <Messages
          label={`${room.name}のメッセージ`}
          items={messages}
          onOpenThread={(id, el) => {
            opener.current = el
            setThreadId(id)
          }}
        />
        <Composer label={`${room.name}へのメッセージ`} onSend={post} />
      </AppShell.Main>

      {thread ? (
        <AppShell.Panel aria-label="スレッド" onKeyDown={(e) => e.key === "Escape" && !e.nativeEvent.isComposing && close()}>
          <AppShell.Header>
            <h2 className="title">スレッド</h2>
            <IconButton className="push" emphasis="ghost" size="sm" label="スレッドを閉じる" autoFocus onClick={close}>
              <Icon asChild><X /></Icon>
            </IconButton>
          </AppShell.Header>
          <Messages key={thread.id} label="スレッドのメッセージ" items={[{ ...thread, replies: undefined }, ...(thread.replies ?? [])]} />
          <Composer key={`${thread.id}-composer`} label="スレッドへの返信" onSend={reply} />
        </AppShell.Panel>
      ) : null}
    </AppShell.Root>
  )
}

function NavItem({ room, current, channel }: { room: Room; current: boolean; channel?: boolean }) {
  return (
    <Sidebar.MenuItem>
      <Sidebar.MenuButton href={`#/rooms/${room.id}`} current={current} unread={room.unread && !current}>
        {channel ? <Icon asChild><Hash /></Icon> : <Avatar name={room.name} className="nav-avatar" />}
        <Sidebar.MenuLabel>{room.name}</Sidebar.MenuLabel>
      </Sidebar.MenuButton>
    </Sidebar.MenuItem>
  )
}

function Messages({ label, items, onOpenThread }: { label: string; items: Message[]; onOpenThread?: (id: string, el: HTMLElement) => void }) {
  const box = useRef<HTMLDivElement>(null)
  /* 開いたときと投稿したときは、いちばん新しいメッセージを表示する */
  useEffect(() => {
    if (box.current) box.current.scrollTop = box.current.scrollHeight
  }, [items.length])
  return (
    <AppShell.Body ref={box} role="log" aria-label={label} tabIndex={0}>
      <ul className="messages">
        {items.map((m) => (
          <li key={m.id} className="message">
            <Avatar name={m.author} />
            <div>
              <HStack gap="xs" align="baseline"><strong>{m.author}</strong><time>{m.at}</time></HStack>
              <p>{m.body}</p>
              {m.replies?.length && onOpenThread ? (
                <Link asChild>
                  <button type="button" onClick={(e) => onOpenThread(m.id, e.currentTarget)}>{m.replies.length} 件の返信</button>
                </Link>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </AppShell.Body>
  )
}

function Composer({ label, onSend }: { label: string; onSend: (body: string) => void }) {
  const [body, setBody] = useState("")
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!body.trim()) return
    onSend(body.trim())
    setBody("")
  }
  return (
    <form className="composer" onSubmit={submit}>
      <Input aria-label={label} placeholder="メッセージを入力" value={body} onChange={(e) => setBody(e.currentTarget.value)} />
      <IconButton type="submit" label="送信"><Icon asChild><SendHorizontal /></Icon></IconButton>
    </form>
  )
}

function create(body: string): Message {
  const now = new Date()
  return { id: crypto.randomUUID(), author: "あさひ", at: `${now.getHours()}:${String(now.getMinutes()).padStart(2, "0")}`, body }
}
