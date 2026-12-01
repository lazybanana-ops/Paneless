import { Brand } from "../components/Brand";
import { Faq } from "./Faq";
import { Hero } from "./Hero";
import { Principles } from "./Principles";
import { Privacy } from "./Privacy";
import { Project } from "./Project";
import { SiteHeader } from "./SiteHeader";
import { Toolkit } from "./Toolkit";
import "./LandingPage.css";

export function LandingPage() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Principles />
        <Toolkit />
        <Privacy />
        <Project />
        <Faq />
      </main>
      <footer className="page-container site-footer">
        <Brand />
        <p>A little freedom for your files.</p>
        <a href="#privacy">Private by design</a>
      </footer>
    </div>
  );
}
