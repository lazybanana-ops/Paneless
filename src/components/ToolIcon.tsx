import { Icon } from "../landing/Icon";
import type { IconName } from "../landing/Icon";

export function ToolIcon({ name }: { name: IconName }) {
  return (
    <span className="tool-icon" data-tone={name === "merge" ? "coral" : "blue"}>
      <Icon name={name} />
    </span>
  );
}
