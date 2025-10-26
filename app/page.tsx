import { PortfolioHeader } from "@/components/portfolio-header"
import { LogoGrid } from "@/components/logo-grid"
import { ProcessSection } from "@/components/process-section"
import { ContactSection } from "@/components/contact-section"

export default function Home() {
  return (
    <main className="min-h-screen">
      <PortfolioHeader />
      <LogoGrid />
      <ProcessSection />
      <ContactSection />
    </main>
  )
}
