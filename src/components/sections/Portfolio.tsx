"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageContext";

interface Project {
  src: string;
  cat: "kitchen" | "bathroom" | "living" | "flooring" | "painting";
}

const PROJECTS: Project[] = [
  { src: "/portfolio/photo_2026-06-28_12-49-35.jpg", cat: "kitchen" },
  { src: "/portfolio/photo_2026-06-28_12-49-33.jpg", cat: "bathroom" },
  { src: "/portfolio/photo_2026-06-28_12-49-32.jpg", cat: "living" },
  { src: "/portfolio/photo_2026-06-28_12-49-30.jpg", cat: "flooring" },
  { src: "/portfolio/photo_2026-06-28_12-49-31.jpg", cat: "painting" },
  { src: "/portfolio/photo_2026-06-28_12-49-36.jpg", cat: "kitchen" },
  { src: "/portfolio/photo_2026-06-28_12-49-26.jpg", cat: "bathroom" },
  { src: "/portfolio/photo_2026-06-28_12-49-28.jpg", cat: "living" },
  { src: "/portfolio/photo_2026-06-28_12-49-27.jpg", cat: "kitchen" },
  { src: "/portfolio/photo_2026-06-28_12-49-34.jpg", cat: "bathroom" },
  { src: "/portfolio/photo_2026-06-28_12-49-43.jpg", cat: "bathroom" },
  { src: "/portfolio/photo_2026-06-28_12-49-42.jpg", cat: "kitchen" },
  { src: "/portfolio/photo_2026-06-28_12-49-45.jpg", cat: "flooring" },
  { src: "/portfolio/photo_2026-06-28_12-49-41.jpg", cat: "painting" },
  { src: "/portfolio/photo_2026-06-28_12-49-47.jpg", cat: "living" },
  { src: "/portfolio/photo_2026-06-28_12-49-48.jpg", cat: "living" },
];

export default function Portfolio() {
  const { t } = useLanguage();
  const p = t.portfolio;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const catLabel: Record<Project["cat"], string> = {
    kitchen: p.kitchen,
    bathroom: p.bathroom,
    living: p.living,
    flooring: p.flooring,
    painting: p.painting,
  };

  const prev = useCallback(
    () => setCurrent((c) => (c - 1 + PROJECTS.length) % PROJECTS.length),
    []
  );
  const next = useCallback(() => setCurrent((c) => (c + 1) % PROJECTS.length), []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 5000);
    return () => clearInterval(id);
  }, [paused, next]);

  const thumb = (offset: number) => PROJECTS[(current + offset + PROJECTS.length) % PROJECTS.length];

  return (
    <section id="portfolio" className="bg-foreground py-20 md:py-28">
      <div className="wrap">
        {/* Header row */}
        <div className="flex items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-gold mb-3 font-sans">{p.eyebrow}</p>
            <h2 className="font-heading font-bold text-white" style={{ fontSize: "clamp(1.8rem, 3.5vw, 3rem)" }}>
              {p.title}
            </h2>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="text-sm text-white/30 font-sans hidden sm:block">
              {String(current + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <button
              onClick={prev}
              className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-colors"
              aria-label="Previous project"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              onClick={next}
              className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/60 hover:text-white hover:border-white/60 transition-colors"
              aria-label="Next project"
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Main image */}
        <div
          className="relative w-full overflow-hidden bg-white/5"
          style={{ height: "clamp(260px, 55vw, 600px)" }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, scale: 1.03 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={PROJECTS[current].src}
                alt={catLabel[PROJECTS[current].cat]}
                fill
                className="object-cover"
                quality={90}
                sizes="(max-width: 768px) 100vw, 90vw"
                priority={current === 0}
              />
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

              {/* Labels */}
              <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6 md:p-8">
                <div>
                  <span className="inline-block bg-gold text-white text-xs tracking-widest uppercase px-3 py-1.5 font-sans mb-2">
                    {catLabel[PROJECTS[current].cat]}
                  </span>
                  <p className="font-heading font-bold text-white text-xl md:text-2xl">
                    PrimeBuild Projects
                  </p>
                </div>
                <div className="text-right hidden sm:block">
                  <p className="text-white/40 text-xs tracking-wide uppercase font-sans">Zoetermeer, NL</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Thumbnail strip */}
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-2">
          {[0, 1, 2, 3, 4, 5].map((offset) => {
            const idx = (current + offset + PROJECTS.length) % PROJECTS.length;
            const isActive = offset === 0;
            return (
              <button
                key={offset}
                onClick={() => setCurrent(idx)}
                className={`relative aspect-4/3 overflow-hidden transition-all duration-200 ${
                  isActive ? "ring-2 ring-gold ring-offset-2 ring-offset-foreground" : "opacity-40 hover:opacity-70"
                }`}
                aria-label={`Go to project ${idx + 1}`}
              >
                <Image
                  src={PROJECTS[idx].src}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="15vw"
                  loading="lazy"
                />
              </button>
            );
          })}
        </div>

        {/* Progress dots */}
        <div className="flex justify-center gap-1.5 mt-6">
          {PROJECTS.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === current ? "20px" : "5px",
                height: "5px",
                backgroundColor: i === current ? "var(--gold)" : "rgba(255,255,255,0.2)",
              }}
              aria-label={`Project ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
