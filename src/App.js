import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { SpeedInsights } from "@vercel/speed-insights/react";
import Home from "./routes/Home";
import About from "./routes/About";
import Contact from "./routes/Contact";
import Project from "./routes/Project";
import "./index.css";

function App() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <SpeedInsights />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Project />} />
        <Route path="/contact" element={<Contact />} />

        {/* Backward-compatible routes for previously shared portfolio URLs. */}
        <Route path="/swapniltake" element={<Navigate to="/" replace />} />
        <Route path="/swapniltake/" element={<Navigate to="/" replace />} />
        <Route path="/swapniltake/about" element={<Navigate to="/about" replace />} />
        <Route path="/swapniltake/project" element={<Navigate to="/projects" replace />} />
        <Route path="/swapniltake/contact" element={<Navigate to="/contact" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
