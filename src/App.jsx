import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ScrollToTop from "./components/layout/ScrollToTop";

import Essay from "./pages/Essay";
import Home from "./pages/Home";
import Engineering from "./pages/Engineering";
import Writing from "./pages/Writing";
import Art from "./pages/Art";
import Awards from "./pages/Awards";
import About from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <div className="relative z-0 min-h-screen bg-primary text-white">
        {/* Shared site navigation */}
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />

        <div id="main-content" className="pt-20">
          <Routes>
            <Route path="/" element={<Home />} />

            <Route
              path="/engineering"
              element={<Engineering />}
            />

            <Route path="/writing/beyond-accuracy" element={<Essay />} />
            <Route path="/writing" element={<Writing />} />

            <Route path="/art" element={<Art />} />

            <Route
              path="/awards"
              element={<Awards />}
            />

            <Route path="/about" element={<About />} />

            {/* Fallback for unknown routes */}
            <Route
              path="*"
              element={
                <main className="mx-auto max-w-5xl px-6 py-20">
                  <h1 className="text-4xl font-bold">
                    Page not found
                  </h1>
                  <p className="mt-4 text-secondary">
                    This page does not exist yet.
                  </p>
                </main>
              }
            />
          </Routes>
        </div>
        <footer className="site-footer page-shell"><div><strong>Natalia Ramirez</strong><p>Engineering, inquiry, and a creative life.</p></div><div className="actions"><a href="mailto:naramirezjim@gmail.com">Get in touch ↗</a><a href="https://github.com/naramirezj" target="_blank" rel="noreferrer">GitHub</a><a href="https://www.linkedin.com/in/natalia-ramirez-jimenez-475931216/" target="_blank" rel="noreferrer">LinkedIn</a></div></footer>
      </div>
    </BrowserRouter>
  );
}

export default App;
