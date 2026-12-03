/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  label: "Preview extracted PDF",
  apply({ selected, documentName }) {
    return {
      outputs: [
        {
          name: `${documentName}-selected.pdf`,
          pages: selected.map((page) => page.id),
        },
      ],
      message: `Prepared ${selected.length} selected pages as a separate PDF preview`,
    };
  },
};
