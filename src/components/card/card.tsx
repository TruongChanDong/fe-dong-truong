import React, { useState, useEffect } from "react";
import { HeartIcon, ShareIcon } from "@heroicons/react/24/outline";
import { CardProductProps } from "../../types/product";
import Button from "../elements/buttons/button";
import { useProduct } from "../../hooks/useProduct";
import { toggleLike } from "../../redux/slice/productSlice";
import { useAuth } from "../../hooks/useAuth";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

const CardProduct = ({ product }: CardProductProps) => {
  const { dispatch } = useAuth();

  const likedProducts = useSelector(
    (state: RootState) => state.product.likedProducts
  );

  const [likeStatus, setLikeStatus] = useState<boolean>(
    likedProducts.includes(product.id)
  );

  const { onAddToCart, handleClick, handleLikeProduct } = useProduct({
    product,
  });

  useEffect(() => {
    setLikeStatus(likedProducts.includes(product.id));
  }, [likedProducts, product.id]);

  const handleLikeClick = (productId: string) => {
    const newStatus = !likeStatus;
    setLikeStatus(newStatus);
    dispatch(toggleLike(productId));
    handleLikeProduct(productId);
  };

  return (
    <div
      className="bg-gray-100 w-full p-2 sm:p-4 rounded-lg 
      hover:shadow-lg transition-shadow duration-300 flex flex-col group relative cursor-pointer mx-auto"
    >
      {/* Product Info */}
      <div className="h-full flex flex-col p-2">
        {/* Hình ảnh sản phẩm */}
        <div className="h-[200px] sm:h-[250px]  w-full flex items-center justify-center">
          <img
            src={product.images[0]}
            alt={product.title}
            className="max-w-full max-h-full object-contain sm:object-cover rounded-md mb-4"
          />
        </div>

        {/* Tiêu đề và danh mục */}
        <div className="flex flex-col items-center text-center flex-grow">
          <h3 className="text-sm xs:text-base sm:text-lg md:text-[18px] lg:text-[20px] xl:text-[22px] font-poppins font-semibold text-gray-900 break-words mb-2">
            {product.title}
          </h3>
        </div>

        <div className="text-center mt-auto my-5">
          <p className="text-xs xs:text-sm sm:text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] font-poppins text-[#898989] uppercase">
            {product.category}
          </p>
        </div>

        {/* Giá */}
        <div className="text-center mt-auto">
          <p className="text-sm xs:text-base sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] font-semibold text-[#3a3a3a]">
            ${product.price}
          </p>
        </div>
      </div>

      {/* Hover Overlay for Desktop */}
      <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-lg"></div>

      {/* Hover Actions for Desktop */}
      <div
        className="absolute inset-0 flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 
        sm:flex hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Add to Cart Button */}
        <Button
          onClick={onAddToCart}
          className="bg-white text-yellow-600 font-semibold hover:bg-yellow-600 hover:text-white 
          px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-lg transition-colors"
        >
          Add to Cart
        </Button>

        {/* Like and Share */}
        <div className="mt-3 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          <button
            onClick={() => handleLikeClick(product.id)}
            className={`relative flex items-center text-sm font-semibold transition-all duration-300 ${
              likeStatus ? "text-red-500 transform scale-100" : "text-white"
            } `}
          >
            <HeartIcon
              className={`h-6 w-6 transition-all duration-300 ${
                likeStatus ? "fill-current text-red-500 scale-100" : ""
              }`}
            />
            <span className="ml-2">{likeStatus ? "Liked" : "Like"}</span>{" "}
          </button>
        </div>

        {/* View Details Button */}
        <Button
          onClick={handleClick}
          className="mt-3 bg-white text-yellow-600 font-semibold hover:bg-yellow-600 hover:text-white 
          px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-lg transition-colors"
        >
          View Details
        </Button>
      </div>

      {/* Mobile Actions */}
      <div
        className="absolute inset-0 flex-col items-center justify-center opacity-0 sm:opacity-100 transition-opacity duration-300 z-10 
        sm:hidden flex"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Add to Cart Button (Mobile) */}
        <Button
          onClick={onAddToCart}
          className="bg-white text-yellow-600 font-semibold hover:bg-yellow-600 hover:text-white 
          px-4 py-2 text-sm sm:text-base rounded-lg transition-colors"
        >
          Add to Cart
        </Button>

        {/* Like and Share (Mobile) */}
        <div className="mt-3 flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4">
          <button
            aria-label="Like Product"
            className="bg-transparent text-white text-sm font-medium py-2 px-4 rounded-full flex items-center space-x-2"
            onClick={(e) => e.stopPropagation()}
          >
            <HeartIcon className="h-5 w-5" />
            <span>Like</span>
          </button>
          <button
            aria-label="Share Product"
            className="bg-transparent text-white text-sm font-medium py-2 px-4 rounded-full flex items-center space-x-2"
            onClick={(e) => e.stopPropagation()}
          >
            <ShareIcon className="h-5 w-5" />
            <span>Share</span>
          </button>
        </div>

        {/* View Details Button (Mobile) */}
        <Button
          onClick={handleClick}
          className="mt-3 bg-white text-yellow-600 font-semibold hover:bg-yellow-600 hover:text-white 
          px-4 py-2 text-sm sm:text-base rounded-lg transition-colors"
        >
          View Details
        </Button>
      </div>
    </div>
  );
};

export default CardProduct;
