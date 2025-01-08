// import { Link } from "react-router-dom";
import React from "react";
import AddCartButton from "./buttons/add";
import { HeartIcon, ShareIcon } from "@heroicons/react/24/outline";
import ViewDetailButton from "./buttons/view";
import ProductInfo from "../product/product-info";
const CardProduct = ({ product }) => {
    return (React.createElement("div", { className: "bg-[#f4f5f7] w-full h-full p-4 rounded-lg hover:shadow-xl transition-shadow duration-300 max-w-xs flex flex-col group relative cursor-pointer" },
        React.createElement(ProductInfo, { product: product }),
        React.createElement("div", { className: "absolute inset-0 bg-black opacity-0 group-hover:opacity-40 transition-opacity duration-300 rounded-lg" }),
        React.createElement("div", { className: "absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10", onClick: (e) => e.stopPropagation() },
            React.createElement(AddCartButton, { product: product, className: "text-[#b88e2f] font-semibold  hover:bg-[#b88e2f] hover:text-white transition-colors duration-300 bg-white" }),
            React.createElement("div", { className: "mt-4 flex space-x-4" },
                React.createElement("button", { className: "bg-transparent text-white text-[16px] font-poppins font-semibold py-2 px-4 rounded-full flex items-center space-x-2", onClick: (e) => e.stopPropagation() },
                    React.createElement(HeartIcon, { className: "h-5 w-5" }),
                    React.createElement("span", null, "Like")),
                React.createElement("button", { className: "bg-transparent text-white text-[16px] font-poppins font-semibold py-2 px-4 rounded-full flex items-center space-x-2", onClick: (e) => e.stopPropagation() },
                    React.createElement(ShareIcon, { className: "h-5 w-5" }),
                    React.createElement("span", null, "Share"))),
            React.createElement(ViewDetailButton, { productId: product.id }))));
};
export default CardProduct;
