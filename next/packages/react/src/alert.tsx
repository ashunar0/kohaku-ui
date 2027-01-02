// design-css と同じく、サーバーコンポーネントでも使えるように "use client" を付けない
import { Alert as Base, type AlertProps } from "@design-css/react";

type RootProps = Parameters<typeof Base.Root>[0];

/** design-css の Root と同じ。違うのは、variant の標準が outline（白い背景に枠線）なことだけ */
function Root({ variant = "outline", ...props }: RootProps) {
  return <Base.Root variant={variant} {...props} />;
}

/** 短い書き方。中で使う Root は design-css のものなので、ここでも標準を渡す */
function StandardAlert({ variant = "outline", ...props }: AlertProps) {
  return <Base variant={variant} {...props} />;
}

export const Alert: typeof Base = /* @__PURE__ */ Object.assign(StandardAlert, { ...Base, Root });
