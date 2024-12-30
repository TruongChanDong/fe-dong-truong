import { useTranslation } from "react-i18next";

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="max-w-7xl mx-auto text-center">
        <p dangerouslySetInnerHTML={{ __html: t("footer.copyright") }}></p>{" "}
        <div className="mt-4 flex justify-center space-x-6">
          <a href="#" className="hover:text-gray-400">
            {t("footer.aboutUs")}
          </a>
          <a href="#" className="hover:text-gray-400">
            {t("footer.contact")}
          </a>
          <a href="#" className="hover:text-gray-400">
            {t("footer.privacyPolicy")}
          </a>
        </div>
      </div>
    </footer>
  );
}
