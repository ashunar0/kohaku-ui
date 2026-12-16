import { Children, cloneElement, isValidElement, type ComponentPropsWithoutRef, type ReactElement } from "react"

export type BreadcrumbsProps = ComponentPropsWithoutRef<"nav">

/* data-scope は契約の名前（breadcrumb）。props より後ろに置いて残す（docs/contract.md の 1 章） */
const attrs = (part: string) => ({ "data-scope": "breadcrumb", "data-part": part })

/**
 * nav > ol を組み立てる。aria-label の既定は「現在の位置」。
 * 区切りは CSS が描くので、中には Item を並べるだけでよい。
 */
function Root({ children, "aria-label": label = "現在の位置", ...props }: BreadcrumbsProps) {
  return (
    <nav aria-label={label} {...props} {...attrs("root")}>
      <ol {...attrs("list")}>{children}</ol>
    </nav>
  )
}

export type BreadcrumbsItemProps = ComponentPropsWithoutRef<"li"> & {
  /** 渡すとリンクを出す。ルーターの Link を使うときは渡さず、children に Breadcrumbs.Link を書く */
  href?: string
  /** 現在のページ。リンクにせず aria-current="page" を付ける */
  current?: boolean
}

function Item({ href, current, children, ...props }: BreadcrumbsItemProps) {
  return (
    <li {...props} {...attrs("item")}>
      {current ? <span aria-current="page" {...attrs("current-link")}>{children}</span>
        : href ? <Link href={href}>{children}</Link>
        : children}
    </li>
  )
}

export type BreadcrumbsLinkProps = ComponentPropsWithoutRef<"a"> & {
  /**
   * 子の要素に属性だけ渡す。ルーターの Link を使うとき
   *   <Breadcrumbs.Item><Breadcrumbs.Link asChild><RouterLink to="/">ホーム</RouterLink></Breadcrumbs.Link></Breadcrumbs.Item>
   */
  asChild?: boolean
}

function Link({ asChild, children, ...props }: BreadcrumbsLinkProps) {
  if (asChild) {
    const child = Children.only(children)
    if (!isValidElement(child)) return null
    /* 利用側が child に直接書いた属性を勝たせる（Link の asChild と同じ） */
    return cloneElement(child as ReactElement<Record<string, unknown>>, {
      ...props,
      ...(child.props as Record<string, unknown>),
      ...attrs("link"),
    })
  }
  return <a {...props} {...attrs("link")}>{children}</a>
}

export const Breadcrumbs = Object.assign(Root, { Item, Link })
