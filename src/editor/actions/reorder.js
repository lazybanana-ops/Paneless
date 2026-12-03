/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  control: "move",
  description:
    "Select one page, then move it earlier or later in the document.",
  apply({ pages, pageIndex, direction, selection }) {
    const to = pageIndex + direction;
    if (pageIndex < 0 || to < 0 || to >= pages.length) return {};
    const next = [...pages];
    [next[pageIndex], next[to]] = [next[to], next[pageIndex]];
    return {
      pages: next,
      message: `Original page ${selection[0]} moved to position ${to + 1}`,
    };
  },
};
