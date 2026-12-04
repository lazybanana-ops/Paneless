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
import {
  workspaceGroups,
  type WorkspaceGroup,
} from "./editor/workspaceCatalog";
import {
  usePdfImport,
  useWorkspaceDocument,
} from "./editor/useWorkspaceDocument";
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

function WorkspaceFlow({
  route,
  group,
  onRouteChange,
}: {
  route: string;
  group?: WorkspaceGroup;
  onRouteChange: (href: string) => void;
}) {
  const imported = useWorkspaceDocument([]);
  const pdfImport = usePdfImport(imported);
  return group ? (
    <WorkspacePreview
      key={group.id}
      group={group}
      query={route.split("?")[1] ?? ""}
      onRouteChange={onRouteChange}
      imported={imported}
      pdfImport={pdfImport}
    />
  ) : (
    <FeatureSelection key={route} />
  );
}

function Routes() {
  const [hash, setRoute] = useState(window.location.hash);
  const route =
    hash === "#tools/split" || hash === "#split"
      ? "#workspace/pages?tools=split"
      : hash;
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
  const workspace = workspaceGroups.find(
    (group) => group.id === route.match(/^#workspace\/([^?]+)/)?.[1],
  );
  if (workspace || routePath === "#tools")
    return (
      <Suspense
        fallback={
          <WorkspaceLoading
            title={"Opening " + (workspace?.name.toLowerCase() ?? "tools")}
          />
        }
      >
        <WorkspaceFlow
          route={route}
          group={workspace}
          onRouteChange={(href) => {
            window.history.replaceState(null, "", href);
            setRoute(href);
          }}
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
