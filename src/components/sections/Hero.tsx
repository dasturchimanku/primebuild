"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageContext";

const HERO_IMAGES = [
  { src: "/portfolio/photo_2026-06-28_12-49-35.jpg", alt: "Kitchen renovation" },
  { src: "/portfolio/photo_2026-06-28_12-49-33.jpg", alt: "Bathroom renovation" },
  { src: "/portfolio/photo_2026-06-28_12-49-36.jpg", alt: "Kitchen island" },
  { src: "/portfolio/photo_2026-06-28_12-49-26.jpg", alt: "Luxury bathroom" },
  { src: "/portfolio/photo_2026-06-28_12-49-44.jpg", alt: "Bathroom detail" },
  { src: "/portfolio/photo_2026-06-28_12-49-30.jpg", alt: "Flooring project" },
];

const INTERVAL = 5000;

export default function Hero() {
  const { t } = useLanguage();
  const h = t.hero;
  const [line1, line2] = h.headline.split("\n");
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setImgIdx((i) => (i + 1) % HERO_IMAGES.length);
    }, INTERVAL);
    return () => clearInterval(id);
  }, []);

  return (
    <section id="hero" className="flex flex-col lg:flex-row min-h-screen pt-18">
      {/* Image panel — top on mobile, right on desktop */}
      <div className="relative h-64 sm:h-80 lg:h-auto lg:flex-1 order-1 lg:order-2 overflow-hidden">
        <AnimatePresence mode="sync">
          {HERO_IMAGES.map((img, i) =>
            i === imgIdx ? (
              <motion.div
                key={img.src}
                initial={{ opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1.02 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 0.9, ease: "easeInOut" },
                  scale: { duration: INTERVAL / 1000, ease: "linear" },
                }}
                className="absolute inset-0"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  priority={i === 0}
                  quality={90}
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>
            ) : null
          )}
        </AnimatePresence>

        {/* Stat card */}
        <div className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-5 py-4 shadow-xl z-10 hidden sm:block">
          <p className="font-heading text-3xl font-bold text-foreground">500+</p>
          <p className="text-xs tracking-wide uppercase text-muted-foreground font-sans mt-0.5">
            {h.s2l}
          </p>
        </div>

        {/* Image indicator dots */}
        <div className="absolute bottom-6 right-6 flex gap-1.5 z-10">
          {HERO_IMAGES.map((_, i) => (
            <button
              key={i}
              onClick={() => setImgIdx(i)}
              aria-label={`Show image ${i + 1}`}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === imgIdx ? "20px" : "6px",
                height: "6px",
                backgroundColor: i === imgIdx ? "white" : "rgba(255,255,255,0.45)",
              }}
            />
          ))}
        </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-white/10 z-10">
          <motion.div
            key={imgIdx}
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: INTERVAL / 1000, ease: "linear" }}
            className="h-full bg-gold"
          />
        </div>
      </div>

      {/* Content — dark panel */}
      <div className="bg-foreground lg:w-[52%] flex items-center order-2 lg:order-1">
        <div className="px-8 sm:px-12 lg:px-16 py-16 lg:py-20 max-w-xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs tracking-[0.35em] uppercase text-gold mb-6 font-sans"
          >
            {h.eyebrow}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-heading font-bold leading-none tracking-tight mb-6"
            style={{ fontSize: "clamp(2.6rem, 5vw, 5rem)" }}
          >
            <span className="text-white block">{line1}</span>
            <em className="text-gold not-italic block">{line2}</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/60 text-base md:text-lg leading-relaxed font-sans mb-10"
          >
            {h.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3"
          >
            <Link
              href="#portfolio"
              className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gold text-white text-sm tracking-wide font-sans transition-all hover:bg-gold-dark"
            >
              {h.primary}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link
              href="#contact"
              className="inline-flex items-center justify-center px-7 py-3.5 border border-white/20 text-white text-sm tracking-wide font-sans transition-all hover:border-white/50 hover:bg-white/5"
            >
              {h.secondary}
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="grid grid-cols-3 gap-6 mt-14 pt-8 border-t border-white/10"
          >
            {([
              [h.s1v, h.s1l],
              [h.s2v, h.s2l],
              [h.s3v, h.s3l],
            ] as [string, string][]).map(([val, label]) => (
              <div key={label}>
                <p className="font-heading text-3xl font-bold text-white">{val}</p>
                <p className="text-xs tracking-wide uppercase text-white/40 font-sans mt-0.5">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
