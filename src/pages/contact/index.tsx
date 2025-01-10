import React from "react";
import { useTranslation } from "react-i18next";
import ContactInformation from "../../components/contact/contact";
import Feature from "../../components/feature/feature";
import SubBanner from "../../components/sub-banner/sub-banner";

const Contact = () => {
  const { t } = useTranslation();
  return (
    <div>
      <SubBanner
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
