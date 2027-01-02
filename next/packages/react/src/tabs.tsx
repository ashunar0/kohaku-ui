"use client";
import { Tabs as Base } from "@design-css/react";

type RootProps = Parameters<typeof Base.Root>[0];

/** design-css の Root と同じ。違うのは、variant の標準が plain（下線）なことだけ */
function Root({ variant = "plain", ...props }: RootProps) {
  return <Base.Root variant={variant} {...props} />;
}

export const Tabs: typeof Base = { ...Base, Root };
