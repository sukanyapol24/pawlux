// src/pages/Contact.jsx
import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });
  const [submitted, setSubmitted] = useState(false);
  const set = (k,v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = (e) => { e.preventDefault(); setSubmitted(true); };

  return (
    <div className="page-top">
      <div className="page-hero" style={{ background:"linear-gradient(135deg,#1A0A02,#3D1F0A)" }}>
        <div className="page-hero-tag">We'd Love to Hear From You</div>
        <h1>Get in Touch 📞</h1>
        <p>Questions about products, adoption, or services? Our team is happy to help you and your pet.</p>
      </div>

      {/* Info Cards */}
      <div className="contact-info-cards">
        <div className="info-card">
          <div className="info-icon orange-bg">📍</div>
          <h3>Visit Us</h3>
          <p>42 Pet Paradise Lane, Mysuru, Karnataka 570001</p>
        </div>
        <div className="info-card">
          <div className="info-icon teal-bg">📞</div>
          <h3>Call Us</h3>
          <p>+91 99999 99999<br />Mon–Sat, 9 AM – 7 PM</p>
        </div>
        <div className="info-card">
          <div className="info-icon brown-bg">📧</div>
          <h3>Email Us</h3>
          <p>hello@pawluxe.com<br />Reply within 24 hours</p>
        </div>
      </div>

      {/* Form + Map */}
      <div className="contact-layout">
        {/* Form */}
        <div className="contact-form-card">
          <h2>Send Us a Message</h2>

          {submitted ? (
            <div className="success-state">
              <div className="emoji">🐾</div>
              <h3>Message Sent!</h3>
              <p>We'll get back to you within 24 hours. Thank you for reaching out!</p>
              <button className="btn-primary" onClick={() => { setSubmitted(false); setForm({ name:"", email:"", subject:"", message:"" }); }}>Send Another</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name</label>
                  <input type="text" placeholder="John Doe" value={form.name} onChange={e=>set("name",e.target.value)} required />
                </div>
                <div className="form-group">
                  <label>Email Address</label>
                  <input type="email" placeholder="you@email.com" value={form.email} onChange={e=>set("email",e.target.value)} required />
                </div>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <select value={form.subject} onChange={e=>set("subject",e.target.value)} required>
                  <option value="">Choose a topic…</option>
                  <option>Product Inquiry</option>
                  <option>Adoption Query</option>
                  <option>Grooming Appointment</option>
                  <option>Order / Delivery</option>
                  <option>General Question</option>
                </select>
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea rows={5} placeholder="Tell us how we can help…" value={form.message} onChange={e=>set("message",e.target.value)} required />
              </div>
              <button className="submit-btn" type="submit">Send Message 🚀</button>
            </form>
          )}
        </div>

        {/* Map + Hours */}
        <div style={{ display:"flex", flexDirection:"column", gap:20 }}>
          <div className="map-card">
            <iframe
              title="PawLuxe Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3897.8948571065044!2d76.6393805!3d12.295810199999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baf700290ece1c3%3A0x76f0f3ef76a51b96!2sMysuru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              allowFullScreen="" loading="lazy"
            />
            <div className="hours-body">
              <h3>📍 PawLuxe Store — Mysuru</h3>
              <div style={{ fontSize:14, color:"var(--gray)", marginBottom:16 }}>42 Pet Paradise Lane, Mysuru, Karnataka 570001</div>
              {[["Monday – Friday","9:00 AM – 8:00 PM",true],["Saturday","9:00 AM – 7:00 PM",true],["Sunday","10:00 AM – 5:00 PM",true],["Public Holidays","Closed",false]].map(([day,time,open]) => (
                <div className="hours-row" key={day}>
                  <span className="hours-day">{day}</span>
                  <span className={open?"hours-open":"hours-closed"}>{time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Social */}
          <div style={{ background:"#fff", borderRadius:24, padding:24, boxShadow:"var(--shadow-sm)" }}>
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:18, color:"var(--brown)", marginBottom:14 }}>Find Us on Social Media</h3>
            <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
              {[["📘","Facebook","#1877F2"],["📸","Instagram","#E4405F"],["🐦","Twitter","#1DA1F2"],["▶️","YouTube","#FF0000"]].map(([icon,name,bg]) => (
                <button key={name} style={{ display:"flex", alignItems:"center", gap:8, background:bg, color:"#fff", border:"none", borderRadius:12, padding:"10px 18px", fontSize:14, fontWeight:600, cursor:"pointer", transition:"all .2s" }}
                  onMouseOver={e=>e.currentTarget.style.transform="translateY(-2px)"}
                  onMouseOut={e=>e.currentTarget.style.transform="translateY(0)"}
                >{icon} {name}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}