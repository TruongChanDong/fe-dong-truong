import { useParams } from "react-router-dom";
// import { addToCart } from "../../redux/slice/cartSlice";
import { useTranslation } from "react-i18next";
// import { useAuth } from "../../hooks/custom/useAuth";
import { useProductDetails } from "../../hooks/custom/useProductDetails";
import React from "react";
import Counter from "../elements/counter";
import AddCartButton from "../elements/buttons/add";
import { FaFacebook, FaLinkedin, FaTwitter } from "react-icons/fa";
import StarReview from "./star-review";

const ProductOverView = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const { product, loading, error } = useProductDetails(id);

  if (loading) return <div>{t("loading")}</div>;
  if (error) return <div>{error}</div>;

  if (!product) return <div>{t("no_product_found")}</div>;

  return (
    // <div className="bg-white">
    //   <div className="pt-6">
    //     <div className="mx-auto mt-6 max-w-2xl sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:gap-x-8 lg:px-8">
    //       {product.images?.map((image: string, index: number) => (
    //         <img
    //           key={index}
    //           alt={`Product image ${index + 1}`}
    //           src={image}
    //           className="hidden size-full rounded-lg object-cover lg:block"
    //         />
    //       ))}
    //     </div>

    //     <div className="mx-auto max-w-2xl px-4 pb-16 pt-10 sm:px-6 lg:grid lg:max-w-7xl lg:grid-cols-3 lg:grid-rows-[auto_auto_1fr] lg:gap-x-8 lg:px-8 lg:pb-24 lg:pt-16">
    //       <div className="lg:col-span-2 lg:border-r lg:border-gray-200 lg:pr-8">
    //         <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
    //           {product.title}
    //         </h1>
    //         <p className="text-xl font-semibold text-gray-600">
    //           {product.brand}
    //         </p>
    //         <p className="text-lg text-gray-700">
    //           {t("stock")}: {product.stock}
    //         </p>
    //         <p className="text-lg text-gray-700">
    //           {t("rating")}: {product.rating}
    //         </p>
    //         <p className="text-lg text-gray-700">
    //           {t("availability")}: {product.availabilityStatus}
    //         </p>
    //         <p className="text-lg text-gray-700">
    //           {t("shipping_information")}: {product.shippingInformation}
    //         </p>
    //       </div>

    //       <div className="mt-4 lg:row-span-3 lg:mt-0">
    //         <h2 className="sr-only">{t("price")}</h2>
    //         <p className="text-3xl tracking-tight text-gray-900">
    //           {product.price} $
    //         </p>

    //         <div className="mt-10">
    //           <button
    //             onClick={() => handleAddToCart(product)}
    //             type="button"
    //             className="mt-10 flex w-full items-center justify-center rounded-md border border-transparent bg-indigo-600 px-8 py-3 text-base font-medium text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
    //           >
    //             {t("add_to_cart")}
    //           </button>
    //         </div>
    //       </div>

    //       <div className="py-10 lg:col-span-2 lg:col-start-1 lg:border-r lg:border-gray-200 lg:pb-16 lg:pr-8 lg:pt-6">
    //         <div>
    //           <h3 className="sr-only">{t("description")}</h3>

    //           <div className="space-y-6">
    //             <p className="text-base text-gray-900">{product.description}</p>
    //           </div>
    //         </div>

    //         {/* Display Reviews */}
    //         <div className="mt-10">
    //           <h3 className="text-lg font-semibold">{t("reviews")}</h3>
    //           {product.reviews?.map((review: any, index: number) => (
    //             <div key={index} className="border-t border-gray-200 pt-6">
    //               <div className="flex items-center">
    //                 <span className="text-sm font-medium text-gray-900">
    //                   {review.reviewerName}
    //                 </span>
    //                 <span className="ml-2 text-sm text-gray-500">
    //                   ({formatDate(review.date)})
    //                 </span>
    //               </div>
    //               <div className="mt-2 text-sm text-gray-900">
    //                 <p>{review.comment}</p>
    //                 <p>
    //                   {t("rating")}: {review.rating} / 5
    //                 </p>
    //               </div>
    //             </div>
    //           ))}
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    <div className="grid grid-cols-2 px-[100px] py-[35px] gap-10">
      <div className="">
        {product.images?.slice(0, 1).map((image: string, index: number) => (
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
          {product.title}
        </div>
        <p className="text-[24px] font-medium text-[#9f9f9f]">
          {product.price}$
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
            {product.description}
          </p>
        </div>
        <div className="flex mt-8">
          <Counter />
          <AddCartButton
            product={product}
            className="bg-transparent border border-black rounded-xl text-[20px] font-normal ml-5"
          />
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
            <span className="mt-3">{product.sku}</span>
            <span className="mt-3">{product.category}</span>
            <span className="mt-3">{product.tags}</span>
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
