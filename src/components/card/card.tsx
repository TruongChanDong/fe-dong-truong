import React, { useState, useEffect } from "react";
import { HeartIcon } from "@heroicons/react/24/outline";
import { CardProductProps } from "../../types/product";
import Button from "../elements/buttons/button";
import { useProduct } from "../../hooks/useProduct";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { Link } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { clear } from "../../redux/slice/productSlice";

const CardProduct = ({ product }: CardProductProps) => {
  const { isLoggedIn } = useAuth();
  const dispatch = useDispatch();
  const likedProductIds = useSelector(
    (state: RootState) => state.product.likedProductIds
  );

  const [likeStatus, setLikeStatus] = useState<boolean>(
    likedProductIds.includes(product.id)
  );

  const { onAddToCart, handleLikeProduct } = useProduct({
    product,
  });

  useEffect(() => {
    if (!isLoggedIn) {
      setLikeStatus(false);
      dispatch(clear());
    } else {
      setLikeStatus(likedProductIds.includes(product.id));
    }
  }, [likedProductIds, product.id, isLoggedIn, dispatch]);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    onAddToCart(1);
  };

  return (
    <div className="bg-gray-100 w-full p-2 sm:p-4 rounded-lg hover:shadow-lg transition-shadow duration-300 flex flex-col group relative cursor-pointer mx-auto">
      {/* Heart Icon - Positioned on top right */}
      <div
        className="absolute top-2 right-2 text-white cursor-pointer"
        onClick={handleLikeProduct}
      >
        <HeartIcon
          className={`h-6 w-6 transition-all duration-300 ${
            likeStatus ? "fill-current text-red-500 scale-100" : "text-gray-400"
          }`}
        />
      </div>

      {/* Product Info */}
      <div className="h-full flex flex-col p-2">
        {/* Image - Wrapped with Link */}
        <Link
          to={`/product/${product.id}`}
          className="h-[200px] sm:h-[250px] w-full flex items-center justify-center mb-4"
        >
          <img
            src={product.images[0]}
            alt={product.title}
            className="max-w-full max-h-full object-contain sm:object-cover rounded-md"
          />
        </Link>

        {/* Title - Wrapped with Link */}
        <Link
          to={`/product/${product.id}`}
          className="flex flex-col items-center text-center flex-grow mb-2"
        >
          <h3 className="text-sm xs:text-base sm:text-lg md:text-[18px] lg:text-[20px] xl:text-[22px] font-poppins font-semibold text-gray-900 break-words">
            {product.title}
          </h3>
        </Link>

        <div className="text-center mt-auto my-5">
          <p className="text-xs xs:text-sm sm:text-[14px] md:text-[16px] lg:text-[18px] xl:text-[20px] font-poppins text-[#898989] uppercase">
            {product.category}
          </p>
        </div>

        {/* Price */}
        <div className="text-center mt-auto">
          <p className="text-sm xs:text-base sm:text-[16px] md:text-[18px] lg:text-[20px] xl:text-[22px] font-semibold text-[#3a3a3a]">
            ${product.price}
          </p>
        </div>

        {/* Buttons - Add to Cart */}
        <div className="mt-4 flex flex-col space-y-3">
          <Button
            onClick={handleAddToCart}
            className="bg-white text-yellow-600 font-semibold hover:bg-yellow-600 hover:text-white px-4 sm:px-6 py-2 sm:py-3 text-sm sm:text-base rounded-lg transition-colors"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CardProduct;
