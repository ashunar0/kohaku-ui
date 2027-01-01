import { Icon } from "@kohaku-next/react";
import type { ComponentProps } from "react";
import { shapes, type IconName } from "../../shared/icons";

export function Glyph({ name, size }: { name: IconName; size?: ComponentProps<typeof Icon>["size"] }) {
  return (
    <Icon size={size}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
        {shapes[name].map(([tag, attributes], index) =>
          tag === "path" ? <path key={index} {...attributes} /> : <circle key={index} {...attributes} />,
        )}
      </svg>
    </Icon>
  );
}
