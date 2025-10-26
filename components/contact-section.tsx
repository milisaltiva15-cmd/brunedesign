import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

export function ContactSection() {
  const whatsappNumber = "3413112179";
  const whatsappMessage = encodeURIComponent(
    "Hola! 😊 Me interesa crear un logo para mi marca. ¿Cómo empezamos? ⭐",
  );
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <section id="contacto" className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 text-balance">
            ¿Listo para crear tu logo?
          </h2>
          <p className="text-muted-foreground text-lg mb-8 text-balance leading-relaxed">
            Trabajemos juntos para dar vida a tu marca. Cada proyecto es único y
            diseñado especialmente para vos.
          </p>

          <div className="flex justify-center mb-12">
            <Button
              size="lg"
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 w-full sm:w-auto"
              asChild
            >
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="w-5 h-5" />
                Enviar WhatsApp
              </a>
            </Button>
          </div>

          <div className="mt-12 pt-8 border-t border-border">
            <p className="text-sm text-muted-foreground">
              © 2025 Brune Design · Milagros Saltiva · Todos los derechos
              reservados
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
