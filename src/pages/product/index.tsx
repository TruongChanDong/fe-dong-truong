import React from "react";
import ProductsList from "../../components/product/product-list";
import Filter from "../../components/elements/filter/filter";
import Feature from "../../components/feature/feature";
import { useTranslation } from "react-i18next";
import SubBanner from "../../components/sub-banner/sub-banner";
import useFilter from "../../hooks/useFilter";

const ProductList = () => {
  const { t } = useTranslation();
  const { sortBy, handleItemsPerPageChange, handleSortByChange, itemsPerPage } =
    useFilter();

  return (
    <div>
      <SubBanner
        title={t("shop")}
        breadcrumb={t("home")}
        breadcrumbLink={t("shop")}
      />
      <Filter
        start={1}
        end={itemsPerPage}
        total={100}
        itemsPerPage={itemsPerPage}
        sortBy={sortBy}
        onItemsPerPageChange={handleItemsPerPageChange}
        onSortByChange={handleSortByChange}
      />
      <ProductsList itemsPerPage={itemsPerPage} sortBy={sortBy} />
      <Feature />
    </div>
  );
};

export default ProductList;
