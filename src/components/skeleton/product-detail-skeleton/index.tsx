import React from "react";

const ProductOverViewSkeleton = () => {
  return (
    <div className="grid grid-cols-2 px-[100px] py-[35px] gap-10 animate-pulse">
      {/* Left Column: Placeholder for Image */}
      <div className="bg-gray-300 rounded-lg w-full h-[500px] lg:block"></div>

      {/* Right Column: Placeholder for Product Details */}
      <div className="font-poppins">
        {/* Title Placeholder */}
        <div className="bg-gray-300 h-[42px] w-[70%] rounded mb-4"></div>

        {/* Price Placeholder */}
        <div className="bg-gray-300 h-[24px] w-[30%] rounded mb-6"></div>

        {/* Rating Placeholder */}
        <div className="flex items-center space-x-2 mb-6">
          <div className="bg-gray-300 h-[24px] w-[60px] rounded"></div>
          <div className="bg-gray-300 h-[24px] w-[100px] rounded"></div>
        </div>

        {/* Description Placeholder */}
        <div className="space-y-2">
          <div className="bg-gray-300 h-[13px] w-full rounded"></div>
          <div className="bg-gray-300 h-[13px] w-[90%] rounded"></div>
          <div className="bg-gray-300 h-[13px] w-[80%] rounded"></div>
        </div>

        {/* Quantity Counter and Add-to-Cart Placeholder */}
        <div className="flex mt-8 space-x-4">
          <div className="bg-gray-300 h-[40px] w-[120px] rounded"></div>
          <div className="bg-gray-300 h-[40px] w-[150px] rounded"></div>
        </div>

        <hr className="mt-14" />

        {/* Metadata Section Placeholder */}
        <div className="grid grid-cols-[100px_10px_1fr] font-normal text-[#9f9f9f] text-[16px] items-start mt-6 space-y-3">
          {/* Labels */}
          <div className="flex flex-col text-left">
            <div className="bg-gray-300 h-[16px] w-[70px] rounded mt-3"></div>
            <div className="bg-gray-300 h-[16px] w-[70px] rounded mt-3"></div>
            <div className="bg-gray-300 h-[16px] w-[70px] rounded mt-3"></div>
            <div className="bg-gray-300 h-[16px] w-[70px] rounded mt-3"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductOverViewSkeleton;
