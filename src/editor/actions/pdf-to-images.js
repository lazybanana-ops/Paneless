/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Image format",
  options: ["PNG", "JPG"],
  apply({ selected, option }) {
    return {
      outputs: selected.map((page) => ({
        name: `Studio proposal-page-${page.id}.${option.toLowerCase()}`,
        pages: [page.id],
      })),
      message: "Output names shown for preview only",
    };
  },
};
