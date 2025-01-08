import { useTranslation } from "react-i18next";
import React from "react";
import { useAuth } from "../../../hooks/custom/useAuth";
const ViewDetailButton = ({ productId }) => {
    const { t } = useTranslation();
    const { navigate } = useAuth();
    const handleClick = () => {
        navigate(`/product/${productId}`);
    };
    return (React.createElement("button", { onClick: handleClick, className: "w-auto h-auto mt-3 bg-white pt-[12px] pb-[12px] pl-[55px] pr-[50px] text-[16px] font-poppins text-[#b88e2f] font-semibold hover:bg-[#b88e2f] hover:text-white transition-colors duration-300" }, t("viewDetails")));
};
export default ViewDetailButton;
