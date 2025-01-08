import React from "react";
import { CardProductProps } from "../../types/product";

const ProductInfo = ({ product }: CardProductProps) => {
  return (
    <div className="h-full flex flex-col">
      {/* Hình ảnh sản phẩm */}
      <div className="h-[301px] w-full flex items-center justify-center">
        <img
          src={product.images[0]}
          alt={product.title}
          className="w-full h-full object-cover rounded-md mb-4"
        />
      </div>

      {/* Tiêu đề và danh mục */}
      <div className="mb-2 flex flex-col items-center text-center flex-grow">
        <h3 className="text-[24px] font-poppins font-semibold text-gray-900 break-words">
          {product.title}
        </h3>
        <p className="text-[16px] font-poppins text-[#898989] uppercase">
          {product.category}
        </p>
      </div>

      {/* Giá */}
      <div className="text-center mt-auto">
        <p className="text-[20px] font-semibold text-[#3a3a3a]">
          ${product.price}
        </p>
      </div>
    </div>
  );
};

export default ProductInfo;
