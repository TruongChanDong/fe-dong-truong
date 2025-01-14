import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useProductDetails } from "../../hooks/useProductDetails";
import Counter from "../elements/counter/counter";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import StarReview from "../star-review/star-review";
import Button from "../elements/buttons/button";
import ProductOverViewSkeleton from "../skeleton/product-detail-skeleton";
import { useProduct } from "../../hooks/useProduct";
import { Tag } from "antd";

const ProductOverView = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const { productDetail, loading } = useProductDetails(id);
  const { onAddToCart } = useProduct({ product: productDetail });
  const [selectedQuantity, setSelectedQuantity] = useState(1);

  if (loading)
    return (
      <div>
        <ProductOverViewSkeleton />
      </div>
    );

  if (!productDetail) return <div>{t("no_product_found")}</div>;

  const handleAddToCartWithQuantity = () => {
    onAddToCart(selectedQuantity);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 px-5 sm:px-10 lg:px-[100px] py-[35px]">
      {/* Image Section */}
      <div className="flex justify-center items-center">
        {productDetail.images
          ?.slice(0, 1)
          .map((image: string, index: number) => (
            <img
              key={index}
              alt={`Product image ${index + 1}`}
              src={image}
              className="w-full max-h-[300px] sm:max-h-[400px] lg:max-h-[500px] rounded-lg object-contain"
            />
          ))}
      </div>

      {/* Product Details Section */}
      <div className="font-poppins">
        {/* Title and Price */}
        <h1 className="text-2xl sm:text-[36px] font-normal text-black">
          {productDetail.title}
        </h1>
        <p className="text-lg sm:text-[24px] font-medium text-gray-500 mt-5">
          ${productDetail.price}
        </p>

        {/* Rating */}
        <div className="flex items-center mt-2">
          <StarReview />
        </div>

        {/* Description */}
        <p className="mt-4 text-sm sm:text-[14px] lg:text-[16px] text-black">
          {productDetail.description}
        </p>

        {/* Counter and Add to Cart */}
        <div className="flex flex-wrap items-center mt-8 gap-4">
          <Counter
            productId={productDetail.id}
            initialValue={1}
            onChange={setSelectedQuantity}
          />
          <Button
            onClick={handleAddToCartWithQuantity}
            className="py-3 px-6 border border-black rounded-lg text-lg"
          >
            {t("add_to_cart")}
          </Button>
        </div>

        {/* Additional Info */}
        <hr className="my-8" />
        <div className="grid grid-cols-[100px_10px_1fr] text-sm sm:text-[16px] text-gray-500">
          <div className="flex flex-col">
            <span className="mt-3">SKU</span>
            <span className="mt-3">Category</span>
            <span className="mt-3">Tags</span>
            <span className="mt-3">Share</span>
          </div>
          <div className="flex flex-col">
            <span className="mt-3">:</span>
            <span className="mt-3">:</span>
            <span className="mt-3">:</span>
            <span className="mt-3">:</span>
          </div>
          <div className="flex flex-col">
            <span className="mt-3">{productDetail.sku}</span>
            <span className="mt-3">{productDetail.category}</span>
            <div className="mt-3 max-w-max">
              {Array.isArray(productDetail.tags) &&
                productDetail.tags.map((tag: string, index: number) => (
                  <Tag
                    key={index}
                    className="bg-secondary opacity-1 uppercase font-poppins text-gray-500"
                  >
                    {tag}
                  </Tag>
                ))}
            </div>
            <div className="flex space-x-2 mt-3 text-black">
              <FaFacebook />
              <FaLinkedin />
              <FaTwitter />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductOverView;
