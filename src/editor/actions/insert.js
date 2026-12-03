/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Insert reference page",
  options: ["After selected page", "Before selected page"],
  note: "Select one page for the insertion point.",
  apply({ pages, option, pageIndex }) {
    const id = Math.max(...pages.map((page) => page.id)) + 1;
    const next = [...pages];
    const position =
      pageIndex < 0
        ? pages.length
        : pageIndex + Number(option !== "Before selected page");
    next.splice(position, 0, {
      id,
      rotation: 0,
      title: "References",
      template: 7,
      source: "Project notes.pdf",
    });
    return { pages: next, selection: [id] };
  },
};
