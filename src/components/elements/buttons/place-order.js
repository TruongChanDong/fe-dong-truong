import React from "react";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { useCart } from "../../../hooks/custom/useCart";
const PlaceOrderButton = () => {
    const { t } = useTranslation();
    const { resetCartAction } = useCart();
    const handleOrder = () => {
        toast.success(t("order_success"));
        resetCartAction();
    };
    return (React.createElement("div", null,
        React.createElement("button", { onClick: handleOrder, className: "w-auto h-auto pt-[12px] pb-[12px] pl-[55px] pr-[50px] font-poppins rounded-xl bg-transparent border border-black text-[20px] font-normal ml-5" }, t("proceed_to_checkout"))));
};
export default PlaceOrderButton;
