// src/pages/Products.jsx
import { useState } from "react";
import { products } from "../data/data";

const PET_TYPES = ["All","Dog","Cat","Bird","Fish"];
const CATEGORIES = ["All","Food","Toys","Grooming","Accessories"];

export default function Products({ setPage, setDetailId }) {
  const [petType, setPetType] = useState("All");
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("default");
  const [wishlist, setWishlist] = useState({});
  const [cart, setCart] = useState({});

  let filtered = products.filter(p => {
    const mp = petType === "All" || p.petType === petType;
    const mc = category === "All" || p.category === category;
    const ms = p.name.toLowerCase().includes(search.toLowerCase());
    return mp && mc && ms;
  });
  if (sort === "low")    filtered = [...filtered].sort((a,b) => a.price - b.price);
  if (sort === "high")   filtered = [...filtered].sort((a,b) => b.price - a.price);
  if (sort === "rating") filtered = [...filtered].sort((a,b) => b.rating - a.rating);

  const toggleWish = (id) => setWishlist(w => ({ ...w, [id]: !w[id] }));
  const addCart = (id) => { setCart(c => ({ ...c, [id]: true })); setTimeout(() => setCart(c => ({ ...c, [id]: false })), 1800); };
  const goDetail = (id) => { setDetailId(id); setPage("detail"); window.scrollTo({ top: 0 }); };

  return (
    <div className="page-top">
      <div className="page-hero">
        <div className="page-hero-tag">Our Collection</div>
        <h1>Premium Pet Shop 🛍️</h1>
        <p>Handpicked products loved by pets and trusted by their owners.</p>
      </div>

      <div className="shop-layout">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <h3>🔍 Filters</h3>

          <div className="filter-group">
            <label>Search</label>
            <input className="search-input" type="text" placeholder="Search products…" value={search} onChange={e => setSearch(e.target.value)} />
          </div>

          <div className="filter-group">
            <label>Pet Type</label>
            {PET_TYPES.map(t => (
              <div className="filter-option" key={t} onClick={() => setPetType(t)}>
                <input type="radio" readOnly checked={petType === t} />
                <span>{t === "Dog" ? "🐶 " : t === "Cat" ? "🐱 " : t === "Bird" ? "🐦 " : t === "Fish" ? "🐠 " : "🐾 "}{t === "All" ? "All Pets" : t + "s"}</span>
              </div>
            ))}
          </div>

          <div className="filter-group">
            <label>Category</label>
            {CATEGORIES.map(c => (
              <div className="filter-option" key={c} onClick={() => setCategory(c)}>
                <input type="radio" readOnly checked={category === c} />
                <span>{c === "All" ? "All Categories" : c}</span>
              </div>
            ))}
          </div>

          <button className="apply-btn" onClick={() => { setPetType("All"); setCategory("All"); setSearch(""); setSort("default"); }}>
            Clear All Filters
          </button>
        </aside>

        {/* MAIN */}
        <div>
          <div className="shop-toolbar">
            <p style={{ fontSize: 14, color: "var(--gray)", fontWeight: 500 }}>
              Showing <strong style={{ color: "var(--brown)" }}>{filtered.length}</strong> of {products.length} products
            </p>
            <select className="sort-select" value={sort} onChange={e => setSort(e.target.value)}>
              <option value="default">Sort: Default</option>
              <option value="low">Price: Low to High</option>
              <option value="high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>

          {filtered.length === 0 ? (
            <div className="empty-state">
              <div className="emoji">🔍</div>
              <h3>No products found</h3>
              <p>Try adjusting your filters or search term.</p>
            </div>
          ) : (
            <div className="products-grid">
              {filtered.map(p => (
                <div className="product-card" key={p.id}>
                  <div className="prod-img-wrap" onClick={() => goDetail(p.id)}>
                    <img src={p.image} alt={p.name} />
                    {p.badge && <span className="prod-badge">{p.badge}</span>}
                    <button className="prod-wish" onClick={e => { e.stopPropagation(); toggleWish(p.id); }}>
                      {wishlist[p.id] ? "❤️" : "🤍"}
                    </button>
                  </div>
                  <div className="prod-info">
                    <div className="prod-cat">{p.category} · {p.petType}</div>
                    <div className="prod-name" onClick={() => goDetail(p.id)} style={{ cursor: "pointer" }}>{p.name}</div>
                    <div className="prod-desc">{p.description.slice(0,80)}…</div>
                    <div className="prod-stars">{"★".repeat(Math.floor(p.rating))}{"☆".repeat(5-Math.floor(p.rating))} <span style={{ color:"var(--gray)",fontSize:12 }}>({p.reviews})</span></div>
                    <div className="prod-footer" style={{ marginTop: 14 }}>
                      <div className="prod-price">${p.price}</div>
                      <button className={`add-btn${cart[p.id]?" added":""}`} onClick={() => addCart(p.id)}>
                        {cart[p.id] ? "✓ Added!" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}