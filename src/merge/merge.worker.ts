import { mergePdfFiles } from "./mergeDocuments";

import { writePagePlan, type PagePlan } from "./writePagePlan";

self.onmessage = async (event: MessageEvent<File[] | PagePlan>) => {
  try {
    const bytes = Array.isArray(event.data)
      ? await mergePdfFiles(event.data)
      : await writePagePlan(event.data);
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
