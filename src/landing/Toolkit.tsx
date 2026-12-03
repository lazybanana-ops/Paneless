import { useState } from "react";
import { Card } from "../components/MaterialControls";
import { workspaceGroups, groupTools } from "../editor/workspaceCatalog";
import { Icon } from "./Icon";

export function Toolkit() {
  const [expandedGroups, setExpandedGroups] = useState<string[]>([]);
  return (
    <section
      className="landing-toolkit section page-container"
      id="features"
      aria-labelledby="tools-title"
    >
      <div className="landing-section-heading">
        <div>
          <p className="landing-kicker">A focused toolkit</p>
          <h2 id="tools-title">
            Related tools.
            <br />
            One place to work.
          </h2>
        </div>
        <p>
          Choose a workspace for the job. Add the actions you need and leave the
          rest out of the way.
        </p>
      </div>
      <div className="landing-tool-grid">
        {workspaceGroups.map((group, index) => (
          <Card
            shadow={false}
            className={`landing-tool-card${index === 0 ? " landing-tool-featured" : ""}`}
            key={group.id}
          >
            <div className="landing-card-top">
              <Icon name={group.icon} />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h3>{group.name}</h3>
            <p>{group.description}</p>
            <ul>
              {groupTools(group)
                .slice(0, expandedGroups.includes(group.id) ? undefined : 5)
                .map((tool) => (
                <li key={tool.id}>{tool.name}</li>
              ))}
            </ul>
            {groupTools(group).length > 5 && (
              <button
                className="landing-tool-more"
                aria-expanded={expandedGroups.includes(group.id)}
                onClick={() => setExpandedGroups(current => current.includes(group.id)
                  ? current.filter(id => id !== group.id)
                  : [...current, group.id])}
              >
                {expandedGroups.includes(group.id) ? "Show fewer" : "View more"}
              </button>
            )}
            <a className="landing-text-link" href={`#tools?group=${group.id}`}>
              Explore {group.name.toLowerCase()}{" "}
              <span aria-hidden="true">→</span>
            </a>
          </Card>
        ))}
      </div>
      <p className="landing-section-note">
        The new workspaces use sample documents while the design is being
        developed
      </p>
    </section>
  );
}
