import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  CheckCircle,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { moduleIcon } from "@/config/moduleIcons";
import type { MarketingModule } from "@/data/marketingData";


const PROCESS = [
  { step: "01", title: "Discovery", desc: "We analyze your business workflows, pain points, and goals to define the right scope." },
  { step: "02", title: "Design", desc: "Configuration and UI design aligned to your brand and team's daily operations." },
  { step: "03", title: "Deployment", desc: "Go live in under a week with full data migration, training, and handover." },
  { step: "04", title: "Support", desc: "Ongoing monitoring, updates, and a named person who knows your account." },
];


export function FeaturesContent({ modules }: { modules: MarketingModule[] }) {
  return (
    <div className="bg-white">
      <section className="relative bg-white pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-gray-100">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-gradient-to-bl from-primary-50 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-4 block">
              What We Build
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-6">
              Two channels,
              <br />{" "}
              <span className="text-primary-600">one conversation</span>
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed max-w-2xl">
              WhatsApp Business API and Instagram automation on Meta&apos;s official APIs — so the customer who finds you on
              Instagram ends up on the list you can actually message.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3 block">
              Our Products
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-3">What We Deliver</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Each works on its own. Together they close the loop between discovery and conversion.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {modules.map((mod, i) => {
              const Icon = moduleIcon(mod.slug);
              return (
                <motion.div
                  key={mod.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="group bg-white border border-gray-200 rounded-xl p-6 hover:border-primary-100 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300"
                >
                  <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-5 shadow-sm bg-gradient-to-br", mod.gradient)}>
                    <Icon className="w-6 h-6 text-white" strokeWidth={1.75} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
                    {mod.name}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-5">{mod.tagline}</p>
                  <ul className="space-y-2 mb-6">
                    {mod.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                        <CheckCircle className="w-3.5 h-3.5 text-primary-600 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={`/products/${mod.slug}/`}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600 hover:text-primary-700 transition-colors group/link"
                  >
                    Learn more
                    <ArrowUpRight className="w-3.5 h-3.5 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>


      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <span className="text-xs font-semibold uppercase tracking-widest text-primary-600 mb-3 block">Our Process</span>
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">How We Work</h2>
          </motion.div>
          <div className="grid md:grid-cols-4 gap-6">
            {PROCESS.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="relative bg-gray-50 border border-gray-100 rounded-xl p-6 hover:bg-white hover:border-primary-100 hover:shadow-md transition-all"
              >
                <div className="text-4xl font-bold text-primary-100 mb-4 select-none">{item.step}</div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                {i < 3 && <div className="hidden md:block absolute top-8 -right-3 w-6 h-px bg-gray-200" />}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#0F172A] border-t border-blue-900/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl lg:text-4xl font-black text-white tracking-tight mb-4">Ready to stop losing DMs?</h2>
            <p className="text-slate-400 text-lg mb-10 max-w-xl mx-auto">
              Tell us how you sell today and we&apos;ll set your account up ourselves.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-500 text-white border-0">
                <Link to="/contact">
                  Join early access <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Link
                to="/pricing"
                className="inline-flex items-center justify-center h-11 px-8 rounded font-semibold text-sm text-white bg-white/10 hover:bg-white/20 border border-white/20 transition-colors"
              >
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
