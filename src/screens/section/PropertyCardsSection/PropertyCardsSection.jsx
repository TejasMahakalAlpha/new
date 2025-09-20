import React from "react";
import { Button } from "../../../components/ui/button";

export const PropertyCardsSection = () => {
  const navigationItems = [
    { label: "Home", active: true },
    { label: "About Us", active: false },
    { label: "Contact Us", active: false },
    { label: "Properties", active: false },
  ];

  return (
    <header className="flex w-full h-[120px] items-center justify-between px-[120px] py-8 bg-[#f9fcff] translate-y-[-1rem] animate-fade-in opacity-0">
      <div className="relative w-fit [font-family:'Inria_Serif',Helvetica] font-normal text-transparent text-2xl tracking-[0] leading-[normal] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
        <span className="font-bold text-[#2264ac]">TheOne</span>
        <span className="font-bold text-black">Property</span>
      </div>

      <div className="inline-flex items-center gap-[169px] relative flex-[0_0_auto]">
        <nav className="inline-flex items-center gap-[104px] relative flex-[0_0_auto] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          {navigationItems.map((item, index) => (
            <a
              key={item.label}
              href="#"
              className={`relative w-fit mt-[-1.00px] [font-family:'Inria_Serif',Helvetica] font-bold text-2xl tracking-[0] leading-[normal] transition-colors hover:text-[#2264ac] ${
                item.active ? "text-[#2264ac]" : "text-black"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <Button className="flex w-[255px] h-14 items-center justify-center gap-2.5 px-14 py-[13px] bg-[#2264ac] hover:bg-[#1a4f87] rounded-[5px] transition-colors translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms] h-auto">
          <span className="relative w-fit [font-family:'Inria_Serif',Helvetica] font-bold text-[#f9fcff] text-base tracking-[0] leading-[normal] whitespace-nowrap">
            Enquire Now
          </span>
        </Button>
      </div>
    </header>
  );
};
