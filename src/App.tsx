import { lazy, Suspense, useEffect, useState } from "react";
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

function App() {
  const [route, setRoute] = useState(window.location.hash);
  useEffect(() => {
    const updateRoute = () => setRoute(window.location.hash);
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);
  const routePath = route.split("?")[0];
  useEffect(() => {
    if (routePath === "#tools" || routePath.startsWith("#workspace/")) {
      window.scrollTo({ top: 0, behavior: "instant" });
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
    return (
      <Suspense
        fallback={
          <p className="page-container" role="status">
            Opening workspace…
          </p>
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
