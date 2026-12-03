import { useSyncExternalStore } from "react";
import type { ToolId } from "./toolCatalog";
import type { ToolScript, WorkspaceAction } from "./workspaceAction";

// Import asset URLs only. Each file is a standalone classic script so removing
// its last reference makes its functions eligible for garbage collection.
const urls = import.meta.glob<string>("./actions/*.js", {
  eager: true,
  import: "default",
  query: "?url&no-inline",
});

type Download = {
  controller: AbortController;
  action?: WorkspaceAction;
  failed?: boolean;
};
const downloads = new Map<ToolId, Download>();
const listeners = new Set<() => void>();
let snapshot: ReadonlyMap<ToolId, Download> = new Map(downloads);

function changed() {
  snapshot = new Map(downloads);
  for (const notify of listeners) notify();
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  return () => {
    listeners.delete(notify);
  };
}

export function useToolDownloads() {
  return useSyncExternalStore(subscribe, () => snapshot);
}

async function readAction(id: ToolId, signal: AbortSignal) {
  const url = urls[`./actions/${id}.js`];
  if (!url) throw new Error("Unknown action");
  const response = await fetch(url, { signal, cache: "no-store" });
  if (!response.ok) throw new Error("Download failed");
  const source = await response.text();
  signal.throwIfAborted();
  const script: ToolScript = document.createElement("script");
  const objectUrl = URL.createObjectURL(
    new Blob([source], { type: "text/javascript" }),
  );
  try {
    await new Promise<void>((resolve, reject) => {
      signal.onabort = () => reject(signal.reason);
      script.onload = () => resolve();
      script.onerror = () => reject(new Error("Could not open action"));
      script.src = objectUrl;
      document.head.append(script);
    });
    if (!script.workspaceAction) throw new Error("Missing action");
    return script.workspaceAction;
  } finally {
    signal.onabort = null;
    script.onload = script.onerror = null;
    script.remove();
    URL.revokeObjectURL(objectUrl);
  }
}

export function downloadTool(id: ToolId, retry = false) {
  const current = downloads.get(id);
  if (current && !(retry && current.failed)) return;
  const download: Download = { controller: new AbortController() };
  downloads.set(id, download);
  changed();
  const signal = AbortSignal.any([
    download.controller.signal,
    AbortSignal.timeout(30_000),
  ]);
  void readAction(id, signal).then(
    (action) => {
      if (downloads.get(id) !== download) return;
      downloads.set(id, { ...download, action });
      changed();
    },
    () => {
      if (downloads.get(id) !== download) return;
      downloads.set(id, { ...download, failed: true });
      changed();
    },
  );
}

export function retainTools(ids: ToolId[]) {
  for (const [id, download] of downloads) {
    if (ids.includes(id)) continue;
    downloads.delete(id);
    download.controller.abort();
    changed();
  }
}

export function prepareTools(ids: ToolId[]) {
  retainTools(ids);
  ids.forEach((id) => downloadTool(id));
}
