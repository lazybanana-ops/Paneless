/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  label: "Apply to sample pages",
  apply({ pages, selection }) {
    return {
      pages: pages.map((page, index) =>
        selection.includes(page.id)
          ? { ...page, style: undefined, mark: `Page ${index + 1}` }
          : page,
      ),
      message: "Sample appearance updated. No real document has been edited.",
    };
  },
};
