// src/components/Navbar.jsx
import { useState, useEffect } from "react";

export default function Navbar({ page, setPage }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "home", label: "Home" },
    { id: "products", label: "Shop" },
    { id: "blog", label: "Blog" },
    { id: "adoption", label: "Adopt" },
    { id: "grooming", label: "Grooming" },
    { id: "contact", label: "Contact" },
  ];

  const go = (id) => { setPage(id); setMenuOpen(false); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <>
      <nav className={`navbar${scrolled ? " scrolled" : ""}`}>
        <span className="nav-logo" style={{ cursor: "pointer" }} onClick={() => go("home")}>
          <div className="nav-logo-icon">🐾</div>
          <span className="nav-logo-name">Paw<em>Luxe</em></span>
        </span>

        <ul className="nav-links">
          {links.map((l) => (
            <li key={l.id}>
              <span className={page === l.id ? "active" : ""} onClick={() => go(l.id)}>{l.label}</span>
            </li>
          ))}
        </ul>

        <div className="nav-right">
          <button className="btn-cart">🛒 Cart <span className="cart-count">0</span></button>
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span style={{ transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
            <span style={{ opacity: menuOpen ? 0 : 1 }} />
            <span style={{ transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
          </button>
        </div>
      </nav>

      <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
        {links.map((l) => (
          <span key={l.id} className={page === l.id ? "active" : ""} onClick={() => go(l.id)}>{l.label}</span>
        ))}
      </div>
    </>
  );
}