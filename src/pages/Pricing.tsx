import { MainLayout } from '../components/layout/MainLayout';
import { PricingHero } from '../components/pricing/PricingHero';
import { PricingPlans } from '../components/pricing/PricingPlans';
import { WhyChooseUs } from '../components/pricing/WhyChooseUs';
import { PricingFaq } from '../components/pricing/PricingFaq';
import { PricingCta } from '../components/pricing/PricingCta';
import { Seo } from '../components/Seo';

export function Pricing() {
  return (
    <MainLayout>
      <Seo
        title="Pricing | eBranch, Accounting & Virtual Office Plans"
        description="See transparent pricing for eBranch packages, Dutch accounting, tax filing, and virtual office services. Choose the right European expansion plan for your business."
        canonical="https://houseofcompanies.io/pricing"
        type="website"
      />
      <PricingHero />
      <PricingPlans />
      <WhyChooseUs />
      <PricingFaq />
      <PricingCta />
    </MainLayout>
  );
}