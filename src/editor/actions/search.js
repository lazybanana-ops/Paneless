/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Case sensitivity",
  options: ["Match any case", "Match case"],
  entries: {
    "Match any case": "proposal",
    "Match case": "proposal",
  },
  entryLabel: "Search sample page titles",
  needsSelection: false,
  apply({ pages, entry, option }) {
    const matches = pages.filter((page) =>
      option === "Match case"
        ? page.title.includes(entry)
        : page.title.toLowerCase().includes(entry.toLowerCase()),
    );
    return {
      selection: matches.map((page) => page.id),
      message: matches.length
        ? `Found “${entry}” on ${matches.length} sample page(s)`
        : `No page titles contain “${entry}”`,
    };
  },
};
