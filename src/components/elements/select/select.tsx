import React, { forwardRef } from "react";
import { useTranslation } from "react-i18next";

const SelectCountry = forwardRef<
  HTMLSelectElement,
  React.SelectHTMLAttributes<HTMLSelectElement>
>(({ ...props }, ref) => {
  const { t } = useTranslation();
  return (
    <select
      ref={ref}
      className="w-full h-[75px] rounded-xl p-4 border-solid border-2 border-[#9f9f9f] mt-6"
      {...props}
    >
      <option value="">{t("select-country")}</option>
      <option value="us">{t("usa")}</option>
      <option value="vn">{t("vietnam")}</option>
      <option value="jp">{t("japan")}</option>
      <option value="fr">{t("france")}</option>
      <option value="de">{t("german")}</option>
    </select>
  );
});

export default SelectCountry;
