import { AdjustmentsHorizontalIcon } from "@heroicons/react/24/outline";
import React from "react";
import { useTranslation } from "react-i18next";
import { UseFilterProps } from "../../../types/filter";

const Filter: React.FC<UseFilterProps> = ({
  start,
  end,
  total,
  itemsPerPage,
  sortBy,
  onItemsPerPageChange,
  onSortByChange,
}) => {
  const { t } = useTranslation();

  return (
    <div className="bg-secondary w-full h-[100px] py-4 sm:py-6 px-4 sm:px-12 lg:px-24 font-poppins">
      <div className="flex justify-between items-center h-full max-w-screen-xl mx-auto">
        {/* Filter Section */}
        <div className="flex items-center gap-2 sm:gap-4">
          <AdjustmentsHorizontalIcon className="w-5 h-5 sm:w-6 sm:h-6 text-[#000000]" />
          <span className="text-[14px] sm:text-[16px] font-normal text-[#000000]">
            {t("filter.filter")}
          </span>
          <div className="h-[16px] sm:h-[20px] border-l border-gray-400 mx-2 sm:mx-4"></div>
          <div>
            <span className="text-[12px] sm:text-[14px] font-normal text-[#000000]">
              {t("filter.showing_results", { start, end, total })}
            </span>
          </div>
        </div>

        {/* Controls Section */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Items Per Page */}
          <div className="flex items-center gap-2">
            <span className="text-[14px] sm:text-[16px] font-normal text-[#000000]">
              {t("filter.show")}
            </span>
            <select
              value={itemsPerPage}
              onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
              className="bg-white px-[10px] sm:px-[15px] py-[6px] sm:py-[8px] rounded-lg text-[12px] sm:text-[16px] text-[#9f9f9f] font-normal"
            >
              {[8, 16, 32, 64].map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {/* Sort By */}
          <div className="flex items-center gap-2">
            <span className="text-[14px] sm:text-[16px] font-normal text-[#000000]">
              {t("filter.sort_by")}
            </span>
            <select
              value={sortBy}
              onChange={(e) => onSortByChange(e.target.value)}
              className="bg-white px-[10px] sm:px-[15px] py-[6px] sm:py-[8px] rounded-lg text-[12px] sm:text-[16px] text-[#9f9f9f] font-normal"
            >
              <option value="default">{t("filter.default")}</option>
              <option value="price-asc">{t("filter.price_asc")}</option>
              <option value="price-desc">{t("filter.price_desc")}</option>
              <option value="rating">{t("filter.rating")}</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Filter;
