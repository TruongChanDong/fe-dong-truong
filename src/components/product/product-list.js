import { useTranslation } from "react-i18next";
import { useFetchProducts } from "../../hooks/effect/product";
import React, { useState } from "react";
import CardProduct from "../elements/card";
import Pagination from "../elements/pagination";
import usePage from "../../hooks/memo/usePage";
const ProductsList = () => {
    const { t } = useTranslation();
    const { products } = useFetchProducts();
    const [currentPage, setCurrentPage] = useState(1);
    const productsPerPage = 16;
    const { currentProduct, totalPages } = usePage({
        products,
        currentPage,
        productsPerPage,
    });
    const handlePageChange = (page) => {
        if (page >= 1 && page <= totalPages) {
            setCurrentPage(page);
        }
    };
    return (React.createElement("div", { className: "bg-white" },
        React.createElement("div", { className: "mx-auto max-w-2xl px-4 py-16 sm:px-6 sm:py-24 lg:max-w-7xl lg:px-8" },
            React.createElement("h2", { className: "sr-only" }, t("products")),
            React.createElement("div", { className: "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 xl:gap-x-8" }, currentProduct.map((product) => (React.createElement(CardProduct, { key: product.id, product: product }))))),
        React.createElement(Pagination, { currentPage: currentPage, totalPages: totalPages, onPageChange: handlePageChange })));
};
export default ProductsList;
