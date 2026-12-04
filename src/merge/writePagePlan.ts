import { degrees, PDFDocument, type PDFPage } from "pdf-lib";

export type PagePlan = {
  files: File[];
  pages: { fileIndex: number; pageIndex: number; rotation: number }[];
};

export async function writePagePlan({ files, pages }: PagePlan) {
  const output = await PDFDocument.create();
  const ordered: PDFPage[] = new Array(pages.length);
  const positions = files.map((): number[] => []);
  pages.forEach((page, index) => positions[page.fileIndex].push(index));
  for (const [fileIndex, indices] of positions.entries()) {
    const file = files[fileIndex];
    try {
      const source = await PDFDocument.load(await file.arrayBuffer());
      // Copy together so pages from one source share fonts and images.
      const copies = await output.copyPages(
        source,
        indices.map((index) => pages[index].pageIndex),
      );
      indices.forEach((position, index) => {
        const copy = copies[index];
        const rotation = pages[position].rotation;
        if (rotation)
          copy.setRotation(
            degrees((copy.getRotation().angle + rotation) % 360),
          );
        ordered[position] = copy;
      });
    } catch {
      throw new Error(
        `Could not copy pages from "${file.name}". Check that it is an unlocked, readable PDF.`,
      );
    }
  }
  for (const page of ordered) output.addPage(page);
  return output.save();
}
