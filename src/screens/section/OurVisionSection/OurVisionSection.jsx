import React from "react";
import { Card, CardContent } from "../../../components/ui/card";

export const OurVisionSection = () => {
  return (
    <section className="w-full flex justify-center py-[85px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
      <Card className="max-w-[883px] w-full border border-solid border-[#0000002e] bg-white">
        <CardContent className="flex items-center justify-center gap-2.5 px-6 py-[85px]">
          <div className="max-w-[680px] w-full text-center [font-family:'Inria_Serif',Helvetica] font-normal text-black text-[40px] tracking-[0] leading-[60px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
            <span className="font-bold">
              Our Vision
              <br />
            </span>
            <span className="text-2xl">
              To become the most trusted platform for property discovery,
              bridging the gap between developers and buyers, while empowering
              people to make confident and informed real estate decisions.
            </span>
          </div>
        </CardContent>
      </Card>
    </section>
  );
};
