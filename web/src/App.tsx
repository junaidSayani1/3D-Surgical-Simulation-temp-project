import { useState } from "react";
import { NavBar } from "./components/NavBar";
import { DemoPage } from "./pages/DemoPage";
import { HomePage } from "./pages/HomePage";
import { ResearchPage } from "./pages/ResearchPage";

type Page = "home" | "demo" | "research";

export function App() {
  const [page, setPage] = useState<Page>("home");

  return (
    <div className="min-h-screen">
      <NavBar page={page} onNavigate={setPage} />
      {page === "home" && <HomePage onTryDemo={() => setPage("demo")} />}
      {page === "demo" && <DemoPage />}
      {page === "research" && <ResearchPage />}
    </div>
  );
}
