/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Page size",
  options: ["A4", "Letter", "Square"],
  apply({ pages, selection, option }) {
    return {
      pages: pages.map((page) =>
        selection.includes(page.id) ? { ...page, size: option } : page,
      ),
    };
  },
};
