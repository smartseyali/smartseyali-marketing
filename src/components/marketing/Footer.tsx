import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Shield, ArrowUpRight, Instagram, Facebook } from "lucide-react";
import { SITE_NAME } from "@/lib/seoUtils";
import { MetaVerifiedBadge } from "./MetaVerifiedBadge";

function WhatsAppIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

// The Products column is the live product list; everything else is fixed.
// Built per-render so activating a module in the DB updates the footer too.
function buildLinks(): Record<string, { label: string; href: string }[]> {
  return {
    Services: [
      { label: "E-Commerce / Websites", href: "/#services" },
      { label: "Mobile App Development", href: "/#services" },
      { label: "Instagram DM Automation", href: "/#instaflow" },
    ],
    Legal: [
      { label: "Privacy Policy", href: "/policy" },
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Contact Us", href: "/contact" },
    ],
  };
}

export type FooterProduct = { slug: string; name: string };

export function Footer({ products = [] }: { products?: FooterProduct[] }) {
  const LINKS = buildLinks();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Column: Brand Info & Contact */}
          <div className="lg:col-span-5 space-y-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2.5 group"
              aria-label={`${SITE_NAME} home`}
            >
              <img
                src="/icon.png"
                alt=""
                width={200}
                height={60}
                className="h-10 w-auto object-contain"
              />
              <span className="text-xl font-bold tracking-tight text-white">
                {SITE_NAME}
              </span>
            </Link>
            <p className="text-slate-200 text-sm leading-relaxed max-w-sm">
              Bespoke E-Commerce &amp; Web Development, Mobile Apps, and Official Meta-Verified Instagram Automation. Built for ambitious brands.
            </p>

            <div className="space-y-3 pt-1">
              <a
                href="mailto:support@smartseyali.com"
                className="flex items-center gap-2.5 text-sm text-slate-200 hover:text-white transition-colors group"
              >
                <div className="w-7 h-7 rounded-lg bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-sky-400" />
                </div>
                <span className="font-medium text-white group-hover:text-sky-300 transition-colors">
                  support@smartseyali.com
                </span>
              </a>

              <a
                href="tel:+919047736612"
                className="flex items-center gap-2.5 text-sm text-slate-200 hover:text-white transition-colors group"
              >
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-emerald-400" />
                </div>
                <span className="font-medium text-white group-hover:text-emerald-300 transition-colors">
                  +91 90477 36612
                </span>
              </a>

              <div className="flex items-center gap-2.5 text-sm text-slate-200">
                <div className="w-7 h-7 rounded-lg bg-amber-500/15 border border-amber-400/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-amber-400" />
                </div>
                <span className="font-medium text-slate-200">
                  SR Nagar, Tiruppur, Tamil Nadu
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Services & Legal on top, Meta Badge & Official Channels below */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            {/* Top row: Services & Legal */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-white">
                  Services
                </h3>
                <ul className="space-y-3">
                  {LINKS.Services.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        to={href}
                        className="text-sm font-medium text-slate-200 hover:text-white transition-colors inline-flex items-center group"
                      >
                        <span>{label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 ml-1 text-sky-400 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-widest text-white">
                  Legal
                </h3>
                <ul className="space-y-3">
                  {LINKS.Legal.map(({ label, href }) => (
                    <li key={label}>
                      <Link
                        to={href}
                        className="text-sm font-medium text-slate-200 hover:text-white transition-colors inline-flex items-center group"
                      >
                        <span>{label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 ml-1 text-sky-400 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Bottom row: Meta Verified Tag & Official Channels */}
            <div className="pt-6 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-white block mb-3">
                  Meta Verification
                </span>
                <MetaVerifiedBadge />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-white block mb-3">
                  Official Channels
                </span>
                <div className="flex items-center gap-3.5">
                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/919047736612?text=Hello%20SmartSeyali!"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Official WhatsApp"
                    title="WhatsApp: +91 90477 36612"
                    className="w-11 h-11 rounded-xl bg-[#25D366] text-white flex items-center justify-center shadow-lg shadow-green-500/25 hover:shadow-green-500/40 hover:scale-110 active:scale-95 transition-all duration-200"
                  >
                    <WhatsAppIcon className="w-6 h-6 fill-white" />
                  </a>

                  {/* Instagram */}
                  <a
                    href="https://instagram.com/smartseyali"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Official Instagram"
                    title="Instagram: @smartseyali"
                    className="w-11 h-11 rounded-xl bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white flex items-center justify-center shadow-lg shadow-pink-500/25 hover:shadow-pink-500/40 hover:scale-110 active:scale-95 transition-all duration-200"
                  >
                    <Instagram className="w-6 h-6 text-white stroke-[2.2]" />
                  </a>

                  {/* Facebook */}
                  <a
                    href="https://facebook.com/smartseyali"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Official Facebook"
                    title="Facebook: @smartseyali"
                    className="w-11 h-11 rounded-xl bg-[#1877F2] text-white flex items-center justify-center shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-110 active:scale-95 transition-all duration-200"
                  >
                    <Facebook className="w-6 h-6 text-white fill-white" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/15 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-medium text-slate-300">
            &copy; {currentYear} {SITE_NAME} Tech. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/policy"
              className="text-xs font-medium text-slate-300 hover:text-white transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-slate-500">·</span>
            <Link
              to="/terms"
              className="text-xs font-medium text-slate-300 hover:text-white transition-colors"
            >
              Terms &amp; Conditions
            </Link>
            <span className="hidden md:block w-px h-3 bg-white/20" />
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-white/10 rounded-lg border border-white/15">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-xs font-medium text-slate-200">
                Enterprise-grade security
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
