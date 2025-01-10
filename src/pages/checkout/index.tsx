import React from "react";
import { useTranslation } from "react-i18next";
import Checkout from "../../components/checkout/checkout";
import SubBanner from "../../components/sub-banner/sub-banner";

const CheckOut = () => {
  const { t } = useTranslation();

  return (
    <>
      <SubBanner
        title={t("proceed_to_checkout")}
        breadcrumb={t("home")}
        breadcrumbLink={t("proceed_to_checkout")}
      />
      <Checkout />
    </>
  );
};

export default CheckOut;
