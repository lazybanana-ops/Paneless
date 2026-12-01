import assert from "node:assert/strict";
import { test } from "node:test";
import { PDFDocument, degrees } from "pdf-lib";
import { mergePdfFiles } from "./mergeDocuments.ts";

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

test("identifies the invalid file without returning partial output", async () => {
  const valid = await fixture("valid.pdf", [200]);
  await assert.rejects(
    mergePdfFiles([valid, new File(["not a pdf"], "broken.pdf")]),
    /broken.pdf/,
  );
});

