import React from "react";
import { useProductDetails } from "../../hooks/custom/useProductDetails";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";
import { FaStar } from "react-icons/fa";
const StarReview = () => {
    const { t } = useTranslation();
    const { id } = useParams();
    const { product, loading, error } = useProductDetails(id);
    if (loading)
        return (React.createElement("div", { className: "flex justify-center items-center h-screen" }, t("loading")));
    if (error)
        return (React.createElement("div", { className: "flex justify-center items-center h-screen" }, error));
    if (!product)
        return (React.createElement("div", { className: "flex justify-center items-center h-screen" }, t("no_product_found")));
    return (React.createElement("div", null,
        React.createElement("div", { className: "flex items-center px-4" }, product.rating > 0 ? (React.createElement("div", { className: " rounded-lg w-full max-w-xl " },
            React.createElement("div", { className: "flex justify-center items-center space-x-1 mb-4" }, [...Array(5)].map((_, i) => (React.createElement(FaStar, { key: i, className: `${i < product.rating ? "text-yellow-400" : "text-gray-300"}` })))))) : (React.createElement("p", { className: "text-center" }, "No reviews available.")))));
};
export default StarReview;
