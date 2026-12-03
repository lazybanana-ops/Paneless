/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Form field",
  options: ["Name", "Date", "Address"],
  entries: {
    Name: "Alex Morgan",
    Date: "12 December 2026",
    Address: "18 Studio Lane",
  },
  apply({ pages, selection, option, entry }) {
    return {
      pages: pages.map((page) =>
        selection.includes(page.id)
          ? { ...page, style: option, mark: `${option} · ${entry}` }
          : page,
      ),
    };
  },
};
