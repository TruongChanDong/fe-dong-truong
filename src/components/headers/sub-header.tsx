import React from "react";
import Header from "./header";
import header_img from "../../assets/png/Header.png";

interface SubHeaderProps {
  title: string;
  breadcrumb: string;
  breadcrumbLink: string;
}

const SubHeader: React.FC<SubHeaderProps> = ({
  title,
  breadcrumb,
  breadcrumbLink,
}) => {
  return (
    <div className="relative">
      <Header />
      <div className="w-full">
        <img
          src={header_img}
          alt="Header Image"
          className="w-full h-[400px] object-cover"
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center space-y-2">
          <h1 className="text-[#000000] text-[48px] font-medium font-poppins">
            {title}
          </h1>
          <span className="text-[#000000] font-poppins text-[16px] font-semibold">
            {breadcrumb} &gt;{" "}
            <span className="text-[#000000] font-poppins text-[16px] font-light">
              {breadcrumbLink}
            </span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default SubHeader;
