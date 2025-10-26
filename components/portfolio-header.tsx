import { MessageCircle, Briefcase } from "lucide-react";
import Image from "next/image";

export function PortfolioHeader() {
  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-20">
      <div className="container mx-auto px-4 py-0">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 md:gap-2">
          <div className="flex items-center gap-2 md:flex-1">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-primary text-balance">
                Brune Design
              </h1>
              <p className="text-sm text-muted-foreground text-balance">
                Diseño de logos por Milagros Saltiva
              </p>
            </div>
          </div>

          <div className="flex justify-center items-center md:flex-1">
            <Image
              src="/logos/BRUNESINFONDO.png"
              alt="Brune Design Logo"
              width={150}
              height={80}
              className="object-contain"
            />
          </div>

          <nav className="flex gap-4 text-sm items-center md:flex-1 md:justify-end">
            <a
              href="#portfolio"
              className="text-foreground hover:text-primary transition-colors flex flex-col items-center gap-1"
            >
              <Briefcase className="w-6 h-6 text-primary" strokeWidth={2} />
              Portafolio
            </a>
            <a
              href="#contacto"
              className="text-foreground hover:text-primary transition-colors flex flex-col items-center gap-1"
            >
              <MessageCircle className="w-6 h-6 text-primary" strokeWidth={2} />
              Contacto
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
