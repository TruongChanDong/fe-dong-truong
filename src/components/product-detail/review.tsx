/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useProductDetails } from "../../hooks/custom/useProductDetails";
import { useParams } from "react-router-dom";
import { t } from "i18next";
import UserReview from "./user-review";

const Review = () => {
  const { id } = useParams();
  const { productDetail, loading, error } = useProductDetails(id);
  const [activeTab, setActiveTab] = useState("Description");

  if (loading)
    return (
      <div className="flex justify-center items-center h-screen">
        {t("loading")}
      </div>
    );
  if (error)
    return (
      <div className="flex justify-center items-center h-screen">{error}</div>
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
          <p className="text-center text-[16px] text-[#9f9f9f] font-normal">
            {productDetail.description || "No description available."}
          </p>
        );
      case "Reviews":
        return (
          <div className="flex items-center">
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
      <div className="flex flex-col items-center px-[100px] py-[65px]">
        <div className="flex justify-center space-x-8 font-poppins mt-12 text-[24px] font-medium text-[#000000]">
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
        <div className="mt-8 text-center">{renderTabContent()}</div>
        <div className="grid grid-cols-2 grid-rows-1 mt-8 gap-4 justify-center">
          {productDetail.images
            ?.slice(0, 2)
            .map((image: string, index: number) => (
              <img
                key={index}
                alt={`Product image ${index + 1}`}
                src={image}
                className="rounded-lg object-cover w-full h-[500px] mt-9"
              />
            ))}
        </div>
      </div>
    </>
  );
};

export default Review;
