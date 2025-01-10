import React, { useState } from "react";
import { useProductDetails } from "../../hooks/useProductDetails";
import { useParams } from "react-router-dom";
import { t } from "i18next";
import UserReview from "../user-review/user-review";
import ReviewSkeleton from "../skeleton/review-skeleton";

const Review = () => {
  const { id } = useParams();
  const { productDetail, loading } = useProductDetails(id);
  const [activeTab, setActiveTab] = useState("Description");

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        <ReviewSkeleton />
      </div>
    );

  if (!productDetail)
    return (
      <div className="flex justify-center items-center h-screen">
        {t("no_product_found")}
      </div>
    );

  const renderTabContent = () => {
    switch (activeTab) {
      case "Description":
        return (
          <p className="text-center text-sm sm:text-[16px] text-gray-500 font-normal">
            {productDetail.description || "No description available."}
          </p>
        );
      case "Reviews":
        return (
          <div className="flex justify-center">
            <UserReview />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <hr />
      <div className="flex flex-col items-center px-4 sm:px-10 lg:px-[100px] py-8 sm:py-[65px]">
        {/* Tab Buttons */}
        <div className="flex justify-center space-x-4 sm:space-x-8 font-poppins mt-6 sm:mt-12 text-base sm:text-[24px] font-medium">
          <button
            className={`${
              activeTab === "Description" ? "text-black" : "text-gray-500"
            }`}
            onClick={() => setActiveTab("Description")}
          >
            Description
          </button>
          <button
            className={`${
              activeTab === "Reviews" ? "text-black" : "text-gray-500"
            }`}
            onClick={() => setActiveTab("Reviews")}
          >
            Reviews
          </button>
        </div>

        {/* Tab Content */}
        <div className="mt-4 sm:mt-8 text-center">{renderTabContent()}</div>

        {/* Images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6 sm:mt-8">
          {productDetail.images
            ?.slice(0, 2)
            .map((image: string, index: number) => (
              <img
                key={index}
                alt={`Product image ${index + 1}`}
                src={image}
                className="rounded-lg object-cover max-w-full max-h-[200px] sm:max-h-[300px] lg:max-h-[500px]"
              />
            ))}
        </div>
      </div>
    </>
  );
};

export default Review;
