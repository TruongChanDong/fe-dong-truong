import React from "react";
import ProductOverView from "../../components/product-detail/product-over-view";
import ProductDetailLink from "../../components/nav-link/link";
import Review from "../../components/review/review";
import RelatedProduct from "../../components/related-product/related-product";

const ProductDetail = () => {
  return (
    <div>
      <ProductDetailLink />
      <ProductOverView />
      <Review />
      <RelatedProduct />
    </div>
  );
};

export default ProductDetail;
