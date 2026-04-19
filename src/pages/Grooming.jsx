// src/pages/Grooming.jsx
import { useState } from "react";
import { services } from "../data/data";

const TESTIMONIALS = [
  { name: "Sneha R.", pet: "Golden Retriever Owner", text: "My dog Max looks like a supermodel after every grooming session! The staff is so gentle and caring. Highly recommend.", stars: 5 },
  { name: "Arjun T.", pet: "Persian Cat Owner",     text: "Princess gets so stressed at other salons. Here she was calm the whole time. Incredible team and wonderful results!", stars: 5 },
  { name: "Meera G.", pet: "Beagle Owner",          text: "Amazing service and very affordable. Daisy smells wonderful and her coat has never looked better. Will be back!", stars: 5 },
];

export default function Grooming() {
  const [booked, setBooked] = useState({});
  const book = (id) => setBooked(b => ({ ...b, [id]: true }));

  return (
    <div className="page-top">
      <div className="page-hero" style={{ background:"linear-gradient(135deg,#5A2D0C,var(--brown))" }}>
        <div className="page-hero-tag">Pamper Your Pet</div>
        <h1>Grooming Services ✂️</h1>
        <p>Expert grooming by certified professionals. Your pet deserves the royal treatment, every single time.</p>
      </div>

      <section className="section">
        {/* Why choose us */}
        <div className="grooming-perks">
          {[["🏆","Certified Groomers","All staff trained & certified"],["🌿","Natural Products","Pet-safe, organic formulas"],["⏰","Easy Booking","Book your slot in 60 seconds"],["❤️","Stress-Free","Calming, pet-friendly environment"]].map(([icon,title,sub]) => (
            <div className="groom-perk" key={title}>
              <div className="icon">{icon}</div>
              <h4>{title}</h4>
              <p>{sub}</p>
            </div>
          ))}
        </div>

        {/* Section title */}
        <div className="section-header center">
          <div className="section-tag">Our Menu</div>
          <h2 className="section-title">Premium <em>Grooming Services</em></h2>
          <p className="section-sub">Every session is tailored to your pet's coat type, size, and temperament.</p>
        </div>

        {/* Services Grid */}
        <div className="services-grid">
          {services.map(s => (
            <div className="service-card" key={s.id}>
              <div className="service-img-wrap">
                <img src={s.image} alt={s.name} />
                <div className="service-icon-badge">{s.icon}</div>
                <div className="service-price-badge">{s.price}</div>
              </div>
              <div className="service-body">
                <div className="service-pet-type">{s.petType}</div>
                <div className="service-name">{s.name}</div>
                <div className="service-duration">⏱ {s.duration}</div>
                <p className="service-desc">{s.description}</p>
                <button className={`book-btn${booked[s.id]?" booked":""}`} onClick={() => !booked[s.id] && book(s.id)}>
                  {booked[s.id] ? "✓ Appointment Booked!" : "Book Now →"}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Booking CTA */}
        <div style={{ marginTop:52, background:"linear-gradient(135deg,rgba(255,145,77,.07),rgba(255,209,102,.07))", border:"1.5px solid rgba(255,145,77,.15)", borderRadius:24, padding:"48px 52px", textAlign:"center" }}>
          <div style={{ fontSize:48, marginBottom:14 }}>✂️</div>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(24px,3vw,34px)", color:"var(--brown)", marginBottom:10 }}>Ready to Book?</h2>
          <p style={{ fontSize:16, color:"var(--gray)", marginBottom:28, maxWidth:460, margin:"0 auto 28px" }}>Choose your service above or call us directly. Walk-ins welcome based on availability.</p>
          <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap" }}>
            <a href="tel:+919999999999" className="btn-primary">📞 Call to Book</a>
            <a href="https://wa.me/919999999999" style={{ display:"inline-flex", alignItems:"center", gap:8, background:"#25D366", color:"#fff", border:"none", borderRadius:14, padding:"15px 32px", fontSize:16, fontWeight:600, cursor:"pointer", textDecoration:"none" }}>💬 WhatsApp Us</a>
          </div>
          <p style={{ marginTop:16, fontSize:13, color:"var(--gray)" }}>📍 Available Mon–Sat · 9 AM – 7 PM</p>
        </div>

        {/* Testimonials */}
        <div style={{ marginTop:60 }}>
          <div className="section-header center">
            <div className="section-tag">Happy Customers</div>
            <h2 className="section-title">What Pet Parents <em>Say</em></h2>
          </div>
          <div className="testi-grid" style={{ "--bgCard":"#fff" }}>
            {TESTIMONIALS.map(t => (
              <div key={t.name} style={{ background:"#fff", border:"1.5px solid rgba(61,31,10,.08)", borderRadius:24, padding:28, boxShadow:"var(--shadow-sm)", transition:"all .3s" }} onMouseOver={e=>e.currentTarget.style.boxShadow="var(--shadow-md)"} onMouseOut={e=>e.currentTarget.style.boxShadow="var(--shadow-sm)"}>
                <div className="testi-stars" style={{ color:"var(--yellow)" }}>{"★".repeat(t.stars)}</div>
                <p style={{ fontSize:15, color:"var(--brown-light)", lineHeight:1.8, marginBottom:20, fontStyle:"italic" }}>"{t.text}"</p>
                <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                  <div style={{ width:40, height:40, borderRadius:"50%", background:"linear-gradient(135deg,var(--orange),var(--orange-dark))", display:"flex", alignItems:"center", justifyContent:"center", color:"#fff", fontFamily:"'Playfair Display',serif", fontWeight:700, fontSize:16 }}>{t.name[0]}</div>
                  <div>
                    <div style={{ fontWeight:700, color:"var(--brown)", fontSize:14 }}>{t.name}</div>
                    <div style={{ fontSize:12, color:"var(--gray)", marginTop:2 }}>{t.pet}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}