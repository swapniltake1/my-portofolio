import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroImg2 from "../components/HeroImg2";
import Form from "../components/Form";

const Contact = () => (
  <div>
    <Navbar />
    <main id="main-content">
      <HeroImg2
        heading="Let's Connect"
        text="Open to data engineering opportunities, cloud data projects, and meaningful technical collaboration."
      />
      <Form />
    </main>
    <Footer />
  </div>
);

export default Contact;
