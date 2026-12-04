import { downloadTool, prepareTools, useToolDownloads } from "./toolDownloads";
import sampleImage from "../assets/logo-small.png";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import {
  useWorkspaceDocument,
  type usePdfImport,
  type WorkspacePage,
  type Output,
} from "./useWorkspaceDocument";
import { Checkbox } from "../components/Checkbox";
import { FeatureSelection } from "./FeatureSelection";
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

const MergedDownload = lazy(() =>
  import("../merge/MergedDownload")
    .then((module) => ({
      default: module.MergedDownload,
    }))
    .catch(() => ({ default: DownloadUnavailable })),
);

function DownloadUnavailable() {
  return <span role="alert">The PDF download could not load.</span>;
}

const PdfThumbnail = lazy(() =>
  import("../reorder/PagePreview")
    .then((module) => ({
      default: module.PagePreview,
    }))
    .catch(() => ({ default: ThumbnailUnavailable })),
);
function ThumbnailUnavailable() {
  return <span>Page preview unavailable.</span>;
}
const importedActions: ToolId[] = [
  "merge",
  "split",
  "delete",
  "reorder",
  "rotate",
  "extract",
  "duplicate",
];
const originalPages: WorkspacePage[] = [
  "Project proposal",
  "The brief",
  "Scope of work",
  "Timeline",
  "Investment",
  "Next steps",
].map((title, index) => ({ id: index + 1, title, rotation: 0 }));
function Paper({ page }: { page: WorkspacePage }) {
  if (page.pdf && page.pageIndex !== undefined)
    return (
      <Suspense fallback={<span>Loading page…</span>}>
        <PdfThumbnail
          document={page.pdf.document}
          page={page.pageIndex}
          rotation={page.rotation}
        />
      </Suspense>
    );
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
  imported,
  pdfImport,
}: {
  group: WorkspaceGroup;
  query: string;
  onRouteChange: (href: string) => void;
  imported: ReturnType<typeof useWorkspaceDocument>;
  pdfImport: ReturnType<typeof usePdfImport>;
}) {
  const enabled = useMemo(() => selectedTools(group, query), [group, query]);
  const downloads = useToolDownloads();
  useEffect(() => {
    prepareTools(enabled);
  }, [enabled]);
  const [preferredTool, setPreferredTool] = useState<ToolId>(enabled[0]);
  const active = enabled.includes(preferredTool)
    ? preferredTool
    : (enabled[0] ?? group.defaults[0]);
  const [configuring, setConfiguring] = useState(false);
  const samples = useWorkspaceDocument(originalPages);
  const splitting = active === "split";
  const live =
    active === "merge" ||
    splitting ||
    (imported.pages.length > 0 && importedActions.includes(active));
  const {
    pages,
    setPages,
    selection,
    setSelection,
    history,
    setHistory,
    outputs,
    setOutputs,
    message,
    setMessage,
  } = live ? imported : samples;
  const { importFiles, importing, error: importError, release } = pdfImport;
  const fileInput = useRef<HTMLInputElement>(null);
  const [reviewing, setReviewing] = useState(false);
  const [splitExportBusy, setSplitExportBusy] = useState(false);
  const reviewHeading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (reviewing) reviewHeading.current?.focus();
  }, [reviewing]);
  const [settings, setSettings] = useState<Record<string, string>>({});
  const action = downloads.get(active)?.action;
  const canImport = !!action && (action.control === "import" || splitting);
  function chooseFiles(files: File[]) {
    void importFiles(files, splitting ? "replace" : "append");
  }
  const option =
    settings[active] ?? action?.defaultOption ?? action?.options?.[0] ?? "";
  const tools = groupTools(group);
  const tool = getTool(active)!;
  const selectionSet = useMemo(() => new Set(selection), [selection]);
  const selected = pages.filter((page) => selectionSet.has(page.id));
  const sourceCount = new Set(pages.map((page) => page.pdf)).size;
  const singleSplitSource = sourceCount === 1 && !!pages[0]?.pdf;
  const documentName = live
    ? (pages[0]?.source?.replace(/\.pdf$/i, "") ?? tool.name)
    : "Studio proposal";
  const [entries, setEntries] = useState<Record<string, string>>({});
  const fieldKey = active === "search" ? active : active + "/" + option;
  const initialEntry = action?.entries?.[option];
  const entry = entries[fieldKey] ?? initialEntry ?? "";
  const cleanupPages = action?.matches?.(pages, option) ?? [];
  const pageIndex =
    selection.length === 1
      ? pages.findIndex((page) => page.id === selection[0])
      : -1;
  const splitPoints = pages.flatMap((page, index) =>
    selectionSet.has(page.id) && index < pages.length - 1 ? [index + 1] : [],
  );
  const canReview =
    pages.length > 0 &&
    !importing &&
    (active !== "merge" || sourceCount >= 2) &&
    (!splitting ||
      (singleSplitSource && !!action?.splitParts && splitPoints.length > 0));
  const selectablePages = splitting ? pages.slice(0, -1) : pages;
  const selectedCount = splitting ? splitPoints.length : selected.length;
  const allSelected =
    selectablePages.length > 0 && selectedCount === selectablePages.length;
  const result: Output[] = splitting
    ? reviewing && canReview && action?.splitParts
      ? action.splitParts(pages, documentName, splitPoints)
      : []
    : outputs.length && active !== "merge"
      ? outputs
      : [
          {
            name: live ? "merged.pdf" : "Studio proposal-edited.pdf",
            pages: pages.map((page) => page.id),
          },
        ];
  const reviewPages = reviewing
    ? new Map(pages.map((page) => [page.id, page]))
    : undefined;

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
    prepareTools(next);
    if (!next.includes(id)) {
      setSettings((current) =>
        Object.fromEntries(
          Object.entries(current).filter(([key]) => key !== id),
        ),
      );
      setEntries((current) =>
        Object.fromEntries(
          Object.entries(current).filter(
            ([key]) => key !== id && !key.startsWith(id + "/"),
          ),
        ),
      );
    }
    if (!next.includes(active)) setReviewing(false);
    if (next.length) setPreferredTool(next.includes(active) ? active : next[0]);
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
    if (previous.importBatch) release(previous.importBatch);
    setPages(previous.pages);
    setOutputs(previous.outputs);
    setSelection(previous.selection);
    setHistory((current) => current.slice(0, -1));
    setMessage(live ? "Last change undone." : "Last preview change undone");
  }
  function applyAction(direction = 0) {
    if (importing || !action?.apply) return;
    const change = action.apply({
      pages,
      selected,
      selection,
      option,
      entry,
      documentName,
      pageIndex,
      cleanupPages,
      direction,
    });
    if (change.pages || change.outputs) checkpoint();
    if (change.pages) setPages(change.pages);
    if (change.selection) setSelection(change.selection);
    if (change.outputs) {
      setOutputs(change.outputs);
      setReviewing(true);
    }
    setMessage(
      change.message ?? tool.name + " · " + option + (live ? "" : " preview"),
    );
  }
  const needsSelection = action?.needsSelection !== false;
  const actionDisabled =
    (needsSelection && !selection.length) ||
    (initialEntry !== undefined && !entry.trim()) ||
    (active === "insert" && selection.length !== 1) ||
    (active === "cleanup" &&
      (!cleanupPages.length || cleanupPages.length === pages.length)) ||
    (active === "delete" && selection.length === pages.length) ||
    (splitting && !canReview);
  const actionLabel =
    action?.control === "import"
      ? importing
        ? "Reading PDFs…"
        : pages.length
          ? "Add more PDFs"
          : "Choose PDFs"
      : (action?.label ?? "Preview result");

  if (!enabled.length) return <FeatureSelection initialGroupId={group.id} />;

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
        <span>{live ? "Local workspace" : "Design preview"}</span>
        <p>
          {live
            ? "Your PDFs are processed on this device."
            : "Explore with sample pages · no files are uploaded or downloaded"}
        </p>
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
                  disabled={importing}
                  aria-pressed={active === item.id && !reviewing}
                  onClick={() => {
                    setPreferredTool(item.id);
                    setReviewing(false);
                  }}
                >
                  <Icon name={item.icon} />
                  <span>{item.name}</span>
                  {!downloads.get(item.id)?.action && (
                    <small>
                      {downloads.get(item.id)?.failed
                        ? "Unavailable"
                        : "Loading…"}
                    </small>
                  )}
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
              {tools.map((item) => (
                <Checkbox
                  key={item.id}
                  id={`enable-${item.id}`}

                  checked={enabled.includes(item.id)}
                  disabled={importing}
                  onChange={() => toggleTool(item.id)}
                  label={item.name}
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
              <p className="flow-eyebrow">
                {live ? "Your document" : "Sample document"}
              </p>
              <h2>
                {documentName}
                {(!live || pages.length > 0) && <span>.pdf</span>}
              </h2>
              <p>
                {pages.length} pages <span aria-hidden="true">·</span>{" "}
                {live
                  ? `${sourceCount} ${sourceCount === 1 ? "PDF" : "PDFs"} imported`
                  : history.length
                    ? `${history.length} preview ${history.length === 1 ? "change" : "changes"}`
                    : "Ready to explore"}
              </p>
            </div>
            <button
              className="flow-button"
              disabled={!reviewing && !canReview}
              onClick={() => setReviewing(!reviewing)}
            >
              {reviewing ? "Back to pages" : "Review result"}
              <span aria-hidden="true">→</span>
            </button>
          </header>
          <div className="workspace-content">
            <section
              className="workspace-canvas"
              onDragOver={
                canImport && !reviewing
                  ? (event) => event.preventDefault()
                  : undefined
              }
              onDrop={
                canImport && !reviewing
                  ? (event) => {
                      event.preventDefault();
                      chooseFiles(Array.from(event.dataTransfer.files));
                    }
                  : undefined
              }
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
                    {splitting
                      ? "Download each part as a separate PDF."
                      : live
                        ? "Download a new copy with the pages in the order shown."
                        : `${result.length} ${result.length === 1 ? "file" : "files"} in this preview. Your original document would stay unchanged.`}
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
                                const page = reviewPages?.get(id);
                                const ref =
                                  page?.pageIndex !== undefined
                                    ? page.pageIndex + 1
                                    : (page?.template ?? id);
                                return ref ? String(ref) : "blank";
                              })
                              .join(", ")}
                          </span>
                          {live && (
                            <Suspense
                              fallback={
                                <span role="status">Opening PDF download…</span>
                              }
                            >
                              <MergedDownload
                                pages={pages}
                                ids={file.pages}
                                name={file.name}
                                blocked={splitting && splitExportBusy}
                                onBusyChange={
                                  splitting ? setSplitExportBusy : undefined
                                }
                              />
                            </Suspense>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                  {!live && (
                    <div className="workspace-review-note">
                      <strong>Preview only</strong>
                      <p>
                        Download will be available when PDF processing is
                        connected.
                      </p>
                    </div>
                  )}
                  <button
                    className="flow-button flow-button-secondary"
                    onClick={() => setReviewing(false)}
                  >
                    Continue editing
                  </button>
                </div>
              ) : live && !pages.length ? (
                <div className="workspace-import-empty">
                  <Icon name="file" />
                  <h3>
                    {splitting ? "Drop your PDF here" : "Drop your PDFs here"}
                  </h3>
                  <p>
                    {splitting
                      ? "Choose a PDF with at least two pages."
                      : "Pages are added in file order."}
                  </p>
                  <button
                    className="flow-text-button"
                    disabled={importing || !action}
                    onClick={() => fileInput.current?.click()}
                  >
                    {splitting ? "Choose PDF" : "Choose PDF files"}
                  </button>
                </div>
              ) : (
                <>
                  <div className="workspace-selection-bar">
                    <label>
                      <input
                        type="checkbox"
                        disabled={importing || !selectablePages.length}
                        checked={allSelected}
                        ref={(input) => {
                          if (input)
                            input.indeterminate =
                              selectedCount > 0 && !allSelected;
                        }}
                        onChange={() =>
                          setSelection(
                            allSelected
                              ? []
                              : selectablePages.map((page) => page.id),
                          )
                        }
                      />
                      {splitting
                        ? "One PDF per page"
                        : selection.length
                          ? `${selection.length} selected`
                          : "Select all pages"}
                    </label>
                    <div>
                      <button
                        onClick={undo}
                        disabled={importing || !history.length}
                      >
                        Undo
                      </button>
                      <span>{pages.length} pages</span>
                    </div>
                  </div>
                  <div className="workspace-page-grid">
                    {pages.map((page, index) => {
                      const finalSplitPage =
                        splitting && index === pages.length - 1;
                      const marked =
                        selectionSet.has(page.id) && !finalSplitPage;
                      return (
                        <div className="workspace-page-item" key={page.id}>
                          <button
                            className={`workspace-page${marked ? " is-selected" : ""}`}
                            disabled={importing || finalSplitPage}
                            aria-pressed={marked}
                            aria-label={
                              splitting
                                ? finalSplitPage
                                  ? `Final page, page ${index + 1}`
                                  : `Split after page ${index + 1}`
                                : `Select page ${page.id}: ${page.title}`
                            }
                            onClick={() => togglePage(page.id)}
                          >
                            {!finalSplitPage && (
                              <span className="workspace-page-check">
                                {marked && <Icon name="check" />}
                              </span>
                            )}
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
                              <span
                                className="workspace-page-title"
                                data-imported={page.pdf ? true : undefined}
                                title={page.title}
                              >
                                {page.title}
                              </span>
                            </span>
                            <span title="Source page">
                              {page.template === 0
                                ? "Blank"
                                : `p. ${page.pageIndex !== undefined ? page.pageIndex + 1 : (page.template ?? page.id)}`}
                            </span>
                          </div>
                          {page.source && !page.pdf && (
                            <span className="workspace-page-source">
                              {page.source}
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                  <div className="workspace-page-hint">
                    <span>
                      {splitting
                        ? "Select a page to end a part there. The final page always ends the last part."
                        : "Select pages to apply an action. The p. labels keep track of their original order."}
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
              ) : !action ? (
                downloads.get(active)?.failed ? (
                  <>
                    <p role="alert">Could not load {tool.name}.</p>
                    <button
                      className="flow-button"
                      onClick={() => downloadTool(active, true)}
                    >
                      Try again
                    </button>
                  </>
                ) : (
                  <p role="status">Loading {tool.name}…</p>
                )
              ) : (
                <>
                  <p>{action.description ?? tool.detail}</p>
                  {canImport && (
                    <input
                      hidden
                      ref={fileInput}
                      type="file"
                      accept=".pdf,application/pdf"
                      multiple={!splitting}
                      disabled={importing}
                      onChange={(event) => {
                        chooseFiles(Array.from(event.target.files ?? []));
                        event.target.value = "";
                      }}
                    />
                  )}
                  {splitting && pages.length > 0 && (
                    <button
                      className="flow-text-button"
                      disabled={importing}
                      onClick={() => fileInput.current?.click()}
                    >
                      Choose another PDF
                    </button>
                  )}
                  {action.control === "import" ? (
                    <div className="workspace-merge-source">
                      <Icon name="file" />
                      <strong>
                        {pages.length
                          ? `${sourceCount} ${sourceCount === 1 ? "PDF" : "PDFs"} added`
                          : "Choose your documents"}
                      </strong>
                      <span>
                        {sourceCount < 2
                          ? "Add at least two PDFs to merge."
                          : "New pages are added at the end."}
                      </span>
                    </div>
                  ) : active === "compress" ? (
                    <fieldset className="workspace-options">
                      <legend>Compression level</legend>
                      {action.options?.map((value) => (
                        <label key={value}>
                          <input
                            type="radio"
                            name="compression"
                            checked={option === value}
                            onChange={() =>
                              setSettings({ ...settings, [active]: value })
                            }
                          />
                          {value}
                        </label>
                      ))}
                      <p>Size estimates appear after processing.</p>
                    </fieldset>
                  ) : needsSelection && (!splitting || pages.length > 0) ? (
                    <div className="workspace-selection-summary">
                      <span>
                        {splitting ? "Split after pages" : "Selected pages"}
                      </span>
                      <strong>
                        {splitting
                          ? splitPoints.join(", ") || "None selected"
                          : selected.length
                            ? selected.map((page) => page.id).join(", ")
                            : "None selected"}
                      </strong>
                      <p>
                        {splitting
                          ? !singleSplitSource
                            ? "Choose one PDF to split."
                            : pages.length === 1
                              ? "Choose a PDF with at least two pages to split."
                              : `${splitPoints.length + 1} output ${splitPoints.length ? "files" : "file"}`
                          : `${selected.length} of ${pages.length} pages`}
                      </p>
                    </div>
                  ) : null}
                  {action.options && active !== "compress" && (
                    <label className="workspace-format">
                      {action.setting}
                      <select
                        value={option}
                        onChange={(e) =>
                          setSettings({ ...settings, [active]: e.target.value })
                        }
                      >
                        {action.options.map((value) => (
                          <option key={value}>{value}</option>
                        ))}
                      </select>
                    </label>
                  )}
                  {initialEntry !== undefined && (
                    <label className="workspace-format">
                      {action.entryLabel ?? option + " text"}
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
                  {action.note && (
                    <p className="workspace-action-note">{action.note}</p>
                  )}
                  {active === "delete" && selection.length === pages.length && (
                    <p className="workspace-action-note">
                      Keep at least one page in your document.
                    </p>
                  )}
                  {action.control === "move" ? (
                    <div className="workspace-reorder-controls">
                      <button
                        className="flow-button flow-button-secondary"
                        disabled={importing || pageIndex <= 0}
                        onClick={() => applyAction(-1)}
                      >
                        Move earlier
                      </button>
                      <button
                        className="flow-button flow-button-secondary"
                        disabled={
                          importing ||
                          pageIndex < 0 ||
                          pageIndex === pages.length - 1
                        }
                        onClick={() => applyAction(1)}
                      >
                        Move later
                      </button>
                    </div>
                  ) : (
                    <button
                      className={`flow-button${active === "delete" ? " flow-button-delete" : ""}`}
                      disabled={importing || actionDisabled}
                      onClick={
                        active === "merge"
                          ? () => fileInput.current?.click()
                          : splitting
                            ? () => setReviewing(true)
                            : () => applyAction()
                      }
                    >
                      {actionLabel}
                    </button>
                  )}
                  <p className="workspace-action-footnote">
                    {live
                      ? "Your original files stay unchanged."
                      : "Changes apply to this sample only"}
                  </p>
                </>
              )}
            </aside>
          </div>
          {live && importError && (
            <p className="workspace-import-error" role="alert">
              {importError}
            </p>
          )}
          <div className="workspace-status" role="status">
            <Icon name="check" />
            <span>{importing ? "Reading PDFs on your device…" : message}</span>
          </div>
        </main>
      </div>
    </div>
  );
}
