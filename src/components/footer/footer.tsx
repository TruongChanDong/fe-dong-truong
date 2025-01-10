import React from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

export default function Footer() {
  const { t } = useTranslation();

  return (
    <>
      <hr />
      <footer className="font-poppins px-4 md:px-12 lg:px-24 py-8 md:py-12 mt-8 md:mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-4">
          {/* Company Information */}
          <div className="text-center md:text-left">
            <h3 className="text-[20px] md:text-[24px] text-[#000000] font-bold mb-4">
              {t("footer.companyName")}
            </h3>
            <p className="text-[14px] md:text-[16px] font-normal text-[#9f9f9f]">
              {t("footer.address")}
            </p>
          </div>

          {/* Links and Help */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <span className="text-[14px] md:text-[16px] text-[#9f9f9f] font-medium block mb-4 md:mb-0">
                {t("footer.links")}
              </span>
              <ul className="font-semibold text-[14px] md:text-[16px] text-[#000000] mt-4 md:mt-14">
                <li className="mb-4 md:mb-11">
                  <Link to={"/"}>{t("footer.menu.home")}</Link>
                </li>
                <li className="mb-4 md:mb-11">
                  <Link to={"/product"}>{t("footer.menu.shop")}</Link>
                </li>
                {/* <li className="mb-4 md:mb-11">
                  <Link to={"#"}>{t("footer.menu.aboutUs")}</Link>
                </li> */}
                <li className="mb-4 md:mb-11">
                  <Link to={"/contact"}>{t("footer.menu.contact")}</Link>
                </li>
              </ul>
            </div>
            <div>
              <span className="text-[14px] md:text-[16px] text-[#9f9f9f] font-medium block mb-4 md:mb-0">
                {t("footer.help")}
              </span>
              <ul className="font-semibold text-[14px] md:text-[16px] text-[#000000] mt-4 md:mt-14">
                <li className="mb-4 md:mb-11">
                  <a href="#">{t("footer.menu.payment")}</a>
                </li>
                <li className="mb-4 md:mb-11">
                  <a href="#">{t("footer.menu.return")}</a>
                </li>
                <li className="mb-4 md:mb-11">
                  <a href="#">{t("footer.menu.privacyPolicy")}</a>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="text-center md:text-left">
            <span className="text-[14px] md:text-[16px] text-[#9f9f9f] font-medium block mb-4">
              {t("footer.newsletter")}
            </span>
            <div className="mt-4 md:mt-10 flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <input
                type="text"
                placeholder={t("footer.emailPlaceholder")}
                className="w-full sm:w-[200px] border-b-2 border-[#000000] bg-transparent outline-none text-[14px] md:text-[16px] px-2 py-1"
              />
              <button className="font-semibold text-[14px] md:text-[16px] text-[#000000] border-b-2 border-[#000000] whitespace-nowrap">
                {t("footer.subscribe")}
              </button>
            </div>
          </div>
        </div>

        <div className="mt-8 md:mt-12">
          <hr className="mb-6 md:mb-9" />
          <p className="text-center md:text-left text-[14px] md:text-[16px]">
            {t("footer.copyright")}
          </p>
        </div>
      </footer>
    </>
  );
}
