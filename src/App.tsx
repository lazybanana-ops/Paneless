import {
  Component,
  lazy,
  Suspense,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { WorkspaceLoading } from "./editor/WorkspaceLoading";
import { retainTools } from "./editor/toolDownloads";
import { workspaceGroups } from "./editor/workspaceCatalog";
import { getTool } from "./editor/toolCatalog";
import "./App.css";

const LandingPage = lazy(() =>
  import("./landing/LandingPage").then((module) => ({
    default: module.LandingPage,
  })),
);
const EditorPlaceholder = lazy(() =>
  import("./editor/EditorPlaceholder").then((module) => ({
    default: module.EditorPlaceholder,
  })),
);

const MergePdf = lazy(() => import("./merge/MergeTool"));
const ReorderPdf = lazy(() => import("./reorder/ReorderTool"));
const FeatureSelection = lazy(() =>
  import("./editor/FeatureSelection").then((module) => ({
    default: module.FeatureSelection,
  })),
);
const WorkspacePreview = lazy(() => import("./editor/WorkspacePreview"));

function Routes() {
  const [route, setRoute] = useState(window.location.hash);
  useEffect(() => {
    const updateRoute = () => {
      const nextRoute = window.location.hash;
      setRoute(nextRoute);
    };
    window.addEventListener("hashchange", updateRoute);
    window.addEventListener("popstate", updateRoute);
    return () => {
      window.removeEventListener("hashchange", updateRoute);
      window.removeEventListener("popstate", updateRoute);
    };
  }, []);
  const routePath = route.split("?")[0];
  useEffect(() => {
    if (
      routePath !== "#tools" &&
      !workspaceGroups.some((group) => routePath === "#workspace/" + group.id)
    )
      retainTools([]);
  }, [routePath]);
  useEffect(() => {
    if (routePath === "#tools" || routePath.startsWith("#workspace/")) {
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      window.scrollTo({
        top: 0,
        behavior: reduceMotion ? "instant" : "smooth",
      });
    }
  }, [routePath]);
  if (route === "#merge" || route === "#reorder") {
    return (
      <Suspense
        fallback={
          <WorkspaceLoading
            title={
              route === "#reorder"
                ? "Opening Reorder pages"
                : "Opening Merge PDFs"
            }
          />
        }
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
          <WorkspaceLoading title={"Opening " + workspace.name.toLowerCase()} />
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
          fallback={<WorkspaceLoading title={"Opening " + tool.name} />}
        >
          {tool.id === "reorder" ? <ReorderPdf /> : <MergePdf />}
        </Suspense>
      );
    }
    return <EditorPlaceholder tool={tool} />;
  }
  return <LandingPage section={route.slice(1)} />;
}

class RouteError extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? (
      <WorkspaceLoading
        title="This page could not open"
        detail="Check your connection and try again."
        retry={() => window.location.reload()}
      />
    ) : (
      this.props.children
    );
  }
}

export default function App() {
  return (
    <RouteError>
      <Suspense fallback={<WorkspaceLoading title="Opening Paneless" />}>
        <Routes />
      </Suspense>
    </RouteError>
  );
}
