import React from "react";
import { useTranslation } from "react-i18next";

const ExploreButton = () => {
  const { t } = useTranslation();
  return (
    <button className="bg-primary inline-block text-white px-9 py-3 rounded transition-colors hover:bg-white hover:text-[#B88E2F] ">
      <div className="font-poppins font-bold text-[16px]">{t("explore")}</div>
    </button>
  );
};

export default ExploreButton;
