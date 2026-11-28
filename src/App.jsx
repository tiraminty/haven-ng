import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Properties from "./pages/Properties";
import About from "./pages/About";
import Contact from "./pages/Contact";

import PropertyDetails from "./pages/PropertyDetails";

import Footer from "./components/Footer";

import ScrollToTop from "./components/ScrollToTop";

function ScrollToTopOnNavigation() {
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
        return;
      }
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }, [pathname, search, hash]);

  return null;
}

function App() {
  return (
    <>
      <ScrollToTopOnNavigation />

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/properties" element={<Properties />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/properties/:id" element={<PropertyDetails />} />
      </Routes>

      <Footer />
      <ScrollToTop />
    </>
  );
}

export default App;
