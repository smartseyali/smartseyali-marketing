import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Compass, ChevronUp, Layers, Sparkles, ArrowRight } from "lucide-react";
import { useLenis } from "./SmoothScrollProvider";

interface Chapter {
  id: string;
  num: string;
  title: string;
  href: string;
}

const CHAPTERS: Chapter[] = [
  { id: "hero", num: "00", title: "WELCOME", href: "#hero" },
  { id: "clients", num: "01", title: "CLIENT PORTFOLIO", href: "#clients" },
  { id: "services", num: "02", title: "CORE SERVICES", href: "#services" },
  { id: "instaflow", num: "03", title: "INSTAFLOW LAB", href: "#instaflow" },
  { id: "contact", num: "04", title: "START A PROJECT", href: "#contact" },
];

export function ScrollChapterTracker() {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollY / docHeight) * 100)) : 0;
      setScrollProgress(progress);

      // Determine active section
      const sectionElements = CHAPTERS.map((ch) => ({
        chapter: ch,
        el: document.querySelector(ch.href),
      }));

      for (let i = sectionElements.length - 1; i >= 0; i--) {
        const item = sectionElements[i];
        if (item.el) {
          const rect = item.el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.45) {
            setActiveChapterIndex(i);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const currentChapter = CHAPTERS[activeChapterIndex] || CHAPTERS[0];

  const handleJump = (href: string) => {
    setIsOpen(false);
    if (lenis) {
      const target = document.querySelector(href);
      if (target) {
        lenis.scrollTo(target, { offset: -80, duration: 1.4 });
      }
    } else {
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      {/* ── Top Scroll Progress Bar (Puture Accent Gradient) ──────────────── */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-[9999] pointer-events-none bg-transparent">
        <motion.div
          className="h-full bg-gradient-to-r from-blue-600 via-teal-500 to-emerald-500 shadow-sm shadow-teal-500/30"
          style={{ width: `${scrollProgress}%` }}
          transition={{ ease: "easeOut", duration: 0.1 }}
        />
      </div>

      {/* ── Puture-Style Floating Chapter Widget (Bottom Left, Tablet/Desktop) ────────────── */}
      <div className="hidden md:block fixed bottom-6 left-6 z-50 select-none">
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="mb-2 bg-slate-950/95 backdrop-blur-xl border border-slate-800 rounded-2xl p-3 shadow-2xl shadow-black/40 text-white min-w-[260px]"
            >
              <div className="text-[10px] font-mono tracking-widest text-slate-400 uppercase px-3 py-1.5 flex items-center justify-between border-b border-slate-800/80 mb-1">
                <span>CHAPTER INDEX</span>
                <span className="text-teal-400 font-semibold">{Math.round(scrollProgress)}%</span>
              </div>
              <div className="space-y-1">
                {CHAPTERS.map((ch, idx) => {
                  const isActive = idx === activeChapterIndex;
                  return (
                    <button
                      key={ch.id}
                      onClick={() => handleJump(ch.href)}
                      className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between transition-all group ${
                        isActive
                          ? "bg-teal-500/15 text-teal-300 font-semibold border border-teal-500/30"
                          : "text-slate-400 hover:text-white hover:bg-slate-900"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className={`font-mono text-[11px] ${isActive ? "text-teal-400" : "text-slate-500"}`}>
                          {ch.num}
                        </span>
                        <span>{ch.title}</span>
                      </div>
                      <ArrowRight className={`w-3.5 h-3.5 transition-transform ${isActive ? "text-teal-400 translate-x-0.5" : "text-slate-600 opacity-0 group-hover:opacity-100"}`} />
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Puture-style Capsule Button */}
        <motion.button
          onClick={() => setIsOpen(!isOpen)}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="group flex items-center bg-slate-950/90 hover:bg-slate-900 backdrop-blur-xl border border-slate-800 hover:border-slate-700 text-white rounded-xl px-3.5 py-2 shadow-xl shadow-black/20 transition-all gap-3"
          aria-label="Toggle Chapter Navigation"
        >
          {/* Chapter Number Badge */}
          <div className="flex items-center justify-center bg-teal-500 text-slate-950 font-mono font-bold text-xs px-2 py-1 rounded-md tracking-wider">
            {currentChapter.num}
          </div>

          {/* Chapter Title & Label */}
          <div className="text-left flex flex-col justify-center">
            <span className="text-[9px] font-mono tracking-widest text-slate-400 leading-none uppercase">
              CHAPTER
            </span>
            <span className="text-xs font-semibold tracking-wide text-slate-100 group-hover:text-teal-300 transition-colors leading-tight">
              {currentChapter.title}
            </span>
          </div>

          {/* Micro Progress Bar inside button */}
          <div className="hidden sm:flex flex-col items-center justify-center pl-2 border-l border-slate-800">
            <div className="w-10 h-1 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full transition-all duration-150"
                style={{ width: `${scrollProgress}%` }}
              />
            </div>
          </div>
        </motion.button>
      </div>
    </>
  );
}
