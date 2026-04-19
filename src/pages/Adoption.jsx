// src/pages/Adoption.jsx
import { useState } from "react";
import { pets } from "../data/data";

const FILTERS = ["All","Dog","Cat","Bird","Fish"];

export default function Adoption() {
  const [filter, setFilter] = useState("All");
  const [liked, setLiked] = useState({});
  const [adopted, setAdopted] = useState({});

  const filtered = filter === "All" ? pets : pets.filter(p => p.type === filter);
  const toggleLike = (id) => setLiked(l => ({ ...l, [id]: !l[id] }));
  const handleAdopt = (id) => setAdopted(a => ({ ...a, [id]: true }));

  return (
    <div className="page-top">
      <div className="page-hero" style={{ background: "linear-gradient(135deg,#2EC4B6,#1FA99D)", textAlign:"center" }}>
        <div className="page-hero-tag">Give Them a Home</div>
        <h1>Adoption Board 🐾</h1>
        <p>Every pet here is waiting for love. Could you be their forever family?</p>
      </div>

      <section className="section">
        {/* How it works */}
        <div className="section-header center">
          <div className="section-tag">Simple Process</div>
          <h2 className="section-title">How Adoption <em>Works</em></h2>
        </div>
        <div className="how-grid" style={{ marginBottom: 60 }}>
          {[["01","👀","Browse Pets","Explore our board and find the pet that speaks to your heart."],["02","📋","Apply Online","Click 'Adopt Me' to submit your adoption application instantly."],["03","🏡","Welcome Home","After approval, we arrange a meet-and-greet and finalize adoption."]].map(([step,icon,title,desc]) => (
            <div className="how-card" key={step}>
              <div className="how-step">{step}</div>
              <div className="how-icon">{icon}</div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="filter-pills">
          {FILTERS.map(f => (
            <button key={f} className={`pill${filter===f?" active":""}`} onClick={() => setFilter(f)}>
              {f==="All"?"🐾 All Pets":f==="Dog"?"🐶 Dogs":f==="Cat"?"🐱 Cats":f==="Bird"?"🐦 Birds":"🐠 Fish"}
            </button>
          ))}
        </div>

        <div className="adoption-grid">
          {filtered.map(p => (
            <div className="pet-card" key={p.id}>
              <div className="pet-img">
                <img src={p.image} alt={p.name} />
                <span className={`pet-status ${p.status==="Available"?"status-available":"status-pending"}`}>{p.status}</span>
                <button className={`heart-btn${liked[p.id]?" liked":""}`} onClick={() => toggleLike(p.id)}>
                  {liked[p.id] ? "❤️" : "🤍"}
                </button>
              </div>
              <div className="pet-info">
                <div className="pet-name">{p.name}</div>
                <div className="pet-breed">{p.breed}</div>
                <div className="pet-attrs">
                  <span className="pet-attr">🎂 {p.age}</span>
                  <span className="pet-attr">{p.gender==="Male"?"♂":"♀"} {p.gender}</span>
                  <span className="pet-attr">🏷️ {p.type}</span>
                </div>
                <p className="pet-desc">{p.description}</p>
                <button
                  className={`adopt-btn${adopted[p.id]?" applied":""}`}
                  onClick={() => !adopted[p.id] && handleAdopt(p.id)}
                  disabled={p.status === "Pending"}
                >
                  {adopted[p.id] ? "🐾 Application Submitted!" : p.status==="Pending" ? "⏳ Application Pending" : "Adopt Me 🐾"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop:60, background:"linear-gradient(135deg,var(--orange),var(--orange-dark))", borderRadius:24, padding:"48px 52px", color:"#fff", display:"grid", gridTemplateColumns:"1fr auto", gap:40, alignItems:"center", flexWrap:"wrap" }}>
          <div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,34px)", marginBottom:10 }}>Don't See Your Perfect Match?</h2>
            <p style={{ fontSize:16, color:"rgba(255,255,255,.82)", fontWeight:300, lineHeight:1.7 }}>New animals arrive every week. Register for alerts and we'll notify you when your ideal companion arrives.</p>
          </div>
          <div style={{ display:"flex", flexDirection:"column", gap:10, minWidth:260 }}>
            <input type="email" placeholder="your@email.com" style={{ padding:"12px 16px", borderRadius:12, border:"1.5px solid rgba(255,255,255,.3)", background:"rgba(255,255,255,.15)", color:"#fff", fontSize:15, outline:"none", fontFamily:"'DM Sans',sans-serif" }} />
            <button style={{ background:"#fff", color:"var(--orange-dark)", border:"none", borderRadius:12, padding:"13px 24px", fontSize:15, fontWeight:700, cursor:"pointer", transition:"all .3s" }}>Notify Me 🔔</button>
          </div>
        </div>
      </section>
    </div>
  );
}