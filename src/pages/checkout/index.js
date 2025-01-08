import React from "react";
import SubHeader from "../../components/headers/sub-header";
import { useTranslation } from "react-i18next";
import Checkout from "../../components/checkout/checkout";
const CheckOut = () => {
    const { t } = useTranslation();
    return (React.createElement(React.Fragment, null,
        React.createElement(SubHeader, { title: t("proceed_to_checkout"), breadcrumb: t("home"), breadcrumbLink: t("proceed_to_checkout") }),
        React.createElement(Checkout, null)));
};
export default CheckOut;
