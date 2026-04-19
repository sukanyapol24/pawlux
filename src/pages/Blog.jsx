// src/pages/Blog.jsx
import { useState } from "react";
import { blogs } from "../data/data";

const FILTERS = ["All","Dog","Cat","Bird","Fish"];

export default function Blog() {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? blogs : blogs.filter(b => b.petType === filter);

  return (
    <div className="page-top">
      <div className="page-hero" style={{ background: "linear-gradient(135deg,#1FA99D,#2EC4B6)" }}>
        <div className="page-hero-tag">Expert Knowledge</div>
        <h1>Pet Care Blog 📰</h1>
        <p>Tips, guides, and expert advice to help your pet thrive and live their best life.</p>
      </div>

      <section className="section">
        {/* Featured */}
        {filter === "All" && (
          <div style={{ position:"relative", borderRadius:24, overflow:"hidden", marginBottom:40, height:380, cursor:"pointer" }}>
            <img src={blogs[0].image} alt={blogs[0].title} style={{ width:"100%", height:"100%", objectFit:"cover" }} />
            <div style={{ position:"absolute", inset:0, background:"linear-gradient(to right,rgba(61,31,10,.85),rgba(61,31,10,.2))" }} />
            <div style={{ position:"absolute", bottom:0, left:0, padding:"40px 48px", maxWidth:600 }}>
              <span style={{ display:"inline-block", background:"var(--orange)", color:"#fff", fontSize:11, fontWeight:700, padding:"4px 14px", borderRadius:100, marginBottom:14 }}>{blogs[0].category}</span>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,36px)", color:"#fff", marginBottom:12, lineHeight:1.2 }}>{blogs[0].title}</h2>
              <p style={{ fontSize:15, color:"rgba(255,255,255,.75)", marginBottom:20, lineHeight:1.7 }}>{blogs[0].description}</p>
              <div style={{ display:"flex", alignItems:"center", gap:20, fontSize:13, color:"rgba(255,255,255,.6)" }}>
                <span>✍️ {blogs[0].author}</span><span>📅 {blogs[0].date}</span><span>⏱ {blogs[0].readTime}</span>
                <button style={{ marginLeft:"auto", background:"#fff", color:"var(--brown)", border:"none", borderRadius:10, padding:"9px 20px", fontWeight:700, cursor:"pointer", fontSize:14 }}>Read More →</button>
              </div>
            </div>
          </div>
        )}

        {/* Pills */}
        <div className="filter-pills">
          {FILTERS.map(f => (
            <button key={f} className={`pill${filter===f?" active":""}`} onClick={() => setFilter(f)}>
              {f==="All"?"🐾 All":f==="Dog"?"🐶 Dogs":f==="Cat"?"🐱 Cats":f==="Bird"?"🐦 Birds":"🐠 Fish"}
            </button>
          ))}
        </div>

        <div className="blog-grid">
          {filtered.map(b => (
            <div className="blog-card" key={b.id}>
              <div className="blog-img-wrap">
                <img src={b.image} alt={b.title} />
                <div className="blog-overlay" />
                <span className="blog-tag">{b.category}</span>
              </div>
              <div className="blog-body">
                <div className="blog-meta">
                  <span>✍️ {b.author}</span>
                  <span>⏱ {b.readTime}</span>
                  <span>📅 {b.date}</span>
                </div>
                <div className="blog-title">{b.title}</div>
                <div className="blog-excerpt">{b.description}</div>
                <button className="read-more">Read More →</button>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="empty-state">
            <div className="emoji">📭</div>
            <h3>No articles found</h3>
            <p>No articles for this category yet. Check back soon!</p>
          </div>
        )}
      </section>
    </div>
  );
}