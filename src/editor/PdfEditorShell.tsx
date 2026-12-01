import type { ReactNode } from "react";
import { SiteFooter } from "../components/SiteFooter";
import { ToolIcon } from "../components/ToolIcon";
import { SiteHeader } from "../landing/SiteHeader";
import type { PdfTool } from "./toolCatalog";
import "./editor.css";

export function PdfEditorShell({
  tool,
  title,
  description,
  children,
}: {
  tool: PdfTool;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="editor-page page-container">
        <a className="text-link editor-back" href="#tools">
          ← All PDF tools
        </a>
        <header className="editor-heading">
          <ToolIcon name={tool.icon} />
          <div>
            <h1>{title}</h1>
            <p>{description}</p>
          </div>
        </header>
        {children}
        <p className="editor-privacy">
          Your files stay on this device. No uploads, no account.
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
