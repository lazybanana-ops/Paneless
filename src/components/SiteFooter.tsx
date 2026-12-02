import { Brand } from "./Brand";

export function SiteFooter() {
  return (
    <footer className="page-container site-footer">
      <div className="footer-brand">
        <Brand />
        <p>A little freedom for your files</p>
      </div>
      <nav aria-label="Footer navigation">
        <a href="#tools">Browser workspace</a>
        <a href="#platforms">Desktop & mobile plans</a>
        <a href="#privacy">Privacy</a>
      </nav>
      <p className="footer-note">Built one useful tool at a time</p>
    </footer>
  );
}
