import React from "react";
import InputInfo from "../elements/input/input";
import SelectCountry from "../elements/select/select";
import { useTranslation } from "react-i18next";

const Information = () => {
  const { t } = useTranslation();
  return (
    <>
      <h1 className="text-[36px] font-semibold">{t("billing-details")}</h1>

      {/* Form cho first_name và last_name */}
      <div className="grid grid-cols-1 sm:grid-cols-1 sm:w-full gap-9 mt-8">
        <div>
          <label>{t("first_name")}</label>
          <InputInfo />
        </div>
        <div>
          <label>{t("last_name")}</label>
          <InputInfo />
        </div>
      </div>

      {/* Các trường còn lại */}
      <div className="flex flex-col gap-9 mt-8">
        <div>
          <label>{t("company_name")}</label>
          <InputInfo />
        </div>
        <div>
          <label>{t("country")}</label>
          <SelectCountry />
        </div>
        <div>
          <label>{t("address")}</label>
          <InputInfo />
        </div>
        <div>
          <label>{t("city")}</label>
          <InputInfo />
        </div>
        <div>
          <label>{t("province")}</label>
          <InputInfo />
        </div>
        <div>
          <label>{t("zip-code")}</label>
          <InputInfo />
        </div>
        <div>
          <label>{t("phone")}</label>
          <InputInfo />
        </div>
        <div>
          <label>{t("email")}</label>
          <InputInfo />
        </div>
        <div>
          <label>{t("additional-information")}</label>
          <InputInfo />
        </div>
      </div>
    </>
  );
};

export default Information;
