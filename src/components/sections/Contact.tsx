"use client";

import { motion } from "framer-motion";
import { useLanguage } from "@/components/LanguageContext";

const MAP_URL =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2451.8714799744604!2d4.491999315734863!3d52.0575413!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47b5d24c1ffa2d6d%3A0x28b7b8ab5d3a7bc1!2sWattstraat%2052%2C%202723%20RD%20Zoetermeer%2C%20Netherlands!5e0!3m2!1sen!2snl!4v1640000000000!5m2!1sen!2snl";

export default function Contact() {
  const { t } = useLanguage();
  const c = t.contact;

  const items = [
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
        </svg>
      ),
      label: c.address,
      value: "Wattstraat 52\n2723RD Zoetermeer",
      href: undefined,
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.86 9.8 19.79 19.79 0 01.78 1.16 2 2 0 012.8 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l.95-.95a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
        </svg>
      ),
      label: c.phone,
      value: "+31 645 992 201",
      href: "tel:+31645992201",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
        </svg>
      ),
      label: c.email,
      value: "Info@primebuildprojects.nl",
      href: "mailto:Info@primebuildprojects.nl",
    },
    {
      icon: (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
        </svg>
      ),
      label: c.hours,
      value: c.hoursVal,
      href: undefined,
    },
  ];

  return (
    <section id="contact" className="section-pad bg-background">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <p className="text-xs tracking-[0.3em] uppercase text-gold mb-4 font-sans">{c.eyebrow}</p>
          <h2 className="font-heading font-bold leading-tight" style={{ fontSize: "clamp(2rem, 4vw, 3.5rem)" }}>
            {c.title}
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 items-stretch">
          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-foreground p-8 md:p-10 flex flex-col"
          >
            <div className="grid sm:grid-cols-2 gap-8 flex-1">
              {items.map((item) => (
                <div key={item.label} className="flex gap-4">
                  <div className="shrink-0 w-10 h-10 border border-white/10 flex items-center justify-center text-gold mt-0.5">
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs tracking-[0.2em] uppercase text-white/40 mb-2 font-sans">{item.label}</p>
                    {item.href ? (
                      <a href={item.href} className="text-white/80 hover:text-white transition-colors font-sans text-sm leading-relaxed">
                        {item.value}
                      </a>
                    ) : (
                      <div className="text-white/80 font-sans text-sm leading-relaxed">
                        {item.value.split("\n").map((line) => (
                          <p key={line}>{line}</p>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* WhatsApp */}
            <a
              href="https://wa.me/31645992201"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-10 flex items-center justify-center gap-3 py-3.5 bg-[#25D366] text-white text-sm tracking-wide uppercase font-sans transition-all hover:bg-[#1ebc59]"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="white" aria-hidden="true">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              {c.whatsapp}
            </a>
          </motion.div>

          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="min-h-80 lg:min-h-full overflow-hidden border border-border"
          >
            <iframe
              src={MAP_URL}
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "320px", display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="PrimeBuild Projects location"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
