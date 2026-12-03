/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  note: "For this preview, the six sample pages represent your selected images, one per page.",
  needsSelection: false,
  apply({ pages }) {
    return {
      outputs: [
        { name: "Studio images.pdf", pages: pages.map((page) => page.id) },
      ],
      message: "Output names shown for preview only",
    };
  },
};
