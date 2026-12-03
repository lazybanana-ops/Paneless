/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Property",
  options: ["Title", "Author", "Subject"],
  entries: {
    Title: "Studio proposal",
    Author: "Form & Field",
    Subject: "Workspace design",
  },
  needsSelection: false,
  apply({ pages, option, entry }) {
    return {
      outputs: [
        {
          name: "Studio proposal.pdf",
          pages: pages.map((page) => page.id),
          summary: `${option} · ${entry}`,
        },
      ],
    };
  },
};
