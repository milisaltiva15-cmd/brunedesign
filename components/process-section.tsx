"use client";

import { useState, useEffect, useRef } from "react";
import { 
  Lightbulb, 
  Type, 
  Target, 
  Users, 
  Palette, 
  FileType, 
  Stars,
  CheckCircle2,
  Mail,
  FileText,
  ImageIcon,
  ArrowRight
} from "lucide-react";
import { Card } from "@/components/ui/card";

const processSteps = [
  {
    id: 1,
    icon: Lightbulb,
    title: "Idea del Logo",
    description: "Concebimos la visión inicial y conceptos creativos"
  },
  {
    id: 2,
    icon: Type,
    title: "Nombre del Emprendimiento",
    description: "Definimos el nombre y cómo representarlo visualmente"
  },
  {
    id: 3,
    icon: Target,
    title: "¿Para qué es el logo?",
    description: "Identificamos el propósito y función del logo"
  },
  {
    id: 4,
    icon: Users,
    title: "¿Qué público?",
    description: "Analizamos el público objetivo y sus preferencias"
  },
  {
    id: 5,
    icon: Palette,
    title: "¿Qué colores?",
    description: "Seleccionamos la paleta cromática perfecta"
  },
  {
    id: 6,
    icon: FileType,
    title: "¿Qué tipografía?",
    description: "Elegimos las fuentes que transmiten tu identidad"
  },
  {
    id: 7,
    icon: Stars,
    title: "¿Qué uso?",
    description: "Definimos tu propuesta de valor única y distintiva"
  }
];

const deliveryFormats = [
  {
    format: "JPG",
    icon: ImageIcon,
    description: "Ideal para usar en redes sociales, presentaciones o documentos digitales. Tiene fondo blanco y está lista para insertarse fácilmente en cualquier pieza.",
    use: "Redes sociales y web"
  },
  {
    format: "PNG",
    icon: FileText,
    description: "Fondo transparente, permite colocar el logo sobre cualquier color o imagen sin que quede un recuadro alrededor. Formato más versátil para web y diseños.",
    use: "Web y diseños digitales"
  },
  {
    format: "PDF",
    icon: Mail,
    description: "Archivo vectorial, puede ampliarse o reducirse sin perder calidad. Usado para impresión o para enviar a imprentas, diseñadores o proveedores que necesiten el logo en máxima calidad.",
    use: "Impresión y máxima calidad"
  }
];

export function ProcessSection() {
  const [visibleSteps, setVisibleSteps] = useState<number[]>([]);
  const [isSectionVisible, setIsSectionVisible] = useState(false);
  const [isDeliveryVisible, setIsDeliveryVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const deliveryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target === sectionRef.current) {
            setIsSectionVisible(true);
            startAnimation();
          }
          if (entry.isIntersecting && entry.target === deliveryRef.current) {
            setIsDeliveryVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    if (deliveryRef.current) observer.observe(deliveryRef.current);

    return () => observer.disconnect();
  }, []);

  const startAnimation = () => {
    processSteps.forEach((step, index) => {
      setTimeout(() => {
        setVisibleSteps((prev) => [...prev, step.id]);
      }, index * 150);
    });
  };

  return (
    <section className="py-16 md:py-24 bg-gradient-to-b from-background to-muted/30">
      <div className="container mx-auto px-4">
        {/* Título Principal */}
        <div ref={sectionRef} className="text-center mb-12 md:mb-16">
          <h2 
            className={`text-3xl md:text-5xl font-bold text-foreground mb-4 text-balance transition-all duration-1000 ${
              isSectionVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            ¿Cómo es el proceso de creación de tu logo?
          </h2>
          <p 
            className={`text-muted-foreground text-lg max-w-2xl mx-auto text-balance transition-all duration-1000 delay-200 ${
              isSectionVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-8"
            }`}
          >
            Un proceso colaborativo en 7 pasos para crear la identidad perfecta para tu marca
          </p>
        </div>

        {/* Grid de Pasos del Proceso */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mb-16">
          {processSteps.map((step) => {
            const Icon = step.icon;
            const isVisible = visibleSteps.includes(step.id);
            
            return (
              <Card
                key={step.id}
                className={`group overflow-hidden border-border cursor-pointer transition-all duration-500 hover:border-primary hover:shadow-lg hover:shadow-primary/20 hover:-translate-y-2 ${
                  isVisible
                    ? "opacity-100 translate-y-0 scale-100"
                    : "opacity-0 translate-y-8 scale-95"
                }`}
              >
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-3 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold text-sm group-hover:scale-110 transition-transform duration-300">
                      {step.id}
                    </div>
                  </div>
                  <h3 className="font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Sección de Entrega */}
        <div ref={deliveryRef} className="max-w-4xl mx-auto">
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-background to-primary/5 p-8 md:p-12">
            <div 
              className={`transition-all duration-1000 ${
                isDeliveryVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
            >
              <div className="flex items-center justify-center gap-3 mb-6">
                <div className="p-3 rounded-lg bg-primary/10">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground">
                  Una vez aprobado
                </h3>
              </div>

              <p className="text-lg text-muted-foreground mb-8 leading-relaxed text-center">
                Una vez que apruebes el diseño final, recibirás el logo en diferentes formatos para que puedas utilizarlo según tus necesidades. Todos los archivos se envían por correo electrónico para garantizar la máxima calidad.
              </p>

              {/* Formatos de Entrega */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-8">
                {deliveryFormats.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.format}
                      className="p-6 rounded-lg border border-border bg-card hover:border-primary hover:shadow-md transition-all duration-300 hover:-translate-y-1 text-center"
                    >
                      <div className="flex items-center justify-center gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-primary/10">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <span className="font-bold text-lg text-card-foreground">
                          {item.format}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.description}
                      </p>
                      <p className="text-xs text-primary mt-3 font-medium">
                        {item.use}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* CTA */}
              <div className="mt-8 p-6 rounded-lg bg-primary/10 border border-primary/20">
                <p className="text-sm text-muted-foreground italic text-center">
                  Cualquier cosa que necesites ajustar o si querés otros formatos adicionales, no dudes en avisarme. Fue un placer trabajar en la identidad visual de tu marca.
                </p>
                <p className="text-sm font-medium text-primary text-center mt-3">
                  — Brune Design
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

