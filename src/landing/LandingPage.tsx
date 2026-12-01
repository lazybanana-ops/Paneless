import { SiteFooter } from "../components/SiteFooter";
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
      <SiteFooter />
    </div>
  );
}
