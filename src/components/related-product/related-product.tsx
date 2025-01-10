import React from "react";
import Button from "../elements/buttons/button";
import CardProduct from "../card/card";
import CardSkeleton from "../skeleton/card-skeleton";
import { useFetchProducts } from "../../hooks/useProduct";

const RelatedProduct = () => {
  const { products, loading } = useFetchProducts();

  return (
    <div className="font-poppins px-4 sm:px-8 lg:px-16">
      <hr />
      <div className="text-[24px] sm:text-[32px] lg:text-[36px] font-medium text-black mt-10 text-center">
        Related Products
      </div>
      <div className="flex justify-center">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 mt-8 w-full">
          {loading
            ? Array.from({ length: 4 }).map((_, index) => (
                <CardSkeleton key={index} />
              ))
            : products
                .slice(0, 4)
                .map((product) => (
                  <CardProduct key={product.id} product={product} />
                ))}
        </div>
      </div>

      <div className="flex justify-center">
        <Button
          to="/product"
          className="mt-8 mb-12 border-[#b88e2f] text-[#b88e2f] font-semibold text-[14px] sm:text-[16px] border-solid border-[1px] px-8 py-3 rounded-lg
          hover:text-white hover:bg-[#b88e2f] hover:border-transparent transition-all"
        >
          Show More
        </Button>
      </div>
    </div>
  );
};

export default RelatedProduct;
