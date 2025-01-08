import React from "react";
import SubHeader from "../../components/headers/sub-header";
import ProductsList from "../../components/product/product-list";
import Filter from "../../components/elements/filter";
import Feature from "../../components/product/feature";
import { useTranslation } from "react-i18next";

const ProductList = () => {
  const { t } = useTranslation();

  return (
    <div>
      <SubHeader
        title={t("shop")}
        breadcrumb={t("home")}
        breadcrumbLink={t("shop")}
      />
      <Filter />
      <ProductsList />
      <Feature />
    </div>
  );
};

export default ProductList;
