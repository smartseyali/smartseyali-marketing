// Static snapshot of public marketing content (zero runtime DB dependency).
// Snapshot taken from SmartSeyali platform tables on 2026-12-22.

export type CompareMark = "yes" | "no" | "partial" | "na";

export type CompareCell = { mark: CompareMark; note?: string } | { text: string };

export type CompareRow = { feature: string; cells: CompareCell[] };

export type ModuleComparison = {
  headline?: string;
  competitors: string[];
  rows: CompareRow[];
};

export type MarketingModule = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  longDescription: string | null;
  emoji: string | null;
  gradient: string;
  category: string;
  status: string;
  features: string[];
  useCases: string[];
  priceMonthly: number | null;
  priceYearly: number | null;
  isFree: boolean;
  trialDays: number | null;
  sortOrder: number;
  comparison: ModuleComparison | null;
};

export type PlatformTestimonial = {
  id: string;
  author_name: string;
  author_role: string | null;
  company: string | null;
  quote: string;
  rating: number;
  sort_order: number;
};

export type PlatformFaq = {
  id: string;
  question: string;
  answer: string;
  category: string;
  sort_order: number;
};

export type PricingPlan = {
  id: string;
  name: string;
  tagline: string | null;
  price_monthly: number;
  price_yearly: number;
  is_highlighted: boolean;
  cta_label: string;
  cta_href: string | null;
  features: string[];
  not_included: string[];
  modules_included: string[];
  sort_order: number;
  trial_days: number;
};

export type SystemModule = {
  slug: string;
  name: string;
  tagline: string | null;
  features: string[];
  color_from: string | null;
  color_to: string | null;
  category: string | null;
  sort_order: number;
  price_monthly: number;
  price_yearly: number;
  is_free: boolean;
  is_core: boolean;
  trial_days: number;
  gst_enabled: boolean;
  gst_rate: number | null;
  gst_inclusive: boolean | null;
};

export type TenantShowcase = {
  name: string;
  logo_url: string | null;
};

export type PlatformTaxConfig = {
  tax_label: string;
  tax_rate: number;
  tax_included: boolean;
};

export const SITE_INFO = {
  contact_email: "support@smartseyali.com",
  contact_phone: "+91 90477 36612",
  contact_whatsapp: "919047736612",
  contact_address: "SR Nagar, Tiruppur, TN",
  contact_address_detail: "Nethaji Third Street, India",
  contact_hours: "Mon–Sat: 6pm – 10pm",
  contact_hours_sub: "Limited weekend support",
  stat_clients_raw: 50,
  stat_modules_raw: 20,
  stat_uptime_raw: 99,
  stat_support_raw: 24,
} as const;

export const PLATFORM_TAX_CONFIG: PlatformTaxConfig = {
  tax_label: "GST",
  tax_rate: 18,
  tax_included: false,
};

export const MARKETING_MODULES: MarketingModule[] = [
  {
    slug: "whatsapp",
    name: "WhatsApp Integration",
    tagline: "Connect customers on WhatsApp",
    description:
      "Automate messages, send notifications, and provide customer support via the WhatsApp Business API.",
    longDescription: null,
    emoji: "💬",
    gradient: "from-green-400 to-green-600",
    category: "customer",
    status: "live",
    features: [
      "Automated notifications",
      "Shared inbox",
      "Bulk messaging",
      "Chatbot integration",
    ],
    useCases: [],
    priceMonthly: 0,
    priceYearly: 0,
    isFree: true,
    trialDays: 0,
    sortOrder: 8,
    comparison: null,
  },
  {
    slug: "instagram",
    name: "Instagram Automation",
    tagline: "Turn comments and DMs into customers",
    description:
      "Automate Instagram comment-to-DM replies, story mention responses, and keyword DM flows — and grow your WhatsApp audience from Instagram engagement.",
    longDescription: null,
    emoji: "📸",
    gradient: "from-pink-500 to-fuchsia-600",
    category: "customer",
    status: "live",
    features: [
      "Comment-to-DM automation",
      "Story mention & reply auto-DM",
      "Keyword DM flows",
      "Shared inbox with human takeover",
    ],
    useCases: [],
    priceMonthly: 0,
    priceYearly: 0,
    isFree: true,
    trialDays: 1,
    sortOrder: 9,
    comparison: null,
  },
];

export const SYSTEM_MODULES: SystemModule[] = [
  {
    slug: "whatsapp",
    name: "WhatsApp Integration",
    tagline: "Connect customers on WhatsApp",
    features: [
      "Automated notifications",
      "Shared inbox",
      "Bulk messaging",
      "Chatbot integration",
    ],
    color_from: "from-green-400",
    color_to: "to-green-600",
    category: "customer",
    sort_order: 8,
    price_monthly: 0,
    price_yearly: 0,
    is_free: true,
    is_core: false,
    trial_days: 0,
    gst_enabled: false,
    gst_rate: null,
    gst_inclusive: null,
  },
  {
    slug: "instagram",
    name: "Instagram Automation",
    tagline: "Turn comments and DMs into customers",
    features: [
      "Comment-to-DM automation",
      "Story mention & reply auto-DM",
      "Keyword DM flows",
      "Shared inbox with human takeover",
    ],
    color_from: "from-pink-500",
    color_to: "to-fuchsia-600",
    category: "customer",
    sort_order: 9,
    price_monthly: 0,
    price_yearly: 0,
    is_free: true,
    is_core: false,
    trial_days: 1,
    gst_enabled: false,
    gst_rate: null,
    gst_inclusive: null,
  },
];

export const PRICING_PLANS: PricingPlan[] = [];

export const PLATFORM_FAQS: PlatformFaq[] = [
  {
    id: "1c5f42ca-79a8-41b2-839f-dbdc2844a062",
    question: "Is there a free trial?",
    answer:
      "Yes — every plan starts with a 14-day free trial. No credit card required to start. You can cancel anytime during the trial.",
    category: "pricing",
    sort_order: 1,
  },
  {
    id: "14c4e622-4997-421e-b8bc-06dc4605671b",
    question: "Can I switch plans later?",
    answer:
      "Absolutely. You can upgrade or downgrade from your billing dashboard. Pro-rated billing applies on upgrades; downgrades take effect at the end of the current cycle.",
    category: "pricing",
    sort_order: 2,
  },
  {
    id: "4422cfad-e903-4baa-95ef-4bcc03dbd7c1",
    question: "Do prices include GST?",
    answer:
      "Listed prices are exclusive of 18% GST as per Indian tax law. Final invoice will reflect GST applicable to your state of registration.",
    category: "pricing",
    sort_order: 3,
  },
  {
    id: "54509ff4-cd37-44aa-a69a-e42a197ceec0",
    question: "What payment methods do you accept?",
    answer:
      "We accept all major payment methods via Razorpay — UPI, Net Banking, debit/credit cards, and wallets. Annual subscriptions can also be paid via bank transfer for enterprise plans.",
    category: "pricing",
    sort_order: 4,
  },
  {
    id: "84c391b3-c957-44d7-a412-5d6d62b05d4a",
    question: "Can I cancel anytime?",
    answer:
      "Yes. Cancellation takes effect at the end of your current billing period. You retain access to your data and can export it at any time.",
    category: "pricing",
    sort_order: 5,
  },
  {
    id: "a4692034-f020-4a09-a6e6-3aa3a081bf9c",
    question: "Do you offer discounts for non-profits or startups?",
    answer:
      "We offer 30% off for registered non-profits and educational institutions, and 20% off the first year for startups under 2 years old. Contact us for details.",
    category: "pricing",
    sort_order: 6,
  },
];

export const PLATFORM_TESTIMONIALS: PlatformTestimonial[] = [
  {
    id: "1e9fe860-178d-438c-ad49-bca9e15f48cb",
    author_name: "Rajan K.",
    author_role: "Managing Director",
    company: "Ramraj Cotton",
    quote:
      "SmartSeyali replaced 4 different tools we were juggling. Our team onboarded in a week and we cut operational overhead by 35%.",
    rating: 5,
    sort_order: 1,
  },
  {
    id: "72475c81-91dd-4333-848f-8a0ccbfd2077",
    author_name: "Priya M.",
    author_role: "Operations Head",
    company: "Annai Stores",
    quote:
      "The inventory and POS modules alone were worth the switch. Real-time stock sync across 3 outlets changed everything for us.",
    rating: 5,
    sort_order: 2,
  },
  {
    id: "704c6bc7-d26a-4532-8483-3cb99582e464",
    author_name: "Suresh V.",
    author_role: "CFO",
    company: "Bharath Mills",
    quote:
      "Finance reporting used to take 2 days every month. With SmartSeyali it's automated and ready in minutes — accurate every time.",
    rating: 5,
    sort_order: 3,
  },
];

export const TENANT_SHOWCASE: TenantShowcase[] = [
  { name: "Patti Kadai", logo_url: "/logos/pattikadai_logo.png" },
  { name: "Menha Boutique", logo_url: "/logos/menha_logo.jpg" },
  { name: "Sparkle Allied Health Science", logo_url: "/logos/sparkle_logo.jpg" },
];

const CATEGORY_LABELS: Record<string, string> = {
  customer: "Customer & Messaging",
  commerce: "Commerce",
  operations: "Operations",
  finance: "Finance",
  people: "People",
};

const title = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

export function categoriesOf(modules: MarketingModule[]) {
  const seen = new Map<string, number>();
  for (const m of modules) seen.set(m.category, (seen.get(m.category) ?? 0) + 1);
  return [
    { value: "all", label: "All Products", count: modules.length },
    ...[...seen.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([value, count]) => ({
        value,
        label: CATEGORY_LABELS[value] ?? title(value),
        count,
      })),
  ];
}
