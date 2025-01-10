import React from "react";

const ReviewSkeleton = () => {
  return (
    <div className="flex flex-col top-0 px-[100px] animate-pulse">
      {/* Tabs Skeleton */}
      <div className="flex justify-center space-x-8 w-full">
        <div className="bg-gray-300 h-[24px] w-[120px] rounded"></div>
        <div className="bg-gray-300 h-[24px] w-[120px] rounded"></div>
      </div>

      {/* Content Skeleton */}
      <div className="mt-8 w-full text-center">
        <div className="bg-gray-300 h-[16px] w-full mx-auto rounded mb-4"></div>
        <div className="bg-gray-300 h-[16px] w-full mx-auto rounded"></div>
      </div>

      {/* Image Grid Skeleton */}
      <div className="grid grid-cols-2 grid-rows-1 mt-8 gap-4 justify-center w-full">
        <div className="bg-gray-300 h-[300px] w-full rounded-lg"></div>
        <div className="bg-gray-300 h-[300px] w-full rounded-lg"></div>
      </div>
    </div>
  );
};

export default ReviewSkeleton;
