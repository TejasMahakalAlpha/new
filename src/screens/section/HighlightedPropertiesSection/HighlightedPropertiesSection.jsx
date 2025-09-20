import React from "react";
import { Card, CardContent } from "../../../components/ui/card";
import { ScrollArea, ScrollBar } from "../../../components/ui/scroll-area";

export const HighlightedPropertiesSection = () => {
  const properties = [
    // ... aapka data jaisa tha waisa hi rahega
    { id: 1, title: "2BHK in Mumbai", price: "40,000", image: "https://c.animaapp.com/mfqosuo4NzPcMK/img/rectangle-8.png", animationDelay: "0ms" },
    { id: 2, title: "2BHK in Pune", price: "90,000", image: "https://c.animaapp.com/mfqosuo4NzPcMK/img/rectangle-8-4.png", animationDelay: "200ms" },
    { id: 3, title: "2BHK in Pune", price: "99,000", image: "https://c.animaapp.com/mfqosuo4NzPcMK/img/rectangle-8-2.png", animationDelay: "400ms" },
    { id: 4, title: "2BHK in Mumbai", price: "40,000", image: "https://c.animaapp.com/mfqosuo4NzPcMK/img/rectangle-8-3.png", animationDelay: "600ms" },
    { id: 5, title: "2BHK in Pune", price: "90,000", image: "https://c.animaapp.com/mfqosuo4NzPcMK/img/rectangle-8-4.png", animationDelay: "800ms" },
    { id: 6, title: "2BHK in Pune", price: "99,000", image: "https://c.animaapp.com/mfqosuo4NzPcMK/img/rectangle-8-5.png", animationDelay: "1000ms" },
  ];

  return (
    <section className="w-full relative [font-family:'Inria_Serif',Helvetica]">
      <ScrollArea className="w-full whitespace-nowrap">
        {/* Added padding directly to the scroll area container */}
        <div className="flex w-max space-x-6 px-4 sm:px-6 lg:px-8 py-4">
          {properties.map((property) => (
            <Card
              key={property.id}
              // ## IMPROVEMENT 1: Responsive Card Width ##
              // Mobile pe 90% width, tablet pe 400px, desktop pe original 523px
              className="flex-shrink-0 w-[85vw] sm:w-[400px] lg:w-[523px] bg-white border-2 border-[#2264ac] rounded-lg hover:shadow-lg transition-shadow duration-300 animate-fade-in opacity-0"
              style={{ "--animation-delay": property.animationDelay }}
            >
              <CardContent className="flex flex-col items-start p-6 sm:p-8 h-full">
                <img
                  // ## IMPROVEMENT 2: Flexible Inner Width ##
                  className="w-full h-auto aspect-[4/3] object-cover rounded mb-6"
                  alt={property.title}
                  src={property.image}
                />
                <div className="flex flex-col w-full items-start gap-3">
                  <h3 
                    // ## IMPROVEMENT 3: Responsive Font Size ##
                    className="w-full text-2xl md:text-3xl text-black truncate"
                  >
                    {property.title}
                  </h3>
                  <div className="inline-flex items-center gap-2">
                    <img
                      className="w-3 h-4"
                      alt="Rupee Icon"
                      src="https://c.animaapp.com/mfqosuo4NzPcMK/img/vector.svg"
                    />
                    <span className="font-medium text-2xl md:text-3xl text-black [font-family:'Inter',Helvetica]">
                      {property.price}
                    </span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
        <ScrollBar orientation="horizontal" className="mt-4" />
      </ScrollArea>
    </section>
  );
};