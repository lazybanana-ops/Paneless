import { lazy, Suspense, useEffect, useState } from "react";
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
  return <LandingPage />;
}

export default App;
