import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import { EditorPlaceholder } from "./editor/EditorPlaceholder";
import { workspaceGroups } from "./editor/workspaceCatalog";
import { getTool } from "./editor/toolCatalog";
import { LandingPage } from "./landing/LandingPage";
import "./App.css";

const MergePdf = lazy(() => import("./merge/MergeTool"));
const ReorderPdf = lazy(() => import("./reorder/ReorderTool"));
const FeatureSelection = lazy(() =>
  import("./editor/FeatureSelection").then((module) => ({
    default: module.FeatureSelection,
  })),
);
const WorkspacePreview = lazy(() => import("./editor/WorkspacePreview"));

function WorkspaceLoading({ name }: { name: string }) {
  return (
    <main className="workspace-loading" role="status" aria-live="polite">
      <div className="workspace-loading-sheet" aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </div>
      <p>Preparing your workspace</p>
      <span className="workspace-loading-detail">
        Arranging sample pages for {name.toLowerCase()}
      </span>
    </main>
  );
}

function App() {
  const [route, setRoute] = useState(window.location.hash);
  const [workspaceLoading, setWorkspaceLoading] = useState(false);
  const loadingTimer = useRef<number | undefined>(undefined);
  const startWorkspaceLoading = () => {
    setWorkspaceLoading(true);
    window.clearTimeout(loadingTimer.current);
    loadingTimer.current = window.setTimeout(
      () => setWorkspaceLoading(false),
      850,
    );
  };
  const completeWorkspaceLoading = useCallback(() => {
    setWorkspaceLoading(false);
    window.clearTimeout(loadingTimer.current);
  }, []);
  useEffect(() => {
    const updateRoute = () => {
      const nextRoute = window.location.hash;
      if (nextRoute.startsWith("#workspace/")) {
        startWorkspaceLoading();
      } else {
        setWorkspaceLoading(false);
      }
      setRoute(nextRoute);
    };
    window.addEventListener("hashchange", updateRoute);
    window.addEventListener("popstate", updateRoute);
    return () => {
      window.removeEventListener("hashchange", updateRoute);
      window.removeEventListener("popstate", updateRoute);
      window.clearTimeout(loadingTimer.current);
    };
  }, []);
  const routePath = route.split("?")[0];
  useEffect(() => {
    if (routePath === "#tools" || routePath.startsWith("#workspace/")) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
    }
  }, [routePath]);
  if (route === "#merge" || route === "#reorder") {
    return (
      <Suspense
        fallback={<p className="page-container">Loading merge tool…</p>}
      >
        {route === "#reorder" ? <ReorderPdf /> : <MergePdf />}
      </Suspense>
    );
  }
  if (route === "#tools" || route.startsWith("#tools?"))
    return (
      <Suspense
        fallback={
          <p className="page-container" role="status">
            Opening tools…
          </p>
        }
      >
        <FeatureSelection key={route} />
      </Suspense>
    );

  const workspace = workspaceGroups.find(
    (group) => group.id === route.match(/^#workspace\/([^?]+)/)?.[1],
  );
  if (workspace)
    if (workspaceLoading)
      return <WorkspaceLoading name={workspace.name} />;
  if (workspace)
    return (
      <Suspense
        fallback={
          <WorkspaceLoading name={workspace.name} />
        }
      >
        <WorkspacePreview
          key={workspace.id}
          group={workspace}
          onRouteChange={(href) => {
            window.history.replaceState(null, "", href);
            setRoute(href);
          }}
          query={route.split("?")[1] ?? ""}
          onReady={completeWorkspaceLoading}
        />
      </Suspense>
    );

  const tool = getTool(route.match(/^#tools\/(.+)$/)?.[1]);
  if (tool) {
    if (tool.id === "merge" || tool.id === "reorder") {
      return (
        <Suspense
          fallback={<p className="page-container">Loading PDF editor…</p>}
        >
          {tool.id === "reorder" ? <ReorderPdf /> : <MergePdf />}
        </Suspense>
      );
    }
    return <EditorPlaceholder tool={tool} />;
  }
  return <LandingPage section={route.slice(1)} />;
}

export default App;
