import React from "react";
import ProductsList from "../../components/product/product-list";
import Filter from "../../components/elements/filter";
import SubHeader from "../../components/headers/sub-header";
import Feature from "../../components/product/feature";
import { useTranslation } from "react-i18next";

const Product = () => {
  const { t } = useTranslation();
  return (
    <>
      <SubHeader
        title={t("shop")}
        breadcrumb={t("home")}
        breadcrumbLink={t("shop")}
      />
      <Filter />
      <ProductsList />
      <Feature />
    </>
  );
};

export default Product;
