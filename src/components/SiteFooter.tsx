import { Brand } from "./Brand";

export function SiteFooter() {
  return (
    <footer className="page-container site-footer">
      <Brand />
      <p>A little freedom for your files.</p>
      <a href="#privacy">Private by design</a>
    </footer>
  );
}
