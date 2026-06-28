"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";

export default function Services() {
  const { t } = useLanguage();
  const s = t.services;

  return (
    <section id="services" className="section-pad bg-background">
      <div className="wrap">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-16">
          {/* Left: header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4 font-sans">{s.eyebrow}</p>
            <h2 className="font-heading font-bold leading-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
              {s.title}
            </h2>
          </motion.div>

          {/* Right: text + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-muted-foreground leading-relaxed font-sans mb-6">
              From complete renovations to specialist work — PrimeBuild Projects handles every detail with precision and care.
            </p>
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-sans text-foreground border-b border-foreground pb-0.5 hover:text-gold hover:border-gold transition-all"
            >
              {t.nav.quote}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
          </motion.div>
        </div>

        {/* Service grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {s.items.map((svc, i) => (
            <motion.div
              key={svc.n}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.06 }}
              className="bg-card group p-8 md:p-10 hover:bg-foreground transition-colors duration-300 cursor-default"
            >
              <span className="block font-sans text-xs tracking-[0.3em] text-gold mb-5">{svc.n}</span>
              <h3 className="font-heading font-bold text-xl md:text-2xl text-foreground group-hover:text-white transition-colors mb-3">
                {svc.title}
              </h3>
              <p className="text-sm text-muted-foreground group-hover:text-white/50 transition-colors leading-relaxed font-sans">
                {svc.desc}
              </p>
              <div className="mt-6 w-6 h-px bg-gold opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>
          ))}
        </div>

        {/* Photo strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-12 grid grid-cols-3 gap-2 h-44 sm:h-56 overflow-hidden"
        >
          {[
            "/portfolio/photo_2026-06-28_12-49-36.jpg",
            "/portfolio/photo_2026-06-28_12-49-33.jpg",
            "/portfolio/photo_2026-06-28_12-49-30.jpg",
          ].map((src, i) => (
            <div key={i} className="relative overflow-hidden">
              <Image
                src={src}
                alt={`Renovation work ${i + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 33vw, 25vw"
                loading="lazy"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
