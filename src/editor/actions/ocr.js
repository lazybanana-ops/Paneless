/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Scan language",
  options: ["English", "Spanish", "French"],
  apply({ pages, option, selected }) {
    return {
      outputs: [
        {
          name: "Studio proposal.pdf",
          pages: pages.map((page) => page.id),
          summary: `${option} OCR sample · ${selected.map((page) => page.title).join(" / ")}`,
        },
      ],
    };
  },
};
