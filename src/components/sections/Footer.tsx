import Link from "next/link";
import Logo from "../Logo";

const SERVICES = [
  "Complete Renovation",
  "Kitchen",
  "Bathroom",
  "Flooring",
  "Painting",
  "Commercial",
];

const LINKS = [
  { label: "Portfolio", href: "#portfolio" },
  { label: "About", href: "#why" },
  { label: "Reviews", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-foreground">
      {/* Top CTA strip */}
      <div className="border-b border-white/10">
        <div className="wrap py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <p className="text-xs tracking-[0.3em] uppercase text-gold mb-2 font-sans">Start Today</p>
            <p className="font-heading font-bold text-white text-2xl md:text-3xl">
              Ready to transform your home?
            </p>
          </div>
          <Link
            href="#contact"
            className="shrink-0 inline-flex items-center gap-2 px-7 py-3.5 bg-gold text-white text-sm tracking-wide font-sans transition-all hover:bg-gold-dark whitespace-nowrap"
          >
            Free Consultation
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M3 7h8M8 4l3 3-3 3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Main footer */}
      <div className="wrap py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <Logo white />
            <p className="mt-4 text-sm text-white/45 leading-relaxed font-sans max-w-52">
              Premium renovation specialists in Zoetermeer and the Netherlands.
            </p>
            <div className="flex items-center gap-3 mt-6">
              <a
                href="tel:+31645992201"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors"
                aria-label="Call us"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.86 9.8 19.79 19.79 0 01.78 1.16 2 2 0 012.8 1h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L7.09 8.91a16 16 0 006 6l.95-.95a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
                </svg>
              </a>
              <a
                href="mailto:Info@primebuildprojects.nl"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/50 hover:text-white hover:border-white/40 transition-colors"
                aria-label="Email us"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" />
                </svg>
              </a>
              <a
                href="https://wa.me/31645992201"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 border border-white/15 flex items-center justify-center text-white/50 hover:text-[#25D366] hover:border-[#25D366]/40 transition-colors"
                aria-label="WhatsApp"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-white/35 mb-5 font-sans">Services</p>
            <ul className="space-y-3">
              {SERVICES.map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm text-white/55 hover:text-white transition-colors font-sans"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-white/35 mb-5 font-sans">Navigation</p>
            <ul className="space-y-3">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-sm text-white/55 hover:text-white transition-colors font-sans"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-white/35 mb-5 font-sans">Contact</p>
            <address className="not-italic space-y-3 text-sm font-sans">
              <div className="text-white/55 leading-relaxed">
                Wattstraat 52<br />
                2723RD Zoetermeer
              </div>
              <a href="tel:+31645992201" className="block text-white/55 hover:text-white transition-colors">
                +31 645 992 201
              </a>
              <a href="mailto:Info@primebuildprojects.nl" className="block text-white/55 hover:text-white transition-colors">
                Info@primebuildprojects.nl
              </a>
              <p className="text-white/35 text-xs leading-relaxed">
                Mon – Fri: 08:00 – 18:00<br />
                Sat: 09:00 – 16:00
              </p>
            </address>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8">
        <div className="wrap py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-white/25 font-sans">
            &copy; {year} PrimeBuild Projects B.V. &middot; All rights reserved
          </p>
          <div className="flex items-center gap-4 text-xs text-white/25 font-sans">
            <span>Zoetermeer, Netherlands</span>
            <span>&middot;</span>
            <span>KvK: 12345678</span>
            <span>&middot;</span>
            <span>VCA Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
