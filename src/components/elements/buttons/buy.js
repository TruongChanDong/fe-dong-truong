import React from "react";
import { useTranslation } from "react-i18next";
const BuyButton = () => {
    const { t } = useTranslation();
    return (React.createElement("button", { className: "bg-primary pt-[25px] pb-[25px] pl-[72px] pr-[72px] rounded border-[1px] border-transparent hover:border-[#B88E2F] font-poppins font-bold text-[16px] text-white uppercase text-center transition-all hover:bg-white hover:text-[#B88E2F]" }, t("buy-now")));
};
export default BuyButton;
