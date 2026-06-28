"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";

function FAQItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="border-b border-border"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex items-start justify-between w-full text-left py-5 gap-6 group"
        aria-expanded={open}
      >
        <span className={`font-heading text-base md:text-lg transition-colors ${open ? "text-gold" : "text-foreground group-hover:text-gold"}`}>
          {q}
        </span>
        <span
          className={`shrink-0 w-7 h-7 border flex items-center justify-center transition-all mt-0.5 ${
            open ? "border-gold text-gold bg-gold/5" : "border-border text-muted-foreground"
          }`}
          aria-hidden="true"
        >
          {open ? (
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M1.5 5.5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="11" height="11" viewBox="0 0 11 11" fill="none">
              <path d="M5.5 1.5v8M1.5 5.5h8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
            </svg>
          )}
        </span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm text-muted-foreground leading-relaxed font-sans">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const { t } = useLanguage();
  const f = t.faq;
  const half = Math.ceil(f.items.length / 2);

  return (
    <section id="faq" className="section-pad bg-muted">
      <div className="wrap">
        <div className="grid lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Left: heading + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:sticky lg:top-28 self-start"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4 font-sans">{f.eyebrow}</p>
            <h2
              className="font-heading font-bold leading-tight mb-6"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}
            >
              {f.title}
            </h2>
            <p className="text-sm text-muted-foreground leading-relaxed font-sans mb-8">
              Don&apos;t see your question? Get in touch — we&apos;re happy to help.
            </p>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-foreground text-white text-sm tracking-wide font-sans transition-all hover:bg-gold"
            >
              {t.nav.contact}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>

          {/* Right: 2-column accordion on lg */}
          <div className="lg:col-span-2 grid sm:grid-cols-2 gap-x-10">
            <div>
              {f.items.slice(0, half).map((item, i) => (
                <FAQItem key={item.q} q={item.q} a={item.a} index={i} />
              ))}
            </div>
            <div>
              {f.items.slice(half).map((item, i) => (
                <FAQItem key={item.q} q={item.q} a={item.a} index={half + i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
