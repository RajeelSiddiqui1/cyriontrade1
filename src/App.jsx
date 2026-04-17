import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import NotFound from "./pages/NotFound";
import { SiteNav } from "./components/SiteNav";
import { SiteFooter } from "./components/SiteFooter";
import { Loader } from "./components/ui/Loader";

function App() {
  return (
    <Loader>
      {/* Global Ambient Background to enhance Glassmorphism globally */}
      <div className="fixed inset-0 pointer-events-none z-[-1] bg-background">
        <div className="absolute inset-0 bg-gradient-hero opacity-60 mix-blend-normal" />
        <div className="absolute inset-x-0 top-0 h-[80vh] glow-blob opacity-40 mix-blend-plus-lighter" />
        <div className="absolute inset-x-0 bottom-0 h-[60vh] glow-blob-secondary opacity-30 mix-blend-plus-lighter" />
        <div className="absolute inset-0 grid-bg opacity-30" />
      </div>

      <Router>
        <div className="flex flex-col min-h-screen">
          <SiteNav />
          <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
          </main>
          <SiteFooter />
        </div>
      </Router>
    </Loader>
  );
}

export default App;
