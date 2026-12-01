import { Brand } from "../components/Brand";
import { ThemeToggle } from "../components/ThemeToggle";
import { useState } from "react";
import { Icon } from "./Icon";

const navigation = [
  { href: "#tools", label: "The tools" },
  { href: "#privacy", label: "Why local?" },
  { href: "#about", label: "The project" },
  { href: "#faq", label: "FAQs" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <Brand />
        <nav
          id="main-nav"
          aria-label="Main navigation"
          className={menuOpen ? "nav is-open" : "nav"}
        >
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <ThemeToggle />
        <a className="button button-dark header-cta" href="#tools">
          Explore tools
        </a>
        <button
          className="menu-toggle"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
      </div>
    </header>
  );
}
