import React from "react";
import { Link, useParams } from "react-router-dom";
import { useProductDetails } from "../../hooks/custom/useProductDetails";
const ProductDetailLink = () => {
    const { id } = useParams();
    const { product } = useProductDetails(id);
    return (React.createElement("div", { className: "bg-secondary py-5 px-24" },
        React.createElement("div", { className: "flex items-center space-x-2 text-[#9f9f9f] text-[16px] font-poppins" },
            React.createElement(Link, { to: "/", className: "hover:text-black transition-colors" }, "Home"),
            React.createElement("span", { className: "text-black font-medium text-[30px]" }, "\u203A"),
            React.createElement(Link, { to: "/shop", className: "hover:text-black transition-colors" }, "Shop"),
            React.createElement("span", { className: "text-[#9f9f9f] font-light text-[20px]" }, "|"),
            React.createElement("span", { className: "text-black font-medium" }, product === null || product === void 0 ? void 0 : product.title))));
};
export default ProductDetailLink;
