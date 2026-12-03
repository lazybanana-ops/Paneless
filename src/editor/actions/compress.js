/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Compression level",
  options: ["Smallest file", "Balanced", "Best quality"],
  defaultOption: "Balanced",
  needsSelection: false,
  apply({ pages, option }) {
    return {
      outputs: [
        {
          name: "Studio proposal-compressed.pdf",
          pages: pages.map((page) => page.id),
        },
      ],
      message: `${option} compression selected. File size will be available when processing is connected.`,
    };
  },
};
