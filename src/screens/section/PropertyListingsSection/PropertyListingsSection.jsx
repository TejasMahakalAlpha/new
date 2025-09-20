import React from "react";

export const PropertyListingsSection = () => {
  const textSegments = [
    {
      text: "Find",
      className: "text-[#2264ac] [font-family:'Mea_Culpa',cursive]", // Changed to 'cursive' for better fallback
      delay: "0ms",
    },
    {
      text: "Your Dream ",
      className: "[font-family:'Inria_Serif',serif] font-bold text-black", // Changed to 'serif' for better fallback
      delay: "200ms",
    },
    {
      text: "Property",
      className: "text-[#2264ac] [font-family:'Mea_Culpa',cursive]", // Changed to 'cursive' for better fallback
      delay: "400ms",
    },
    {
      text: " with Verified Listings",
      className: "[font-family:'Inria_Serif',serif] font-bold italic text-black", // Changed to 'serif' for better fallback
      delay: "600ms",
    },
  ];

  return (
    // Main section container
    <section className="w-full flex justify-center py-8 px-4 sm:px-6 lg:px-8">
      {/* Responsive Heading Container:
        - text-center to center the text
        - max-w-5xl to limit width on very large screens
        - mx-auto to center the container
        - Removed whitespace-nowrap to allow text to wrap on small screens
      */}
      <h1 className="max-w-5xl mx-auto text-center font-normal tracking-normal leading-tight">
        {textSegments.map((segment, index) => (
          <span
            key={index}
            className={`
              inline-block // Important: allows text to wrap but keeps segments together
              text-4xl // Default font size for mobile
              sm:text-5xl // Medium screens
              md:text-6xl // Larger screens
              lg:text-7xl // Even larger screens
              xl:text-8xl // Largest screens, matching screenshot's large size
              
              translate-y-[-1rem] animate-fade-in opacity-0 ${segment.className}
            `}
            style={{ "--animation-delay": segment.delay }}
          >
            {segment.text}
          </span>
        ))}
      </h1>
    </section>
  );
};