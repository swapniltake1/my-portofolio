import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroImg2 from "../components/HeroImg2";
import Work from "../components/Work";

const Project = () => (
  <div>
    <Navbar />
    <main id="main-content">
      <HeroImg2
        heading="Data Engineering Projects"
        text="Explore cloud data platforms, ingestion pipelines, lakehouse architecture, and analytics engineering work."
      />
      <Work />
    </main>
    <Footer />
  </div>
);

export default Project;
