import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  ArrowRight,
  ChevronDown,
  Calculator,
  LayoutGrid,
  Phone,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { moduleIcon } from "@/config/moduleIcons";

export type NavProduct = { slug: string; name: string; tagline: string };

// Built from the live product list, plus the two utility links that are not
// products. No Compare entry: comparisons now live on each product page.
function productsMenu(products: NavProduct[]) {
  return [
    ...products.map((p) => ({
      label: p.name,
      desc: p.tagline,
      icon: moduleIcon(p.slug),
      href: `/products/${p.slug}/`,
    })),
    { label: "All products", desc: "Everything we build, side by side", icon: LayoutGrid, href: "/products/" },
    { label: "Cost calculator", desc: "What Meta will actually charge you", icon: Calculator, href: "/pricing/" },
  ];
}

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/#services" },
  { name: "Clients", href: "/#clients" },
  { name: "InstaFlow", href: "/#instaflow" },
  { name: "Contact", href: "/contact" },
];

export function Navbar({ products = [] }: { products?: NavProduct[] }) {
  const PRODUCTS_MENU = productsMenu(products);
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const productsRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        productsRef.current &&
        !productsRef.current.contains(e.target as Node)
      ) {
        setProductsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav
      aria-label="Main"
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-white border-b border-gray-200 shadow-sm"
          : "bg-white/95 backdrop-blur-md border-b border-transparent",
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18">
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0"
            aria-label="SmartSeyali home"
          >
            <img
              src="/logo.png"
              alt="SmartSeyali"
              width={300}
              height={90}
              style={{ height: "45px", width: "auto" }}
              className="object-contain"
            />
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                className={cn(
                  "px-4 py-2 text-sm font-medium rounded transition-colors",
                  pathname === link.href
                    ? "text-blue-600 bg-blue-50"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50",
                )}
              >
                {link.name}
              </Link>
            ))}

            <div ref={productsRef} className="relative">
              <button
                type="button"
                onClick={() => setProductsOpen((v) => !v)}
                aria-expanded={productsOpen}
                aria-haspopup="true"
                className={cn(
                  "flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded transition-colors",
                  productsOpen || pathname.startsWith("/products")
                    ? "text-blue-600 bg-blue-50"
                    : "text-gray-600 hover:text-gray-900 hover:bg-gray-50",
                )}
              >
                Products
                <ChevronDown
                  className={cn(
                    "w-3.5 h-3.5 transition-transform duration-200",
                    productsOpen && "rotate-180",
                  )}
                />
              </button>

              <AnimatePresence>
                {productsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-[520px] bg-white border border-gray-200 rounded-xl shadow-xl p-4"
                  >
                    <p className="text-[10px] font-semibold uppercase tracking-widest text-gray-500 px-2 mb-3">
                      All Modules
                    </p>
                    <div className="grid grid-cols-2 gap-1">
                      {PRODUCTS_MENU.map(
                        ({ label, desc, icon: Icon, href }) => (
                          <Link
                            key={label}
                            to={href}
                            className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors group"
                          >
                            <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center shrink-0 group-hover:bg-blue-600 transition-colors">
                              <Icon className="w-4 h-4 text-blue-600 group-hover:text-white transition-colors" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                                {label}
                              </p>
                              <p className="text-xs text-gray-500">{desc}</p>
                            </div>
                          </Link>
                        ),
                      )}
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-100 px-2">
                      <Link
                        to="/products"
                        className="flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors"
                      >
                        View all products <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Action: Call Contact Icon Button (Directs to Call on Click) */}
          <div className="flex items-center gap-2.5">
            <a
              href="tel:+919047736612"
              aria-label="Call +91 90477 36612"
              title="Call SmartSeyali"
              className="w-10 h-10 rounded-xl bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white border border-blue-200/80 hover:border-blue-600 flex items-center justify-center transition-all duration-200 shadow-xs hover:scale-105 active:scale-95"
            >
              <Phone className="w-4 h-4" />
            </a>

            {/* Mobile hamburger menu toggle */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl hover:bg-gray-100 border border-transparent hover:border-gray-200 transition-colors"
            >
              {isOpen ? (
                <X className="h-5 w-5 text-gray-700" />
              ) : (
                <Menu className="h-5 w-5 text-gray-700" />
              )}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-white border-t border-gray-100"
          >
            <div className="px-4 py-5 space-y-1">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className={cn(
                    "block px-4 py-2.5 rounded text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "text-blue-600 bg-blue-50"
                      : "text-gray-600 hover:bg-gray-50",
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/products"
                className="block px-4 py-2.5 rounded text-sm font-medium text-gray-600 hover:bg-gray-50"
              >
                Products
              </Link>
              <div className="pt-4 border-t border-gray-100 mt-3">
                <a
                  href="tel:+919047736612"
                  className="flex items-center justify-center gap-2 w-full h-11 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm shadow-sm transition-all"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call +91 90477 36612</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
