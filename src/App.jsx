import { useState } from "react";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Inter', sans-serif;
    color: #111;
    background: #fff;
  }

  /* NAV */
  .nav {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 18px 60px;
    border-bottom: 1px solid #f0f0f0;
    background: #fff;
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .nav-logo {
    font-size: 16px;
    font-weight: 700;
    color: #111;
    text-decoration: none;
  }

  .nav-links {
    display: flex;
    gap: 32px;
    list-style: none;
  }

  .nav-links a {
    font-size: 14px;
    color: #444;
    text-decoration: none;
    font-weight: 500;
  }

  .nav-links a.active {
    color: #111;
    border-bottom: 2px solid #111;
    padding-bottom: 2px;
  }

  .nav-cta {
    background: #2563eb;
    color: #fff;
    border: none;
    padding: 10px 22px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
  }

  /* HERO */
  .hero {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 70px 60px 80px;
    gap: 40px;
  }

  .hero-left {
    max-width: 420px;
  }

  .hero-badge {
    display: inline-block;
    background: #f0f4ff;
    color: #555;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.05em;
    padding: 5px 12px;
    border-radius: 20px;
    margin-bottom: 22px;
    border: 1px solid #dde4f5;
  }

  .hero-title {
    font-size: 44px;
    font-weight: 800;
    line-height: 1.1;
    color: #111;
    margin-bottom: 4px;
  }

  .hero-title-blue {
    color: #2563eb;
    display: block;
  }

  .hero-desc {
    font-size: 15px;
    color: #555;
    line-height: 1.65;
    margin: 20px 0 32px;
  }

  .hero-actions {
    display: flex;
    gap: 12px;
  }

  .btn-primary {
    background: #2563eb;
    color: #fff;
    border: none;
    padding: 12px 22px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
  }

  .btn-secondary {
    background: #fff;
    color: #111;
    border: 1.5px solid #ddd;
    padding: 12px 22px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    cursor: pointer;
  }

  .hero-image {
    flex: 1;
    max-width: 500px;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid #e8e8e8;
  }

  .hero-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  /* CORE PRINCIPLES */
  .principles {
    background: #f7f8fc;
    padding: 70px 60px;
    text-align: center;
  }

  .section-title {
    font-size: 26px;
    font-weight: 700;
    color: #111;
    margin-bottom: 10px;
  }

  .section-sub {
    font-size: 14px;
    color: #666;
    max-width: 460px;
    margin: 0 auto 44px;
    line-height: 1.6;
  }

  .cards {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 20px;
  }

  .card {
    background: #fff;
    border-radius: 14px;
    padding: 28px 24px;
    text-align: left;
    border: 1px solid #ececec;
  }

  .card-icon {
    width: 42px;
    height: 42px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 18px;
    font-size: 18px;
  }

  .icon-yellow { background: #fef9e7; }
  .icon-purple { background: #f3f0ff; }
  .icon-red    { background: #fff0f0; }

  .card-title {
    font-size: 16px;
    font-weight: 700;
    margin-bottom: 8px;
    color: #111;
  }

  .card-desc {
    font-size: 13.5px;
    color: #666;
    line-height: 1.6;
  }

  /* ABOUT */
  .about {
    display: flex;
    align-items: center;
    gap: 50px;
    padding: 80px 60px;
  }

  .about-image {
    flex: 1;
    max-width: 390px;
    border-radius: 16px;
    overflow: hidden;
    border: 1px solid #e8e8e8;
  }

  .about-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .about-content {
    flex: 1;
  }

  .about-title {
    font-size: 24px;
    font-weight: 700;
    margin-bottom: 18px;
    color: #111;
  }

  .about-text {
    font-size: 14px;
    color: #555;
    line-height: 1.7;
    margin-bottom: 14px;
  }

  .about-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: #2563eb;
    font-weight: 600;
    font-size: 14px;
    text-decoration: none;
    margin-top: 10px;
  }

  /* FOOTER */
  .footer {
    background: #fff;
    border-top: 1px solid #f0f0f0;
    padding: 28px 60px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .footer-left .footer-logo {
    font-size: 15px;
    font-weight: 700;
    color: #111;
    margin-bottom: 4px;
  }

  .footer-left .footer-copy {
    font-size: 12px;
    color: #999;
  }

  .footer-links {
    display: flex;
    gap: 24px;
    list-style: none;
  }

  .footer-links a {
    font-size: 13px;
    color: #777;
    text-decoration: none;
  }
`;

// SVG Icons
const BoltIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c9a227" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);

const GridIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#7c3aed" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
    <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
  </svg>
);

const GearIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#e05252" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
  </svg>
);

const ArrowRight = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>
  </svg>
);

export default function BeginnerUI() {
  const [activeNav, setActiveNav] = useState("Home");
  const navItems = ["Home", "Features", "About", "Pricing"];

  return (
    <>
      <style>{styles}</style>

      {/* NAV */}
      <nav className="nav">
        <a href="#" className="nav-logo">BeginnerUI</a>
        <ul className="nav-links">
          {navItems.map(item => (
            <li key={item}>
              <a
                href="#"
                className={activeNav === item ? "active" : ""}
                onClick={e => { e.preventDefault(); setActiveNav(item); }}
              >{item}</a>
            </li>
          ))}
        </ul>
        <button className="nav-cta">Get Started</button>
      </nav>

      {/* HERO */}
      <section className="hero">
        <div className="hero-left">
          <span className="hero-badge">NEW RELEASE v2.0</span>
          <h1 className="hero-title">
            Build Smarter,
            <span className="hero-title-blue">Not Harder</span>
          </h1>
          <p className="hero-desc">
            Empowering beginners to design professional web interfaces with zero friction.
            Our system focuses on clarity, speed, and standard patterns.
          </p>
          <div className="hero-actions">
            <button className="btn-primary">Get Started</button>
            <button className="btn-secondary">View Demo</button>
          </div>
        </div>
        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80"
            alt="Minimal desk with laptop and plant"
            onError={e => {
              e.target.src = "https://placehold.co/500x280/e8edf5/aaa?text=Hero+Image";
            }}
          />
        </div>
      </section>

      {/* CORE PRINCIPLES */}
      <section className="principles">
        <h2 className="section-title">Core Principles</h2>
        <p className="section-sub">
          Standardized components designed for maximum impact and minimal configuration.
        </p>
        <div className="cards">
          <div className="card">
            <div className="card-icon icon-yellow"><BoltIcon /></div>
            <div className="card-title">Fast Performance</div>
            <div className="card-desc">
              Built on a lightweight architecture that ensures your pages load in milliseconds, not seconds.
            </div>
          </div>
          <div className="card">
            <div className="card-icon icon-purple"><GridIcon /></div>
            <div className="card-title">Modern Layout</div>
            <div className="card-desc">
              A responsive 12-column grid system that adapts perfectly to any screen size from mobile to desktop.
            </div>
          </div>
          <div className="card">
            <div className="card-icon icon-red"><GearIcon /></div>
            <div className="card-title">Easy Setup</div>
            <div className="card-desc">
              No complex build steps. Just clean, documented code that works right out of the box for beginners.
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
            alt="Team meeting in modern office"
            onError={e => {
              e.target.src = "https://placehold.co/390x370/e8edf5/aaa?text=About+Image";
            }}
          />
        </div>
        <div className="about-content">
          <h2 className="about-title">About Us</h2>
          <p className="about-text">
            We believe that high-quality web design shouldn't be reserved for those with years of experience.
            BeginnerUI was founded to bridge the gap between complex frameworks and visual simplicity.
          </p>
          <p className="about-text">
            Our philosophy is rooted in minimalism. By stripping away unnecessary elements, we create
            interfaces that are not only beautiful but also highly functional and accessible for everyone.
          </p>
          <p className="about-text">
            Join over 5,000 creators who are building the future of the web with our simplified components
            and design guidance.
          </p>
          <a href="#" className="about-link">
            Learn More <ArrowRight />
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-left">
          <div className="footer-logo">BeginnerUI</div>
          <div className="footer-copy">© 2024 BeginnerUI. Built for simplicity.</div>
        </div>
        <ul className="footer-links">
          {["Privacy", "Terms", "Contact"].map(item => (
            <li key={item}><a href="#">{item}</a></li>
          ))}
        </ul>
      </footer>
    </>
  );
}
