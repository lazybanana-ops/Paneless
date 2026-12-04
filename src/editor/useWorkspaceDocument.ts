import { useEffect, useRef, useState } from "react";
import type { openPdf } from "../merge/importPdf";

export type WorkspacePage = {
  id: number;
  title: string;
  rotation: number;
  mark?: string;
  template?: number;
  size?: string;
  source?: string;
  style?: string;
  pdf?: Awaited<ReturnType<typeof openPdf>>;
  pageIndex?: number;
};
export type Output = { name: string; pages: number[]; summary?: string };
type Snapshot = {
  pages: WorkspacePage[];
  outputs: Output[];
  selection: number[];
  importBatch?: AbortController;
};

export function useWorkspaceDocument(initial: WorkspacePage[]) {
  const [pages, setPages] = useState(initial);
  const [selection, setSelection] = useState<number[]>([]);
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [outputs, setOutputs] = useState<Output[]>([]);
  const [message, setMessage] = useState(
    initial.length
      ? "Choose an action, then select the pages you want to work with."
      : "Choose a PDF from your device to get started.",
  );
  return {
    pages,
    setPages,
    selection,
    setSelection,
    history,
    setHistory,
    outputs,
    setOutputs,
    message,
    setMessage,
  };
}

export function usePdfImport(state: ReturnType<typeof useWorkspaceDocument>) {
  const batches = useRef(new Set<AbortController>());
  const pending = useRef(false);
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => {
    const owned = batches.current;
    return () => {
      for (const batch of owned) batch.abort();
      owned.clear();
    };
  }, []);
  function release(batch: AbortController) {
    batch.abort();
    batches.current.delete(batch);
  }
  async function importFiles(
    files: File[],
    mode: "append" | "replace" = "append",
  ) {
    if (!files.length || pending.current) return;
    if (mode === "replace" && files.length !== 1) {
      setError("Choose one PDF at a time to split.");
      return;
    }
    pending.current = true;
    setImporting(true);
    setError("");
    const batch = new AbortController();
    batches.current.add(batch);
    try {
      const { openPdf } = await import("../merge/importPdf");
      const { pages, outputs, selection } = state;
      let id = pages.reduce((max, page) => Math.max(max, page.id), 0);
      const added: WorkspacePage[] = [];
      for (const file of files) {
        const pdf = await openPdf(file, batch.signal);
        for (
          let pageIndex = 0;
          pageIndex < pdf.document.numPages;
          pageIndex++
        ) {
          added.push({
            id: ++id,
            title: file.name,
            source: file.name,
            rotation: 0,
            pdf,
            pageIndex,
          });
        }
      }
      batch.signal.throwIfAborted();
      state.setHistory((current) => [
        ...current,
        { pages, outputs, selection, importBatch: batch },
      ]);
      state.setPages(mode === "replace" ? added : [...pages, ...added]);
      if (mode === "replace") state.setSelection([]);
      state.setOutputs([]);
      state.setMessage(
        `Added ${added.length} ${added.length === 1 ? "page" : "pages"} from ${files.map((file) => file.name).join(", ")}.`,
      );
    } catch (reason) {
      if (!batch.signal.aborted)
        setError(
          reason instanceof Error
            ? reason.message
            : "Could not import these PDFs.",
        );
      release(batch);
    } finally {
      pending.current = false;
      setImporting(false);
    }
  }
  return { importFiles, importing, error, release };
}
