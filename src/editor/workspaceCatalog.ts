import type { IconName } from "../landing/Icon";
import { firstReleaseTools, type ToolId } from "./toolCatalog";

export type WorkspaceGroup = {
  id: string;
  name: string;
  description: string;
  icon: IconName;
  tools: ToolId[];
  defaults: ToolId[];
};

export const workspaceGroups: WorkspaceGroup[] = [
  {
    id: "pages",
    name: "Page edit",
    description: "Bring documents together. Get every page in place.",
    icon: "reorder",
    tools: [
      "merge",
      "split",
      "delete",
      "reorder",
      "rotate",
      "extract",
      "insert",
      "duplicate",
      "crop",
      "blank",
      "replace",
      "cleanup",
    ],
    defaults: ["merge", "split", "delete"],
  },
  {
    id: "convert",
    name: "Convert",
    description: "Move between PDF documents and images.",
    icon: "image",
    tools: ["images-to-pdf", "pdf-to-images"],
    defaults: ["pdf-to-images"],
  },
  {
    id: "finish",
    name: "Finish & protect",
    description: "Number pages, fill forms, and mark private content.",
    icon: "lock",
    tools: [
      "page-numbers",
      "fill-sign",
      "forms",
      "annotate",
      "decorations",
      "password",
      "metadata",
      "redact",
    ],
    defaults: ["page-numbers"],
  },
  {
    id: "compress",
    name: "Compress",
    description: "Prepare a smaller PDF for sharing.",
    icon: "file",
    tools: ["compress"],
    defaults: ["compress"],
  },
  {
    id: "review",
    name: "Read & compare",
    description: "Find text, recognize scans, and compare versions.",
    icon: "file",
    tools: ["search", "ocr", "compare"],
    defaults: ["search", "compare"],
  },
];

export function groupTools(group: WorkspaceGroup) {
  return group.tools.flatMap((id) =>
    firstReleaseTools.filter((tool) => tool.id === id),
  );
}

export function selectedTools(group: WorkspaceGroup, query: string): ToolId[] {
  const parameter = new URLSearchParams(query).get("tools");
  if (parameter === null) return [...group.defaults];
  if (parameter === "") return [];
  const ids = parameter.split(",");
  const valid = group.tools.filter((id) => ids.includes(id));
  return valid.length ? valid : [...group.defaults];
}

export function workspaceHref(group: WorkspaceGroup, tools: ToolId[]) {
  return `#workspace/${group.id}?tools=${tools.join(",")}`;
}
