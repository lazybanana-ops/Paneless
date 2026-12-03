/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Annotation",
  options: ["Text", "Image", "Shape", "Highlight", "Note", "Drawing"],
  entries: {
    Text: "For review",
    Note: "Confirm with studio",
  },
  apply({ pages, selection, option, entry }) {
    const marks = {
      Image: "Studio image",
      Shape: "Rectangle",
      Highlight: "Highlighted passage",
      Drawing: "Freehand stroke",
    };
    return {
      pages: pages.map((page) =>
        selection.includes(page.id)
          ? { ...page, style: option, mark: entry || marks[option] || option }
          : page,
      ),
    };
  },
};
