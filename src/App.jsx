import { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  animate,
  useInView,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  FaLinkedin,
  FaWhatsapp,
  FaEnvelope,
  FaJava,
  FaMicrosoft,
  FaNetworkWired,
  FaTools,
  FaHeadset,
  FaGraduationCap,
  FaBriefcase,
  FaDownload,
  FaExternalLinkAlt,
  FaTimes,
  FaBars,
  FaChevronDown,
  FaMapMarkerAlt,
  FaPhone,
  FaAward,
  FaUsers,
  FaBoxes,
  FaCalendarAlt,
  FaDatabase,
  FaArrowUp,
  FaPalette,
  FaMoon,
  FaSun,
} from "react-icons/fa";
import {
  SiPhp,
  SiPython,
  SiHtml5,
  SiFigma,
  SiLaravel,
  SiMysql,
  SiGithub,
  SiGooglecolab,
} from "react-icons/si";
import Stars from "./Stars.jsx";
import LanyardCard from "./LanyardCard.jsx";
import {
  profile,
  interests,
  timeline,
  education,
  experience,
  projects,
  certificates,
  techStack,
} from "./data.js";

const techIcons = {
  php: SiPhp,
  java: FaJava,
  python: SiPython,
  html: SiHtml5,
  figma: SiFigma,
  canva: FaPalette,
  laravel: SiLaravel,
  mysql: SiMysql,
  github: SiGithub,
  colab: SiGooglecolab,
  office: FaMicrosoft,
  network: FaNetworkWired,
  tools: FaTools,
  headset: FaHeadset,
};
const projectIcons = {
  users: FaUsers,
  box: FaBoxes,
  calendar: FaCalendarAlt,
  database: FaDatabase,
};
const navItems = [
  ["home", "Home"],
  ["about", "About"],
  ["portfolio", "Portfolio"],
  ["contact", "Contact"],
];

const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay }}
  >
    {children}
  </motion.div>
);

const SectionTitle = ({ kicker, title }) => (
  <Reveal className="mb-12 text-center">
    <p className="mb-2 text-sm uppercase tracking-[0.3em] text-accent">
      {kicker}
    </p>
    <h2 className="font-heading text-4xl font-bold md:text-5xl">{title}</h2>
    <div className="mx-auto mt-4 h-1 w-20 rounded-full bg-accent shadow-glow" />
  </Reveal>
);

function Preloader({ show }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-space"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="text-6xl"
          >
            🚀
          </motion.div>
          <p className="mt-4 font-heading text-lg tracking-widest text-accent">
            LOADING...
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function CursorGlow() {
  const x = useMotionValue(-200),
    y = useMotionValue(-200);
  const sx = useSpring(x, { stiffness: 200, damping: 25 }),
    sy = useSpring(y, { stiffness: 200, damping: 25 });
  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX - 150);
      y.set(e.clientY - 150);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);
  return (
    <motion.div
      aria-hidden="true"
      style={{ x: sx, y: sy }}
      className="pointer-events-none fixed left-0 top-0 z-0 hidden h-[300px] w-[300px] rounded-full bg-accent/10 blur-3xl md:block"
    />
  );
}

function Navbar({ active }) {
  const [open, setOpen] = useState(false);
  const go = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <header className="fixed left-0 right-0 top-6 z-50 flex justify-center px-4">
      <nav
        className="site-navbar relative w-full max-w-md rounded-full border border-accent/40 bg-space/60 px-2 py-2 shadow-glow backdrop-blur-xl md:w-auto md:max-w-none"
        aria-label="Navigasi utama"
      >
        <ul className="hidden items-center gap-1 md:flex">
          {navItems.map(([id, label]) => (
            <li key={id}>
              <button
                onClick={() => go(id)}
                className="site-nav-link relative rounded-full px-5 py-2 text-sm font-medium transition hover:text-white"
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-accent shadow-glowsm"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span
                  className={`relative z-10 ${active === id ? "text-white" : "text-mute"}`}
                >
                  {label}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex items-center justify-between px-4 py-1 md:hidden">
          <span className="font-heading font-semibold text-accent">
            Farhan Ra'uf Jufadli
          </span>
          <button
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            className="p-2 text-ink"
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
        <AnimatePresence>
          {open && (
            <motion.ul
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="site-navbar-menu absolute left-0 right-0 top-full mt-3 rounded-3xl border border-accent/40 bg-space/90 p-3 shadow-glow backdrop-blur-xl md:hidden"
            >
              {navItems.map(([id, label]) => (
                <li key={id}>
                  <button
                    onClick={() => go(id)}
                    className={`w-full rounded-2xl px-4 py-3 text-left ${active === id ? "bg-accent text-white" : "text-mute"}`}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}

function Typing({ words }) {
  const [text, setText] = useState("");
  const [i, setI] = useState(0);
  const [del, setDel] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    let t;
    if (!del && text === word) t = setTimeout(() => setDel(true), 1400);
    else if (del && text === "") {
      setDel(false);
      setI((n) => n + 1);
    } else
      t = setTimeout(
        () =>
          setText(
            del
              ? word.slice(0, text.length - 1)
              : word.slice(0, text.length + 1),
          ),
        del ? 40 : 90,
      );
    return () => clearTimeout(t);
  }, [text, del, i, words]);
  return (
    <span className="text-accent">
      {text}
      <span
        className="ml-1 inline-block w-[3px] animate-pulse bg-accent align-middle"
        style={{ height: "1em" }}
      />
    </span>
  );
}

function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-24 text-center"
    >
      <motion.div
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.15 } } }}
        className="max-w-6xl"
      >
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0 },
          }}
          className="mb-4 text-lg text-mute"
        >
          Hello, I'm
        </motion.p>
        <motion.h1
          variants={{
            hidden: { opacity: 0, y: 30 },
            show: { opacity: 1, y: 0 },
          }}
          className="hero-name break-words bg-gradient-to-r from-white via-blue-200 to-accent bg-clip-text font-heading text-[clamp(1.25rem,4.5vw,7rem)] font-bold leading-tight text-transparent"
        >
          {profile.name}
        </motion.h1>
        <motion.h2
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0 },
          }}
          className="mt-6 min-h-[2.5rem] font-heading text-2xl md:text-4xl"
        >
          <Typing words={profile.roles} />
        </motion.h2>
        <motion.p
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0 },
          }}
          className="mx-auto mt-6 max-w-2xl text-mute"
        >
          {profile.tagline}
        </motion.p>
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            show: { opacity: 1, y: 0 },
          }}
          className="mt-8 flex flex-wrap justify-center gap-4"
        >
          <a href={profile.cv} download className="btn btn-solid">
            <FaDownload /> Download CV
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
            className="btn btn-outline"
          >
            Contact Me
          </a>
        </motion.div>
        <motion.div
          variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }}
          className="mt-8 flex justify-center gap-5 text-2xl text-mute"
        >
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="transition hover:text-accent hover:drop-shadow-[0_0_8px_#2c67ed]"
          >
            <FaLinkedin />
          </a>
          <a
            href={profile.whatsapp}
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp"
            className="transition hover:text-accent hover:drop-shadow-[0_0_8px_#2c67ed]"
          >
            <FaWhatsapp />
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="transition hover:text-accent hover:drop-shadow-[0_0_8px_#2c67ed]"
          >
            <FaEnvelope />
          </a>
        </motion.div>
      </motion.div>
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.6 }}
        className="absolute bottom-8 text-accent"
        aria-hidden="true"
      >
        <FaChevronDown />
      </motion.div>
    </section>
  );
}

function CountUp({ to, decimals = 0, suffix = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, {
      duration: 1.8,
      ease: "easeOut",
      onUpdate: (n) => setV(n),
    });
    return () => c.stop();
  }, [inView, to]);
  return (
    <span ref={ref}>
      {v.toFixed(decimals)}
      {suffix}
    </span>
  );
}

function Photo() {
  return <LanyardCard photo={profile.photo} photoBack="/profile2.jpg" />;
}

function About() {
  const stats = [
    { label: "Projects Completed", to: projects.length, icon: FaBriefcase },
    { label: "Certificates", to: certificates.length, icon: FaAward },
    {
      label: "Internships",
      to: timeline.filter((t) => t.type === "work").length,
      icon: FaUsers,
    },
    { label: "GPA / 4.0", to: 3.53, decimals: 2, icon: FaGraduationCap },
  ];
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle kicker="Get to know me" title="About Me" />
      <div className="grid items-center gap-12 md:grid-cols-[auto_1fr]">
        <Reveal>
          <Photo />
        </Reveal>
        <Reveal delay={0.1}>
          <p className="text-justify leading-relaxed text-mute">
            {profile.bio}
          </p>
          <p className="mt-4 flex items-center gap-2 text-sm text-mute">
            <FaMapMarkerAlt className="text-accent" /> {profile.location}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {interests.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
        </Reveal>
      </div>

      <div className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div className="glass glass-hover p-6 text-center">
              <s.icon className="mx-auto mb-3 text-2xl text-accent" />
              <div className="font-heading text-4xl font-bold">
                <CountUp to={s.to} decimals={s.decimals} />
              </div>
              <div className="mt-1 text-sm text-mute">{s.label}</div>
            </div>
          </Reveal>
        ))}
      </div>

      <h3 className="mb-8 mt-20 text-center font-heading text-2xl font-semibold">
        Pendidikan
      </h3>
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-accent via-accent/50 to-transparent shadow-glowsm" />
        {education.map((item, i) => (
          <Reveal
            key={item.title + item.period}
            delay={i * 0.05}
            className="relative mb-8 pl-14"
          >
            <span className="absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-accent bg-space text-accent shadow-glowsm">
              <FaGraduationCap />
            </span>
            <div className="glass glass-hover p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-accent">
                {item.period}
              </p>
              <h4 className="mt-1 font-heading text-lg font-semibold">
                {item.title}
              </h4>
              <p className="text-sm text-mute">{item.org}</p>
              {item.location && (
                <p className="mt-1 text-xs text-mute">{item.location}</p>
              )}
              {item.degree && (
                <p className="mt-3 text-sm text-ink">{item.degree}</p>
              )}
              {item.gpa && (
                <p className="mt-1 text-sm font-medium text-accent">
                  {item.gpa}
                </p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-mute">
                {item.desc}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <h3 className="mb-8 mt-16 text-center font-heading text-2xl font-semibold">
        Pengalaman
      </h3>
      <div className="relative mx-auto max-w-3xl">
        <div className="absolute bottom-0 left-4 top-0 w-px bg-gradient-to-b from-accent via-accent/50 to-transparent shadow-glowsm" />
        {experience.map((item, i) => (
          <Reveal
            key={item.title + item.period}
            delay={i * 0.05}
            className="relative mb-8 pl-14"
          >
            <span className="absolute left-0 top-2 flex h-8 w-8 items-center justify-center rounded-full border border-accent bg-space text-accent shadow-glowsm">
              <FaBriefcase />
            </span>
            <div className="glass glass-hover p-5">
              <p className="text-xs font-medium uppercase tracking-wider text-accent">
                {item.period}
              </p>
              <h4 className="mt-1 font-heading text-lg font-semibold">
                {item.title}
              </h4>
              <p className="text-sm text-mute">{item.org}</p>
              <p className="mt-3 text-sm leading-relaxed text-mute">
                {item.desc}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {item.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-auto flex items-center gap-1 text-xs text-accent hover:underline"
                  >
                    Lihat Sertifikat <FaExternalLinkAlt size={10} />
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectModal({ p, onClose }) {
  const [imageIndex, setImageIndex] = useState(0);
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [onClose]);
  const Icon = projectIcons[p.icon] || FaBriefcase;
  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 30 }}
        className="glass max-h-[90vh] w-full max-w-2xl overflow-y-auto border-accent/50 bg-space/90 p-8 shadow-glow"
      >
        <button
          onClick={onClose}
          aria-label="Tutup"
          className="float-right text-mute hover:text-white"
        >
          <FaTimes />
        </button>
        {!p.images?.length && !p.image && (
          <Icon className="mb-4 text-4xl text-accent" />
        )}

        <p className="text-xs uppercase tracking-[.22em] text-accent">
          {p.category} · {p.period}
        </p>
        <h3 className="mt-2 font-heading text-3xl font-bold sm:text-4xl">
          {p.title}
        </h3>
        <p className="mt-2 text-sm text-mute">
          Peran: <span className="text-ink">{p.role}</span>
        </p>

        {p.images?.length > 0 && (
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between">
              <h4 className="font-heading text-sm font-semibold uppercase tracking-[0.16em] text-accent">
                Tampilan Sistem
              </h4>
              <span className="text-xs text-mute" aria-live="polite">
                {imageIndex + 1} / {p.images.length}
              </span>
            </div>
            <div className="relative flex aspect-video items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-slate-950/70 p-2 sm:p-3">
              <img
                src={p.images[imageIndex]}
                alt={`Screenshot ${p.title} ${imageIndex + 1}`}
                className="h-full w-full rounded-lg object-contain"
              />
              {p.images.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Screenshot sebelumnya"
                    onClick={() =>
                      setImageIndex(
                        (index) =>
                          (index - 1 + p.images.length) % p.images.length,
                      )
                    }
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-space/90 text-ink shadow-lg transition hover:border-accent hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <FaChevronDown className="rotate-90" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Screenshot berikutnya"
                    onClick={() =>
                      setImageIndex((index) => (index + 1) % p.images.length)
                    }
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-space/90 text-ink shadow-lg transition hover:border-accent hover:bg-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <FaChevronDown className="-rotate-90" aria-hidden="true" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-5 md:grid-cols-3">
          <div className="project-detail-card">
            <h4>OVERVIEW</h4>
            <p>{p.overview || p.desc}</p>
          </div>
          <div className="project-detail-card">
            <h4>PROBLEM</h4>
            <p>{p.problem}</p>
          </div>
          <div className="project-detail-card">
            <h4>SOLUTION</h4>
            <p>{p.solution}</p>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {p.features && (
            <div className="project-detail-section">
              <h4>FITUR UTAMA</h4>
              <ul>
                {p.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </div>
          )}
          <div className="project-detail-section">
            <h4>TECHNOLOGY STACK</h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {p.tech.map((tech) => (
                <span key={tech} className="chip">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {p.process && (
          <div className="project-detail-section mt-6">
            <h4>PROSES PENGEMBANGAN</h4>
            <ol className="mt-4 grid gap-3 sm:grid-cols-2">
              {p.process.map((step, i) => (
                <li key={step}>
                  <span>{i + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        )}

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {p.challenges && (
            <div className="project-detail-section">
              <h4>TANTANGAN</h4>
              <ul>
                {p.challenges.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          )}
          {p.result && (
            <div className="project-detail-section">
              <h4>HASIL</h4>
              <p>{p.result}</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function Projects() {
  const [sel, setSel] = useState(null);
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p) => {
          const Icon = projectIcons[p.icon] || FaBriefcase;
          const projectLink = p.externalUrl || p.githubUrl;
          const projectLinkLabel = p.externalLabel || "Lihat repositori GitHub";
          return (
            <article
              key={p.title}
              className="project-card group overflow-hidden"
            >
              <div className="relative flex h-52 items-center justify-center overflow-hidden bg-slate-950/70">
                {p.image ? (
                  <img
                    src={p.image}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-contain"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-gradient-to-br from-accent/25 via-space to-purple-700/20">
                    <Icon className="text-6xl text-accent" />
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/10 to-transparent" />
                <span className="absolute bottom-4 left-5 rounded-full border border-white/10 bg-slate-950/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[.18em] text-accent backdrop-blur-md">
                  {p.category}
                </span>
              </div>
              <div className="p-6">
                <p className="text-xs uppercase tracking-[.16em] text-mute">
                  {p.period}
                </p>
                <h3 className="mt-2 font-heading text-xl font-bold leading-snug">
                  {p.title}
                </h3>
                <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-mute">
                  {p.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
                {projectLink && (
                  <a
                    href={projectLink}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-accent hover:underline"
                  >
                    {projectLinkLabel} <FaExternalLinkAlt size={11} />
                  </a>
                )}
                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <span className="text-xs text-mute">{p.role}</span>
                  <button
                    type="button"
                    onClick={() => setSel(p)}
                    className="flex items-center gap-1 text-sm text-accent hover:underline"
                  >
                    Lihat detail <FaExternalLinkAlt size={10} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <AnimatePresence>
        {sel && <ProjectModal p={sel} onClose={() => setSel(null)} />}
      </AnimatePresence>
    </>
  );
}

function Certificates() {
  const [selected, setSelected] = useState(null);
  const getCertificatePreview = (url, previewUrl) => {
    if (!url) return null;
    if (previewUrl) return previewUrl;
    const driveMatch = url.match(/drive\.google\.com\/file\/d\/([^/]+)/);
    if (driveMatch)
      return `https://drive.google.com/file/d/${driveMatch[1]}/preview`;
    if (url.includes("dicoding.com/certificates/")) return null;
    return url;
  };
  const sortedCertificates = [...certificates].sort(
    (a, b) => new Date(b.sortDate || b.date) - new Date(a.sortDate || a.date),
  );
  const selectedPreview = selected
    ? getCertificatePreview(selected.url, selected.previewUrl)
    : null;

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {sortedCertificates.map((c, i) => (
          <motion.button
            key={c.title}
            type="button"
            onClick={() => setSelected(c)}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="certificate-card group text-left"
          >
            <div className="certificate-preview">
              <span className="certificate-year">{c.date}</span>
              <div className="certificate-document">
                <div className="certificate-brand">CERTIFICATE</div>
                <FaAward className="certificate-seal" />
                <p>{profile.name}</p>
                <h4>{c.title}</h4>
                <span>{c.issuer}</span>
              </div>
            </div>

            <div className="p-5">
              <p className="text-xs uppercase tracking-[.18em] text-accent">
                {c.date}
              </p>
              <h3 className="mt-2 min-h-[3.25rem] font-heading text-lg font-semibold leading-snug">
                {c.title}
              </h3>
              <p className="mt-1 text-sm text-mute">{c.issuer}</p>
              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                <span className="text-mute">Lihat sertifikat</span>
                <span className="flex items-center gap-1 text-accent">
                  Preview <FaExternalLinkAlt size={10} />
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 p-3 backdrop-blur-md sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              className="glass max-h-[92vh] w-full max-w-5xl overflow-y-auto border-accent/40 bg-space/95 p-5 shadow-glow sm:p-7"
              initial={{ scale: 0.92, y: 25 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 25 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Tutup"
                className="float-right p-2 text-mute hover:text-white"
              >
                <FaTimes />
              </button>

              <p className="text-xs uppercase tracking-[.25em] text-accent">
                {selected.date}
              </p>
              <h3 className="mt-2 pr-10 font-heading text-2xl font-bold sm:text-3xl">
                {selected.title}
              </h3>
              <p className="mt-1 text-sm text-mute">{selected.issuer}</p>

              <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(280px,.55fr)]">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-black/30">
                  {selectedPreview ? (
                    <iframe
                      title={`Preview ${selected.title}`}
                      src={selectedPreview}
                      className="h-[46vh] w-full border-0 sm:h-[55vh]"
                    />
                  ) : selected.url ? (
                    <div className="flex h-[46vh] flex-col items-center justify-center px-8 text-center sm:h-[55vh]">
                      <FaAward className="mb-5 text-6xl text-accent" />
                      <p className="font-heading text-xl font-bold">
                        Pratinjau dibuka di situs penerbit
                      </p>
                      <p className="mt-2 max-w-sm text-sm text-mute">
                        Penerbit tidak mengizinkan tampilan di dalam jendela
                        website. Gunakan tombol “Buka Sertifikat”.
                      </p>
                    </div>
                  ) : (
                    <div className="flex h-[46vh] flex-col items-center justify-center px-8 text-center sm:h-[55vh]">
                      <FaAward className="mb-5 text-6xl text-accent" />
                      <p className="font-heading text-xl font-bold">
                        Sertifikat tercantum pada CV
                      </p>
                      <p className="mt-2 max-w-sm text-sm text-mute">
                        Tautan digital belum tersedia. Sertifikat tetap tercatat
                        dengan detail dan skill pembelajaran.
                      </p>
                    </div>
                  )}
                </div>

                <div className="flex flex-col">
                  <div>
                    <p className="text-xs uppercase tracking-[.2em] text-accent">
                      Tentang Sertifikat
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-mute">
                      {selected.description}
                    </p>
                  </div>

                  {selected.skills && (
                    <div className="mt-6">
                      <p className="text-xs uppercase tracking-[.2em] text-accent">
                        Skill yang Dipelajari
                      </p>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {selected.skills.map((skill) => (
                          <span key={skill} className="chip">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {selected.url && (
                    <a
                      href={selected.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-solid mt-auto w-full"
                    >
                      Buka Sertifikat <FaExternalLinkAlt />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function TechStack() {
  const cats = ["All", ...new Set(techStack.map((t) => t.cat))];
  const [cat, setCat] = useState("All");
  const list =
    cat === "All" ? techStack : techStack.filter((t) => t.cat === cat);

  return (
    <>
      <div className="mb-8 flex flex-wrap justify-center gap-2">
        {cats.map((c) => (
          <button
            key={c}
            onClick={() => setCat(c)}
            className={`rounded-full border px-4 py-1.5 text-sm transition ${cat === c ? "border-accent bg-accent text-white shadow-glowsm" : "border-white/10 text-mute hover:border-accent/60"}`}
          >
            {c}
          </button>
        ))}
      </div>
      <motion.div
        layout
        className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {list.map((t) => {
            const Icon = techIcons[t.icon] || FaTools;
            return (
              <motion.div
                layout
                key={t.name}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={{ scale: 1.07 }}
                className="glass flex flex-col items-center gap-3 p-6 transition-shadow hover:border-accent/60 hover:shadow-glow"
              >
                <Icon className="text-4xl text-accent" />
                <span className="text-center text-sm font-medium">
                  {t.name}
                </span>
                <span className="text-xs text-mute">{t.cat}</span>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

function Portfolio() {
  const tabs = ["Projects", "Certificates", "Tech Stack"];
  const [tab, setTab] = useState("Projects");
  return (
    <section id="portfolio" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle kicker="Selected work" title="Portfolio" />
      <div className="mb-10 flex justify-center">
        <div role="tablist" className="glass flex gap-1 rounded-full p-1">
          {tabs.map((t) => (
            <button
              key={t}
              role="tab"
              aria-selected={tab === t}
              onClick={() => setTab(t)}
              className="relative rounded-full px-4 py-2 text-sm font-medium sm:px-6"
            >
              {tab === t && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-full bg-accent shadow-glowsm"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              <span
                className={`relative z-10 ${tab === t ? "text-white" : "text-mute"}`}
              >
                {t}
              </span>
            </button>
          ))}
        </div>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={tab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {tab === "Projects" && <Projects />}
          {tab === "Certificates" && <Certificates />}
          {tab === "Tech Stack" && <TechStack />}
        </motion.div>
      </AnimatePresence>
    </section>
  );
}

function Contact() {
  const [f, setF] = useState({ name: "", email: "", message: "" });
  const [err, setErr] = useState({});
  const [status, setStatus] = useState("idle");
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (!f.name.trim()) er.name = "Nama wajib diisi";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))
      er.email = "Format email tidak valid";
    if (f.message.trim().length < 5) er.message = "Pesan minimal 5 karakter";
    setErr(er);
    if (Object.keys(er).length) return;

    const formId = import.meta.env.VITE_FORMSPREE_ID;
    if (!formId) {
      const body = encodeURIComponent(
        `${f.message}\n\n— ${f.name} (${f.email})`,
      );
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent("Pesan dari Portfolio: " + f.name)}&body=${body}`;
      setStatus("success");
      return;
    }

    setStatus("loading");
    try {
      const r = await fetch(`https://formspree.io/f/${formId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(f),
      });
      if (!r.ok) throw new Error("fail");
      setStatus("success");
      setF({ name: "", email: "", message: "" });
    } catch {
      setStatus("error");
    }
  };

  const links = [
    {
      icon: FaEnvelope,
      label: "Email",
      val: profile.email,
      href: `mailto:${profile.email}`,
    },
    {
      icon: FaWhatsapp,
      label: "WhatsApp",
      val: profile.phone,
      href: profile.whatsapp,
    },
    {
      icon: FaLinkedin,
      label: "LinkedIn",
      val: "farhanrauf29",
      href: profile.linkedin,
    },
    { icon: FaPhone, label: "Lokasi", val: profile.location, href: null },
  ];

  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 py-24">
      <SectionTitle kicker="Let's connect" title="Contact Me" />
      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          {links.map((l, i) => {
            const inner = (
              <>
                <l.icon className="text-2xl text-accent" />
                <div>
                  <p className="text-xs text-mute">{l.label}</p>
                  <p className="break-all font-medium">{l.val}</p>
                </div>
              </>
            );
            return (
              <Reveal key={l.label} delay={i * 0.08}>
                {l.href ? (
                  <a
                    href={l.href}
                    target={l.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noreferrer"
                    className="glass glass-hover flex items-center gap-4 p-5"
                  >
                    {inner}
                  </a>
                ) : (
                  <div className="glass flex items-center gap-4 p-5">
                    {inner}
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
        <Reveal delay={0.1}>
          <form onSubmit={submit} noValidate className="glass space-y-4 p-6">
            {[
              ["name", "Nama", "text"],
              ["email", "Email", "email"],
            ].map(([k, label, type]) => (
              <div key={k}>
                <label htmlFor={k} className="mb-1 block text-sm text-mute">
                  {label}
                </label>
                <input
                  id={k}
                  type={type}
                  value={f[k]}
                  onChange={set(k)}
                  placeholder={label}
                  className="field"
                />
                {err[k] && (
                  <p className="mt-1 text-xs text-red-400">{err[k]}</p>
                )}
              </div>
            ))}
            <div>
              <label htmlFor="message" className="mb-1 block text-sm text-mute">
                Pesan
              </label>
              <textarea
                id="message"
                rows={5}
                value={f.message}
                onChange={set("message")}
                placeholder="Tulis pesanmu..."
                className="field resize-none"
              />
              {err.message && (
                <p className="mt-1 text-xs text-red-400">{err.message}</p>
              )}
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="btn btn-solid w-full disabled:opacity-60"
            >
              {status === "loading" ? "Mengirim..." : "Kirim Pesan"}
            </button>
            {status === "success" && (
              <p className="text-sm text-green-400">
                Terima kasih! Pesanmu sudah diproses.
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-400">
                Gagal mengirim. Silakan coba lagi atau hubungi lewat email.
              </p>
            )}
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function App() {
  const [active, setActive] = useState("home");
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState(
    () => localStorage.getItem("portfolio-theme") || "dark",
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const sections = ["home", "about", "portfolio", "contact"];
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        }),
      { threshold: 0.35 },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Stars />
      <CursorGlow />
      <Preloader show={loading} />
      <Navbar active={active} />
      <main>
        <Hero />
        <About />
        <Portfolio />
        <Contact />
      </main>
      <div className="fixed bottom-6 right-6 z-40 flex items-center gap-2">
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="theme-toggle flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-space/80 text-accent shadow-glow backdrop-blur-md"
          aria-label={
            theme === "dark" ? "Aktifkan mode terang" : "Aktifkan mode gelap"
          }
          title={theme === "dark" ? "Mode terang" : "Mode gelap"}
        >
          {theme === "dark" ? <FaSun /> : <FaMoon />}
        </button>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-accent/40 bg-space/80 text-accent shadow-glow backdrop-blur-md"
          aria-label="Kembali ke atas"
        >
          <FaArrowUp />
        </button>
      </div>
    </>
  );
}

export default App;
