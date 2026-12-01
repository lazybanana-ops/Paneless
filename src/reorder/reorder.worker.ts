import { PDFDocument } from "pdf-lib";

self.onmessage = async (
  event: MessageEvent<{ file: File; order?: number[] }>,
) => {
  try {
    const document = await PDFDocument.load(
      await event.data.file.arrayBuffer(),
    );
    const count = document.getPageCount();
    if (!count) throw new Error("This PDF has no pages.");
    const order = event.data.order;
    if (!order) {
      self.postMessage({ count });
      return;
    }
    if (
      order.length !== count ||
      new Set(order).size !== count ||
      order.some((page) => !Number.isInteger(page) || page < 0 || page >= count)
    ) {
      throw new Error("The page order is invalid. Please reopen the PDF.");
    }
    const output = await PDFDocument.create();
    const pages = await output.copyPages(document, order);
    pages.forEach((page) => output.addPage(page));
    self.postMessage({ bytes: await output.save() });
  } catch {
    self.postMessage({
      error:
        "Could not process this PDF. Choose a valid PDF without password protection.",
    });
  }
};
