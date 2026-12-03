/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Page from Project notes.pdf",
  options: ["References", "Project notes"],
  apply({ pages, selection, option }) {
    return {
      pages: pages.map((page) =>
        selection.includes(page.id)
          ? {
              ...page,
              title: option,
              template: option === "References" ? 7 : 8,
              source: "Project notes.pdf",
              mark: undefined,
            }
          : page,
      ),
    };
  },
};
