import banner from "../../assets/png/Banner-Background.png";
import { useTranslation } from "react-i18next";
import Button from "../elements/buttons/button";
import React from "react";

export default function Banner() {
  const { t } = useTranslation();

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
      <div className="absolute right-4 top-1/4 z-10 flex flex-col items-start justify-center space-y-6 bg-[#FFF3E3] rounded-lg p-6 sm:p-8 md:p-10 max-w-[90%] sm:max-w-[85%] md:max-w-[643px]">
        <span className="text-sm sm:text-[16px] font-poppins font-semibold text-[#333333]">
          {t("new-arrival")}
        </span>
        <h3 className="text-3xl sm:text-[52px] leading-tight font-poppins font-bold text-[#B88E2F]">
          {t("discover-our")}
          <br />
          {t("new-collection")}
        </h3>
        <p className="text-base sm:text-xl max-w-full sm:max-w-lg text-black">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut elit
          tellus, luctus nec ullamcorper mattis.
        </p>
        <Button
          className="bg-primary pt-[25px] pb-[25px] pl-[72px] pr-[72px] hover:border-[#B88E2F] 
            font-bold text-white uppercase hover:bg-white hover:text-[#B88E2F] mt-6"
          to="/login"
        >
          {t("buy-now")}
        </Button>
      </div>
    </section>
  );
}
