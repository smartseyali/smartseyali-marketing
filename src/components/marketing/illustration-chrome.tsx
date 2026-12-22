import { type PointerEvent, type ReactNode, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { CheckCheck, Instagram, MessageCircle, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Shared pieces between HeroIllustration and ModuleIllustration — the two
 * "app window" mockups need the same traffic-light dots, pulsing status
 * pill, and floating-badge entrance/bounce, and having each define its own
 * copy is how they drifted (different dot shades) within the same diff.
 *
 * The bounce/pulse loops here are `repeat: Infinity`, so they honor
 * prefers-reduced-motion — the one-shot entrance fades elsewhere in these
 * illustrations don't need the same guard.
 */

export function TrafficLights() {
  return (
    <div className="flex gap-1.5">
      <span className="w-2.5 h-2.5 rounded-full bg-red-400" />
      <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
      <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
    </div>
  );
}

const PULSE_TONES = {
  emerald: { text: "text-emerald-700 bg-emerald-50", dot: "bg-emerald-500" },
  amber: { text: "text-amber-700 bg-amber-50", dot: "bg-amber-500" },
} as const;

export function PulseStatus({ label, tone }: { label: string; tone: keyof typeof PULSE_TONES }) {
  const reduceMotion = useReducedMotion();
  const { text, dot } = PULSE_TONES[tone];
  return (
    <span className={cn("inline-flex items-center gap-1.5 text-[11px] font-semibold rounded-full px-2 py-0.5", text)}>
      <motion.span
        animate={reduceMotion ? undefined : { opacity: [1, 0.3, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
        className={cn("w-1.5 h-1.5 rounded-full", dot)}
      />
      {label}
    </span>
  );
}

/**
 * Wraps a floating badge: one-shot fade/scale entrance (staggered by
 * `delay`), then a continuous vertical bob — skipped when the visitor has
 * prefers-reduced-motion set, so nothing bounces forever for them.
 */
export function FloatingBadge({
  children,
  pos,
  delay,
  duration = 3.6,
}: {
  children: ReactNode;
  pos: string;
  delay: number;
  duration?: number;
}) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.5 + delay * 0.3, duration: 0.5 }}
      className={cn("absolute z-20", pos)}
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -10, 0] }}
        transition={{ duration, repeat: Infinity, ease: "easeInOut", delay }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/**
 * A glossy "3D render" sphere done entirely in CSS: an off-center radial
 * gradient reads as a light source, and the inset shadow/highlight pair
 * reads as curvature — the standard trick for faking the rounded, lit look
 * of a 3D-rendered object without an actual render or image asset.
 */
const ORB_TONES = {
  blue: "radial-gradient(circle at 32% 26%, #bfdbfe, #3b82f6 55%, #1e3a8a 100%)",
  emerald: "radial-gradient(circle at 32% 26%, #a7f3d0, #10b981 55%, #064e3b 100%)",
  violet: "radial-gradient(circle at 32% 26%, #ddd6fe, #8b5cf6 55%, #4c1d95 100%)",
  amber: "radial-gradient(circle at 32% 26%, #fde68a, #f59e0b 55%, #78350f 100%)",
} as const;

export const GLOSSY_SHADOW =
  "inset -3px -5px 9px rgba(0,0,0,0.35), inset 3px 4px 7px rgba(255,255,255,0.4), 0 10px 20px -6px rgba(0,0,0,0.4)";

export function Orb3D({
  tone,
  size = 48,
  children,
}: {
  tone: keyof typeof ORB_TONES;
  size?: number;
  children?: ReactNode;
}) {
  return (
    <div
      className="rounded-full flex items-center justify-center text-white shrink-0"
      style={{ width: size, height: size, backgroundImage: ORB_TONES[tone], boxShadow: GLOSSY_SHADOW }}
    >
      {children}
    </div>
  );
}

/**
 * Pointer-driven 3D tilt: the wrapped card rotates toward the cursor within
 * a CSS perspective, the way a physical object would catch light as you
 * move around it. Springs damp the motion so it settles rather than
 * snapping, and skips entirely under prefers-reduced-motion — a parallax
 * tilt is exactly the kind of motion that setting asks sites to avoid.
 */
export function Tilt3D({ children, className }: { children: ReactNode; className?: string }) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 150, damping: 20 });

  function handlePointerMove(e: PointerEvent<HTMLDivElement>) {
    if (reduceMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    rotateY.set(px * 16);
    rotateX.set(py * -16);
  }

  function handlePointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={className}
      style={{ perspective: 1000 }}
    >
      <motion.div style={reduceMotion ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}>
        {children}
      </motion.div>
    </div>
  );
}

/**
 * A real photo, styled to sit inside the same "app window" visual system as
 * the rest of this file: pointer-tilt, a floating stat chip, and a
 * tone-matched ambient glow that ties otherwise-unrelated stock photos into
 * one palette without tinting the photo itself (a flat color wash over a
 * photo reads as illustrated, which fights the point of using real photos).
 * Shared by StorySection (home), ModuleStoryBand (product pages), and the
 * pricing page — one definition, so the treatment can't drift between them.
 */
export function StoryPhotoCard({
  image,
  alt,
  glow,
  badge,
  badgePos = "-bottom-5 -right-4 lg:-right-8",
}: {
  image: string;
  alt: string;
  glow: string; // tailwind bg-color class, e.g. "bg-amber-400/30"
  badge?: { icon: LucideIcon; label: string; tone: keyof typeof ORB_TONES };
  badgePos?: string;
}) {
  return (
    <div className="relative">
      <div className={cn("absolute -inset-6 rounded-[2.5rem] blur-3xl -z-10", glow)} />

      <Tilt3D className="relative">
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-black/20 border border-black/5">
          <img src={image} alt={alt} className="absolute inset-0 w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
          <div className="absolute inset-0 ring-1 ring-inset ring-white/10 rounded-3xl" />
        </div>
      </Tilt3D>

      {badge && (
        <FloatingBadge pos={badgePos} delay={0.4}>
          <div className="flex items-center gap-2.5 bg-white rounded-full shadow-xl shadow-black/10 border border-gray-100 pl-2 pr-4 py-2">
            <Orb3D tone={badge.tone} size={32}>
              <badge.icon className="w-3.5 h-3.5" strokeWidth={2.25} />
            </Orb3D>
            <span className="text-xs font-semibold text-gray-800 whitespace-nowrap">{badge.label}</span>
          </div>
        </FloatingBadge>
      )}
    </div>
  );
}

/**
 * A phone-frame chat mockup themed for WhatsApp or Instagram DMs — the
 * signature visual of every WhatsApp-API / IG-automation landing page
 * (Wati, AiSensy, SleekFlow all lead with one). The sample conversation is
 * decorative chrome, the same category as HeroIllustration's activity-feed
 * lines — illustrative, not a product claim, so it doesn't need to come
 * from the DB. Product facts (name, features, pricing) stay DB-driven
 * wherever this is placed next to them.
 */
type ChatTheme = "whatsapp" | "instagram";

const CHAT_THEMES: Record<
  ChatTheme,
  {
    header: string;
    icon: LucideIcon;
    name: string;
    bubbleOut: string;
    messages: { from: "them" | "us"; text: string }[];
  }
> = {
  whatsapp: {
    // #25D366 is WhatsApp's action-button green, but white header text on
    // it only reaches 1.98:1 — this darker shade keeps it unmistakably
    // "WhatsApp green" while clearing WCAG AA (5.45:1) for the white text.
    header: "bg-[#0C7A38]",
    icon: MessageCircle,
    name: "WhatsApp Business",
    bubbleOut: "bg-[#DCF8C6] text-gray-800",
    messages: [
      { from: "them", text: "Hi! Is this available in blue?" },
      { from: "us", text: "Yes, ready to ship today 📦" },
      { from: "them", text: "Great, I'll take it!" },
    ],
  },
  instagram: {
    // The literal Instagram brand gradient reads great, but white header
    // text on its orange stop only reaches 2.54:1. Darkened to keep the
    // orange→pink→purple identity while every stop clears WCAG AA (5.27:1+).
    header: "bg-gradient-to-r from-[#B34D0A] via-[#A61E62] to-[#6B2B92]",
    icon: Instagram,
    name: "Instagram DMs",
    // Same reasoning as the header: #DD2A7B under white text measures 4.48:1,
    // just under the 4.5:1 floor. One shade darker clears it with margin.
    bubbleOut: "bg-gradient-to-br from-[#A61E62] to-[#6B2B92] text-white",
    messages: [
      { from: "them", text: "Loved this post 😍" },
      { from: "us", text: "Thank you! DM us for pricing" },
      { from: "them", text: "Just sent!" },
    ],
  },
};

export function ChatMockup({ theme, className }: { theme: ChatTheme; className?: string }) {
  const reduceMotion = useReducedMotion();
  const cfg = CHAT_THEMES[theme];
  const Icon = cfg.icon;

  return (
    <div className={cn("relative mx-auto w-[280px]", className)}>
      <Tilt3D>
        <div className="rounded-[2.5rem] border-[6px] border-gray-900 bg-gray-900 shadow-2xl shadow-black/30 overflow-hidden">
          <div className={cn("flex items-center gap-2.5 px-4 py-3", cfg.header)}>
            <div className="w-8 h-8 rounded-full bg-white/25 flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4 text-white" />
            </div>
            <div className="min-w-0">
              <div className="text-white text-xs font-semibold truncate">{cfg.name}</div>
              {/* Solid white, not white/80 — both header backgrounds are now
                  dark enough (5.2:1+) that opacity is no longer needed to
                  read as "muted," and it was the other half of the original
                  1.7:1 contrast failure. */}
              <div className="text-white text-[10px]">online</div>
            </div>
          </div>

          <div className="bg-[#ECE5DD] min-h-[300px] px-3 py-4 space-y-2.5">
            {cfg.messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: reduceMotion ? 0 : 0.4 + i * 0.5, duration: 0.35 }}
                className={cn("flex", m.from === "us" ? "justify-end" : "justify-start")}
              >
                <div
                  className={cn(
                    "max-w-[75%] rounded-2xl px-3 py-2 text-[11px] leading-relaxed shadow-sm",
                    m.from === "us" ? cn(cfg.bubbleOut, "rounded-br-sm") : "bg-white text-gray-800 rounded-bl-sm"
                  )}
                >
                  {m.text}
                  {m.from === "us" && (
                    <motion.span
                      initial={{ color: "#9CA3AF" }}
                      animate={reduceMotion ? undefined : { color: ["#9CA3AF", "#9CA3AF", "#34B7F1"] }}
                      transition={{ delay: 0.4 + i * 0.5 + 0.6, duration: 0.6, times: [0, 0.5, 1] }}
                      className="inline-block ml-1 align-middle"
                    >
                      <CheckCheck className="w-3 h-3 inline" />
                    </motion.span>
                  )}
                </div>
              </motion.div>
            ))}

            {/* Looping "typing…" indicator — a continuous idle-state cue, so it
                honors reduced-motion by simply staying invisible rather than
                settling mid-loop like a one-shot animation would. */}
            <motion.div
              animate={reduceMotion ? { opacity: 0 } : { opacity: [0, 1, 1, 0] }}
              transition={{ duration: 3, repeat: Infinity, delay: 2.4, times: [0, 0.1, 0.8, 1] }}
              className="flex justify-start"
            >
              <div className="bg-white rounded-2xl rounded-bl-sm px-3 py-2.5 shadow-sm flex gap-1">
                {[0, 1, 2].map((d) => (
                  <motion.span
                    key={d}
                    animate={reduceMotion ? undefined : { y: [0, -4, 0] }}
                    transition={{ duration: 0.9, repeat: Infinity, delay: d * 0.15 }}
                    className="w-1.5 h-1.5 rounded-full bg-gray-400"
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </Tilt3D>
    </div>
  );
}

/**
 * Generic tabbed switcher — the "Marketing / Sales / Support"-style pattern
 * every competitor in this category uses. Deliberately content-free: labels
 * and panels are supplied by the caller from real data (DB use-cases on
 * product pages, active DB modules on the home page), this just owns the
 * tab state and the crossfade transition.
 */
export type TabItem = { label: string; icon?: LucideIcon; panel: ReactNode };

export function UseCaseTabs({ items, className }: { items: TabItem[]; className?: string }) {
  const [active, setActive] = useState(0);
  if (items.length === 0) return null;
  const safeActive = Math.min(active, items.length - 1);

  return (
    <div className={className}>
      <div className="flex flex-wrap gap-2 mb-6">
        {items.map((item, i) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setActive(i)}
            className={cn(
              "inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors border",
              i === safeActive
                ? "bg-blue-600 text-white border-blue-600"
                : "bg-white text-gray-600 border-gray-200 hover:border-blue-200 hover:text-blue-600"
            )}
          >
            {item.icon && <item.icon className="w-3.5 h-3.5" />}
            {item.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={safeActive}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.25 }}
        >
          {items[safeActive].panel}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * "Trusted by N+ businesses" proof strip — real tenant names from
 * `useTenantShowcase()`, nothing invented. Extracted from HomeContent's
 * original inline "Customers" section so home and the product pages render
 * the exact same trust data the exact same way, rather than two copies
 * that can drift.
 */
export function TrustStrip({
  tenants,
  label = "Businesses running on SmartSeyali",
}: {
  tenants: { name: string }[];
  label?: string;
}) {
  if (tenants.length === 0) return null;
  return (
    <section className="py-12 border-y border-gray-100 bg-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs font-semibold uppercase tracking-widest text-gray-500 mb-8">
          {label}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {tenants.map((t) => (
            <span key={t.name} className="text-sm font-semibold text-gray-500">
              {t.name}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
