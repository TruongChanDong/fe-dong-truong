import React from "react";
import { useTranslation } from "react-i18next";
import Feature from "../../components/feature/feature";
import ProductCart from "../../components/cart/product-cart";
import SubBanner from "../../components/sub-banner/sub-banner";

const Cart = () => {
  const { t } = useTranslation();
  return (
    <div>
      <SubBanner
        title={t("cart")}
        breadcrumb={t("home")}
        breadcrumbLink={t("cart")}
      />
      <ProductCart />
      <Feature />
    </div>
  );
};

export default Cart;
