import React from "react";
import InputInfo from "../elements/input";
import SelectCountry from "../elements/select";
import { useTranslation } from "react-i18next";
const Information = () => {
    const { t } = useTranslation();
    return (React.createElement(React.Fragment, null,
        React.createElement("h1", { className: "text-[36px] font-semibold" }, t("billing-details")),
        React.createElement("div", { className: "grid grid-cols-1 sm:grid-cols-1 sm:w-full gap-9 mt-8" },
            React.createElement("div", null,
                React.createElement("label", null, t("first_name")),
                React.createElement(InputInfo, null)),
            React.createElement("div", null,
                React.createElement("label", null, t("last_name")),
                React.createElement(InputInfo, null))),
        React.createElement("div", { className: "flex flex-col gap-9 mt-8" },
            React.createElement("div", null,
                React.createElement("label", null, t("company_name")),
                React.createElement(InputInfo, null)),
            React.createElement("div", null,
                React.createElement("label", null, t("country")),
                React.createElement(SelectCountry, null)),
            React.createElement("div", null,
                React.createElement("label", null, t("address")),
                React.createElement(InputInfo, null)),
            React.createElement("div", null,
                React.createElement("label", null, t("city")),
                React.createElement(InputInfo, null)),
            React.createElement("div", null,
                React.createElement("label", null, t("province")),
                React.createElement(InputInfo, null)),
            React.createElement("div", null,
                React.createElement("label", null, t("zip-code")),
                React.createElement(InputInfo, null)),
            React.createElement("div", null,
                React.createElement("label", null, t("phone")),
                React.createElement(InputInfo, null)),
            React.createElement("div", null,
                React.createElement("label", null, t("email")),
                React.createElement(InputInfo, null)),
            React.createElement("div", null,
                React.createElement("label", null, t("additional-information")),
                React.createElement(InputInfo, null)))));
};
export default Information;
