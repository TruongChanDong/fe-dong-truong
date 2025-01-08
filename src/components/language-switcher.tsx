import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import vietnamFlag from "../assets/png/FlagVietnam.png";
import usaFlag from "../assets/png/FlagAmerica.png";

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="focus:outline-none flex items-center border border-gray-300 rounded-md p-1 hover:bg-gray-100 transition"
      >
        <img
          src={i18n.language === "vi" ? vietnamFlag : usaFlag}
          alt="Current Language"
          className="h-6 w-10 rounded"
        />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-20 origin-top-right bg-white border border-gray-200 rounded-md shadow-lg ring-1 ring-black ring-opacity-5">
          <button
            onClick={() => handleLanguageChange("en")}
            className="w-full flex justify-center px-2 py-1 hover:bg-gray-100 transition"
          >
            <img
              src={usaFlag}
              alt="English"
              className="h-5 w-8 rounded object-contain"
            />
          </button>
          <button
            onClick={() => handleLanguageChange("vi")}
            className="w-full flex justify-center px-2 py-1 hover:bg-gray-100 transition"
          >
            <img
              src={vietnamFlag}
              alt="Tiếng Việt"
              className="h-5 w-8 rounded"
            />
          </button>
        </div>
      )}
    </div>
  );
};

export default LanguageSwitcher;
