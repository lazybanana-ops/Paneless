/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  label: "Rotate 90°",
  apply({ pages, selection }) {
    return {
      pages: pages.map((page) =>
        selection.includes(page.id)
          ? { ...page, rotation: (page.rotation + 90) % 360 }
          : page,
      ),
      message: `Rotated ${selection.length} selected ${selection.length === 1 ? "page" : "pages"}`,
    };
  },
};
