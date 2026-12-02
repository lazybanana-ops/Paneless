import { Brand } from "../components/Brand";
import { ThemeToggle } from "../components/ThemeToggle";
import { useRef, useState } from "react";
import { Icon } from "./Icon";
import { Button } from "../components/MaterialControls";

const navigation = [
  { href: "#features", label: "Tools" },
  { href: "#platforms", label: "Apps" },
  { href: "#privacy", label: "Privacy" },
  { href: "#faq", label: "FAQs" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <Brand />
        <nav
          id="main-nav"
          aria-label="Main navigation"
          className={menuOpen ? "nav is-open" : "nav"}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setMenuOpen(false);
              menuButton.current?.focus();
            }
          }}
        >
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
        <Button
          ripple={false}
          className="button button-dark header-cta"
          onClick={() => {
            window.location.hash = "#tools";
          }}
        >
          Open in browser <span aria-hidden="true">↗</span>
        </Button>
        <Button
          ripple={false}
          className="menu-toggle"
          ref={menuButton}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen(!menuOpen)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setMenuOpen(false);
          }}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </Button>
      </div>
    </header>
  );
}
