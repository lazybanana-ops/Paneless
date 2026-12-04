import { useEffect, useRef, useState } from "react";
import type { WorkspacePage } from "../editor/useWorkspaceDocument";
import type { PagePlan } from "./writePagePlan";

export function MergedDownload({
  pages,
  ids,
  name,
  blocked = false,
  onBusyChange,
}: {
  pages: WorkspacePage[];
  ids: number[];
  name: string;
  blocked?: boolean;
  onBusyChange?: (busy: boolean) => void;
}) {
  const worker = useRef<Worker | null>(null);
  const url = useRef("");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(
    () => () => {
      if (worker.current) {
        worker.current.terminate();
        worker.current = null;
        onBusyChange?.(false);
      }
      if (url.current) URL.revokeObjectURL(url.current);
    },
    [onBusyChange],
  );

  function finish() {
    worker.current?.terminate();
    worker.current = null;
    setBusy(false);
    onBusyChange?.(false);
  }

  function download() {
    if (worker.current || blocked) return;
    setBusy(true);
    onBusyChange?.(true);
    setError("");
    try {
      const byId = new Map(pages.map((page) => [page.id, page]));
      const fileIndices = new Map<File, number>();
      const plan: PagePlan = { files: [], pages: [] };
      for (const id of ids) {
        const page = byId.get(id);
        if (!page?.pdf || page.pageIndex === undefined) throw new Error();
        const file = page.pdf.file;
        if (!fileIndices.has(file)) {
          fileIndices.set(file, plan.files.length);
          plan.files.push(file);
        }
        plan.pages.push({
          fileIndex: fileIndices.get(file)!,
          pageIndex: page.pageIndex,
          rotation: page.rotation,
        });
      }
      const task = new Worker(new URL("./merge.worker.ts", import.meta.url), {
        type: "module",
      });
      worker.current = task;
      task.onmessage = ({
        data,
      }: MessageEvent<{ bytes?: Uint8Array; error?: string }>) => {
        try {
          if (data.bytes) {
            url.current = URL.createObjectURL(
              new Blob([new Uint8Array(data.bytes)], {
                type: "application/pdf",
              }),
            );
            const link = document.createElement("a");
            link.href = url.current;
            link.download = name;
            link.click();
            setResult(url.current);
          } else setError(data.error ?? "Could not prepare this PDF.");
        } catch {
          setError("Could not download this PDF. Try again.");
        } finally {
          finish();
        }
      };
      task.onerror = () => {
        setError("Could not prepare this PDF. Try again or use smaller files.");
        finish();
      };
      task.postMessage(plan);
    } catch {
      setError("Could not start the PDF export. Try again.");
      finish();
    }
  }
  return (
    <>
      {result ? (
        <a className="flow-button" href={result} download={name}>
          Download again
        </a>
      ) : (
        <button
          className="flow-button"
          onClick={download}
          disabled={busy || blocked}
        >
          {busy ? "Preparing PDF…" : "Download PDF"}
        </button>
      )}
      {error && <p role="alert">{error}</p>}
    </>
  );
}
