"use client";
import { motion } from "framer-motion";

const COMPANIES = [
  { name: "Bouwmaat", abbr: "BM" },
  { name: "GAMMA", abbr: "GMA" },
  { name: "Karwei", abbr: "KAR" },
  { name: "Saint-Gobain", abbr: "SG" },
  { name: "Knauf", abbr: "KNF" },
  { name: "Hansgrohe", abbr: "HGR" },
  { name: "Villeroy & Boch", abbr: "V&B" },
  { name: "Duravit", abbr: "DRV" },
];

export default function TrustedCompanies() {
  return (
    <section
      className="py-14 bg-zinc-50 border-y border-zinc-100 overflow-hidden"
      aria-label="Trusted suppliers"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-xs tracking-[0.4em] uppercase text-zinc-400 mb-8"
        >
          Onze leveranciers & partners
        </motion.p>

        {/* Infinite scroll marquee */}
        <div className="relative flex overflow-hidden gap-0" aria-hidden="true">
          {[0, 1].map((i) => (
            <motion.div
              key={i}
              animate={{ x: [0, "-50%"] }}
              transition={{ duration: 20, ease: "linear", repeat: Infinity }}
              className="flex shrink-0 items-center gap-16"
            >
              {COMPANIES.map((c) => (
                <div
                  key={`${i}-${c.name}`}
                  className="flex items-center gap-2 text-zinc-400 hover:text-zinc-700 transition-colors duration-300 whitespace-nowrap"
                  title={c.name}
                >
                  <div className="w-8 h-8 rounded-full border border-zinc-300 flex items-center justify-center text-[9px] font-bold tracking-wider">
                    {c.abbr}
                  </div>
                  <span className="text-sm font-medium tracking-wide">{c.name}</span>
                </div>
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
