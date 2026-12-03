/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Document detail",
  options: ["Header", "Footer", "Watermark", "Bookmark"],
  entries: {
    Header: "Studio proposal",
    Footer: "Form & Field",
    Watermark: "Draft",
    Bookmark: "Project overview",
  },
  apply({ pages, selection, option, entry }) {
    return {
      pages: pages.map((page) =>
        selection.includes(page.id)
          ? { ...page, style: option, mark: entry }
          : page,
      ),
    };
  },
};
