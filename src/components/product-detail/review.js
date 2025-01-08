/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState } from "react";
import { useProductDetails } from "../../hooks/custom/useProductDetails";
import { useParams } from "react-router-dom";
import { t } from "i18next";
import UserReview from "./user-review";
const Review = () => {
    var _a;
    const { id } = useParams();
    const { product, loading, error } = useProductDetails(id);
    const [activeTab, setActiveTab] = useState("Description");
    if (loading)
        return (React.createElement("div", { className: "flex justify-center items-center h-screen" }, t("loading")));
    if (error)
        return (React.createElement("div", { className: "flex justify-center items-center h-screen" }, error));
    if (!product)
        return (React.createElement("div", { className: "flex justify-center items-center h-screen" }, t("no_product_found")));
    const renderTabContent = () => {
        switch (activeTab) {
            case "Description":
                return (React.createElement("p", { className: "text-center text-[16px] text-[#9f9f9f] font-normal" }, product.description || "No description available."));
            case "Reviews":
                return (React.createElement("div", { className: "flex items-center" },
                    React.createElement(UserReview, null)));
            default:
                return null;
        }
    };
    return (React.createElement(React.Fragment, null,
        React.createElement("hr", null),
        React.createElement("div", { className: "flex flex-col items-center px-[100px] py-[65px]" },
            React.createElement("div", { className: "flex justify-center space-x-8 font-poppins mt-12 text-[24px] font-medium text-[#000000]" },
                React.createElement("button", { className: `${activeTab === "Description" ? "text-black" : "text-gray-500"}`, onClick: () => setActiveTab("Description") }, "Description"),
                React.createElement("button", { className: `${activeTab === "Reviews" ? "text-black" : "text-gray-500"}`, onClick: () => setActiveTab("Reviews") }, "Reviews")),
            React.createElement("div", { className: "mt-8 text-center" }, renderTabContent()),
            React.createElement("div", { className: "grid grid-cols-2 grid-rows-1 mt-8 gap-4 justify-center" }, (_a = product.images) === null || _a === void 0 ? void 0 : _a.slice(0, 2).map((image, index) => (React.createElement("img", { key: index, alt: `Product image ${index + 1}`, src: image, className: "rounded-lg object-cover w-full h-[500px] mt-9" })))))));
};
export default Review;
