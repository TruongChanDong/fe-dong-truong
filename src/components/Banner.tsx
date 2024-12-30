import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function Banner() {
  const { t } = useTranslation();
  return (
    <section className="relative w-full bg-blue-600 text-white">
      <div
        className="absolute inset-0 bg-cover bg-center opacity-30"
        style={{ backgroundImage: "url('/path-to-your-banner-image.jpg')" }}
      ></div>
      <div className="container mx-auto py-32 relative z-10 text-center">
        <h1 className="text-5xl font-bold mb-6">{t("welcome")}</h1>
        <p className="text-xl mb-8">{t("description-banner")}</p>
        <Link
          to={"/Login"}
          className="inline-block bg-white text-blue-600 py-3 px-6 rounded-lg text-lg font-semibold hover:bg-gray-100 transition duration-300"
        >
          {t("shopNow")}
        </Link>
      </div>
    </section>
  );
}
