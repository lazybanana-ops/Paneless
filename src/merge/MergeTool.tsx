import { useEffect, useRef, useState } from "react";
import { SiteHeader } from "../landing/SiteHeader";
import { Icon } from "../landing/Icon";
import "./MergePdf.css";

type SelectedFile = { id: string; file: File };

export default function MergePdf() {
  const [files, setFiles] = useState<SelectedFile[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [download, setDownload] = useState("");
  const worker = useRef<Worker | null>(null);
  const resultUrl = useRef("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(
    () => () => {
      worker.current?.terminate();
      URL.revokeObjectURL(resultUrl.current);
    },
    [],
  );

  function clearResult() {
    URL.revokeObjectURL(resultUrl.current);
    resultUrl.current = "";
    setDownload("");
    setError("");
  }

  function addFiles(incoming: FileList | File[]) {
    if (busy) return;
    clearResult();

    const added = Array.from(incoming);
    const valid = added.filter(
      (file) => /\.pdf$/i.test(file.name) && file.size > 0,
    );

    if (valid.length !== added.length) {
      setError(
        "Only non-empty PDF files can be added. Other files were skipped.",
      );
    }

    setFiles((current) => [
      ...current,
      ...valid.map((file) => ({ id: crypto.randomUUID(), file })),
    ]);
  }

  function moveFile(index: number, direction: number) {
    clearResult();
    setFiles((current) => {
      const reordered = [...current];
      const destination = index + direction;
      [reordered[index], reordered[destination]] = [
        reordered[destination],
        reordered[index],
      ];
      return reordered;
    });
  }

  function cancel() {
    worker.current?.terminate();
    worker.current = null;
    setBusy(false);
  }

  function merge() {
    clearResult();
    setBusy(true);

    try {
      const task = new Worker(new URL("./merge.worker.ts", import.meta.url), {
        type: "module",
      });
      worker.current = task;

      task.onmessage = (
        event: MessageEvent<{ bytes?: Uint8Array; error?: string }>,
      ) => {
        if (event.data.error) {
          setError(event.data.error);
        } else if (event.data.bytes) {
          const blob = new Blob([new Uint8Array(event.data.bytes)], {
            type: "application/pdf",
          });
          resultUrl.current = URL.createObjectURL(blob);
          setDownload(resultUrl.current);
        }
        cancel();
      };

      task.onerror = () => {
        setError("The merge could not finish. Try fewer or smaller files.");
        cancel();
      };

      task.postMessage(files.map((item) => item.file));
    } catch {
      setError("Could not start processing. Reload this page and try again.");
      cancel();
    }
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="merge-page page-container">
        <a className="text-link" href="#">
          Back to Paneless
        </a>

        <header className="merge-heading">
          <h1>Merge your PDFs.</h1>
          <p>Merge PDFs into one document. In your order. In your browser.</p>
        </header>

        <section className="merge-workspace" aria-label="Merge PDF files">
          <div
            className="merge-dropzone"
            onDragOver={(event) => event.preventDefault()}
            onDrop={(event) => {
              event.preventDefault();
              addFiles(event.dataTransfer.files);
            }}
          >
            <span className="mx-auto mb-5 flex size-14 items-center justify-center rounded-2xl bg-soft text-brand">
              <Icon name="merge" />
            </span>
            <h2>Start with your PDFs</h2>
            <p>Drop files here, or choose them from your device.</p>
            <input
              ref={input}
              type="file"
              accept=".pdf,application/pdf"
              multiple
              hidden
              disabled={busy}
              onChange={(event) => {
                if (event.target.files) addFiles(event.target.files);
                event.target.value = "";
              }}
            />
            <button
              className="button button-primary"
              disabled={busy}
              onClick={() => input.current?.click()}
            >
              {files.length ? "Add more PDFs" : "Choose PDF files"}
            </button>
          </div>

          {files.length > 0 && (
            <div className="merge-files">
              <div className="merge-list-heading">
                <h2>{files.length} files · top to bottom</h2>
                <button
                  disabled={busy}
                  onClick={() => {
                    clearResult();
                    setFiles([]);
                  }}
                >
                  Clear all
                </button>
              </div>

              <ol>
                {files.map((item, index) => (
                  <li key={item.id}>
                    <span className="merge-position">{index + 1}</span>
                    <div className="merge-file-name">
                      <strong>{item.file.name}</strong>
                      <span>
                        {(item.file.size / 1024 / 1024).toFixed(2)} MB
                      </span>
                    </div>
                    <div className="merge-file-actions">
                      <button
                        disabled={busy || index === 0}
                        aria-label={`Move ${item.file.name} up`}
                        onClick={() => moveFile(index, -1)}
                      >
                        Up
                      </button>
                      <button
                        disabled={busy || index === files.length - 1}
                        aria-label={`Move ${item.file.name} down`}
                        onClick={() => moveFile(index, 1)}
                      >
                        Down
                      </button>
                      <button
                        disabled={busy}
                        aria-label={`Remove ${item.file.name}`}
                        onClick={() => {
                          clearResult();
                          setFiles((current) =>
                            current.filter((file) => file.id !== item.id),
                          );
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="merge-actions">
                <button
                  className="button button-primary"
                  disabled={busy || files.length < 2}
                  onClick={merge}
                >
                  {busy ? "Merging PDFs…" : "Merge PDFs"}
                </button>
                {busy && (
                  <button className="button button-secondary" onClick={cancel}>
                    Cancel
                  </button>
                )}
                {files.length < 2 && <p>Add one more PDF to merge.</p>}
              </div>
            </div>
          )}

          {error && (
            <p className="merge-error" role="alert">
              {error}
            </p>
          )}
          <div aria-live="polite">
            {busy && (
              <p className="merge-status">
                Processing on your device. Large files may take a moment.
              </p>
            )}
            {download && (
              <div className="merge-result">
                <p>Your merged PDF is ready.</p>
                <a
                  className="button button-dark"
                  href={download}
                  download="merged.pdf"
                >
                  Download merged PDF
                </a>
              </div>
            )}
          </div>
        </section>

        <p className="merge-privacy">
          Your files stay on this device. No uploads, no account.
        </p>
        <p className="merge-limits">
          Pages are copied in file order. Bookmarks, interactive forms, and
          digital signatures are not preserved. Password-protected PDFs are not
          supported. File capacity depends on your device’s available memory.
        </p>
      </main>
    </div>
  );
}
