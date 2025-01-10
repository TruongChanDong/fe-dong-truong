/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { useProductDetails } from "../../hooks/useProductDetails";
import { useParams } from "react-router-dom";
import { t } from "i18next";
import { FaStar } from "react-icons/fa";
import ReviewSkeleton from "../skeleton/review-skeleton";

const UserReview = () => {
  const { id } = useParams();
  const { productDetail, loading } = useProductDetails(id);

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

  return (
    <div className="flex flex-col items-center px-4 sm:px-6 lg:px-12 py-8 space-y-6">
      {productDetail.reviews && productDetail.reviews.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full">
          {productDetail.reviews.map((review: any, index: number) => (
            <div
              key={index}
              className="border border-gray-300 rounded-lg p-6 shadow-lg flex flex-col items-center"
            >
              <h4 className="text-lg font-bold text-gray-800 text-center mb-2">
                {review.reviewerName}
              </h4>
              <div className="flex justify-center items-center space-x-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`${
                      i < review.rating ? "text-yellow-400" : "text-gray-300"
                    }`}
                  />
                ))}
              </div>
              <p className="italic text-gray-600 text-center mb-4">
                "{review.comment}"
              </p>
              <p className="text-sm text-gray-500 text-center">
                {review.reviewerEmail}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-center text-gray-500">No reviews available.</p>
      )}
    </div>
  );
};

export default UserReview;
