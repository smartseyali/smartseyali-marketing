import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CheckCircle, ArrowRight, ArrowLeft, X, Minus, Circle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { cn } from "@/lib/utils";
import { moduleIcon } from "@/config/moduleIcons";
import { useMarketingFaqs, useTenantShowcase } from "@/hooks/useMarketingData";
import { ModuleIllustration } from "@/components/marketing/ModuleIllustration";
import { ModuleStoryBand } from "@/components/marketing/ModuleStoryBand";
import { ChatMockup, TrustStrip, UseCaseTabs } from "@/components/marketing/illustration-chrome";
import type { MarketingModule, CompareCell } from "@/data/marketingData";

const inr = (n: number) => `₹${n.toLocaleString("en-IN")}`;

// The two modules that actually compete with WhatsApp-API / IG-automation
// platforms get the category-standard chat-mockup, use-case tabs, capability
// grid, and FAQ treatment researched from AiSensy/Wati/SleekFlow/Interakt.
// Every other module keeps today's rendering untouched — this constant is
// the single gate that decides which path runs.
function channelTheme(slug: string): "whatsapp" | "instagram" | null {
  return slug === "whatsapp" || slug === "instagram" ? slug : null;
}

const MARKS = {
  yes: { Icon: CheckCircle, className: "text-emerald-600", label: "Yes" },
  no: { Icon: X, className: "text-gray-300", label: "No" },
  partial: { Icon: Circle, className: "text-amber-500", label: "Partial" },
  na: { Icon: Minus, className: "text-gray-300", label: "Not applicable" },
} as const;

function Mark({ cell }: { cell: CompareCell }) {
  if ("text" in cell) return <span className="text-sm font-medium text-gray-700">{cell.text}</span>;
  const { Icon, className, label } = MARKS[cell.mark];
  return (
    <span className="inline-flex flex-col items-center gap-1">
      <Icon className={cn("w-5 h-5", className)} aria-label={label} />
      {cell.note && <span className="text-[11px] leading-tight text-gray-500 text-center">{cell.note}</span>}
    </span>
  );
}

export function ModuleDetailContent({ module: mod }: { module: MarketingModule }) {
  const Icon = moduleIcon(mod.slug);
  const cmp = mod.comparison;
  const chatTheme = channelTheme(mod.slug);
  const { tenants } = useTenantShowcase();
  const { faqs } = useMarketingFaqs(mod.slug);

  return (
    <div className="bg-white">
      {/* ── Hero ──────────────────────────────────────────────────────────── */}
      <section className="relative bg-white pt-32 pb-16 lg:pt-40 lg:pb-20 border-b border-gray-100">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(37,99,235,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(37,99,235,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative grid lg:grid-cols-2 gap-12 items-center">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="max-w-3xl">
            <Link to="/products/" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-600 transition-colors mb-6">
              <ArrowLeft className="w-4 h-4" /> All products
            </Link>
            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm bg-gradient-to-br", mod.gradient)}>
              <Icon className="w-7 h-7 text-white" strokeWidth={1.75} />
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 leading-[1.1] tracking-tight mb-6">
              {mod.name}
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed max-w-2xl">{mod.tagline}</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button asChild size="lg">
                <Link to="/contact/">Join early access <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/pricing/">View pricing</Link>
              </Button>
              {mod.status !== "live" && (
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-700 bg-amber-50 border border-amber-200 rounded-full px-3 py-1">
                  {mod.status}
                </span>
              )}
            </div>
          </motion.div>

          {chatTheme ? (
            <div className="hidden lg:flex justify-center">
              <ChatMockup theme={chatTheme} />
            </div>
          ) : (
            <ModuleIllustration module={mod} />
          )}
        </div>
      </section>

      {/* ── Trust ─────────────────────────────────────────────────────────── */}
      {chatTheme && <TrustStrip tenants={tenants} label={`Businesses running ${mod.name} on SmartSeyali`} />}

      {/* ── Overall description ───────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl font-bold text-gray-900 mb-5">What it does</h2>
              <p className="text-gray-600 leading-relaxed mb-4">{mod.description}</p>
              {mod.longDescription && (
                <p className="text-gray-600 leading-relaxed whitespace-pre-line">{mod.longDescription}</p>
              )}
              {/* Channel modules get the richer tabbed version of this same
                  data further down the page instead of this flat list. */}
              {!chatTheme && mod.useCases.length > 0 && (
                <>
                  <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-500 mt-10 mb-4">
                    Typical use cases
                  </h3>
                  <ul className="space-y-2.5">
                    {mod.useCases.map((u) => (
                      <li key={u} className="flex items-start gap-3 text-gray-700">
                        <CheckCircle className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                        <span>{u}</span>
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={cn("rounded-2xl p-10 text-white bg-gradient-to-br", mod.gradient)}
            >
              <h3 className="text-xl font-bold mb-6">{mod.name} at a glance</h3>
              <div className="space-y-3">
                {mod.features.map((feature) => (
                  <motion.div
                    key={feature}
                    whileHover={{ x: 4 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    className="flex items-center gap-3 bg-white/10 hover:bg-white/15 rounded-lg px-4 py-3"
                  >
                    <CheckCircle className="w-4 h-4 shrink-0" />
                    <span className="text-sm font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>
              {(mod.isFree || mod.priceMonthly !== null) && (
                <div className="mt-8 pt-6 border-t border-white/20">
                  <div className="text-sm opacity-80">Starts at</div>
                  <div className="text-3xl font-bold">
                    {mod.isFree || mod.priceMonthly === 0 ? "Free" : `${inr(mod.priceMonthly ?? 0)}/mo`}
                  </div>
                  {mod.trialDays ? (
                    <div className="text-sm opacity-80 mt-1">{mod.trialDays}-day free trial</div>
                  ) : null}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Where it fits (use cases as tabs) ────────────────────────────── */}
      {chatTheme && mod.useCases.length > 0 && (
        <section className="py-20 bg-gray-50 border-y border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-12">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Where {mod.name} fits</h2>
              <p className="text-gray-500 leading-relaxed">Real scenarios it handles, one tap away.</p>
            </motion.div>

            <UseCaseTabs
              items={mod.useCases.map((u, i) => ({
                label: String(i + 1).padStart(2, "0"),
                panel: (
                  <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
                    <p className="text-lg text-gray-800 leading-relaxed">{u}</p>
                  </div>
                ),
              }))}
            />
          </div>
        </section>
      )}

      {/* ── Everything included (capability grid) ────────────────────────── */}
      {chatTheme && mod.features.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-2xl mb-14">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Everything included</h2>
              <p className="text-gray-500 leading-relaxed">No add-on pack, no separate line item — it comes with {mod.name}.</p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {mod.features.map((feature, i) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: (i % 4) * 0.06 }}
                  whileHover={{ y: -4 }}
                  className="bg-white border border-gray-200 rounded-xl p-5 hover:border-primary-100 hover:shadow-lg hover:shadow-primary-500/5 transition-all duration-300"
                >
                  <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center mb-4 bg-gradient-to-br shadow-sm", mod.gradient)}>
                    <CheckCircle className="w-5 h-5 text-white" strokeWidth={1.75} />
                  </div>
                  <p className="text-sm font-semibold text-gray-800 leading-snug">{feature}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <ModuleStoryBand moduleName={mod.name} tagline={mod.tagline} />

      {/* ── Comparison ────────────────────────────────────────────────────── */}
      {cmp && (
        <section className="py-20 bg-gray-50 border-y border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">How {mod.name} compares</h2>
              {cmp.headline && (
                <p className="text-gray-500 max-w-3xl leading-relaxed mb-10">{cmp.headline}</p>
              )}
            </motion.div>

            {/* Wide table scrolls inside its own container so the page never does */}
            <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0">
              <table className="w-full min-w-[720px] border-separate border-spacing-0 bg-white rounded-xl border border-gray-200">
                <thead>
                  <tr>
                    <th scope="col" className="text-left text-sm font-semibold text-gray-900 p-4 border-b border-gray-200">
                      Feature
                    </th>
                    {cmp.competitors.map((c, i) => (
                      <th
                        key={c}
                        scope="col"
                        className={cn(
                          "text-center text-sm font-semibold p-4 border-b border-gray-200 whitespace-nowrap",
                          i === 0 ? "text-primary-700 bg-primary-50" : "text-gray-500",
                        )}
                      >
                        {c}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cmp.rows.map((row) => (
                    <tr key={row.feature} className="even:bg-gray-50/60">
                      <th scope="row" className="text-left text-sm font-medium text-gray-700 p-4 align-middle border-t border-gray-100">
                        {row.feature}
                      </th>
                      {row.cells.map((cell, i) => (
                        <td
                          key={`${row.feature}-${i}`}
                          className={cn("text-center p-4 align-middle border-t border-gray-100", i === 0 && "bg-primary-50/50")}
                        >
                          <Mark cell={cell} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-xs text-gray-500 mt-4">
              Compiled from each vendor&apos;s published pricing and documentation. Tell us if something is out of date and we will correct it.
            </p>
          </div>
        </section>
      )}

      {/* ── FAQ ───────────────────────────────────────────────────────────── */}
      {chatTheme && faqs.length > 0 && (
        <section className="py-20 bg-gray-50 border-y border-gray-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">{mod.name} questions, answered</h2>
            </motion.div>
            <Accordion type="single" collapsible className="space-y-3">
              {faqs.map((faq, i) => (
                <motion.div key={faq.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                  <AccordionItem
                    value={faq.id}
                    className="bg-white border border-gray-200 rounded-xl px-5 border-b-0 hover:border-primary-100 transition-colors data-[state=open]:border-primary-200"
                  >
                    <AccordionTrigger className="text-sm font-semibold text-gray-900 py-4 hover:no-underline text-left gap-4 [&>svg]:text-gray-400">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-sm text-gray-600 leading-relaxed pb-4">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                </motion.div>
              ))}
            </Accordion>
          </div>
        </section>
      )}

      {/* ── CTA ───────────────────────────────────────────────────────────── */}
      <section className="py-20 bg-primary-50 border-t border-primary-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to get started with {mod.name}?</h2>
            <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">
              Book a free demo and see exactly how it fits the way you already work.
            </p>
            <Button asChild size="lg" className="h-12 px-8">
              <Link to="/contact/">Book a free demo <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
