import React from "react";
import {
  FaMedal,
  FaShieldAlt,
  FaShippingFast,
  FaHeadset,
} from "react-icons/fa";
import { useTranslation } from "react-i18next";

const Feature = () => {
  const { t } = useTranslation();

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 font-poppins bg-secondary w-full min-h-[270px] px-4 sm:px-8 lg:px-[53px] py-12 lg:py-[100px] mt-8 lg:mt-[85px]">
      <div className="flex flex-col sm:flex-row items-center sm:space-x-4 text-center sm:text-left">
        <FaMedal className="text-3xl text-[#242424] h-[40px] lg:h-[60px] w-[40px] lg:w-[53px] mb-4 sm:mb-0" />
        <div>
          <h1 className="text-[20px] lg:text-[25px] font-semibold text-[#242424] mb-2">
            {t("feature.high_quality")}
          </h1>
          <p className="text-[16px] lg:text-[20px] font-medium text-[#898989]">
            {t("feature.high_quality_desc")}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center sm:space-x-4 text-center sm:text-left">
        <FaShieldAlt className="text-3xl text-[#242424] h-[40px] lg:h-[60px] w-[40px] lg:w-[53px] mb-4 sm:mb-0" />
        <div>
          <h1 className="text-[20px] lg:text-[25px] font-semibold text-[#242424] mb-2">
            {t("feature.warranty_protection")}
          </h1>
          <p className="text-[16px] lg:text-[20px] font-medium text-[#898989]">
            {t("feature.warranty_protection_desc")}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center sm:space-x-4 text-center sm:text-left">
        <FaShippingFast className="text-3xl text-[#242424] h-[40px] lg:h-[60px] w-[40px] lg:w-[53px] mb-4 sm:mb-0" />
        <div>
          <h1 className="text-[20px] lg:text-[25px] font-semibold text-[#242424] mb-2">
            {t("feature.free_shipping")}
          </h1>
          <p className="text-[16px] lg:text-[20px] font-medium text-[#898989]">
            {t("feature.free_shipping_desc")}
          </p>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row items-center sm:space-x-4 text-center sm:text-left">
        <FaHeadset className="text-3xl text-[#242424] h-[40px] lg:h-[60px] w-[40px] lg:w-[53px] mb-4 sm:mb-0" />
        <div>
          <h1 className="text-[20px] lg:text-[25px] font-semibold text-[#242424] mb-2">
            {t("feature.support")}
          </h1>
          <p className="text-[16px] lg:text-[20px] font-medium text-[#898989]">
            {t("feature.support_desc")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Feature;
