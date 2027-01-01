import { Icon, type IconProps } from "@kohaku/react";
import { shapes, type IconName } from "../../shared/icons";

export function Glyph({ name, ...props }: IconProps & { name: IconName }) {
  return (
    <Icon {...props}>
      {shapes[name].map(([tag, attributes], index) =>
        tag === "path" ? <path key={index} {...attributes} /> : <circle key={index} {...attributes} />,
      )}
    </Icon>
  );
}
