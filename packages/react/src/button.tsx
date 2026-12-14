import { Children, cloneElement, isValidElement, type ComponentPropsWithoutRef, type ReactElement } from "react"
import type { Emphasis, Size, Tone } from "./types"

/**
 * docs/contract.md の Button。tone / emphasis / size を属性に出すだけで、見た目は button.css が持つ。
 * 既定（何も指定しない）は主な操作のボタン。
 */
export type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  tone?: Tone
  emphasis?: Emphasis
  size?: Size
  /**
   * 処理中。くるくるは CSS が描き（幅はそのまま）、押しても何も起きない。
   * 読み上げは aria-busy に任せる（契約。くるくるをマークアップに置かない）
   */
  loading?: boolean
  /**
   * children の要素に見た目だけ渡す。画面を移る操作（<a>・ルーターの Link）をボタンの形で出すとき。
   *   <Button asChild><a href="/new">新しい申請</a></Button>
   * type と loading は渡さない（リンクには無い）
   */
  asChild?: boolean
}

export function Button({ tone, emphasis, size, type = "button", loading, onClick, asChild, children, ...props }: ButtonProps) {
  /* Ark の部品に asChild で渡されると、Ark の data-scope / data-part が props で来る。
     契約の値を残すため、scope と part は props より後ろに書く（docs/contract.md の 1 章、暫定） */
  const own = { "data-scope": "button", "data-part": "root" }
  const look = {
    "data-tone": tone,
    "data-emphasis": emphasis,
    "data-size": size,
  }
  if (asChild) {
    const child = Children.only(children)
    if (!isValidElement(child)) return null
    /* 利用側が child に直接書いた属性を勝たせる（Link の asChild と同じ） */
    return cloneElement(child as ReactElement<Record<string, unknown>>, {
      ...look,
      onClick,
      ...props,
      ...(child.props as Record<string, unknown>),
      ...own,
    })
  }
  return (
    <button
      {...look}
      data-loading={loading ? "" : undefined}
      aria-busy={loading ? true : undefined}
      type={type}
      {...props}
      {...own}
      // disabled にするとフォーカスが外れるので、押せないことは aria-disabled で伝え、
      // クリック（Enter・Space も含む）と送信を打ち消す
      aria-disabled={loading ? true : props["aria-disabled"]}
      onClick={loading ? (e) => e.preventDefault() : onClick}
    >
      {children}
    </button>
  )
}

/**
 * アイコンだけのボタン。正方形になる（契約では Button に data-icon）。
 *
 * `label` は必須。アイコンしか無いので、名前が無いと読み上げで「ボタン」になる。
 * 書くのは「操作の名前」で、絵柄の名前ではない（虫眼鏡なら「拡大」ではなく「探す」）。
 * 中身は Button なので tone / emphasis / size / loading はそのまま使える。
 */
export type IconButtonProps = Omit<ButtonProps, "aria-label"> & {
  label: string
  /** 右上に点を出す（未読があるときなど）。点は読み上げないので、label にも状態を書く */
  indicator?: boolean
}

export function IconButton({ label, indicator, ...props }: IconButtonProps) {
  return <Button data-icon="" data-indicator={indicator ? "" : undefined} aria-label={label} {...props} />
}
