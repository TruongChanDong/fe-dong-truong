import React from "react";
import { useTranslation } from "react-i18next";

const ShowMoreButton = () => {
  const { t } = useTranslation();
  return (
    <button className="border-[#b88e2f] text-[#b88e2f] font-semibold font-poppins text-[16px] border-solid border-[1px] w-auto h-auto bg-transparent pt-[12px] pb-[12px] pr-[74px] pl-[82px] hover:text-white hover:bg-[#b88e2f] hover:border-transparent transition-colors duration-300">
      {t("show-more")}
    </button>
  );
};

export default ShowMoreButton;
