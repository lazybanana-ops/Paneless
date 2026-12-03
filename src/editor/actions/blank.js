/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Paper size",
  options: ["A4 portrait", "Letter portrait"],
  needsSelection: false,
  apply({ pages, option, pageIndex }) {
    const id = Math.max(...pages.map((page) => page.id)) + 1;
    const next = [...pages];
    const position = pageIndex < 0 ? pages.length : pageIndex + 1;
    next.splice(position, 0, {
      id,
      rotation: 0,
      title: "Blank page",
      template: 0,
      size: option,
    });
    return { pages: next, selection: [id] };
  },
};
