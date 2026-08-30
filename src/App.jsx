import React, { useState } from "react";
import "./App.css";
import profileImg from "./assets/profile.png";
import drowsinessDashboard from "./assets/drowsiness.png";
import drowsinessHardware from "./assets/drowsiness2.png";
import isyarin from "./assets/isyarin.png";
import isyarin2 from "./assets/isyarin2.png";
import Dripper from "./assets/Dripper.jpg";
import Kontrol from "./assets/Kontrol.jpg";
import brinLogo from "./assets/brin-logo.png";
import codvedaLogo from "./assets/codveda-logo.png";
import analis from "./assets/analis.png";
import data from "./assets/data.png";

const PROJECTS = [
  {
    images: [drowsinessDashboard, drowsinessHardware],
    tags: ["Computer Vision", "IoT", "ESP32"],
    title: "Drowsiness Guard",
    link: "https://github.com/Srglcbl/Drowsiness_Detection_Computer_Vision-ESP32",
    desc: "Real-time driver drowsiness detection built on an ESP32 and computer vision, alerting before microsleep sets in.",
  },
  {
    images: [Dripper, Kontrol],
    tags: ["IoT", "Web Monitoring", "ESP32"],
    title: "Smart Watering System",
    link: "https://github.com/Srglcbl/Smart-Watering-System-dengan-ESP32-dan-Web-Monitoring-Suhu-dan-Kelembaban",
    desc: "Automated plant watering with ESP32 sensors and a web dashboard for live temperature and humidity readings.",
  },
  {
    images: [isyarin, isyarin2],
    tags: ["Computer Vision", "Web App"],
    title: "Isyarin",
    link: "https://isyarat-web.vercel.app/",
    desc: "A sign-language recognition web app that turns hand gestures into readable text in real time.",
  },
  {
    images: [analis, data],
    tags: ["Python", "Gemini API", "Streamlit"],
    title: "AI Data Analyst Agent",
    link: "https://ai-data-analyst-agent-9w22bccfdmajzazaktqzyv.streamlit.app/",
    desc: "An agent that answers business questions about sales data in plain language, using Gemini function calling to run Pandas analysis and auto-generate charts.",
  },
];

const ARROW_SCRIBBLE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 90 90'><path d='M8 8 C 20 40, 40 60, 78 72' stroke='%231A1A1A' stroke-width='2.5' fill='none' stroke-linecap='round'/><path d='M62 68 L78 72 L74 56' stroke='%231A1A1A' stroke-width='2.5' fill='none' stroke-linecap='round' stroke-linejoin='round'/></svg>";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [portIdx, setPortIdx] = useState(0);
  const project = PROJECTS[portIdx];

  const cyclePort = (dir) => {
    setPortIdx((i) => (i + dir + PROJECTS.length) % PROJECTS.length);
  };

  return (
    <>
      {/* NAVBAR */}
      <header>
        <div className="nav wrap">
          <nav className="nav-links" style={menuOpen ? { display: "none" } : undefined}>
            <a href="#home" className="active">Home</a>
            <a href="#services">Service</a>
            <a href="#experience">About</a>
          </nav>
          <a href="#home" className="logo"><span className="logo-mark">CT</span> Cahaya Tresna</a>
          <nav className="nav-links" style={menuOpen ? { display: "none" } : undefined}>
            <a href="#">Resume</a>
            <a href="#portfolio">Project</a>
            <a href="#contact">Contact Us</a>
          </nav>
          <button className="burger" aria-label="Menu" onClick={() => setMenuOpen((v) => !v)}>
            <span></span><span></span><span></span>
          </button>
        </div>
        {menuOpen && (
          <div
            className="nav-links"
            style={{
              display: "flex", flexDirection: "column", position: "absolute",
              left: 0, right: 0, top: 64, background: "#181818",
              padding: "20px 32px", gap: 16, zIndex: 99,
            }}
          >
            <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Service</a>
            <a href="#experience" onClick={() => setMenuOpen(false)}>About</a>
            <a href="#portfolio" onClick={() => setMenuOpen(false)}>Project</a>
            <a href="#contact" onClick={() => setMenuOpen(false)}>Contact Us</a>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="hero" id="home">
        <div className="wrap">
          <div className="hero-top">
            <span className="pill">🟢 Open for Q3 Projects</span>
            <h1>I'm Cahaya Tresna,<br /><span className="accent">AI, IoT & Web</span> Developer</h1>
          </div>

          <div className="hero-main">
            <div className="hero-side left">
              <div className="quote-block">
                <span className="quote-mark">"</span>
                Turning raw signals into systems that think — from embedded sensors to models that make sense of what they collect.
              </div>
              <div className="hero-stat">
                <div className="num">4+</div>
                <div className="lbl">Projects Built</div>
              </div>
            </div>

            <div className="hero-photo">
              <img className="arrow-scribble" src={ARROW_SCRIBBLE} alt="" />
              <img src={profileImg} className="avatar-hero" alt="Cahaya Tresna" />
            </div>

            <div className="hero-side right">
              <div className="side-card">
                <div className="num">10+</div>
                <div className="lbl">Tools & Frameworks</div>
              </div>
            </div>
          </div>

          <div className="hero-btns">
            <a href="#portfolio" className="btn btn-outline">View Work ↗</a>
            <a href="#contact" className="btn btn-solid">Say Hello</a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="services" id="services">
        <div className="wrap">
          <div className="services-head">
            <h2>What I <span className="accent">Do</span></h2>
            <p>Four disciplines, one point of view — every project draws on all of them, from sensor to screen.</p>
          </div>
          <div className="services-grid">
            {["Machine Learning", "IoT Systems", "Data Engineering", "Web Development"].map((title, i) => (
              <div className={`service-card${i === 0 ? " active" : ""}`} key={title}>
                <h3>{title}</h3>
                <div className="service-visual">
                  <div className="mock-lines">
                    <div className="bar"></div><div className="bar"></div><div className="bar"></div>
                  </div>
                </div>
                <button className="arrow-btn">↗</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERNSHIP EXPERIENCE */}
      <section className="experience" id="experience">
        <div className="wrap">
          <span className="eyebrow">Career Path</span>
          <h2>Internship Experience</h2>
          <div className="timeline">
            <div className="tl-row">
              <div className="tl-left">
                <img src={brinLogo} alt="BRIN" className="tl-logo" />
                <h4>BRIN</h4><span>2026</span>
              </div>
              <div className="tl-dot"></div>
              <div className="tl-right">
                <h4>Robotics Intern</h4>
                <p>Developed a Model Predictive Control (MPC) approach for the O-Seater autonomous mobile robot at Indonesia's National Research and Innovation Agency.</p>
              </div>
            </div>
            <div className="tl-row">
              <div className="tl-left">
                <img src={codvedaLogo} alt="Codveda" className="tl-logo tl-logo-codveda" />
                <h4>Codveda</h4><span>2026</span>
              </div>
              <div className="tl-dot"></div>
              <div className="tl-right">
                <h4>Machine Learning Intern</h4>
                <p>Built and evaluated machine learning models as part of a remote internship program, strengthening the data-to-model pipeline behind projects like this portfolio's.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RECENT PROJECTS TIMELINE */}
      <section className="experience" id="recent-projects">
        <div className="wrap">
          <span className="eyebrow">Selected Work</span>
          <h2>Recent Projects</h2>
          <div className="timeline">
            <div className="tl-row">
              <div className="tl-left"><h4>Drowsiness Guard</h4><span>2026</span></div>
              <div className="tl-dot"></div>
              <div className="tl-right">
                <h4>Computer Vision + IoT</h4>
                <p>Real-time driver drowsiness detection built on an ESP32 and computer vision, alerting before microsleep sets in.</p>
              </div>
            </div>
            <div className="tl-row">
              <div className="tl-left"><h4>Smart Watering System</h4><span>2025</span></div>
              <div className="tl-dot"></div>
              <div className="tl-right">
                <h4>IoT + Web Monitoring</h4>
                <p>Automated plant watering with ESP32 sensors and a web dashboard for live temperature and humidity readings.</p>
              </div>
            </div>
            <div className="tl-row">
              <div className="tl-left"><h4>Isyarin</h4><span>2026</span></div>
              <div className="tl-dot"></div>
              <div className="tl-right">
                <h4>Computer Vision + Web App</h4>
                <p>A sign-language recognition web app that turns hand gestures into readable text in real time.</p>
              </div>
            </div>
            <div className="tl-row">
              <div className="tl-left"><h4>AI Data Analyst Agent</h4><span>2026</span></div>
              <div className="tl-dot"></div>
              <div className="tl-right">
                <h4>Python + Gemini API</h4>
                <p>An AI agent that turns plain-language questions about sales data into Pandas analysis and auto-generated charts.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT / WHY */}
      <section className="why">
        <div className="why-photo">
          <div className="why-photo-wrap">
            <div className="blob"></div>
            <img src={profileImg} className="avatar-why" alt="Cahaya Tresna" />
          </div>
        </div>
        <div className="why-copy">
          <span className="eyebrow">About Me</span>
          <h2>An engineer who connects <span className="accent">hardware, data & software</span> end to end</h2>
          <p className="desc">
            My work sits at the intersection of three layers: sensors that capture the real world, pipelines
            that move and clean that data, and models that turn it into something a system can act on — built
            with the same care as the dashboards that make it usable.
          </p>
          <div className="why-stats">
            <div><div className="num">2</div><div className="lbl">Years Learning</div></div>
            <div><div className="num">2+</div><div className="lbl">Certifications Earned</div></div>
          </div>
          <a href="#contact" className="btn btn-solid">Say Hello</a>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="portfolio" id="portfolio">
        <div className="wrap">
          <div className="portfolio-head">
            <div>
              <span className="eyebrow">Selected Work</span>
              <h2>Let's Have a Look at<br />my <span className="accent">Portfolio</span></h2>
            </div>
            <a href="https://github.com/Srglcbl" target="_blank" rel="noopener noreferrer" className="btn btn-solid">
              See More ↗
            </a>
          </div>
          <div className="portfolio-slider">
            {project.images ? (
              <>
                <div className="port-img"><img src={project.images[0]} alt={`${project.title} — screen 1`} /></div>
                <div className="port-img"><img src={project.images[1]} alt={`${project.title} — screen 2`} /></div>
              </>
            ) : (
              <>
                <div className="port-img" style={{ background: project.grads[0] }}></div>
                <div className="port-img" style={{ background: project.grads[1] }}></div>
              </>
            )}
          </div>
          <div className="port-nav">
            <button onClick={() => cyclePort(-1)}>←</button>
            <button onClick={() => cyclePort(1)}>→</button>
          </div>
          <div className="port-tags">
            {project.tags.map((t) => <span key={t}>{t}</span>)}
          </div>
          <div className="port-title">
            {project.title}{" "}
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="arrow-btn" style={{ textDecoration: "none" }}>
              ↗
            </a>
          </div>
          <p className="desc">{project.desc}</p>
        </div>
      </section>

      {/* HOW I BUILD */}
      <section className="testimonials">
        <div className="test-head">
          <h2>How I <span className="accent">Build</span></h2>
          <p>Three layers, one workflow — every project moves through all of them.</p>
        </div>
        <div className="test-grid">
          <div className="test-card">
            <div className="test-score">Hardware</div>
            <p className="quote">Sensors and embedded devices — IoT hardware and firmware built to collect clean data reliably out in the field.</p>
          </div>
          <div className="test-card main">
            <div className="test-score">Data & Models</div>
            <p className="quote">Pipelines that move, clean, and structure data at scale, feeding machine learning models trained on real data — not notebooks that never ship.</p>
          </div>
          <div className="test-card">
            <div className="test-score">Software</div>
            <p className="quote">Dashboards and web apps that turn all of the above into something a person can actually look at and use.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta" id="contact">
        <div className="wrap">
          <span className="eyebrow" style={{ justifyContent: "center", display: "flex" }}>Let's Talk</span>
          <h2>Got a Project<br />in Mind? <span className="accent">Let's Discuss</span></h2>
          <form
            className="cta-form"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = "mailto:cahayatresna128@gmail.com";
            }}
          >
            <input type="email" placeholder="Enter Email Address" required />
            <button className="btn btn-solid" type="submit">Say Hello</button>
          </form>
          <div className="cta-badges">
            <span><span className="check">✓</span> 4+ Projects Built</span>
            <span><span className="check">✓</span> 2+ Certifications</span>
            <span><span className="check">✓</span> Open for Q3 Projects</span>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marquee-wrap">
        <div className="marquee">
          {Array.from({ length: 2 }).map((_, i) => (
            <React.Fragment key={i}>
              <span>Machine Learning</span>
              <span>Front-End Dev</span>
              <span>Robotics & Automation</span>
              <span>Data Analysis</span>
              <span>Internet of Things</span>
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* FOOTER */}
      <footer>
        <div className="wrap">
          <div className="footer-top">
            <h2>Let's Connect</h2>
            <a href="mailto:cahayatresna128@gmail.com" className="btn btn-solid">Say Hello</a>
          </div>
          <div className="footer-grid">
            <div>
              <div className="logo"><span className="logo-mark">CT</span> Cahaya Tresna</div>
              <p>AI, IoT, and web engineer turning raw signals into systems that think — from embedded sensors to models that make sense of what they collect.</p>
              <div className="socials">
                <a href="https://wa.me/6282118953039" target="_blank" rel="noopener noreferrer" title="WhatsApp">w</a>
                <a href="https://linkedin.com/in/cahaya-tresna-afra-syaefu" target="_blank" rel="noopener noreferrer" title="LinkedIn">in</a>
                <a href="https://github.com/Srglcbl" target="_blank" rel="noopener noreferrer" title="GitHub">gh</a>
              </div>
            </div>
            <div>
              <h5>Navigation</h5>
              <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#recent-projects">Projects</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#portfolio">Work</a></li>
              </ul>
            </div>
            <div>
              <h5>Contact</h5>
              <ul>
                <li><a href="https://wa.me/6282118953039" target="_blank" rel="noopener noreferrer" style={{ color: "inherit" }}>WhatsApp</a></li>
                <li><a href="mailto:cahayatresna128@gmail.com" style={{ color: "inherit" }}>cahayatresna128@gmail.com</a></li>
              </ul>
            </div>
            <div>
              <h5>Currently</h5>
              <p style={{ fontSize: 14, color: "#a7a49d", lineHeight: 1.7 }}>
                Open for Q3 2026 projects — reach out if something's a fit.
              </p>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Cahaya Tresna. All rights reserved.</span>
          </div>
        </div>
      </footer>
    </>
  );
}