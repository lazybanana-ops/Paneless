import { useState } from "react";
import { Button, Card, Checkbox } from "../components/MaterialControls";
import { Brand } from "../components/Brand";
import { ThemeToggle } from "../components/ThemeToggle";
import { Icon } from "../landing/Icon";
import {
  groupTools,
  selectedTools,
  workspaceGroups,
  workspaceHref,
} from "./workspaceCatalog";
import type { ToolId } from "./toolCatalog";
import "./feature-selection.css";
import "./workspace-preview.css";

export function FeatureSelection() {
  const query = window.location.hash.split("?")[1] ?? "";
  const initialGroup =
    workspaceGroups.find(
      (group) => group.id === new URLSearchParams(query).get("group"),
    ) ?? workspaceGroups[0];
  const [group, setGroup] = useState(initialGroup);
  const [choices, setChoices] = useState<Record<string, ToolId[]>>({
    [initialGroup.id]: selectedTools(initialGroup, query),
  });
  const [showAllTools, setShowAllTools] = useState(false);
  const selected = choices[group.id] ?? group.defaults;
  const tools = groupTools(group);

  function toggle(id: ToolId) {
    setChoices((current) => ({
      ...current,
      [group.id]: selected.includes(id)
        ? selected.filter((item) => item !== id)
        : [...selected, id],
    }));
  }

  return (
    <div className="flow-shell">
      <a
        className="skip-link"
        href="#flow-main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("flow-main")?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="flow-header workspace-header">
        <Brand />
        <nav aria-label="Main navigation">
          <a href="#">Home</a>
          <a href="#tools" aria-current="page">
            Tools
          </a>
        </nav>
        <ThemeToggle />
      </header>
      <ol className="flow-steps workspace-flow-steps" aria-label="PDF workflow">
        <li aria-current="step">
          <span>1</span> Choose your tools
        </li>
        <li>
          <span>2</span> Work with your pages
        </li>
        <li>
          <span>3</span> Review your result
        </li>
      </ol>
      <main className="flow-picker" id="flow-main" tabIndex={-1}>
        <div className="flow-intro">
          <h1>Choose your PDF tools</h1>
          <p>Choose a tool group, then keep just the actions you need.</p>
        </div>
        <div className="flow-picker-grid">
          <section className="flow-groups" aria-labelledby="group-heading">
            <h2 id="group-heading">What are you working on?</h2>
            <div className="flow-group-list">
              {workspaceGroups.map((item) => (
                <button
                  key={item.id}
                  className={`flow-group${item.id === group.id ? " is-selected" : ""}`}
                  aria-pressed={item.id === group.id}
                  onClick={() => setGroup(item)}
                >
                  <Icon name={item.icon} />
                  <span>
                    <strong>{item.name}</strong>
                    <small>{item.description}</small>
                  </span>
                  <span aria-hidden="true">
                    {item.id === group.id ? "↗" : "→"}
                  </span>
                </button>
              ))}
            </div>
          </section>
          <Card
            shadow={false}
            className="flow-setup"
            aria-labelledby="setup-heading"
          >
            <div className="flow-setup-heading">
              <span className="flow-group-icon">
                <Icon name={group.icon} />
              </span>
              <div>
                <h2 id="setup-heading">{group.name}</h2>
                <p>{tools.length} available actions</p>
              </div>
            </div>
            <div className="flow-choice-heading">
              <span>Include these actions</span>
              <button
                className="flow-text-button"
                onClick={() =>
                  setChoices({
                    ...choices,
                    [group.id]:
                      selected.length === tools.length ? [] : [...group.tools],
                  })
                }
              >
                {selected.length === tools.length ? "Clear all" : "Select all"}
              </button>
            </div>
            <fieldset className="flow-tool-choices" id="pdf-tool-options">
              <legend className="sr-only">Actions for {group.name}</legend>
              {tools.slice(0, showAllTools ? undefined : 6).map((tool) => (
                <div
                  className={`flow-choice${selected.includes(tool.id) ? " is-checked" : ""}`}
                  key={tool.id}
                >
                  <Checkbox
                    id={`choose-${tool.id}`}
                    ripple={false}
                    checked={selected.includes(tool.id)}
                    onChange={() => toggle(tool.id)}
                    label={
                      <span>
                        <strong>{tool.name}</strong>
                        <small>{tool.description}</small>
                      </span>
                    }
                    containerProps={{ className: "flow-check-container" }}
                    labelProps={{ className: "flow-check-label" }}
                    className="flow-checkbox"
                  />
                </div>
              ))}
            </fieldset>
            {tools.length > 6 && (
              <button
                className="flow-text-button flow-show-more"
                aria-expanded={showAllTools}
                aria-controls="pdf-tool-options"
                onClick={() => setShowAllTools(value => !value)}
              >
                {showAllTools ? "Show fewer tools" : `View all ${tools.length} tools`}
              </button>
            )}
            <div className="flow-setup-footer">
              <p aria-live="polite">
                {selected.length
                  ? `${selected.length} ${selected.length === 1 ? "action" : "actions"} selected · change these anytime`
                  : "Choose at least one action to continue"}
              </p>
              <Button
                ripple={false}
                className="flow-button"
                disabled={!selected.length}
                onClick={() => {
                  const href = workspaceHref(group, selected);
                  sessionStorage.setItem("workspace-loading", "1");
                  window.history.pushState(null, "", href);
                  window.dispatchEvent(new PopStateEvent("popstate"));
                }}
              >
                Open {group.name.toLowerCase()}{" "}
                <span aria-hidden="true">→</span>
              </Button>
            </div>
          </Card>
        </div>
        <aside className="flow-preview-note">
          <Icon name="file" />
          <p>
            <strong>Try the new flow with a sample document</strong>
            <span>
              This design preview lets you explore the workspace. File
              processing and downloads are not connected.
            </span>
          </p>
        </aside>
        <footer className="flow-footer">
          <span>Paneless · A little freedom for your files</span>
          <a href="#privacy">About local processing</a>
        </footer>
      </main>
    </div>
  );
}
