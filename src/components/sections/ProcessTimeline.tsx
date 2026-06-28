"use client";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const STEPS = [
  {
    num: "01",
    title: "Gratis Consultatie",
    desc: "We plannen een vrijblijvend gesprek bij u thuis om uw wensen, budget en tijdlijn te bespreken.",
  },
  {
    num: "02",
    title: "Offerte & Planning",
    desc: "U ontvangt een gedetailleerde offerte met transparante prijzen en een realistische planning.",
  },
  {
    num: "03",
    title: "Ontwerp & Materialen",
    desc: "Onze ontwerpers helpen u bij de materiaalkeuze, kleuren en detailafwerking.",
  },
  {
    num: "04",
    title: "Uitvoering",
    desc: "Ons vakkundige team voert het werk uit met minimale overlast en maximale precisie.",
  },
  {
    num: "05",
    title: "Kwaliteitscontrole",
    desc: "Elk detail wordt geïnspecteerd voordat we u het project opleveren.",
  },
  {
    num: "06",
    title: "Oplevering & Garantie",
    desc: "U ontvangt uw gerenoveerde woning inclusief 2 jaar garantie op alle werkzaamheden.",
  },
];

function Step({ step, i }: { step: (typeof STEPS)[0]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.7, delay: i * 0.1 }}
      className={`flex items-start gap-6 md:gap-10 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
    >
      {/* Number */}
      <div className="flex-shrink-0 flex flex-col items-center">
        <div className="w-14 h-14 rounded-full border-2 border-[#C9A84C] flex items-center justify-center">
          <span className="font-heading text-lg text-[#C9A84C] font-light">{step.num}</span>
        </div>
        {i < STEPS.length - 1 && (
          <motion.div
            initial={{ scaleY: 0 }}
            animate={inView ? { scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: i * 0.1 + 0.3 }}
            style={{ transformOrigin: "top" }}
            className="w-px h-16 md:h-24 bg-gradient-to-b from-[#C9A84C]/60 to-transparent mt-2"
          />
        )}
      </div>
      {/* Content */}
      <div className="pb-12 md:pb-0 md:max-w-md">
        <h3 className="font-heading text-2xl md:text-3xl font-medium text-zinc-900 mb-3">{step.title}</h3>
        <p className="text-zinc-500 leading-relaxed">{step.desc}</p>
      </div>
    </motion.div>
  );
}

export default function ProcessTimeline() {
  return (
    <section id="process" className="section-padding bg-zinc-50">
      <div className="container-luxury">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16 md:mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="h-px w-8 bg-[#C9A84C]" />
            <span className="text-[#C9A84C] text-xs tracking-[0.4em] uppercase">Werkproces</span>
            <div className="h-px w-8 bg-[#C9A84C]" />
          </div>
          <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl text-zinc-900 font-light leading-tight mb-4">
            Van idee tot oplevering
          </h2>
          <p className="text-zinc-500 text-lg max-w-2xl mx-auto font-light">
            Een duidelijk proces, transparante communicatie en vakkundig resultaat — elke keer weer.
          </p>
        </motion.div>

        <div className="max-w-3xl mx-auto flex flex-col gap-0">
          {STEPS.map((step, i) => (
            <Step key={step.num} step={step} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
