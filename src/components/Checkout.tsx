import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";
import LanguageSwitcher from "./LanguageSwitcher";

const Checkout = () => {
  const { t } = useTranslation();
  return (
    <>
      <LanguageSwitcher />
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="bg-white shadow-lg rounded-lg p-6 max-w-md text-center">
          <div className="mb-4">
            <svg
              className="w-16 h-16 text-green-500 mx-auto"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <circle cx="12" cy="12" r="10" strokeWidth="2" />
              <path d="M9 12l2 2 4-4" strokeWidth="2" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {t("success")}
          </h1>
          <p className="text-gray-600 mb-6">{t("message")}</p>
          <div className="flex gap-4 justify-center">
            <Link
              to={"/Product"}
              className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition"
            >
              {t("continueShopping")}
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Checkout;
