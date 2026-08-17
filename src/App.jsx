import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import About from "./components/About";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

import MulMart from "./components/pages/Project Details/MulMart";
import Mentolytics from "./components/pages/Project Details/Mentolytics";
import Prescripto from "./components/pages/Project Details/Prescripto";

export default function App() {
  return (
    <Routes>
      {/* Main Portfolio */}
      <Route
        path="/"
        element={
          <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1 pt-24 pb-0">
              <div className="mx-auto max-w-max-width px-lg md:px-xl">
                <Hero />
                <About />
                <Skills />
                <Projects />
                <Contact />
              </div>
            </main>
            <Footer />
          </div>
        }
      />

      {/* MulMart Case Study */}
      <Route
        path="/Project-Details/MulMart"
        element={<MulMart />}
      />
       <Route
        path="/Project-Details/Mentolytics"
        element={<Mentolytics />}
      />
       <Route
        path="/Project-Details/Prescripto"
        element={<Prescripto />}
      />
    </Routes>
  );
}