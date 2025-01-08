import { useTranslation } from "react-i18next";
import React from "react";
import { useAuth } from "../../../hooks/custom/useAuth";
const CheckOutButton = () => {
    const { t } = useTranslation();
    const { isLoggedIn, navigate } = useAuth();
    const handleCheckout = () => {
        if (!isLoggedIn) {
            navigate("/Login");
            return;
        }
        navigate("/checkout");
    };
    return (React.createElement("button", { onClick: handleCheckout, className: "w-auto h-auto pt-[12px] pb-[12px] pl-[55px] pr-[50px] font-poppins rounded-xl bg-transparent border border-black text-[20px] font-normal ml-5" }, t("proceed_to_checkout")));
};
export default CheckOutButton;
