import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import CardProduct from "../card/card";
import Pagination from "../elements/pagination/pagination";
import usePage from "../../hooks/usePage";
import CardSkeleton from "../skeleton/card-skeleton";
import { useFetchProducts } from "../../hooks/useProduct";
import { ProductsListProps } from "../../types/product";

const ProductsList: React.FC<ProductsListProps> = ({
  itemsPerPage,
  sortBy,
}) => {
  const { t } = useTranslation();
  const { products, loading } = useFetchProducts();
  const [currentPage, setCurrentPage] = useState(1);

  const sortedProducts = React.useMemo(() => {
    if (sortBy === "price-asc") {
      return [...products].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      return [...products].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      return [...products].sort((a, b) => b.rating - a.rating);
    }
    return products;
  }, [products, sortBy]);

  const { currentProduct, totalPages } = usePage({
    products: sortedProducts,
    currentPage,
    productsPerPage: itemsPerPage,
  });

  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  return (
    <div className="bg-white">
      <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8">
        <h2 className="sr-only">{t("products")}</h2>

        <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 xl:gap-x-8">
          {loading
            ? Array.from({ length: itemsPerPage }).map((_, index) => (
                <CardSkeleton key={index} />
              ))
            : currentProduct.map((product) => (
                <CardProduct key={product.id} product={product} />
              ))}
        </div>
      </div>
      {!loading && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
};

export default ProductsList;
