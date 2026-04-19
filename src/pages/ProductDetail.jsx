// src/pages/ProductDetail.jsx
import { useState } from "react";
import { products } from "../data/data";

const REVIEWS = [
  { name: "Priya S.", rating: 5, text: "Absolutely love this! My dog went crazy for it. Super premium quality.", date: "Apr 10, 2025" },
  { name: "Rahul M.", rating: 4, text: "Great product, arrived quickly. My cat seems very happy with it.", date: "Mar 28, 2025" },
  { name: "Anjali K.", rating: 5, text: "Worth every rupee. Premium quality and my pet loves it so much!", date: "Mar 15, 2025" },
];

export default function ProductDetail({ id, setPage }) {
  const product = products.find(p => p.id === id) || products[0];
  const related = products.filter(p => p.petType === product.petType && p.id !== product.id).slice(0,4);
  const [tab, setTab] = useState("description");
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const [wished, setWished] = useState(false);

  const handleAdd = () => { setAdded(true); setTimeout(() => setAdded(false), 2000); };

  return (
    <div className="page-top">
      <div style={{ padding: "32px 5% 0", maxWidth: 1280, margin: "0 auto" }}>
        <div style={{ display:"flex", gap:8, alignItems:"center", fontSize:14, color:"var(--gray)", marginBottom:20, flexWrap:"wrap" }}>
          <span onClick={() => setPage("home")} style={{ cursor:"pointer", transition:"color .2s" }} onMouseOver={e=>e.target.style.color="var(--orange)"} onMouseOut={e=>e.target.style.color="var(--gray)"}>Home</span>
          <span>›</span>
          <span onClick={() => setPage("products")} style={{ cursor:"pointer", transition:"color .2s" }} onMouseOver={e=>e.target.style.color="var(--orange)"} onMouseOut={e=>e.target.style.color="var(--gray)"}>Products</span>
          <span>›</span>
          <span style={{ color:"var(--brown)", fontWeight:600 }}>{product.name}</span>
        </div>
      </div>

      <div className="detail-layout">
        {/* Gallery */}
        <div className="detail-gallery">
          <div className="main-img">
            <img src={product.image} alt={product.name} />
          </div>
          <div className="thumb-row">
            {[product.image, ...related.slice(0,3).map(r=>r.image)].map((img,i) => (
              <div className={`thumb${i===0?" active":""}`} key={i}>
                <img src={img} alt="" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div className="detail-info">
          <button className="back-btn" onClick={() => setPage("products")}>← Back to Shop</button>

          <div className="detail-cat">{product.category} · {product.petType}</div>
          <h1 className="detail-name">{product.name}</h1>

          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
            <span className="detail-stars">{"★".repeat(Math.floor(product.rating))}{"☆".repeat(5-Math.floor(product.rating))}</span>
            <span style={{ fontSize:14, color:"var(--gray)" }}>{product.rating} ({product.reviews} reviews)</span>
          </div>

          <div className="detail-price-row">
            <span className="detail-price">${product.price}</span>
            <span className="savings-badge">🐾 Vet Approved</span>
          </div>

          <p className="detail-desc">{product.description}</p>

          <div className="qty-row">
            <div className="qty-control">
              <button className="qty-btn" onClick={() => setQty(Math.max(1,qty-1))}>−</button>
              <span className="qty-num">{qty}</span>
              <button className="qty-btn" onClick={() => setQty(qty+1)}>+</button>
            </div>
            <span style={{ fontSize:13, color:"var(--teal-dark)", fontWeight:600 }}>✓ In Stock</span>
          </div>

          <div className="detail-actions">
            <button className={`detail-add-btn${added?" added":""}`} onClick={handleAdd}>
              {added ? "✓ Added to Cart!" : `Add ${qty} to Cart 🛒`}
            </button>
            <button className="detail-wish" onClick={() => setWished(!wished)}>
              {wished ? "❤️" : "🤍"}
            </button>
          </div>

          {/* Perks */}
          <div className="perks-wrap">
            {[["🚚","Free Delivery"],["↩️","30-Day Return"],["🛡️","Vet Approved"]].map(([icon,lbl]) => (
              <div className="perk-item" key={lbl}><span>{icon}</span><p>{lbl}</p></div>
            ))}
          </div>

          {/* Tabs */}
          <div style={{ marginTop: 32 }}>
            <div className="tab-bar">
              {["description","breed","usage","reviews"].map(t => (
                <button key={t} className={`tab-btn${tab===t?" active":""}`} onClick={() => setTab(t)}>
                  {t === "breed" ? "Breed Compatibility" : t === "usage" ? "Usage Guide" : t.charAt(0).toUpperCase()+t.slice(1)}
                </button>
              ))}
            </div>
            <div className="tab-content">
              {tab === "description" && <p>{product.description}</p>}
              {tab === "breed" && (
                <div className="breed-tags">
                  {product.breedCompatibility.map(b => <span className="breed-tag" key={b}>🐾 {b}</span>)}
                </div>
              )}
              {tab === "usage" && (
                <div style={{ background:"rgba(46,196,182,.07)", border:"1px solid rgba(46,196,182,.2)", borderRadius:12, padding:18 }}>
                  <p style={{ color:"var(--teal-dark)", fontWeight:500 }}>{product.usageGuide}</p>
                </div>
              )}
              {tab === "reviews" && (
                <div className="reviews-list">
                  {REVIEWS.map(r => (
                    <div className="review-item" key={r.name}>
                      <div className="review-head">
                        <span className="reviewer">{r.name}</span>
                        <div>
                          <span className="review-stars">{"★".repeat(r.rating)}</span>
                          <span style={{ fontSize:12, color:"var(--gray)", marginLeft:8 }}>{r.date}</span>
                        </div>
                      </div>
                      <p className="review-text">{r.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="section" style={{ paddingTop: 20 }}>
          <div className="section-header">
            <h2 className="section-title">You Might Also <em>Like</em></h2>
          </div>
          <div className="products-grid">
            {related.map(p => (
              <div className="product-card" key={p.id} onClick={() => { window.scrollTo({top:0}); }} style={{ cursor:"pointer" }}>
                <div className="prod-img-wrap" onClick={() => { setPage("detail"); }}>
                  <img src={p.image} alt={p.name} />
                  {p.badge && <span className="prod-badge">{p.badge}</span>}
                </div>
                <div className="prod-info">
                  <div className="prod-cat">{p.category}</div>
                  <div className="prod-name">{p.name}</div>
                  <div className="prod-footer" style={{ marginTop:14 }}>
                    <div className="prod-price">${p.price}</div>
                    <button className="add-btn">Add to Cart</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}