import React from "react";
import { Link, useParams } from "react-router-dom";
import { useProductDetails } from "../../hooks/custom/useProductDetails";

const ProductDetailLink = () => {
  const { id } = useParams();
  const { product } = useProductDetails(id);

  return (
    <div className="bg-secondary py-5 px-24">
      <div className="flex items-center space-x-2 text-[#9f9f9f] text-[16px] font-poppins">
        <Link to="/" className="hover:text-black transition-colors">
          Home
        </Link>
        <span className="text-black font-medium text-[30px]">›</span>

        <Link to="/shop" className="hover:text-black transition-colors">
          Shop
        </Link>
        <span className="text-[#9f9f9f] font-light text-[20px]">|</span>
        <span className="text-black font-medium">{product?.title}</span>
      </div>
    </div>
  );
};

export default ProductDetailLink;
