import { getDocument, GlobalWorkerOptions } from "pdfjs-dist";
import workerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

GlobalWorkerOptions.workerSrc = workerUrl;

class EncryptedPdfError extends Error {}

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
    const { info } = await document.getMetadata();
    if ("EncryptFilterName" in info && info.EncryptFilterName)
      throw new EncryptedPdfError();
    return { file, document };
  } catch (cause) {
    signal.removeEventListener("abort", destroy);
    await task.destroy();
    if (
      cause instanceof EncryptedPdfError ||
      (cause instanceof Error && cause.name === "PasswordException")
    )
      throw new Error(
        `"${file.name}" is encrypted. Choose an unencrypted PDF.`,
        { cause },
      );
    throw new Error(
      `Could not open "${file.name}". Choose an unlocked, readable PDF.`,
      { cause },
    );
  }
}
