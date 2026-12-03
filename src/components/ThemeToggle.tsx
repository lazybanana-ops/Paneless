import { useState } from "react";
import { Icon } from "../landing/Icon";

type Theme = "light" | "dark";

const storageKey = "freedf-theme";

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // The theme still applies when storage is unavailable or blocked.
  }
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", theme === "dark" ? "#0b1724" : "#f3f9fd");
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(currentTheme);
  const dark = theme === "dark";
  const nextTheme = dark ? "light" : "dark";

  return (
    <button
      className="theme-toggle"
      type="button"
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
      aria-pressed={dark}
      onClick={(event) => {
        const root = document.documentElement;
        root.style.setProperty("--theme-transition-x", `${event.clientX}px`);
        root.style.setProperty("--theme-transition-y", `${event.clientY}px`);

        const viewTransitionDocument = document as Document & {
          startViewTransition?: (update: () => void) => unknown;
        };
        const update = () => {
          applyTheme(nextTheme);
          setTheme(nextTheme);
        };

        if (
          viewTransitionDocument.startViewTransition &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          viewTransitionDocument.startViewTransition(update);
        } else {
          update();
        }
      }}
    >
      <Icon name={dark ? "sun" : "moon"} />
      <span>{dark ? "Light" : "Dark"}</span>
    </button>
  );
}
