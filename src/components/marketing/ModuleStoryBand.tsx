import { motion } from "framer-motion";
import { AlertTriangle, Users2 } from "lucide-react";
import { StoryPhotoCard } from "@/components/marketing/illustration-chrome";

/**
 * Compact before/after photo pair for a product page — the same real-photo
 * treatment as StorySection (home), scaled down to two frames instead of
 * three since a module page already carries its own feature list and
 * comparison table. Reuses the same chaos/team shoot as the home page
 * on purpose: recognizable art direction across the site, not a new photo
 * per module (there are ~11 of these — one photo set, module-specific copy).
 */
export function ModuleStoryBand({ moduleName, tagline }: { moduleName: string; tagline: string }) {
  return (
    <section className="py-20 bg-gray-50 border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mb-14"
        >
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Why teams start looking for {moduleName}
          </h2>
          <p className="text-gray-500 leading-relaxed">{tagline}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <StoryPhotoCard
              image="/assets/marketing/story/chaos.jpg"
              alt="A business owner surrounded by scattered paperwork at her desk"
              glow="bg-amber-400/30"
              badge={{ icon: AlertTriangle, label: "Before", tone: "amber" }}
              badgePos="-bottom-5 -left-4"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <StoryPhotoCard
              image="/assets/marketing/story/team.jpg"
              alt="A team of four gathered around a laptop, working through something together"
              glow="bg-blue-500/30"
              badge={{ icon: Users2, label: `After ${moduleName}`, tone: "blue" }}
              badgePos="-bottom-5 -right-4"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
