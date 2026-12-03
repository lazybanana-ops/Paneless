/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Compare with",
  options: ["Project notes.pdf", "Previous proposal.pdf"],
  needsSelection: false,
  apply({ pages, option }) {
    return {
      outputs: [
        {
          name: "Studio proposal.pdf",
          pages: pages.map((page) => page.id),
          summary:
            option === "Project notes.pdf"
              ? `Page count · ${pages.length} in the proposal, 2 in Project notes.pdf`
              : "Page 4 · Schedule revised from four weeks to six",
        },
      ],
    };
  },
};
