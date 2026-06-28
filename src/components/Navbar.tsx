"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Link from "next/link";
import Logo from "./Logo";
import { useLanguage, Language } from "./LanguageContext";

const LANG_LABELS: Record<Language, string> = { en: "EN", nl: "NL", es: "ES", tr: "TR" };
const LANGS: Language[] = ["en", "nl", "es", "tr"];

export default function Navbar() {
  const { lang, setLang, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const navLinks = [
    { label: t.nav.services, href: "#services" },
    { label: t.nav.portfolio, href: "#portfolio" },
    { label: t.nav.about, href: "#why" },
    { label: t.nav.contact, href: "#contact" },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled || menuOpen
            ? "bg-white shadow-sm border-b border-border"
            : "bg-white/95 backdrop-blur-sm border-b border-border/50"
        }`}
      >
        <div className="wrap flex items-center justify-between h-18">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Main navigation">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-sans text-foreground/70 hover:text-foreground transition-colors relative group"
              >
                {link.label}
                <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-gold transition-all duration-200 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            {/* Language picker */}
            <div className="relative">
              <button
                onClick={() => setLangOpen(!langOpen)}
                onBlur={() => setTimeout(() => setLangOpen(false), 150)}
                className="flex items-center gap-1 text-xs tracking-widest uppercase px-3 py-2 text-foreground/60 hover:text-foreground border border-transparent hover:border-border transition-all rounded-sm"
              >
                {LANG_LABELS[lang]}
                <svg width="9" height="9" viewBox="0 0 9 9" fill="none" className={`transition-transform ${langOpen ? "rotate-180" : ""}`}>
                  <path d="M1.5 3L4.5 6L7.5 3" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.12 }}
                    className="absolute top-full right-0 mt-1 bg-white border border-border shadow-lg z-50 py-1 w-20"
                  >
                    {LANGS.map((l) => (
                      <button
                        key={l}
                        onMouseDown={() => { setLang(l); setLangOpen(false); }}
                        className={`block w-full text-left px-4 py-2 text-xs tracking-widest uppercase transition-colors hover:bg-muted ${
                          lang === l ? "text-gold font-medium" : "text-foreground"
                        }`}
                      >
                        {LANG_LABELS[l]}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-gold text-white text-sm font-sans tracking-wide transition-all hover:bg-gold-dark shadow-sm"
            >
              {t.nav.quote}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-foreground transition-all duration-200 origin-center ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-foreground transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-foreground transition-all duration-200 origin-center ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>
      </header>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 bg-white pt-20 px-6 flex flex-col"
          >
            <nav className="flex flex-col gap-6 py-8 border-b border-border">
              {navLinks.map((link, i) => (
                <motion.div key={link.href} initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    className="block font-heading text-3xl font-bold text-foreground hover:text-gold transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="mt-6 flex flex-col gap-4">
              <div className="flex gap-2">
                {LANGS.map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`px-4 py-2 text-xs tracking-widest uppercase border transition-all ${
                      lang === l ? "border-gold bg-gold text-white" : "border-border text-muted-foreground"
                    }`}
                  >
                    {LANG_LABELS[l]}
                  </button>
                ))}
              </div>
              <Link
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="text-center py-4 bg-gold text-white text-sm tracking-widest uppercase font-sans"
              >
                {t.nav.quote}
              </Link>
              <div className="pt-2 text-sm text-muted-foreground font-sans space-y-1">
                <a href="tel:+31645992201" className="block hover:text-foreground transition-colors">+31 645 992 201</a>
                <a href="mailto:Info@primebuildprojects.nl" className="block hover:text-foreground transition-colors">Info@primebuildprojects.nl</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
