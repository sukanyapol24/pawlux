// src/components/Footer.jsx
export default function Footer({ setPage }) {
  const go = (id) => { setPage(id); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
              <div className="nav-logo-icon">🐾</div>
              <span className="nav-logo-name" style={{ fontSize: 22, color: "#fff" }}>Paw<em>Luxe</em></span>
            </div>
            <p className="footer-brand-desc">Where every pet gets the luxury they deserve. Premium products, expert care, and unconditional love — all in one place.</p>
            <div className="footer-socials">
              {["📘","📸","🐦","▶️"].map((i,k) => <button key={k} className="social-btn">{i}</button>)}
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {[["home","Home"],["products","Shop Products"],["adoption","Adopt a Pet"],["grooming","Grooming"],["blog","Pet Blog"]].map(([id,label]) => (
                <li key={id}><a onClick={() => go(id)}>{label}</a></li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div className="footer-col">
            <h4>Pet Types</h4>
            <ul className="footer-links">
              {[["🐶","Dogs"],["🐱","Cats"],["🐦","Birds"],["🐠","Fish"],["🐹","Small Pets"]].map(([icon,label]) => (
                <li key={label}><a onClick={() => go("products")}>{icon} {label}</a></li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer-col">
            <h4>Newsletter</h4>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,.5)", marginBottom: 14, lineHeight: 1.7 }}>Get pet care tips and exclusive offers in your inbox.</p>
            <input className="footer-newsletter-input" type="email" placeholder="your@email.com" />
            <button className="footer-newsletter-btn">Subscribe 🐾</button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2025 <em>PawLuxe</em>. All rights reserved. Made with ❤️ for pets.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}