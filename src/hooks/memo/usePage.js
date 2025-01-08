import { useMemo } from "react";
const usePage = ({ products, currentPage, productsPerPage, }) => {
    return useMemo(() => {
        const totalPages = Math.ceil(products.length / productsPerPage);
        const indexOfLastProduct = currentPage * productsPerPage;
        const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
        const currentProduct = products.slice(indexOfFirstProduct, indexOfLastProduct);
        return {
            currentProduct,
            totalPages,
        };
    }, [products, currentPage, productsPerPage]);
};
export default usePage;
