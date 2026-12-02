import { Card } from "../components/MaterialControls";
import { Icon } from "./Icon";

export function Privacy() {
  return (
    <section
      className="landing-privacy section page-container"
      id="privacy"
      aria-labelledby="privacy-title"
    >
      <div className="landing-privacy-copy">
        <p className="landing-kicker">Your documents stay yours</p>
        <h2 id="privacy-title">
          Useful tools.
          <br />
          Fewer handoffs.
        </h2>
        <p>
          The current merge and reorder tools process PDFs on your device,
          inside your browser. No account or document upload is needed.
        </p>
        <p>
          That local approach is the foundation for Paneless as it grows beyond
          the browser.
        </p>
        <a className="landing-text-link" href="#faq">
          More about your files <span aria-hidden="true">→</span>
        </a>
      </div>
      <Card shadow={false} className="landing-privacy-card">
        <div className="landing-card-top">
          <Icon name="lock" />
          <span>Current browser tools</span>
        </div>
        <h3>On your device</h3>
        <ol>
          {[
            ["Open", "Choose PDFs from your device"],
            ["Edit", "Merge files or reorder pages locally"],
            ["Save", "Download a new copy of your PDF"],
          ].map(([title, copy], index) => (
            <li key={title}>
              <span>{index + 1}</span>
              <div>
                <strong>{title}</strong>
                <p>{copy}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="landing-privacy-footnote">
          The new workspace preview uses sample pages only
        </p>
      </Card>
    </section>
  );
}
