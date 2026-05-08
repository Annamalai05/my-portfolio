import { useState, useEffect, useRef } from "react";

const NAV_LINKS = ["Home", "About", "Skills", "Experience", "Projects", "Contact"];

const TYPED_TEXT = "Hi, I'm Annamalai";

function useTypewriter(text, speed = 80) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDisplayed("");
    setDone(false);
    let i = 0;
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1));
      i++;
      if (i >= text.length) { clearInterval(interval); setDone(true); }
    }, speed);
    return () => clearInterval(interval);
  }, [text, speed]);
  return { displayed, done };
}

function useInView(ref, threshold = 0.15) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [ref, threshold]);
  return inView;
}

function AnimSection({ children, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref);
  return (
    <div ref={ref} className={className} style={{
      opacity: inView ? 1 : 0,
      transform: inView ? "translateY(0)" : "translateY(48px)",
      transition: "opacity 0.8s cubic-bezier(.4,0,.2,1), transform 0.8s cubic-bezier(.4,0,.2,1)"
    }}>
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("Home");
  const { displayed, done } = useTypewriter(TYPED_TEXT, 75);
  const sectionRefs = useRef({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.dataset.section);
        });
      },
      { threshold: 0.4 }
    );
    NAV_LINKS.forEach((sec) => {
      if (sectionRefs.current[sec]) observer.observe(sectionRefs.current[sec]);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (section) => {
    sectionRefs.current[section]?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div style={styles.root}>
      {/* Animated BG */}
      <div style={styles.bgGlow1} />
      <div style={styles.bgGlow2} />
      <div style={styles.bgGlow3} />

      {/* NAVBAR */}
      <nav style={styles.navbar}>
        <span style={styles.logo} />
        {/* Desktop Nav */}
        <ul style={styles.navLinks}>
          {NAV_LINKS.map((n) => (
            <li key={n} onClick={() => scrollTo(n)} style={{
              ...styles.navItem,
              color: activeSection === n ? "#a78bfa" : "#e2e8f0",
              borderBottom: activeSection === n ? "2px solid #a78bfa" : "2px solid transparent",
            }}>{n}</li>
          ))}
        </ul>
        {/* Hamburger */}
        <button onClick={() => setMenuOpen(!menuOpen)} style={styles.hamburger} aria-label="Menu">
          <span style={{ ...styles.ham1, transform: menuOpen ? "rotate(45deg) translate(5px,5px)" : "none" }} />
          <span style={{ ...styles.ham2, opacity: menuOpen ? 0 : 1 }} />
          <span style={{ ...styles.ham3, transform: menuOpen ? "rotate(-45deg) translate(5px,-5px)" : "none" }} />
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div style={styles.mobileMenu}>
          {NAV_LINKS.map((n) => (
            <div key={n} onClick={() => scrollTo(n)} style={{
              ...styles.mobileItem,
              color: activeSection === n ? "#a78bfa" : "#e2e8f0",
            }}>{n}</div>
          ))}
        </div>
      )}

      {/* ── HOME ── */}
      <section ref={(el) => (sectionRefs.current["Home"] = el)} data-section="Home" style={styles.section}>
        <div style={styles.homeInner}>
          {/* Profile Image */}
          <div style={styles.avatarRing}>
           <div style={styles.avatar}>
  <img
    src="/profile.jpg"
    alt="Annamalai"
    style={{ width: "100%", height: "110%", objectFit: "cover" }}
  />
</div>
          </div>

          {/* Typewriter */}
          <h1 style={styles.typewriter}>
            {displayed}
            <span style={{ ...styles.cursor, opacity: done ? 0 : 1 }}>|</span>
          </h1>
          <p style={styles.homeSubtitle}>AI/ML Engineer, Software Developer &amp; Tech Enthusiast</p>
          <div style={styles.homeBtns}>
            <button onClick={() => scrollTo("Projects")} style={styles.btnPrimary}>View Projects</button>
            <button onClick={() => scrollTo("Contact")} style={styles.btnOutline}>Contact Me</button>
            <a href="/resume.pdf" download="Annamalai_Resume.pdf" style={styles.btnResume}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" width="17" height="17" style={{ marginRight: 7, verticalAlign: "middle" }}>
                <path d="M12 3v12M7 11l5 5 5-5"/>
                <path d="M4 19h16" strokeLinecap="round"/>
              </svg>
              Download Resume
            </a>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section ref={(el) => (sectionRefs.current["About"] = el)} data-section="About" style={styles.section}>
        <AnimSection>
          <div style={styles.sectionInner}>
            <div style={styles.pill}>About Me</div>
            <h2 style={styles.sectionHeading}>Who I Am</h2>
            <div style={styles.divider}/>
            <div style={styles.aboutCard}>
              <p style={styles.aboutText}>
                I'm a passionate <span style={styles.highlight}>Software Developer</span> with a strong foundation in building scalable, user-friendly applications. I thrive on turning complex problems into elegant, efficient solutions using modern technologies.
              </p>
              <p style={styles.aboutText}>
                My journey in software development has been driven by curiosity and a relentless desire to learn. From crafting intuitive front-end interfaces to architecting robust back-end systems, I bring both creativity and precision to every project I undertake.
              </p>
              <p style={styles.aboutText}>
                When I'm not coding, I explore new frameworks, contribute to open-source projects, and stay updated with the ever-evolving world of technology. I believe great software isn't just functional — it's an experience.
              </p>
              <div style={styles.skillTags}>
                {["Python", "Javascript", "Node.js", "Java", "SQL", "REST APIs", "Git"].map(s => (
                  <span key={s} style={styles.tag}>{s}</span>
                ))}
              </div>
            </div>
          </div>
        </AnimSection>
      </section>

       {/* ── SKILLS ── */}
      <section ref={(el) => (sectionRefs.current["Skills"] = el)} data-section="Skills" style={{ ...styles.section, minHeight: "70vh" }}>
        <AnimSection>
          <div style={styles.sectionInner}>
            <div style={styles.pill}>Skills</div>
            <h2 style={styles.sectionHeading}>Technologies I Use</h2>
            <div style={styles.divider}/>
            <div style={styles.skillsGrid}>
              {[
                {
                  name: "Python", color: "#3b82f6", bg: "#1e3a5f33",
                  icon: <svg viewBox="0 0 48 48" width="38" height="38"><path fill="#3776ab" d="M24 3c-5.5 0-10 2-10 6v3h10v2H10c-4 0-7 3-7 8s3 8 7 8h3v-4c0-4 3-6 7-6h8c4 0 7-2 7-6V9c0-4-4-6-11-6zm-2 4a2 2 0 110 4 2 2 0 010-4z"/><path fill="#ffd43b" d="M34 18v4c0 4-3 6-7 6h-8c-4 0-7 2-7 6v5c0 4 4 6 11 6s11-2 11-6V36H24v-2h14c4 0 7-3 7-8s-3-8-7-8h-4zm-8 22a2 2 0 110 4 2 2 0 010-4z"/></svg>
                },
                {
                  name: "JavaScript", color: "#f59e0b", bg: "#451a0333",
                  icon: <svg viewBox="0 0 48 48" width="38" height="38"><rect width="48" height="48" rx="6" fill="#f7df1e"/><path fill="#222" d="M13 36.5l3.2-1.9c.6 1.1 1.2 2 2.5 2 1.3 0 2-.5 2-2.5V22h4v12.2c0 4.1-2.4 6-5.9 6-3.2 0-5-1.7-5.8-3.7zm12.5-.6l3.2-2c.8 1.3 1.9 2.3 3.8 2.3 1.6 0 2.6-.8 2.6-1.9 0-1.3-.9-1.8-2.8-2.6l-1-.4c-2.8-1.2-4.6-2.7-4.6-5.8 0-2.9 2.2-5.1 5.7-5.1 2.5 0 4.2.9 5.5 3.1l-3 2c-.7-1.2-1.4-1.7-2.5-1.7-1.1 0-1.8.7-1.8 1.7 0 1.2.7 1.7 2.5 2.4l1 .4c3.2 1.4 5 2.8 5 6 0 3.4-2.7 5.4-6.3 5.4-3.5 0-5.8-1.7-6.9-3.8z"/></svg>
                },
                {
                  name: "Java", color: "#f97316", bg: "#431a0533",
                  icon: <svg viewBox="0 0 48 48" width="38" height="38"><path fill="#f97316" d="M20 6s-4 4-2 8c1.5 3 5 4 5 8s-4 6-4 6 4-2 5-6c1-4-3-6-3-9 0-4 4-5 4-5s-5 0-5-2zM15 32s-2 1-2 3 5 3 12 3 12-1 12-3-2-3-2-3-2 2-10 2-10-2-10-2zm-1 6s-2 1-2 2 5 2 12 2 12-1 12-2-2-2-2-2-2 1-10 1-10-1-10-1z"/><path fill="#ea580c" d="M28 22s4 2 4 5-3 4-3 4 5-1 5-5-6-4-6-4zm-8 4s-3 1-3 4 4 5 4 5-4-1-4-5 3-4 3-4z"/></svg>
                },
                {
                  name: "Node.js", color: "#22c55e", bg: "#14532d33",
                  icon: <svg viewBox="0 0 48 48" width="38" height="38"><path fill="#339933" d="M24 4L6 14v20l18 10 18-10V14L24 4zm0 3.5l14 7.8V33l-14 7.8L10 33V15.3l14-7.8z"/><path fill="#fff" d="M24 14c-2.2 0-4 1.8-4 4s1.8 4 4 4 4-1.8 4-4-1.8-4-4-4zm0 10c-3.3 0-6 2.7-6 6h12c0-3.3-2.7-6-6-6z"/></svg>
                },
                {
                  name: "Django", color: "#10b981", bg: "#064e3b33",
                  icon: <svg viewBox="0 0 48 48" width="38" height="38"><rect width="48" height="48" rx="6" fill="#092e20"/><path fill="#44b78b" d="M26 8h5v22c-2.5.5-5 .7-7.5.7-7 0-10.5-3-10.5-9 0-5.7 3.8-9.4 9.7-9.4 1.5 0 2.6.2 3.3.4V8zm0 9.2c-.7-.2-1.6-.4-2.8-.4-3.4 0-5.4 2-5.4 5.5 0 3.4 1.9 5.3 5.2 5.3 1 0 1.7-.1 3-.3V17.2zM33 8h5v5h-5V8zm0 8h5v24h-5V16z"/></svg>
                },
                {
                  name: "SQL", color: "#06b6d4", bg: "#164e6333",
                  icon: <svg viewBox="0 0 48 48" width="38" height="38"><ellipse cx="24" cy="12" rx="16" ry="6" fill="#0891b2"/><path fill="#06b6d4" d="M8 12v8c0 3.3 7.2 6 16 6s16-2.7 16-6v-8c0 3.3-7.2 6-16 6S8 15.3 8 12z"/><path fill="#0891b2" d="M8 20v8c0 3.3 7.2 6 16 6s16-2.7 16-6v-8c0 3.3-7.2 6-16 6S8 23.3 8 20z"/><path fill="#06b6d4" d="M8 28v8c0 3.3 7.2 6 16 6s16-2.7 16-6v-8c0 3.3-7.2 6-16 6S8 31.3 8 28z"/></svg>
                },
                {
                  name: "HTML", color: "#f97316", bg: "#431a0533",
                  icon: <svg viewBox="0 0 48 48" width="38" height="38"><path fill="#e34f26" d="M6 4l3.5 39L24 47l14.5-4L42 4H6z"/><path fill="#ef652a" d="M24 44l11.7-3.2 3-33.6H24v36.8z"/><path fill="#fff" d="M24 26h-5.5l-.4-4.5H24v-4.4H13.8l1.1 12.3H24V26zm0 8.8l-.1.1-4.6-1.2-.3-3.5H15l.6 6.4 8.3 2.3.1-.1V34.8z"/><path fill="#ebebeb" d="M24 26v4.4h5.1l-.5 5.2-4.6 1.2V41l8.3-2.3 1-10.7H24zm.1-12.4v4.4h10.2l.3-4.4H24.1z"/></svg>
                },
                {
                  name: "CSS", color: "#3b82f6", bg: "#1e3a5f33",
                  icon: <svg viewBox="0 0 48 48" width="38" height="38"><path fill="#1572b6" d="M6 4l3.5 39L24 47l14.5-4L42 4H6z"/><path fill="#33a9dc" d="M24 44l11.7-3.2 3-33.6H24v36.8z"/><path fill="#fff" d="M24 26H18.6l-.4-4.5H24v-4.4H13.8l1.1 12.3H24V26zm0 8.8-.1.1-4.6-1.2-.3-3.5H15l.6 6.4L24 41v-6.2z"/><path fill="#ebebeb" d="M24 26v4.4h5.1l-.5 5.2-4.6 1.2V41l8.3-2.3 1-10.7H24zm.1-12.4v4.4h10.2l.3-4.4H24.1z"/></svg>
                },
                {
                  name: "Git", color: "#f97316", bg: "#431a0533",
                  icon: <svg viewBox="0 0 48 48" width="38" height="38"><path fill="#f05032" d="M44.5 22.1L25.9 3.5a3.3 3.3 0 00-4.7 0l-4.7 4.7 5.9 5.9a3.9 3.9 0 014.9 5l5.7 5.7a3.9 3.9 0 11-2.3 2.2l-5.3-5.3v13.9a3.9 3.9 0 11-3.2 0V21.2a3.9 3.9 0 01-2.1-5.1l-5.8-5.9-15.4 15.4a3.3 3.3 0 000 4.7L18.6 44.5a3.3 3.3 0 004.7 0L44.5 26.8a3.3 3.3 0 000-4.7z"/></svg>
                },
                {
                  name: "GitHub", color: "#a78bfa", bg: "#2e106533",
                  icon: <svg viewBox="0 0 48 48" width="38" height="38"><path fill="#e2e8f0" d="M24 4C12.95 4 4 12.95 4 24c0 8.85 5.74 16.35 13.67 18.99.99.18 1.37-.43 1.37-.96v-3.36c-5.58 1.21-6.75-2.69-6.75-2.69-.91-2.31-2.22-2.93-2.22-2.93-1.82-1.24.14-1.22.14-1.22 2.01.14 3.07 2.07 3.07 2.07 1.79 3.06 4.69 2.18 5.83 1.67.18-1.3.7-2.18 1.27-2.68-4.45-.51-9.13-2.23-9.13-9.9 0-2.19.78-3.97 2.06-5.37-.21-.51-.9-2.54.19-5.3 0 0 1.68-.54 5.5 2.05A19.16 19.16 0 0124 12.55c1.7.01 3.41.23 5.01.67 3.81-2.59 5.49-2.05 5.49-2.05 1.09 2.76.4 4.79.2 5.3 1.28 1.4 2.05 3.19 2.05 5.37 0 7.69-4.69 9.38-9.16 9.88.72.62 1.36 1.84 1.36 3.71v5.5c0 .54.37 1.15 1.38.96C38.27 40.34 44 32.84 44 24c0-11.05-8.95-20-20-20z"/></svg>
                },
              ].map(({ name, color, bg, icon }) => (
                <div key={name} style={{ ...styles.skillCard, borderColor: color + "44" }}
                  onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-8px)"; e.currentTarget.style.boxShadow = `0 12px 32px ${color}33`; e.currentTarget.style.borderColor = color + "99"; }}
                  onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; e.currentTarget.style.borderColor = color + "44"; }}>
                  <div style={{ ...styles.skillIconWrap, background: bg, color }}>
                    {icon}
                  </div>
                  <span style={{ ...styles.skillName, color }}>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimSection>
      </section>

      {/* ── EXPERIENCE ── */}
      <section ref={(el) => (sectionRefs.current["Experience"] = el)} data-section="Experience" style={styles.section}>
        <AnimSection>
          <div style={styles.sectionInner}>
            <div style={styles.pill}>Experience</div>
            <h2 style={styles.sectionHeading}>Work History</h2>
            <div style={styles.divider}/>

            <div style={styles.expCard}>
              <div style={styles.expImageWrap}>
                <svg viewBox="0 0 80 80" width="76" height="76" style={{ borderRadius: 12 }}>
                  <defs>
                    <linearGradient id="javaGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#f97316"/>
                      <stop offset="100%" stopColor="#ea580c"/>
                    </linearGradient>
                  </defs>
                  <rect width="80" height="80" rx="14" fill="url(#javaGrad)"/>
                  <text x="50%" y="54%" dominantBaseline="middle" textAnchor="middle" fill="white" fontSize="28" fontWeight="bold" fontFamily="serif">J</text>
                </svg>
              </div>
              <div style={styles.expContent}>
                <h3 style={styles.expTitle}>Java Developer Intern</h3>
                <span style={styles.expCompany}>Dare Tech Talent Services</span>
                <span style={styles.expDate}> · Jan 2024 – Jun 2024</span>
                <ul style={styles.expList}>
                  <li>Developed and maintained RESTful APIs using Core Java and Spring Boot, improving response performance by 30%.</li>
                  <li>Collaborated with senior developers to design scalable microservices architecture. </li>
                  <li>Worked with MySQL databases, optimizing queries and designing schemas for high-traffic applications.</li>
                  <li>Gained hands-on experience in Agile methodologies, participating in daily standups and sprint reviews.</li>
                </ul>
              </div>
            </div>
          </div>
        </AnimSection>
      </section>

      {/* ── PROJECTS ── */}
      <section ref={(el) => (sectionRefs.current["Projects"] = el)} data-section="Projects" style={styles.section}>
        <AnimSection>
          <div style={styles.sectionInner}>
            <div style={styles.pill}>Projects</div>
            <h2 style={styles.sectionHeading}>My Work</h2>
            <div style={styles.divider}/>

            {/* Project 1 */}
            <div style={styles.projectCard}>
              <div style={styles.projectImgWrap}>
                <svg viewBox="0 0 280 170" width="100%" style={{ borderRadius: 12, display: "block" }}>
                  <defs>
                    <linearGradient id="p1Grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#052e16"/>
                      <stop offset="100%" stopColor="#14532d"/>
                    </linearGradient>
                    <radialGradient id="leafGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#4ade80" stopOpacity="0.25"/>
                      <stop offset="100%" stopColor="transparent"/>
                    </radialGradient>
                  </defs>
                  <rect width="280" height="170" rx="12" fill="url(#p1Grad)"/>
                  <circle cx="140" cy="85" r="70" fill="url(#leafGlow)"/>
                  {/* Leaf illustration */}
                  <path d="M140 30 C160 50 175 70 160 100 C145 125 115 125 100 100 C85 70 100 50 140 30Z" fill="#16a34a" opacity="0.7"/>
                  <path d="M140 30 C140 30 140 85 140 115" stroke="#bbf7d0" strokeWidth="2" opacity="0.6"/>
                  <path d="M140 60 C140 60 155 72 162 80" stroke="#bbf7d0" strokeWidth="1.5" opacity="0.5"/>
                  <path d="M140 75 C140 75 125 85 118 93" stroke="#bbf7d0" strokeWidth="1.5" opacity="0.5"/>
                  {/* Accuracy badge */}
                  <rect x="178" y="18" width="84" height="28" rx="8" fill="#166534" opacity="0.9"/>
                  <text x="220" y="37" textAnchor="middle" fill="#4ade80" fontSize="12" fontWeight="bold" fontFamily="monospace">97.5% Acc</text>
                  {/* Tech label */}
                  <rect x="14" y="130" width="110" height="22" rx="6" fill="#15803d" opacity="0.7"/>
                  <text x="69" y="145" textAnchor="middle" fill="#dcfce7" fontSize="10" fontFamily="monospace">Deep Learning · Flask</text>
                </svg>
              </div>
              <div style={styles.projectInfo}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                  <h3 style={{ ...styles.projectTitle, margin: 0 }}>Medicinal Plant Identification</h3>
                  <span style={{ background: "#14532d", color: "#4ade80", fontSize: "0.75rem", fontWeight: 700, padding: "2px 10px", borderRadius: 50, border: "1px solid #16a34a" }}>Feb 2025</span>
                </div>
                <ul style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: "0.97rem", paddingLeft: 18, margin: "0 0 14px", display: "flex", flexDirection: "column", gap: 4 }}>
                  <li>Developed a Flask-based web application to identify medicinal plant species from uploaded images and provide their therapeutic benefits.</li>
                  <li>Implemented deep learning techniques using the <span style={{ color: "#a78bfa" }}>Xception model</span> with TensorFlow and Keras for high-accuracy image classification.</li>
                  <li>Achieved an accuracy score of <span style={{ color: "#4ade80", fontWeight: 700 }}>97.5%</span>, demonstrating strong model performance.</li>
                </ul>
                <div style={styles.projectTags}>
                  {["Python", "Pandas", "TensorFlow", "Keras", "Flask", "HTML/CSS", "JavaScript"].map(t => <span key={t} style={styles.tag}>{t}</span>)}
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div style={{ ...styles.projectCard, flexDirection: "row-reverse" }}>
              <div style={styles.projectImgWrap}>
                <svg viewBox="0 0 280 170" width="100%" style={{ borderRadius: 12, display: "block" }}>
                  <defs>
                    <linearGradient id="p2Grad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#052e16"/>
                      <stop offset="100%" stopColor="#166534"/>
                    </linearGradient>
                  </defs>
                  <rect width="280" height="170" rx="12" fill="url(#p2Grad)"/>
                  <circle cx="60" cy="60" r="30" fill="#16a34a" opacity="0.3"/>
                  <circle cx="200" cy="100" r="40" fill="#22c55e" opacity="0.15"/>
                  <rect x="30" y="48" width="220" height="14" rx="4" fill="#4ade80" opacity="0.3"/>
                  <rect x="30" y="70" width="160" height="8" rx="3" fill="#4ade80" opacity="0.2"/>
                  <rect x="30" y="86" width="200" height="8" rx="3" fill="#4ade80" opacity="0.2"/>
                  <rect x="30" y="115" width="90" height="28" rx="6" fill="#16a34a" opacity="0.8"/>
                  <text x="75" y="134" textAnchor="middle" fill="white" fontSize="11" fontFamily="monospace">GitHub</text>
                </svg>
              </div>
              <div style={styles.projectInfo}>
                <h3 style={styles.projectTitle}>Student Management System</h3>
                <p style={styles.projectDesc}>
                  A Java-based desktop application for managing student records, attendance, and grades. Built with JavaFX for the UI, JDBC for MySQL connectivity, and follows the MVC architecture pattern for clean code separation and maintainability.
                </p>
                <div style={styles.projectTags}>
                  {["Java", "JavaFX", "MySQL", "JDBC"].map(t => <span key={t} style={styles.tag}>{t}</span>)}
                </div>
              </div>
            </div>
          </div>
        </AnimSection>
      </section>

      {/* ── CONTACT ── */}
      <section ref={(el) => (sectionRefs.current["Contact"] = el)} data-section="Contact" style={{ ...styles.section, minHeight: "60vh" }}>
        <AnimSection>
          <div style={styles.sectionInner}>
            <div style={styles.pill}>Contact</div>
            <h2 style={styles.sectionHeading}>Get In Touch</h2>
            <div style={styles.divider}/>
            <p style={{ color: "#94a3b8", textAlign: "center", marginBottom: 36, fontSize: "1.05rem" }}>
              I'm open to new opportunities and collaborations. Feel free to reach out!
            </p>
            <div style={styles.contactGrid}>
              {/* Email */}
              <a href="mailto:annamalai1421@gmail.com" style={styles.contactCard}>
                <div style={styles.contactIcon}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="28" height="28">
                    <rect x="2" y="4" width="20" height="16" rx="3"/>
                    <polyline points="2,4 12,13 22,4"/>
                  </svg>
                </div>
                <span style={styles.contactLabel}>Email</span>
                <span style={styles.contactValue}>annamalai1421@gmail.com</span>
              </a>

              {/* WhatsApp */}
              <a href="https://wa.me/916384925527" target="_blank" rel="noreferrer" style={{ ...styles.contactCard, borderColor: "#22c55e44" }}>
                <div style={{ ...styles.contactIcon, color: "#22c55e", background: "#14532d33" }}>
                  <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
                    <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.558 4.116 1.535 5.845L.057 23.857l6.213-1.49A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.797 9.797 0 01-5.031-1.387l-.36-.214-3.688.885.923-3.588-.234-.37A9.781 9.781 0 012.182 12C2.182 6.575 6.575 2.182 12 2.182S21.818 6.575 21.818 12 17.425 21.818 12 21.818z"/>
                  </svg>
                </div>
                <span style={styles.contactLabel}>WhatsApp</span>
                <span style={styles.contactValue}>+91 6384925527</span>
              </a>

              {/* LinkedIn */}
              <a href="https://www.linkedin.com/in/annamalai-m05/" target="_blank" rel="noreferrer" style={{ ...styles.contactCard, borderColor: "#3b82f644" }}>
                <div style={{ ...styles.contactIcon, color: "#3b82f6", background: "#1e3a5f33" }}>
                  <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                  </svg>
                </div>
                <span style={styles.contactLabel}>LinkedIn</span>
                <span style={styles.contactValue}>linkedin.com/in/annamalai</span>
              </a>

              {/* Telegram */}
              <a href="https://t.me/annamalai1421" target="_blank" rel="noreferrer" style={{ ...styles.contactCard, borderColor: "#06b6d444" }}>
                <div style={{ ...styles.contactIcon, color: "#06b6d4", background: "#164e6333" }}>
                  <svg viewBox="0 0 24 24" fill="currentColor" width="28" height="28">
                    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
                  </svg>
                </div>
                <span style={styles.contactLabel}>Telegram</span>
                <span style={styles.contactValue}>@annamalai</span>
              </a>
            </div>
          </div>
        </AnimSection>
      </section>

      <footer style={styles.footer}>
        Annamalai · {new Date().getFullYear()}
      </footer>
    </div>
  );
}

/* ─── STYLES ─── */
const styles = {
  root: {
    minHeight: "100vh",
    background: "#07070f",
    color: "#e2e8f0",
    fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif",
    overflowX: "hidden",
    position: "relative",
  },
  bgGlow1: {
    position: "fixed", top: "-20%", left: "-10%", width: "55vw", height: "55vw",
    borderRadius: "50%", background: "radial-gradient(circle, #4c1d9533 0%, transparent 70%)",
    pointerEvents: "none", zIndex: 0,
  },
  bgGlow2: {
    position: "fixed", top: "40%", right: "-15%", width: "45vw", height: "45vw",
    borderRadius: "50%", background: "radial-gradient(circle, #1e3a5f44 0%, transparent 70%)",
    pointerEvents: "none", zIndex: 0,
  },
  bgGlow3: {
    position: "fixed", bottom: "-10%", left: "30%", width: "40vw", height: "40vw",
    borderRadius: "50%", background: "radial-gradient(circle, #14532d22 0%, transparent 70%)",
    pointerEvents: "none", zIndex: 0,
  },
  navbar: {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
    display: "flex", alignItems: "center", justifyContent: "space-between",
    padding: "0 32px", height: 62,
    background: "rgba(7,7,15,0.82)", backdropFilter: "blur(18px)",
    borderBottom: "1px solid rgba(167,139,250,0.12)",
  },
  logo: {
    fontFamily: "monospace", fontSize: "1.35rem", fontWeight: 700,
    color: "#a78bfa", letterSpacing: 1,
  },
  navLinks: {
    display: "flex", gap: 8, listStyle: "none", margin: 0, padding: 0,
    "@media(maxWidth:700px)": { display: "none" },
  },
  navItem: {
    padding: "6px 14px", cursor: "pointer", fontSize: "0.95rem",
    fontWeight: 500, letterSpacing: 0.5, transition: "color 0.2s",
    borderRadius: 6,
  },
  hamburger: {
    display: "none", flexDirection: "column", gap: 5,
    background: "none", border: "none", cursor: "pointer", padding: 4,
    "@media(maxWidth:700px)": { display: "flex" },
  },
  ham1: { width: 24, height: 2, background: "#a78bfa", borderRadius: 2, transition: "transform 0.3s" },
  ham2: { width: 24, height: 2, background: "#a78bfa", borderRadius: 2, transition: "opacity 0.3s" },
  ham3: { width: 24, height: 2, background: "#a78bfa", borderRadius: 2, transition: "transform 0.3s" },
  mobileMenu: {
    position: "fixed", top: 62, left: 0, right: 0, zIndex: 999,
    background: "rgba(7,7,15,0.97)", borderBottom: "1px solid rgba(167,139,250,0.18)",
    display: "flex", flexDirection: "column",
  },
  mobileItem: {
    padding: "16px 28px", fontSize: "1.08rem", cursor: "pointer",
    borderBottom: "1px solid rgba(167,139,250,0.08)", fontWeight: 500,
    transition: "background 0.15s",
  },
  section: {
    minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center",
    padding: "90px 20px 60px", position: "relative", zIndex: 1,
  },
  sectionInner: {
    width: "100%", maxWidth: 900, margin: "0 auto",
    display: "flex", flexDirection: "column", alignItems: "center",
  },
  pill: {
    background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.3)",
    color: "#a78bfa", padding: "4px 18px", borderRadius: 50, fontSize: "0.82rem",
    letterSpacing: 2, textTransform: "uppercase", fontWeight: 600, marginBottom: 14,
  },
  sectionHeading: {
    fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 800, textAlign: "center",
    background: "linear-gradient(135deg, #e2e8f0 30%, #a78bfa 100%)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
    margin: "0 0 8px",
  },
  divider: {
    width: 60, height: 3, background: "linear-gradient(90deg, #7c3aed, #a78bfa)",
    borderRadius: 4, margin: "0 auto 40px",
  },
  homeInner: {
    display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 20,
  },
  avatarRing: {
    width: 160, height: 160, borderRadius: "50%",
    padding: 4, marginBottom: 12,
    background: "linear-gradient(135deg, #7c3aed, #a78bfa, #4c1d95)",
    boxShadow: "0 0 60px rgba(124,58,237,0.45)",
    animation: "pulseRing 3s ease-in-out infinite",
  },
  avatar: {
    width: "100%", height: "100%", borderRadius: "50%",
    overflow: "hidden", background: "#1e1b4b",
  },
  typewriter: {
    fontSize: "clamp(1.6rem, 5vw, 3rem)", fontWeight: 800,
    background: "linear-gradient(135deg, #fff 40%, #a78bfa 100%)",
    WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
    margin: 0, lineHeight: 1.2, minHeight: "1.2em",
  },
  cursor: {
    color: "#a78bfa", WebkitTextFillColor: "#a78bfa",
    animation: "blink 0.8s step-end infinite", fontWeight: 300,
  },
  homeSubtitle: {
    color: "#94a3b8", fontSize: "1.1rem", margin: 0, letterSpacing: 1,
  },
  homeBtns: { display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center", marginTop: 8 },
  btnPrimary: {
    padding: "12px 30px", borderRadius: 10, border: "none", cursor: "pointer",
    background: "linear-gradient(135deg, #7c3aed, #a78bfa)", color: "#fff",
    fontWeight: 700, fontSize: "0.97rem", letterSpacing: 0.5,
    boxShadow: "0 4px 20px rgba(124,58,237,0.4)",
    transition: "transform 0.15s, box-shadow 0.15s",
  },
  btnOutline: {
    padding: "12px 30px", borderRadius: 10, cursor: "pointer",
    background: "transparent", color: "#a78bfa", fontWeight: 700,
    fontSize: "0.97rem", letterSpacing: 0.5,
    border: "2px solid rgba(167,139,250,0.5)",
    transition: "border-color 0.2s, color 0.2s",
  },
  btnResume: {
    display: "inline-flex", alignItems: "center",
    padding: "12px 26px", borderRadius: 10, cursor: "pointer",
    background: "linear-gradient(135deg, #0f172a, #1e1b4b)",
    color: "#e2e8f0", fontWeight: 700, fontSize: "0.97rem", letterSpacing: 0.5,
    border: "2px solid rgba(167,139,250,0.35)",
    textDecoration: "none",
    boxShadow: "0 0 18px rgba(124,58,237,0.2)",
    transition: "border-color 0.2s, box-shadow 0.2s, color 0.2s",
  },
  aboutCard: {
    background: "rgba(255,255,255,0.03)", borderRadius: 18,
    border: "1px solid rgba(167,139,250,0.12)",
    padding: "32px 36px", width: "100%",
    backdropFilter: "blur(8px)",
  },
  aboutText: {
    color: "#cbd5e1", lineHeight: 1.85, marginBottom: 16, fontSize: "1.02rem",
  },
  highlight: { color: "#a78bfa", fontWeight: 700 },
  skillTags: { display: "flex", flexWrap: "wrap", gap: 8, marginTop: 10 },
  skillsGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
    gap: 20, width: "100%",
  },
  skillCard: {
    display: "flex", flexDirection: "column", alignItems: "center", gap: 12,
    background: "rgba(255,255,255,0.03)", borderRadius: 16,
    border: "1px solid rgba(167,139,250,0.18)", padding: "24px 12px",
    cursor: "default", transition: "transform 0.25s, box-shadow 0.25s, border-color 0.25s",
  },
  skillIconWrap: {
    width: 64, height: 64, borderRadius: 14,
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  skillName: {
    fontSize: "0.88rem", fontWeight: 700, letterSpacing: 0.5, textAlign: "center",
  },
  tag: {
    background: "rgba(124,58,237,0.18)", border: "1px solid rgba(167,139,250,0.25)",
    color: "#c4b5fd", padding: "4px 14px", borderRadius: 50, fontSize: "0.82rem", fontWeight: 600,
  },
  expCard: {
    display: "flex", gap: 28, alignItems: "flex-start", flexWrap: "wrap",
    background: "rgba(255,255,255,0.03)", borderRadius: 18,
    border: "1px solid rgba(167,139,250,0.12)", padding: "28px 32px", width: "100%",
  },
  expImageWrap: { flexShrink: 0 },
  expContent: { flex: 1, minWidth: 220 },
  expTitle: { fontSize: "1.22rem", fontWeight: 700, color: "#e2e8f0", margin: "0 0 4px" },
  expCompany: { color: "#a78bfa", fontWeight: 600, fontSize: "0.97rem" },
  expDate: { color: "#64748b", fontSize: "0.88rem" },
  expList: {
    paddingLeft: 20, marginTop: 14, color: "#94a3b8",
    lineHeight: 1.8, fontSize: "0.97rem", display: "flex", flexDirection: "column", gap: 4,
  },
  projectCard: {
    display: "flex", gap: 32, alignItems: "center", flexWrap: "wrap",
    background: "rgba(255,255,255,0.03)", borderRadius: 18,
    border: "1px solid rgba(167,139,250,0.12)", padding: "24px 28px",
    width: "100%", marginBottom: 28,
    transition: "border-color 0.3s, box-shadow 0.3s",
  },
  projectImgWrap: { flex: "0 0 280px", maxWidth: 280, width: "100%", minWidth: 200 },
  projectInfo: { flex: 1, minWidth: 200 },
  projectTitle: { fontSize: "1.3rem", fontWeight: 700, color: "#e2e8f0", margin: "0 0 10px" },
  projectDesc: { color: "#94a3b8", lineHeight: 1.8, fontSize: "0.97rem", marginBottom: 14 },
  projectTags: { display: "flex", flexWrap: "wrap", gap: 8 },
  contactGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: 20, width: "100%",
  },
  contactCard: {
    display: "flex", flexDirection: "column", alignItems: "center", gap: 8,
    background: "rgba(255,255,255,0.03)", borderRadius: 16,
    border: "1px solid rgba(167,139,250,0.18)", padding: "28px 20px",
    textDecoration: "none", transition: "transform 0.2s, border-color 0.2s, box-shadow 0.2s",
    cursor: "pointer",
  },
  contactIcon: {
    width: 56, height: 56, borderRadius: "50%",
    background: "rgba(124,58,237,0.18)", color: "#a78bfa",
    display: "flex", alignItems: "center", justifyContent: "center",
  },
  contactLabel: { color: "#64748b", fontSize: "0.8rem", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" },
  contactValue: { color: "#c4b5fd", fontSize: "0.88rem", fontWeight: 500, textAlign: "center", wordBreak: "break-all" },
  footer: {
    textAlign: "center", padding: "24px", color: "#334155",
    fontSize: "0.88rem", borderTop: "1px solid rgba(255,255,255,0.05)",
    position: "relative", zIndex: 1,
  },
};

// Inject global responsive CSS and animations
const globalCSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;600;700;800&display=swap');
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { margin: 0; }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
@keyframes pulseRing { 0%,100%{box-shadow:0 0 60px rgba(124,58,237,0.45)} 50%{box-shadow:0 0 90px rgba(167,139,250,0.65)} }

/* Responsive hamburger */
@media (max-width: 700px) {
  nav ul { display: none !important; }
  nav button { display: flex !important; }
}
@media (min-width: 701px) {
  nav button { display: none !important; }
}

/* Project card responsive */
@media (max-width: 640px) {
  .project-card { flex-direction: column !important; }
}

/* Hover effects */
a[href]:hover .contact-card, [style*="contactCard"]:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(124,58,237,0.25);
}
`;

if (typeof document !== "undefined") {
  const style = document.createElement("style");
  style.textContent = globalCSS;
  document.head.appendChild(style);
}
