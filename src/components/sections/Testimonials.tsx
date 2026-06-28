"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";

function Stars({ white = false }: { white?: boolean }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill={white ? "white" : "var(--gold)"} aria-hidden="true">
          <path d="M7 1l1.545 3.13L12 4.635l-2.5 2.435.59 3.44L7 8.89l-3.09 1.62.59-3.44L2 4.635l3.455-.505L7 1z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const { t } = useLanguage();
  const r = t.reviews;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  const next = useCallback(() => setCurrent((c) => (c + 1) % r.items.length), [r.items.length]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + r.items.length) % r.items.length), [r.items.length]);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, 6000);
    return () => clearInterval(id);
  }, [paused, next]);

  const review = r.items[current];

  return (
    <section id="testimonials" className="bg-foreground py-20 md:py-28">
      <div className="wrap">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left — heading + Google badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4 font-sans">{r.eyebrow}</p>
            <h2
              className="font-heading font-bold text-white leading-tight mb-8"
              style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}
            >
              {r.title}
            </h2>

            {/* Google badge */}
            <div className="inline-flex items-center gap-3 border border-white/10 bg-white/5 px-5 py-3 mb-8">
              <svg width="18" height="18" viewBox="0 0 24 24" aria-label="Google">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold text-sm">4.9</span>
                  <Stars white />
                </div>
                <p className="text-white/40 text-xs font-sans mt-0.5">{r.rating}</p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                className="w-11 h-11 border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/50 transition-colors"
                aria-label="Previous review"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M10 3.5L5.5 8L10 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </button>
              <button
                onClick={next}
                className="w-11 h-11 border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/50 transition-colors"
                aria-label="Next review"
              >
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <path d="M6 3.5L10.5 8L6 12.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </button>
              <span className="text-white/30 text-sm font-sans ml-1">
                {String(current + 1).padStart(2, "0")} / {String(r.items.length).padStart(2, "0")}
              </span>
            </div>
          </motion.div>

          {/* Right — review card */}
          <div
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="bg-white/5 border border-white/10 p-8 md:p-10"
              >
                {/* Quote mark */}
                <div className="text-gold/30 font-heading font-bold text-8xl leading-none mb-2 select-none" aria-hidden="true">
                  &ldquo;
                </div>
                <blockquote className="font-heading text-lg md:text-xl text-white/85 leading-relaxed mb-8 -mt-6">
                  {review.text}
                </blockquote>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-sans font-medium text-white text-sm">{review.name}</p>
                    <p className="font-sans text-xs text-white/40 mt-0.5">{review.location} &middot; {review.project}</p>
                  </div>
                  <Stars />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Progress dots */}
            <div className="flex gap-1.5 mt-4">
              {r.items.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === current ? "18px" : "5px",
                    height: "5px",
                    backgroundColor: i === current ? "var(--gold)" : "rgba(255,255,255,0.15)",
                  }}
                  aria-label={`Review ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
