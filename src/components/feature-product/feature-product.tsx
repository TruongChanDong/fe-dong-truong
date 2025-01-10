import { useTranslation } from "react-i18next";
import CardProduct from "../card/card";
import React from "react";
import Button from "../elements/buttons/button";
import CardSkeleton from "../skeleton/card-skeleton";
import { useFetchProducts } from "../../hooks/useProduct";

export default function FeatureProduct() {
  const { t } = useTranslation();
  const { products, loading } = useFetchProducts();

  return (
    <section className="py-16 bg-gray-50 flex justify-center">
      <div className="w-full max-w-6xl px-4">
        {/* Tiêu đề */}
        <div className="text-center mb-10">
          <h2 className="text-2xl sm:text-4xl font-bold">{t("our-product")}</h2>
          <p className="mt-4 font-poppins text-base sm:text-lg font-normal text-gray-600">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        {/* Danh sách sản phẩm */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 sm:w-full sm:h-auto">
          {loading
            ? Array.from({ length: 8 }).map((_, index) => (
                <CardSkeleton key={index} />
              ))
            : products
                .slice(0, 8)
                .map((product) => (
                  <CardProduct key={product.id} product={product} />
                ))}
        </div>

        {/* Nút xem thêm */}
        {!loading && (
          <div className="flex justify-center">
            <Button
              to="/product"
              className="flex justify-center mt-6 border-yellow-600 text-yellow-600 
                font-semibold text-base sm:text-lg border border-solid h-auto px-8 py-3
                hover:text-white hover:bg-yellow-600 hover:border-transparent"
            >
              {t("show-more")}
            </Button>
          </div>
        )}
      </div>
    </section>
  );
}
