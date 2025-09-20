import React from "react";

export const FooterSection = () => {
  const quickLinks = ["Home", "About Us", "Properties", "Contact Us"];

  const socialMediaPlatforms = [
    "Facebook",
    "Instagram",
    "Linked In",
    "Twitter/X",
  ];

  return (
    <footer className="w-full bg-[#f8fbff] px-4 py-16 md:px-8 lg:px-[167px] lg:py-[86px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:0ms]">
      <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-[117px] max-w-[1980px] mx-auto">
        <div className="flex flex-col w-full lg:w-[523px] items-start gap-[17px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:200ms]">
          <div className="relative w-full h-auto [font-family:'Inria_Serif',Helvetica] font-normal text-2xl tracking-[0] leading-[50px]">
            <span className="font-bold text-[#2264ac]">TheOne</span>
            <span className="font-bold text-black">
              Property
              <br />
            </span>
            <span className="text-black text-xl">
              TheOneProperty is a trusted real estate platform that connects
              builders, buyers, and investors through admin-verified property
              listings.
            </span>
          </div>

          <div className="relative w-fit [font-family:'Inria_Serif',Helvetica] font-normal text-black text-2xl tracking-[0] leading-[50px]">
            <span className="font-bold">
              Copyright Line
              <br />
            </span>
            <span className="text-xl">
              © 2025 TheOneProperty. All Rights Reserved.
            </span>
          </div>
        </div>

        <div className="relative w-full lg:w-40 [font-family:'Inria_Serif',Helvetica] font-normal text-2xl tracking-[0] leading-[50px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:400ms]">
          <span className="font-bold text-[#2264ac]">
            Quick Links
            <br />
          </span>
          <div className="text-black text-xl">
            {quickLinks.map((link, index) => (
              <div
                key={index}
                className="hover:text-[#2264ac] transition-colors cursor-pointer"
              >
                {link}
                <br />
              </div>
            ))}
          </div>
        </div>

        <div className="w-full lg:w-[433px] font-normal text-2xl leading-[50px] relative [font-family:'Inria_Serif',Helvetica] tracking-[0] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:600ms]">
          <span className="font-bold text-[#2264ac]">
            Contact Information
            <br />
          </span>
          <span className="text-black text-xl">
            📍 Address: Mary Villa, Badalepada, Giriz, Vasai West 📞 Phone: +91
            93223 42225 ✉ Email: info@theoneproperty.c
          </span>
          <span className="font-bold text-black text-xl">om</span>
        </div>

        <div className="relative w-full lg:w-fit [font-family:'Inria_Serif',Helvetica] font-normal text-2xl tracking-[0] leading-[50px] translate-y-[-1rem] animate-fade-in opacity-0 [--animation-delay:800ms]">
          <span className="font-bold text-[#2264ac]">
            Social Media Icons
            <br />
          </span>
          <div className="text-black text-xl">
            {socialMediaPlatforms.map((platform, index) => (
              <div
                key={index}
                className="hover:text-[#2264ac] transition-colors cursor-pointer"
              >
                {platform}
                <br />
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
