import { useEffect, useRef, useState } from "react";
import {
  BrowserRouter,
  Link,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Cpu,
  Menu,
  X,
  Sparkles,
  BrainCircuit,
  Gamepad2,
  Database,
  CarFront,
  Bot,
  ScanLine,
  HeartPulse,
  Film,
  FlaskConical,
  Volume2,
  VolumeX,
  Zap,
  Layers3,
  Network,
  ChevronLeft,
  Gauge,
  MemoryStick,
  MonitorPlay,
  ShieldCheck,
  Play,
} from "lucide-react";

const photos = {
  hero: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=2200&q=85",
  board:
    "https://images.unsplash.com/photo-1591488320449-011701bb6704?auto=format&fit=crop&w=1100&q=85",
  data: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=85",
  ai: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1200&q=85",
  gaming:
    "https://images.unsplash.com/photo-1593305841991-05c297ba4575?auto=format&fit=crop&w=1200&q=85",
  lab: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1200&q=85",
  city: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=1200&q=85",
  portrait:
    "https://s201.q4cdn.com/141608511/files/images/founders/nvidia-jensenhuang-headshots-js0400-c-w-lightened2x2.png",
};
const nav = [
  ["About NVIDIA", "/about"],
  ["Technology", "/technology"],
  ["Graphics cards", "/graphics-cards"],
  ["Games", "/games"],
];
const technologies = [
  {
    icon: BrainCircuit,
    title: "Artificial intelligence",
    tag: "SMARTER MACHINES",
    text: "NVIDIA chips help computers learn from information and do tasks that usually need human thinking.",
    image: photos.ai,
  },
  {
    icon: ScanLine,
    title: "Ray tracing",
    tag: "REALISTIC LIGHT",
    text: "This technology makes light, shadows, and reflections in games look more like the real world.",
    image: photos.gaming,
  },
  {
    icon: Sparkles,
    title: "DLSS",
    tag: "SMOOTHER GAMES",
    text: "AI helps games run more smoothly and look sharper, even when the computer is busy.",
    image: photos.gaming,
    video: true,
  },
  {
    icon: Database,
    title: "Data centers",
    tag: "POWERING THE CLOUD",
    text: "NVIDIA chips help large computer centers run AI tools, websites, and research jobs.",
    image: photos.data,
  },
  {
    icon: Bot,
    title: "Robotics",
    tag: "ROBOTS THAT LEARN",
    text: "NVIDIA tools help people teach robots how to see, move, and work safely.",
    image: photos.lab,
  },
  {
    icon: CarFront,
    title: "Self-driving cars",
    tag: "SMARTER TRAVEL",
    text: "NVIDIA computers and software help cars read the road and support safer driving.",
    image: photos.city,
  },
];
const gpus = [
  {
    slug: "rtx-5090",
    name: "GeForce RTX 5090",
    arch: "Blackwell",
    memory: "32 GB GDDR7",
    cuda: "21,760 CUDA cores",
    power: "575 W",
    feature: "DLSS 4 · Multi Frame Generation",
    label: "FLAGSHIP",
    image: "https://assets.nvidia.partners/images/5090_Front_.webp",
    description:
      "NVIDIA’s most powerful GeForce card in this group. It is made for high-end gaming, video work, and other demanding jobs.",
  },
  {
    slug: "rtx-5080",
    name: "GeForce RTX 5080",
    arch: "Blackwell",
    memory: "16 GB GDDR7",
    cuda: "10,752 CUDA cores",
    power: "360 W",
    feature: "DLSS 4 · Multi Frame Generation",
    label: "ENTHUSIAST",
    image: "https://assets.nvidia.partners/images/png/5080-Front.png",
    description:
      "A fast graphics card for demanding games and creative work. It uses Blackwell chips and newer GDDR7 memory.",
  },
  {
    slug: "rtx-5070-ti",
    name: "GeForce RTX 5070 Ti",
    arch: "Blackwell",
    memory: "16 GB GDDR7",
    cuda: "8,960 CUDA cores",
    power: "300 W",
    feature: "DLSS 4 · Multi Frame Generation",
    label: "HIGH PERFORMANCE",
    image:
      "https://pic.clubic.com/2c1ca0f42262863/1600x900/smart/nvidia-geforce-rtx-5070-ti.jpg",
    description:
      "A powerful Blackwell card for demanding games and creative work, with 16 GB of fast GDDR7 memory.",
  },
  {
    slug: "rtx-5070",
    name: "GeForce RTX 5070",
    arch: "Blackwell",
    memory: "12 GB GDDR7",
    cuda: "6,144 CUDA cores",
    power: "250 W",
    feature: "DLSS 4 · Neural rendering",
    label: "PERFORMANCE",
    image:
      "https://www.scan.co.uk/images/landingpages/presszone/nvidia/50-series/gen-comparison/nvidia-rtx-5070.webp",
    description:
      "A high-performance graphics card for gaming and creative apps. DLSS 4 uses AI to help games run smoothly.",
  },
  {
    slug: "rtx-5060-ti",
    name: "GeForce RTX 5060 Ti",
    arch: "Blackwell",
    memory: "16 GB / 8 GB GDDR7",
    cuda: "4,608 CUDA cores",
    power: "180 W",
    feature: "DLSS 4 · Multi Frame Generation",
    label: "MID-RANGE",
    image:
      "https://static.cazasouq.com/image/cache/catalog/2025/Graphic%20card/PNY%20GeForce%20RTX%205060%20Ti%20Dual%20Fan%2016GB%20GPU-03-1000x1000.png",
    description:
      "A flexible card for gaming and school or creative projects. It comes with either 8 GB or 16 GB of GDDR7 memory.",
  },
  {
    slug: "rtx-5060",
    name: "GeForce RTX 5060",
    arch: "Blackwell",
    memory: "8 GB GDDR7",
    cuda: "3,840 CUDA cores",
    power: "145 W",
    feature: "DLSS 4 · Ray tracing",
    label: "GAMING",
    image:
      "https://www.pny.com/productimages/026769EF-E581-4B5F-BC57-B2C0009C7BEE/images/5-PNY-RTX-5060-ARGB-OC-EPIC-X-Triple-Fan-top-2.png",
    description:
      "A lower-power Blackwell card for everyday gaming, with AI tools that can improve picture quality and smoothness.",
  },
  {
    slug: "rtx-5050",
    name: "GeForce RTX 5050",
    arch: "Blackwell",
    memory: "8 GB GDDR6",
    cuda: "2,560 CUDA cores",
    power: "130 W",
    feature: "DLSS 4 · Ray tracing",
    label: "ESSENTIAL",
    image:
      "https://d2vfia6k6wrouk.cloudfront.net/productimages/ff12ae0e-7cc3-41e0-86a2-b30d00981d97/images/5-pny-rtx-5050-std-dual-fan-top.png",
    description:
      "An entry-level Blackwell card for games and everyday creative work, with 8 GB of GDDR6 memory.",
  },
  {
    slug: "rtx-4090",
    name: "GeForce RTX 4090",
    arch: "Ada Lovelace",
    memory: "24 GB GDDR6X",
    cuda: "16,384 CUDA cores",
    power: "450 W",
    feature: "DLSS 3 · Ray tracing",
    label: "PREVIOUS GEN",
    image:
      "https://images.nvidia.cn/aem-dam/Solutions/geforce/ada/news/rtx-40-series-graphics-cards-announcements/geforce-rtx-4090-product-photo-004.png",
    description:
      "A previous top GeForce card. Its Ada Lovelace chips brought better game lighting and AI graphics tools.",
  },
];
const timeline = [
  [
    "1993",
    "NVIDIA is founded",
    "Jensen Huang, Chris Malachowsky, and Curtis Priem start a company to improve computer graphics.",
  ],
  [
    "1999",
    "The first GPU",
    "NVIDIA introduces the GeForce 256 and calls it the world’s first GPU.",
  ],
  [
    "2006",
    "CUDA is introduced",
    "CUDA lets scientists and programmers use GPUs for work beyond drawing graphics.",
  ],
  [
    "2018",
    "Ray tracing comes to GeForce",
    "The RTX 20 Series brings realistic lighting effects to games in real time.",
  ],
  [
    "2020",
    "Ampere arrives",
    "The NVIDIA A100 helps computers run AI and science projects faster.",
  ],
  [
    "2022",
    "The RTX 40 Series",
    "The Ada Lovelace chips improve game graphics and AI features.",
  ],
  [
    "2025",
    "The RTX 50 Series",
    "Blackwell chips add new AI graphics tools and faster game features.",
  ],
];
const industries = [
  {
    icon: Gamepad2,
    title: "Gaming",
    text: "Make games look more real and run more smoothly.",
    image: photos.gaming,
  },
  {
    icon: BrainCircuit,
    title: "Artificial intelligence",
    text: "Help computers learn, answer questions, and create new things.",
    image: photos.ai,
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    text: "Help doctors study scans and help researchers find new treatments.",
    image: photos.lab,
  },
  {
    icon: CarFront,
    title: "Cars",
    text: "Help cars understand what is around them and support safer driving.",
    image: photos.city,
  },
  {
    icon: FlaskConical,
    title: "Science",
    text: "Give researchers more computing power to study difficult problems.",
    image: photos.data,
  },
  {
    icon: Bot,
    title: "Robotics",
    text: "Help robots learn how to move and work in real places.",
    image: photos.board,
  },
  {
    icon: Film,
    title: "Film & animation",
    text: "Help artists make detailed scenes and special effects.",
    image: photos.ai,
  },
];
const galleries = [
  ["Graphics processing", photos.board],
  ["AI supercomputing", photos.data],
  ["Intelligence, everywhere", photos.ai],
  ["Gaming technology", photos.gaming],
  ["The future of research", photos.lab],
];
const games = [
  {
    title: "Grand Theft Auto V",
    short: "GTA V",
    studio: "Rockstar Games",
    genre: "OPEN-WORLD ACTION",
    videoUrl: "https://www.youtube.com/watch?v=QkkoHAzjnUs",
    thumbnail:
      "https://media.rockstargames.com/rockstargames/img/global/news/upload/gtav-the-official-trailer_1024x1024.jpg",
    copy: "Explore Los Santos in the official trailer from Rockstar Games.",
  },
  {
    title: "Call of Duty: Modern Warfare 4",
    short: "Modern Warfare",
    studio: "Activision · Infinity Ward",
    genre: "CAMPAIGN ACTION",
    videoUrl: "https://www.youtube.com/watch?v=yLFRQaQT0qM",
    copy: "Follow Task Force 141 in the official Modern Warfare 4 campaign trailer.",
  },
  {
    title: "Forza Horizon 6",
    short: "Forza Horizon",
    studio: "Playground Games",
    genre: "OPEN-WORLD RACING",
    videoUrl: "https://www.youtube.com/watch?v=oYhaW-Vr4wg",
    copy: "Race through Japan’s roads and city lights in the official launch trailer.",
  },
  {
    title: "TEKKEN 8",
    short: "TEKKEN 8",
    studio: "Bandai Namco",
    genre: "FIGHTING GAME",
    update: "LATEST CHARACTER · ROGER JR",
    videoUrl: "https://www.youtube.com/watch?v=fehoyeYVOtE",
    copy: "Watch Roger Jr’s gameplay reveal from the latest TEKKEN 8 character update.",
  },
];

function Mark({ large = false }) {
  return (
    <div
      className={`brand-mark ${large ? "brand-mark-large" : ""}`}
      aria-label="NVIDIA"
    >
      <svg viewBox="0 0 100 72" role="img">
        <path
          d="M4 26C18 8 39 2 57 8c13 4 21 13 29 21-9-6-18-10-29-11-14-1-27 5-36 15 8-6 17-9 27-8 14 2 24 12 34 23-8-5-15-8-24-8-10 0-19 5-25 13-7-10-17-17-29-18 8-3 17-4 26-2C22 18 11 21 4 26Z"
          fill="currentColor"
        />
        <path
          d="M40 33c6-7 17-7 23-1 6 6 5 17-1 22-7 6-17 5-22-2-4-5-4-13 0-19Zm9 5c-4 3-3 10 1 12 4 2 9-2 8-7-.5-5-5-8-9-5Z"
          fill="currentColor"
        />
      </svg>
      <span>NVIDIA</span>
    </div>
  );
}
function Eyebrow({ children }) {
  return (
    <div className="eyebrow">
      <span />
      {children}
    </div>
  );
}
function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function PageMotion({ children }) {
  const loc = useLocation();
  return (
    <motion.div
      key={loc.pathname}
      className="route-page"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
function Intro({ onDone }) {
  const [sound, setSound] = useState(false);
  useEffect(() => {
    const t = setTimeout(onDone, 5600);
    return () => clearTimeout(t);
  }, [onDone]);
  const toggleSound = () => {
    if (!sound) {
      try {
        const C = window.AudioContext || window.webkitAudioContext;
        const c = new C();
        const o = c.createOscillator();
        const g = c.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(180, c.currentTime);
        o.frequency.exponentialRampToValueAtTime(420, c.currentTime + 0.45);
        g.gain.setValueAtTime(0.0001, c.currentTime);
        g.gain.exponentialRampToValueAtTime(0.035, c.currentTime + 0.08);
        g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + 0.65);
        o.connect(g);
        g.connect(c.destination);
        o.start();
        o.stop(c.currentTime + 0.67);
        o.onended = () => c.close();
      } catch {}
    }
    setSound(!sound);
  };
  return (
    <motion.div
      className="intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.75 } }}
    >
      <div className="intro-grid" />
      <div className="intro-orbit orbit-a" />
      <div className="intro-orbit orbit-b" />
      <motion.div
        className="intro-core"
        initial={{ scale: 0.25, opacity: 0, filter: "blur(18px)" }}
        animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <Mark large />
        <div className="intro-glow" />
      </motion.div>
      <div className="intro-caption">
        <span>ACCELERATING THE FUTURE</span>
        <div className="loading-track">
          <i />
        </div>
      </div>
      <button className="sound-toggle" onClick={toggleSound}>
        {sound ? <Volume2 size={15} /> : <VolumeX size={15} />}
        <span>SOUND {sound ? "ON" : "OFF"}</span>
      </button>
      <button className="skip-intro" onClick={onDone}>
        SKIP INTRO <ArrowRight size={14} />
      </button>
    </motion.div>
  );
}

function Header() {
  const [menu, setMenu] = useState(false),
    [scrolled, setScrolled] = useState(false);
  const loc = useLocation();
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  useEffect(() => {
    setMenu(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [loc.pathname]);
  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <Link to="/" className="brand-link">
          <Mark />
        </Link>
        <nav className="desktop-nav">
          {nav.map(([label, path]) => (
            <Link
              className={
                loc.pathname === path || loc.pathname.startsWith(path + "/")
                  ? "nav-active"
                  : ""
              }
              key={path}
              to={path}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <span className="live-dot" />
          <span className="header-note">ACCELERATED COMPUTING</span>
          <button
            className="menu-toggle"
            onClick={() => setMenu(!menu)}
            aria-label="Toggle menu"
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <AnimatePresence>
        {menu && (
          <motion.nav
            className="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            {nav.map(([label, path]) => (
              <Link key={path} to={path}>
                {label}
                <ArrowUpRight size={17} />
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link to="/">
            <Mark />
          </Link>
          <p>
            Using powerful computer chips
            <br />
            to help people solve hard problems.
          </p>
        </div>
        <div className="footer-links">
          <div>
            <span>EXPLORE</span>
            <Link to="/about">About NVIDIA</Link>
            <Link to="/games">Games</Link>
          </div>
          <div>
            <span>TECHNOLOGY</span>
            <Link to="/technology">AI & platforms</Link>
            <Link to="/graphics-cards">GeForce RTX</Link>
            <Link to="/technology">CUDA</Link>
          </div>
          <div>
            <span>DISCOVER</span>
            <a
              href="https://www.nvidia.com/en-us/"
              target="_blank"
              rel="noreferrer"
            >
              NVIDIA.com <ArrowUpRight size={13} />
            </a>
            <a
              href="https://www.nvidia.com/en-us/about-nvidia/"
              target="_blank"
              rel="noreferrer"
            >
              Company news <ArrowUpRight size={13} />
            </a>
            <a
              href="https://www.nvidia.com/en-us/contact/"
              target="_blank"
              rel="noreferrer"
            >
              Contact <ArrowUpRight size={13} />
            </a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2025 NVIDIA CORPORATION. ALL RIGHTS RESERVED.</span>
        <span>
          LEARNING ABOUT NVIDIA <span className="footer-green">●</span>
        </span>
        <Link to="/">BACK TO TOP ↑</Link>
      </div>
    </footer>
  );
}
function SectionHead({ eyebrow, title, copy }) {
  return (
    <Reveal>
      <div className="section-heading">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2>{title}</h2>
        </div>
        {copy && <p>{copy}</p>}
      </div>
    </Reveal>
  );
}
function GpuCard({ gpu, index = 0 }) {
  return (
    <Reveal delay={index * 0.06}>
      <Link className="gpu-card" to={`/graphics-cards/${gpu.slug}`}>
        <div className="gpu-visual">
          <img
            src={gpu.image}
            alt={`${gpu.name} Founders Edition graphics card`}
            loading="lazy"
          />
          <div className="gpu-overlay" />
          <span className="gpu-label">{gpu.label}</span>
          <span className="gpu-index">0{index + 1}</span>
          <div className="gpu-visual-title">
            GEFORCE
            <br />
            <b>RTX</b>
          </div>
          <div className="gpu-glow" />
          <span className="gpu-quickview">
            EXPLORE CARD <ArrowUpRight size={14} />
          </span>
        </div>
        <div className="gpu-info">
          <div className="gpu-name-row">
            <h3>{gpu.name}</h3>
            <ArrowUpRight size={16} />
          </div>
          <span className="gpu-arch">
            {gpu.arch.toUpperCase()} ARCHITECTURE
          </span>
          <div className="gpu-specs">
            <div>
              <span>MEMORY</span>
              <b>{gpu.memory}</b>
            </div>
            <div>
              <span>PROCESSING</span>
              <b>{gpu.cuda}</b>
            </div>
            <div>
              <span>POWER</span>
              <b>{gpu.power}</b>
            </div>
          </div>
          <div className="gpu-feature">
            <Zap size={13} />
            {gpu.feature}
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

function HeroVisual() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current,
      ctx = canvas?.getContext("2d", { alpha: true });
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let width = 0,
      height = 0,
      frame = 0,
      raf = 0,
      points = [];
    const resize = () => {
      const box = canvas.getBoundingClientRect(),
        dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = box.width;
      height = box.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!points.length)
        points = Array.from(
          { length: Math.min(100, Math.round(width / 13)) },
          () => ({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.24,
            vy: (Math.random() - 0.5) * 0.2,
            r: Math.random() * 1.3 + 0.4,
          }),
        );
    };
    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);
      const mobile = width < 700,
        cx = width * (mobile ? 0.68 : 0.73),
        cy = height * 0.54,
        cw = Math.min(width * (mobile ? 0.78 : 0.43), 760),
        ch = cw * 0.48,
        x = cx - cw / 2,
        y = cy - ch / 2;
      const plate = ctx.createLinearGradient(x, y, x + cw, y + ch);
      plate.addColorStop(0, "rgba(118,185,0,.02)");
      plate.addColorStop(0.5, "rgba(118,185,0,.065)");
      plate.addColorStop(1, "rgba(118,185,0,.015)");
      ctx.save();
      ctx.shadowColor = "rgba(118,185,0,.46)";
      ctx.shadowBlur = 27;
      ctx.strokeStyle = "rgba(139,205,31,.34)";
      ctx.lineWidth = 1.2;
      ctx.fillStyle = plate;
      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(x, y, cw, ch, Math.min(ch * 0.13, 36));
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillRect(x, y, cw, ch);
        ctx.strokeRect(x, y, cw, ch);
      }
      ctx.shadowBlur = 0;
      ctx.strokeStyle = "rgba(191,228,128,.25)";
      ctx.strokeRect(x + cw * 0.035, y + ch * 0.09, cw * 0.93, ch * 0.82);
      for (const fx of [x + cw * 0.29, x + cw * 0.71]) {
        const r = ch * 0.31;
        ctx.beginPath();
        ctx.arc(fx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(161,211,75,.38)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(fx, cy, r * 0.77, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(161,211,75,.17)";
        ctx.stroke();
        for (let b = 0; b < 6; b++) {
          const a = time * 0.00018 + (b * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(fx + Math.cos(a) * r * 0.16, cy + Math.sin(a) * r * 0.16);
          ctx.quadraticCurveTo(
            fx + Math.cos(a + 0.38) * r * 0.5,
            cy + Math.sin(a + 0.38) * r * 0.5,
            fx + Math.cos(a + 0.16) * r * 0.7,
            cy + Math.sin(a + 0.16) * r * 0.7,
          );
          ctx.strokeStyle = "rgba(166,216,82,.28)";
          ctx.stroke();
        }
      }
      ctx.beginPath();
      ctx.arc(cx, cy, ch * 0.09, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(118,185,0,.1)";
      ctx.fill();
      ctx.strokeStyle = "rgba(175,220,103,.3)";
      ctx.stroke();
      ctx.restore();
      points.forEach((p) => {
        if (!reduced) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }
      });
      for (let i = 0; i < points.length; i++) {
        const a = points[i];
        for (let j = i + 1; j < points.length; j++) {
          const b = points[j],
            dx = a.x - b.x,
            dy = a.y - b.y,
            d = Math.hypot(dx, dy);
          if (d < 128) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(142,196,47,${(1 - d / 128) * 0.2})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(174,224,91,.72)";
        ctx.fill();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    draw(0);
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);
  return (
    <canvas ref={canvasRef} className="hero-visual-canvas" aria-hidden="true" />
  );
}

function AboutGpuVisual() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas?.getContext("2d", { alpha: false });
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let w = 0,
      h = 0,
      raf = 0,
      particles = [];
    const resize = () => {
      const box = canvas.getBoundingClientRect();
      w = box.width;
      h = box.height;
      const dpr = Math.min(
        2.5,
        Math.sqrt(8294400 / Math.max(1, w * h)),
        window.devicePixelRatio || 1,
      );
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      particles = Array.from(
        { length: Math.min(56, Math.round(w / 10)) },
        () => ({
          x: Math.random() * w,
          y: Math.random() * h,
          r: Math.random() * 1.6 + 0.5,
          s: Math.random() * 0.22 + 0.06,
          p: Math.random() * Math.PI * 2,
        }),
      );
      paint(0);
    };
    const paint = (time) => {
      ctx.clearRect(0, 0, w, h);
      const glow = ctx.createRadialGradient(
        w * 0.52,
        h * 0.5,
        8,
        w * 0.52,
        h * 0.5,
        Math.max(w, h) * 0.75,
      );
      glow.addColorStop(0, "#263b16");
      glow.addColorStop(0.48, "#11190e");
      glow.addColorStop(1, "#080b08");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = "rgba(154,205,83,.075)";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 34) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 34) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      const bw = w * 0.76,
        bh = h * 0.47,
        bx = (w - bw) / 2,
        by = h * 0.27,
        centerY = by + bh / 2;
      const angle = time * 0.00042;
      // Traces flow from the board edges into the GPU.
      for (let i = 0; i < 7; i++) {
        const side = i % 2,
          sy = h * (0.22 + i * 0.085),
          ex = side ? bx + bw : bx,
          mid = side ? ex + 34 : ex - 34;
        ctx.beginPath();
        ctx.moveTo(side ? w : 0, sy);
        ctx.lineTo(mid, sy);
        ctx.lineTo(mid, centerY + (i - 3) * 8);
        ctx.lineTo(ex, centerY + (i - 3) * 8);
        ctx.strokeStyle = `rgba(118,185,0,${0.16 + 0.12 * (0.5 + 0.5 * Math.sin(angle * 2 + i))})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(ex, centerY + (i - 3) * 8, 2.2, 0, Math.PI * 2);
        ctx.fillStyle = "#8ac926";
        ctx.fill();
      }
      ctx.save();
      ctx.shadowColor = "rgba(118,185,0,.22)";
      ctx.shadowBlur = 28;
      const grad = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
      grad.addColorStop(0, "#20291c");
      grad.addColorStop(0.5, "#161d14");
      grad.addColorStop(1, "#10150e");
      ctx.fillStyle = grad;
      ctx.strokeStyle = "rgba(190,223,142,.58)";
      ctx.lineWidth = 1.4;
      if (ctx.roundRect) {
        ctx.beginPath();
        ctx.roundRect(bx, by, bw, bh, Math.min(24, bh * 0.12));
        ctx.fill();
        ctx.stroke();
      } else {
        ctx.fillRect(bx, by, bw, bh);
        ctx.strokeRect(bx, by, bw, bh);
      }
      ctx.restore();
      // Two luminous fans make the GPU instantly recognizable.
      for (const fx of [bx + bw * 0.27, bx + bw * 0.73]) {
        const r = bh * 0.3;
        ctx.beginPath();
        ctx.arc(fx, centerY, r, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(5,7,5,.46)";
        ctx.fill();
        ctx.strokeStyle = "rgba(168,213,106,.6)";
        ctx.lineWidth = 1.2;
        ctx.stroke();
        for (let blade = 0; blade < 7; blade++) {
          const a = angle + (blade / 7) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(
            fx + Math.cos(a) * r * 0.19,
            centerY + Math.sin(a) * r * 0.19,
          );
          ctx.quadraticCurveTo(
            fx + Math.cos(a + 0.44) * r * 0.66,
            centerY + Math.sin(a + 0.44) * r * 0.66,
            fx + Math.cos(a + 0.27) * r * 0.84,
            centerY + Math.sin(a + 0.27) * r * 0.84,
          );
          ctx.quadraticCurveTo(
            fx + Math.cos(a + 0.08) * r * 0.49,
            centerY + Math.sin(a + 0.08) * r * 0.49,
            fx + Math.cos(a) * r * 0.19,
            centerY + Math.sin(a) * r * 0.19,
          );
          ctx.fillStyle = "rgba(178,209,144,.18)";
          ctx.fill();
          ctx.strokeStyle = "rgba(211,232,184,.24)";
          ctx.stroke();
        }
        ctx.beginPath();
        ctx.arc(fx, centerY, r * 0.15, 0, Math.PI * 2);
        ctx.fillStyle = "#a6d35c";
        ctx.fill();
      }
      const die = bh * 0.17;
      ctx.save();
      ctx.shadowColor = "rgba(118,185,0,.8)";
      ctx.shadowBlur = 21;
      ctx.fillStyle = "rgba(118,185,0,.13)";
      ctx.strokeStyle = "rgba(180,224,105,.8)";
      ctx.lineWidth = 1.1;
      ctx.fillRect(w / 2 - die / 2, centerY - die / 2, die, die);
      ctx.strokeRect(w / 2 - die / 2, centerY - die / 2, die, die);
      ctx.shadowBlur = 0;
      ctx.fillStyle = "#d7ff9a";
      ctx.font = `600 ${Math.max(8, die * 0.27)}px sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("GPU", w / 2, centerY);
      ctx.restore();
      particles.forEach((p) => {
        if (!reduced) {
          p.y -= p.s;
          if (p.y < 0) {
            p.y = h;
            p.x = Math.random() * w;
          }
        }
        const alpha = 0.25 + 0.5 * (0.5 + 0.5 * Math.sin(angle * 3 + p.p));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(174,226,96,${alpha})`;
        ctx.fill();
      });
      if (!reduced) raf = requestAnimationFrame(paint);
    };
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    resize();
    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);
  return (
    <canvas
      ref={ref}
      className="about-gpu-canvas"
      role="img"
      aria-label="Animated high-resolution illustration of an NVIDIA-style GPU with two fans and glowing computing circuits"
    />
  );
}

function HomePage() {
  return (
    <PageMotion>
      <main>
        <section className="hero">
          <div className="hero-visual">
            <HeroVisual />
          </div>
          <div className="hero-shade" />
          <div className="hero-grid" />
          <div className="hero-content">
            <Reveal>
              <Eyebrow>COMPUTING, REIMAGINED</Eyebrow>
            </Reveal>
            <Reveal delay={0.1}>
              <h1>
                THE FUTURE
                <br />
                IS <em>NVIDIA</em>
                <span className="title-period">.</span>
              </h1>
            </Reveal>
            <Reveal delay={0.2}>
              <p className="hero-sub">
                Powering the future of artificial intelligence,
                <br className="desktop-only" /> gaming, and computing.
              </p>
            </Reveal>
            <Reveal delay={0.3}>
              <div className="hero-buttons">
                <Link className="button-primary" to="/about">
                  Explore NVIDIA <ArrowRight size={16} />
                </Link>
                <Link className="button-ghost" to="/technology">
                  Discover technology <ArrowDown size={15} />
                </Link>
              </div>
            </Reveal>
          </div>
          <div className="hero-side-label">
            BLACKWELL ARCHITECTURE <span>—</span> 2025
          </div>
          <div className="hero-bottom">
            <span>01 / 05 &nbsp; THE NEXT COMPUTE</span>
            <span>
              SCROLL TO EXPLORE <ArrowDown size={14} />
            </span>
          </div>
          <div className="hero-line" />
        </section>
        <section className="section home-intro">
          <div className="section-index">01 — A NEW ERA</div>
          <SectionHead
            eyebrow="COMPUTERS POWER THE FUTURE"
            title={
              <>
                A company built
                <br />
                for <em>what’s next.</em>
              </>
            }
            copy="NVIDIA makes chips that help computers do difficult jobs faster. Learn about the people, ideas, and products behind the company."
          />
          <div className="home-feature-grid">
            <Link className="home-feature" to="/about">
              <span>01 / THE COMPANY</span>
              <h3>From a graphics idea to a computing revolution.</h3>
              <ArrowUpRight />
            </Link>
            <Link className="home-feature" to="/technology">
              <span>02 / THE PLATFORM</span>
              <h3>One platform. A thousand new possibilities.</h3>
              <ArrowUpRight />
            </Link>
            <Link className="home-feature" to="/graphics-cards">
              <span>03 / GEFORCE RTX</span>
              <h3>Meet the GPUs pushing the limits of play.</h3>
              <ArrowUpRight />
            </Link>
          </div>
        </section>
        <section className="section home-gpu-preview">
          <div className="section-index">02 — GEFORCE RTX</div>
          <SectionHead
            eyebrow="THE ART OF THE POSSIBLE"
            title={
              <>
                Meet the <em>GeForce.</em>
              </>
            }
            copy="Explore the graphics cards that bring ray tracing and AI-powered rendering to the next generation of games."
          />
          <div className="gpu-grid">
            {gpus.slice(0, 6).map((g, i) => (
              <GpuCard key={g.slug} gpu={g} index={i} />
            ))}
          </div>
          <Link className="text-link" to="/graphics-cards">
            Explore all graphics cards <ArrowRight size={15} />
          </Link>
        </section>
        <section className="home-cta">
          <div className="closing-lines" />
          <Reveal>
            <Eyebrow>THE FUTURE ISN’T A GIVEN</Eyebrow>
            <h2>
              It’s <em>computed.</em>
            </h2>
            <p>Explore the platforms changing what’s possible.</p>
            <Link className="button-primary" to="/technology">
              Explore NVIDIA <ArrowRight size={16} />
            </Link>
          </Reveal>
        </section>
      </main>
    </PageMotion>
  );
}

function AboutPage() {
  return (
    <PageMotion>
      <main className="inner-page">
        <div className="page-hero page-hero-about">
          <div
            className="page-hero-image"
            style={{ backgroundImage: `url(${photos.data})` }}
          />
          <div className="page-hero-shade" />
          <div className="page-hero-content">
            <Eyebrow>01 — THE COMPANY</Eyebrow>
            <h1>
              Built for
              <br />
              <em>what’s next.</em>
            </h1>
            <p>
              NVIDIA began by making chips for computer graphics. Today its
              chips are also used for AI, games, science, and more.
            </p>
          </div>
        </div>
        <section className="section about-section">
          <div className="about-grid">
            <Reveal>
              <div className="about-visual about-visual-animated">
                <AboutGpuVisual />
                <div className="visual-overlay" />
                <div className="image-caption">
                  <span>FROM GRAPHICS TO ACCELERATED COMPUTING</span>
                  <span>GPU / 01</span>
                </div>
                <div className="about-stat">
                  <strong>1993</strong>
                  <small>
                    FOUNDED IN
                    <br />
                    SANTA CLARA
                  </small>
                </div>
              </div>
            </Reveal>
            <div className="about-copy">
              <Reveal>
                <Eyebrow>WHO WE ARE</Eyebrow>
                <h2>
                  A company built
                  <br />
                  for <em>what’s next.</em>
                </h2>
                <p className="body-large">
                  NVIDIA makes computer chips, full computer systems, and
                  software. Its products help power games, AI tools, scientific
                  research, and services used across many industries.
                </p>
                <p className="body-muted">
                  Jensen Huang, Chris Malachowsky, and Curtis Priem started
                  NVIDIA in 1993. They wanted to make computer graphics better.
                  That work helped bring the GPU to gaming and visual computing.
                </p>
                <p className="body-muted">
                  A GPU can handle many calculations at once. Over time, NVIDIA
                  chips became useful for more than drawing images. Today, this
                  computing power helps support AI systems, data centers,
                  medical research, robots, and creative tools.
                </p>
              </Reveal>
              <div className="metric-row">
                <div>
                  <strong>1993</strong>
                  <small>COMPANY FOUNDED</small>
                </div>
                <div>
                  <strong>1999</strong>
                  <small>GEFORCE 256 GPU</small>
                </div>
                <div>
                  <strong>2018</strong>
                  <small>RTX TECHNOLOGY</small>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="founder-section">
          <div className="founder-back" />
          <div className="founder-inner">
            <Reveal>
              <div className="founder-photo">
                <img
                  src={photos.portrait}
                  alt="Jensen Huang, NVIDIA founder, president and CEO"
                />
                <div className="photo-label">
                  FOUNDER PROFILE <span>01</span>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="founder-copy">
                <Eyebrow>THE PERSON BEHIND THE VISION</Eyebrow>
                <h2>
                  Jensen
                  <br />
                  <em>Huang.</em>
                </h2>
                <div className="founder-role">
                  FOUNDER, PRESIDENT & CEO <span>·</span> NVIDIA
                </div>
                <p>
                  In 1993, Jensen Huang started NVIDIA with Chris Malachowsky
                  and Curtis Priem. The company first worked on computer
                  graphics. Today, its chips help power AI, research, and many
                  industries.
                </p>
                <div className="founder-foot">
                  <span>BUILDING FOR THE FUTURE</span>
                  <span>FOUNDED 1993</span>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
        <PageNext
          prev="/"
          prevLabel="Home"
          next="/history"
          nextLabel="Explore our history"
        />
      </main>
    </PageMotion>
  );
}

function TechnologyPage() {
  return (
    <PageMotion>
      <main className="inner-page">
        <PageHero
          image={photos.ai}
          eyebrow="02 — THE PLATFORM"
          title={
            <>
              Ideas,
              <br />
              <em>accelerated.</em>
            </>
          }
          copy="NVIDIA’s chips and software to help computers do more work."
        />
        <section className="section tech-section">
          <SectionHead
            eyebrow="ONE PLATFORM. MANY WORLDS."
            title={
              <>
                Tools for <em>possibilities.</em>
              </>
            }
            copy="NVIDIA makes tools that help people use computers, create new things, and share information."
          />
          <div className="tech-grid">
            {technologies.map((t, i) => (
              <Reveal key={t.title} delay={(i % 4) * 0.05}>
                <article className="tech-card">
                  <TechIllustration title={t.title} />
                  <div className="tech-card-wash" />
                  <div className="card-top">
                    <t.icon size={21} />
                    <span>0{i + 1}</span>
                  </div>
                  <div className="tech-card-content">
                    <span className="card-tag">
                      {t.video ? "GAMEPLAY VIDEO · DLSS" : t.tag}
                    </span>
                    <h3>{t.title}</h3>
                    <p>{t.text}</p>
                  </div>
                  <div className="card-arrow">
                    <ArrowUpRight size={17} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="tech-marquee">
            <span>AI</span>
            <b>×</b>
            <span>GRAPHICS</span>
            <b>×</b>
            <span>ACCELERATED COMPUTING</span>
            <b>×</b>
            <span>THE NEXT ERA</span>
          </div>
        </section>
        <section className="feature-band">
          <div
            className="feature-bg"
            style={{ backgroundImage: `url(${photos.ai})` }}
          />
          <div className="feature-shade" />
          <div className="feature-content">
            <Reveal>
              <Eyebrow>AI COMPUTING</Eyebrow>
              <h2>
                It takes a whole
                <br />
                <em>stack.</em>
              </h2>
              <p>
                A powerful computer needs more than a chip. NVIDIA combines
                chips, connections, computers, and software so they can work
                together.
              </p>
              <Link className="button-primary" to="/games">
                See what it powers <ArrowRight size={16} />
              </Link>
            </Reveal>
            <StackOrbit />
          </div>
        </section>
        <PageNext
          prev="/about"
          prevLabel="About NVIDIA"
          next="/graphics-cards"
          nextLabel="Explore GeForce RTX"
        />
      </main>
    </PageMotion>
  );
}
function StackOrbit() {
  return (
    <div className="stack-orbit">
      <div className="stack-ring ring-one" />
      <div className="stack-ring ring-two" />
      <div className="stack-core">
        <Layers3 size={37} />
        <span>
          ONE
          <br />
          SYSTEM
        </span>
      </div>
      <span className="orbit-label orbit-label-1">COMPUTE</span>
      <span className="orbit-label orbit-label-2">NETWORKING</span>
      <span className="orbit-label orbit-label-3">SOFTWARE</span>
    </div>
  );
}
function TechIllustration({ title }) {
  const art = {
    "Artificial intelligence": (
      <g className="art-ai">
        <path d="M128 154 225 86 314 138 402 72 478 144 369 218 258 205 178 232Z" />
        <path d="m225 86 33 119 56-67 55 80 33-146M128 154l130 51 111 13 109-74" />
        <circle cx="128" cy="154" r="12" />
        <circle cx="225" cy="86" r="12" />
        <circle cx="314" cy="138" r="12" />
        <circle cx="402" cy="72" r="12" />
        <circle cx="478" cy="144" r="12" />
        <circle cx="369" cy="218" r="12" />
        <circle cx="258" cy="205" r="12" />
        <circle cx="178" cy="232" r="12" />
      </g>
    ),
    "Ray tracing": (
      <g className="art-ray">
        <path d="M96 228h408M118 204l88-117 74 81 62-91 112 127" />
        <path d="m116 77 119 78 125-54 120 76" />
        <circle cx="116" cy="77" r="10" />
        <path d="M116 77 198 196M116 77l134 91M116 77l244 3" />
        <path d="M198 196h74v-74M272 196l65-104M337 92l62 104h66" />
        <path d="M166 227c32-18 62-18 93 0s62 18 93 0 62-18 93 0" />
      </g>
    ),
    DLSS: (
      <g className="art-dlss">
        <g className="pixel-grid">
          {Array.from({ length: 35 }, (_, i) => (
            <rect
              key={i}
              x={185 + (i % 7) * 34}
              y={75 + Math.floor(i / 7) * 34}
              width="25"
              height="25"
              rx="3"
            />
          ))}
        </g>
        <path d="M100 150h53m-18-18 18 18-18 18M499 150h-53m18-18-18 18 18 18" />
        <rect
          className="dlss-focus"
          x="310"
          y="126"
          width="40"
          height="48"
          rx="7"
        />
        <path d="M330 89v25m0 64v25m-51-53h24m54 0h24" />
      </g>
    ),
    CUDA: (
      <g className="art-cuda">
        <rect x="226" y="88" width="148" height="124" rx="14" />
        <rect x="256" y="116" width="88" height="68" rx="8" />
        <path d="M246 70v18m26-18v18m26-18v18m26-18v18m26-18v18m-104 124v18m26-18v18m26-18v18m26-18v18m26-18v18M206 106h20m-20 27h20m-20 27h20m-20 27h20m148-81h20m-20 27h20m-20 27h20m-20 27h20" />
        <path d="M278 151h44m-22-22v44" />
      </g>
    ),
    "Data centers": (
      <g className="art-data">
        {[0, 1, 2].map((col) => (
          <g
            key={col}
            className={`server-rack rack-${col}`}
            transform={`translate(${148 + col * 108} 0)`}
          >
            <rect x="0" y="62" width="82" height="178" rx="8" />
            <path d="M12 91h58M12 128h58M12 165h58M12 202h58" />
            <circle cx="18" cy="108" r="3" />
            <circle cx="18" cy="145" r="3" />
            <circle cx="18" cy="182" r="3" />
            <circle cx="18" cy="219" r="3" />
            <path d="M29 108h36M29 145h36M29 182h36M29 219h36" />
          </g>
        ))}
      </g>
    ),
    Robotics: (
      <g className="art-robot">
        <path d="M182 230h236M228 230v-31l48-34 53 10 35-45-20-35" />
        <circle cx="228" cy="199" r="17" />
        <circle cx="276" cy="165" r="15" />
        <circle cx="329" cy="175" r="14" />
        <circle cx="364" cy="130" r="13" />
        <path d="m344 102 3-31 19-16 15 6 7 20-15 17M369 102h40M396 102l14-17m-14 17 14 17" />
        <path d="M210 230v16m181-16v16" />
      </g>
    ),
    "Self-driving cars": (
      <g className="art-car">
        <path d="M142 76v168m316-168v168M181 77v168m238-168v168" />
        <path d="M300 75v42m0 28v42m0 28v43" />
        <path d="m214 190 18-37a18 18 0 0 1 16-10h95a18 18 0 0 1 16 10l18 37v38H214z" />
        <path d="m240 151 11 34h91l11-34M226 201h28m120 0h-28" />
        <circle cx="248" cy="229" r="15" />
        <circle cx="348" cy="229" r="15" />
        <path d="M202 135 165 112m233 23 37-23" />
      </g>
    ),
    "Deep learning": (
      <g className="art-deep">
        <path d="M170 78 275 106 384 82M170 78l105 76 109-72M170 78l105 128 109-124M170 154l105-48 109 36M170 154l105 28 109-40M170 230l105-48 109-40" />
        <path d="m170 78 0 76m0 76 0-76m105-48v104m109-124v124" />
        <g>
          {[78, 154, 230].map((y, i) => (
            <g key={y}>
              <circle cx="170" cy={y} r="11" />
              <circle cx="275" cy={106 + i * 38} r="11" />
              <circle cx="384" cy={82 + i * 29} r="11" />
            </g>
          ))}
        </g>
        <circle cx="472" cy="142" r="17" />
      </g>
    ),
  };
  const id =
    {
      "Artificial intelligence": "ai",
      "Ray tracing": "ray",
      DLSS: "dlss",
      CUDA: "cuda",
      "Data centers": "data",
      Robotics: "robot",
      "Self-driving cars": "car",
      "Deep learning": "deep",
    }[title] || "ai";
  return (
    <div className={`tech-illustration tech-art-${id}`} aria-hidden="true">
      <svg viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice">
        {art[title]}
      </svg>
      <span className="tech-art-scan" />
    </div>
  );
}
function PageHero({ image, eyebrow, title, copy }) {
  return (
    <div className="page-hero">
      <div
        className="page-hero-image"
        style={{ backgroundImage: `url(${image})` }}
      />
      <div className="page-hero-shade" />
      <div className="page-hero-content">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1>{title}</h1>
        <p>{copy}</p>
      </div>
    </div>
  );
}
function GPUsPage() {
  return (
    <PageMotion>
      <main className="inner-page">
        <PageHero
          image={gpus[0].image}
          eyebrow="03 — GEFORCE RTX"
          title={
            <>
              Play beyond
              <br />
              <em>limits.</em>
            </>
          }
          copy="GeForce RTX cards use NVIDIA chips to make games look more real and run more smoothly. They can also help with video and design work."
        />
        <section className="section gpu-section">
          <SectionHead
            eyebrow="CHOOSE YOUR GEFORCE"
            title={
              <>
                Find your <em>next GPU.</em>
              </>
            }
            copy="Explore the specs, architecture, and signature features behind each graphics card."
          />
          <div className="gpu-grid">
            {gpus.map((gpu, i) => (
              <GpuCard key={gpu.slug} gpu={gpu} index={i} />
            ))}
          </div>
          <p className="spec-note">
            NVIDIA reference specifications. Partner card configurations may
            vary. View NVIDIA’s{" "}
            <a
              href="https://www.nvidia.com/en-us/geforce/graphics-cards/compare/"
              target="_blank"
              rel="noreferrer"
            >
              official comparison
            </a>
            .
          </p>
        </section>
        <PageNext
          prev="/technology"
          prevLabel="Technology"
          next="/history"
          nextLabel="Our story"
        />
      </main>
    </PageMotion>
  );
}

function ProductPage() {
  const { slug } = useParams(),
    gpu = gpus.find((item) => item.slug === slug),
    navigate = useNavigate();
  useEffect(() => {
    if (!gpu) navigate("/graphics-cards", { replace: true });
  }, [gpu, navigate]);
  if (!gpu) return null;
  return (
    <PageMotion>
      <main className="product-page">
        <section className="product-hero">
          <div
            className="product-hero-image"
            style={{ backgroundImage: `url(${photos.gaming})` }}
          />
          <div className="product-hero-shade" />
          <div className="product-glow" />
          <div className="product-topline">
            <Link to="/graphics-cards">
              <ChevronLeft size={15} /> ALL GEFORCE RTX CARDS
            </Link>
            <span>0{gpus.indexOf(gpu) + 1} / 08</span>
          </div>
          <div className="product-copy">
            <Reveal>
              <Eyebrow>
                {gpu.label} · {gpu.arch.toUpperCase()} ARCHITECTURE
              </Eyebrow>
              <h1>
                {gpu.name.split(" ")[0]}
                <br />
                <em>{gpu.name.split(" ").slice(1).join(" ")}</em>
              </h1>
              <p>{gpu.description}</p>
              <a
                className="button-primary"
                href="https://www.nvidia.com/en-us/geforce/graphics-cards/"
                target="_blank"
                rel="noreferrer"
              >
                Explore on NVIDIA <ArrowUpRight size={16} />
              </a>
            </Reveal>
          </div>
          <motion.div
            className="product-art"
            initial={{
              opacity: 0,
              x: 120,
              rotateY: -360,
              rotate: -8,
              scale: 0.9,
            }}
            animate={{ opacity: 1, x: 0, rotateY: 0, rotate: 0, scale: 1 }}
            transition={{
              duration: 2.8,
              ease: [0.65, 0, 0.35, 1],
              delay: 0.15,
            }}
          >
            <img
              src={gpu.image}
              alt={`${gpu.name} Founders Edition`}
              fetchPriority="high"
            />
          </motion.div>
          <div className="product-scroll">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </div>
        </section>
        <section className="product-spec-band">
          <div className="section-index">TECHNICAL OVERVIEW</div>
          <div className="product-spec-grid">
            <Spec icon={Cpu} label="ARCHITECTURE" value={gpu.arch} />
            <Spec icon={MemoryStick} label="GPU MEMORY" value={gpu.memory} />
            <Spec
              icon={Gauge}
              label="CUDA CORES"
              value={gpu.cuda.replace(" CUDA cores", "")}
            />
            <Spec icon={Zap} label="TOTAL GRAPHICS POWER" value={gpu.power} />
          </div>
        </section>
        <section className="product-feature-section">
          <div className="product-feature-image">
            <img
              src={photos.gaming}
              alt="Immersive gaming environment"
              loading="lazy"
            />
            <div className="product-feature-scrim" />
          </div>
          <div className="product-feature-copy">
            <Eyebrow>MORE THAN RAW POWER</Eyebrow>
            <h2>
              See the future
              <br />
              in <em>real time.</em>
            </h2>
            <p>
              Ray tracing makes lights and shadows look more real. AI tools can
              help games run smoothly and look clear.
            </p>
            <div className="feature-points">
              <div>
                <ScanLine />
                <span>
                  <b>Ray tracing</b>
                  <small>Realistic light, shadows, and reflections</small>
                </span>
              </div>
              <div>
                <Sparkles />
                <span>
                  <b>{gpu.feature}</b>
                  <small>AI helps games run more smoothly</small>
                </span>
              </div>
              <div>
                <ShieldCheck />
                <span>
                  <b>NVIDIA Studio</b>
                  <small>Help creative programs run faster</small>
                </span>
              </div>
            </div>
          </div>
        </section>
        <section className="section related-section">
          <SectionHead
            eyebrow="KEEP EXPLORING"
            title={
              <>
                More GeForce <em>RTX.</em>
              </>
            }
            copy="Compare the family and find the card that fits your next build."
          />
          <div className="gpu-grid">
            {gpus
              .filter((g) => g.slug !== gpu.slug)
              .slice(0, 3)
              .map((g, i) => (
                <GpuCard key={g.slug} gpu={g} index={i} />
              ))}
          </div>
        </section>
      </main>
    </PageMotion>
  );
}
function Spec({ icon: Icon, label, value }) {
  return (
    <Reveal>
      <div className="product-spec">
        <Icon />
        <span>{label}</span>
        <b>{value}</b>
      </div>
    </Reveal>
  );
}

function HistoryPage() {
  return (
    <PageMotion>
      <main className="inner-page">
        <PageHero
          image={photos.board}
          eyebrow="04 — THE JOURNEY"
          title={
            <>
              Forward,
              <br />
              <em>always.</em>
            </>
          }
          copy="Three decades of ideas that changed what computers can do."
        />
        <section className="section timeline-section">
          <SectionHead
            eyebrow="THREE DECADES OF FIRSTS"
            title={
              <>
                The next chapter
                <br />
                is <em>being computed.</em>
              </>
            }
            copy="Each new NVIDIA product has helped computers do new things."
          />
          <div className="timeline">
            {timeline.map(([year, title, text], i) => (
              <Reveal key={year} delay={i * 0.04}>
                <article className="timeline-item">
                  <div className="timeline-dot" />
                  <span className="timeline-year">{year}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              </Reveal>
            ))}
          </div>
          <div className="timeline-note">
            <span>THE NEXT CHAPTER IS BEING COMPUTED</span>
            <span>∞</span>
          </div>
        </section>
        <PageNext
          prev="/graphics-cards"
          prevLabel="GeForce RTX"
          next="/games"
          nextLabel="Games"
        />
      </main>
    </PageMotion>
  );
}
function IndustriesPage() {
  return (
    <PageMotion>
      <main className="inner-page">
        <PageHero
          image={photos.ai}
          eyebrow="05 — BEYOND THE SCREEN"
          title={
            <>
              Built to move
              <br />
              <em>the world.</em>
            </>
          }
          copy="NVIDIA chips help people use computers to solve problems in many industries."
        />
        <section className="industries-section">
          <SectionHead
            eyebrow="COMPUTING IS EVERYWHERE"
            title={
              <>
                One platform.
                <br />
                <em>Many worlds.</em>
              </>
            }
            copy="NVIDIA technology is used in art, hospitals, cars, science, and many other areas."
          />
          <div className="industry-grid">
            {industries.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.04}>
                <article className={`industry-card industry-${i}`}>
                  <img src={item.image} alt="" loading="lazy" />
                  <div className="industry-scrim" />
                  <div className="industry-content">
                    <item.icon size={20} />
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                    <ArrowUpRight className="industry-arrow" size={17} />
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </section>
        <section className="gallery-section">
          <SectionHead
            eyebrow="A GLIMPSE AT WHAT’S POSSIBLE"
            title={
              <>
                Compute in <em>focus.</em>
              </>
            }
            copy="From computer chips to robots, NVIDIA technology is used in many ways."
          />
          <div className="gallery-grid">
            {galleries.map(([label, img], i) => (
              <Reveal key={label} delay={i * 0.05}>
                <div className={`gallery-item gallery-item-${i}`}>
                  <img src={img} alt={label} loading="lazy" />
                  <div className="gallery-hover">
                    <span>0{i + 1} / NVIDIA</span>
                    <strong>{label}</strong>
                    <ArrowUpRight size={18} />
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
        <PageNext
          prev="/history"
          prevLabel="Our story"
          next="/"
          nextLabel="Back home"
        />
      </main>
    </PageMotion>
  );
}
function GameVideoCard({ game, index }) {
  const [playing, setPlaying] = useState(false),
    [offline, setOffline] = useState(!navigator.onLine);
  const videoId = new URL(game.videoUrl).searchParams.get("v");
  useEffect(() => {
    const onOnline = () => setOffline(false),
      onOffline = () => setOffline(true);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);
  return (
    <Reveal delay={index * 0.08}>
      <article className="game-card">
        <div className="game-player">
          {playing && !offline ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1`}
              title={`${game.title} official trailer`}
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : offline ? (
            <div className="game-offline">
              <span className="game-offline-art">
                <span>{game.short}</span>
                <small>YOUTUBE TRAILER</small>
              </span>
              <div className="game-offline-message">
                <strong>Internet connection required</strong>
                <span>Connect to watch this trailer on YouTube.</span>
              </div>
            </div>
          ) : (
            <button
              className="game-play"
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Play ${game.title} online trailer`}
            >
              <img
                src={
                  game.thumbnail ||
                  `https://img.youtube.com/vi/${videoId}/maxresdefault.jpg`
                }
                alt={`${game.title} video thumbnail`}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.src = `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
                }}
              />
              <span className="game-video-scrim" />
              <span className="game-play-button">
                <Play size={22} fill="currentColor" />
              </span>
              <span className="game-video-label">
                WATCH TRAILER · ONLINE <ArrowUpRight size={13} />
              </span>
            </button>
          )}
        </div>
        <div className="game-info">
          <div className="game-meta">
            <span>{game.genre}</span>
            <span>{game.studio}</span>
            {game.update && (
              <span className="game-update-label">{game.update}</span>
            )}
          </div>
          <h3>{game.title}</h3>
          <p>{game.copy}</p>
        </div>
      </article>
    </Reveal>
  );
}
function GamesPage() {
  return (
    <PageMotion>
      <main className="inner-page">
        <PageHero
          image={photos.gaming}
          eyebrow="05 — GEFORCE GAMING"
          title={
            <>
              Step into
              <br />
              <em>the game.</em>
            </>
          }
          copy="Explore popular game worlds and watch their official trailers here."
        />
        <section className="section games-section">
          <SectionHead
            eyebrow="A WORLD OF PLAY"
            title={
              <>
                Big worlds.
                <br />
                <em>Beautiful detail.</em>
              </>
            }
            copy="Choose a trailer to play. NVIDIA graphics features can add realistic light and help supported games run smoothly."
          />
          <div className="games-grid">
            {games.map((game, index) => (
              <GameVideoCard key={game.videoUrl} game={game} index={index} />
            ))}
          </div>
        </section>
        <section className="game-endcap">
          <div className="game-endcap-glow" />
          <Reveal>
            <Eyebrow>GRAPHICS BUILT FOR THE MOMENT</Eyebrow>
            <h2>
              See every
              <br />
              <em>detail.</em>
            </h2>
            <p>
              Ray tracing adds lifelike light and reflections. DLSS uses AI to
              help supported games look sharp and run smoothly.
            </p>
            <Link className="button-primary" to="/graphics-cards">
              Explore GeForce RTX <ArrowRight size={16} />
            </Link>
          </Reveal>
        </section>
        <PageNext
          prev="/technology"
          prevLabel="Technology"
          next="/graphics-cards"
          nextLabel="Graphics cards"
        />
      </main>
    </PageMotion>
  );
}
function PageNext({ prev, prevLabel, next, nextLabel }) {
  return (
    <div className="page-next">
      <Link to={prev}>
        <ChevronLeft size={16} />
        <span>
          <small>PREVIOUS</small>
          {prevLabel}
        </span>
      </Link>
      <Link to={next}>
        <span>
          <small>NEXT</small>
          {nextLabel}
        </span>
        <ArrowRight size={16} />
      </Link>
    </div>
  );
}
function NotFound() {
  return (
    <PageMotion>
      <main className="not-found">
        <Eyebrow>404 — PAGE NOT FOUND</Eyebrow>
        <h1>
          Lost in
          <br />
          <em>the stack.</em>
        </h1>
        <Link className="button-primary" to="/">
          Return home <ArrowRight size={16} />
        </Link>
      </main>
    </PageMotion>
  );
}

function Site() {
  const [intro, setIntro] = useState(
    () => !sessionStorage.getItem("nvidia-intro-seen"),
  );
  const finishIntro = () => {
    sessionStorage.setItem("nvidia-intro-seen", "1");
    setIntro(false);
  };
  const location = useLocation();
  useEffect(() => {
    document.title = location.pathname.startsWith("/graphics-cards/")
      ? `${gpus.find((g) => location.pathname.endsWith(g.slug))?.name || "GeForce RTX"} — NVIDIA Experience`
      : "NVIDIA — The Future Is Computing";
  }, [location.pathname]);
  return (
    <>
      <AnimatePresence>
        {intro && <Intro onDone={finishIntro} />}
      </AnimatePresence>
      <Header />
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/technology" element={<TechnologyPage />} />
          <Route path="/graphics-cards" element={<GPUsPage />} />
          <Route path="/graphics-cards/:slug" element={<ProductPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/games" element={<GamesPage />} />
          <Route
            path="/industries"
            element={<Navigate to="/games" replace />}
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <Site />
    </BrowserRouter>
  );
}
