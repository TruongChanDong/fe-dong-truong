import React from "react";
import SubHeader from "../../components/headers/sub-header";
import { useTranslation } from "react-i18next";
import Feature from "../../components/product/feature";
import ProductCart from "../../components/product-cart";

const Cart = () => {
  const { t } = useTranslation();
  return (
    <div>
      <SubHeader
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
