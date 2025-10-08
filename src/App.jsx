import React from "react";
import Hero from "./components/Hero";
import Header from "./components/Header";
import Services from "./components/Services";
import OurStory from "./components/OurStory";
import Stats from "./components/Stats";
import WhyChooseUs from "./components/WhyChooseUs";
import CaseStudies from "./components/CaseStudies";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

const App = () => {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <OurStory />
        <Stats />
        <WhyChooseUs />
        <CaseStudies />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
};

export default App;
