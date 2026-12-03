import { previewOptions, settingLabels } from "./previewOptions";
import sampleImage from "../assets/Logo.png";
import { useEffect, useRef, useState } from "react";
import { Button, Checkbox } from "../components/MaterialControls";
import { Brand } from "../components/Brand";
import { ThemeToggle } from "../components/ThemeToggle";
import { Icon } from "../landing/Icon";
import { getTool, type ToolId } from "./toolCatalog";
import {
  groupTools,
  selectedTools,
  workspaceHref,
  type WorkspaceGroup,
} from "./workspaceCatalog";
import "./feature-selection.css";
import "./workspace-preview.css";

type SamplePage = {
  id: number;
  title: string;
  rotation: number;
  mark?: string;
  template?: number;
  size?: string;
  source?: string;
  style?: string;
  merged?: boolean;
};
type Output = { name: string; pages: number[]; summary?: string };
type Snapshot = { pages: SamplePage[]; outputs: Output[]; selection: number[] };
const originalPages: SamplePage[] = [
  "Project proposal",
  "The brief",
  "Scope of work",
  "Timeline",
  "Investment",
  "Next steps",
].map((title, index) => ({ id: index + 1, title, rotation: 0 }));
const appendixPages: SamplePage[] = [
  { id: 7, title: "References", rotation: 0 },
  { id: 8, title: "Project notes", rotation: 0 },
];

function Paper({ page }: { page: SamplePage }) {
  const template = page.template ?? page.id;
  const paperStyle = { transform: `rotate(${page.rotation}deg)` };
  if (!template)
    return (
      <div className="sample-paper" style={paperStyle}>
        {page.mark && (
          <div className="sample-mark" data-style={page.style}>
            {page.mark}
          </div>
        )}
      </div>
    );
  return (
    <div
      className={`sample-paper sample-paper-${template === 1 ? "cover" : "body"}`}
      style={paperStyle}
      aria-hidden="true"
    >
      <div className="sample-paper-top">
        <span>FORM & FIELD</span>
        <span>2026</span>
      </div>
      {template === 1 ? (
        <>
          <div className="sample-cover-mark">
            <span />
            <span />
            <span />
          </div>
          <div className="sample-cover-title">
            A considered
            <br />
            place to work
          </div>
          <p>
            Studio workspace
            <br />
            Project proposal
          </p>
        </>
      ) : (
        <>
          <h3>{page.title}</h3>
          <p className="sample-paper-caption">Studio workspace / Proposal</p>
          <div className="sample-lines">
            <i />
            <i />
            <i />
          </div>
          {template % 3 === 0 ? (
            <div className="sample-table">
              {["Discovery", "Design", "Delivery"].map((label) => (
                <div key={label}>
                  <span>{label}</span>
                  <span>Included</span>
                </div>
              ))}
            </div>
          ) : template % 2 === 0 ? (
            <div className="sample-diagram">
              <span />
              <span />
              <span />
            </div>
          ) : (
            <div className="sample-quote">
              Room for
              <br />
              better work.
            </div>
          )}
          <div className="sample-lines">
            <i />
            <i />
            <i />
            <i />
          </div>
        </>
      )}
      {page.mark && (
        <div
          className={`sample-mark${page.mark === "Redacted" ? " sample-redaction" : ""}`}
          data-style={page.style}
        >
          {page.style === "Image" ? (
            <img src={sampleImage} alt="" width="36" height="36" />
          ) : page.style === "Drawing" ? (
            <svg viewBox="0 0 90 20" width="90" height="20" aria-hidden="true">
              <path
                d="M3 15 Q18 2 19 10 T39 9 T54 10 Q60 4 65 12 L86 9"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          ) : (
            page.mark
          )}
        </div>
      )}
      <div className="sample-paper-bottom">
        <span>Form & Field Studio</span>
        <span>{String(template).padStart(2, "0")}</span>
      </div>
    </div>
  );
}

export default function WorkspacePreview({
  group,
  query,
  onRouteChange,
  onReady,
}: {
  group: WorkspaceGroup;
  query: string;
  onRouteChange: (href: string) => void;
  onReady: () => void;
}) {
  const enabled = selectedTools(group, query);
  const [preferredTool, setPreferredTool] = useState<ToolId>(enabled[0]);
  const active = enabled.includes(preferredTool) ? preferredTool : enabled[0];
  const [configuring, setConfiguring] = useState(false);
  const [pages, setPages] = useState<SamplePage[]>(originalPages);
  const [selection, setSelection] = useState<number[]>([]);
  const [history, setHistory] = useState<Snapshot[]>([]);
  const [outputs, setOutputs] = useState<Output[]>([]);
  const [reviewing, setReviewing] = useState(false);
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (reviewing) reviewHeading.current?.focus();
  }, [reviewing]);
  const [message, setMessage] = useState(
    "Choose an action, then select the pages you want to work with.",
  );
  const [settings, setSettings] = useState<Record<string, string>>({});
  const option = settings[active] ?? previewOptions[active]?.[0] ?? "";
  const [format, setFormat] = useState("PNG");
  const [compression, setCompression] = useState("Balanced");
  const tools = groupTools(group);
  const tool = getTool(active)!;
  useEffect(() => {
    onReady();
  }, [onReady]);
  const selected = pages.filter((page) => selection.includes(page.id));
  const appendixAdded = pages.some((page) => page.merged);
  const [entries, setEntries] = useState<Record<string, string>>({});
  const fieldKey = active === "search" ? active : active + "/" + option;
  const examples: Record<string, string> = {
    Name: "Alex Morgan",
    Date: "12 December 2026",
    Address: "18 Studio Lane",
    Title: "Studio proposal",
    Author: "Form & Field",
    Subject: "Workspace design",
    Text: "For review",
    Note: "Confirm with studio",
    Header: "Studio proposal",
    Footer: "Form & Field",
    Watermark: "Draft",
    Bookmark: "Project overview",
  };
  const initialEntry = active === "search" ? "proposal" : examples[option];
  const entry = entries[fieldKey] ?? initialEntry ?? "";
  const cleanupPages = pages.filter((page, index) =>
    option === "Blank pages"
      ? page.template === 0 && !page.mark
      : pages
          .slice(0, index)
          .some(
            (other) =>
              (other.template ?? other.id) === (page.template ?? page.id) &&
              other.mark === page.mark &&
              other.size === page.size &&
              other.rotation === page.rotation,
          ),
  );
  const pageIndex =
    selection.length === 1
      ? pages.findIndex((page) => page.id === selection[0])
      : -1;
  const splitPoints = pages.flatMap((page, index) =>
    selection.includes(page.id) && index < pages.length - 1 ? [index + 1] : [],
  );
  const result: Output[] = outputs.length
    ? outputs
    : [
        {
          name: "Studio proposal-edited.pdf",
          pages: pages.map((page) => page.id),
        },
      ];

  function checkpoint() {
    setHistory((current) => [...current, { pages, outputs, selection }]);
    setOutputs([]);
  }
  function toggleTool(id: ToolId) {
    const next = enabled.includes(id)
      ? enabled.filter((item) => item !== id)
      : tools
          .filter((item) => enabled.includes(item.id) || item.id === id)
          .map((item) => item.id);
    if (!next.length) return;
    setPreferredTool(next.includes(active) ? active : next[0]);
    onRouteChange(workspaceHref(group, next));
  }
  function togglePage(id: number) {
    setSelection((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  }
  function undo() {
    const previous = history.at(-1);
    if (!previous) return;
    setPages(previous.pages);
    setOutputs(previous.outputs);
    setSelection(previous.selection);
    setHistory((current) => current.slice(0, -1));
    setMessage("Last preview change undone");
  }
  function applyAction() {
    if (active === "search") {
      const matches = pages.filter((page) =>
        option === "Match case"
          ? page.title.includes(entry)
          : page.title.toLowerCase().includes(entry.toLowerCase()),
      );
      setSelection(matches.map((page) => page.id));
      setMessage(
        matches.length
          ? `Found “${entry}” on ${matches.length} sample page(s)`
          : `No page titles contain “${entry}”`,
      );
      return;
    }
    checkpoint();
    let nextId = Math.max(...pages.map((page) => page.id)) + 1;
    if (previewOptions[active]) {
      if (active === "duplicate") {
        const copies = option === "Two copies" ? 2 : 1;
        setPages(
          pages.flatMap((page) =>
            selection.includes(page.id)
              ? [
                  page,
                  ...Array.from({ length: copies }, () => ({
                    ...page,
                    template: page.template ?? page.id,
                    id: nextId++,
                  })),
                ]
              : [page],
          ),
        );
      } else if (active === "blank" || active === "insert") {
        const next = [...pages];
        const blank = active === "blank";
        const position =
          pageIndex < 0
            ? pages.length
            : pageIndex + Number(option !== "Before selected page");
        next.splice(position, 0, {
          id: nextId,
          title: blank ? "Blank page" : "References",
          rotation: 0,
          template: blank ? 0 : 7,
          size: blank ? option : undefined,
          source: blank ? undefined : "Project notes.pdf",
        });
        setPages(next);
        setSelection([nextId]);
      } else if (active === "cleanup") {
        const removed = new Set(cleanupPages.map((page) => page.id));
        setPages(pages.filter((page) => !removed.has(page.id)));
        setSelection(selection.filter((id) => !removed.has(id)));
      } else if (["password", "metadata", "ocr", "compare"].includes(active)) {
        const summaries: Record<string, string> = {
          password:
            option === "Add password"
              ? "Sample access · Password required"
              : "Sample access · Open access",
          metadata: `${option} · ${entry}`,
          ocr: `${option} OCR sample · ${selected.map((page) => page.title).join(" / ")}`,
          compare:
            option === "Project notes.pdf"
              ? `Page count · ${pages.length} in the proposal, 2 in Project notes.pdf`
              : "Page 4 · Schedule revised from four weeks to six",
        };
        setOutputs([
          {
            name: "Studio proposal.pdf",
            pages: pages.map((page) => page.id),
            summary: summaries[active],
          },
        ]);
        setReviewing(true);
      } else {
        const marks: Record<string, string> = {
          Signature: "Alex Morgan",
          Initials: "AM",
          Image: "Studio image",
          Shape: "Rectangle",
          Highlight: "Highlighted passage",
          Drawing: "Freehand stroke",
        };
        setPages(
          pages.map((page) => {
            if (!selection.includes(page.id)) return page;
            if (active === "crop") return { ...page, size: option };
            if (active === "replace")
              return {
                ...page,
                title: option,
                template: option === "References" ? 7 : 8,
                source: "Project notes.pdf",
                mark: undefined,
              };
            return {
              ...page,
              style: option,
              mark:
                active === "forms"
                  ? `${option} · ${entry}`
                  : entry || marks[option] || option,
            };
          }),
        );
      }
      setMessage(`${tool.name} · ${option} preview`);
    } else if (active === "merge") {
      setPages([
        ...pages,
        ...appendixPages.map((page) => ({
          ...page,
          id: nextId++,
          template: page.id,
          merged: true,
          source: "Project notes.pdf",
        })),
      ]);
      setMessage("Added 2 pages from Project notes.pdf to the sample document");
    } else if (active === "delete") {
      setPages(pages.filter((page) => !selection.includes(page.id)));
      setSelection([]);
      setMessage(
        `Removed ${selection.length} sample ${selection.length === 1 ? "page" : "pages"}. You can undo this change.`,
      );
    } else if (active === "rotate") {
      setPages(
        pages.map((page) =>
          selection.includes(page.id)
            ? { ...page, rotation: (page.rotation + 90) % 360 }
            : page,
        ),
      );
      setMessage(
        `Rotated ${selection.length} selected ${selection.length === 1 ? "page" : "pages"}`,
      );
    } else if (active === "split") {
      const boundaries = [0, ...splitPoints, pages.length];
      setOutputs(
        boundaries.slice(1).map((end, index) => ({
          name: `Studio proposal-part-${index + 1}.pdf`,
          pages: pages.slice(boundaries[index], end).map((page) => page.id),
        })),
      );
      setMessage(
        `Prepared a preview of ${boundaries.length - 1} separate PDFs`,
      );
      setReviewing(true);
    } else if (active === "extract") {
      setOutputs([
        {
          name: "Studio proposal-selected.pdf",
          pages: selected.map((page) => page.id),
        },
      ]);
      setMessage(
        `Prepared ${selection.length} selected pages as a separate PDF preview`,
      );
      setReviewing(true);
    } else if (["page-numbers", "fill-sign", "redact"].includes(active)) {
      setPages(
        pages.map((page, index) =>
          selection.includes(page.id)
            ? {
                ...page,
                style: undefined,
                mark:
                  active === "redact"
                    ? "Redacted"
                    : active === "fill-sign"
                      ? "Alex Morgan · sample signature"
                      : `Page ${index + 1}`,
              }
            : page,
        ),
      );
      setMessage(
        "Sample appearance updated. No real document has been edited.",
      );
    } else {
      setOutputs(
        active === "pdf-to-images"
          ? selected.map((page) => ({
              name: `Studio proposal-page-${page.id}.${format.toLowerCase()}`,
              pages: [page.id],
            }))
          : [
              {
                name:
                  active === "compress"
                    ? "Studio proposal-compressed.pdf"
                    : "Studio images.pdf",
                pages: pages.map((page) => page.id),
              },
            ],
      );
      setMessage(
        active === "compress"
          ? `${compression} compression selected. File size will be available when processing is connected.`
          : "Output names shown for preview only",
      );
      setReviewing(true);
    }
  }
  function movePage(direction: number) {
    if (
      pageIndex < 0 ||
      pageIndex + direction < 0 ||
      pageIndex + direction >= pages.length
    )
      return;
    checkpoint();
    const next = [...pages];
    [next[pageIndex], next[pageIndex + direction]] = [
      next[pageIndex + direction],
      next[pageIndex],
    ];
    setPages(next);
    setMessage(
      `Original page ${selection[0]} moved to position ${pageIndex + direction + 1}`,
    );
  }
  const needsSelection = ![
    "merge",
    "compress",
    "images-to-pdf",
    "blank",
    "search",
    "compare",
    "metadata",
    "password",
    "cleanup",
  ].includes(active);
  const actionDisabled =
    (needsSelection && !selection.length) ||
    (initialEntry !== undefined && !entry.trim()) ||
    (active === "insert" && selection.length !== 1) ||
    (active === "cleanup" &&
      (!cleanupPages.length || cleanupPages.length === pages.length)) ||
    (active === "merge" && appendixAdded) ||
    (active === "delete" && selection.length === pages.length) ||
    (active === "split" && !splitPoints.length);
  const actionLabel =
    active === "merge"
      ? appendixAdded
        ? "Sample PDF added"
        : "Add sample PDF"
      : active === "delete"
        ? "Delete selected pages"
        : active === "rotate"
          ? "Rotate 90°"
          : active === "split"
            ? "Preview split"
            : active === "extract"
              ? "Preview extracted PDF"
              : ["page-numbers", "fill-sign", "redact"].includes(active)
                ? "Apply to sample pages"
                : "Preview result";

  return (
    <div className="flow-shell workspace-shell">
      <a
        className="skip-link"
        href="#workspace-main"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("workspace-main")?.focus();
        }}
      >
        Skip to content
      </a>
      <header className="flow-header workspace-header">
        <Brand />
        <span className="workspace-header-divider" />
        <a
          className="workspace-back"
          href={`#tools?group=${group.id}&tools=${enabled.join(",")}`}
        >
          ← All tools
        </a>
        <span className="workspace-header-title">{group.name}</span>
        <ThemeToggle />
      </header>
      <ol className="flow-steps workspace-flow-steps" aria-label="PDF workflow">
        <li className="is-complete">
          <span aria-hidden="true">✓</span> Choose your tools
        </li>
        <li aria-current={reviewing ? undefined : "step"}>
          <span>2</span> Work with your pages
        </li>
        <li aria-current={reviewing ? "step" : undefined}>
          <span>3</span> Review your result
        </li>
      </ol>
      <div className="workspace-preview-banner">
        <span>Design preview</span>
        <p>Explore with sample pages · no files are uploaded or downloaded</p>
      </div>
      <div className="workspace-layout">
        <aside className="workspace-sidebar" aria-label="Workspace tools">
          <div className="workspace-sidebar-title">
            <Icon name={group.icon} />
            <h1>{group.name}</h1>
          </div>
          <p className="workspace-sidebar-caption">Your selected actions</p>
          <nav className="workspace-actions" aria-label="Selected actions">
            {tools
              .filter((item) => enabled.includes(item.id))
              .map((item) => (
                <button
                  key={item.id}
                  aria-pressed={active === item.id && !reviewing}
                  onClick={() => {
                    setPreferredTool(item.id);
                    setReviewing(false);
                  }}
                >
                  <Icon name={item.icon} />
                  <span>{item.name}</span>
                  {active === item.id && !reviewing && (
                    <span className="workspace-active-dot" />
                  )}
                </button>
              ))}
          </nav>
          <button
            className="workspace-configure"
            aria-expanded={configuring}
            aria-controls="workspace-tool-settings"
            onClick={() => setConfiguring(!configuring)}
          >
            <span>{configuring ? "Done choosing tools" : "Change tools"}</span>
            <span aria-hidden="true">{configuring ? "−" : "+"}</span>
          </button>
          {configuring && (
            <fieldset
              id="workspace-tool-settings"
              className="workspace-tool-settings"
            >
              <legend className="sr-only">Visible actions</legend>
              <p>Keep at least one action</p>
              {tools.map((item) => (
                <Checkbox
                  key={item.id}
                  id={`enable-${item.id}`}
                  ripple={false}
                  checked={enabled.includes(item.id)}
                  disabled={enabled.length === 1 && enabled.includes(item.id)}
                  onChange={() => toggleTool(item.id)}
                  label={item.name}
                  className="flow-checkbox"
                  containerProps={{ className: "flow-check-container" }}
                  labelProps={{ className: "flow-check-label" }}
                />
              ))}
            </fieldset>
          )}
          <div className="workspace-sidebar-bottom">
            <Icon name="file" />
            <p>
              <strong>One document, one place</strong>
              <span>Switch actions and keep your page selection.</span>
            </p>
          </div>
        </aside>
        <main className="workspace-main" id="workspace-main" tabIndex={-1}>
          <header className="workspace-document-heading">
            <div>
              <p className="flow-eyebrow">Sample document</p>
              <h2>
                Studio proposal<span>.pdf</span>
              </h2>
              <p>
                {pages.length} pages <span aria-hidden="true">·</span>{" "}
                {history.length
                  ? `${history.length} preview ${history.length === 1 ? "change" : "changes"}`
                  : "Ready to explore"}
              </p>
            </div>
            <Button
              ripple={false}
              className="flow-button"
              onClick={() => setReviewing(!reviewing)}
            >
              {reviewing ? "Back to pages" : "Review result"}
              <span aria-hidden="true">→</span>
            </Button>
          </header>
          <div className="workspace-content">
            <section
              className="workspace-canvas"
              aria-label={reviewing ? "Result preview" : "Document pages"}
            >
              {reviewing ? (
                <div className="workspace-review">
                  <div className="workspace-review-heading">
                    <Icon name="check" />
                    <h3 ref={reviewHeading} tabIndex={-1}>
                      Your result, before saving
                    </h3>
                  </div>
                  <p>
                    {result.length} {result.length === 1 ? "file" : "files"} in
                    this preview. Your original document would stay unchanged.
                  </p>
                  <ul>
                    {result.map((file) => (
                      <li key={file.name}>
                        <Icon name="file" />
                        <div>
                          <strong>{file.name}</strong>
                          {file.summary && <p>{file.summary}</p>}
                          <span>
                            {file.pages.length}{" "}
                            {file.pages.length === 1 ? "page" : "pages"} · page
                            order{" "}
                            {file.pages
                              .map((id) => {
                                const page = pages.find(
                                  (item) => item.id === id,
                                );
                                const ref = page?.template ?? id;
                                return ref ? String(ref) : "blank";
                              })
                              .join(", ")}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="workspace-review-note">
                    <strong>Preview only</strong>
                    <p>
                      Download will be available when PDF processing is
                      connected.
                    </p>
                  </div>
                  <Button
                    ripple={false}
                    className="flow-button flow-button-secondary"
                    onClick={() => setReviewing(false)}
                  >
                    Continue editing
                  </Button>
                </div>
              ) : (
                <>
                  <div className="workspace-selection-bar">
                    <label>
                      <input
                        type="checkbox"
                        checked={selection.length === pages.length}
                        ref={(input) => {
                          if (input)
                            input.indeterminate =
                              selection.length > 0 &&
                              selection.length < pages.length;
                        }}
                        onChange={() =>
                          setSelection(
                            selection.length === pages.length
                              ? []
                              : pages.map((page) => page.id),
                          )
                        }
                      />
                      {selection.length
                        ? `${selection.length} selected`
                        : "Select all pages"}
                    </label>
                    <div>
                      <button onClick={undo} disabled={!history.length}>
                        Undo
                      </button>
                      <span>{pages.length} pages</span>
                    </div>
                  </div>
                  <div className="workspace-page-grid">
                    {pages.map((page, index) => (
                      <div className="workspace-page-item" key={page.id}>
                        <button
                          className={`workspace-page${selection.includes(page.id) ? " is-selected" : ""}`}
                          aria-pressed={selection.includes(page.id)}
                          aria-label={`Select page ${page.id}: ${page.title}`}
                          onClick={() => togglePage(page.id)}
                        >
                          <span className="workspace-page-check">
                            {selection.includes(page.id) && (
                              <Icon name="check" />
                            )}
                          </span>
                          <div
                            className="sample-paper-frame"
                            style={{
                              aspectRatio:
                                page.size === "Square"
                                  ? "1"
                                  : page.size?.startsWith("Letter")
                                    ? "8.5 / 11"
                                    : undefined,
                            }}
                          >
                            <Paper page={page} />
                          </div>
                        </button>
                        <div className="workspace-page-meta">
                          <span>
                            {index + 1}
                            <span className="workspace-page-title">
                              {page.title}
                            </span>
                          </span>
                          <span title="Source page">
                            {page.template === 0
                              ? "Blank"
                              : `p. ${page.template ?? page.id}`}
                          </span>
                        </div>
                        {page.source && (
                          <span className="workspace-page-source">
                            {page.source}
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="workspace-page-hint">
                    <span>
                      Select pages to apply an action. The p. labels keep track
                      of their original order.
                    </span>
                  </div>
                </>
              )}
            </section>
            <aside
              className="workspace-inspector"
              aria-labelledby="action-heading"
            >
              <p className="workspace-inspector-caption">
                {reviewing ? "Output summary" : "Current action"}
              </p>
              <h2 id="action-heading">
                {reviewing ? "Ready to review" : tool.name}
              </h2>
              {reviewing ? (
                <>
                  <p>
                    Check the file names and page order before returning to your
                    workspace.
                  </p>
                  <dl>
                    <div>
                      <dt>Output files</dt>
                      <dd>{result.length}</dd>
                    </div>
                    <div>
                      <dt>Total pages</dt>
                      <dd>
                        {result.reduce(
                          (sum, file) => sum + file.pages.length,
                          0,
                        )}
                      </dd>
                    </div>
                  </dl>
                </>
              ) : (
                <>
                  <p>
                    {active === "split"
                      ? "Select the last page of each part. A new PDF starts after each selected page."
                      : active === "reorder"
                        ? "Select one page, then move it earlier or later in the document."
                        : tool.detail}
                  </p>
                  {active === "merge" ? (
                    <div className="workspace-merge-source">
                      <Icon name="file" />
                      <strong>Project notes.pdf</strong>
                      <span>2 sample pages · added at the end</span>
                      <div className="workspace-mini-pages">
                        <span>7</span>
                        <span>8</span>
                      </div>
                    </div>
                  ) : active === "compress" ? (
                    <fieldset className="workspace-options">
                      <legend>Compression level</legend>
                      {["Smallest file", "Balanced", "Best quality"].map(
                        (value) => (
                          <label key={value}>
                            <input
                              type="radio"
                              name="compression"
                              checked={compression === value}
                              onChange={() => setCompression(value)}
                            />
                            {value}
                          </label>
                        ),
                      )}
                      <p>Size estimates appear after processing.</p>
                    </fieldset>
                  ) : active === "images-to-pdf" ? (
                    <div className="workspace-action-note">
                      For this preview, the six sample pages represent your
                      selected images, one per page.
                    </div>
                  ) : needsSelection ? (
                    <div className="workspace-selection-summary">
                      <span>Selected pages</span>
                      <strong>
                        {selected.length
                          ? selected.map((page) => page.id).join(", ")
                          : "None selected"}
                      </strong>
                      <p>
                        {active === "split"
                          ? `${splitPoints.length + 1} output ${splitPoints.length ? "files" : "file"}`
                          : `${selected.length} of ${pages.length} pages`}
                      </p>
                    </div>
                  ) : null}
                  {previewOptions[active] && (
                    <label className="workspace-format">
                      {settingLabels[active]}
                      <select
                        value={option}
                        onChange={(e) =>
                          setSettings({ ...settings, [active]: e.target.value })
                        }
                      >
                        {previewOptions[active].map((value) => (
                          <option key={value}>{value}</option>
                        ))}
                      </select>
                    </label>
                  )}
                  {initialEntry !== undefined && (
                    <label className="workspace-format">
                      {active === "search"
                        ? "Search sample page titles"
                        : option + " text"}
                      <input
                        value={entry}
                        onChange={(e) =>
                          setEntries({ ...entries, [fieldKey]: e.target.value })
                        }
                      />
                    </label>
                  )}
                  {active === "cleanup" && (
                    <p>
                      {cleanupPages.length
                        ? "Pages to remove: " +
                          cleanupPages
                            .map((page) => pages.indexOf(page) + 1)
                            .join(", ")
                        : "No matches. Add a blank page or duplicate a page to try cleanup."}
                    </p>
                  )}
                  {active === "insert" && (
                    <p>Select one page for the insertion point.</p>
                  )}
                  {active === "pdf-to-images" && (
                    <label className="workspace-format">
                      Image format
                      <select
                        value={format}
                        onChange={(event) => setFormat(event.target.value)}
                      >
                        <option>PNG</option>
                        <option>JPG</option>
                      </select>
                    </label>
                  )}
                  {active === "redact" && (
                    <p className="workspace-action-note">
                      Sample visual only. This preview does not remove document
                      data.
                    </p>
                  )}
                  {active === "fill-sign" && (
                    <p className="workspace-action-note">
                      Try a sample signature from Alex Morgan on the selected
                      pages.
                    </p>
                  )}
                  {active === "delete" && selection.length === pages.length && (
                    <p className="workspace-action-note">
                      Keep at least one page in your document.
                    </p>
                  )}
                  {active === "reorder" ? (
                    <div className="workspace-reorder-controls">
                      <Button
                        ripple={false}
                        className="flow-button flow-button-secondary"
                        disabled={pageIndex <= 0}
                        onClick={() => movePage(-1)}
                      >
                        Move earlier
                      </Button>
                      <Button
                        ripple={false}
                        className="flow-button flow-button-secondary"
                        disabled={
                          pageIndex < 0 || pageIndex === pages.length - 1
                        }
                        onClick={() => movePage(1)}
                      >
                        Move later
                      </Button>
                    </div>
                  ) : (
                    <Button
                      ripple={false}
                      className={`flow-button${active === "delete" ? " flow-button-delete" : ""}`}
                      disabled={actionDisabled}
                      onClick={applyAction}
                    >
                      {actionLabel}
                    </Button>
                  )}
                  <p className="workspace-action-footnote">
                    Changes apply to this sample only
                  </p>
                </>
              )}
            </aside>
          </div>
          <div className="workspace-status" role="status">
            <Icon name="check" />
            <span>{message}</span>
          </div>
        </main>
      </div>
    </div>
  );
}
