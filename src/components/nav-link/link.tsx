import React from "react";
import { Link, useParams } from "react-router-dom";
import { useProductDetails } from "../../hooks/useProductDetails";

const ProductDetailLink = () => {
  const { id } = useParams();
  const { productDetail } = useProductDetails(id);

  return (
    <div className="bg-secondary py-3 px-4 sm:py-5 sm:px-24">
      <div className="flex flex-wrap items-center space-x-2 text-gray-500 text-sm sm:text-[16px] font-poppins">
        <Link
          to="/"
          className="hover:text-black transition-colors whitespace-nowrap"
        >
          Home
        </Link>
        <span className="text-black font-medium text-lg sm:text-[30px]">›</span>

        <Link
          to="/product"
          className="hover:text-black transition-colors whitespace-nowrap"
        >
          Shop
        </Link>
        <span className="hidden sm:inline-block text-gray-500 font-light text-[20px]">
          |
        </span>
        <span className="text-black font-medium truncate max-w-full">
          {productDetail?.title}
        </span>
      </div>
    </div>
  );
};

export default ProductDetailLink;
