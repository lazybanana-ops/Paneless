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
  const selected = choices[group.id] ?? group.defaults;
  const tools = groupTools(group);

  function toggle(id: ToolId) {
    setChoices({
      ...choices,
      [group.id]: selected.includes(id)
        ? selected.filter((item) => item !== id)
        : [...selected, id],
    });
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
      <header className="flow-header">
        <Brand />
        <nav aria-label="Main navigation">
          <a href="#">Home</a>
          <a href="#tools" aria-current="page">
            Tools
          </a>
        </nav>
        <ThemeToggle />
      </header>
      <main className="flow-picker" id="flow-main" tabIndex={-1}>
        <div className="flow-intro">
          <p className="flow-eyebrow">Your PDF workspace</p>
          <h1>A place for the task at hand</h1>
          <p>Choose a tool group, then keep just the actions you need.</p>
        </div>
        <ol className="flow-steps" aria-label="Workspace setup">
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
            <p className="flow-help">
              <Icon name="check" /> Related actions, one workspace
            </p>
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
                <p>Make this workspace yours</p>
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
            <fieldset className="flow-tool-choices">
              <legend className="sr-only">Actions for {group.name}</legend>
              {tools.map((tool) => (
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
                  window.location.hash = workspaceHref(group, selected);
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
