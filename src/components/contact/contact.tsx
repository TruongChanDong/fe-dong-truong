import React from "react";
import { useTranslation } from "react-i18next";
import { FaMapMarkerAlt, FaPhone, FaClock } from "react-icons/fa";
import InputInfo from "../elements/input";
import SubmitButton from "../elements/buttons/submit";

const ContactInformation = () => {
  const { t } = useTranslation();
  return (
    <div className="font-poppins py-[100px]">
      <h2 className="text-[36px] font-semibold text-center">
        {t("title_contact")}
      </h2>
      <p className="text-[16px] text-[#9f9f9f] text-center font-normal">
        {t("desc_contact")}
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-[40px] mt-20">
        {/* Left Section */}
        <div className="flex flex-col gap-y-10 px-6 md:px-[40px] ml-auto">
          <div className="flex items-start">
            <FaMapMarkerAlt size={24} />
            <div className="ml-5">
              <span className="text-[20px] font-semibold">{t("address")}</span>
              <p className="text-[16px] font-normal">
                236 5th SE Avenue, New <br />
                York NY10000, United <br />
                States
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <FaPhone size={24} />
            <div className="ml-5">
              <span className="text-[20px] font-semibold">{t("phone")}</span>
              <p className="text-[16px] font-normal">
                Mobile: +(84) 546-6789
                <br /> Hotline: +(84) 456-6789
              </p>
            </div>
          </div>
          <div className="flex items-start">
            <FaClock size={24} />
            <div className="ml-5">
              <span className="text-[20px] font-semibold">
                {t("working_time")}
              </span>
              <p className="text-[16px] font-normal">
                Monday-Friday: 9:00 - 22:00 <br />
                Saturday-Sunday: 9:00 - 21:00
              </p>
            </div>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col gap-y-8 px-6 md:px-[40px] mr-auto w-full max-w-lg text-[16px] font-semibold text-black ">
          <div>
            <label>{t("name")}</label>
            <InputInfo />
          </div>
          <div>
            <label>{t("email")}</label>
            <InputInfo />
          </div>
          <div>
            <label>{t("subject")}</label>
            <InputInfo />
          </div>
          <div>
            <label>{t("input_message")}</label>
            <InputInfo />
          </div>
          <SubmitButton />
        </div>
      </div>
    </div>
  );
};

export default ContactInformation;
