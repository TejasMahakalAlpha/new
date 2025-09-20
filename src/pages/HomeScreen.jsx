import React from "react";
import { Button } from "../components/ui/button";
import { Card, CardContent } from "../components/ui/card";

// Section Imports (No changes here)
import { AboutUsSection } from "../screens/section/AboutUsSection/AboutUsSection";
import { FooterSection } from "../screens/section/FooterSection/FooterSection";
import { HighlightedPropertiesSection } from "../screens/section/HighlightedPropertiesSection/HighlightedPropertiesSection";
import { OurMissionSection } from "../screens/section/OurMissionSection/OurMissionSection";
import { OurVisionSection } from "../screens/section/OurVisionSection/OurVisionSection";
import { PropertyCardsSection } from "../screens/section/PropertyCardsSection/PropertyCardsSection";
import { PropertyCardsWrapperSection } from "../screens/section/PropertyCardsWrapperSection/PropertyCardsWrapperSection";
import { PropertyDetailsSection } from "../screens/section/PropertyDetailsSection/PropertyDetailsSection";
import { PropertyListingsSection } from "../screens/section/PropertyListingsSection/PropertyListingsSection";

export const HomeScreen = () => {
  // Data remains the same
  const heroImages = [
    { src: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-3.png", alt: "Modern apartment building", borderColor: "border-[#9a0505]" },
    { src: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-4.png", alt: "Luxury villa with pool", borderColor: "border-[#5d065d]" },
    { src: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-5.png", alt: "Suburban family home", borderColor: "border-[#ca7309]" },
    { src: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-6.png", alt: "Skyscraper in a city", borderColor: "border-[#4b7d0a]" },
  ];

  const loanCollaborationLogos = [
    { src: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-13.png", alt: "HDFC Bank Logo" },
    { src: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-10.png", alt: "ICICI Bank Logo" },
    { src: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-9.png", alt: "Axis Bank Logo" },
    { src: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-12.png", alt: "SBI Bank Logo" },
    { src: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-11.png", alt: "Kotak Mahindra Bank Logo" },
    { src: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-14.png", alt: "Bank of Baroda Logo" },
    { src: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-15.png", alt: "Punjab National Bank Logo" },
    { src: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-16.png", alt: "Canara Bank Logo" },
  ];

  return (
    <div className="bg-white w-full [font-family:'Inria_Serif',Helvetica]">
      
      {/* Hero Sections */}
      <section><PropertyCardsSection /></section>
      <section><PropertyListingsSection /></section>

      {/* Responsive Image Grid Section */}
      {/* SPACING REDUCED: py-20 to py-12 */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {heroImages.map((image, index) => (
            <div key={`hero-image-${index}`} className="group overflow-hidden rounded-xl shadow-lg">
              <img
                className={`w-full h-64 border-4 border-solid ${image.borderColor} object-cover rounded-xl 
                           transition-transform duration-500 ease-in-out group-hover:scale-105`}
                alt={image.alt}
                src={image.src}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Blue CTA Section */}
      {/* SPACING REDUCED: py-24 to py-20 */}
      <section 
        className="bg-gradient-to-r from-[#093e78] to-[#105aab] py-20 text-white"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-12">
          <p className="lg:w-1/2 text-xl leading-relaxed text-center lg:text-left">
            We bridge the gap between builders and buyers by offering a trusted, transparent, and admin-verified platform for discovering and investing in real estate.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <Button className="w-56 h-14 bg-white text-[#2264ac] font-bold text-base rounded-md 
                               transition-transform hover:scale-105 hover:-translate-y-1 shadow-lg">
              Explore Properties
            </Button>
            <Button className="w-56 h-14 bg-white text-[#2264ac] font-bold text-base rounded-md
                               transition-transform hover:scale-105 hover:-translate-y-1 shadow-lg">
              Contact Admin
            </Button>
          </div>
        </div>
      </section>
      
      <section><PropertyCardsWrapperSection /></section>
      
      {/* Description Section */}
      {/* SPACING REDUCED: py-24 to py-16 */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="lg:w-1/2 text-center lg:text-left">
            <h2 className="text-4xl lg:text-5xl font-bold text-black mb-6 tracking-tight">Description</h2>
            <p className="text-2xl lg:text-3xl text-gray-800 leading-snug">
              A trusted, admin-verified platform connecting builders and buyers for seamless property discovery.
            </p>
          </div>
          <div className="lg:w-1/2 relative h-96 w-full group">
            <img className="absolute top-0 left-0 w-3/4 h-auto object-cover rounded-lg shadow-xl 
                           transition-all duration-500 ease-in-out group-hover:rotate-[-3deg] group-hover:scale-105" 
                 alt="Interior design" src="https://c.animaapp.com/mfqosuo4NzPcMK/img/rectangle-8.png" />
            <img className="absolute bottom-0 right-0 w-3/4 h-auto object-cover rounded-lg shadow-xl
                           transition-all duration-500 ease-in-out group-hover:rotate-[3deg] group-hover:scale-105"
                 alt="Modern kitchen" src="https://c.animaapp.com/mfqosuo4NzPcMK/img/rectangle-6.png" />
          </div>
        </div>
      </section>

      {/* Highlighted Properties */}
      {/* SPACING REDUCED: py-20 to py-16 */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* SPACING REDUCED: mb-12 to mb-10 */}
            <h2 className="text-4xl lg:text-5xl font-bold text-black mb-10 text-center lg:text-left tracking-tight">Highlighted properties</h2>
            <HighlightedPropertiesSection />
        </div>
      </section>
      
      {/* Home Loan Collaboration Section */}
      {/* SPACING REDUCED: py-24 to py-16 */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* SPACING REDUCED: mb-16 to mb-12 */}
          <h2 className="text-4xl lg:text-5xl font-bold text-black mb-12 text-center tracking-tight">Home Loan Collaboration</h2>
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-8">
            {loanCollaborationLogos.map((logo, index) => (
              <Card key={`loan-logo-${index}`} 
                    className="bg-white rounded-xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2">
                <CardContent className="flex items-center justify-center p-6 h-40">
                  <img className="max-h-24 w-auto object-contain" alt={logo.alt} src={logo.src} />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Us, Mission, Vision Sections */}
      <section><AboutUsSection /></section>

      {/* SPACING REDUCED: py-24 to py-16 */}
      <section className="py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2"><OurMissionSection /></div>
            <div className="lg:w-1/2 group">
              <img className="w-full h-auto rounded-lg shadow-xl transition-transform duration-500 group-hover:scale-105" 
                   alt="Office discussion" src="https://c.animaapp.com/mfqosuo4NzPcMK/img/image-17.png" />
            </div>
        </div>
      </section>
      
      {/* SPACING REDUCED: py-24 to py-16 */}
      <section className="py-16 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row-reverse items-center gap-12">
            <div className="lg:w-1/2"><OurVisionSection /></div>
            <div className="lg:w-1/2 group">
              <img className="w-full h-auto rounded-lg shadow-xl transition-transform duration-500 group-hover:scale-105" 
                   alt="Architectural blueprint" src="https://c.animaapp.com/mfqosuo4NzPcMK/img/image-18.png" />
            </div>
        </div>
      </section>
      
      {/* Footer Section */}
      <section><FooterSection /></section>
    </div>
  );
};