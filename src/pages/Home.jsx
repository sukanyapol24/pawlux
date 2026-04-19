// src/pages/Home.jsx
import { useState } from "react";
import { products, blogs, pets } from "../data/data";

const CATS = [
  { icon: "🐶", label: "Dogs", count: "120+ Products", img: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=200&q=80" },
  { icon: "🐱", label: "Cats", count: "95+ Products",  img: "https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=200&q=80" },
  { icon: "🐦", label: "Birds", count: "60+ Products", img: "https://images.unsplash.com/photo-1552728089-57bdde30beb3?w=200&q=80" },
  { icon: "🐠", label: "Fish",  count: "80+ Products", img: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=200&q=80" },
];

const TESTIMONIALS = [
  { stars: "★★★★★", text: "PawLuxe completely transformed how I care for my Golden Retriever. The food quality is unmatched and Bruno's coat has never looked better!", name: "Priya Sharma", pet: "Golden Retriever Owner", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&q=80" },
  { stars: "★★★★★", text: "The grooming service is absolutely world-class. My Persian cat Nadia came home smelling divine and looking like she just stepped off a runway.", name: "Rahul Mehta", pet: "Persian Cat Owner", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&q=80" },
  { stars: "★★★★★", text: "Adopted our Beagle Daisy through PawLuxe and the experience was seamless and heartwarming. The team genuinely cares about every animal.", name: "Anjali Krishnan", pet: "Beagle Mom", img: "https://images.unsplash.com/photo-1598550880863-4e8aa3d0edb4?w=80&q=80" },
];

export default function Home({ setPage, setDetailId }) {
  const [wishlist, setWishlist] = useState({});
  const [cart, setCart] = useState({});

  const toggleWish = (id) => setWishlist(w => ({ ...w, [id]: !w[id] }));
  const addCart = (id) => {
    setCart(c => ({ ...c, [id]: true }));
    setTimeout(() => setCart(c => ({ ...c, [id]: false })), 1800);
  };
  const goDetail = (id) => { setDetailId(id); setPage("detail"); window.scrollTo({ top: 0 }); };

  return (
    <>
      {/* ═══ HERO ═══ */}
      <section className="hero">
        <div className="hero-left">
          <div className="hero-badge anim-in">✨ India's #1 Luxury Pet Store</div>
          <h1 className="hero-title anim-up">
            Everything Your Pet<br /><em>Needs & Loves</em> 🐾
          </h1>
          <p className="hero-sub anim-up d2">
            Premium food, luxurious accessories, expert grooming, and loving adoption — crafted for the pet who deserves only the very best.
          </p>
          <div className="hero-buttons anim-up d3">
            <button className="btn-primary" onClick={() => setPage("products")}>Shop Now 🛍️</button>
            <button className="btn-secondary" onClick={() => setPage("adoption")}>Adopt a Pet 🐾</button>
          </div>
          <div className="hero-stats anim-up d4">
            <div><div className="stat-num">10K+</div><div className="stat-label">Happy Owners</div></div>
            <div><div className="stat-num">500+</div><div className="stat-label">Products</div></div>
            <div><div className="stat-num">200+</div><div className="stat-label">Pets Adopted</div></div>
          </div>
        </div>

        <div className="hero-images anim-right">
          <div className="img-main">
            <img src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600&q=80" alt="pets" />
            <div className="img-badge">🐾 5000+ Happy Pets</div>
          </div>
          <div className="img-sm">
            <img src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&q=80" alt="dog" />
            <div className="img-badge">🐶 Premium Care</div>
          </div>
          <div className="img-sm">
            <img src="https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&q=80" alt="cat" />
            <div className="img-badge">😻 Luxury Products</div>
          </div>
        </div>
      </section>

      {/* ═══ STATS BAR ═══ */}
      <div className="stats-bar">
        <div className="stats-inner">
          {[["10K+","Happy Pet Owners","😊"],["500+","Premium Products","📦"],["200+","Pets Adopted","🐾"],["50+","Expert Groomers","✂️"]].map(([num,lbl,icon]) => (
            <div className="stats-item" key={lbl}>
              <div className="num">{icon} {num}</div>
              <div className="lbl">{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ═══ CATEGORIES ═══ */}
      <section className="section">
        <div className="section-header center">
          <div className="section-tag">Shop by Pet</div>
          <h2 className="section-title">Find Everything for <em>Your Pet</em></h2>
          <p className="section-sub">Curated collections for every type of pet — from gourmet food to luxury accessories.</p>
        </div>
        <div className="cats-grid">
          {CATS.map((c) => (
            <div className="cat-card" key={c.label} onClick={() => setPage("products")}>
              <div className="cat-icon"><img src={c.img} alt={c.label} /></div>
              <div style={{ fontSize: 28, marginBottom: 6 }}>{c.icon}</div>
              <div className="cat-name">{c.label}</div>
              <div className="cat-count">{c.count}</div>
              <div className="cat-arrow">→</div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ FEATURED PRODUCTS ═══ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-header-row">
          <div>
            <div className="section-tag">Handpicked for You</div>
            <h2 className="section-title">Featured <em>Products</em></h2>
          </div>
          <button className="btn-secondary" onClick={() => setPage("products")}>View All Products →</button>
        </div>
        <div className="products-grid">
          {products.slice(0, 4).map((p) => (
            <div className="product-card" key={p.id}>
              <div className="prod-img-wrap" onClick={() => goDetail(p.id)}>
                <img src={p.image} alt={p.name} />
                {p.badge && <span className="prod-badge">{p.badge}</span>}
                <button className="prod-wish" onClick={(e) => { e.stopPropagation(); toggleWish(p.id); }}>
                  {wishlist[p.id] ? "❤️" : "🤍"}
                </button>
              </div>
              <div className="prod-info">
                <div className="prod-cat">{p.category} · {p.petType}</div>
                <div className="prod-name" onClick={() => goDetail(p.id)} style={{ cursor: "pointer" }}>{p.name}</div>
                <div className="prod-stars">{"★".repeat(Math.floor(p.rating))}{"☆".repeat(5 - Math.floor(p.rating))} <span style={{ color: "var(--gray)", fontSize: 12 }}>({p.reviews})</span></div>
                <div className="prod-footer" style={{ marginTop: 14 }}>
                  <div className="prod-price">${p.price}</div>
                  <button className={`add-btn${cart[p.id] ? " added" : ""}`} onClick={() => addCart(p.id)}>
                    {cart[p.id] ? "✓ Added" : "Add to Cart"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ PROMO — ADOPTION ═══ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="promo-banner promo-teal">
          <div className="promo-deco" />
          <div className="promo-text">
            <div className="promo-badge">🐾 Adoption Drive</div>
            <h2>Give a Pet a<br />Forever Home</h2>
            <p>Hundreds of loving animals are waiting for their perfect family. Browse our adoption board today.</p>
            <button className="btn-white teal" onClick={() => { setPage("adoption"); window.scrollTo({ top: 0 }); }}>Meet the Pets →</button>
          </div>
          <div className="promo-img">
            <img src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600&q=80" alt="adoption" />
          </div>
        </div>
      </section>

      {/* ═══ PROMO — GROOMING ═══ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="promo-banner promo-orange">
          <div className="promo-deco" />
          <div className="promo-text">
            <div className="promo-badge">✂️ Grooming Services</div>
            <h2>Pamper Your<br />Furry Friend</h2>
            <p>Professional grooming by certified experts. Bath, trim, nail care, and more — starting from just ₹499.</p>
            <button className="btn-white orange" onClick={() => { setPage("grooming"); window.scrollTo({ top: 0 }); }}>Book a Session →</button>
          </div>
          <div className="promo-img">
            <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=600&q=80" alt="grooming" />
          </div>
        </div>
      </section>

      {/* ═══ BLOG PREVIEW ═══ */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="section-header-row">
          <div>
            <div className="section-tag">Expert Advice</div>
            <h2 className="section-title">Pet Care <em>Tips & Guides</em></h2>
          </div>
          <button className="btn-secondary" onClick={() => setPage("blog")}>View All Articles →</button>
        </div>
        <div className="blog-grid">
          {blogs.slice(0, 3).map((b) => (
            <div className="blog-card" key={b.id}>
              <div className="blog-img-wrap">
                <img src={b.image} alt={b.title} />
                <div className="blog-overlay" />
                <span className="blog-tag">{b.category}</span>
              </div>
              <div className="blog-body">
                <div className="blog-meta"><span>✍️ {b.author}</span><span>⏱ {b.readTime}</span></div>
                <div className="blog-title">{b.title}</div>
                <div className="blog-excerpt">{b.description}</div>
                <button className="read-more">Read More →</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ═══ TESTIMONIALS ═══ */}
      <section className="testimonials">
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="section-header center">
            <div className="section-tag">What Pet Parents Say</div>
            <h2 className="section-title" style={{ color: "#fff" }}>Loved by <em>10,000+</em> Families</h2>
          </div>
          <div className="testi-grid">
            {TESTIMONIALS.map((t) => (
              <div className="testi-card" key={t.name}>
                <div className="testi-stars">{t.stars}</div>
                <p className="testi-text">"{t.text}"</p>
                <div className="testi-author">
                  <div className="testi-avatar"><img src={t.img} alt={t.name} /></div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-pet">{t.pet}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ WHY US ═══ */}
      <section className="section" style={{ background: "linear-gradient(135deg,#3D1F0A,#5A2D0C)" }}>
        <div style={{ maxWidth: 1280, margin: "0 auto" }}>
          <div className="section-header center">
            <div className="section-tag">Why PawLuxe?</div>
            <h2 className="section-title" style={{ color: "#fff" }}>The <em>Premium</em> Difference</h2>
          </div>
          <div className="why-grid">
            {[["🚚","Free Delivery","Free shipping on orders over ₹499. Fast, safe delivery to your doorstep."],["🛡️","Quality Guaranteed","All products vet-approved and tested for safety. 30-day hassle-free returns."],["👨‍⚕️","Vet Consultations","Free online consultations with certified veterinarians every day."],["💳","Secure Payments","100% safe encrypted transactions. Pay via UPI, card, or net banking."]].map(([icon,title,desc]) => (
              <div className="why-card" key={title}>
                <div className="why-icon">{icon}</div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}