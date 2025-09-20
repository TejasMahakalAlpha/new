import React from "react";
import { Card, CardContent } from "../../../components/ui/card";

export const PropertyCardsWrapperSection = () => {
  const featureCards = [
    {
      icon: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-7.png",
      title: "Verified Listings By Admin",
      iconSize: "w-9 h-9",
      titleWidth: "w-[158px]",
      gap: "gap-2.5",
      paddingTop: "pt-[21px]",
    },
    {
      icon: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-7-1.png",
      title: "Direct Builder admin collaboration",
      iconSize: "w-12 h-12",
      titleWidth: "w-[158px]",
      gap: "gap-[13px]",
      paddingTop: "pt-2.5",
    },
    {
      icon: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-7-2.png",
      title: "Lead management & easy inquire",
      iconSize: "w-[52px] h-[52px]",
      titleWidth: "w-[166px]",
      gap: "gap-[13px]",
      paddingTop: "pt-2.5",
    },
    {
      icon: "https://c.animaapp.com/mfqosuo4NzPcMK/img/image-7-3.png",
      title: "Home Lone Assistance",
      iconSize: "w-[46px] h-[46px]",
      titleWidth: "w-[162px]",
      gap: "gap-[13px]",
      paddingTop: "pt-2.5",
    },
  ];

  return (
    <section className="w-full flex justify-center py-8">
      <div className="flex flex-wrap justify-center gap-6 lg:gap-[153px] max-w-7xl">
        {featureCards.map((card, index) => (
          <Card
            key={index}
            className={`w-[278px] h-[164px] bg-[#f3f9ff] border-2 border-[#2264ac] rounded-[10px] translate-y-[-1rem] animate-fade-in opacity-0`}
            style={{ "--animation-delay": `${index * 200}ms` }}
          >
            <CardContent
              className={`flex flex-col items-center ${card.gap} ${card.paddingTop} pb-2.5 px-[13px] h-full`}
            >
              <img
                className={`${card.iconSize} object-cover`}
                alt="Feature icon"
                src={card.icon}
              />
              <div
                className={`${card.titleWidth} [font-family:'Inria_Serif',Helvetica] font-bold text-black text-xl tracking-[0] leading-[normal] text-center`}
              >
                {card.title}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
};
