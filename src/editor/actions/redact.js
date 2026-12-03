/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  label: "Apply to sample pages",
  note: "Sample visual only. This preview does not remove document data.",
  apply({ pages, selection }) {
    return {
      pages: pages.map((page) =>
        selection.includes(page.id)
          ? { ...page, style: undefined, mark: "Redacted" }
          : page,
      ),
      message: "Sample appearance updated. No real document has been edited.",
    };
  },
};
