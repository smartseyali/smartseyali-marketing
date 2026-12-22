import { HomeContent } from "@/components/marketing/HomeContent";
import { usePageSeo, softwareApplicationJsonLd, faqPageJsonLd } from "@/lib/seo";
import {
  PLATFORM_TESTIMONIALS,
  SYSTEM_MODULES,
  TENANT_SHOWCASE,
} from "@/data/marketingData";

const homeFaqs = [
  {
    question: "Is InstaFlow officially approved and verified by Meta?",
    answer:
      "Yes. InstaFlow connects strictly via official Meta Graph API v21.0 Webhooks and OAuth protocols. Your Instagram business account remains 100% compliant and secure without any risk of shadowbans or credential leakage.",
  },
  {
    question: "Does SmartSeyali build native iOS and Android mobile apps for e-commerce?",
    answer:
      "Yes. We engineer high-performance native mobile apps with instant push notifications, 1-click checkout, payment gateways (Razorpay, UPI), and automated inventory synchronization for Shopify, WooCommerce, and custom backends.",
  },
  {
    question: "Can I automate WhatsApp and Instagram DM sales simultaneously?",
    answer:
      "Yes. SmartSeyali connects your sales channels into one unified inbox, enabling automated keyword triggers, abandoned cart recovery, comment-to-DM conversion funnels, and WhatsApp dispatch tracking.",
  },
  {
    question: "Where is SmartSeyali located and how do you support clients?",
    answer:
      "SmartSeyali Tech is headquartered in Tiruppur, Tamil Nadu, serving 50+ growing retail, textile, and direct-to-consumer (D2C) brands across India with dedicated engineering support and direct WhatsApp assistance.",
  },
];

export default function HomePage() {
  usePageSeo({
    title: "SmartSeyali — E-Commerce, Mobile Apps & Instagram Automation Studio",
    description:
      "We engineer high-performance e-commerce websites, native iOS & Android mobile apps, and official Meta-verified Instagram DM automations. Trusted by Pattikadai, Menha Boutique, and Sparkle AHS.",
    path: "/",
    keywords: [
      "ecommerce website development Tiruppur",
      "Instagram DM automation India",
      "InstaFlow app",
      "Shopify mobile app builder India",
      "custom software development Tamil Nadu",
      "WhatsApp business API integration",
      "Meta verified developer",
    ],
  });

  const instaFlowSchema = softwareApplicationJsonLd({
    name: "InstaFlow — Instagram DM Automation & Funnel Studio",
    description:
      "Official Meta-verified Instagram DM automation, comment-to-DM sales funnels, and automated order booking for e-commerce brands.",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Android, iOS, Web",
    offers: { price: "1499", priceCurrency: "INR" },
    rating: { ratingValue: "4.9", reviewCount: "52" },
  });

  const faqsSchema = faqPageJsonLd(homeFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(instaFlowSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqsSchema) }}
      />
      <HomeContent
        systemModules={SYSTEM_MODULES}
        tenants={TENANT_SHOWCASE}
        testimonials={PLATFORM_TESTIMONIALS}
      />
    </>
  );
}
