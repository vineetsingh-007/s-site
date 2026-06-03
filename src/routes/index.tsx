import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useMotionValue, animate, type Variants, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight, Download, Mail, MapPin, Send,
  Code2, Database, Cloud, Brain, Layers, Cpu, Sparkles, GraduationCap,
  Trophy, Briefcase, FileText, Award, Users, Lightbulb, Rocket, ShieldCheck,
  ExternalLink, ChevronRight, Menu, X, Check
} from "lucide-react";
import portrait from "@/assets/shuchi-portrait.jpg";
import { Toaster, toast } from "sonner";

const Github = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M12 .5C5.73.5.75 5.48.75 11.75c0 4.94 3.2 9.13 7.64 10.61.56.1.77-.24.77-.54v-1.9c-3.11.68-3.77-1.5-3.77-1.5-.51-1.3-1.24-1.64-1.24-1.64-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.71 2.62 1.22 3.26.93.1-.72.39-1.22.71-1.5-2.49-.28-5.11-1.25-5.11-5.55 0-1.22.44-2.22 1.15-3.01-.11-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15.89-.25 1.84-.37 2.79-.38.95.01 1.9.13 2.79.38 2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.22 2.68.11 2.96.71.79 1.15 1.79 1.15 3.01 0 4.31-2.63 5.26-5.13 5.54.4.34.76 1.02.76 2.06v3.05c0 .3.21.66.78.55 4.43-1.49 7.62-5.67 7.62-10.61C23.25 5.48 18.27.5 12 .5Z"/></svg>
);
const Linkedin = (p: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm7 0h3.8v1.7h.05c.53-1 1.83-2.07 3.77-2.07 4.03 0 4.78 2.65 4.78 6.1V21h-4v-5.34c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.81V21h-4V9Z"/></svg>
);

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Shuchi Mishra — Software Engineer & Full Stack Developer" },
      { name: "description", content: "Portfolio of Shuchi Mishra, Computer Science engineer building modern web applications, AI tools, and scalable software products." },
      { property: "og:title", content: "Shuchi Mishra — Software Engineer" },
      { property: "og:description", content: "Software Engineer · Full Stack Developer · AI & Data Enthusiast" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap" },
    ],
  }),
  component: Portfolio,
});

/* ---------- helpers ---------- */
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

function ScrollReveal({ children, delay = 0, duration = 0.6, yOffset = 24 }: { children: React.ReactNode; delay?: number; duration?: number; yOffset?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function Section({ id, children, className = "" }: { id?: string; children: React.ReactNode; className?: string }) {
  return (
    <section id={id} className={`relative px-6 py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-7xl">{children}</div>
    </section>
  );
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
      <span className="size-1.5 rounded-full bg-grad-accent" />
      {children}
    </div>
  );
}

function Counter({ to, suffix = "", decimals = 0 }: { to: number; suffix?: string; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useScroll({ target: ref }); // trigger on view scroll
  const mv = useMotionValue(0);
  const [val, setVal] = useState("0");
  const hasAnimated = useRef(false);

  // We can track if this span is visible using IntersectionObserver
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !hasAnimated.current) {
        hasAnimated.current = true;
        const controls = animate(mv, to, {
          duration: 1.6,
          ease: [0.22, 1, 0.36, 1] as [number, number, number, number]
        });
        const un = mv.on("change", (v) => setVal(v.toFixed(decimals)));
        return () => { controls.stop(); un(); };
      }
    }, { threshold: 0.1 });
    observer.observe(el);
    return () => observer.disconnect();
  }, [to, decimals, mv]);

  return <span ref={ref}>{val}{suffix}</span>;
}

/* ---------- nav ---------- */
function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = ["top", "about", "skills", "projects", "research", "experience", "contact"];
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;
      
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveSection(id);
          }
        },
        {
          rootMargin: "-25% 0px -55% 0px", // triggers when section occupies viewport center
        }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const links = [
    ["About", "about"], ["Skills", "skills"], ["Projects", "projects"],
    ["Research", "research"], ["Experience", "experience"], ["Contact", "contact"],
  ] as const;

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed top-0 left-0 right-0 h-1 bg-grad-accent origin-left z-[100]"
      />

      <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled ? "py-3" : "py-5"}`}>
        <div className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all ${scrolled ? "glass shadow-soft" : ""}`}>
          <a href="#top" onClick={(e) => { e.preventDefault(); handleLinkClick("top"); }} className="flex items-center gap-2 font-semibold">
            <span className="grid size-8 place-items-center rounded-lg bg-grad-accent text-white shadow-soft">SM</span>
            <span className="hidden sm:block text-foreground">Shuchi Mishra</span>
          </a>
          
          {/* Desktop Nav */}
          <nav className="hidden items-center gap-1 md:flex relative">
            {links.map(([label, id]) => {
              const isActive = activeSection === id;
              return (
                <a
                  key={id}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(id);
                  }}
                  className={`relative rounded-full px-3 py-1.5 text-sm font-medium transition-colors ${
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavTab"
                      className="absolute inset-0 z-0 rounded-full bg-secondary"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </a>
              );
            })}
          </nav>
          
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick("contact");
            }}
            className="hidden items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-medium text-primary-foreground transition-transform hover:scale-[1.03] md:inline-flex"
          >
            Get in touch <ArrowRight className="size-3.5" />
          </a>

          {/* Hamburger Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="grid size-8 place-items-center rounded-full bg-secondary hover:bg-muted md:hidden text-foreground"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-full inset-x-4 mt-2 rounded-2xl glass p-4 shadow-soft md:hidden flex flex-col gap-2 z-50"
            >
              {links.map(([label, id]) => {
                const isActive = activeSection === id;
                return (
                  <a
                    key={id}
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                    }`}
                  >
                    <span>{label}</span>
                    {isActive && <span className="size-1.5 rounded-full bg-accent" />}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick("contact");
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-primary py-3 text-sm font-semibold text-primary-foreground"
              >
                Get in touch <ArrowRight className="size-4" />
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

/* ---------- profile photo card ---------- */
function ProfileCard() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);
  const [glareX, setGlareX] = useState(50);
  const [glareY, setGlareY] = useState(50);
  const [glareOpacity, setGlareOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const rX = -(y - yc) / 15; // tilt angle max 8 degrees
    const rY = (x - xc) / 15;
    
    setRotateX(rX);
    setRotateY(rY);
    
    // Glare calculations
    const gX = (x / rect.width) * 100;
    const gY = (y / rect.height) * 100;
    setGlareX(gX);
    setGlareY(gY);
    setGlareOpacity(0.35);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
    setGlareOpacity(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative mx-auto w-full max-w-sm cursor-pointer"
      style={{ perspective: "1000px" }}
    >
      <motion.div
        animate={{
          rotateX: rotateX,
          rotateY: rotateY,
          scale: rotateX !== 0 || rotateY !== 0 ? 1.03 : 1,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-soft transition-shadow duration-300 hover:shadow-glow"
      >
        {/* Soft floating animation when idle (integrated inside) */}
        <motion.div
          animate={rotateX === 0 && rotateY === 0 ? { y: [0, -10, 0] } : { y: 0 }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative overflow-hidden"
        >
          <img src={portrait} alt="Shuchi Mishra" width={768} height={768} className="aspect-square w-full object-cover rounded-[2rem]" />
          
          {/* Subtle lighting overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent pointer-events-none" />
          
          {/* Glare effect */}
          <motion.div
            style={{
              background: `radial-gradient(circle 180px at ${glareX}% ${glareY}%, rgba(255,255,255,0.18), transparent 80%)`,
              opacity: glareOpacity,
            }}
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
          />
        </motion.div>
      </motion.div>
      
      {/* Decorative frame that is recruiter-friendly and modern */}
      <div className="absolute -inset-1.5 rounded-[2.2rem] border border-accent/15 pointer-events-none" />
      <div className="absolute -inset-3.5 rounded-[2.4rem] border border-accent/5 pointer-events-none" />
    </div>
  );
}

/* ---------- hero ---------- */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section id="top" ref={ref} className="relative overflow-hidden bg-hero pt-32 pb-24 md:pt-40 md:pb-32">
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_70%)]" />
      <motion.div style={{ y, opacity }} className="relative mx-auto max-w-7xl px-6">
        <div className="grid gap-16 md:grid-cols-[1.2fr_1fr] md:items-center">
          <div>
            <motion.div initial="hidden" animate="show" variants={fadeUp}>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border glass px-3 py-1.5 text-xs text-foreground">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                Open to Software Engineering roles · 2026
              </div>
            </motion.div>
            <motion.h1
              initial="hidden" animate="show" variants={fadeUp}
              transition={{ delay: 0.15 }}
              className="text-5xl font-extrabold leading-[1.05] tracking-tight md:text-7xl"
            >
              Building software<br />
              <span className="text-gradient">with intention.</span>
            </motion.h1>
            <motion.p
              initial="hidden" animate="show" variants={fadeUp}
              transition={{ delay: 0.25 }}
              className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
            >
              I’m <span className="font-semibold text-foreground">Shuchi Mishra</span> — a Computer Science engineer focused on modern web applications, cloud, automation, and thoughtful problem solving.
            </motion.p>
            <motion.div
              initial="hidden" animate="show" variants={fadeUp}
              transition={{ delay: 0.35 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-soft transition-transform hover:scale-[1.03]"
              >
                View Projects <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="https://drive.google.com/file/d/1spBgZ2j5j0iYbrz6npbLTIU0PtmoZ2UN/view?usp=drivesdk"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-medium text-foreground shadow-soft transition-colors hover:bg-secondary"
              >
                <ExternalLink className="size-4" /> View Resume
              </a>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <Mail className="size-4" /> Contact Me
              </a>
            </motion.div>
            <motion.div
              initial="hidden" animate="show" variants={fadeUp}
              transition={{ delay: 0.45 }}
              className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs text-muted-foreground"
            >
              <span className="flex items-center gap-2"><Code2 className="size-3.5 text-accent" /> Full Stack</span>
              <span className="flex items-center gap-2"><Brain className="size-3.5 text-accent" /> AI & Data</span>
              <span className="flex items-center gap-2"><Cloud className="size-3.5 text-accent" /> Cloud · DevOps</span>
              <span className="flex items-center gap-2"><GraduationCap className="size-3.5 text-accent" /> CSE · CGPA 8.78</span>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            className="relative mx-auto w-full max-w-sm"
          >
            <ProfileCard />

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-6 top-10 hidden rounded-2xl glass px-4 py-3 shadow-soft md:block z-20"
            >
              <div className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-lg bg-grad-accent text-white"><Sparkles className="size-4" /></div>
                <div>
                  <div className="text-xs text-muted-foreground">Currently</div>
                  <div className="text-sm font-semibold text-foreground">Shipping side projects</div>
                </div>
              </div>
            </motion.div>
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              className="absolute -right-4 bottom-6 hidden rounded-2xl glass px-4 py-3 shadow-soft md:block z-20"
            >
              <div className="flex items-center gap-3">
                <div className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground"><Trophy className="size-4" /></div>
                <div>
                  <div className="text-xs text-muted-foreground">Research</div>
                  <div className="text-sm font-semibold text-foreground">ICCET 2026</div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------- about ---------- */
function About() {
  const stats = [
    { label: "CGPA", value: 8.78, decimals: 2, icon: GraduationCap },
    { label: "Research Publication", value: 1, icon: FileText },
    { label: "Internship Experience", value: 1, suffix: "+", icon: Briefcase },
    { label: "Certifications", value: 8, suffix: "+", icon: Award },
    { label: "Technical Projects", value: 4, suffix: "+", icon: Rocket },
  ];
  const stack = ["Java", "SQL", "Python", "Web Development", "Docker", "Data Analysis", "Software Engineering"];
  return (
    <Section id="about">
      <div className="grid gap-14 md:grid-cols-[1fr_1.2fr] md:gap-20">
        <ScrollReveal>
          <SectionLabel>About</SectionLabel>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl text-foreground">
            Engineer-minded.<br />Product-obsessed.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Computer Science student with a strong interest in software engineering, automation, modern web technologies, and scalable application development. I care about clean code, sensible architecture, and shipping things that solve real problems.
          </p>
          <div className="mt-8 flex flex-wrap gap-2">
            {stack.map((s, idx) => (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                key={s}
                className="rounded-full border border-border bg-card px-3 py-1.5 text-sm text-foreground shadow-soft hover:border-accent/40 transition-colors"
              >
                {s}
              </motion.span>
            ))}
          </div>
        </ScrollReveal>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-5">
        {stats.map((s, i) => (
          <ScrollReveal
            key={s.label}
            delay={i * 0.08}
          >
            <div className="group rounded-2xl border border-border bg-card p-6 shadow-soft hover:shadow-glow hover:-translate-y-1 transition-all duration-300">
              <s.icon className="mb-4 size-5 text-accent transition-transform group-hover:scale-1.1" />
              <div className="text-3xl font-bold tracking-tight md:text-4xl text-foreground">
                <Counter to={s.value} decimals={s.decimals ?? 0} suffix={s.suffix ?? ""} />
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.label}</div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------- why hire ---------- */
function WhyHire() {
  const items = [
    { icon: Lightbulb, title: "Problem Solving", desc: "Strong analytical thinking and debugging mindset, with a structured approach to ambiguous problems." },
    { icon: Layers, title: "Full Stack Development", desc: "Comfortable across the stack — from React UIs to APIs, databases, and deployment." },
    { icon: Users, title: "Team Collaboration", desc: "Experience with team projects, research collaboration, and shipping under deadlines." },
    { icon: Rocket, title: "Continuous Learning", desc: "Actively pursuing certifications across DevOps, ML, Java, and modern web technologies." },
    { icon: ShieldCheck, title: "Engineering Mindset", desc: "Focused on writing scalable, maintainable, and well-tested software." },
  ];
  return (
    <Section className="bg-primary text-primary-foreground overflow-hidden" id="why">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative">
        <ScrollReveal>
          <div className="max-w-2xl">
            <SectionLabel>Why hire me</SectionLabel>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl text-white">A teammate recruiters can bet on.</h2>
            <p className="mt-4 text-lg text-primary-foreground/70">
              Five reasons I’ll add value to your engineering team from day one.
            </p>
          </div>
        </ScrollReveal>
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((it, i) => (
            <ScrollReveal
              key={it.title}
              delay={i * 0.07}
            >
              <div
                className="group h-full rounded-2xl glass-dark p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="mb-5 inline-grid size-11 place-items-center rounded-xl bg-grad-accent shadow-glow transition-transform group-hover:scale-1.05">
                  <it.icon className="size-5 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white">{it.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-primary-foreground/70">{it.desc}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- skills ---------- */
function Skills() {
  const groups = [
    { icon: Code2, title: "Programming", items: ["Java", "Python", "SQL", "JavaScript"] },
    { icon: Layers, title: "Frontend", items: ["HTML", "CSS", "Tailwind CSS", "React"] },
    { icon: Database, title: "Backend", items: ["REST APIs", "MongoDB", "Supabase"] },
    { icon: Cloud, title: "DevOps", items: ["Docker", "CI/CD", "Deployment"] },
    { icon: Cpu, title: "Core CS", items: ["DSA", "OOP", "Operating Systems", "Computer Networks", "SDLC"] },
    { icon: Brain, title: "Data & AI", items: ["Power BI", "Data Analysis", "AI / ML"] },
  ];
  return (
    <Section id="skills">
      <ScrollReveal>
        <div className="max-w-2xl">
          <SectionLabel>Skills</SectionLabel>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl text-foreground">The toolkit.</h2>
          <p className="mt-4 text-lg text-muted-foreground">Languages, frameworks, and concepts I work with.</p>
        </div>
      </ScrollReveal>
      <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {groups.map((g, i) => (
          <ScrollReveal
            key={g.title}
            delay={i * 0.06}
          >
            <div
              className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
            >
              <div className="absolute -right-12 -top-12 size-40 rounded-full bg-grad-accent opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-20" />
              <div className="relative h-full flex flex-col justify-between">
                <div>
                  <div className="mb-5 inline-grid size-11 place-items-center rounded-xl bg-secondary text-accent transition-colors group-hover:bg-grad-accent group-hover:text-white">
                    <g.icon className="size-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{g.title}</h3>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((it) => (
                    <span key={it} className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-foreground transition-colors hover:border-accent hover:text-accent">{it}</span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}

/* ---------- projects ---------- */
interface Project {
  name: string;
  tag: string;
  problem: string;
  solution: string;
  features: string[];
  tech: string[];
  gradient: string;
  demoUrl?: string;
  githubUrl?: string;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xc = rect.width / 2;
    const yc = rect.height / 2;
    const rX = -(y - yc) / 25; // tilt angle max 4 degrees for subtle 3D
    const rY = (x - xc) / 25;
    
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <ScrollReveal delay={(index % 2) * 0.1}>
      <div
        ref={containerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="h-full"
        style={{ perspective: "1000px" }}
      >
        <motion.article
          animate={{
            rotateX: rotateX,
            rotateY: rotateY,
            y: rotateX !== 0 || rotateY !== 0 ? -6 : 0,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 30 }}
          style={{ transformStyle: "preserve-3d" }}
          className="group h-full relative overflow-hidden rounded-3xl border border-border bg-card shadow-soft transition-all hover:shadow-glow flex flex-col justify-between"
        >
          <div>
            <div className={`relative h-44 overflow-hidden bg-gradient-to-br ${project.gradient}`}>
              <div className="absolute inset-0 grid-bg opacity-50" />
              <div className="absolute bottom-4 left-6 flex items-center gap-2">
                <span className="rounded-full glass px-3 py-1 text-xs font-medium text-foreground">{project.tag}</span>
              </div>
              <div className="absolute right-6 top-6 grid size-10 place-items-center rounded-full glass">
                <span className="text-xs font-semibold tabular-nums text-foreground">0{index + 1}</span>
              </div>
            </div>
            <div className="p-6 md:p-8">
              <h3 className="text-2xl font-bold text-foreground">{project.name}</h3>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Problem</div>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/80">{project.problem}</p>
                </div>
                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Solution</div>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/80">{project.solution}</p>
                </div>
              </div>
              <div className="mt-6">
                <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Highlights</div>
                <ul className="mt-2 grid gap-1.5 sm:grid-cols-2">
                  {project.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-foreground/80">
                      <ChevronRight className="size-3.5 text-accent" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
          <div className="px-6 pb-6 md:px-8 md:pb-8">
            <div className="flex flex-wrap gap-2 border-t border-border pt-5">
              {project.tech.map((t, idx) => (
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 + idx * 0.05, duration: 0.3 }}
                  key={t}
                  className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-secondary-foreground hover:bg-accent/15 hover:text-accent transition-colors"
                >
                  {t}
                </motion.span>
              ))}
            </div>
            {(project.demoUrl || project.githubUrl) && (
              <div className="mt-6 flex items-center gap-3">
                {project.demoUrl && (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground shadow-soft transition-transform hover:scale-[1.03]"
                  >
                    Live Demo <ExternalLink className="size-3" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-xs font-semibold text-foreground shadow-soft transition-colors hover:bg-secondary"
                  >
                    <Github className="size-3.5" /> Codebase
                  </a>
                )}
              </div>
            )}
          </div>
        </motion.article>
      </div>
    </ScrollReveal>
  );
}

function Projects() {
  const projects: Project[] = [
    {
      name: "PG Connect",
      tag: "Full Stack Platform",
      problem: "Students struggle to find and manage PG accommodations efficiently.",
      solution: "A centralized room rental management platform with auth, listings, and live availability.",
      features: ["User Authentication", "Room Listings", "Search Functionality", "Availability Tracking", "Database Integration"],
      tech: ["React", "MongoDB", "Supabase", "Tailwind CSS", "REST APIs"],
      gradient: "from-blue-500/20 to-violet-500/20",
      githubUrl: "https://github.com/Shuchimishra-code/pg-connect"
    },
    {
      name: "Flood Based Drone Management",
      tag: "AI · Disaster Response",
      problem: "Disaster monitoring requires faster, smarter decision-making.",
      solution: "AI-assisted drone management system for real-time monitoring and navigation in flood-affected zones.",
      features: ["Drone Navigation", "Route Planning", "GPS Integration", "Real-time Monitoring", "Disaster Response"],
      tech: ["Python", "AI / ML", "GPS APIs", "Data Pipelines"],
      gradient: "from-cyan-500/20 to-blue-500/20",
      githubUrl: "https://github.com/Shuchimishra-code/flood-drone-management"
    },
    {
      name: "EduTrack",
      tag: "Containerized System",
      problem: "Academic record systems are hard to deploy and scale across institutions.",
      solution: "A containerized student management system designed around CI/CD and reproducible environments.",
      features: ["Docker Deployment", "MongoDB", "Academic Records", "CI/CD Concepts", "Containerized Architecture"],
      tech: ["Docker", "MongoDB", "Node.js", "CI/CD"],
      gradient: "from-violet-500/20 to-fuchsia-500/20",
      githubUrl: "https://github.com/Shuchimishra-code/edutrack"
    },
    {
      name: "Campus One",
      tag: "Web Platform",
      problem: "Campuses lack a single hub for recruitment, registrations, and resources.",
      solution: "A unified web platform for student registration, recruitment, and academic resource sharing.",
      features: ["Student Registration", "Recruitment Management", "Company Job Postings", "Database Management", "Resource Sharing"],
      tech: ["React", "Node.js", "SQL", "REST APIs"],
      gradient: "from-indigo-500/20 to-blue-500/20",
      githubUrl: "https://github.com/Shuchimishra-code/campus-one"
    },
  ];
  return (
    <Section id="projects">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <ScrollReveal>
          <div className="max-w-2xl">
            <SectionLabel>Selected Work</SectionLabel>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl text-foreground">Projects, as case studies.</h2>
            <p className="mt-4 text-lg text-muted-foreground">Each one shaped by a real problem, scoped end-to-end.</p>
          </div>
        </ScrollReveal>
      </div>
      <div className="mt-14 grid gap-6 lg:grid-cols-2">
        {projects.map((p, i) => (
          <ProjectCard key={p.name} project={p} index={i} />
        ))}
      </div>
    </Section>
  );
}

/* ---------- research ---------- */
function Research() {
  return (
    <Section id="research">
      <div className="grid gap-12 md:grid-cols-[1fr_1.4fr] md:items-center">
        <ScrollReveal>
          <SectionLabel>Research</SectionLabel>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl text-foreground">Published thinking.</h2>
          <p className="mt-4 text-lg text-muted-foreground">Academic work bridging engineering and student experience.</p>
        </ScrollReveal>
        <ScrollReveal delay={0.15}>
          <div
            className="group relative overflow-hidden rounded-3xl border border-border bg-card p-8 shadow-soft transition-all duration-300 hover:shadow-glow md:p-10"
          >
            <div className="absolute -right-16 -top-16 size-56 rounded-full bg-grad-accent opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-10" />
            <div className="flex items-center gap-2 text-xs font-medium text-accent">
              <FileText className="size-4" /> Research Paper · ICCET 2026
            </div>
            <h3 className="mt-4 text-2xl font-bold leading-snug md:text-3xl text-foreground">
              CampusOne: A Web-Based Platform for Enhancing Student Collaboration and Academic Resource Management
            </h3>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-medium text-foreground">
                <span className="size-1.5 rounded-full bg-amber-500" /> Under Review
              </span>
              <span className="rounded-full border border-border px-3 py-1 text-xs text-foreground">ICCET 2026</span>
              <span className="rounded-full border border-border px-3 py-1 text-xs text-foreground">Web Platforms</span>
              <span className="rounded-full border border-border px-3 py-1 text-xs text-foreground">EdTech</span>
            </div>
            <div className="mt-8 grid gap-4 border-t border-border pt-6 sm:grid-cols-3">
              {[
                ["2026", "Submitted"],
                ["Under Review", "Status"],
                ["ICCET", "Venue"],
              ].map(([v, l]) => (
                <div key={l}>
                  <div className="text-lg font-bold text-foreground">{v}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}

/* ---------- experience + timeline + certs ---------- */
function TimelineConnector() {
  const lineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: lineRef,
    offset: ["start end", "end center"]
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={lineRef} className="absolute left-[8px] top-2 bottom-2 w-[2px] bg-border origin-top">
      <motion.div
        style={{ scaleY }}
        className="w-full h-full bg-accent origin-top"
      />
    </div>
  );
}

function Experience() {
  const certs = [
    "NPTEL DAA", "Docker & Kubernetes", "Advanced Java",
    "Practical Machine Learning", "Networking Basics", "Operating Systems Basics",
    "Computational Thinking", "SIH 2024",
  ];
  const timeline = [
    { year: "2023", items: ["Started B.Tech CSE"] },
    { year: "2024", items: ["Flood Drone Project", "Smart India Hackathon"] },
    { year: "2025", items: ["Internship at Prodigy Infotech", "PG Connect", "EduTrack"] },
    { year: "2026", items: ["Research Publication", "Campus One"] },
  ];
  return (
    <Section id="experience" className="bg-secondary/40">
      <div className="grid gap-14 lg:grid-cols-2">
        {/* Internship */}
        <div>
          <ScrollReveal>
            <SectionLabel>Experience</SectionLabel>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl text-foreground">Internship.</h2>
          </ScrollReveal>
          
          <ScrollReveal delay={0.15}>
            <div
              className="group mt-8 rounded-2xl border border-border bg-card p-6 shadow-soft transition-all duration-300 hover:shadow-glow hover:-translate-y-1 md:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">Software Development Intern</div>
                  <h3 className="mt-1 text-2xl font-bold text-foreground">Prodigy Infotech</h3>
                </div>
                <div className="grid size-12 place-items-center rounded-xl bg-grad-accent text-white shadow-glow transition-transform group-hover:scale-1.05">
                  <Briefcase className="size-5" />
                </div>
              </div>
              <ul className="mt-6 space-y-2 text-sm text-foreground/80">
                {[
                  "Built responsive web interfaces with semantic, accessible markup.",
                  "Worked across HTML, CSS, and JavaScript on frontend features.",
                  "Collaborated through GitHub with reviews and version control.",
                  "Delivered polished, production-ready UI components.",
                ].map((t) => (
                  <li key={t} className="flex gap-2"><ChevronRight className="mt-0.5 size-4 shrink-0 text-accent" />{t}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-border pt-5">
                {["HTML", "CSS", "JavaScript", "GitHub", "Responsive Design"].map((t) => (
                  <span key={t} className="rounded-md bg-secondary px-2.5 py-1 text-xs font-medium text-foreground hover:bg-accent/15 hover:text-accent transition-colors">{t}</span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Timeline */}
        <div className="relative">
          <ScrollReveal>
            <SectionLabel>Timeline</SectionLabel>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl text-foreground">The journey.</h2>
          </ScrollReveal>
          
          <div className="relative mt-8 min-h-[300px] pl-6">
            <TimelineConnector />
            {timeline.map((t, i) => (
              <ScrollReveal
                key={t.year}
                delay={i * 0.1}
              >
                <div
                  className="relative pb-6"
                >
                  <span className="absolute -left-[31px] top-1 grid size-4 place-items-center rounded-full bg-background ring-2 ring-accent">
                    <span className="size-1.5 rounded-full bg-accent animate-pulse" />
                  </span>
                  <div className="text-sm font-semibold text-accent">{t.year}</div>
                  <ul className="mt-1 space-y-1">
                    {t.items.map((it) => (
                      <li key={it} className="text-base font-medium text-foreground">{it}</li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {/* Certifications */}
      <div className="mt-20">
        <ScrollReveal>
          <SectionLabel>Certifications</SectionLabel>
          <h2 className="text-4xl font-bold leading-tight md:text-5xl text-foreground">Always learning.</h2>
        </ScrollReveal>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
          {certs.map((c, i) => (
            <ScrollReveal
              key={c}
              delay={i * 0.05}
            >
              <div
                className="group flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-glow"
              >
                <div className="grid size-10 place-items-center rounded-lg bg-secondary text-accent transition-all duration-300 group-hover:bg-grad-accent group-hover:text-white">
                  <Award className="size-4" />
                </div>
                <div className="text-sm font-semibold text-foreground">{c}</div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* ---------- contact ---------- */
function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Submits data dynamically to Formspree endpoint (mapped to shuchimishra2020@gmail.com)
      const response = await fetch("https://formspree.io/f/mqkrvwzk", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, subject, message }),
      });

      if (response.ok) {
        toast.success("Thank you! Your message has been sent successfully.");
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        toast.error("Oops! There was a problem submitting your message.");
      }
    } catch (err) {
      toast.error("Unable to send message. Please check your network connection.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Section id="contact" className="bg-primary text-primary-foreground overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="relative grid gap-14 md:grid-cols-2 md:gap-20">
        <div>
          <ScrollReveal>
            <SectionLabel>Contact</SectionLabel>
            <h2 className="text-4xl font-bold leading-tight md:text-5xl text-white">Let’s build something.</h2>
            <p className="mt-4 max-w-md text-lg text-primary-foreground/70">
              Open to internships, full-time software roles, and meaningful collaborations.
            </p>
          </ScrollReveal>
          <div className="mt-10 space-y-4">
            {[
              { icon: Mail, label: "Email", value: "shuchimishra2020@gmail.com", href: "mailto:shuchimishra2020@gmail.com" },
              { icon: Linkedin, label: "LinkedIn", value: "linkedin.com/in/shuchi-mishra-300725307", href: "https://www.linkedin.com/in/shuchi-mishra-300725307" },
              { icon: Github, label: "GitHub", value: "github.com/Shuchimishra-code", href: "https://github.com/Shuchimishra-code" },
              { icon: MapPin, label: "Location", value: "India", href: undefined },
            ].map((c, i) => {
              const el = (
                <div className="flex items-center gap-4 rounded-2xl glass-dark p-4 transition-transform hover:-translate-y-0.5">
                  <div className="grid size-11 place-items-center rounded-xl bg-grad-accent shadow-glow">
                    <c.icon className="size-5 text-white" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-primary-foreground/60">{c.label}</div>
                    <div className="font-medium text-white">{c.value}</div>
                  </div>
                  {c.href && <ExternalLink className="ml-auto size-4 text-primary-foreground/40" />}
                </div>
              );
              return (
                <ScrollReveal key={c.label} delay={i * 0.05}>
                  {c.href ? (
                    <a href={c.href} target={c.label !== "Email" ? "_blank" : undefined} rel="noopener noreferrer" className="block">
                      {el}
                    </a>
                  ) : el}
                </ScrollReveal>
              );
            })}
          </div>
        </div>

        <ScrollReveal delay={0.15}>
          <form
            onSubmit={handleSubmit}
            className="rounded-3xl glass-dark p-6 shadow-glow md:p-8"
          >
            <h3 className="text-2xl font-bold text-white">Send a message</h3>
            <p className="mt-1 text-sm text-primary-foreground/60">I'll get back within 48 hours.</p>
            <div className="mt-6 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" disabled={submitting} />
                <Field label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" disabled={submitting} />
              </div>
              <Field label="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Opportunity, collaboration, hello…" disabled={submitting} />
              <div>
                <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-primary-foreground/70">Message</label>
                <textarea
                  required maxLength={1000} rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  disabled={submitting}
                  placeholder="Tell me a bit about what you're working on…"
                  className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/40 outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/40 disabled:opacity-50"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-grad-accent px-5 py-3.5 text-sm font-semibold text-white shadow-glow transition-transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-75 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending Message...
                  </>
                ) : (
                  <>Send message <Send className="size-4 transition-transform group-hover:translate-x-0.5" /></>
                )}
              </button>
            </div>
          </form>
        </ScrollReveal>
      </div>
    </Section>
  );
}

interface FieldProps {
  label: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?: boolean;
}

function Field({ label, type = "text", placeholder, value, onChange, disabled }: FieldProps) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-primary-foreground/70">{label}</label>
      <input
        type={type} required maxLength={255} placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-primary-foreground placeholder:text-primary-foreground/40 outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/40 disabled:opacity-50"
      />
    </div>
  );
}

/* ---------- footer ---------- */
function Footer() {
  const handleLinkClick = (id: string) => {
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <footer className="border-t border-border bg-background px-6 py-10">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-2">
          <a href="#top" onClick={(e) => { e.preventDefault(); handleLinkClick("top"); }} className="flex items-center gap-2 font-semibold">
            <span className="grid size-7 place-items-center rounded-md bg-grad-accent text-xs font-semibold text-white">SM</span>
            <span className="text-foreground">© {new Date().getFullYear()} Shuchi Mishra. Crafted with care.</span>
          </a>
        </div>
        <div className="flex items-center gap-4">
          <a href="https://github.com/Shuchimishra-code" target="_blank" rel="noopener noreferrer" className="hover:text-foreground text-foreground"><Github className="size-4" /></a>
          <a href="https://www.linkedin.com/in/shuchi-mishra-300725307" target="_blank" rel="noopener noreferrer" className="hover:text-foreground text-foreground"><Linkedin className="size-4" /></a>
          <a href="mailto:shuchimishra2020@gmail.com" className="hover:text-foreground text-foreground"><Mail className="size-4" /></a>
        </div>
      </div>
    </footer>
  );
}

/* ---------- page ---------- */
function Portfolio() {
  return (
    <main className="min-h-screen bg-background relative overflow-x-hidden">
      <Toaster richColors position="bottom-right" />
      <Nav />
      <Hero />
      <About />
      <WhyHire />
      <Skills />
      <Projects />
      <Research />
      <Experience />
      <Contact />
      <Footer />
    </main>
  );
}
