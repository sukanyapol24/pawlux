// src/App.jsx
import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import Blog from "./pages/Blog";
import Adoption from "./pages/Adoption";
import Grooming from "./pages/Grooming";
import Contact from "./pages/Contact";

export default function App() {
  const [page, setPage] = useState("home");
  const [detailId, setDetailId] = useState(null);
  const [scrollVisible, setScrollVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrollVisible(window.scrollY > 400);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const renderPage = () => {
    switch (page) {
      case "home":     return <Home setPage={setPage} setDetailId={setDetailId} />;
      case "products": return <Products setPage={setPage} setDetailId={setDetailId} />;
      case "detail":   return <ProductDetail id={detailId} setPage={setPage} />;
      case "blog":     return <Blog />;
      case "adoption": return <Adoption />;
      case "grooming": return <Grooming />;
      case "contact":  return <Contact />;
      default:         return <Home setPage={setPage} setDetailId={setDetailId} />;
    }
  };

  return (
    <>
      <Navbar page={page} setPage={setPage} />
      <main>{renderPage()}</main>
      <Footer setPage={setPage} />

      {/* Scroll to top */}
      <button
        className={`scroll-top-btn${scrollVisible ? " visible" : ""}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
      >↑</button>

      {/* WhatsApp */}
      <a href="https://wa.me/919999999999" target="_blank" rel="noopener noreferrer" className="wa-btn" aria-label="WhatsApp">💬</a>
    </>
  );
}