import type { ReactNode } from "react";

export type IconName =
  | "file"
  | "lock"
  | "merge"
  | "split"
  | "rotate"
  | "reorder"
  | "image"
  | "code"
  | "check"
  | "moon"
  | "sun"
  | "menu"
  | "close"
  | "browser"
  | "desktop"
  | "mobile";
export function Icon({ name }: { name: IconName }) {
  const paths: Record<IconName, ReactNode> = {
    browser: (
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M7 6.5h.01M10 6.5h.01" />
      </>
    ),
    desktop: (
      <>
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path d="M8 21h8M12 17v4" />
      </>
    ),
    mobile: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M10 5h4M11 19h2" />
      </>
    ),
    file: (
      <>
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9Z" />
        <path d="M14 3v6h6M8 13h8M8 17h5" />
      </>
    ),
    lock: (
      <>
        <rect x="5" y="10" width="14" height="11" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3" />
      </>
    ),
    merge: <path d="M7 3v5c0 4 5 3 5 7v6M17 3v5c0 4-5 3-5 7M9 18l3 3 3-3" />,
    split: (
      <path d="M12 21v-6c0-4-6-3-6-7V3M12 15c0-4 6-3 6-7V3M3 6l3-3 3 3M15 6l3-3 3 3" />
    ),
    rotate: <path d="M20 10a8 8 0 1 0-1 7M20 4v6h-6" />,
    reorder: (
      <>
        <rect x="3" y="5" width="7" height="10" rx="1" />
        <rect x="14" y="9" width="7" height="10" rx="1" />
        <path d="M14 4h7m-3-3 3 3-3 3M10 20H3m3-3-3 3 3 3" />
      </>
    ),
    image: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8" cy="8" r="1.5" />
        <path d="m21 16-6-6L4 21" />
      </>
    ),
    code: <path d="m8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18" />,
    check: <path d="m5 12 4 4L19 6" />,
    moon: <path d="M21 12.8A8.5 8.5 0 1 1 11.2 3 6.7 6.7 0 0 0 21 12.8Z" />,
    sun: (
      <>
        <circle cx="12" cy="12" r="3.5" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
      </>
    ),
    menu: <path d="M4 6h16M4 12h16M4 18h16" />,
    close: <path d="m6 6 12 12M6 18 18 6" />,
  };
  return (
    <svg
      className="icon"
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}
