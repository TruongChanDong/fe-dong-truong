import React from "react";
import { useTranslation } from "react-i18next";
import { FaMapMarkerAlt, FaPhone, FaClock } from "react-icons/fa";
import InputInfo from "../elements/input";
import SubmitButton from "../elements/buttons/submit";
const ContactInformation = () => {
    const { t } = useTranslation();
    return (React.createElement("div", { className: "font-poppins py-[100px]" },
        React.createElement("h2", { className: "text-[36px] font-semibold text-center" }, t("title_contact")),
        React.createElement("p", { className: "text-[16px] text-[#9f9f9f] text-center font-normal" }, t("desc_contact")),
        React.createElement("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-x-[40px] mt-20" },
            React.createElement("div", { className: "flex flex-col gap-y-10 px-6 md:px-[40px] ml-auto" },
                React.createElement("div", { className: "flex items-start" },
                    React.createElement(FaMapMarkerAlt, { size: 24 }),
                    React.createElement("div", { className: "ml-5" },
                        React.createElement("span", { className: "text-[20px] font-semibold" }, t("address")),
                        React.createElement("p", { className: "text-[16px] font-normal" },
                            "236 5th SE Avenue, New ",
                            React.createElement("br", null),
                            "York NY10000, United ",
                            React.createElement("br", null),
                            "States"))),
                React.createElement("div", { className: "flex items-start" },
                    React.createElement(FaPhone, { size: 24 }),
                    React.createElement("div", { className: "ml-5" },
                        React.createElement("span", { className: "text-[20px] font-semibold" }, t("phone")),
                        React.createElement("p", { className: "text-[16px] font-normal" },
                            "Mobile: +(84) 546-6789",
                            React.createElement("br", null),
                            " Hotline: +(84) 456-6789"))),
                React.createElement("div", { className: "flex items-start" },
                    React.createElement(FaClock, { size: 24 }),
                    React.createElement("div", { className: "ml-5" },
                        React.createElement("span", { className: "text-[20px] font-semibold" }, t("working_time")),
                        React.createElement("p", { className: "text-[16px] font-normal" },
                            "Monday-Friday: 9:00 - 22:00 ",
                            React.createElement("br", null),
                            "Saturday-Sunday: 9:00 - 21:00")))),
            React.createElement("div", { className: "flex flex-col gap-y-8 px-6 md:px-[40px] mr-auto w-full max-w-lg text-[16px] font-semibold text-black " },
                React.createElement("div", null,
                    React.createElement("label", null, t("name")),
                    React.createElement(InputInfo, null)),
                React.createElement("div", null,
                    React.createElement("label", null, t("email")),
                    React.createElement(InputInfo, null)),
                React.createElement("div", null,
                    React.createElement("label", null, t("subject")),
                    React.createElement(InputInfo, null)),
                React.createElement("div", null,
                    React.createElement("label", null, t("input_message")),
                    React.createElement(InputInfo, null)),
                React.createElement(SubmitButton, null)))));
};
export default ContactInformation;
