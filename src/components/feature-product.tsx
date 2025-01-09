import { useTranslation } from "react-i18next";
import { useFetchProducts } from "../hooks/effect/product";
import CardProduct from "./card/card";
import React from "react";
import Button from "./elements/buttons/button";

export default function FeatureProduct() {
  const { t } = useTranslation();
  const { products, loading, error } = useFetchProducts();

  if (loading)
    return <div className="text-center">Loading featured products...</div>;
  if (error) return <div className="text-center text-red-600">{error}</div>;

  return (
    <section className="py-16 bg-gray-50 flex justify-center">
      <div className="w-full max-w-6xl">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold">{t("our-product")}</h2>
          <p className="mt-4 font-poppins text-[20px] font-normal text-[#666666]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {products.slice(0, 8).map((product) => (
            <CardProduct key={product.id} product={product} />
          ))}
        </div>

        <div className="flex justify-center">
          <Button
            to="/product"
            className="flex justify-center mt-6 border-[#b88e2f] text-[#b88e2f] 
          font-semibold text-[16px] border-solid border-[1px]  h-auto bg-transparent pt-[12px] pb-[12px] pr-[74px] pl-[82px]
         hover:text-white hover:bg-[#b88e2f] hover:border-transparent"
          >
            {"show-more"}
          </Button>
        </div>
      </div>
    </section>
  );
}
