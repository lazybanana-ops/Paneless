/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  label: "Delete selected pages",
  apply({ pages, selection }) {
    return {
      pages: pages.filter((page) => !selection.includes(page.id)),
      selection: [],
      message: `Removed ${selection.length} ${selection.length === 1 ? "page" : "pages"}. You can undo this change.`,
    };
  },
};
