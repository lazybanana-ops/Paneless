import assert from "node:assert/strict";
import { test } from "node:test";
import { PDFDocument, degrees } from "pdf-lib";
import { mergePdfFiles } from "./mergeDocuments.ts";
import { writePagePlan } from "./writePagePlan.ts";

async function fixture(name, widths) {
  const pdf = await PDFDocument.create();
  for (const width of widths) {
    const page = pdf.addPage([width, 500]);
    page.setRotation(degrees(90));
  }
  return new File([await pdf.save()], name, { type: "application/pdf" });
}

test("merges every page in chosen file order and preserves size and rotation", async () => {
  const first = await fixture("first.pdf", [200, 210]);
  const second = await fixture("second.pdf", [300]);
  const result = await PDFDocument.load(await mergePdfFiles([second, first]));
  assert.deepEqual(
    result.getPages().map((page) => page.getWidth()),
    [300, 200, 210],
  );
  assert.deepEqual(
    result.getPages().map((page) => page.getRotation().angle),
    [90, 90, 90],
  );
});

test("rejects fewer than two files", async () => {
  await assert.rejects(mergePdfFiles([]), /at least two/);
});

test("workspace export follows the reviewed order, including repeated and rotated source pages", async () => {
  const files = [
    await fixture("same.pdf", [200, 210]),
    await fixture("same.pdf", [300]),
  ];
  const bytes = await writePagePlan({
    files,
    pages: [
      { fileIndex: 1, pageIndex: 0, rotation: 0 },
      { fileIndex: 0, pageIndex: 1, rotation: 90 },
      { fileIndex: 1, pageIndex: 0, rotation: 180 },
    ],
  });
  const result = await PDFDocument.load(bytes);
  assert.deepEqual(
    result
      .getPages()
      .map((page) => [page.getWidth(), page.getRotation().angle]),
    [
      [300, 90],
      [210, 180],
      [300, 270],
    ],
  );
});

test("identifies the invalid file without returning partial output", async () => {
  const valid = await fixture("valid.pdf", [200]);
  await assert.rejects(
    mergePdfFiles([valid, new File(["not a pdf"], "broken.pdf")]),
    /broken.pdf/,
  );
});
