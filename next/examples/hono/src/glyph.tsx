import { Icon } from "@kohaku-next/hono";
import { shapes, type IconName } from "../../shared/icons";

export function Glyph({ name, size }: { name: IconName; size?: "xs" | "sm" | "md" | "lg" | "xl" }) {
  return (
    <Icon size={size}>
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width={2} stroke-linecap="round" stroke-linejoin="round">
        {shapes[name].map(([tag, attributes], index) =>
          tag === "path" ? <path key={index} {...attributes} /> : <circle key={index} {...attributes} />,
        )}
      </svg>
    </Icon>
  );
}
