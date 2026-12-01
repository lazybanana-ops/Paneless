import { SiteFooter } from "../components/SiteFooter";
import { ToolIcon } from "../components/ToolIcon";
import { SiteHeader } from "../landing/SiteHeader";
import { firstReleaseTools, toolHref } from "./toolCatalog";
import "./feature-selection.css";

export function FeatureSelection() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" className="tools-picker page-container">
        <header className="tools-picker-heading">
          <a className="text-link" href="#">
            Back to home
          </a>
          <h1>What do you need to do with a PDF?</h1>
          <p>
            Choose one focused task. Your files open in the shared editor and
            stay in your browser from start to finish.
          </p>
        </header>

        <section aria-labelledby="ready-tools-title">
          <div className="tools-picker-section-heading">
            <h2 id="ready-tools-title">Start with a tool</h2>
            <span>12 workflows in the first release</span>
          </div>
          <div className="feature-list">
            {firstReleaseTools.map((tool) => (
              <a
                className={`feature-row${tool.ready ? " is-ready" : ""}`}
                href={toolHref(tool.id)}
                key={tool.id}
              >
                <ToolIcon name={tool.icon} />
                <span className="feature-row-copy">
                  <strong>{tool.name}</strong>
                  <span>{tool.description}</span>
                </span>
                <span className="feature-row-status">
                  {tool.ready ? "Open tool" : "Coming next"}
                  <span aria-hidden="true">→</span>
                </span>
              </a>
            ))}
          </div>
        </section>

        <aside className="tools-picker-note">
          <strong>Private by default.</strong>
          <span>
            FreeDF processes files locally in your browser. Nothing is sent to
            a server while you work.
          </span>
        </aside>
      </main>
      <SiteFooter />
    </div>
  );
}
