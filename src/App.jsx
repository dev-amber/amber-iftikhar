import React, { useEffect, useState } from "react";
import { Route, Routes, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Education from "./components/Education";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import MulMart from "./components/pages/Project Details/MulMart";
import Mentolytics from "./components/pages/Project Details/Mentolytics";
import Prescripto from "./components/pages/Project Details/Prescripto";

function App() {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== "undefined") {
      return window.localStorage.getItem("theme") || "light";
    }

    return "light";
  });

  const { pathname, hash } = useLocation();

  useEffect(() => {
    document.documentElement.classList.toggle(
      "dark",
      theme === "dark"
    );

    document.documentElement.style.colorScheme = theme;

    localStorage.setItem("theme", theme);
  }, [theme]);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(
          decodeURIComponent(hash.slice(1))
        );
        target?.scrollIntoView();
        return;
      }

      window.scrollTo(0, 0);
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  const toggleTheme = () => {
    setTheme((current) =>
      current === "light" ? "dark" : "light"
    );
  };

  return (
    <div className="min-h-screen bg-background text-on-surface transition-colors duration-300">
      <Navbar
        key={pathname === "/" ? "portfolio" : "project"}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      <Routes>
        <Route
          path="/"
          element={
            <>
              <Hero />
              <main>
                <Projects />

                <About />

                <Education />

                <Skills />

                <Contact />
              </main>
            </>
          }
        />
        <Route
          path="/projects/memtolytics"
          element={<Mentolytics />}
        />
        <Route path="/projects/mulmart" element={<MulMart />} />
        <Route
          path="/projects/prescripto"
          element={<Prescripto />}
        />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;