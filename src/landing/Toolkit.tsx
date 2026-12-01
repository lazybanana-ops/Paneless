import { ToolIcon } from "../components/ToolIcon";
import type { IconName } from "./Icon";
import { ExpandMark } from "./ExpandMark";

const toolkit: {
  name: string;
  href?: string;
  icon: IconName;
  description: string;
  detail: string;
}[] = [
  {
    name: "Merge PDFs",
    href: "#tools/merge",
    icon: "merge",
    description: "Bring separate files together",
    detail: "Combine multiple PDFs into one document, in the order you choose.",
  },
  {
    name: "Split PDF",
    href: "#tools/split",
    icon: "split",
    description: "Keep only the pages you need",
    detail: "Extract a page range or separate a document into individual PDFs.",
  },
  {
    name: "Rotate PDF",
    href: "#tools/rotate",
    icon: "rotate",
    description: "Get every page the right way up",
    detail:
      "Turn individual pages or rotate the whole document in 90-degree steps.",
  },
  {
    name: "Reorder pages",
    href: "#tools/reorder",
    icon: "reorder",
    description: "Put your pages in their place",
    detail: "Arrange the pages of a PDF before saving a new copy.",
  },
  {
    name: "Images to PDF",
    href: "#tools/images-to-pdf",
    icon: "image",
    description: "Give your images one home",
    detail: "Combine JPG and PNG images into a PDF, with one image per page.",
  },
  {
    name: "PDF to images",
    href: "#tools/pdf-to-images",
    icon: "file",
    description: "Take your pages out of the PDF",
    detail: "Save PDF pages as images for sharing or using in other projects.",
  },
];

export function Toolkit() {
  return (
    <section
      className="tools-section section page-container"
      id="tools"
      aria-labelledby="tools-title"
    >
      <div className="section-heading">
        <h2 id="tools-title">
          Small tools.
          <br />
          Everyday possibilities.
        </h2>
        <div>
          <p>
            The essentials, thoughtfully done.
            <br />A focused toolkit for the PDFs in your day.
          </p>
          <span className="development-note">
            Merge and reorder are ready · more tools in development
          </span>
        </div>
      </div>
      <div className="tool-grid">
        {toolkit.map((tool) => (
          <details className="tool" key={tool.name}>
            <summary>
              <ToolIcon name={tool.icon} />
              <div>
                <h3>{tool.name}</h3>
                <p>{tool.description}</p>
              </div>
              <ExpandMark />
            </summary>
            <div className="tool-detail">
              <p>{tool.detail}</p>
              {tool.href ? (
                <a className="button button-primary" href={tool.href}>
                  Open {tool.name.toLowerCase()} tool
                </a>
              ) : (
                <span>Coming in the first release</span>
              )}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
