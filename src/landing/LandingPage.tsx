import { SiteFooter } from "../components/SiteFooter";
import { Button } from "../components/MaterialControls";
import { useEffect } from "react";
import { Faq } from "./Faq";
import { Hero } from "./Hero";
import { Principles } from "./Principles";
import { Privacy } from "./Privacy";
import { Project } from "./Project";
import { SiteHeader } from "./SiteHeader";
import { Toolkit } from "./Toolkit";
import "./LandingPage.css";
import "../editor/feature-selection.css";
import "./LandingRefresh.css";

export function LandingPage({ section = "" }: { section?: string }) {
  useEffect(() => {
    if (section) document.getElementById(section)?.scrollIntoView();
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [section]);
  return (
    <div className="flow-shell landing-shell">
      <a
        className="skip-link"
        href="#main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("main")?.focus();
        }}
      >
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Principles />
        <Toolkit />
        <Project />
        <Privacy />
        <Faq />
        <section
          className="landing-cta page-container"
          aria-labelledby="start-title"
        >
          <div>
            <h2 id="start-title">Make a little room for your PDFs</h2>
            <p>Choose your tools and take the new workspace for a spin.</p>
          </div>
          <Button
            ripple={false}
            className="flow-button"
            onClick={() => {
              window.location.hash = "#tools";
            }}
          >
            Try the browser workspace <span aria-hidden="true">↗</span>
          </Button>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
