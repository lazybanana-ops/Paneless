import { Icon } from "./Icon";
import { DocumentDemo } from "./DocumentDemo";

export function Hero() {
  return (
    <section className="hero page-container" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">
          Your PDFs.
          <br />
          Your browser.
          <br />
          <span>Your business.</span>
        </h1>
        <p>
          Everyday PDF tools, without handing over your files. Merge, split,
          rotate, and rearrange — right where your documents belong.
        </p>
        <div className="hero-actions">
          <a className="button button-primary" href="#tools">
            Find your PDF tool
          </a>
          <a className="text-link" href="#privacy">
            Meet browser-only
          </a>
        </div>
        <p className="hero-note">
          <Icon name="check" />
          Free to use. No account. Just your files.
        </p>
      </div>
      <div className="hero-visual">
        <DocumentDemo />
      </div>
    </section>
  );
}
