import React from "react";
import header_img from "../../assets/png/Header.png";

interface SubBannerProps {
  title: string;
  breadcrumb: string;
  breadcrumbLink: string;
}

const SubBanner: React.FC<SubBannerProps> = ({
  title,
  breadcrumb,
  breadcrumbLink,
}) => {
  return (
    <div className="relative">
      <div className="w-full">
        <img
          src={header_img}
          alt="Header Image"
          className="w-full h-[300px] sm:h-[400px] object-fit"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2 text-center px-4">
          <h1 className="text-[#000000] text-[32px] sm:text-[48px] font-medium font-poppins">
            {title}
          </h1>
          <span className="text-[#000000] font-poppins text-[14px] sm:text-[16px] font-semibold">
            {breadcrumb} &gt;{" "}
            <span className="text-[#000000] font-poppins text-[14px] sm:text-[16px] font-light">
              {breadcrumbLink}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default SubBanner;
