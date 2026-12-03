/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  label: "Preview split",
  description:
    "Select the last page of each part. A new PDF starts after each selected page.",
  apply({ pages, documentName, splitPoints }) {
    const boundaries = [0, ...splitPoints, pages.length];
    return {
      outputs: boundaries.slice(1).map((end, index) => ({
        name: `${documentName}-part-${index + 1}.pdf`,
        pages: pages.slice(boundaries[index], end).map((page) => page.id),
      })),
      message: `Prepared a preview of ${boundaries.length - 1} separate PDFs`,
    };
  },
};
