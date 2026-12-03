/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Copies per page",
  options: ["One copy", "Two copies"],
  apply({ pages, selection, option }) {
    let id = Math.max(...pages.map((page) => page.id)) + 1;
    return {
      pages: pages.flatMap((page) =>
        selection.includes(page.id)
          ? [
              page,
              ...Array.from(
                { length: option === "Two copies" ? 2 : 1 },
                () => ({
                  ...page,
                  template: page.template ?? page.id,
                  id: id++,
                }),
              ),
            ]
          : [page],
      ),
    };
  },
};
