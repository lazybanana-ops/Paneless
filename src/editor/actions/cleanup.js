/** @type {import("../workspaceAction").ToolScript} */ (
  document.currentScript
).workspaceAction = {
  setting: "Find pages",
  options: ["Blank pages", "Duplicate pages"],
  needsSelection: false,
  matches(pages, option) {
    return pages.filter((page, index) =>
      option === "Blank pages"
        ? page.template === 0 && !page.mark
        : pages
            .slice(0, index)
            .some(
              (other) =>
                (other.template ?? other.id) === (page.template ?? page.id) &&
                other.mark === page.mark &&
                other.size === page.size &&
                other.rotation === page.rotation,
            ),
    );
  },
  apply({ pages, selection, cleanupPages }) {
    const removed = new Set(cleanupPages.map((page) => page.id));
    return {
      pages: pages.filter((page) => !removed.has(page.id)),
      selection: selection.filter((id) => !removed.has(id)),
    };
  },
};
