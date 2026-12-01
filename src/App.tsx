import { lazy, Suspense, useEffect, useState } from "react";
import { EditorPlaceholder } from "./editor/EditorPlaceholder";
import { FeatureSelection } from "./editor/FeatureSelection";
import { getTool } from "./editor/toolCatalog";
import { LandingPage } from "./landing/LandingPage";
import "./App.css";

const MergePdf = lazy(() => import("./merge/MergeTool"));
const ReorderPdf = lazy(() => import("./reorder/ReorderTool"));

function App() {
  const [route, setRoute] = useState(window.location.hash);
  useEffect(() => {
    const updateRoute = () => setRoute(window.location.hash);
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);
  if (route === "#merge" || route === "#reorder") {
    return (
      <Suspense
        fallback={<p className="page-container">Loading merge tool…</p>}
      >
        {route === "#reorder" ? <ReorderPdf /> : <MergePdf />}
      </Suspense>
    );
  }
  if (route === "#tools") return <FeatureSelection />;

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
  return <LandingPage />;
}

export default App;
