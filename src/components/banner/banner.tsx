import banner from "../../assets/png/Banner-Background.png";
import React from "react";
import BannerContent from "./banner-content";

export default function Banner() {
  return (
    <section className="relative w-full h-[800px] text-white">
      {/* Background Image with Overlay */}
      <div
        className="absolute inset-0 bg-cover bg-center w-full h-full"
        style={{
          backgroundImage: `url(${banner})`,
        }}
      >
        <div className="absolute inset-0 bg-black opacity-30"></div>{" "}
        {/* Overlay */}
      </div>

      {/* Banner Content */}
      <BannerContent />
    </section>
  );
}
