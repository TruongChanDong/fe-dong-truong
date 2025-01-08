import React from "react";
import ProductCart from "../../components/product-cart";
import SubHeader from "../../components/headers/sub-header";
import { useTranslation } from "react-i18next";
import Feature from "../../components/product/feature";
const Cart = () => {
  const { t } = useTranslation();
  return React.createElement(
    "div",
    null,
    React.createElement(SubHeader, {
      title: t("cart"),
      breadcrumb: t("home"),
      breadcrumbLink: t("cart"),
    }),
    React.createElement(ProductCart, null),
    React.createElement(Feature, null)
  );
};
export default Cart;
