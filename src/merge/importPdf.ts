import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

GlobalWorkerOptions.workerSrc = workerUrl;

export async function openPdf(file: File, signal: AbortSignal) {
  if (
    !file.size ||
    (!/\.pdf$/i.test(file.name) && file.type !== "application/pdf")
  )
    throw new Error(
      `Choose a non-empty PDF file. "${file.name}" could not be imported.`,
    );
  const data = await file.arrayBuffer();
  signal.throwIfAborted();
  const task = getDocument({ data });
  const destroy = () => {
    void task.destroy();
  };
  signal.addEventListener("abort", destroy, { once: true });
  try {
    const document = await task.promise;
    if (!document.numPages) throw new Error();
    return { file, document };
  } catch {
    signal.removeEventListener("abort", destroy);
    await task.destroy();
    throw new Error(
      `Could not open "${file.name}". Choose an unlocked, readable PDF.`,
    );
  }
}
