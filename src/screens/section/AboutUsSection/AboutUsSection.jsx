import React from "react";

export const AboutUsSection = () => {
  return (
    // The main container was already good. No changes here.
    <section className="w-full max-w-6xl mx-auto px-4 py-16 [font-family:'Inria_Serif',Helvetica] font-normal text-black">
      
      {/* Heading with responsive text size */}
      <div className="animate-fade-in opacity-0" style={{ "--animation-delay": "0ms" }}>
        <h2 className="font-bold text-3xl md:text-4xl leading-tight tracking-tight mb-6">
          Who We Are
        </h2>
      </div>

      {/* Paragraph with responsive text size and line height */}
      <div className="animate-fade-in opacity-0" style={{ "--animation-delay": "200ms" }}>
        <p className="text-xl md:text-2xl leading-relaxed md:leading-loose tracking-wide">
          TheOneProperty is a trusted real estate platform that connects
          builders, buyers, and investors through a centralized, admin-managed
          property listing system. Unlike other fragmented portals, every
          property listed here is carefully verified and uploaded by our admin
          team, ensuring authenticity and transparency.
        </p>
      </div>

    </section>
  );
};