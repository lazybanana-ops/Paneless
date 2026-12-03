/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  label: "Review split PDFs",
  description:
    "Select the last page of each part. A new PDF starts after each selected page.",
  splitParts(pages, documentName, splitPoints) {
    const boundaries = [0, ...splitPoints, pages.length];
    return boundaries.slice(1).map((end, index) => ({
      name: `${documentName}-part-${index + 1}.pdf`,
      pages: pages.slice(boundaries[index], end).map((page) => page.id),
      summary:
        end === boundaries[index] + 1
          ? `Page ${end}`
          : `Pages ${boundaries[index] + 1}–${end}`,
    }));
  },
};
