import { Button, Card } from "../components/MaterialControls";
import { Icon } from "./Icon";

export function Project() {
  return (
    <section
      className="landing-platform-section"
      id="platforms"
      aria-labelledby="platforms-title"
    >
      <div className="page-container section">
        <div className="landing-section-heading" id="about">
          <div>
            <p className="landing-kicker">Where you work</p>
            <h2 id="platforms-title">
              Starting in your browser.
              <br />
              Growing with you.
            </h2>
          </div>
          <p>
            Paneless starts on the web. Dedicated desktop and mobile apps are
            planned next.
          </p>
        </div>
        <div className="landing-platform-grid">
          <Card
            shadow={false}
            className="landing-platform-card landing-platform-current"
          >
            <div className="landing-card-top">
              <Icon name="browser" />
              <span className="landing-availability">
                <i />
                Available to preview
              </span>
            </div>
            <h3>Browser</h3>
            <p>
              Explore the new workspace without installing anything. Choose your
              tools and try the flow with sample pages.
            </p>
            <Button
              ripple={false}
              className="flow-button"
              onClick={() => {
                window.location.hash = "#tools";
              }}
            >
              Open browser preview <span aria-hidden="true">↗</span>
            </Button>
            <div className="landing-platform-links">
              <a href="#tools/merge">Use merge PDFs</a>
              <a href="#tools/reorder">Use reorder pages</a>
            </div>
          </Card>
          <Card shadow={false} className="landing-platform-card">
            <div className="landing-card-top">
              <Icon name="desktop" />
              <span>Planned</span>
            </div>
            <h3>Desktop</h3>
            <p>
              A dedicated Paneless app for your computer. Supported systems and
              download details will be shared when it is ready.
            </p>
            <div className="landing-platform-status">
              Desktop app in the plans
              <span>Downloads are not available yet</span>
            </div>
          </Card>
          <Card shadow={false} className="landing-platform-card">
            <div className="landing-card-top">
              <Icon name="mobile" />
              <span>Planned</span>
            </div>
            <h3>Mobile</h3>
            <p>
              A dedicated Paneless app for your phone. Store availability and
              supported devices will be shared when it is ready.
            </p>
            <div className="landing-platform-status">
              Mobile app in the plans
              <span>Downloads are not available yet</span>
            </div>
          </Card>
        </div>
        <p className="landing-section-note">
          Desktop and mobile release dates have not been announced
        </p>
      </div>
    </section>
  );
}
