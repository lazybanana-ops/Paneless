import { PDFDocument } from "pdf-lib";

export async function mergePdfFiles(files: File[]): Promise<Uint8Array> {
  if (files.length < 2) {
    throw new Error("Choose at least two PDF files.");
  }

  const output = await PDFDocument.create();

  for (const file of files) {
    try {
      const source = await PDFDocument.load(await file.arrayBuffer());
      const pages = await output.copyPages(source, source.getPageIndices());

      if (pages.length === 0) {
        throw new Error("This PDF has no pages.");
      }

      for (const page of pages) {
        output.addPage(page);
      }
    } catch {
      throw new Error(
        `Could not read "${file.name}". Remove it and try again. Password-protected or damaged PDFs are not supported.`,
      );
    }
  }

  return output.save();
}
