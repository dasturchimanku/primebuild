"use client";
import { useState, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const PAIRS = [
  {
    before: "/portfolio/photo_2026-06-28_12-49-20.jpg",
    after: "/portfolio/photo_2026-06-28_12-49-20 (2).jpg",
    label: "Badkamer renovatie",
  },
  {
    before: "/portfolio/photo_2026-06-28_12-49-21.jpg",
    after: "/portfolio/photo_2026-06-28_12-49-21 (2).jpg",
    label: "Keuken renovatie",
  },
  {
    before: "/portfolio/photo_2026-06-28_12-49-22.jpg",
    after: "/portfolio/photo_2026-06-28_12-49-22 (2).jpg",
    label: "Woonkamer",
  },
];

function SliderCard({ pair }: { pair: (typeof PAIRS)[0] }) {
  const [pos, setPos] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  const updatePos = useCallback((clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    setPos((x / rect.width) * 100);
  }, []);

  return (
    <div
      ref={sliderRef}
      className="relative w-full aspect-[4/3] overflow-hidden select-none cursor-ew-resize rounded-sm"
      onMouseDown={(e) => { dragging.current = true; updatePos(e.clientX); }}
      onMouseMove={(e) => { if (dragging.current) updatePos(e.clientX); }}
      onMouseUp={() => { dragging.current = false; }}
      onMouseLeave={() => { dragging.current = false; }}
      onTouchStart={(e) => { dragging.current = true; updatePos(e.touches[0].clientX); }}
      onTouchMove={(e) => { if (dragging.current) updatePos(e.touches[0].clientX); }}
      onTouchEnd={() => { dragging.current = false; }}
      aria-label={`Before and after slider: ${pair.label}`}
      role="img"
    >
      {/* After (base) */}
      <Image src={pair.after} alt={`After: ${pair.label}`} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
      {/* Before (clipped) */}
      <div className="absolute inset-0 overflow-hidden" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={pair.before} alt={`Before: ${pair.label}`} fill className="object-cover" sizes="(max-width:768px) 100vw, 50vw" />
        {/* Before label */}
        <div className="absolute top-4 left-4 bg-black/60 text-white text-xs tracking-widest uppercase px-3 py-1.5">
          Voor
        </div>
      </div>
      {/* After label */}
      <div className="absolute top-4 right-4 bg-[#C9A84C]/90 text-white text-xs tracking-widest uppercase px-3 py-1.5">
        Na
      </div>
      {/* Divider line */}
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white shadow-xl pointer-events-none"
        style={{ left: `${pos}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-9 h-9 rounded-full bg-white shadow-xl flex items-center justify-center">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M5 8h6M3 8l2-2M3 8l2 2M11 8l2-2M11 8l2 2" stroke="#0A0A0A" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </div>
      </div>
    </div>
  );
}

export default function BeforeAfter() {
  return (
    <section className="section-padding bg-zinc-50">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase">Transformatie</span>
            <div className="h-px w-8 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-zinc-900 font-light leading-tight mb-4">
            Voor &amp; Na
          </h2>
          <p className="text-zinc-500 text-lg max-w-xl mx-auto font-light">
            Sleep de schuif om de transformatie te zien. Elk project vertelt een verhaal.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PAIRS.map((pair, i) => (
            <motion.div
              key={pair.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.12, duration: 0.6 }}
            >
              <SliderCard pair={pair} />
              <p className="mt-3 text-sm text-zinc-500 tracking-wide text-center">{pair.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
