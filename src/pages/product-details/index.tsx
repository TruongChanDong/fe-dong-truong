import React from "react";
import ProductOverView from "../../components/product-detail/product-over-view";
import ProductDetailLink from "../../components/product-detail/link";
import Header from "../../components/headers/header";
import Review from "../../components/product-detail/review";
import RelatedProduct from "../../components/product-detail/related-product";

const ProductDetail = () => {
  return (
    <div>
      <Header />
      <ProductDetailLink />
      <ProductOverView />
      <Review />
      <RelatedProduct />
    </div>
  );
};

export default ProductDetail;
