import { useEffect, useRef, useState } from "react";
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentProxy,
} from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

GlobalWorkerOptions.workerSrc = workerUrl;

function usePdfPreview(file: File | null) {
  const [document, setDocument] = useState<PDFDocumentProxy | null>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    if (!file) return;
    let disposed = false;
    let task: ReturnType<typeof getDocument> | undefined;
    void file
      .arrayBuffer()
      .then(async (data) => {
        if (disposed) return;
        task = getDocument({ data });
        const pdf = await task.promise;
        if (!disposed) setDocument(pdf);
      })
      .catch(() => {
        if (!disposed)
          setError("Page previews could not load. Try opening the PDF again.");
      });
    return () => {
      disposed = true;
      void task?.destroy();
    };
  }, [file]);
  return { document, error };
}

export function PagePreview({
  document,
  page,
  large = false,
  rotation = 0,
}: {
  document: PDFDocumentProxy | null;
  page: number;
  large?: boolean;
  rotation?: number;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [error, setError] = useState(false);
  useEffect(() => {
    const target = canvas.current;
    if (!document || !target) return;
    let generation = 0;
    let render:
      | ReturnType<Awaited<ReturnType<PDFDocumentProxy["getPage"]>>["render"]>
      | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        const current = ++generation;
        render?.cancel();
        render = undefined;
        if (!entries.at(-1)?.isIntersecting) {
          target.width = target.height = 0;
          return;
        }
        void document
          .getPage(page + 1)
          .then(async (pdfPage) => {
            if (current !== generation) return;
            const angle = (pdfPage.rotate + rotation) % 360;
            const original = pdfPage.getViewport({ scale: 1, rotation: angle });
            const viewport = pdfPage.getViewport({
              scale: large
                ? 1400 / original.width
                : 600 / Math.max(original.width, original.height),
              rotation: angle,
            });
            target.width = viewport.width;
            target.height = viewport.height;
            target.style.aspectRatio = `${target.width} / ${target.height}`;
            render = pdfPage.render({ canvas: target, viewport });
            await render.promise;
          })
          .catch(() => {
            if (current === generation) setError(true);
          });
      },
      { rootMargin: "300px" },
    );
    observer.observe(target);
    return () => {
      ++generation;
      observer.disconnect();
      render?.cancel();
      target.width = target.height = 0;
    };
  }, [document, page, large, rotation]);
  return error ? (
    <p>Preview unavailable for page {page + 1}.</p>
  ) : (
    <canvas
      ref={canvas}
      width={0}
      height={0}
      className="reorder-canvas"
      aria-label={`Preview of original page ${page + 1}`}
    />
  );
}

export function VisualPages({
  file,
  order,
  busy,
  move,
}: {
  file: File;
  order: number[];
  busy: boolean;
  move: (from: number, to: number) => void;
}) {
  const { document, error } = usePdfPreview(file);
  const [reading, setReading] = useState(false);
  const [dragged, setDragged] = useState<number | null>(null);
  return (
    <>
      <button
        className="button button-secondary"
        onClick={() => setReading((value) => !value)}
      >
        {reading ? "Show page grid" : "Read full document"}
      </button>
      {error && <p role="alert">{error}</p>}
      {!document && !error && <p role="status">Loading page previews…</p>}
      <ol className={`reorder-grid${reading ? " reorder-reading" : ""}`}>
        {order.map((page, index) => (
          <li
            key={`${page}-${reading}`}
            draggable={!busy}
            className={dragged === index ? "reorder-dragging" : ""}
            onDragStart={(event) => {
              setDragged(index);
              event.dataTransfer.setData("text/plain", String(index));
              event.dataTransfer.effectAllowed = "move";
            }}
            onDragEnd={() => setDragged(null)}
            onDragOver={(event) => {
              event.preventDefault();
              event.dataTransfer.dropEffect = "move";
            }}
            onDrop={(event) => {
              event.preventDefault();
              if (dragged !== null) move(dragged, index);
              setDragged(null);
            }}
          >
            <div className="reorder-page-label">
              <span className="merge-position">{index + 1}</span>
              <strong>Original page {page + 1}</strong>
            </div>
            <PagePreview document={document} page={page} large={reading} />
            <div className="merge-file-actions">
              <button
                disabled={busy || index === 0}
                aria-label={`Move page ${page + 1} earlier`}
                onClick={() => move(index, index - 1)}
              >
                Move earlier
              </button>
              <button
                disabled={busy || index === order.length - 1}
                aria-label={`Move page ${page + 1} later`}
                onClick={() => move(index, index + 1)}
              >
                Move later
              </button>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
