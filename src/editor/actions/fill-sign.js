/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Signature style",
  options: ["Signature", "Initials"],
  label: "Apply to sample pages",
  note: "Try a sample signature from Alex Morgan on the selected pages.",
  apply({ pages, selection, option }) {
    return {
      pages: pages.map((page) =>
        selection.includes(page.id)
          ? {
              ...page,
              style: option,
              mark: option === "Signature" ? "Alex Morgan" : "AM",
            }
          : page,
      ),
    };
  },
};
