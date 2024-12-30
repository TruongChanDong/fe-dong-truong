import React from "react";
import { useTranslation } from "react-i18next";

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const handleLanguageChange = (lang: string) => {
    i18n.changeLanguage(lang);
  };

  return (
    <div className="language-switcher">
      <button
        onClick={() => handleLanguageChange("en")}
        className="mr-2 p-2 border rounded"
      >
        English
      </button>
      <button
        onClick={() => handleLanguageChange("vi")}
        className="p-2 border rounded"
      >
        Tiếng Việt
      </button>
    </div>
  );
};

export default LanguageSwitcher;
