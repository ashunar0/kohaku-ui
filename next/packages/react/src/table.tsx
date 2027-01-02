"use client";
import { Table as Base } from "@design-css/react";

type RootProps = Parameters<typeof Base.Root>[0];

/** design-css の Root と同じ。違うのは、variant の標準が outline（枠あり）なことだけ */
function Root({ variant = "outline", ...props }: RootProps) {
  return <Base.Root variant={variant} {...props} />;
}

export const Table: typeof Base = { ...Base, Root };
