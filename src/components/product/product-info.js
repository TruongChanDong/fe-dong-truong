import React from "react";
const ProductInfo = ({ product }) => {
    return (React.createElement("div", { className: "h-full flex flex-col" },
        React.createElement("div", { className: "h-[301px] w-full flex items-center justify-center" },
            React.createElement("img", { src: product.images[0], alt: product.title, className: "w-full h-full object-cover rounded-md mb-4" })),
        React.createElement("div", { className: "mb-2 flex flex-col items-center text-center flex-grow" },
            React.createElement("h3", { className: "text-[24px] font-poppins font-semibold text-gray-900 break-words" }, product.title),
            React.createElement("p", { className: "text-[16px] font-poppins text-[#898989] uppercase" }, product.category)),
        React.createElement("div", { className: "text-center mt-auto" },
            React.createElement("p", { className: "text-[20px] font-semibold text-[#3a3a3a]" },
                "$",
                product.price))));
};
export default ProductInfo;
