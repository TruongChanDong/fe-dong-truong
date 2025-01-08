import { useMemo } from "react";
import { UsePageProps, UsePageResult } from "../../types/page";

const usePage = ({
  products,
  currentPage,
  productsPerPage,
}: UsePageProps): UsePageResult => {
  return useMemo(() => {
    const totalPages = Math.ceil(products.length / productsPerPage);
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
    const currentProduct = products.slice(
      indexOfFirstProduct,
      indexOfLastProduct
    );

    return {
      currentProduct,
      totalPages,
    };
  }, [products, currentPage, productsPerPage]);
};

export default usePage;
