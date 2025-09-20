import React from "react";
import { Card, CardContent } from "../../../components/ui/card";

export const OurMissionSection = () => {
  return (
    // Section container was already good
    <section className="w-full flex justify-center px-4 py-16 sm:py-20 [font-family:'Inria_Serif',Helvetica]">
      <Card className="w-full max-w-4xl border border-solid border-black/20 bg-white animate-fade-in opacity-0" style={{ "--animation-delay": "200ms" }}>
        <CardContent className="p-8 sm:p-12 text-center">
          
          {/* ## IMPROVEMENT 1: Using Semantic Tags (h2 and p) ## */}
          <h2 
            // ## IMPROVEMENT 2: Responsive font size for the heading ##
            className="font-bold text-3xl md:text-4xl text-black mb-6"
          >
            Our Mission
          </h2>

          <p 
            // ## IMPROVEMENT 2: Responsive font size for the paragraph ##
            className="text-xl md:text-2xl text-black/90 leading-relaxed"
          >
            To simplify real estate discovery by creating a secure and
            transparent marketplace where builders can showcase their projects
            and buyers can find reliable property information in one place.
          </p>

        </CardContent>
      </Card>
    </section>
  );
};