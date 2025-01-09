import React from "react";
import { useFetchProducts } from "../../hooks/effect/product";
import Button from "../elements/buttons/button";
import CardProduct from "../card/card";

const RelatedProduct = () => {
  const { products, loading, error } = useFetchProducts();

  if (loading)
    return <div className="text-center">Loading featured products...</div>;
  if (error) return <div className="text-center text-red-600">{error}</div>;
  return (
    <div>
      <hr />
      <div className="font-poppins text-[36px] font-medium text-black mt-[55px] text-center">
        Related Products
      </div>
      <div className="flex justify-center">
        <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {products.slice(0, 4).map((product) => (
            <CardProduct key={product.id} product={product} />
          ))}
        </div>
      </div>

      <div className="flex justify-center">
        <Button
          to="/product"
          className="flex justify-center mt-11 mb-20 border-[#b88e2f] text-[#b88e2f] 
          font-semibold text-[16px] border-solid border-[1px]  h-auto bg-transparent pt-[12px] pb-[12px] pr-[74px] pl-[82px]
         hover:text-white hover:bg-[#b88e2f] hover:border-transparent"
        >
          {"show-more"}
        </Button>
      </div>
    </div>
  );
};

export default RelatedProduct;
