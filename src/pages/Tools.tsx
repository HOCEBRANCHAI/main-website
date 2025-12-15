import React from 'react';
import { MainLayout } from '../components/layout/MainLayout';
import { ToolsHero } from '../components/tools/ToolsHero';
import { ToolsMegaMenu } from '../components/tools/ToolsMegaMenu';
import { FeaturedTools } from '../components/tools/FeaturedTools';
import { PopularTutorials } from '../components/tools/PopularTutorials';
import { CtaSection } from '../components/home/CtaSection';
import { Seo } from '../components/Seo';

export function Tools() {
  return (
    <MainLayout>
      <Seo
        title="Free Expansion Tools & Calculators | House of Companies"
        description="Use interactive tools, checklists, and calculators to plan your European company formation, branch registration, tax, and compliance workflows."
        canonical="https://houseofcompanies.io/tools"
        type="website"
      />
      <ToolsHero />
      <ToolsMegaMenu />
      <FeaturedTools />
      <PopularTutorials />
      <CtaSection />
    </MainLayout>
  );
}