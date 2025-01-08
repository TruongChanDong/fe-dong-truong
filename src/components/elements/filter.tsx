import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";
import React from "react";
import { useTranslation } from "react-i18next";

const Filter = () => {
  const { t } = useTranslation();

  const start = 1;
  const end = 16;
  const total = 32;

  return (
    <div className="bg-secondary w-full h-[100px] py-6 px-24 font-poppins">
      <div className="flex justify-between items-center h-full">
        <div className="flex items-center gap-4">
          <AdjustmentsHorizontalIcon className="w-6 h-6 text-[#000000]" />
          <span className="text-[20px] font-normal text-[#000000]">
            {t("filter.filter")}
          </span>
          <div className="h-[20px] border-l border-gray-400 mx-4"></div>
          <div>
            <span className="text-[16px] font-normal text-[#000000]">
              {t("filter.showing_results", { start, end, total })}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <span className="text-[20px] font-normal text-[#000000]">
              {t("filter.show")}
            </span>
            <div className="bg-white px-[15px] py-[8px] rounded-lg">
              <label className="text-[20px] text-[#9f9f9f] font-normal">
                16
              </label>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[20px] font-normal text-[#000000]">
              {t("filter.sort_by")}
            </span>
            <div className="bg-white px-[15px] py-[8px] rounded-lg ">
              <label className="text-[20px] text-[#9f9f9f] font-normal">
                {t("filter.default")}
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filter;
