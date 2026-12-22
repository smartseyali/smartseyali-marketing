import { PricingContent } from "@/components/marketing/PricingContent";
import {
  usePageSeo,
  organizationJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
} from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/seoUtils";

const productJsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: `${SITE_NAME} — WhatsApp & Instagram Automation`,
  description:
    "WhatsApp Business API and Instagram automation on the official Meta Cloud API. Shared inbox, broadcasts, comment-to-DM, and an Instagram-to-WhatsApp funnel bridge.",
  brand: { "@type": "Brand", name: SITE_NAME },
  offers: [
    {
      "@type": "Offer",
      name: "Free",
      price: "0",
      priceCurrency: "INR",
      url: `${SITE_URL}/pricing/`,
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Growth",
      price: "1499",
      priceCurrency: "INR",
      url: `${SITE_URL}/pricing/`,
      availability: "https://schema.org/InStock",
    },
    {
      "@type": "Offer",
      name: "Pro",
      price: "3499",
      priceCurrency: "INR",
      url: `${SITE_URL}/pricing/`,
      availability: "https://schema.org/InStock",
    },
  ],
};

const pricingFaqs = [
  {
    question: "Are there any hidden setup fees or contracts?",
    answer:
      "No. All SmartSeyali plans are month-to-month with 0 setup fees, 0% markup on official Meta message rates, and can be cancelled at any time without penalty.",
  },
  {
    question: "Do you provide GST invoices for business input tax credit?",
    answer:
      "Yes. All paid subscriptions generate valid GST invoices containing your business GSTIN so you can claim full input tax credit (ITC) under Indian tax laws.",
  },
  {
    question: "What payment methods are supported?",
    answer:
      "We support all Indian payment options including UPI (Google Pay, PhonePe, Paytm), Net Banking, RuPay, Visa, Mastercard, and corporate credit cards.",
  },
];

export default function PricingPage() {
  usePageSeo({
    title: "Pricing",
    description:
      "WhatsApp Business API and Instagram automation for Indian SMBs. 0% markup on Meta message rates, chatbot bundled free. Plans from ₹0.",
    path: "/pricing/",
    keywords: [
      "WhatsApp API pricing India",
      "Instagram automation pricing",
      "Meta Cloud API costs",
      "GST invoice SaaS pricing",
      "InstaFlow pricing",
    ],
  });

  const breadcrumbs = breadcrumbJsonLd([{ name: "Pricing", path: "/pricing/" }]);
  const faqSchema = faqPageJsonLd(pricingFaqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <PricingContent />
    </>
  );
}
