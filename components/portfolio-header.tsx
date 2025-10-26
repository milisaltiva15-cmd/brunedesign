"use client";

import { MessageCircle, Briefcase, Menu, X } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useIsMobile } from "@/hooks/use-mobile";

export function PortfolioHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isMobile = useIsMobile();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="border-b border-border bg-background/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-2 md:py-4">
        {/* Desktop Layout */}
        <div className="hidden md:flex md:flex-row md:items-center md:justify-between md:gap-4">
          <div className="flex items-center gap-2 flex-1">
            <div>
              <h1 className="text-3xl font-bold text-primary text-balance">
                Brune Design
              </h1>
              <p className="text-sm text-muted-foreground text-balance">
                Diseño de logos por Milagros Saltiva
              </p>
            </div>
          </div>

          <div className="flex justify-center items-center flex-1">
            <Image
              src="/logos/BRUNESINFONDO.png"
              alt="Brune Design Logo"
              width={150}
              height={80}
              className="object-contain"
              priority
            />
          </div>

          <nav className="flex gap-4 text-sm items-center flex-1 justify-end">
            <a
              href="#portfolio"
              className="text-foreground hover:text-primary transition-colors flex flex-col items-center gap-1"
            >
              <Briefcase className="w-5 h-5 text-primary" strokeWidth={2} />
              Portafolio
            </a>
            <a
              href="#contacto"
              className="text-foreground hover:text-primary transition-colors flex flex-col items-center gap-1"
            >
              <MessageCircle className="w-5 h-5 text-primary" strokeWidth={2} />
              Contacto
            </a>
          </nav>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden">
          {/* Top bar with logo and menu button */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Image
                src="/logos/BRUNESINFONDO.png"
                alt="Brune Design Logo"
                width={80}
                height={40}
                className="object-contain"
                priority
              />
              <div className="flex flex-col">
                <h1 className="text-lg font-bold text-primary leading-tight">
                  Brune Design
                </h1>
                <p className="text-xs text-muted-foreground leading-tight">
                  Diseño de logos
                </p>
              </div>
            </div>

            <button
              onClick={toggleMenu}
              className="p-2 rounded-md hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6 text-foreground" />
              ) : (
                <Menu className="w-6 h-6 text-foreground" />
              )}
            </button>
          </div>

          {/* Mobile menu */}
          {isMenuOpen && (
            <nav className="mt-4 pb-4 border-t border-border pt-4">
              <div className="flex flex-col gap-4">
                <a
                  href="#portfolio"
                  onClick={closeMenu}
                  className="text-foreground hover:text-primary transition-colors flex items-center gap-3 py-2 px-2 rounded-md hover:bg-muted"
                >
                  <Briefcase className="w-5 h-5 text-primary flex-shrink-0" strokeWidth={2} />
                  <span className="text-base font-medium">Portafolio</span>
                </a>
                <a
                  href="#contacto"
                  onClick={closeMenu}
                  className="text-foreground hover:text-primary transition-colors flex items-center gap-3 py-2 px-2 rounded-md hover:bg-muted"
                >
                  <MessageCircle className="w-5 h-5 text-primary flex-shrink-0" strokeWidth={2} />
                  <span className="text-base font-medium">Contacto</span>
                </a>
              </div>
            </nav>
          )}
        </div>
      </div>
    </header>
  );
}
