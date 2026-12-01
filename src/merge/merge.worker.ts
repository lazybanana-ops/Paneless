import { mergePdfFiles } from "./mergeDocuments";

self.onmessage = async (event: MessageEvent<File[]>) => {
  try {
    const bytes = await mergePdfFiles(event.data);
    self.postMessage({ bytes }, { transfer: [bytes.buffer] });
  } catch (error) {
    self.postMessage({
      error:
        error instanceof Error
          ? error.message
          : "Merge failed. Try fewer or smaller files.",
    });
  }
};

