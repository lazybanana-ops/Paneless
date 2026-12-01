import { lazy, Suspense, useEffect, useState } from "react";
import { LandingPage } from "./landing/LandingPage";
import "./App.css";

const MergePdf = lazy(() => import("./merge/MergeTool"));

function App() {
  const [route, setRoute] = useState(window.location.hash);
  useEffect(() => {
    const updateRoute = () => setRoute(window.location.hash);
    window.addEventListener("hashchange", updateRoute);
    return () => window.removeEventListener("hashchange", updateRoute);
  }, []);
  if (route === "#merge") {
    return (
      <Suspense
        fallback={<p className="page-container">Loading merge tool…</p>}
      >
        <MergePdf />
      </Suspense>
    );
  }
  return <LandingPage />;
}

export default App;
