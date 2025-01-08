import React from "react";
import { useProductDetails } from "../../hooks/custom/useProductDetails";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";

const StarReview = () => {
  const { t } = useTranslation();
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
    <div>
      <div className="flex items-center px-4">
        {productDetail.rating > 0 ? (
          <div className=" rounded-lg w-full max-w-xl ">
            <div className="flex justify-center items-center space-x-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <FaStar
                  key={i}
                  className={`${
                    i < productDetail.rating
                      ? "text-yellow-400"
                      : "text-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          <p className="text-center">No reviews available.</p>
        )}
      </div>
    </div>
  );
};

export default StarReview;
