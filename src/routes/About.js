import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroImg2 from "../components/HeroImg2";
import AboutContent from "../components/AboutContent";
import Experience from "../components/Experience";
import Certifications from "../components/Certifications";

const About = () => (
  <div>
    <Navbar />
    <main id="main-content">
      <HeroImg2
        heading="About Swapnil"
        text="Data Engineer with experience building Azure ETL/ELT pipelines using PySpark, Python, SQL, and Delta Lake."
      />
      <AboutContent />
      <Experience />
      <Certifications />
    </main>
    <Footer />
  </div>
);

export default About;
