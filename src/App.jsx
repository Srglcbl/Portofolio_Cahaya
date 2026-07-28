import React, { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Menu,
  X,
} from "lucide-react";
import profileImg from "./assets/profile.png";
import drowimg from "./assets/drowsiness.png";
import water from "./assets/watering.png";
import isyarin from "./assets/isyarin.png";
import './App.css'


const FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');`;

const NAV_LINKS = ["Home", "About", "Work", "Services", "Contact"];

const STATS = [
  { value: "2", suffix: "", label: "Years learning" },
  { value: "3", suffix: "+", label: "Projects built" },
  { value: "10", suffix: "+", label: "Tools & frameworks" },
  { value: "2", suffix: "+", label: "Certifications earned" },
];

const SERVICES = [
  {
    n: "01",
    title: "Machine Learning",
    copy: "Models trained on real data, not notebooks that never ship — from problem framing to a system running in production.",
  },
  {
    n: "02",
    title: "IoT Systems",
    copy: "Sensors, edge devices, and the firmware between them, built to collect clean data reliably in the field.",
  },
  {
    n: "03",
    title: "Data Engineering",
    copy: "Pipelines that move, clean, and structure data at scale, so the models and dashboards on top of it can be trusted.",
  },
  {
    n: "04",
    title: "Web Development",
    copy: "Dashboards and front-ends that turn all of the above into something a person can actually look at and use.",
  },
];

const WORK = [
  {
    title: "Drowsiness Guard",
    tag: "Computer Vision + IoT",
    year: "2026",
    accent: "#E4572E",
    link: "https://github.com/Srglcbl/Drowsiness_Detection_Computer_Vision-ESP32",
    image: drowimg
  },
  {
    title: "Smart Watering System",
    tag: "IoT + Web Monitoring",
    year: "2025",
    accent: "#2E9E8F",
    link: "https://github.com/Srglcbl/Smart-Watering-System-dengan-ESP32-dan-Web-Monitoring-Suhu-dan-Kelembaban",
    image: water,
  },
  {
    title: "Isyarin",
    tag: "Computer Vision + Web App",
    year: "2026",
    accent: "#C9A227",
    link: "https://isyarat-web.vercel.app/",
    image: isyarin,
  },
  // { title: "Basalt Studio", tag: "Art direction", year: "2024", accent: "#8A5CF6" },
];

function useOnScreen(ref) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [ref]);
  return visible;
}

function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const visible = useOnScreen(ref);
  return (
    <div
      ref={ref}
      className={className}
      style={{
        transform: visible ? "translateY(0)" : "translateY(24px)",
        opacity: visible ? 1 : 0,
        transition: `all 0.7s cubic-bezier(.16,1,.3,1) ${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

function WhatsAppIcon({ size = 17, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.51 2 12.04 2zm5.83 14.07c-.25.7-1.23 1.28-2.02 1.44-.55.11-1.26.2-3.65-.78-3.06-1.27-5.03-4.38-5.18-4.58-.15-.2-1.23-1.64-1.23-3.13s.77-2.22 1.05-2.52c.25-.27.55-.34.73-.34.19 0 .37.01.53.01.17.01.4-.06.62.48.25.6.85 2.08.92 2.24.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.6.17.3.76 1.25 1.63 2.03 1.12 1 2.06 1.31 2.36 1.46.3.15.47.13.65-.08.17-.2.73-.85.93-1.15.2-.29.4-.24.66-.15.27.1 1.71.81 2.01.96.3.15.5.22.57.34.08.13.08.72-.16 1.42z" />
    </svg>
  );
}

function LinkedinIcon({ size = 17, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
    </svg>
  );
}

function GithubIcon({ size = 17, ...props }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      {...props}
    >
      <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5 0-.24-.01-.87-.01-1.71-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.72 0 0 .84-.27 2.75 1.05a9.32 9.32 0 0 1 5 0c1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.46.1 2.72.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.5A10.03 10.03 0 0 0 22 12.25C22 6.58 17.52 2 12 2z" />
    </svg>
  );
}

function Portrait() {
  return (
    <div className="relative w-full h-full rounded-lg overflow-hidden" style={{ background: "#1c1a17" }}>
      <img
        src={profileImg}
        alt="Jems Kemerun"
        className="w-full h-full object-cover"
        // style={{ filter: "grayscale(100%) contrast(1.05)" }}
      />
      <div
        className="absolute inset-0"
        style={{
          boxShadow: "inset 0 0 60px rgba(0,0,0,0.5)",
          border: "1px solid #2a2621",
        }}
      />
    </div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="min-h-screen w-full"
      style={{
        background: "#100f0d",
        color: "#F5F1EA",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <style>{FONT_IMPORT}</style>

      {/* NAV */}
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled ? "rgba(16,15,13,0.9)" : "transparent",
          backdropFilter: scrolled ? "blur(8px)" : "none",
          borderBottom: scrolled ? "1px solid #2a2621" : "1px solid transparent",
        }}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between h-20">
          <span
            className="text-lg tracking-tight"
            style={{ fontFamily: "'Fraunces', serif", fontWeight: 600 }}
          >
            CT<span style={{ color: "#E4572E" }}>.</span>
          </span>
          <nav className="hidden md:flex items-center gap-10 text-xs tracking-[0.2em] uppercase">
            {NAV_LINKS.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                className="opacity-70 hover:opacity-100 transition-opacity"
              >
                {l}
              </a>
            ))}
          </nav>
          <a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 text-xs tracking-[0.2em] uppercase px-5 py-2.5 rounded-full"
            style={{ border: "1px solid #E4572E", color: "#E4572E" }}
          >
            Say hello
          </a>
          <button
            className="md:hidden"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden px-6 pb-6 flex flex-col gap-4" style={{ background: "#100f0d" }}>
            {NAV_LINKS.map((l) => (
              <a
                key={l}
                href={`#${l.toLowerCase()}`}
                onClick={() => setMenuOpen(false)}
                className="text-sm tracking-[0.2em] uppercase opacity-80"
              >
                {l}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="home" className="relative pt-36 pb-24 md:pt-44 md:pb-32 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-14 items-center relative">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <span className="w-8 h-px" style={{ background: "#E4572E" }} />
              <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#E4572E" }}>
                Portfolio, 2026
              </span>
            </div>
            <h1
              className="leading-[0.95] mb-6"
              style={{ fontFamily: "'Inter', sans-serif", fontSize: "clamp(2.2rem, 4vw, 4rem)", fontWeight: 700 }}
            >
              Cahaya Tresna 
              <br />
              <span style={{ color: "#8A8578", fontStyle: "italic", fontWeight: 100 }}>
                AI, IOT, & Web.
              </span>
              <br />
              
            </h1>
            <p className="max-w-md text-sm md:text-base leading-relaxed mb-9" style={{ color: "#A39D8E" }}>
              AI, IoT, and Website Development turning raw signals into systems that
              think from embedded sensors to models that make sense of what
              they collect.
            </p>
            <div className="flex items-center gap-6">
              <a
                href="#work"
                className="inline-flex items-center gap-2 text-sm px-6 py-3.5 rounded-full font-medium"
                style={{ background: "#E4572E", color: "#100f0d" }}
              >
                View the work <ArrowUpRight size={16} />
              </a>
              <div className="flex items-center gap-6" style={{ color: "#6b6558" }}>
                <a href="https://wa.me/6282118953039" target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={17} className="hover:opacity-70 cursor-pointer" />
                </a>
                <a href="https://linkedin.com/in/cahaya-tresna-afra-syaefu" target="_blank" rel="noopener noreferrer">
                  <LinkedinIcon size={17} className="hover:opacity-70 cursor-pointer" />
                </a>
                <a href="https://github.com/Srglcbl" target="_blank" rel="noopener noreferrer">
                  <GithubIcon size={17} className="hover:opacity-70 cursor-pointer" />
                </a>
              </div>
            </div>
          </div>

          <Reveal className="relative aspect-[4/5] max-w-sm mx-auto w-full">
            <Portrait />
            <div
              className="absolute -bottom-5 -left-5 px-4 py-3 rounded-lg text-xs"
              style={{ background: "#1c1a17", border: "1px solid #2a2621" }}
            >
              <span className="block" style={{ color: "#E4572E" }}>Currently</span>
              <span style={{ color: "#A39D8E" }}>Open for Q3 projects</span>
            </div>
          </Reveal>
        </div>

        <div
          className="hidden md:flex absolute right-10 bottom-0 items-center gap-3 text-[10px] tracking-[0.3em] uppercase"
          style={{ color: "#6b6558", writingMode: "vertical-rl" }}
        >
          Scroll down
          <ArrowDown size={12} style={{ writingMode: "horizontal-tb" }} />
        </div>
      </section>

      {/* MARQUEE */}
      <div className="border-y overflow-hidden py-4" style={{ borderColor: "#2a2621" }}>
        <div className="flex whitespace-nowrap animate-[marquee_28s_linear_infinite]" style={{ width: "max-content" }}>
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center">
              {["Machine Learning", "Front-End Dev", "Robotics & Automations", "Data Analysis", "Internet of Things"].map((t) => (
                <span key={t} className="flex items-center text-sm mx-6" style={{ color: "#6b6558" }}>
                  {t}
                  <span className="mx-6 w-1.5 h-1.5 rounded-full" style={{ background: "#E4572E" }} />
                </span>
              ))}
            </div>
          ))}
        </div>
        <style>{`@keyframes marquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }`}</style>
      </div>

      {/* ABOUT */}
      <section id="about" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-16">
          <Reveal>
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#E4572E" }}>
              About
            </span>
            <h2
              className="mt-4 mb-6 leading-tight"
              style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)" }}
            >
              An engineer who connects hardware, software, data, and models end to end.
            </h2>
            <p className="text-sm md:text-base leading-relaxed mb-4" style={{ color: "#A39D8E" }}>
              My work sits at the intersection of three layers: sensors that
              capture the real world, pipelines that move and clean that data,
              and models that turn it into something a system can act on.
            </p>
            <p className="text-sm md:text-base leading-relaxed mb-8" style={{ color: "#A39D8E" }}>
              On the hardware side, that means IoT devices and embedded sensors.
              On the backend, data pipelines and model training. And on the
              front end, the dashboards and web apps that make it all usable 
              built with the same care as everything underneath.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm border-b pb-1"
              style={{ borderColor: "#E4572E", color: "#F5F1EA" }}
            >
              More about my process <ArrowUpRight size={14} />
            </a>
          </Reveal>

          <Reveal delay={120} className="grid grid-cols-2 gap-px" style={{ background: "#2a2621" }}>
            {STATS.map((s) => (
              <div key={s.label} className="p-8" style={{ background: "#100f0d" }}>
                <div
                  className="mb-2"
                  style={{ fontFamily: "'Fraunces', serif", fontSize: "2.4rem", color: "#E4572E" }}
                >
                  {s.value}
                  <span className="text-lg align-top">{s.suffix}</span>
                </div>
                <div className="text-xs tracking-wide" style={{ color: "#8A8578" }}>
                  {s.label}
                </div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-24 md:py-32" style={{ background: "#151310" }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <Reveal className="mb-14 flex items-end justify-between flex-wrap gap-4">
            <div>
              <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#E4572E" }}>
                What I do
              </span>
              <h2
                className="mt-4"
                style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)" }}
              >
                Services
              </h2>
            </div>
            <p className="max-w-xs text-sm" style={{ color: "#8A8578" }}>
              Four disciplines, one point of view — every engagement draws on
              all of them.
            </p>
          </Reveal>

          <div className="grid md:grid-cols-2 gap-px" style={{ background: "#2a2621" }}>
            {SERVICES.map((s, i) => (
              <Reveal key={s.n} delay={i * 80} className="p-8 md:p-10" style={{ background: "#151310" }}>
                <div className="flex items-start justify-between mb-6">
                  <span
                    style={{ fontFamily: "'Fraunces', serif", fontSize: "1rem", color: "#6b6558" }}
                  >
                    {s.n}
                  </span>
                  <ArrowUpRight size={18} style={{ color: "#E4572E" }} />
                </div>
                <h3 className="text-lg mb-3" style={{ fontFamily: "'Fraunces', serif" }}>
                  {s.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: "#8A8578" }}>
                  {s.copy}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WORK */}
      <section id="work" className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <Reveal className="mb-14">
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#E4572E" }}>
              Selected work
            </span>
            <h2
              className="mt-4"
              style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(1.8rem, 3.4vw, 2.6rem)" }}
            >
              Recent projects
            </h2>
          </Reveal>

          <div className="grid sm:grid-cols-2 gap-6">
            {WORK.map((w, i) => (
              <Reveal key={w.title} delay={i * 90}>
                <a
                  href={w.link || "#"}
                  target={w.link ? "_blank" : undefined}
                  rel={w.link ? "noopener noreferrer" : undefined}
                  className="group block rounded-xl overflow-hidden"
                  style={{ border: "1px solid #2a2621" }}
                >
                  <div
                    className="aspect-[16/10] flex items-center justify-center relative overflow-hidden"
                    style={{ background: "#1c1a17" }}
                  >
                    {w.image ? (
                      <img
                        src={w.image}
                        alt={w.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    ) : (
                      <span
                        className="text-6xl font-light opacity-20 group-hover:scale-110 transition-transform duration-500"
                        style={{ fontFamily: "'Inter', sans-serif", color: w.accent }}
                      >
                        {w.title[0]}
                      </span>
                    )}
                    <div
                      className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center"
                      style={{ background: `${w.accent}25` }}
                    >
                      <ArrowUpRight size={28} style={{ color: "#fff" }} />
                    </div>
                  </div>
                  <div className="p-6 flex items-center justify-between">
                    <div>
                      <h3 className="text-base mb-1">{w.title}</h3>
                      <span className="text-xs" style={{ color: "#6b6558" }}>
                        {w.tag}
                      </span>
                    </div>
                    <span className="text-xs" style={{ color: "#6b6558" }}>
                      {w.year}
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT / FOOTER */}
      <section id="contact" className="py-24 md:py-32" style={{ borderTop: "1px solid #2a2621" }}>
        <div className="max-w-6xl mx-auto px-6 md:px-10 text-center">
          <Reveal>
            <span className="text-xs tracking-[0.3em] uppercase" style={{ color: "#E4572E" }}>
              Let's talk
            </span>
            <h2
              className="mt-4 mb-8 leading-tight"
              style={{ fontFamily: "'Fraunces', serif", fontSize: "clamp(2rem, 5vw, 3.4rem)" }}
            >
              Got a project in mind?
            </h2>
            <a
              href="mailto:cahayatresna128@gmail.com"
              className="inline-flex items-center gap-2 text-base md:text-lg px-8 py-4 rounded-full font-medium"
              style={{ background: "#E4572E", color: "#100f0d" }}
            >
              cahayatresna128@gmail.com <ArrowUpRight size={18} />
            </a>
          </Reveal>
        </div>

        <div
          className="max-w-6xl mx-auto px-6 md:px-10 mt-24 pt-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs"
          style={{ borderTop: "1px solid #2a2621", color: "#6b6558" }}
        >
          <span>© 2026 Cahaya Tresna. All rights reserved.</span>
          <div className="flex items-center gap-6">
            <a href="https://wa.me/6282118953039" target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={15} className="hover:opacity-70 cursor-pointer" />
            </a>
            <a href="https://linkedin.com/in/cahaya-tresna-afra-syaefu" target="_blank" rel="noopener noreferrer">
                <LinkedinIcon size={15} className="hover:opacity-70 cursor-pointer" />
            </a>
            <a href="https://github.com/Srglcbl" target="_blank" rel="noopener noreferrer">
                <GithubIcon size={15} className="hover:opacity-70 cursor-pointer" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}