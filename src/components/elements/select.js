import React from "react";
import { useTranslation } from "react-i18next";
const SelectCountry = () => {
    const { t } = useTranslation();
    return (React.createElement("select", { className: "w-full h-[75px] rounded-xl p-4 border-solid border-2 border-[#9f9f9f] mt-6" },
        React.createElement("option", { value: "" }, t("select-country")),
        React.createElement("option", { value: "us" }, t("usa")),
        React.createElement("option", { value: "vn" }, t("vietnam")),
        React.createElement("option", { value: "jp" }, t("japan")),
        React.createElement("option", { value: "fr" }, t("france")),
        React.createElement("option", { value: "de" }, t("german"))));
};
export default SelectCountry;
