/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Access",
  options: ["Add password", "Remove password"],
  needsSelection: false,
  apply({ pages, option }) {
    return {
      outputs: [
        {
          name: "Studio proposal.pdf",
          pages: pages.map((page) => page.id),
          summary:
            option === "Add password"
              ? "Sample access · Password required"
              : "Sample access · Open access",
        },
      ],
    };
  },
};
