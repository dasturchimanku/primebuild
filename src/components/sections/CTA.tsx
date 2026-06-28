"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

export default function CTA() {
  return (
    <section className="relative py-24 md:py-36 overflow-hidden" aria-label="Call to action">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/portfolio/photo_2026-06-28_12-49-45.jpg"
          alt="Premium renovation background"
          fill
          className="object-cover"
          sizes="100vw"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/80" />
      </div>

      <div className="relative z-10 container-luxury text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "circOut" }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase">Klaar om te beginnen?</span>
            <div className="h-px w-12 bg-[#C9A84C]" />
          </div>

          <h2 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white font-light leading-tight mb-6 max-w-3xl mx-auto">
            Transformeer uw woning vandaag nog
          </h2>

          <p className="text-white/70 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-light">
            Vraag uw gratis, vrijblijvende offerte aan en ontdek wat PrimeBuild Projects
            voor uw thuis kan betekenen.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="#contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 bg-[#C9A84C] text-white text-sm tracking-widest uppercase font-medium hover:bg-[#b8922e] transition-all duration-300 hover:-translate-y-0.5 shadow-xl"
            >
              Gratis offerte aanvragen
            </Link>
            <a
              href="tel:+31645992201"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 border border-white/40 text-white text-sm tracking-widest uppercase hover:border-white hover:bg-white/10 transition-all duration-300"
            >
              +31 645 992 201
            </a>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="mt-10 text-white/40 text-xs tracking-widest uppercase"
          >
            Gratis adviesgesprek · Geen verplichtingen · Reactie binnen 24 uur
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
