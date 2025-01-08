/* eslint-disable @typescript-eslint/no-explicit-any */
import React from "react";
import { useProductDetails } from "../../hooks/custom/useProductDetails";
import { useParams } from "react-router-dom";
import { t } from "i18next";
import { FaStar } from "react-icons/fa";
const UserReview = () => {
    const { id } = useParams();
    const { product, loading, error } = useProductDetails(id);
    if (loading)
        return (React.createElement("div", { className: "flex justify-center items-center h-screen" }, t("loading")));
    if (error)
        return (React.createElement("div", { className: "flex justify-center items-center h-screen" }, error));
    if (!product)
        return (React.createElement("div", { className: "flex justify-center items-center h-screen" }, t("no_product_found")));
    return (React.createElement("div", { className: "flex items-center px-4" }, product.reviews && product.reviews.length > 0 ? (product.reviews.map((review, index) => (React.createElement("div", { key: index, className: "border border-gray-300 rounded-lg p-6 shadow-lg w-full max-w-xl my-4 mx-3" },
        React.createElement("div", { className: "flex items-center justify-center mb-4" },
            React.createElement("h4", { className: "text-lg font-bold text-gray-800 text-center" }, review.reviewerName)),
        React.createElement("div", { className: "flex justify-center items-center space-x-1 mb-4" }, [...Array(5)].map((_, i) => (React.createElement(FaStar, { key: i, className: `${i < review.rating ? "text-yellow-400" : "text-gray-300"}` })))),
        React.createElement("p", { className: "italic text-gray-600 mb-4 text-center" },
            "\"",
            review.comment,
            "\""),
        React.createElement("p", { className: "text-sm text-gray-500 text-center" }, review.reviewerEmail))))) : (React.createElement("p", { className: "text-center" }, "No reviews available."))));
};
export default UserReview;
