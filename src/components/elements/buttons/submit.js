import React from "react";
import { useTranslation } from "react-i18next";
import { useAuth } from "../../../hooks/custom/useAuth";
import { toast } from "react-toastify";
const SubmitButton = () => {
    const { t } = useTranslation();
    const { isLoggedIn } = useAuth();
    const submitForm = () => {
        if (!isLoggedIn) {
            toast.error(t("please_login"));
            return;
        }
        toast.success(t("submit_success"));
    };
    return (React.createElement("button", { onClick: submitForm, className: "bg-primary w-1/2 inline-block text-white px-9 py-3 rounded transition-colors duration-300 hover:bg-white hover:border-2 hover:border-[#B88E2F] hover:text-[#B88E2F] " }, t("submit")));
};
export default SubmitButton;
