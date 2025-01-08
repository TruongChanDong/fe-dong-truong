/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { useProductDetails } from "../../hooks/custom/useProductDetails";
import { useParams } from "react-router-dom";
import { t } from "i18next";
import { FaStar } from "react-icons/fa";

const UserReview = () => {
  const { id } = useParams();
  const { productDetail, loading, error } = useProductDetails(id);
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

  return (
    <div className="flex items-center px-4">
      {productDetail.reviews && productDetail.reviews.length > 0 ? (
        productDetail.reviews.map((review: any, index: number) => (
          <div
            key={index}
            className="border border-gray-300 rounded-lg p-6 shadow-lg w-full max-w-xl my-4 mx-3"
          >
            <div className="flex items-center justify-center mb-4">
              <h4 className="text-lg font-bold text-gray-800 text-center">
                {review.reviewerName}
              </h4>
            </div>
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
            <p className="italic text-gray-600 mb-4 text-center">
              "{review.comment}"
            </p>
            <p className="text-sm text-gray-500 text-center">
              {review.reviewerEmail}
            </p>
          </div>
        ))
      ) : (
        <p className="text-center">No reviews available.</p>
      )}
    </div>
  );
};

export default UserReview;
