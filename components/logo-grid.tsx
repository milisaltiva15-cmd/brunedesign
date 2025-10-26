"use client";

import { LogoCard } from "./logo-card";
import { useEffect, useRef, useState } from "react";

const logos = [
  {
    id: 1,
    title: "EstiloVale4",
    category: "Marroquinería",
    description:
      "Encuentra las últimas tendencias y los mejores productos para expresar tu personalidad",
    image: "/logos/estilovale4.png",
    url: "https://www.estilovale4.com/",
  },
  {
    id: 2,
    title: "Battle Burgers",
    category: "Gastronomía",
    description: "Hamburguesas gourmet con estilo urbano",
    image: "/logos/battleburgers.png",
  },
  {
    id: 3,
    title: "Prode Libre",
    category: "Deportes & Tecnología",
    description:
      "Plataforma creada para que disfrutes del deporte como nunca antes",
    image: "/logos/prodelibre.png",
    url: "https://prodelibreinfo.vercel.app/",
  },
  {
    id: 4,
    title: "Giulitouch Nails",
    category: "Belleza",
    description: "Servicio profesional de manicura y cuidado de uñas",
    image: "/logos/giulitouch.jpg",
  },
  {
    id: 5,
    title: "La Ferre de San Sebastián",
    category: "Ferretería",
    description: "Productos de ferretería cuidadosamente seleccionados",
    image: "/logos/laferresansebastian.jpg",
    url: "https://ferresansebastian-ruddy.vercel.app/",
  },
  {
    id: 6,
    title: "Distribuidora Filcam",
    category: "Automotriz",
    description: "Distribuidor oficial de filtros darmet",
    image: "/logos/logonuevoactual.png",
    url: "https://distribuidorafilcam.com/",
  },
];

export function LogoGrid() {
  const [titleVisible, setTitleVisible] = useState(false);
  const titleRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTitleVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (titleRef.current) {
      observer.observe(titleRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="portfolio" className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div
          ref={titleRef}
          className={`text-center mb-12 md:mb-16 transition-all duration-1000 ${
            titleVisible
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-8"
          }`}
        >
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance">
            Portafolio de Logos
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto text-balance">
            Cada marca tiene una historia. Nosotros le damos forma visual.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {logos.map((logo, index) => (
            <LogoCard key={logo.id} {...logo} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
