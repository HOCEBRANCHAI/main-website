import { HeroSection } from '../components/home/HeroSection'
import { ServicesSection } from '../components/home/ServicesSection'
import { EBranchSection } from '../components/home/EBranchSection'
import { ComparisonSection } from '../components/home/ComparisonSection'
import { TestimonialsSection } from '../components/home/TestimonialsSection'
import { InteractiveDemoSection } from '../components/home/InteractiveDemoSection'
import { CtaSection } from '../components/home/CtaSection'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'
import { Seo } from '../components/Seo'

export function Home() {
  return (
    <div className="min-h-screen bg-[#0F0B1F]">
      <Seo
        title="House of Companies (HoC) | European Company Formation, VAT & Banking"
        description="Form a company or branch in the Netherlands and across Europe with House of Companies. Get KVK registration, EU VAT number, business bank account and ongoing accounting & compliance in one digital platform."
        canonical="https://houseofcompanies.io/"
        type="website"
      />
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <EBranchSection />
        <ComparisonSection />
        <TestimonialsSection />
        <InteractiveDemoSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  )
}
