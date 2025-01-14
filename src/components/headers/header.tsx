import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogPanel,
  Disclosure,
  DisclosureButton,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from "@headlessui/react";
import {
  XMarkIcon,
  ShoppingCartIcon,
  UserIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";
import { FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../../hooks/useAuth";
import { logout } from "../../redux/slice/authSlice";
import { useTranslation } from "react-i18next";
import { resetCart } from "../../redux/slice/cartSlice";
import meubelHouse from "../../assets/png/MeubelHouse_Logo.png";
import LanguageSwitcher from "../switcher/language-switcher";
import React from "react";
import { toast } from "react-toastify";
import { useCart } from "../../hooks/useCart";
import { HeartIcon } from "@heroicons/react/24/outline";
import DialogPopup from "../dialog/dialog";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";
import { clear } from "../../redux/slice/productSlice";
// import { Input } from "antd";
// import { SearchOutlined } from "@ant-design/icons";
// import useSearch from "../../hooks/useSearch";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, token, dispatch } = useAuth();

  const likeCount = useSelector((state: RootState) => state.product.likeCount);

  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const { quantity } = useCart();
  const { t } = useTranslation();

  const openPopup = () => {
    setIsPopupOpen(true);
  };

  const closePopup = () => {
    setIsPopupOpen(false);
  };

  const handleLogout = () => {
    toast.success(t("logout_succesful"));
    dispatch(logout());
    dispatch(resetCart());
    dispatch(clear());
  };

  return (
    <header className="bg-white sticky top-0 z-50 w-full">
      <nav
        aria-label="Global"
        className="flex items-center justify-between p-6 lg:px-8 w-full"
      >
        <div className="flex items-center gap-2 lg:flex-1">
          <Link to="/">
            <img
              src={meubelHouse}
              alt="Meubel House Logo"
              className="h-[32px] w-[50px]"
            />
          </Link>
          <span className="font-poppins font-bold text-[34px]">Furniro</span>
        </div>

        {/* Navigation Links */}
        <PopoverGroup className="hidden lg:flex lg:gap-x-12 justify-center items-center">
          <Link
            to="/"
            className="font-poppins text-[16px] font-semibold mr-[45px] text-gray-900 hover:text-[#B88E2F] transition duration-300"
          >
            {t("home")}
          </Link>
          <Popover className="relative">
            <PopoverButton className="flex items-center gap-x-2 text-[16px] font-semibold text-gray-900">
              <Link
                className="font-poppins text-[16px] font-semibold hover:text-[#B88E2F]"
                to="/Product"
              >
                {t("product")}
              </Link>
            </PopoverButton>
          </Popover>
          <Link
            to="/contact"
            className="font-poppins text-[16px] font-semibold mr-[45px] text-gray-900 hover:text-[#B88E2F]"
          >
            {t("contact")}
          </Link>
        </PopoverGroup>

        {/* User & Cart Section */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end space-x-8 ml-10 mr-10">
          {/* Search Icon */}
          {/* <Input
            placeholder={t("search_placeholder")}
            allowClear
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onPressEnter={handleSearch}
            suffix={<SearchOutlined />}
            className="hidden lg:flex w-[250px] lg:w-[300px]"
          /> */}

          {token ? (
            <Popover className="relative">
              <PopoverButton className="flex items-center gap-3 text-sm font-semibold text-gray-900">
                <img
                  src={user?.image}
                  className="truncate max-w-[150px] rounded-full w-8 h-8"
                />
                {/* <UserIcon className="h-8 w-8" /> */}
              </PopoverButton>

              <PopoverPanel className="absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg p-2">
                <div className="flex flex-col">
                  <button
                    onClick={handleLogout}
                    className="py-2 px-4 text-gray-900 hover:bg-gray-100 rounded-md flex items-center"
                  >
                    <FaSignOutAlt className="h-5 w-5 mr-2" />
                    {t("log_out")}
                  </button>
                </div>
              </PopoverPanel>
            </Popover>
          ) : (
            <Link to="/Login" className="text-gray-900 hover:text-[#B88E2F]">
              <UserIcon className="h-8 w-8" />
            </Link>
          )}

          {/* Cart Icon */}
          <Link
            to="/Cart"
            className="relative flex items-center text-sm font-semibold text-gray-900 hover:text-[#B88E2F]"
          >
            <ShoppingCartIcon className="h-8 w-8" />
            {quantity > 0 && (
              <span className="absolute top-[-5px] right-[-10px] w-6 h-6 text-xs text-white bg-red-500 rounded-full flex items-center justify-center">
                {quantity}
              </span>
            )}
          </Link>

          <div>
            {/* Biểu tượng trái tim */}
            <button
              onClick={openPopup} // Khi bấm vào trái tim sẽ mở popup
              className="relative flex items-center text-sm font-semibold text-gray-900 hover:text-[#B88E2F]"
            >
              <HeartIcon className="h-8 w-8" />
              {likeCount > 0 && (
                <span className="absolute top-[-5px] right-[-10px] w-6 h-6 text-xs text-white bg-red-500 rounded-full flex items-center justify-center">
                  {likeCount}
                </span>
              )}
            </button>

            {/* Popup cửa sổ */}
            <DialogPopup
              open={isPopupOpen}
              onClose={closePopup}
              title={t("favorite-items")}
              buttonText={t("continue-shopping")}
            />
          </div>
        </div>

        {/* Language Switcher */}
        <div className="flex items-center">
          <LanguageSwitcher />
        </div>

        {/* Mobile Menu */}
        <div className="lg:hidden flex items-center gap-4">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="text-gray-900 hover:text-[#B88E2F]"
          >
            <Bars3Icon className="h-7 w-7" />
          </button>
        </div>
      </nav>

      <Dialog
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        className="lg:hidden"
      >
        <div className="fixed inset-0 z-10" />
        <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
            >
              <span className="sr-only">{t("close_menu")}</span>
              <XMarkIcon aria-hidden="true" className="h-6 w-6" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10 flex flex-col h-full justify-between">
              <div className="space-y-2 py-6">
                <Disclosure>
                  <DisclosureButton
                    className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 
                  font-semibold text-gray-900 hover:bg-gray-50"
                  >
                    <Link
                      to="/"
                      className="font-poppins text-[16px] font-medium hover:text-[#B88E2F]"
                    >
                      {t("home")}
                    </Link>
                  </DisclosureButton>
                </Disclosure>

                <Disclosure>
                  <DisclosureButton
                    className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 
                  text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                  >
                    <Link
                      to="/Product"
                      className="font-poppins text-[16px] font-medium hover:text-[#B88E2F]"
                    >
                      {t("product")}
                    </Link>
                  </DisclosureButton>
                </Disclosure>

                {user ? (
                  <Disclosure>
                    <DisclosureButton
                      className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 
                    text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                    >
                      <Link
                        to="/Cart"
                        className="font-poppins text-[16px] font-medium hover:text-[#B88E2F]"
                      >
                        {t("your_cart")}
                      </Link>
                    </DisclosureButton>
                  </Disclosure>
                ) : null}
                <Disclosure>
                  <DisclosureButton
                    className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5
                   text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                  >
                    <Link
                      to="/favorite"
                      className="font-poppins text-[16px] font-medium hover:text-[#B88E2F]"
                    >
                      {t("favorite-items")}
                    </Link>
                  </DisclosureButton>
                </Disclosure>

                <Disclosure>
                  <DisclosureButton
                    className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5
                   text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <Link
                      to="/Contact"
                      className="font-poppins text-[16px] font-medium hover:text-[#B88E2F]"
                    >
                      {t("contact")}
                    </Link>
                  </DisclosureButton>
                </Disclosure>

                {/* <Disclosure>
                  <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                    <Link
                      to="/About"
                      className="font-poppins text-[16px] font-medium hover:text-[#B88E2F]"
                    >
                      {t("about")}
                    </Link>
                  </DisclosureButton>
                </Disclosure> */}
              </div>

              {user ? (
                <div className="mt-auto py-6">
                  <Disclosure>
                    <DisclosureButton
                      className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 
                    text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                    >
                      <div className="flex items-center gap-5">
                        <span>
                          <img
                            src={user.image}
                            alt="User Image"
                            className="h-10 w-10"
                          />
                        </span>
                        <span className="font-poppins text-[16px]">
                          {user.username}
                        </span>
                      </div>
                    </DisclosureButton>
                  </Disclosure>
                  <Disclosure>
                    <DisclosureButton
                      className="group flex w-full rounded-lg py-2 pl-3 pr-3.5 
                      text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
                      onClick={handleLogout}
                    >
                      <span className="font-poppins text-[16px]">
                        {t("logout")}
                      </span>
                    </DisclosureButton>
                  </Disclosure>
                </div>
              ) : (
                <Disclosure>
                  <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                    <Link
                      to="/login"
                      className="font-poppins text-[16px] font-medium hover:text-[#B88E2F]"
                    >
                      {t("login")}
                    </Link>
                  </DisclosureButton>
                </Disclosure>
              )}
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
