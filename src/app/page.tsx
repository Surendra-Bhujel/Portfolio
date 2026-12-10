"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Mail,
  MapPin,
  Menu,
  X,
  Database,
  Server,
  ShieldCheck,
  Workflow,
  Sun,
  Moon,
  ExternalLink,
} from "lucide-react";

const projects = [
  {
    index: "01",
    name: "MithoDelivery",
    category: "Multi-Role Food Delivery Platform",
    description:
      "A food delivery ecosystem connecting customers, restaurant owners, and riders. Built the backend architecture managing authentication, live order lifecycles, and role-based permissions.",
    work: [
      "Customer / Owner / Rider RBAC",
      "JWT & Google OAuth 2.0 sign-in",
      "Order & menu REST APIs",
      "Real-time tracking via Socket.IO",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Google OAuth", "Socket.IO"],
    frontend: "https://food-delivery-app-frontend-1g8i.onrender.com",
    backend: "https://food-delivery-app-backend-cmoz.onrender.com",
  },
  {
    index: "02",
    name: "FitnessForge",
    category: "Workout & Progress Tracker",
    description:
      "A full-stack fitness tracking application featuring secure user accounts, structured workout logging, and protected REST endpoints for analytics.",
    work: [
      "Secure auth & session handling",
      "Workout CRUD & streak logic",
      "Protected user endpoints",
      "Schema modeling & indexing",
    ],
    stack: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
    frontend: "https://fitness-tracker-frontend-2gix.onrender.com",
    backend: "https://fitness-tracker-backend-ecfj.onrender.com",
  },
  {
    index: "03",
    name: "CineVerse",
    category: "Movie Discovery Engine",
    description:
      "A high-speed movie discovery interface backed by an Express proxy layer integrating the TMDB API for search, filtering, and metadata aggregation.",
    work: [
      "TMDB API integration",
      "Debounced search & discovery",
      "Structured metadata caching",
      "Asynchronous request pipelines",
    ],
    stack: ["React", "Node.js", "Express", "REST API", "TMDB API"],
    frontend: "https://movie-app-frontend-g51p.onrender.com/",
    backend: "",
  },
];

const skillGroups = [
  {
    number: "01",
    icon: Server,
    title: "Backend & APIs",
    description: "Designing clean RESTful architectures, middleware pipelines, and modular server logic.",
    items: ["Node.js", "Express.js", "NestJS (Learning)", "TypeScript", "REST APIs", "Socket.IO"],
  },
  {
    number: "02",
    icon: Database,
    title: "Databases & Modeling",
    description: "Structuring both relational schemas and document collections for reliable persistence.",
    items: ["MongoDB", "MySQL", "PostgreSQL", "SQL Queries", "Mongoose", "Prisma (Learning)"],
  },
  {
    number: "03",
    icon: ShieldCheck,
    title: "Authentication & Security",
    description: "Securing routes, verifying third-party identities, and enforcing user permissions.",
    items: ["Google OAuth 2.0", "JWT", "Role-Based Access (RBAC)", "bcrypt", "Session Management"],
  },
  {
    number: "04",
    icon: Workflow,
    title: "Workflow & Deployment",
    description: "Version control, API testing, and cloud deployment for production-ready apps.",
    items: ["Git & GitHub", "Postman", "Render", "Linux CLI", "Docker (Learning)"],
  },
];

const navLinks = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Toolkit", "#toolkit"],
  ["Contact", "#contact"],
];

const inspectorTabs = {
  profile: {
    label: "GET /api/developer",
    code: `{
  "name": "Surendra Bhujel",
  "role": "Backend Developer",
  "location": "Pokhara, Nepal",
  "core_stack": ["Node.js", "Express", "NestJS"],
  "databases": ["MongoDB", "MySQL", "PostgreSQL"],
  "auth": ["Google OAuth 2.0", "JWT", "RBAC"]
}`,
  },
  auth: {
    label: "POST /auth/google",
    code: `// OAuth 2.0 + Hybrid DB Verification
const user = await User.findOrCreate({
  googleId: profile.id,
  email: profile.email,
  provider: "google"
});

return res.status(200).json({
  authenticated: true,
  token: signJWT(user.id, user.role)
});`,
  },
};

function Preloader() {
  const reduceMotion = useReducedMotion();
  const messages = [
    "Initializing backend modules...",
    "Connecting MongoDB & MySQL...",
    "Verifying OAuth session...",
  ];
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const first = window.setTimeout(() => setStep(1), 450);
    const second = window.setTimeout(() => setStep(2), 950);
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(second);
    };
  }, [reduceMotion]);

  return (
    <motion.div
      className="preloader"
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        y: "-100%",
        transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
      }}
    >
      <div className="preloader-content">
        <div className="preloader-brand">
          SB<b>.</b>
        </div>
        <div className="preloader-rule">
          <motion.span
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.3, ease: "easeInOut" }}
          />
        </div>
        <p className="preloader-label">SURENDRA BHUJEL // BACKEND PORTFOLIO</p>
        <h2>
          Reliable systems
          <br />
          <em>start beneath the surface.</em>
        </h2>
        <div className="preloader-status">
          <span className="preloader-dot" />
          <AnimatePresence mode="wait">
            <motion.span
              key={step}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              {messages[step]}
            </motion.span>
          </AnimatePresence>
          <span className="preloader-count">0{step + 1} / 03</span>
        </div>
      </div>
      <div className="preloader-side-note">
        ENGINEERED IN
        <br />
        POKHARA, NEPAL
      </div>
    </motion.div>
  );
}

export default function Portfolio() {
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [activeTab, setActiveTab] = useState<"profile" | "auth">("profile");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const saved = localStorage.getItem("sb-theme") as "light" | "dark" | null;
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved || (prefersDark ? "dark" : "light");
    setTheme(initial);
    document.documentElement.setAttribute("data-theme", initial);

    const timer = window.setTimeout(
      () => setIsLoading(false),
      reduceMotion ? 150 : 1650
    );

    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduceMotion]);

  const toggleTheme = () => {
    const next = theme === "light" ? "dark" : "light";
    setTheme(next);
    localStorage.setItem("sb-theme", next);
    document.documentElement.setAttribute("data-theme", next);
  };

  return (
    <>
      <AnimatePresence>{isLoading && <Preloader />}</AnimatePresence>

      <main>
        {/* Floating Header */}
        <header className={`header ${scrolled ? "header-scrolled" : ""}`}>
          <a className="wordmark" href="#home" aria-label="Surendra Bhujel home">
            <span>
              SB<b>.</b>
            </span>
            <small>BACKEND ENGINEER</small>
          </a>

          <div className="nav-right">
            <nav className="desktop-nav">
              {navLinks.map(([label, href]) => (
                <a href={href} key={href}>
                  {label}
                </a>
              ))}
              <a className="nav-cta" href="#contact">
                Let&apos;s talk <ArrowUpRight size={15} />
              </a>
            </nav>

            <button
              className="theme-toggle"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
              title={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
            </button>

            <button
              className="mobile-menu-button"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <motion.nav
                className="mobile-nav"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
              >
                {navLinks.map(([label, href]) => (
                  <a href={href} key={href} onClick={() => setMenuOpen(false)}>
                    {label}
                    <ArrowUpRight size={16} />
                  </a>
                ))}
              </motion.nav>
            )}
          </AnimatePresence>
        </header>

        {/* Hero Section */}
        <section className="hero page-width" id="home">
          <div className="hero-glow hero-glow-1" />
          <div className="hero-glow hero-glow-2" />

          <div>
            <div className="status-pill">
              <span className="status-pill-dot" />
              AVAILABLE FOR BACKEND ROLES &amp; COLLABORATIONS
            </div>

            <h1>
              Architecting the logic <span className="highlight">behind</span> reliable apps.
            </h1>

            <p className="hero-description">
              Hi, I&apos;m <strong>Surendra Bhujel</strong> — a backend developer from Pokhara, Nepal. I build secure REST APIs, implement Google OAuth &amp; role-based authentication, and design data layers with MongoDB, MySQL, and PostgreSQL.
            </p>

            <div className="hero-links">
              <a className="primary-link" href="#work">
                Explore selected work <ArrowDownRight size={18} />
              </a>
              <a className="secondary-link" href="#contact">
                Get in touch <ArrowUpRight size={17} />
              </a>
            </div>

            <div className="hero-meta">
              <span>
                <MapPin size={15} /> Pokhara, Nepal
              </span>
              <i />
              <a href="https://github.com/Surendra-Bhujel" target="_blank" rel="noreferrer">
                <Github size={15} /> GitHub
              </a>
              <i />
              <a href="mailto:magarsurendra81@gmail.com">
                <Mail size={15} /> magarsurendra81@gmail.com
              </a>
            </div>
          </div>

          {/* Interactive API & Auth Inspector */}
          <motion.div
            className="inspector-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inspector-header">
              <div className="inspector-tabs">
                <button
                  className={`inspector-tab ${activeTab === "profile" ? "active" : ""}`}
                  onClick={() => setActiveTab("profile")}
                >
                  {inspectorTabs.profile.label}
                </button>
                <button
                  className={`inspector-tab ${activeTab === "auth" ? "active" : ""}`}
                  onClick={() => setActiveTab("auth")}
                >
                  {inspectorTabs.auth.label}
                </button>
              </div>
              <span className="inspector-badge">200 OK</span>
            </div>

            <div className="inspector-body">
              <pre style={{ margin: 0, overflowX: "auto" }}>
                <code>{inspectorTabs[activeTab].code}</code>
              </pre>
            </div>

            <div className="inspector-footer">
              <span className="stack-pill">Node.js</span>
              <span className="stack-pill">MongoDB</span>
              <span className="stack-pill">MySQL</span>
              <span className="stack-pill">Google OAuth 2.0</span>
              <span className="stack-pill">NestJS</span>
            </div>
          </motion.div>
        </section>

        {/* Philosophy Band */}
        <section className="statement-band">
          <div className="page-width statement-inner">
            <span className="section-number">01 // PHILOSOPHY</span>
            <p>
              Great user interfaces earn attention. <em>Clean APIs, solid schemas, and secure auth earn trust.</em>
            </p>
          </div>
        </section>

        {/* About Section */}
        <section className="page-width section-pad" id="about">
          <div className="section-label">
            <span>02 // ABOUT ME</span>
            <span>BACKGROUND &amp; FOCUS</span>
          </div>

          <div className="about-layout">
            <h2>
              Focused on how systems <em>scale &amp; connect.</em>
            </h2>
            <div className="about-copy">
              <p className="about-lead">
                I&apos;m a developer based in Pokhara, Nepal, focused on the server-side engineering that powers modern web applications.
              </p>
              <p>
                Across full-stack builds, I&apos;ve designed relational and document databases using <strong>MySQL</strong>, <strong>PostgreSQL</strong>, and <strong>MongoDB</strong>, wired up <strong>Google OAuth 2.0</strong> alongside JWT session flows, and built real-time event pipelines.
              </p>
              <p>
                Currently, I&apos;m deepening my architecture skills with <strong>NestJS</strong> and TypeScript—writing modular, testable backend services that are easy to maintain.
              </p>
              <div className="about-bottom">
                <span>BSc (Hons) Computing</span>
                <span>•</span>
                <span>Informatics College Pokhara</span>
                <span>•</span>
                <span>Class of 2027</span>
              </div>
            </div>
          </div>
        </section>

        {/* Selected Work Section */}
        <section className="work-section section-pad" id="work">
          <div className="page-width">
            <div className="section-label">
              <span>03 // SELECTED WORK</span>
              <span>PRODUCTION &amp; PERSONAL BUILDS</span>
            </div>

            <div className="section-heading-row">
              <h2>
                Systems I&apos;ve <em>engineered.</em>
              </h2>
              <p>
                Applications built from the database schema up—covering authentication, real-time sockets, and third-party APIs.
              </p>
            </div>

            <div className="project-list">
              {projects.map((project) => (
                <article className="project-card" key={project.index}>
                  <div className="project-index">{project.index}</div>

                  <div className="project-content">
                    <p className="project-category">{project.category}</p>
                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>

                    <div className="project-work">
                      {project.work.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>

                    <div className="tech-list">
                      {project.stack.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                  </div>

                  <div className="project-actions">
                    {project.frontend && (
                      <a href={project.frontend} target="_blank" rel="noreferrer">
                        Live App <ExternalLink size={14} />
                      </a>
                    )}
                    {project.backend && (
                      <a href={project.backend} target="_blank" rel="noreferrer">
                        API Server <Server size={14} />
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Toolkit Section */}
        <section className="page-width section-pad" id="toolkit">
          <div className="section-label">
            <span>04 // TECHNICAL TOOLKIT</span>
            <span>STACK &amp; CAPABILITIES</span>
          </div>

          <div className="section-heading-row">
            <h2>
              Tools I build <em>with.</em>
            </h2>
            <p>
              A balanced stack spanning relational &amp; NoSQL databases, OAuth identity flows, and Node.js frameworks.
            </p>
          </div>

          <div className="toolkit-grid">
            {skillGroups.map((group) => {
              const Icon = group.icon;
              return (
                <div className="toolkit-card" key={group.number}>
                  <div className="toolkit-card-top">
                    <Icon size={22} />
                    <span>{group.number}</span>
                  </div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <div className="toolkit-items">
                    {group.items.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Contact Section */}
        <section className="contact-section section-pad" id="contact">
          <div className="page-width">
            <div className="section-label">
              <span>05 // CONTACT</span>
              <span>START A CONVERSATION</span>
            </div>

            <div className="contact-layout">
              <div>
                <h2>
                  Let&apos;s build something <em>solid.</em>
                </h2>
                <p>
                  Looking for a backend developer or want to discuss API architecture, database design, or a project idea? Feel free to reach out directly.
                </p>
                <a className="contact-email" href="mailto:magarsurendra81@gmail.com">
                  <Mail size={18} /> magarsurendra81@gmail.com
                </a>
              </div>

              <div className="contact-card">
                <span className="contact-card-label">DIRECT CHANNELS</span>

                <a href="https://github.com/Surendra-Bhujel" target="_blank" rel="noreferrer">
                  <Github size={20} />
                  <span>
                    <b>GitHub</b>
                    <small>github.com/Surendra-Bhujel</small>
                  </span>
                  <ArrowUpRight size={17} />
                </a>

                <a href="mailto:magarsurendra81@gmail.com">
                  <Mail size={20} />
                  <span>
                    <b>Email</b>
                    <small>magarsurendra81@gmail.com</small>
                  </span>
                  <ArrowUpRight size={17} />
                </a>

                <div className="contact-location">
                  <MapPin size={20} />
                  <span>
                    <b>Location</b>
                    <small>Pokhara, Gandaki Province, Nepal</small>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="page-width footer">
          <a className="footer-mark" href="#home">
            SB<b>.</b>
          </a>
          <span>Surendra Bhujel — Backend Developer</span>
          <small>© {new Date().getFullYear()} Built in Pokhara, Nepal</small>
        </footer>
      </main>
    </>
  );
}