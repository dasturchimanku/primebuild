"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "en" | "nl" | "es" | "tr";

const translations = {
  en: {
    nav: {
      services: "Services",
      portfolio: "Portfolio",
      about: "About",
      contact: "Contact",
      quote: "Free Quote",
    },
    hero: {
      eyebrow: "Renovation Specialists · Zoetermeer",
      headline: "Excellence in\nEvery Detail",
      sub: "Premium renovation company in Zoetermeer and the Netherlands. Quality craftsmanship, transparent pricing, guaranteed results.",
      primary: "View Our Work",
      secondary: "Contact Us",
      s1v: "15+",
      s1l: "Years",
      s2v: "500+",
      s2l: "Projects",
      s3v: "4.9",
      s3l: "Rating",
    },
    services: {
      eyebrow: "Services",
      title: "What We Offer",
      items: [
        { n: "01", title: "Complete Renovation", desc: "Full home transformations from start to finish." },
        { n: "02", title: "Kitchen", desc: "Custom kitchens designed around your lifestyle." },
        { n: "03", title: "Bathroom", desc: "Luxury bathrooms with premium materials." },
        { n: "04", title: "Flooring", desc: "Wood, tiles, laminate — flawless installation." },
        { n: "05", title: "Painting", desc: "Interior and exterior painting, perfect results." },
        { n: "06", title: "Commercial", desc: "Office and business renovations with minimal disruption." },
      ],
    },
    portfolio: {
      eyebrow: "Portfolio",
      title: "Our Work",
      all: "All",
      kitchen: "Kitchen",
      bathroom: "Bathroom",
      living: "Living",
      flooring: "Flooring",
      painting: "Painting",
      close: "Close",
    },
    why: {
      eyebrow: "Why Choose Us",
      title: "Built on Trust",
      items: [
        { title: "15+ Years Experience", desc: "Proven results across hundreds of projects." },
        { title: "Fully Certified", desc: "VCA certified and fully insured." },
        { title: "Transparent Pricing", desc: "Fixed quotes. No hidden costs." },
        { title: "2-Year Warranty", desc: "All work guaranteed for 2 years." },
        { title: "Free Consultation", desc: "No-obligation advice at your home." },
        { title: "On Time", desc: "We respect your schedule and deadlines." },
      ],
    },
    reviews: {
      eyebrow: "Reviews",
      title: "What Clients Say",
      items: [
        {
          name: "Marieke van den Berg",
          location: "Zoetermeer",
          project: "Bathroom Renovation",
          text: "PrimeBuild renovated our bathroom completely. The result is stunning — exactly as we dreamed. Professional team, clean finish, delivered on time. Highly recommended!",
        },
        {
          name: "Thomas Jansen",
          location: "The Hague",
          project: "Kitchen Renovation",
          text: "Our kitchen is completely transformed. A wonderful collaboration from start to finish. They listened, gave honest advice and delivered excellent work. 5 stars!",
        },
        {
          name: "Sofia Pietersen",
          location: "Delft",
          project: "Complete Renovation",
          text: "Entire living room renovated including new flooring and painting. Very happy with the result. The team was friendly, punctual and very neat. Definitely again!",
        },
        {
          name: "Ahmed El Fassi",
          location: "Rijswijk",
          project: "Bathroom & Kitchen",
          text: "Excellent service from A to Z. Transparent quote, no hidden costs. High quality work. We have already recommended them to family and friends.",
        },
        {
          name: "Linda Vermeer",
          location: "Zoetermeer",
          project: "Flooring & Painting",
          text: "Finally a contractor who does what he promises! On time, neat and quality work. The new floors and painting have completely changed our home. Great company!",
        },
        {
          name: "Pieter van Dijk",
          location: "Nootdorp",
          project: "Office Renovation",
          text: "Our office was fully renovated by PrimeBuild. They worked on weekends to minimize disruption. Professional and fast. We are very satisfied.",
        },
      ],
      rating: "87 reviews",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Common Questions",
      items: [
        {
          q: "How much does a renovation cost?",
          a: "Costs depend on the type and size of the project. A bathroom renovation starts from €3,500, a kitchen from €5,000. We always provide a detailed free quote.",
        },
        {
          q: "How long does a renovation take?",
          a: "A bathroom typically takes 1–2 weeks, a kitchen 1–3 weeks. Full home renovations take 4–12 weeks depending on scope.",
        },
        {
          q: "Do you offer a warranty?",
          a: "Yes. We provide a 2-year warranty on all completed work.",
        },
        {
          q: "Do you work across the Netherlands?",
          a: "We are based in Zoetermeer and serve the entire Zuid-Holland region and the broader Netherlands.",
        },
        {
          q: "Can I get a free quote?",
          a: "Yes. Contact us and we will arrange a free, no-obligation visit to your home.",
        },
        {
          q: "Are you certified and insured?",
          a: "Yes. PrimeBuild Projects is VCA certified and fully insured for all renovation work.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Get in Touch",
      address: "Address",
      phone: "Phone",
      email: "Email",
      hours: "Working Hours",
      hoursVal: "Mon – Fri: 08:00 – 18:00\nSat: 09:00 – 16:00",
      whatsapp: "Chat on WhatsApp",
    },
    footer: {
      tagline: "Premium renovation specialists in the Netherlands.",
      rights: "All rights reserved.",
      services: "Services",
      portfolio: "Portfolio",
      contact: "Contact",
    },
  },

  nl: {
    nav: {
      services: "Diensten",
      portfolio: "Portfolio",
      about: "Over Ons",
      contact: "Contact",
      quote: "Gratis Offerte",
    },
    hero: {
      eyebrow: "Renovatiespecialisten · Zoetermeer",
      headline: "Excellentie in\nElk Detail",
      sub: "Premium renovatiebedrijf in Zoetermeer en heel Nederland. Vakmanschap, transparante prijzen, gegarandeerde resultaten.",
      primary: "Bekijk Ons Werk",
      secondary: "Neem Contact Op",
      s1v: "15+",
      s1l: "Jaar",
      s2v: "500+",
      s2l: "Projecten",
      s3v: "4.9",
      s3l: "Beoordeling",
    },
    services: {
      eyebrow: "Diensten",
      title: "Wat Wij Bieden",
      items: [
        { n: "01", title: "Complete Renovatie", desc: "Volledige woningtransformaties van begin tot eind." },
        { n: "02", title: "Keuken", desc: "Maatkeukens ontworpen rond uw levensstijl." },
        { n: "03", title: "Badkamer", desc: "Luxe badkamers met premium materialen." },
        { n: "04", title: "Vloeren", desc: "Hout, tegels, laminaat — perfecte installatie." },
        { n: "05", title: "Schilderwerk", desc: "Binnen- en buitenschilderwerk, perfecte resultaten." },
        { n: "06", title: "Commercieel", desc: "Kantoor- en bedrijfsrenovaties met minimale overlast." },
      ],
    },
    portfolio: {
      eyebrow: "Portfolio",
      title: "Ons Werk",
      all: "Alles",
      kitchen: "Keuken",
      bathroom: "Badkamer",
      living: "Woonkamer",
      flooring: "Vloeren",
      painting: "Schilderwerk",
      close: "Sluiten",
    },
    why: {
      eyebrow: "Waarom Ons",
      title: "Gebouwd op Vertrouwen",
      items: [
        { title: "15+ Jaar Ervaring", desc: "Bewezen resultaten over honderden projecten." },
        { title: "Volledig Gecertificeerd", desc: "VCA gecertificeerd en volledig verzekerd." },
        { title: "Transparante Prijzen", desc: "Vaste offertes. Geen verborgen kosten." },
        { title: "2 Jaar Garantie", desc: "Al ons werk is 2 jaar gegarandeerd." },
        { title: "Gratis Adviesgesprek", desc: "Vrijblijvend advies bij u thuis." },
        { title: "Op Tijd", desc: "Wij respecteren uw planning en deadlines." },
      ],
    },
    reviews: {
      eyebrow: "Reviews",
      title: "Wat Klanten Zeggen",
      items: [
        {
          name: "Marieke van den Berg",
          location: "Zoetermeer",
          project: "Badkamer Renovatie",
          text: "PrimeBuild heeft onze badkamer compleet gerenoveerd. Het resultaat is prachtig — precies zoals we het hadden gedroomd. Professioneel team, nette afwerking en op tijd opgeleverd. Absolute aanrader!",
        },
        {
          name: "Thomas Jansen",
          location: "Den Haag",
          project: "Keuken Renovatie",
          text: "Onze keuken is compleet getransformeerd. Van begin tot eind een fijne samenwerking. Ze dachten mee, gaven eerlijk advies en leverden uitstekend werk. 5 sterren verdiend!",
        },
        {
          name: "Sofia Pietersen",
          location: "Delft",
          project: "Complete Renovatie",
          text: "Hele woonkamer gerenoveerd inclusief nieuwe vloer en schilderwerk. Erg blij met het resultaat. Het team was vriendelijk, punctueel en erg netjes. Zeker voor een volgend project!",
        },
        {
          name: "Ahmed El Fassi",
          location: "Rijswijk",
          project: "Badkamer & Keuken",
          text: "Uitstekende service van A tot Z. Transparante offerte, geen verborgen kosten. Het werk is van hoge kwaliteit. Wij hebben ze al aanbevolen aan familie en vrienden.",
        },
        {
          name: "Linda Vermeer",
          location: "Zoetermeer",
          project: "Vloeren & Schilderwerk",
          text: "Eindelijk een aannemer die doet wat hij belooft! Tijdig, netjes en kwaliteitsvol. De nieuwe vloer en het schilderwerk hebben onze woning compleet veranderd. Top bedrijf!",
        },
        {
          name: "Pieter van Dijk",
          location: "Nootdorp",
          project: "Kantoor Renovatie",
          text: "Ons kantoor is volledig gerenoveerd door PrimeBuild. Ze werkten in het weekend om verstoring te minimaliseren. Professioneel en snel. We zijn heel tevreden.",
        },
      ],
      rating: "87 reviews",
    },
    faq: {
      eyebrow: "Veelgestelde Vragen",
      title: "Veelgestelde Vragen",
      items: [
        {
          q: "Hoeveel kost een renovatie?",
          a: "Kosten hangen af van het type en de omvang. Een badkamer begint vanaf €3.500, een keuken vanaf €5.000. Wij geven altijd een gedetailleerde gratis offerte.",
        },
        {
          q: "Hoe lang duurt een renovatie?",
          a: "Een badkamer duurt meestal 1–2 weken, een keuken 1–3 weken. Complete renovaties duren 4–12 weken afhankelijk van de omvang.",
        },
        {
          q: "Biedt u garantie?",
          a: "Ja. Wij geven 2 jaar garantie op al ons werk.",
        },
        {
          q: "Werkt u door heel Nederland?",
          a: "Wij zijn gevestigd in Zoetermeer en bedienen de gehele regio Zuid-Holland en heel Nederland.",
        },
        {
          q: "Kan ik een gratis offerte aanvragen?",
          a: "Ja. Neem contact op en wij plannen een gratis, vrijblijvend bezoek bij u thuis.",
        },
        {
          q: "Bent u verzekerd en gecertificeerd?",
          a: "Ja. PrimeBuild Projects is VCA gecertificeerd en volledig verzekerd.",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Neem Contact Op",
      address: "Adres",
      phone: "Telefoon",
      email: "E-mail",
      hours: "Openingstijden",
      hoursVal: "Ma – Vr: 08:00 – 18:00\nZa: 09:00 – 16:00",
      whatsapp: "Chat via WhatsApp",
    },
    footer: {
      tagline: "Premium renovatiespecialisten in Nederland.",
      rights: "Alle rechten voorbehouden.",
      services: "Diensten",
      portfolio: "Portfolio",
      contact: "Contact",
    },
  },

  es: {
    nav: {
      services: "Servicios",
      portfolio: "Portafolio",
      about: "Nosotros",
      contact: "Contacto",
      quote: "Cotización Gratis",
    },
    hero: {
      eyebrow: "Especialistas en Renovación · Zoetermeer",
      headline: "Excelencia en\nCada Detalle",
      sub: "Empresa de renovación premium en Zoetermeer y los Países Bajos. Artesanía de calidad, precios transparentes, resultados garantizados.",
      primary: "Ver Nuestro Trabajo",
      secondary: "Contáctanos",
      s1v: "15+",
      s1l: "Años",
      s2v: "500+",
      s2l: "Proyectos",
      s3v: "4.9",
      s3l: "Calificación",
    },
    services: {
      eyebrow: "Servicios",
      title: "Lo Que Ofrecemos",
      items: [
        { n: "01", title: "Renovación Completa", desc: "Transformaciones totales del hogar, de inicio a fin." },
        { n: "02", title: "Cocina", desc: "Cocinas personalizadas para su estilo de vida." },
        { n: "03", title: "Baño", desc: "Baños de lujo con materiales premium." },
        { n: "04", title: "Pisos", desc: "Madera, azulejos, laminado — instalación perfecta." },
        { n: "05", title: "Pintura", desc: "Pintura interior y exterior, resultados perfectos." },
        { n: "06", title: "Comercial", desc: "Renovaciones de oficinas con mínima interrupción." },
      ],
    },
    portfolio: {
      eyebrow: "Portafolio",
      title: "Nuestro Trabajo",
      all: "Todo",
      kitchen: "Cocina",
      bathroom: "Baño",
      living: "Sala",
      flooring: "Pisos",
      painting: "Pintura",
      close: "Cerrar",
    },
    why: {
      eyebrow: "Por Qué Elegirnos",
      title: "Construido sobre Confianza",
      items: [
        { title: "15+ Años de Experiencia", desc: "Resultados probados en cientos de proyectos." },
        { title: "Totalmente Certificados", desc: "Certificación VCA y seguro completo." },
        { title: "Precios Transparentes", desc: "Cotizaciones fijas. Sin costos ocultos." },
        { title: "Garantía de 2 Años", desc: "Todo el trabajo garantizado por 2 años." },
        { title: "Consulta Gratuita", desc: "Asesoramiento sin compromiso en su hogar." },
        { title: "A Tiempo", desc: "Respetamos su cronograma y plazos." },
      ],
    },
    reviews: {
      eyebrow: "Reseñas",
      title: "Lo Que Dicen Nuestros Clientes",
      items: [
        {
          name: "Marieke van den Berg",
          location: "Zoetermeer",
          project: "Renovación de Baño",
          text: "PrimeBuild renovó nuestro baño por completo. El resultado es impresionante, exactamente como lo soñamos. Equipo profesional, acabados limpios, entregado a tiempo. ¡Muy recomendado!",
        },
        {
          name: "Thomas Jansen",
          location: "La Haya",
          project: "Renovación de Cocina",
          text: "Nuestra cocina está completamente transformada. Una colaboración maravillosa de principio a fin. Escucharon, dieron consejos honestos y entregaron un trabajo excelente. ¡5 estrellas!",
        },
        {
          name: "Sofia Pietersen",
          location: "Delft",
          project: "Renovación Completa",
          text: "Toda la sala renovada con nuevo suelo y pintura. Muy contenta con el resultado. El equipo fue amable, puntual y muy ordenado. ¡Definitivamente para el próximo proyecto!",
        },
        {
          name: "Ahmed El Fassi",
          location: "Rijswijk",
          project: "Baño y Cocina",
          text: "Excelente servicio de principio a fin. Presupuesto transparente, sin costos ocultos. Trabajo de alta calidad. Ya los hemos recomendado a familia y amigos.",
        },
        {
          name: "Linda Vermeer",
          location: "Zoetermeer",
          project: "Pisos y Pintura",
          text: "¡Por fin un contratista que cumple lo que promete! Puntual, ordenado y trabajo de calidad. Los nuevos suelos y la pintura han cambiado completamente nuestro hogar. ¡Gran empresa!",
        },
        {
          name: "Pieter van Dijk",
          location: "Nootdorp",
          project: "Renovación de Oficina",
          text: "Nuestra oficina fue completamente renovada por PrimeBuild. Trabajaron los fines de semana para minimizar las interrupciones. Profesionales y rápidos. Estamos muy satisfechos.",
        },
      ],
      rating: "87 reseñas",
    },
    faq: {
      eyebrow: "Preguntas Frecuentes",
      title: "Preguntas Frecuentes",
      items: [
        {
          q: "¿Cuánto cuesta una renovación?",
          a: "Los costos dependen del tipo y tamaño del proyecto. Una renovación de baño comienza desde €3.500, una cocina desde €5.000. Siempre proporcionamos una cotización detallada y gratuita.",
        },
        {
          q: "¿Cuánto tiempo tarda una renovación?",
          a: "Un baño típicamente tarda 1–2 semanas, una cocina 1–3 semanas. Las renovaciones completas toman 4–12 semanas dependiendo del alcance.",
        },
        {
          q: "¿Ofrecen garantía?",
          a: "Sí. Ofrecemos una garantía de 2 años en todos los trabajos completados.",
        },
        {
          q: "¿Trabajan en toda Holanda?",
          a: "Estamos ubicados en Zoetermeer y servimos a toda la región Zuid-Holland y los Países Bajos.",
        },
        {
          q: "¿Puedo solicitar una cotización gratuita?",
          a: "Sí. Contáctenos y organizaremos una visita gratuita y sin compromiso a su hogar.",
        },
        {
          q: "¿Están asegurados y certificados?",
          a: "Sí. PrimeBuild Projects tiene certificación VCA y seguro completo.",
        },
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "Póngase en Contacto",
      address: "Dirección",
      phone: "Teléfono",
      email: "Correo",
      hours: "Horario",
      hoursVal: "Lun – Vie: 08:00 – 18:00\nSáb: 09:00 – 16:00",
      whatsapp: "Chat por WhatsApp",
    },
    footer: {
      tagline: "Especialistas en renovación premium en los Países Bajos.",
      rights: "Todos los derechos reservados.",
      services: "Servicios",
      portfolio: "Portafolio",
      contact: "Contacto",
    },
  },

  tr: {
    nav: {
      services: "Hizmetler",
      portfolio: "Portföy",
      about: "Hakkımızda",
      contact: "İletişim",
      quote: "Ücretsiz Teklif",
    },
    hero: {
      eyebrow: "Tadilat Uzmanları · Zoetermeer",
      headline: "Her Detayda\nMükemmellik",
      sub: "Zoetermeer ve Hollanda'da premium tadilat şirketi. Kaliteli işçilik, şeffaf fiyatlar, garantili sonuçlar.",
      primary: "Çalışmalarımızı İnceleyin",
      secondary: "İletişime Geçin",
      s1v: "15+",
      s1l: "Yıl",
      s2v: "500+",
      s2l: "Proje",
      s3v: "4.9",
      s3l: "Puan",
    },
    services: {
      eyebrow: "Hizmetler",
      title: "Neler Sunuyoruz",
      items: [
        { n: "01", title: "Komple Tadilat", desc: "Baştan sona eksiksiz ev dönüşümleri." },
        { n: "02", title: "Mutfak", desc: "Yaşam tarzınıza göre tasarlanmış özel mutfaklar." },
        { n: "03", title: "Banyo", desc: "Premium malzemelerle lüks banyolar." },
        { n: "04", title: "Zemin", desc: "Ahşap, fayans, laminat — mükemmel uygulama." },
        { n: "05", title: "Boya", desc: "İç ve dış cephe boyası, mükemmel sonuçlar." },
        { n: "06", title: "Ticari", desc: "Minimum kesinti ile ofis ve işyeri tadilat." },
      ],
    },
    portfolio: {
      eyebrow: "Portföy",
      title: "Çalışmalarımız",
      all: "Tümü",
      kitchen: "Mutfak",
      bathroom: "Banyo",
      living: "Oturma Odası",
      flooring: "Zemin",
      painting: "Boya",
      close: "Kapat",
    },
    why: {
      eyebrow: "Neden Biz",
      title: "Güvene Dayalı",
      items: [
        { title: "15+ Yıl Deneyim", desc: "Yüzlerce projede kanıtlanmış sonuçlar." },
        { title: "Tam Sertifikalı", desc: "VCA sertifikalı ve tam sigortalı." },
        { title: "Şeffaf Fiyatlar", desc: "Sabit teklifler. Gizli maliyet yok." },
        { title: "2 Yıl Garanti", desc: "Tüm işler 2 yıl garantilidir." },
        { title: "Ücretsiz Danışmanlık", desc: "Evinizde ücretsiz, taahhütsüz tavsiye." },
        { title: "Zamanında", desc: "Programınıza ve son tarihlerinize saygı gösteririz." },
      ],
    },
    reviews: {
      eyebrow: "Yorumlar",
      title: "Müşteri Hikayeleri",
      items: [
        {
          name: "Marieke van den Berg",
          location: "Zoetermeer",
          project: "Banyo Tadilatı",
          text: "PrimeBuild banyomuzu tamamen yeniledi. Sonuç muhteşem — tam da hayal ettiğimiz gibi. Profesyonel ekip, temiz işçilik, zamanında teslim. Kesinlikle tavsiye ederim!",
        },
        {
          name: "Thomas Jansen",
          location: "Lahey",
          project: "Mutfak Tadilatı",
          text: "Mutfağımız tamamen dönüştürüldü. Baştan sona harika bir işbirliği. Dinlediler, dürüst tavsiye verdiler ve mükemmel iş çıkardılar. 5 yıldız!",
        },
        {
          name: "Sofia Pietersen",
          location: "Delft",
          project: "Komple Tadilat",
          text: "Yeni zemin ve boya dahil tüm oturma odası yenilendi. Sonuçtan çok memnunum. Ekip nazik, dakik ve çok düzenliydi. Bir sonraki proje için kesinlikle yine!",
        },
        {
          name: "Ahmed El Fassi",
          location: "Rijswijk",
          project: "Banyo ve Mutfak",
          text: "A'dan Z'ye mükemmel hizmet. Şeffaf teklif, gizli maliyet yok. İşçilik yüksek kalitede. Zaten aile ve arkadaşlarımıza önerdik.",
        },
        {
          name: "Linda Vermeer",
          location: "Zoetermeer",
          project: "Zemin ve Boya",
          text: "Sonunda sözünü tutan bir müteahhit! Zamanında, düzenli ve kaliteli iş. Yeni zemin ve boya evimizi tamamen değiştirdi. Harika bir şirket!",
        },
        {
          name: "Pieter van Dijk",
          location: "Nootdorp",
          project: "Ofis Tadilatı",
          text: "Ofisimiz PrimeBuild tarafından tamamen yenilendi. Kesintileri en aza indirmek için hafta sonları çalıştılar. Profesyonel ve hızlı. Çok memnunuz.",
        },
      ],
      rating: "87 yorum",
    },
    faq: {
      eyebrow: "SSS",
      title: "Sık Sorulan Sorular",
      items: [
        {
          q: "Tadilat ne kadar tutar?",
          a: "Maliyetler projenin türüne ve büyüklüğüne göre değişir. Banyo tadilatı €3.500'den, mutfak €5.000'den başlar. Her zaman ücretsiz ayrıntılı teklif sunuyoruz.",
        },
        {
          q: "Tadilat ne kadar sürer?",
          a: "Banyo genellikle 1–2 hafta, mutfak 1–3 hafta sürer. Tam ev tadilatları kapsama göre 4–12 hafta sürebilir.",
        },
        {
          q: "Garanti veriyor musunuz?",
          a: "Evet. Tüm tamamlanan işler için 2 yıl garanti veriyoruz.",
        },
        {
          q: "Hollanda genelinde çalışıyor musunuz?",
          a: "Zoetermeer'de bulunuyoruz ve tüm Zuid-Holland bölgesine ve Hollanda geneline hizmet veriyoruz.",
        },
        {
          q: "Ücretsiz teklif isteyebilir miyim?",
          a: "Evet. Bize ulaşın, evinize ücretsiz ve taahhütsüz bir ziyaret ayarlayalım.",
        },
        {
          q: "Sigortalı ve sertifikalı mısınız?",
          a: "Evet. PrimeBuild Projects VCA sertifikalı ve tam sigortalıdır.",
        },
      ],
    },
    contact: {
      eyebrow: "İletişim",
      title: "Bize Ulaşın",
      address: "Adres",
      phone: "Telefon",
      email: "E-posta",
      hours: "Çalışma Saatleri",
      hoursVal: "Pzt – Cum: 08:00 – 18:00\nCmt: 09:00 – 16:00",
      whatsapp: "WhatsApp'tan Yaz",
    },
    footer: {
      tagline: "Hollanda'da premium tadilat uzmanları.",
      rights: "Tüm hakları saklıdır.",
      services: "Hizmetler",
      portfolio: "Portföy",
      contact: "İletişim",
    },
  },
};

export type Translations = (typeof translations)["en"];

type LanguageContextType = {
  lang: Language;
  setLang: (l: Language) => void;
  t: Translations;
};

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>("en");

  useEffect(() => {
    const saved = localStorage.getItem("pb-lang") as Language | null;
    if (saved && saved in translations) setLangState(saved);
  }, []);

  const setLang = (l: Language) => {
    setLangState(l);
    localStorage.setItem("pb-lang", l);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
