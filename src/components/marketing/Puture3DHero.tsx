import { useRef, useState, useEffect } from "react";
import { motion, useSpring, useMotionValue } from "framer-motion";
import {
  ShoppingBag,
  Smartphone,
  Bot,
  MessageSquare,
  BarChart3,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface OrbitCard {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  tagline: string;
  badge: string;
  icon: typeof ShoppingBag;
  gradient: string;
  glowColor: string;
  techSpecs: string[];
}

const ORBIT_CARDS: OrbitCard[] = [
  {
    id: "ecom",
    num: "01",
    title: "E-Commerce Stores",
    subtitle: "Custom Next.js & Headless D2C",
    tagline: "Lightning-fast storefronts with 1-click UPI & automated courier sync.",
    badge: "HIGH-CONVERTING",
    icon: ShoppingBag,
    gradient: "from-blue-600 via-cyan-500 to-teal-400",
    glowColor: "rgba(59, 130, 246, 0.5)",
    techSpecs: ["1-Tap UPI", "Fast Checkout", "Live Tracking"],
  },
  {
    id: "apps",
    num: "02",
    title: "Mobile Applications",
    subtitle: "Native iOS & Android Apps",
    tagline: "Engage loyal shoppers with push alerts, Face ID, and Google Play & App Store presence.",
    badge: "NATIVE CORE",
    icon: Smartphone,
    gradient: "from-teal-500 via-emerald-400 to-cyan-400",
    glowColor: "rgba(13, 148, 136, 0.55)",
    techSpecs: ["iOS & Android", "Push Alerts", "Instant UPI"],
  },
  {
    id: "instaflow",
    num: "03",
    title: "InstaFlow AI",
    subtitle: "Meta Verified DM Automation",
    tagline: "Replies to Reel comments in 2s with direct product links. 0% ban risk.",
    badge: "OFFICIAL META PARTNER",
    icon: Bot,
    gradient: "from-emerald-500 via-teal-500 to-cyan-500",
    glowColor: "rgba(16, 185, 129, 0.55)",
    techSpecs: ["2s Auto-DM", "Reel Comments", "WhatsApp Sync"],
  },
  {
    id: "whatsapp",
    num: "04",
    title: "WhatsApp Hub",
    subtitle: "Conversational Commerce",
    tagline: "Send automated order updates, abandon cart recoveries, and live catalog sync.",
    badge: "INSTANT CONVERSIONS",
    icon: MessageSquare,
    gradient: "from-emerald-600 via-green-500 to-teal-500",
    glowColor: "rgba(37, 211, 102, 0.5)",
    techSpecs: ["Catalog Sync", "Direct Routing", "Auto Broadcast"],
  },
  {
    id: "analytics",
    num: "05",
    title: "Analytics Engine",
    subtitle: "Live Delivery & Sales Funnels",
    tagline: "Real-time dispatch status, customer heatmaps, and automatic courier integration.",
    badge: "REAL-TIME DATA",
    icon: BarChart3,
    gradient: "from-cyan-500 via-blue-600 to-indigo-600",
    glowColor: "rgba(6, 182, 212, 0.5)",
    techSpecs: ["Live Dashboard", "Pincode Engine", "Revenue Stats"],
  },
  {
    id: "cloud",
    num: "06",
    title: "Enterprise Core",
    subtitle: "100% Code Ownership",
    tagline: "Your databases, source code, and cloud servers are 100% owned by your company.",
    badge: "ZERO VENDOR LOCK-IN",
    icon: ShieldCheck,
    gradient: "from-teal-600 via-cyan-600 to-blue-700",
    glowColor: "rgba(20, 184, 166, 0.5)",
    techSpecs: ["Full Ownership", "Custom IP", "99.9% Uptime"],
  },
];

export function Puture3DHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({
    width: 1400,
    height: 800,
    isMobile: false,
  });
  const [activeCardIndex, setActiveCardIndex] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Measure window for responsive 3D orbit radii and safe mobile positioning
  useEffect(() => {
    if (!mounted) return;
    const updateSize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setDimensions({
        width: w,
        height: h,
        isMobile: w < 1024, // Tablets & phones use dedicated separated layout
      });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [mounted]);

  // Track scroll progress through this pinned section
  const progressMotion = useMotionValue(0);
  const smoothProgress = useSpring(progressMotion, {
    stiffness: 85,
    damping: 25,
    restDelta: 0.001,
  });

  useEffect(() => {
    if (!mounted) return;
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const totalDist = containerRef.current.offsetHeight - window.innerHeight;
      if (totalDist <= 0) return;
      const current = -rect.top;
      const p = Math.max(0, Math.min(1, current / totalDist));
      progressMotion.set(p);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [mounted, progressMotion]);

  // Mouse interactive tilt (desktop only)
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      setMousePos({ x, y });
    };
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // State to hold animated rotation angle
  const [rotationAngle, setRotationAngle] = useState(0);

  useEffect(() => {
    const unsubscribe = smoothProgress.on("change", (latest) => {
      // Rotate cards around full circle + extra (2.5 turns over total scroll)
      const angle = latest * Math.PI * 2.5;
      setRotationAngle(angle);

      // Calculate which card is currently closest to the front
      const total = ORBIT_CARDS.length;
      let closestIdx = 0;
      let maxZ = -Infinity;

      for (let i = 0; i < total; i++) {
        const baseAngle = (i / total) * 2 * Math.PI;
        const currentCardAngle = baseAngle + angle;
        const z = Math.cos(currentCardAngle);
        if (z > maxZ) {
          maxZ = z;
          closestIdx = i;
        }
      }
      setActiveCardIndex(closestIdx);
    });

    return () => unsubscribe();
  }, [smoothProgress]);

  // Precise navigation to any card by smooth scrolling
  const scrollToCard = (targetIndex: number) => {
    if (!containerRef.current) return;
    const total = ORBIT_CARDS.length;
    const currentProgress = progressMotion.get();
    const cycle = 1 / 1.25; // one full 360 revolution of cards
    const baseP = ((total - targetIndex) % total) / (total * 1.25);

    // Pick closest cycle occurrence to avoid long unnecessary scrolls
    const candidates = [baseP, baseP + cycle].filter((p) => p >= 0 && p <= 1);
    let bestP = candidates[0];
    let minDiff = Infinity;
    for (const c of candidates) {
      const diff = Math.abs(c - currentProgress);
      if (diff < minDiff) {
        minDiff = diff;
        bestP = c;
      }
    }

    const rect = containerRef.current.getBoundingClientRect();
    const scrollTop = window.scrollY + rect.top;
    const totalDist = containerRef.current.offsetHeight - window.innerHeight;
    const targetScrollY = scrollTop + bestP * totalDist;
    window.scrollTo({ top: targetScrollY, behavior: "smooth" });
  };

  // Responsive radii for the 3D orbit
  // On mobile: compact radius so cards never clip screen edges
  const radiusX = dimensions.isMobile
    ? Math.min(130, Math.round(dimensions.width * 0.32))
    : Math.min(420, Math.round(dimensions.width * 0.28));
  const radiusZ = dimensions.isMobile ? 115 : 260;

  // On desktop: shifted to the right so left editorial copy is 100% unobstructed
  // On mobile: centered horizontally
  const orbitCenterX = dimensions.isMobile
    ? 0
    : Math.min(260, Math.round(dimensions.width * 0.18));

  // On mobile: shifted downward into the lower viewport portion so it NEVER collides with the headline & CTAs!
  const orbitCenterY = dimensions.isMobile
    ? Math.min(145, Math.max(90, Math.round(dimensions.height * 0.16)))
    : 0;

  if (!mounted) {
    return (
      <div id="hero" className="relative w-full h-[220vh] sm:h-[300vh] lg:h-[320vh] -mt-16 bg-[#030712] text-white">
        <div className="sticky top-0 h-screen w-full flex items-center justify-center">
          <div className="w-8 h-8 rounded-full border-2 border-teal-500 border-t-transparent animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      id="hero"
      className="relative w-full h-[220vh] sm:h-[300vh] lg:h-[320vh] -mt-16 bg-[#030712] text-white select-none scroll-mt-0"
    >
      {/* ── STICKY VIEWPORT (PINNED WHILE SCROLLING) ────────────────────────── */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between pt-20 sm:pt-24 pb-4 sm:pb-8 px-4 sm:px-8 lg:px-12">
        {/* Background Ambient Spotlights */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[#030712]" />

          {/* Glowing Center Spotlight */}
          <div
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] sm:w-[750px] h-[400px] sm:h-[550px] rounded-full blur-[110px] sm:blur-[140px] opacity-40 pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(13,148,136,0.65) 0%, rgba(37,99,235,0.4) 50%, transparent 70%)",
            }}
          />

          {/* Right Electric Blue Spotlight */}
          <div
            className="absolute top-1/4 right-0 w-[380px] sm:w-[550px] h-[380px] sm:h-[550px] rounded-full blur-[110px] sm:blur-[150px] opacity-30 pointer-events-none"
            style={{
              background: "radial-gradient(circle, rgba(59,130,246,0.5) 0%, transparent 70%)",
            }}
          />
        </div>

        {/* ── PUTURE 3D PERSPECTIVE GRID FLOOR ──────────────────────────────── */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ perspective: dimensions.isMobile ? "900px" : "1200px" }}
        >
          <motion.div
            className="relative w-[900px] sm:w-[1200px] lg:w-[1400px] h-[750px] sm:h-[900px] lg:h-[1000px] rounded-3xl"
            style={{
              rotateX: dimensions.isMobile ? 54 : 58,
              rotateZ: dimensions.isMobile ? -14 : -18,
              scale: dimensions.isMobile ? 0.72 : 1,
              y: dimensions.isMobile ? 85 : 0,
              transformStyle: "preserve-3d",
              backgroundImage: `
                linear-gradient(to right, rgba(20, 184, 166, 0.22) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(59, 130, 246, 0.22) 1px, transparent 1px)
              `,
              backgroundSize: dimensions.isMobile ? "50px 50px" : "68px 68px",
              boxShadow: "0 0 140px rgba(13, 148, 136, 0.18) inset",
            }}
            animate={{
              rotateY: mousePos.x * 3.5,
            }}
            transition={{ type: "spring", stiffness: 35, damping: 20 }}
          >
            {/* Glowing Cross Markers (+) */}
            {[
              { t: "20%", l: "25%" },
              { t: "20%", l: "75%" },
              { t: "50%", l: "25%" },
              { t: "50%", l: "75%" },
              { t: "80%", l: "25%" },
              { t: "80%", l: "75%" },
            ].map((cross, idx) => (
              <span
                key={idx}
                className="absolute text-teal-300/60 text-xs sm:text-sm font-mono font-bold -translate-x-1/2 -translate-y-1/2 select-none"
                style={{ top: cross.t, left: cross.l }}
              >
                +
              </span>
            ))}
          </motion.div>
        </div>

        {/* ── 3D REVOLVING ORBIT CAROUSEL STAGE ─────────────────────────────── */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ perspective: dimensions.isMobile ? "1000px" : "1400px" }}
        >
          <div
            className="relative w-full h-full flex items-center justify-center pointer-events-auto"
            style={{
              transformStyle: "preserve-3d",
              transform: `translate3d(${orbitCenterX}px, ${orbitCenterY}px, 0px)`,
            }}
          >
            {ORBIT_CARDS.map((card, i) => {
              const Icon = card.icon;
              const total = ORBIT_CARDS.length;
              const baseAngle = (i / total) * 2 * Math.PI;

              // Total angle for this card = base angle + scroll rotation
              const currentAngle = baseAngle + rotationAngle + mousePos.x * 0.1;

              // 3D Elliptical Orbit Position
              const x = Math.round(Math.sin(currentAngle) * radiusX * 100) / 100;
              const z = Math.round(Math.cos(currentAngle) * radiusZ * 100) / 100;
              const y = Math.round(Math.sin(currentAngle * 2) * (dimensions.isMobile ? 12 : 18) * 100) / 100;

              // Depth calculation (from -radiusZ to +radiusZ)
              const depthNorm = Math.max(0, Math.min(1, (z + radiusZ) / (2 * radiusZ)));
              const scale = dimensions.isMobile
                ? Math.round((0.74 + 0.34 * depthNorm) * 1000) / 1000
                : Math.round((0.68 + 0.44 * depthNorm) * 1000) / 1000;

              // On mobile: smoothly fade out cards in the back so they NEVER overlap the front card
              const opacity = dimensions.isMobile
                ? depthNorm < 0.38
                  ? 0
                  : Math.round((0.15 + 0.85 * Math.pow(depthNorm, 1.5)) * 1000) / 1000
                : Math.round((0.28 + 0.72 * Math.pow(depthNorm, 1.3)) * 1000) / 1000;

              const zIndex = Math.round(depthNorm * 100);

              // Facing angle: card turns smoothly towards camera
              const cardRotateY = Math.round(((-currentAngle * 180) / Math.PI) * 10) / 10;
              const isFront = activeCardIndex === i && depthNorm > 0.72;

              return (
                <motion.div
                  key={card.id}
                  onClick={() => scrollToCard(i)}
                  className="absolute cursor-pointer select-none transition-shadow"
                  style={{
                    transform: `translate3d(${x}px, ${y}px, ${z}px) rotateY(${cardRotateY}deg) scale(${scale})`,
                    opacity,
                    zIndex,
                    transformStyle: "preserve-3d",
                    pointerEvents: opacity === 0 ? "none" : "auto",
                  }}
                  whileHover={{
                    scale: scale * 1.06,
                    transition: { duration: 0.2 },
                  }}
                >
                  {/* Glossy 3D Beveled Acrylic Card */}
                  <div
                    className={`relative w-[215px] xs:w-[235px] sm:w-[270px] lg:w-[300px] p-4 sm:p-6 rounded-2xl sm:rounded-3xl backdrop-blur-2xl transition-all duration-300 ${
                      isFront
                        ? "bg-slate-900/95 border-2 border-teal-400 shadow-[0_0_40px_rgba(13,148,136,0.6),0_20px_50px_rgba(0,0,0,0.85)]"
                        : "bg-slate-950/85 border border-slate-700/80 shadow-[0_15px_35px_rgba(0,0,0,0.7)]"
                    }`}
                    style={{
                      backgroundImage: isFront
                        ? "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(13,148,136,0.22) 40%, rgba(15,23,42,0.96) 100%)"
                        : "linear-gradient(135deg, rgba(255,255,255,0.06) 0%, rgba(15,23,42,0.9) 100%)",
                    }}
                  >
                    {/* Top Specular Glare Line */}
                    <div className="absolute top-0 left-4 sm:left-6 right-4 sm:right-6 h-[1.5px] bg-gradient-to-r from-transparent via-white/60 to-transparent pointer-events-none" />

                    {/* Card Header: Icon & Badge */}
                    <div className="flex items-center justify-between mb-3 sm:mb-4">
                      <div
                        className={`w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl flex items-center justify-center p-2 text-white shadow-lg bg-gradient-to-tr ${card.gradient}`}
                        style={{ boxShadow: `0 8px 25px ${card.glowColor}` }}
                      >
                        <Icon className="w-4 h-4 sm:w-6 sm:h-6" />
                      </div>
                      <span
                        className={`text-[9px] sm:text-[10px] font-mono font-bold tracking-wider px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full border ${
                          isFront
                            ? "bg-teal-500/20 text-teal-300 border-teal-400/40"
                            : "bg-slate-800/80 text-slate-400 border-slate-700"
                        }`}
                      >
                        {card.badge}
                      </span>
                    </div>

                    {/* Card Title & Subtitle */}
                    <h3 className="text-base sm:text-xl font-extrabold text-white tracking-tight leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-semibold text-teal-300 mt-0.5 sm:mt-1">
                      {card.subtitle}
                    </p>

                    {/* Descriptive Tagline */}
                    <p className="text-[11px] sm:text-xs text-slate-300/90 leading-relaxed mt-2 sm:mt-2.5 line-clamp-2">
                      {card.tagline}
                    </p>

                    {/* Tech Specs Micro Pills */}
                    <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-slate-800/90 flex flex-wrap gap-1 sm:gap-1.5">
                      {card.techSpecs.map((spec) => (
                        <span
                          key={spec}
                          className="text-[9px] sm:text-[10px] font-mono px-1.5 sm:px-2 py-0.5 rounded-md bg-slate-900/90 text-slate-300 border border-slate-800"
                        >
                          {spec}
                        </span>
                      ))}
                    </div>

                    {/* Active Card Indicator */}
                    {isFront && (
                      <div className="mt-2.5 sm:mt-3 flex items-center justify-between text-[10px] sm:text-[11px] font-semibold text-teal-400">
                        <span className="flex items-center gap-1.5 animate-pulse">
                          <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-teal-400" />
                          <span>Active 3D Focus</span>
                        </span>
                        <span className="text-xs font-mono font-bold text-teal-300">
                          {card.num} / 06
                        </span>
                      </div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* ── TOP / HEADLINE OVERLAY (Zero Overlap on Mobile) ───────────────── */}
        <div className="relative z-20 max-w-7xl mx-auto w-full grid lg:grid-cols-12 gap-6 lg:gap-8 items-start pointer-events-none">
          {/* Left / Top: Main Editorial Headline & CTAs */}
          <div className="lg:col-span-6 pointer-events-auto max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/90 border border-teal-500/30 text-teal-300 text-[11px] sm:text-xs font-semibold mb-2.5 sm:mb-3.5 backdrop-blur-md">
              <Sparkles className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span>SmartSeyali Technology Studio</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
              Experiences,{" "}
              <br className="hidden xs:inline sm:inline" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-300 to-blue-500">
                engineered.
              </span>
            </h1>

            <p className="mt-2 sm:mt-3 text-xs sm:text-sm md:text-base text-slate-300 max-w-md leading-relaxed">
              We build high-performance <strong className="text-white">E-Commerce Stores</strong>,{" "}
              <strong className="text-teal-300">Mobile Apps</strong>, and{" "}
              <strong className="text-emerald-300">Meta-Verified Automations</strong> for ambitious brands.
            </p>

            {/* Direct Action Buttons — integrated right below subtitle */}
            <div className="mt-3.5 sm:mt-5 flex flex-wrap items-center gap-2.5">
              <Button
                asChild
                size="sm"
                className="bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold text-xs rounded-xl shadow-md gap-1.5 h-9 sm:h-10 px-3.5 sm:px-4"
              >
                <a
                  href="https://wa.me/919047736612?text=Hello%20SmartSeyali!%20I%20would%20like%20to%20discuss%20a%20project%20for%20my%20business."
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </Button>

              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-slate-700 hover:border-slate-500 text-slate-200 hover:bg-slate-800 bg-slate-900/80 text-xs font-semibold rounded-xl h-9 sm:h-10 px-3.5 sm:px-4"
              >
                <a href="#services">
                  <span>Explore Services</span>
                  <ArrowRight className="w-3.5 h-3.5 ml-1" />
                </a>
              </Button>
            </div>
          </div>

          {/* Desktop Right Column: Clean ambient hint badge */}
          <div className="hidden lg:flex lg:col-span-6 flex-col items-end justify-start pointer-events-auto">
            <div className="bg-slate-950/70 border border-slate-800/80 backdrop-blur-xl rounded-2xl p-4 shadow-2xl max-w-xs w-full text-right">
              <div className="flex items-center justify-end gap-1.5 text-xs font-semibold text-teal-400 mb-1">
                <Sparkles className="w-3.5 h-3.5" />
                <span>3D Interactive Stage</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-snug">
                Scroll to revolve through our 6 core engineering engines.
              </p>
            </div>
          </div>
        </div>

        {/* ── BOTTOM HUD BAR (Card Selector & Scroll Prompt) ───────────────── */}
        <div className="relative z-20 max-w-7xl mx-auto w-full flex items-center justify-between pointer-events-none mt-auto pt-2">
          {/* Left: Interactive Card Selector Pills/Dots */}
          <div className="flex items-center gap-1 sm:gap-1.5 bg-slate-950/85 backdrop-blur-md border border-slate-800/90 p-1 sm:p-1.5 rounded-full pointer-events-auto shadow-lg">
            {ORBIT_CARDS.map((c, idx) => {
              const isActive = activeCardIndex === idx;
              return (
                <button
                  key={c.id}
                  onClick={() => scrollToCard(idx)}
                  aria-label={`Show ${c.title}`}
                  className={`transition-all duration-300 rounded-full flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 sm:px-2.5 sm:py-1 ${
                    isActive
                      ? "bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/30 scale-105"
                      : "text-slate-400 hover:text-white hover:bg-slate-900"
                  }`}
                >
                  <span>{c.num}</span>
                  <span className={`${isActive ? "inline" : "hidden md:inline"} text-[10px]`}>
                    {c.title.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Scroll Animation Prompt */}
          <div className="flex items-center gap-2 text-slate-400 text-[10px] sm:text-xs font-mono tracking-widest uppercase bg-slate-950/80 backdrop-blur-md border border-slate-800 px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full pointer-events-auto">
            <span className="hidden sm:inline">SCROLL TO ROTATE</span>
            <div className="w-4 h-6 sm:w-5 sm:h-7 rounded-full border border-slate-600 flex items-start justify-center p-0.5 sm:p-1">
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
                className="w-1 h-1 sm:w-1 sm:h-1.5 bg-teal-400 rounded-full"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
