import type { IconName } from "../landing/Icon";

export type ToolId =
  | "merge"
  | "reorder"
  | "delete"
  | "rotate"
  | "extract"
  | "split"
  | "images-to-pdf"
  | "pdf-to-images"
  | "page-numbers"
  | "compress"
  | "fill-sign"
  | "redact"
  | "insert"
  | "duplicate"
  | "crop"
  | "blank"
  | "replace"
  | "annotate"
  | "forms"
  | "decorations"
  | "password"
  | "metadata"
  | "search"
  | "ocr"
  | "compare"
  | "cleanup";

export type PdfTool = {
  id: ToolId;
  name: string;
  description: string;
  detail: string;
  icon: IconName;
  ready: boolean;
};

export const firstReleaseTools: PdfTool[] = [
  {
    id: "merge",
    name: "Merge PDFs",
    description: "Bring separate files together",
    detail: "Combine multiple PDFs into one document, in the order you choose.",
    icon: "merge",
    ready: true,
  },
  {
    id: "reorder",
    name: "Reorder pages",
    description: "Put your pages in their place",
    detail: "Arrange the pages of a PDF before saving a new copy.",
    icon: "reorder",
    ready: true,
  },
  {
    id: "delete",
    name: "Delete pages",
    description: "Keep only what belongs",
    detail: "Select pages to remove before exporting a clean copy.",
    icon: "file",
    ready: false,
  },
  {
    id: "rotate",
    name: "Rotate pages",
    description: "Get every page the right way up",
    detail: "Turn individual pages or the whole document in 90-degree steps.",
    icon: "rotate",
    ready: false,
  },
  {
    id: "extract",
    name: "Extract pages",
    description: "Take a few pages with you",
    detail: "Choose the pages you need and save them as a new PDF.",
    icon: "split",
    ready: false,
  },
  {
    id: "split",
    name: "Split PDFs",
    description: "Break a document into parts",
    detail: "Split by page range or make one PDF per page.",
    icon: "split",
    ready: false,
  },
  {
    id: "images-to-pdf",
    name: "Images to PDF",
    description: "Give your images one home",
    detail: "Combine JPG and PNG images into a PDF, one image per page.",
    icon: "image",
    ready: false,
  },
  {
    id: "pdf-to-images",
    name: "PDF to images",
    description: "Take your pages out of the PDF",
    detail: "Save PDF pages as images for sharing or using elsewhere.",
    icon: "file",
    ready: false,
  },
  {
    id: "page-numbers",
    name: "Add page numbers",
    description: "Make long documents easier to scan",
    detail: "Add consistent page numbers to a new copy of your PDF.",
    icon: "file",
    ready: false,
  },
  {
    id: "compress",
    name: "Compress PDFs",
    description: "Make a lighter file",
    detail:
      "Reduce file size for easier sharing while keeping your document readable.",
    icon: "file",
    ready: false,
  },
  {
    id: "fill-sign",
    name: "Signatures & initials",
    description: "Sign a page or add your initials",
    detail: "Choose a sample signature or initials to place on selected pages.",
    icon: "lock",
    ready: false,
  },
  {
    id: "redact",
    name: "Redact content",
    description: "Hide sensitive information",
    detail:
      "Mark sensitive content for removal in a future local-only workflow.",
    icon: "lock",
    ready: false,
  },
  {
    id: "insert",
    name: "Insert pages",
    description: "Choose pages from another PDF",
    detail: "Choose pages from another PDF.",
    icon: "reorder",
    ready: false,
  },
  {
    id: "duplicate",
    name: "Duplicate pages",
    description: "Make copies of selected pages",
    detail: "Make copies of selected pages.",
    icon: "reorder",
    ready: false,
  },
  {
    id: "crop",
    name: "Crop and resize",
    description: "Adjust the page dimensions",
    detail: "Adjust the page dimensions.",
    icon: "file",
    ready: false,
  },
  {
    id: "blank",
    name: "Add blank pages",
    description: "Leave room for something new",
    detail: "Leave room for something new.",
    icon: "file",
    ready: false,
  },
  {
    id: "replace",
    name: "Replace pages",
    description: "Swap selected pages with another PDF",
    detail: "Swap selected pages with another PDF.",
    icon: "file",
    ready: false,
  },
  {
    id: "annotate",
    name: "Add annotations",
    description: "Add text, images, shapes, highlights, notes, and drawings",
    detail: "Add text, images, shapes, highlights, notes, and drawings.",
    icon: "file",
    ready: false,
  },
  {
    id: "forms",
    name: "Fill forms",
    description: "Complete document fields",
    detail: "Complete document fields.",
    icon: "file",
    ready: false,
  },
  {
    id: "decorations",
    name: "Headers, footers & watermarks",
    description: "Add running text, bookmarks, or a watermark",
    detail: "Add running text, bookmarks, or a watermark.",
    icon: "file",
    ready: false,
  },
  {
    id: "password",
    name: "Add or remove passwords",
    description: "Manage document access",
    detail: "Manage document access.",
    icon: "lock",
    ready: false,
  },
  {
    id: "metadata",
    name: "Edit metadata",
    description: "Set the title, author, and subject",
    detail: "Set the title, author, and subject.",
    icon: "file",
    ready: false,
  },
  {
    id: "search",
    name: "Search PDF text",
    description: "Find a word or phrase in your pages",
    detail: "Find a word or phrase in your pages.",
    icon: "file",
    ready: false,
  },
  {
    id: "ocr",
    name: "OCR scanned PDFs",
    description: "Make scanned pages searchable",
    detail: "Make scanned pages searchable.",
    icon: "file",
    ready: false,
  },
  {
    id: "compare",
    name: "Compare PDFs",
    description: "Review changes between two documents",
    detail: "Review changes between two documents.",
    icon: "file",
    ready: false,
  },
  {
    id: "cleanup",
    name: "Remove blank or duplicate pages",
    description: "Review unwanted pages before removal",
    detail: "Review unwanted pages before removal.",
    icon: "file",
    ready: false,
  },
];

export function getTool(id: string | undefined) {
  return firstReleaseTools.find((tool) => tool.id === id);
}

export function toolHref(id: ToolId) {
  return `#tools/${id}`;
}
