import { motion, useReducedMotion } from "framer-motion";
import { Zap, Shield, CheckCircle2, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { moduleIcon } from "@/config/moduleIcons";
import { FloatingBadge, GLOSSY_SHADOW, PulseStatus, Tilt3D, TrafficLights } from "@/components/marketing/illustration-chrome";
import type { MarketingModule } from "@/data/marketingData";

/**
 * Per-product hero visual. Only 3 of ~11 modules have a real screenshot in
 * public/previews, so this can't lean on static images without half the
 * product pages looking unfinished — instead it's an animated "app window"
 * built from the module's own gradient + icon, which every module already
 * has. Badges are deliberately generic (official APIs, automated, reliable)
 * rather than module-specific claims, so this stays correct for any module
 * without being kept in sync by hand.
 */

const BADGES: { Icon: LucideIcon; label: string; pos: string; delay: number }[] = [
  { Icon: Shield, label: "Official APIs", pos: "top-0 -left-6", delay: 0 },
  { Icon: Zap, label: "Automated", pos: "top-20 -right-8", delay: 0.6 },
  { Icon: CheckCircle2, label: "Reliable", pos: "bottom-4 -left-8", delay: 1.2 },
];

export function ModuleIllustration({ module: mod }: { module: MarketingModule }) {
  const Icon = moduleIcon(mod.slug);
  const isLive = mod.status === "live";
  const reduceMotion = useReducedMotion();

  return (
    <div className="relative mx-auto w-full max-w-sm h-[380px] hidden lg:block" aria-hidden="true">
      {/* Gradient-mesh backdrop: the module's own color plus two neutral
          accents, so every module gets ambient depth without needing a
          hand-picked palette per slug. */}
      <div className={cn("absolute top-0 left-8 w-56 h-56 rounded-full blur-3xl opacity-30 bg-gradient-to-br", mod.gradient)} />
      <div className="absolute bottom-4 right-0 w-48 h-48 rounded-full bg-blue-500/10 blur-3xl" />

      {BADGES.map(({ Icon: BadgeIcon, label, pos, delay }) => (
        <FloatingBadge key={label} pos={pos} delay={delay} duration={3.4 + delay}>
          <div className="flex items-center gap-2 bg-white shadow-lg shadow-black/10 border border-gray-100 rounded-full pl-2 pr-3.5 py-2">
            <span
              className={cn("w-6 h-6 rounded-full flex items-center justify-center text-white bg-gradient-to-br", mod.gradient)}
              style={{ boxShadow: GLOSSY_SHADOW }}
            >
              <BadgeIcon className="w-3.5 h-3.5" />
            </span>
            <span className="text-xs font-semibold text-gray-700 whitespace-nowrap">{label}</span>
          </div>
        </FloatingBadge>
      ))}

      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="relative z-10 mx-auto mt-16 w-[300px]"
      >
        <Tilt3D>
          <div className="rounded-2xl bg-white shadow-2xl shadow-black/20 border border-gray-100 overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100">
              <TrafficLights />
              <PulseStatus label={mod.status} tone={isLive ? "emerald" : "amber"} />
            </div>

            <div className={cn("flex flex-col items-center justify-center gap-3 py-10 bg-gradient-to-br", mod.gradient)}>
              <motion.div
                animate={reduceMotion ? undefined : { y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur flex items-center justify-center"
                style={{ boxShadow: GLOSSY_SHADOW }}
              >
                <Icon className="w-8 h-8 text-white" strokeWidth={1.75} />
              </motion.div>
              <span className="text-white font-semibold text-sm">{mod.name}</span>
            </div>

            <div className="space-y-2 px-4 py-4">
              {mod.features.slice(0, 3).map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1 + i * 0.15, duration: 0.4 }}
                  className="flex items-center gap-2 text-[11px] text-gray-500"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span className="truncate">{feature}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </Tilt3D>
      </motion.div>
    </div>
  );
}
