import { useEffect, useRef, useState } from "react";
import { SiteHeader } from "../landing/SiteHeader";
import { SiteFooter } from "../components/SiteFooter";
import "../merge/MergePdf.css";
import { VisualPages } from "./PagePreview";
import "./Reorder.css";

export default function ReorderTool() {
  const [file, setFile] = useState<File | null>(null);
  const [order, setOrder] = useState<number[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [download, setDownload] = useState("");
  const worker = useRef<Worker | null>(null);
  const result = useRef("");

  const input = useRef<HTMLInputElement>(null);

  useEffect(
    () => () => {
      worker.current?.terminate();
      URL.revokeObjectURL(result.current);
    },
    [],
  );

  function clearResult() {
    URL.revokeObjectURL(result.current);
    result.current = "";
    setDownload("");
    setError("");
  }

  function cancel() {
    worker.current?.terminate();
    worker.current = null;
    setBusy(false);
  }

  function process(selected: File, pages?: number[]) {
    if (busy) return;
    clearResult();
    if (!/\.pdf$/i.test(selected.name) || !selected.size) {
      setError("Choose a non-empty PDF file.");
      return;
    }
    if (!pages) {
      setFile(null);
      setOrder([]);
    }
    setBusy(true);
    try {
      const task = new Worker(new URL("./reorder.worker.ts", import.meta.url), {
        type: "module",
      });
      worker.current = task;
      task.onmessage = (
        event: MessageEvent<{
          count?: number;
          bytes?: Uint8Array;
          error?: string;
        }>,
      ) => {
        if (event.data.error) setError(event.data.error);
        if (event.data.count) {
          setFile(selected);
          setOrder(
            Array.from({ length: event.data.count }, (_, index) => index),
          );
        }
        if (event.data.bytes) {
          result.current = URL.createObjectURL(
            new Blob([new Uint8Array(event.data.bytes)], {
              type: "application/pdf",
            }),
          );
          setDownload(result.current);
        }
        cancel();
      };
      task.onerror = () => {
        setError("Processing failed. Try a smaller PDF.");
        cancel();
      };
      task.postMessage({ file: selected, order: pages });
    } catch {
      setError("Could not start processing. Reload and try again.");
      cancel();
    }
  }

  function move(from: number, to: number) {
    if (busy || from === to || to < 0 || to >= order.length) return;
    clearResult();
    setOrder((current) => {
      const next = [...current];
      const [page] = next.splice(from, 1);
      next.splice(to, 0, page);
      return next;
    });
  }

  return (
    <div className="app-shell">
      <SiteHeader />
      <main id="main" className="merge-page page-container">
        <a className="text-link" href="#">
          Back to Paneless
        </a>
        <header className="merge-heading">
          <h1>Reorder your pages.</h1>
          <p>Arrange your PDF pages and save a new copy.</p>
        </header>
        <section className="merge-workspace" aria-label="Reorder PDF pages">
          <div
            className="merge-dropzone"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              if (event.dataTransfer.files[0])
                process(event.dataTransfer.files[0]);
            }}
          >
            <h2>{file ? file.name : "Start with a PDF"}</h2>
            <p>Drop one PDF here, or choose it from your device.</p>
            <input
              hidden
              ref={input}
              type="file"
              accept=".pdf,application/pdf"
              disabled={busy}
              onChange={(event) => {
                if (event.target.files?.[0]) process(event.target.files[0]);
                event.target.value = "";
              }}
            />
            <button
              className="button button-primary"
              disabled={busy}
              onClick={() => input.current?.click()}
            >
              {file ? "Choose another PDF" : "Choose PDF"}
            </button>
          </div>
          {file && (
            <div className="merge-files">
              <div className="merge-list-heading">
                <h2>{order.length} pages · top to bottom</h2>
                <button
                  disabled={busy}
                  onClick={() => {
                    clearResult();
                    setOrder((current) => [...current].sort((a, b) => a - b));
                  }}
                >
                  Reset order
                </button>
              </div>
              <p>
                Drag pages or use Move earlier and Move later. Labels show
                original page numbers.
              </p>
              <VisualPages
                key={file.name + file.lastModified}
                file={file}
                order={order}
                busy={busy}
                move={move}
              />
              {order.length === 1 && <p>This PDF contains one page.</p>}
              <div className="merge-actions">
                <button
                  className="button button-primary"
                  disabled={busy}
                  onClick={() => process(file, order)}
                >
                  Save reordered PDF
                </button>
              </div>
            </div>
          )}
          {busy && (
            <div className="merge-actions">
              <p role="status">Processing on your device…</p>
              <button className="button button-secondary" onClick={cancel}>
                Cancel
              </button>
            </div>
          )}
          {error && (
            <p className="merge-error" role="alert">
              {error}
            </p>
          )}
          <div aria-live="polite">
            {download && (
              <div className="merge-result">
                <p>Your reordered PDF is ready.</p>
                <a
                  className="button button-dark"
                  href={download}
                  download={`${file?.name.replace(/\.pdf$/i, "")}-reordered.pdf`}
                >
                  Download reordered PDF
                </a>
              </div>
            )}
          </div>
        </section>
        <p className="merge-privacy">Your files stay on this device.</p>
        <p className="merge-limits">
          The saved copy contains the pages in your chosen order. Interactive
          forms, bookmarks, and digital signatures are omitted.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
