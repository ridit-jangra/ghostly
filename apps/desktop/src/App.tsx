import { useState } from "react";
import { Sidebar } from "./components/sidebar";
import { Page } from "./types";
import { Home } from "./pages/home";
import { Files } from "./pages/files";
import { Mirroring } from "./pages/mirroring";
import { Settings } from "./pages/settings";
import { Titlebar } from "./components/titlebar";

function App() {
  const [page, setPage] = useState<Page>("home")

  const pageMap: Record<Page, React.ReactNode> = {
    "home": <Home />,
    "files": <Files />,
    "mirroring": <Mirroring />,
    "settings": <Settings />
  }

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden">
      <Titlebar />

      <div className="flex-1 min-h-0 flex overflow-hidden">
        <Sidebar setPage={setPage} page={page} />

        <main className="flex-1 min-w-0 min-h-0 my-1 mr-1 flex flex-col overflow-hidden p-4 rounded-[16px] bg-accent">
          {pageMap[page]}
        </main>
      </div>
    </div>
  );
}

export default App;
