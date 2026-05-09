"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { NAV_LINKS, MOBILE_NAV_LINKS } from "@/lib/constants";
import { LanguageToggle, useI18n, NAV_LINK_KEYS } from "@/lib/i18n";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { t } = useI18n();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsOpen(false);
  }, [pathname]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-bg/90 backdrop-blur-xl border-b border-border shadow-lg shadow-black/20"
            : "bg-transparent"
        }`}
        style={{ height: "var(--nav-h)" }}
      >
        <div className="section-inner h-full flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 text-lg font-bold font-[family-name:var(--font-display)] group"
            id="nav-logo"
          >
            <span className="w-2 h-2 rounded-full bg-accent group-hover:shadow-[0_0_12px_var(--color-accent)] transition-shadow duration-300" />
            <span className="text-text">
              Ghid
              <span className="text-accent">Bursa</span>
              .ro
            </span>
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors duration-200 ${
                    pathname === link.href
                      ? "text-accent bg-accent-dim"
                      : "text-text-secondary hover:text-text hover:bg-white/5"
                  }`}
                >
                  {NAV_LINK_KEYS[link.href] ? t(NAV_LINK_KEYS[link.href]) : link.label}
                </Link>
              </li>
            ))}
            <li className="ml-1">
              <LanguageToggle />
            </li>
            <li className="ml-1">
              <Link
                href="/brokeri"
                className="inline-flex items-center gap-1 px-4 py-2 text-sm font-bold text-bg bg-accent rounded-lg hover:bg-accent/90 transition-all duration-200 hover:shadow-glow-accent"
                id="nav-cta"
              >
                {t("nav.compare")}
              </Link>
            </li>
          </ul>

          {/* Mobile hamburger */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-lg text-text-secondary hover:text-text hover:bg-white/5 transition-colors"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            id="hamburger-btn"
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="absolute right-0 top-0 bottom-0 w-80 max-w-[85vw] bg-bg-raised border-l border-border flex flex-col"
            >
              {/* Menu Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <span className="text-sm font-bold text-text-secondary uppercase tracking-wider">
                  {t("nav.menu")}
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 flex items-center justify-center rounded-lg text-text-secondary hover:text-text hover:bg-white/5"
                  aria-label="Close menu"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Menu Links */}
              <div className="flex-1 overflow-y-auto py-4 px-3">
                {MOBILE_NAV_LINKS.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.04 }}
                  >
                    <Link
                      href={link.href}
                      className={`block px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                        pathname === link.href
                          ? "text-accent bg-accent-dim"
                          : "text-text-secondary hover:text-text hover:bg-white/5"
                      }`}
                    >
                      {NAV_LINK_KEYS[link.href] ? t(NAV_LINK_KEYS[link.href]) : link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Menu CTA */}
              <div className="p-4 border-t border-border">
                <Link
                  href="/brokeri"
                  className="flex items-center justify-center gap-2 w-full py-3 text-sm font-bold text-bg bg-accent rounded-xl hover:bg-accent/90 transition-all"
                  onClick={() => setIsOpen(false)}
                >
                  {t("nav.compare")}
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
