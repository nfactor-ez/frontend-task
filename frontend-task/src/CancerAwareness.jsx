import React, { useEffect, useRef, useState } from "react";
import "./styles.css";

/**
 * Upgraded premium UI for Cancer Awareness & Support - V4: Modern, High-Impact
 * This version features a darker hero, vibrant accents, and a modern card/layout system.
 */

const DRAFT_KEY = "cancer_awareness_v4_draft";
const MSG_LIMIT = 800;

function useDraft(initial = { name: "", email: "", message: "" }) {
  const [state, setState] = useState(() => {
    try {
      const s = localStorage.getItem(DRAFT_KEY);
      return s ? JSON.parse(s) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(state));
    } catch {}
  }, [state]);
  return [state, setState];
}

export default function CancerAwareness() {
  const [form, setForm] = useDraft();
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  // Renamed to 'activeResource' for better clarity, controls accordion/modal state
  const [activeResource, setActiveResource] = useState(null); 
  const heroRef = useRef(null);

  // Parallax / micro movement on mouse (kept for premium feel)
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width - 0.5) * 6; // Reduced movement
      const y = ((e.clientY - r.top) / r.height - 0.5) * 4;
      el.style.setProperty("--mx", `${x}px`);
      el.style.setProperty("--my", `${y}px`);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, []);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Please enter your name";
    if (!form.email.trim()) e.email = "Please enter an email";
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email)) e.email = "Email looks invalid";
    if (!form.message.trim()) e.message = "Please write a message";
    return e;
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(s => ({ ...s, [name]: value }));
    setErrors(prev => ({ ...prev, [name]: undefined }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const v = validate();
    setErrors(v);
    if (Object.keys(v).length) {
      const first = Object.keys(v)[0];
      document.querySelector(`[name="${first}"]`)?.focus();
      return;
    }
    setSending(true);
    // Simulate API call
    setTimeout(() => {
      setSending(false);
      setSent(true);
      try { localStorage.removeItem(DRAFT_KEY); } catch {}
      setForm({ name: "", email: "", message: "" });
      setTimeout(() => setSent(false), 4200);
    }, 900);
  }

  const resources = [
    { id: "nci", title: "National Cancer Institute", desc: "Evidence-based guidelines, cutting-edge research findings, and comprehensive screening information.", link: "#" },
    { id: "local", title: "Local Peer Support Networks", desc: "Find community meetups, virtual support groups, and local non-profits for direct assistance.", link: "#" },
    { id: "mh", title: "Mental Health Support", desc: "Access licensed counselling, therapist referrals, and specialized caregiver support resources.", link: "#" },
    { id: "finance", title: "Financial Aid & Grants", desc: "Information on medical bill assistance, travel grants, and income replacement programs.", link: "#" },
    { id: "trials", title: "Clinical Trials Registry", desc: "Search for active clinical trials and experimental treatments based on your specific condition.", link: "#" },
    { id: "nutrition", title: "Diet & Lifestyle Guidance", desc: "Expert advice and recipes focused on maintaining strength during and after treatment.", link: "#" },
  ];

  return (
    <div className="premium-root">
      <header className="premium-header">
        <div className="brand">🎗️ CANCER AWARENESS</div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#resources">Resources</a>
          <a href="#contact" className="nav-btn">Contact</a>
        </nav>
      </header>

      <main>
        {/* HERO Section - Darker for Impact */}
        <section className="hero" ref={heroRef}>
          <div className="hero-content">
            <h1 className="hero-title">You are <span className="highlight">not alone</span>.</h1>
            <p className="hero-sub">Strength, hope, and community — vital resources for patients, survivors, and caregivers. Early detection saves lives.</p>
            <div className="ctas">
              <a href="#contact" className="btn primary">Get Support Now</a>
              <a href="#resources" className="btn secondary">Explore Resources</a>
            </div>
          </div>
          <div className="hero-visual" aria-hidden>
             {/* A placeholder for a clean, abstract visual, like a molecular structure or a ribbon */}
             



          </div>
        </section>
        
        <div className="container">
          {/* ABOUT Section */}
          <section id="about" className="section about">
            <h2 className="section-title">Our Mission</h2>
            <div className="cards-split">
              <article className="card mission">
                <p className="mission-text">We are dedicated to demystifying cancer awareness**, connecting individuals to trusted medical resource and providing a compassionate network of support for every stage of the journey.</p>
                <ul className="bullets">
                  <li>✅ Proactive screening & prevention guidance</li>
                  <li>🫂 Facilitation of strong peer support networks</li>
                  <li>🧠 Specialized mental health & caregiver support</li>
                </ul>
                <div className="card-actions">
                  <a className="chip" href="#resources">Explore Resources</a>
                  <a className="chip muted" href="#contact">Contact Our Team</a>
                </div>
              </article>

              <aside className="card tips">
                <h3>Quick Detection Tips</h3>
                <ol>
                  <li>Schedule all recommended screenings without delay.</li>
                  <li>Maintain a healthy, balanced lifestyle (diet & exercise).</li>
                  <li>Prioritise your emotional and mental wellbeing.</li>
                  <li>Be aware of your body and report any unusual changes immediately.</li>
                </ol>
              </aside>
            </div>
          </section>

          {/* RESOURCES Section - Grid/Masonry style */}
          <section id="resources" className="section resources">
            <h2 className="section-title">Trusted Support & Information</h2>
            <div className="res-grid">
              {resources.map(r => (
                <div 
                  key={r.id} 
                  className={`res-card ${activeResource === r.id ? "open" : ""}`} 
                  onClick={() => setActiveResource(activeResource === r.id ? null : r.id)}
                  tabIndex={0}
                >
                  <div className="res-head">
                    <strong>{r.title}</strong>
                    <button className="open-btn">
                      {activeResource === r.id ? "Minimize" : "View Details"}
                    </button>
                  </div>
                  {/* Content hidden by CSS to allow for transition effects */}
                  <div className="res-body" aria-expanded={activeResource === r.id}>
                    <p>{r.desc}</p>
                    <div className="res-actions">
                      <a href={r.link} className="link" onClick={(e) => e.stopPropagation()}>Visit Website</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div> {/* End of .container */}
        

        {/* CONTACT Section */}
        <section className="section contact" id="contact">
          <div className="container">
            <h2 className="section-title">Get in Touch: Compassionate Support</h2>
            <div className="contact-grid">
              <form className="card form" onSubmit={handleSubmit} noValidate>
                <div className="input-group">
                  <label className={`float ${form.name ? "filled" : ""}`}>
                    <input name="name" value={form.name} onChange={handleChange} />
                    <span>Your Full Name</span>
                    {errors.name && <small className="error">{errors.name}</small>}
                  </label>

                  <label className={`float ${form.email ? "filled" : ""}`}>
                    <input name="email" type="email" value={form.email} onChange={handleChange} />
                    <span>Email Address</span>
                    {errors.email && <small className="error">{errors.email}</small>}
                  </label>
                </div>

                <label className={`float textarea ${form.message ? "filled" : ""}`}>
                  <textarea name="message" rows="6" maxLength={MSG_LIMIT} value={form.message} onChange={handleChange} />
                  <span>Your Message / Support Request</span>
                  <div className="meta">
                    <div className="meter"><div style={{width: `${(form.message.length / MSG_LIMIT) * 100}%`}} /></div>
                    <small className="muted">{form.message.length}/{MSG_LIMIT} characters</small>
                  </div>
                  {errors.message && <small className="error">{errors.message}</small>}
                </label>

                <div className="form-actions">
                  <button className="btn primary" type="submit" disabled={sending}>{sending ? "Sending…" : "Send Secure Message"}</button>
                  <button type="button" className="btn secondary" onClick={() => { setForm({ name: "", email: "", message: "" }); try { localStorage.removeItem(DRAFT_KEY) } catch {} }}>Clear Form</button>
                </div>

                {sent && <div className="toast">✅ Message Sent! We will respond within 48 hours. (Demo)</div>}
              </form>

              <aside className="card info">
                <h3>Crisis & Immediate Help</h3>
                <p>If this is a life-threatening medical emergency, please call your local emergency services immediately. For urgent non-crisis support, use our dedicated line:</p>
                <div className="helpline">📞 +91 63064 53524</div>
                <small className="muted">Available 24/7 for urgent inquiries.</small>
                <div className="share-row">
                  <button className="chip" onClick={() => navigator.clipboard?.writeText(location.href)}>🔗 Copy Link</button>
                  <a className="chip" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent("Get vital support and resources for Cancer Awareness: [Insert URL Here]")}`} target="_blank" rel="noreferrer">🕊️ Share on X</a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      {/* Footer - Updated Style */}
      <footer className="premium-footer">
        <div className="container">
          <div>© {new Date().getFullYear()} Hope & Support Initiative.</div>
          <div className="muted">Designed for Accessibility · Powered by Community</div>
        </div>
      </footer>
    </div>
  );
}