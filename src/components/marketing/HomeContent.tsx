import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ExternalLink,
  MessageSquare,
  Phone,
  Mail,
  Instagram,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  Smartphone,
  Bot,
  Zap,
  ShieldCheck,
  TrendingUp,
  Clock,
  Send,
  Check,
  ArrowUpRight,
  Globe,
  Bell,
  Layers,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PlatformTestimonial, SystemModule, TenantShowcase } from "@/data/marketingData";
import { MetaVerifiedBadge } from "./MetaVerifiedBadge";
import { Puture3DHero } from "./Puture3DHero";

// ── CLIENT LIST (NAME, LOGO & CATEGORY ONLY - NO SCREENSHOTS) ─────────────────
const CLIENT_PARTNERS = [
  {
    id: "pattikadai",
    name: "Patti Kadai",
    domain: "pattikadai.com",
    url: "https://pattikadai.com",
    category: "Organic Traditional Foods & Pantry D2C",
    location: "Tamil Nadu, India",
    highlight: "High-volume D2C store with fast 1-click checkout & automated WhatsApp order notifications.",
    logo: "/logos/pattikadai_logo.png",
    badgeBg: "bg-amber-50 text-amber-800 border-amber-200",
    logoSubtitle: "Traditional Foods",
  },
  {
    id: "menha",
    name: "Menha Boutique",
    domain: "menhaboutique.com",
    url: "https://menhaboutique.com",
    category: "Natural Self-Care, Herbal Haircare & Organic Cosmetics D2C",
    location: "Tamil Nadu, India",
    clarification: "Herbal haircare & natural cosmetics brand — zero apparel/clothing.",
    highlight: "Custom mobile e-commerce with automated pincode delivery validation & WhatsApp order checkout.",
    logo: "/logos/menha_logo.jpg",
    badgeBg: "bg-emerald-50 text-emerald-800 border-emerald-200",
    logoSubtitle: "Botanical Self-Care",
  },
  {
    id: "sparkleahs",
    name: "Sparkle Allied Health Science",
    domain: "sparkleahs.com",
    url: "https://sparkleahs.com",
    category: "Healthcare Educational Institute & Medical Sciences Academy",
    location: "Coimbatore, India",
    clarification: "Bharathiyar University collaborative health science degree & diploma programs.",
    highlight: "Academic portal with online admissions inquiry funnel & 92% placement showcase.",
    logo: "/logos/sparkle_logo.jpg",
    badgeBg: "bg-blue-50 text-blue-800 border-blue-200",
    logoSubtitle: "Allied Health Science",
  },
];

// ── THE 3 CORE SERVICES PROVIDED BY US ──────────────────────────────────────
const CORE_SERVICES = [
  {
    id: "web-ecommerce",
    num: "01",
    icon: ShoppingBag,
    title: "E-Commerce Site / Website Development",
    tagline: "High-Converting Custom Web Stores & Business Sites",
    description:
      "We build custom, fast online stores and websites tailored to grow your business. Designed for lightning-fast page loading, effortless 1-click checkout, and instant Indian payment collection.",
    features: [
      "Custom storefront tailored to your brand identity (Next.js, Shopify, or Custom)",
      "1-Click fast checkout with PhonePe, Google Pay, Razorpay & Cash on Delivery",
      "Live pincode delivery validation & automated courier delivery tracking",
      "1-Tap WhatsApp quick-order routing for direct conversational buying",
      "Built-in SEO setup to attract organic customers on Google search",
      "100% complete ownership of your code, customer database, and store",
    ],
    deliverables: "Launch in 7–10 days • Fully responsive • Payment & delivery ready",
    accentColor: "border-blue-200 bg-blue-50/50 text-blue-600",
  },
  {
    id: "mobile-app",
    num: "02",
    icon: Smartphone,
    title: "Mobile App Development",
    tagline: "Custom iOS and Android Apps for Your Brand",
    description:
      "Turn regular shoppers into loyal repeat customers with your own dedicated mobile app. Fast, lightweight, and engineered with real-time push notifications and frictionless in-app UPI payments.",
    features: [
      "Fast, high-performance apps published on both Apple App Store and Google Play",
      "Instant 1-tap UPI payments (Google Pay, PhonePe, Paytm, and Net Banking)",
      "Send unlimited automated push notifications for new offers and order updates",
      "Smooth browsing that loads instantly even on 3G and slow connections",
      "Frictionless fingerprint and Face ID login for high security",
      "Complete end-to-end Play Store and App Store submission handled by us",
    ],
    deliverables: "Ready for App Store & Google Play • Push notifications enabled",
    accentColor: "border-teal-200 bg-teal-50/50 text-teal-600",
  },
  {
    id: "instagram-automation",
    num: "03",
    icon: Bot,
    title: "Instagram DM Automation",
    tagline: "Turn Reel Comments into 24/7 Automatic Sales",
    description:
      "Never lose an interested buyer who comments on your Instagram. Powered by our Meta-verified platform InstaFlow, this automation sends product links and exclusive offers straight to your customer's DM inbox in under 2 seconds.",
    features: [
      "100% Official Meta Verified Solution — Safe, compliant, and zero ban risk",
      "Instant automatic DM replies to comments like 'PRICE', 'LINK', 'BUY', 'OFFER'",
      "Sends direct product purchase links and auto-applied discount coupons",
      "Collects customer phone numbers and syncs directly with WhatsApp",
      "Converts viral Reel viewers into paying customers 24/7 without manual work",
      "Control and monitor everything conveniently from the InstaFlow mobile app",
    ],
    deliverables: "Official Meta verified setup • Complete automated flows • WhatsApp sync",
    accentColor: "border-purple-200 bg-purple-50/50 text-purple-600",
    actionLinkText: "Explore InstaFlow App Portfolio",
    actionTarget: "#instaflow",
  },
];

// ── INSTAFLOW MOBILE APP SCREENS SHOWCASE ───────────────────────────────────
const INSTAFLOW_SCREENS = [
  {
    id: "dashboard",
    title: "Home Dashboard",
    tabLabel: "Dashboard",
    icon: TrendingUp,
    tagline: "Real-Time Sales & Automation Performance",
    description:
      "Track every comment received, automatic direct messages sent, and new customer inquiries in real time right on your phone.",
    bullets: [
      "Live counter of comments converted into direct sales",
      "Monitor engagement spikes when your Reels go viral",
      "Instant notifications whenever a follower asks to buy",
    ],
    image: "/instaflow/screenshot_1_home_dashboard.png",
  },
  {
    id: "funnels",
    title: "Automation Funnels",
    tabLabel: "Funnels",
    icon: Zap,
    tagline: "Simple Keyword Triggers & Reply Links",
    description:
      "Set up automatic responses in just a few taps. Select any keyword like 'PRICE', 'BUY', or 'OFFER' and link it to your product page.",
    bullets: [
      "Auto-trigger on keywords: 'PRICE', 'BUY', 'LINK', 'OFFER'",
      "Automatically attach product checkout links and discounts",
      "Create multi-step follow-ups to close hesitant shoppers",
    ],
    image: "/instaflow/screenshot_2_automations_funnels.png",
  },
  {
    id: "inbox",
    title: "Instagram DM Inbox",
    tabLabel: "DM Inbox",
    icon: MessageSquare,
    tagline: "Unified View of All Customer Conversations",
    description:
      "Review automated replies and step in anytime for live chat when a customer has a unique question.",
    bullets: [
      "Full history of every automated interaction in one place",
      "Captures customer phone numbers and syncs with WhatsApp",
      "Take over live chat with one tap for custom support",
    ],
    image: "/instaflow/screenshot_3_instagram_dm_inbox.png",
  },
  {
    id: "settings",
    title: "Account & Connection",
    tabLabel: "Settings",
    icon: ShieldCheck,
    tagline: "Safe 1-Tap Meta Account Connection",
    description:
      "Connect your official Instagram Business account securely. Fully verified by Meta with zero risk of bans or restrictions.",
    bullets: [
      "Official Meta Verified Tech Provider integration",
      "Safe and fully compliant with all Instagram community rules",
      "Zero technical skills needed — turnkey setup in minutes",
    ],
    image: "/instaflow/screenshot_4_settings_preferences.png",
  },
];

// ── WHY PARTNER WITH SMARTSEYALI ───────────────────────────────────────────
const VALUE_PILLARS = [
  {
    icon: Clock,
    title: "Live in Days, Not Quarters",
    desc: "We engineer and launch production-ready web and mobile platforms in 5 to 10 business days.",
  },
  {
    icon: ShieldCheck,
    title: "100% Complete Code Ownership",
    desc: "You own your codebase, customer database, and domain with zero vendor lock-in or recurring commissions.",
  },
  {
    icon: TrendingUp,
    title: "Engineered for Measurable Sales",
    desc: "Every button, checkout step, and DM automation is specifically optimized for conversion rate lift.",
  },
  {
    icon: Phone,
    title: "Direct Engineer Concierge",
    desc: "Direct communication with the senior engineers building your platform via WhatsApp and phone. No tickets.",
  },
];

type Props = {
  systemModules?: SystemModule[];
  tenants?: TenantShowcase[];
  testimonials?: PlatformTestimonial[];
};

export function HomeContent({ systemModules = [], tenants = [], testimonials = [] }: Props) {
  // Active screen in the InstaFlow mobile app showcase
  const [activeScreenIndex, setActiveScreenIndex] = useState(0);

  // Inquiry form state
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "E-Commerce Site / Website Development",
    message: "",
  });

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const brief = `*NEW PROJECT INQUIRY - SMARTSEYALI*
• Name: ${formData.name || "Client"}
• Phone / WhatsApp: ${formData.phone}
• Email: ${formData.email || "Not specified"}
• Service Needed: ${formData.service}
• Details: ${formData.message || "I would like to discuss a project for my business."}`;

    const encoded = encodeURIComponent(brief);
    window.open(`https://wa.me/919047736612?text=${encoded}`, "_blank");
  };

  const activeScreen = INSTAFLOW_SCREENS[activeScreenIndex];
  const ActiveScreenIcon = activeScreen.icon;

  return (
    <div className="bg-white text-slate-900 font-sans antialiased selection:bg-blue-600 selection:text-white">
      {/* ── 1. PUTURE 3D FULL-VIEWPORT PINNED ORBIT EXPERIENCE ─────────────── */}
      <Puture3DHero />

      {/* Trust Proof Strip */}
      <div className="bg-slate-900 border-b border-slate-800 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 text-xs sm:text-sm text-slate-300 font-medium">
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Live in 5–10 Days</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
            <span>iOS &amp; Android Native</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
            <span>Meta Verified Tech Provider</span>
          </div>
          <div className="flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>100% Code Ownership</span>
          </div>
        </div>
      </div>

      {/* ── 2. CLIENT LIST (NAME & LOGO ONLY — NO SCREENSHOTS) ──────────────── */}
      <section id="clients" className="py-20 bg-slate-50/80 border-b border-slate-200/80 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-bold uppercase tracking-widest text-blue-600 bg-blue-50 border border-blue-200 rounded-full px-3.5 py-1">
              Client Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3">
              Trusted by Ambitious Brands &amp; Institutions
            </h2>
            <p className="text-slate-600 text-base">
              Powering online retail stores, educational institutes, and automated social selling across India.
            </p>
          </div>

          {/* Client Logo Grid (Name, Logo & Domain only) */}
          <div className="grid md:grid-cols-3 gap-6">
            {CLIENT_PARTNERS.map((client, idx) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.12 }}
                className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7 shadow-xs hover:shadow-xl hover:border-teal-500/40 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Logo Brand Header */}
                  <div className="flex items-center gap-4 mb-5 pb-5 border-b border-slate-100">
                    {/* Authentic Client Brand Logo */}
                    <div className="w-14 h-14 rounded-xl bg-white border border-slate-200 p-1 flex items-center justify-center shadow-xs overflow-hidden shrink-0">
                      <img
                        src={client.logo}
                        alt={`${client.name} official logo`}
                        width={56}
                        height={56}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900 tracking-tight leading-tight">
                        {client.name}
                      </h3>
                      <p className="text-xs text-slate-500 font-medium">{client.logoSubtitle}</p>
                    </div>
                  </div>

                  {/* Category Pill */}
                  <div className="mb-4">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${client.badgeBg}`}>
                      {client.category}
                    </span>
                  </div>

                  {/* Clarification Notice if applicable */}
                  {client.clarification && (
                    <div className="bg-amber-50 border border-amber-200/80 rounded-lg p-2.5 text-xs text-amber-900 mb-4 font-medium flex items-start gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0 mt-0.5" />
                      <span>{client.clarification}</span>
                    </div>
                  )}

                  {/* Description */}
                  <p className="text-sm text-slate-600 leading-relaxed mb-5">
                    {client.highlight}
                  </p>
                </div>

                {/* Live Link Button */}
                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={client.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-700 transition-colors"
                  >
                    <span>Visit {client.domain}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>

                  <a
                    href={`https://wa.me/919047736612?text=Hello%20SmartSeyali!%20I%20like%20the%20solution%20built%20for%20${client.name}.%20Can%20we%20discuss%20a%20similar%20project?`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-semibold text-emerald-600 hover:text-emerald-700 flex items-center gap-1"
                  >
                    <MessageSquare className="w-3 h-3" />
                    Inquire
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 3. CORE SERVICES SECTION (THE 3 SPECIFIED SERVICES ONLY) ────────── */}
      <section id="services" className="py-24 bg-white scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-full px-3.5 py-1">
              What We Do
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3">
              Our Core Services
            </h2>
            <p className="text-slate-600 text-base sm:text-lg">
              Specialized digital development designed to build your brand and scale your revenue.
            </p>
          </div>

          {/* 3 Core Services Stack with Puture Sticky Stacking Cards */}
          <div className="relative space-y-10 sm:space-y-14">
            {CORE_SERVICES.map((srv, index) => {
              const Icon = srv.icon;
              return (
                <motion.div
                  key={srv.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="sticky bg-white/95 backdrop-blur-xl border border-slate-200/90 rounded-3xl p-8 sm:p-10 shadow-lg shadow-slate-900/5 hover:shadow-2xl hover:border-slate-300 transition-all duration-300 grid lg:grid-cols-12 gap-8 items-start"
                  style={{
                    top: `calc(5.5rem + ${index * 1.5}rem)`,
                    zIndex: 10 + index,
                  }}
                >
                  {/* Left Column: Title & Overview */}
                  <div className="lg:col-span-5">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border ${srv.accentColor}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-400">{srv.num}</span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                      {srv.title}
                    </h3>
                    <p className="text-sm font-semibold text-blue-600 mb-4">{srv.tagline}</p>
                    <p className="text-slate-600 text-sm leading-relaxed mb-6">{srv.description}</p>

                    <div className="p-3.5 bg-slate-50 border border-slate-200/80 rounded-xl text-xs font-medium text-slate-700">
                      ⚡ <strong>Delivery Guarantee:</strong> {srv.deliverables}
                    </div>
                  </div>

                  {/* Right Column: Capabilities & CTA */}
                  <div className="lg:col-span-7 bg-slate-50/70 border border-slate-200/80 rounded-2xl p-6 sm:p-8 flex flex-col justify-between h-full">
                    <div>
                      <h4 className="text-xs font-bold uppercase tracking-wider text-slate-800 mb-4">
                        What&apos;s Included in This Service:
                      </h4>
                      <div className="grid sm:grid-cols-2 gap-3 mb-6">
                        {srv.features.map((feat) => (
                          <div key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                      {srv.actionTarget ? (
                        <Button
                          asChild
                          className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 active:bg-purple-800 text-white font-semibold text-xs tracking-wide rounded-lg gap-1.5"
                        >
                          <a href={srv.actionTarget}>
                            <Zap className="w-3.5 h-3.5 text-yellow-300" />
                            <span>{srv.actionLinkText}</span>
                          </a>
                        </Button>
                      ) : (
                        <Button
                          asChild
                          className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-semibold text-xs tracking-wide rounded-lg gap-1.5"
                        >
                          <a
                            href={`https://wa.me/919047736612?text=Hello%20SmartSeyali!%20I%20am%20interested%20in%20your%20service:%20${srv.title}.%20Can%20we%20discuss?`}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>Discuss {srv.title}</span>
                          </a>
                        </Button>
                      )}

                      <a
                        href="#contact"
                        className="text-xs font-bold text-slate-600 hover:text-slate-900 flex items-center gap-1"
                      >
                        <span>Request Custom Proposal</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 4. INSTAFLOW OFFICIAL SHOWCASE & MOBILE APP PORTFOLIO ────────────── */}
      <section id="instaflow" className="py-24 bg-gradient-to-b from-slate-50 via-purple-50/20 to-white border-y border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header & Meta Partner Pill */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="flex items-center justify-center gap-3 mb-5">
              <MetaVerifiedBadge />
            </div>

            <div className="inline-flex items-center gap-2.5 mb-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-purple-200 p-1 shadow-xs overflow-hidden flex items-center justify-center shrink-0">
                <img
                  src="/logos/instaflow_logo.png"
                  alt="InstaFlow Mascot Logo"
                  width={36}
                  height={36}
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="text-lg font-bold text-slate-900">InstaFlow</span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-purple-100 text-purple-800 border border-purple-200">
                Mobile App &amp; Automation
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
              Turn Instagram Reel Comments into Paying Customers 24/7
            </h2>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              When viewers comment &ldquo;PRICE&rdquo; or &ldquo;LINK&rdquo; on your viral Reels, InstaFlow automatically delivers your product link straight to their DM inbox in under 2 seconds. Zero lost sales, zero manual DM typing.
            </p>
          </div>

          {/* Interactive Mobile UI Portfolio Showcase */}
          <div className="bg-white border border-slate-200 rounded-3xl p-6 sm:p-10 shadow-sm">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-600 bg-purple-50 border border-purple-200 rounded-full px-3 py-1">
                InstaFlow Mobile App Showcase
              </span>
              <h3 className="text-2xl font-bold text-slate-900 mt-3 mb-2">
                Manage Your Entire Instagram Sales Funnel from Your Phone
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                No computer needed. Tap through the app screens below to explore the real mobile interface:
              </p>
            </div>

            {/* Screen Selector Tabs */}
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10">
              {INSTAFLOW_SCREENS.map((sc, idx) => {
                const Icon = sc.icon;
                const isSelected = activeScreenIndex === idx;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => setActiveScreenIndex(idx)}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                      isSelected
                        ? "bg-purple-600 text-white shadow-md shadow-purple-600/20 scale-[1.02]"
                        : "bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200"
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{sc.tabLabel}</span>
                  </button>
                );
              })}
            </div>

            {/* Mobile App Screen Frame & Details Grid */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-5xl mx-auto">
              {/* Phone Mockup Frame */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-[280px] sm:w-[310px] rounded-[38px] p-2.5 sm:p-3 bg-slate-900 shadow-2xl shadow-purple-900/25 ring-1 ring-slate-800">
                  {/* Phone Screen Display - exact 9:16 aspect ratio matching the 1080x1920 mobile screenshots */}
                  <div className="relative w-full aspect-[9/16] rounded-[28px] sm:rounded-[30px] overflow-hidden bg-slate-950 border border-slate-800">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeScreen.id}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="relative w-full h-full"
                      >
                        <img
                          src={activeScreen.image}
                          alt={`InstaFlow Mobile App - ${activeScreen.title}`}
                          className="absolute inset-0 w-full h-full object-contain"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Screen Details & User Benefits */}
              <div className="lg:col-span-7 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 text-xs font-bold text-purple-600 uppercase tracking-wider mb-2">
                  <ActiveScreenIcon className="w-4 h-4" />
                  <span>Screen {activeScreenIndex + 1} of {INSTAFLOW_SCREENS.length}</span>
                </div>

                <h4 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                  {activeScreen.title}
                </h4>

                <p className="text-sm font-semibold text-purple-700 mb-4">
                  {activeScreen.tagline}
                </p>

                <p className="text-slate-600 text-sm leading-relaxed mb-6">
                  {activeScreen.description}
                </p>

                <div className="space-y-3 mb-8">
                  {activeScreen.bullets.map((bullet) => (
                    <div key={bullet} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 pt-6 border-t border-slate-100">
                  <Button
                    asChild
                    className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs sm:text-sm rounded-xl gap-2 h-11 px-5"
                  >
                    <a
                      href="https://wa.me/919047736612?text=Hello%20SmartSeyali!%20I%20saw%20the%20InstaFlow%20app%20portfolio%20and%20want%20to%20set%20it%20up%20for%20my%20Instagram."
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Get InstaFlow for Your Account</span>
                    </a>
                  </Button>

                  <a
                    href="tel:+919047736612"
                    className="text-xs font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 py-2"
                  >
                    <Phone className="w-3.5 h-3.5 text-blue-600" />
                    <span>Call +91 90477 36612</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. WHY BUSINESSES PARTNER WITH US ──────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <h2 className="text-3xl font-extrabold text-slate-900 mb-3">
              Why Founders Partner with SmartSeyali
            </h2>
            <p className="text-slate-600 text-sm sm:text-base">
              Clear commitments, transparent Rupee pricing, and direct technical collaboration.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="bg-slate-50/70 border border-slate-200 rounded-2xl p-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 border border-blue-100">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2 text-base">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── 6. DIRECT MULTI-CHANNEL CONTACT & PROJECT INQUIRY ────────────────── */}
      <section id="contact" className="py-24 bg-slate-50 border-t border-slate-200 scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600 bg-emerald-50 border border-emerald-200 rounded-full px-3.5 py-1">
              Connect With Us
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 mt-4 mb-3">
              Start Your Project Today
            </h2>
            <p className="text-slate-600 text-base">
              Connect directly via WhatsApp, phone, email, or Instagram. We typically reply within minutes.
            </p>
          </div>

          {/* 4 Direct Contact Channels */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
            {/* WhatsApp */}
            <a
              href="https://wa.me/919047736612?text=Hello%20SmartSeyali!%20I%20would%20like%20to%20discuss%20a%20project%20for%20my%20business."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-emerald-200 hover:border-emerald-400 p-6 rounded-2xl shadow-xs hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <MessageSquare className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-1">WhatsApp</h3>
              <p className="text-xs text-slate-500 mb-3">Fastest response • Mon–Sat: 9am–9pm</p>
              <span className="text-xs font-bold text-emerald-700 flex items-center gap-1">
                Chat on WhatsApp <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* Direct Phone Call */}
            <a
              href="tel:+919047736612"
              className="bg-white border border-blue-200 hover:border-blue-400 p-6 rounded-2xl shadow-xs hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-1">Direct Call</h3>
              <p className="text-xs text-slate-500 mb-3">+91 90477 36612 • Speak with an engineer</p>
              <span className="text-xs font-bold text-blue-700 flex items-center gap-1">
                Call Now <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* Email */}
            <a
              href="mailto:support@smartseyali.com?subject=Project%20Inquiry%20-%20SmartSeyali"
              className="bg-white border border-slate-200 hover:border-slate-400 p-6 rounded-2xl shadow-xs hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-slate-800 text-white flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-1">Corporate Email</h3>
              <p className="text-xs text-slate-500 mb-3">support@smartseyali.com • Formal briefs</p>
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1">
                Send Email <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>

            {/* Instagram */}
            <a
              href="https://instagram.com/smartseyali"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border border-pink-200 hover:border-pink-400 p-6 rounded-2xl shadow-xs hover:shadow-md transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                <Instagram className="w-6 h-6" />
              </div>
              <h3 className="font-bold text-slate-900 text-base mb-1">Instagram</h3>
              <p className="text-xs text-slate-500 mb-3">@smartseyali • DM our team</p>
              <span className="text-xs font-bold text-pink-700 flex items-center gap-1">
                DM on Instagram <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </a>
          </div>

          {/* Quick Project Inquiry Form */}
          <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 mb-2 text-center">
              Quick Project Inquiry
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mb-6 text-center">
              Submit your project brief below to immediately start a conversation on WhatsApp with our team.
            </p>

            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Your Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Phone / WhatsApp *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                    Service Needed *
                  </label>
                  <select
                    value={formData.service}
                    onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                  >
                    <option value="E-Commerce Site / Website Development">E-Commerce Site / Website Development</option>
                    <option value="Mobile App Development">Mobile App Development</option>
                    <option value="Instagram DM Automation (InstaFlow)">Instagram DM Automation (InstaFlow)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 mb-1.5">
                  Project Brief or Existing Site URL
                </label>
                <textarea
                  rows={3}
                  placeholder="Tell us what you want to build or your current business requirements..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-semibold gap-2 border-0 h-12 shadow-sm rounded-xl text-sm"
              >
                <Send className="w-4 h-4" />
                <span>Submit &amp; Open WhatsApp Conversation</span>
              </Button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
