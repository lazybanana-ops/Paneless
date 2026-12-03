import type { Output, WorkspacePage } from "./useWorkspaceDocument";

export type ActionContext = {
  pages: WorkspacePage[];
  selected: WorkspacePage[];
  selection: number[];
  option: string;
  entry: string;
  documentName: string;
  pageIndex: number;
  cleanupPages: WorkspacePage[];
  direction: number;
};

export type ActionResult = {
  pages?: WorkspacePage[];
  outputs?: Output[];
  selection?: number[];
  message?: string;
};

export type WorkspaceAction = {
  control?: "import" | "move";
  needsSelection?: boolean;
  label?: string;
  description?: string;
  note?: string;
  setting?: string;
  options?: string[];
  defaultOption?: string;
  entries?: Record<string, string>;
  entryLabel?: string;
  splitParts?: (
    pages: WorkspacePage[],
    name: string,
    boundaries: number[],
  ) => Output[];
  matches?: (pages: WorkspacePage[], option: string) => WorkspacePage[];
  apply?: (context: ActionContext) => ActionResult;
};

export type ToolScript = HTMLScriptElement & {
  workspaceAction?: WorkspaceAction;
};
