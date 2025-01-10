import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { FaGlobe } from "react-icons/fa";

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left">
      {/* Button to toggle language menu */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="focus:outline-none flex items-center border border-gray-300 rounded-md p-1 hover:bg-gray-100 transition"
      >
        <FaGlobe className="h-6 w-6 text-gray-700" />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-24 origin-top-right bg-white border border-gray-200 rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
          <button
            onClick={() => handleLanguageChange("en")}
            className={`w-full text-[16px] px-2 py-1 hover:bg-gray-100 transition ${
              i18n.language === "en"
                ? "font-semibold text-black"
                : "text-gray-700"
            }`}
          >
            English
          </button>
          <button
            onClick={() => handleLanguageChange("vi")}
            className={`w-full text-[16px] px-2 py-1 hover:bg-gray-100 transition ${
              i18n.language === "vi"
                ? "font-semibold text-black"
                : "text-gray-700"
            }`}
          >
            Tiếng Việt
          </button>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
