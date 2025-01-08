import React from "react";
import ProductOverView from "../../components/product-detail/product-over-view";
import ProductDetailLink from "../../components/product-detail/link";
import Header from "../../components/headers/header";
import Review from "../../components/product-detail/review";
import RelatedProduct from "../../components/product-detail/related-product";
const ProductDetail = () => {
    return (React.createElement("div", null,
        React.createElement(Header, null),
        React.createElement(ProductDetailLink, null),
        React.createElement(ProductOverView, null),
        React.createElement(Review, null),
        React.createElement(RelatedProduct, null)));
};
export default ProductDetail;
