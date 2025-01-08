import React from "react";
import { useFetchProducts } from "../../hooks/effect/product";
import CardProduct from "../elements/card";
import ShowMoreButton from "../elements/buttons/show";
import { Link } from "react-router-dom";
const RelatedProduct = () => {
    const { products, loading, error } = useFetchProducts();
    if (loading)
        return React.createElement("div", { className: "text-center" }, "Loading featured products...");
    if (error)
        return React.createElement("div", { className: "text-center text-red-600" }, error);
    return (React.createElement("div", null,
        React.createElement("hr", null),
        React.createElement("div", { className: "font-poppins text-[36px] font-medium text-black mt-[55px] text-center" }, "Related Products"),
        React.createElement("div", { className: "flex justify-center" },
            React.createElement("div", { className: "grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6" }, products.slice(0, 4).map((product) => (React.createElement(CardProduct, { key: product.id, product: product }))))),
        React.createElement(Link, { to: "/product", className: "flex justify-center mt-11 mb-20" },
            React.createElement(ShowMoreButton, null))));
};
export default RelatedProduct;
