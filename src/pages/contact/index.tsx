import React from "react";
import SubHeader from "../../components/headers/sub-header";
import { useTranslation } from "react-i18next";
import ContactInformation from "../../components/contact/contact";
import Feature from "../../components/product/feature";

const Contact = () => {
  const { t } = useTranslation();
  return (
    <div>
      <SubHeader
        title={t("contact")}
        breadcrumb={t("home")}
        breadcrumbLink={t("contact")}
      />
      <ContactInformation />
      <Feature />
    </div>
  );
};

export default Contact;
