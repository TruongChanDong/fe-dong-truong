import React from "react";
import ProductsList from "../../components/product/product-list";
import Filter from "../../components/elements/filter";
import SubHeader from "../../components/headers/sub-header";
import Feature from "../../components/product/feature";
import { useTranslation } from "react-i18next";
const Product = () => {
    const { t } = useTranslation();
    return (React.createElement(React.Fragment, null,
        React.createElement(SubHeader, { title: t("shop"), breadcrumb: t("home"), breadcrumbLink: t("shop") }),
        React.createElement(Filter, null),
        React.createElement(ProductsList, null),
        React.createElement(Feature, null)));
};
export default Product;
