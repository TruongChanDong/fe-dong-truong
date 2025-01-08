import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useProductDetails } from "../../hooks/custom/useProductDetails";
import React from "react";
import Counter from "../elements/counter";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import StarReview from "./star-review";
import Button from "../elements/buttons/button";
import useProduct from "../../hooks/useProduct";
import { useCart } from "../../hooks/useCart";

const ProductOverView = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const { productDetail, loading, error } = useProductDetails(id);
  const { onAddToCart } = useProduct({ product: productDetail });
  const { cartItems } = useCart();

  if (loading) return <div>{t("loading")}</div>;
  if (error) return <div>{error}</div>;

  if (!productDetail) return <div>{t("no_product_found")}</div>;

  const cartItem = cartItems.find((item) => item.id === productDetail.id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;

  return (
    <div className="grid grid-cols-2 px-[100px] py-[35px] gap-10">
      <div className="">
        {productDetail.images
          ?.slice(0, 1)
          .map((image: string, index: number) => (
            <img
              key={index}
              alt={`Product image ${index + 1}`}
              src={image}
              className="hidden size-full rounded-lg object-cover lg:block"
            />
          ))}
      </div>
      <div className="font-poppins">
        <div className="text-[42px] font-normal text-[#000000]">
          {productDetail.title}
        </div>
        <p className="text-[24px] font-medium text-[#9f9f9f]">
          {productDetail.price}$
        </p>
        <div className="flex items-center">
          <div>
            <p>Rating:</p>
          </div>
          <div className="ml-2 pt-4">
            <StarReview />
          </div>
        </div>

        <div className="w-[420px]">
          <p className="text-[13px] font-normal text-[#000000] mt-4 ">
            {productDetail.description}
          </p>
        </div>
        <div className="flex mt-8">
          <div>
            <Counter productId={productDetail.id} quantity={quantityInCart} />
          </div>
          <div>
            <Button
              onClick={onAddToCart}
              className="pt-[12px] pb-[12px] pl-[55px] pr-[50px] bg-transparent border border-black rounded-xl text-[20px] font-normal ml-5"
            >
              {"add_to_cart"}
            </Button>
          </div>
        </div>
        <hr className="mt-14" />
        <div className="grid grid-cols-[100px_10px_1fr] font-normal text-[#9f9f9f] text-[16px] items-start">
          <div className="flex flex-col text-left">
            <span className="mt-3">SKU</span>
            <span className="mt-3">Category</span>
            <span className="mt-3">Tags</span>
            <span className="mt-3">Share</span>
          </div>

          <div className="flex flex-col text-center">
            <span className="mt-3">:</span>
            <span className="mt-3">:</span>
            <span className="mt-3">:</span>
            <span className="mt-3">:</span>
          </div>

          <div className="flex flex-col text-left ml-3">
            <span className="mt-3">{productDetail.sku}</span>
            <span className="mt-3">{productDetail.category}</span>
            <span className="mt-3">{productDetail.tags}</span>
            <div className="flex text-black space-x-2 mt-3">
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
