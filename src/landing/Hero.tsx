import { Button } from "../components/MaterialControls";
import { Icon } from "./Icon";
import { DocumentDemo } from "./DocumentDemo";

export function Hero() {
  return (
    <section className="hero page-container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="landing-kicker">A little freedom for your files</p>
        <h1 id="hero-title">
          Your PDFs.
          <br />
          Your workspace.
        </h1>
        <p className="hero-description">
          Bring documents together, put pages in order, and keep just the tools
          you need. All in one place.
        </p>
        <div className="hero-actions">
          <Button
            ripple={false}
            className="flow-button"
            onClick={() => {
              window.location.hash = "#tools";
            }}
          >
            Try the browser workspace <span aria-hidden="true">↗</span>
          </Button>
          <a className="landing-text-link" href="#platforms">
            Explore the app plans <span aria-hidden="true">→</span>
          </a>
        </div>
        <p className="hero-note">
          <Icon name="browser" />
          Browser preview now · Desktop & mobile planned
        </p>
      </div>
      <div className="hero-visual">
        <DocumentDemo />
        <p className="hero-visual-caption">
          A small preview. Select a page and try an action.
        </p>
      </div>
    </section>
  );
}
