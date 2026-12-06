import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  ArrowDown, ArrowDownRight, ArrowRight, ArrowUp, Award, BrainCircuit, BriefcaseBusiness,
  Check, ChevronDown, Code2, ExternalLink, Github, GraduationCap, Layers3, Linkedin,
  MapPin, Menu, Monitor, Phone, Sparkles, X,
} from "lucide-react";

const Scene = lazy(() => import("./Scene.jsx"));

const PROFILE = `${import.meta.env.BASE_URL}Arjun_pic.jpeg`;
const RESUME_URL = `${import.meta.env.BASE_URL}ARJUN.pdf`;
const navItems = [
  ["Home", "home"], ["About", "about"], ["Skills", "skills"], ["Projects", "projects"],
  ["Experience", "experience"], ["Education", "education"], ["Contact", "contact"],
];
const skills = [
  { title: "Programming", icon: Code2, items: ["Java", "Python", "C", "SQL"] },
  { title: "Frontend", icon: Monitor, items: ["HTML", "CSS", "JavaScript"] },
  { title: "Tools & libraries", icon: Layers3, items: ["Git", "GitHub", "VS Code", "Figma", "Pandas", "NumPy"] },
];
const projects = [
  {
    number: "01", name: "RoboSecure", type: "ROBOTICS · HEALTHCARE",
    description: "An automated Robo Rescue system designed to detect emergency victims and deliver CPR through programmed pressure control. Sensors and motor mechanisms perform controlled, consistent chest compressions in simulated emergency rescue scenarios.",
    tags: ["Embedded Systems", "Sensors", "Motor Control"],
    visual: "robo",
  },
  {
    number: "02", name: "Client Dashboard — Business Management System", type: "BUSINESS · WEB APPLICATION",
    description: "A responsive client management dashboard for profile and payment management. Built with modular React components, authentication and REST API integration.",
    tags: ["React.js", "MySQL", "REST API"],
    visual: "dashboard",
  },
];
const experience = [
  {
    date: "APR 2026 — JUL 2026", company: "Sempraxis Technologies", role: "Software Development Intern",
    description: "Built a responsive client management dashboard using React.js and MySQL for profile and payment management. Implemented modular components, authentication and REST API integration.",
  },
  {
    date: "DEC 2025 — JAN 2026", company: "Novi Tech", place: "Coimbatore", role: "UI/UX Designer Intern",
    description: "Successfully completed a 30-day internship in UI/UX Design. Designed user-friendly, visually appealing interfaces while developing skills in intuitive layouts, design consistency and understanding user requirements.",
  },
];
const certifications = [
  "AI Program — Samsung Innovation Campus",
  "Introduction to Information Retrieval — NPTEL",
  "Digital Transformation and Technological Innovation — NPTEL",
  "Applied Positive Psychology — NPTEL",
  "CPR, First Aid and Basic Life Support (BLS) — ALERT VoICE Programme, 2026",
];
const achievements = [
  "Participated in DevSpark Hackathon.",
  "Participated in a national-level technical symposium at Sri Ranganathan Engineering College.",
  "Second prize in paper presentation.",
];
const reveal = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] } },
};

function SectionHeading({ eyebrow, title, highlight, note }) {
  return (
    <div className="section-heading">
      <div>
        <span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span>
        <h2>{title} <span>{highlight}</span></h2>
      </div>
      {note && <p>{note}</p>}
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: "-30% 0px -60% 0px" });
    navItems.map((item) => item[1]).forEach((id) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);
  const closeMenu = () => setOpen(false);
  return (
    <header className="site-header">
      <nav className={open ? "main-nav is-open" : "main-nav"} aria-label="Main navigation">
        {navItems.map(([label, id]) => (
          <a key={id} href={`#${id}`} className={active === id ? "active" : ""} aria-current={active === id ? "location" : undefined} onClick={closeMenu}>{label}</a>
        ))}
        <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <ArrowUpRightIcon /></a>
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
    </header>
  );
}

function ArrowUpRightIcon() {
  return <ArrowDownRight className="arrow-diagonal" size={15} />;
}

function Hero({ reducedMotion }) {
  const [imageFailed, setImageFailed] = useState(false);
  const [resumeAvailable, setResumeAvailable] = useState(false);
  const { scrollY } = useScroll();
  const imageY = useTransform(scrollY, [0, 700], [0, reducedMotion ? 0 : 55]);
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    fetch(RESUME_URL, { headers: { Range: "bytes=0-4" }, signal: controller.signal })
      .then(async (response) => {
        const contentType = response.headers.get("content-type") || "";
        if (!response.ok || !contentType.toLowerCase().includes("application/pdf")) return false;
        const signature = new TextDecoder().decode(new Uint8Array(await response.arrayBuffer()).subarray(0, 5));
        return signature === "%PDF-";
      })
      .then((isPdf) => {
        if (active) setResumeAvailable(isPdf);
      })
      .catch((error) => {
        if (active && error.name !== "AbortError") setResumeAvailable(false);
      });
    return () => {
      active = false;
      controller.abort();
    };
  }, []);
  return (
    <section className="hero section-shell" id="home">
      <Suspense fallback={<div className="scene-fallback" aria-hidden="true" />}><Scene /></Suspense>
      <div className="hero-grid">
        <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
          <div className="availability"><span className="status-dot" /> OPEN TO OPPORTUNITIES <span className="availability-rule" /></div>
          <p className="hero-intro">HELLO, I’M</p>
          <h1>ARJUN <span>T</span><i>.</i></h1>
          <div className="hero-role">Computer Science Engineering Student <b>/</b> Developer <b>/</b> Technology Enthusiast</div>
          <p className="hero-description">I enjoy turning ideas into useful digital experiences through code, creativity and continuous learning.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowRight size={17} /></a>
            {resumeAvailable
              ? <a className="button button-outline" href={RESUME_URL} target="_blank" rel="noopener noreferrer">View resume <ExternalLink size={15} /></a>
              : <button className="button button-outline" type="button" disabled title="Add your original public/ARJUN.pdf file">View resume <ExternalLink size={15} /></button>}
            {resumeAvailable
              ? <a className="button button-outline" href={RESUME_URL} download="Arjun_T_Resume.pdf">Download resume <ArrowDown size={16} /></a>
              : <button className="button button-outline" type="button" disabled title="Add your original public/ARJUN.pdf file">Download resume <ArrowDown size={16} /></button>}
          </div>
          <div className="hero-index"><span>01</span><span className="index-line" /><span>SCROLL TO EXPLORE</span></div>
        </motion.div>
        <motion.div className="hero-portrait" style={{ y: imageY }} initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}>
          <div className="portrait-orbit orbit-one" /><div className="portrait-orbit orbit-two" />
          <div className="portrait-frame">
            {!imageFailed && <img src={PROFILE} alt="Arjun T" onError={() => setImageFailed(true)} />}
            {imageFailed && <div className="portrait-fallback" aria-label="Portrait image not available"><span>AT</span><small>ARJUN T</small></div>}
            <div className="portrait-shade" />
            <div className="portrait-label"><span>COIMBATORE, IN</span><span>11°00' N / 76°58' E</span></div>
          </div>
          <div className="portrait-side-note">BUILDING WITH INTENT — EST. 2006</div>
          <div className="portrait-coordinate">01 / 06</div>
          <div className="portrait-stamp"><Sparkles size={16} /><span>CURIOUS<br />BY DESIGN</span></div>
        </motion.div>
      </div>
      <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><a href="#about" aria-label="Scroll to about section"><ChevronDown size={17} /></a><span>01 — 06</span></div>
    </section>
  );
}

function About() {
  return (
    <section className="section-shell section-pad" id="about">
      <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Curiosity, meet" highlight="capability." note="A thoughtful builder with a soft spot for meaningful technology." />
        <div className="about-grid">
          <div className="about-copy">
            <span className="quote-mark">“</span>
            <p>I’m a Computer Science and Engineering student at <strong>KPR Institute of Engineering and Technology</strong>, interested in Artificial Intelligence, Machine Learning and Web Development. I enjoy building useful applications, exploring emerging technologies and solving real-world problems.</p>
            <a className="text-link" href="#experience">More about my journey <ArrowRight size={16} /></a>
          </div>
          <div className="about-stats">
            <div className="stat-card"><span className="stat-index">01 / EDUCATION</span><strong>2024<span>—</span>2028</strong><small>B.E. Computer Science & Engineering</small></div>
            <div className="stat-card"><span className="stat-index">02 / CURRENT CGPA</span><strong>7.4<span className="stat-small"> / 10</span></strong><small>Learning, one build at a time</small></div>
            <div className="stat-card"><span className="stat-index">03 / EXPERIENCE</span><strong>02<span className="stat-small"> internships</span></strong><small>Software development & UI/UX design</small></div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section-shell section-pad section-tinted" id="skills">
      <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <SectionHeading eyebrow="THE TOOLKIT" title="Things I work" highlight="with." note="A growing set of tools for turning good ideas into working software." />
        <div className="skills-grid">
          {skills.map(({ title, icon: Icon, items }, index) => (
            <motion.article className="skill-card glass-card" key={title} whileHover={{ y: -7, borderColor: "rgba(229,9,50,.48)" }} transition={{ duration: 0.25 }}>
              <div className="skill-card-top"><span className="skill-icon"><Icon size={20} /></span><span className="skill-number">0{index + 1}</span></div>
              <h3>{title}</h3>
              <div className="skill-tags">{items.map((item) => <span key={item}>{item}</span>)}</div>
              <div className="card-bottom-line" />
            </motion.article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function ProjectVisual({ type }) {
  return (
    <div className={`project-visual ${type}`} aria-hidden="true">
      {type === "robo" ? (
        <>
          <div className="visual-grid" /><div className="robo-ring ring-a" /><div className="robo-ring ring-b" />
          <div className="robo-core"><BrainCircuit size={46} strokeWidth={1.1} /></div>
          <span className="visual-caption">RESCUE SYSTEM <b>/// 01</b></span><span className="visual-cross">+</span>
        </>
      ) : (
        <>
          <div className="dashboard-window">
            <div className="dashboard-top"><i /><i /><i /><span>CLIENT OVERVIEW</span></div>
            <div className="dashboard-layout"><div className="dashboard-sidebar"><i /><i /><i /><i /></div><div className="dashboard-main"><div className="dashboard-title" /><div className="dashboard-metrics"><i /><i /><i /></div><div className="dashboard-chart"><span /><span /><span /><span /><span /><span /><span /></div></div></div>
          </div>
          <span className="visual-caption">BUSINESS SYSTEM <b>/// 02</b></span>
        </>
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  const card = useRef(null);
  const reducedMotion = useReducedMotion();
  const onMove = (event) => {
    if (reducedMotion || window.innerWidth < 760 || !card.current) return;
    const box = card.current.getBoundingClientRect();
    const x = (event.clientX - box.left) / box.width - 0.5;
    const y = (event.clientY - box.top) / box.height - 0.5;
    card.current.style.transform = `perspective(1000px) rotateX(${y * -4}deg) rotateY(${x * 5}deg) translateY(-4px)`;
  };
  const onLeave = () => {
    if (card.current) card.current.style.transform = "";
  };
  return (
    <motion.article className="project-card" ref={card} onMouseMove={onMove} onMouseLeave={onLeave} variants={reveal}>
      <ProjectVisual type={project.visual} />
      <div className="project-content">
        <div className="project-meta"><span>{project.type}</span><span>{project.number}</span></div>
        <h3>{project.name}<span>.</span></h3>
        <p>{project.description}</p>
        <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
        <div className="project-links"><span><Github size={15} /> Link not provided</span><span><ExternalLink size={15} /> Demo not provided</span></div>
      </div>
    </motion.article>
  );
}

function Projects() {
  return (
    <section className="section-shell section-pad" id="projects">
      <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }}>
        <SectionHeading eyebrow="SELECTED WORK" title="Ideas made" highlight="real." note="A couple of problems I’ve had the chance to work on." />
        <div className="projects-grid">{projects.map((project) => <ProjectCard project={project} key={project.number} />)}</div>
      </motion.div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section-shell section-pad section-tinted" id="experience">
      <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <SectionHeading eyebrow="WHERE I’VE BEEN" title="Learning by" highlight="doing." note="Real teams, real constraints, and plenty of room to grow." />
        <div className="timeline">
          {experience.map((item, index) => (
            <article className="timeline-item" key={item.company}>
              <div className="timeline-marker"><span>0{index + 1}</span></div>
              <div className="timeline-date">{item.date}</div>
              <div className="timeline-card glass-card">
                <span className="experience-type"><BriefcaseBusiness size={14} /> INTERNSHIP</span>
                <h3>{item.role}</h3><div className="timeline-company">{item.company}{item.place && <span> · {item.place}</span>}</div>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function Education() {
  return (
    <section className="section-shell section-pad" id="education">
      <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
        <SectionHeading eyebrow="THE FOUNDATION" title="Education &" highlight="recognition." />
        <div className="education-layout">
          <article className="education-card">
            <div className="education-icon"><GraduationCap size={24} /></div>
            <div className="education-date">2024 — 2028 <span>IN PROGRESS</span></div>
            <h3>B.E. Computer Science<br />and Engineering</h3>
            <p>KPR Institute of Engineering and Technology</p>
            <div className="education-footer"><span>CGPA</span><strong>7.4</strong></div>
          </article>
          <div className="recognition">
            <div className="subsection-title"><span className="subsection-icon"><Award size={17} /></span><h3>Certifications</h3><span className="subsection-count">05</span></div>
            <div className="certificate-list">
              {certifications.map((cert, i) => <div className="certificate-item" key={cert}><span className="certificate-num">0{i + 1}</span><span>{cert}</span><Check size={15} /></div>)}
            </div>
            <div className="subsection-title achievement-title"><span className="subsection-icon"><Sparkles size={17} /></span><h3>Achievements</h3><span className="subsection-count">03</span></div>
            <div className="achievement-list">{achievements.map((item) => <div className="achievement-item" key={item}><span />{item}</div>)}</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section-shell section-pad contact-section" id="contact">
      <motion.div variants={reveal} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }}>
        <span className="eyebrow"><span className="eyebrow-line" />YOUR NEXT IDEA STARTS HERE</span>
        <div className="contact-heading"><h2>Let’s make<br />something <span>matter.</span></h2><a className="contact-round-link" href="mailto:arjunthangaraj2006@gmail.com" aria-label="Email Arjun"><ArrowDownRight size={32} /></a></div>
        <p className="contact-intro">Have a project in mind, an opportunity to share, or just want to say hello? My inbox is open.</p>
        <a className="contact-email" href="mailto:arjunthangaraj2006@gmail.com">arjunthangaraj2006@gmail.com <ArrowRight size={19} /></a>
        <div className="contact-details">
          <a href="tel:+919629276447"><Phone size={15} /><span>+91 9629276447</span></a>
          <span><MapPin size={15} /><span>Coimbatore, Tamil Nadu, India</span></span>
          <a href="https://www.linkedin.com/in/arjun-thangaraj-6aa761328" target="_blank" rel="noreferrer"><Linkedin size={15} /><span>LinkedIn</span><ExternalLink size={12} /></a>
          <a href="https://github.com/arjun13-06" target="_blank" rel="noreferrer"><Github size={15} /><span>GitHub</span><ExternalLink size={12} /></a>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-shell">
      <a className="brand footer-brand" href="#home"><span className="brand-mark">A<span>.</span></span><span className="brand-name">ARJUN T<span>MADE WITH INTENTION</span></span></a>
      <a className="back-top" href="#home">BACK TO TOP <ArrowUp size={14} /></a>
    </footer>
  );
}

function Loader({ onFinish }) {
  useEffect(() => {
    const timeout = window.setTimeout(onFinish, 900);
    return () => window.clearTimeout(timeout);
  }, [onFinish]);
  return <motion.div className="loader" initial={{ opacity: 1 }} exit={{ opacity: 0, transition: { duration: 0.45 } }}><span className="loader-logo">A<span>.</span></span><span className="loader-line"><i /></span><span className="loader-caption">INITIALIZING PORTFOLIO</span></motion.div>;
}

export default function App() {
  const [loading, setLoading] = useState(true);
  const [showTop, setShowTop] = useState(false);
  const reducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const finishLoading = useCallback(() => setLoading(false), []);
  useEffect(() => {
    const update = () => setShowTop(window.scrollY > 500);
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (reducedMotion || !window.matchMedia("(pointer: fine)").matches) return undefined;
    const trackPointer = (event) => {
      document.documentElement.style.setProperty("--pointer-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--pointer-y", `${event.clientY}px`);
    };
    window.addEventListener("pointermove", trackPointer, { passive: true });
    return () => window.removeEventListener("pointermove", trackPointer);
  }, [reducedMotion]);
  return (
    <>
      {loading && <Loader onFinish={finishLoading} />}
      <motion.div className="scroll-progress" style={{ scaleX }} />
      <Header />
      <main>
        <Hero reducedMotion={reducedMotion} />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Contact />
      </main>
      <Footer />
      {showTop && <motion.a className="back-top-float" href="#home" aria-label="Back to top" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}><ArrowUp size={17} /></motion.a>}
    </>
  );
}
