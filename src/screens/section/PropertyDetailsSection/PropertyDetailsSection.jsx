import React from "react";
import { Button } from "../../../components/ui/button";

export const PropertyDetailsSection = () => {
  return (
    <section className="w-full max-w-[1198px] mx-auto px-4 py-8">
      <div className="translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
        <p className="[font-family:'Inria_Serif',Helvetica] font-normal text-black text-[32px] tracking-[0] leading-[50px] mb-8">
          TheOneProperty is more than just a real estate listing portal – it is
          a trusted bridge between builders, buyers, and investors. Our platform
          is fully managed by an expert admin team to ensure every property you
          see is authentic, verified, and up to date. We bring together reputed
          builders who want to showcase their projects and genuine buyers who
          are searching for the right property,
        </p>
      </div>

      <div className="flex justify-end translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <Button
          variant="ghost"
          className="h-auto p-2.5 hover:bg-transparent transition-colors"
        >
          <span className="[font-family:'Inria_Serif',Helvetica] font-normal text-[#0d64f9] text-[32px] tracking-[0] leading-[50px] whitespace-nowrap">
            READ MORE
          </span>
        </Button>
      </div>
    </section>
  );
};
