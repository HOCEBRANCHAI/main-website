import React from 'react';
import { Header } from '../components/layout/Header';
import { Seo } from '../components/Seo';

export function Contact() {
  return (
    <div className="min-h-screen bg-[#0F0B1F]">
      <Seo
        title="Contact House of Companies | Talk to an Expansion Expert"
        description="Contact House of Companies to discuss European company registration, branch setup, banking, accounting, and compliance support."
        canonical="https://houseofcompanies.io/contact"
        type="website"
      />
      <Header />
      <div className="w-full h-[calc(100vh-80px)]">
        <iframe
          src="https://contactus-lemon.vercel.app/"
          className="w-full h-full border-none"
          title="Contact Form"
        />
      </div>
    </div>
  );
}