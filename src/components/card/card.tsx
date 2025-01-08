import React from "react";
import { HeartIcon, ShareIcon } from "@heroicons/react/24/outline";
import { CardProductProps } from "../../types/product";
import ProductInfo from "../product/product-info";
import Button from "../elements/buttons/button";
import useProduct from "../../hooks/useProduct";

const CardProduct = ({ product }: CardProductProps) => {
  const { onAddToCart, handleClick } = useProduct({ product });

  return (
    <div className="bg-[#f4f5f7] w-full h-full p-4 rounded-lg hover:shadow-xl transition-shadow duration-300 max-w-xs flex flex-col group relative cursor-pointer">
      <ProductInfo product={product} />

      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-lg"></div>

      <div
        className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <Button
          onClick={onAddToCart}
          className="text-[#b88e2f] font-semibold  hover:bg-[#b88e2f] hover:text-white bg-white 
          w-auto h-auto pt-[12px] pb-[12px] pl-[55px] pr-[50px] text-[16px]"
        >
          {"add_to_cart"}
        </Button>

        <div className="mt-4 flex space-x-4">
          <button
            className="bg-transparent text-white text-[16px] font-poppins font-semibold py-2 px-4 rounded-full flex items-center space-x-2"
            onClick={(e) => e.stopPropagation()}
          >
            <HeartIcon className="h-5 w-5" />
            <span>Like</span>
          </button>
          <button
            className="bg-transparent text-white text-[16px] font-poppins font-semibold py-2 px-4 rounded-full flex items-center space-x-2"
            onClick={(e) => e.stopPropagation()}
          >
            <ShareIcon className="h-5 w-5" />
            <span>Share</span>
          </button>
        </div>
        <Button
          onClick={handleClick}
          productId={product.id}
          className="w-auto h-auto mt-3 bg-white pt-[12px] pb-[12px] pl-[55px] pr-[50px] text-[16px] 
        text-[#b88e2f] font-semibold hover:bg-[#b88e2f] hover:text-white "
        >
          {"viewDetails"}
        </Button>
      </div>
    </div>
  );
};

export default CardProduct;
