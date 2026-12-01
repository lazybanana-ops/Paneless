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
  | "redact";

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
    detail: "Reduce file size for easier sharing while keeping your document readable.",
    icon: "file",
    ready: false,
  },
  {
    id: "fill-sign",
    name: "Fill and sign",
    description: "Finish forms in your browser",
    detail: "Fill supported form fields and add a signature before downloading.",
    icon: "lock",
    ready: false,
  },
  {
    id: "redact",
    name: "Redact content",
    description: "Hide sensitive information",
    detail: "Mark sensitive content for removal in a future local-only workflow.",
    icon: "lock",
    ready: false,
  },
];

export function getTool(id: string | undefined) {
  return firstReleaseTools.find((tool) => tool.id === id);
}

export function toolHref(id: ToolId) {
  return `#tools/${id}`;
}
