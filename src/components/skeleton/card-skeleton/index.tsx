import React from "react";

const CardSkeleton = () => {
  return (
    <div>
      <div className="bg-[#f4f5f7] w-full h-full p-4 rounded-lg hover:shadow-xl transition-shadow duration-300 max-w-xs flex flex-col relative cursor-pointer">
        {/* Image Placeholder */}
        <div className="bg-gray-200 h-48 w-full rounded-lg animate-pulse"></div>

        {/* Title Placeholder */}
        <div className="mt-4 bg-gray-200 h-6 w-3/4 rounded-md animate-pulse"></div>

        {/* Price Placeholder */}
        <div className="mt-2 bg-gray-200 h-4 w-1/2 rounded-md animate-pulse"></div>

        <div className="mt-4 bg-gray-200 h-10 w-full rounded-lg"></div>
      </div>
    </div>
  );
};

export default CardSkeleton;
