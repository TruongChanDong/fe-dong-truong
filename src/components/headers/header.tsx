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
  MagnifyingGlassIcon,
  ShoppingCartIcon,
  UserIcon,
  Bars3Icon,
} from "@heroicons/react/24/outline";
import { FaSignOutAlt } from "react-icons/fa";
import { useAuth } from "../../hooks/custom/useAuth";
import { logout } from "../../redux/slice/authSlice";
import { useTranslation } from "react-i18next";
import { resetCart } from "../../redux/slice/cartSlice";
import meubelHouse from "../../assets/png/MeubelHouse_Logo.png";
import LanguageSwitcher from "../language-switcher";
import React from "react";
import { toast } from "react-toastify";
import { useCart } from "../../hooks/useCart";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, token, dispatch } = useAuth();
  const { quantity } = useCart();
  const { t } = useTranslation();

  const handleLogout = () => {
    toast.success(t("logout_succesful"));
    dispatch(logout());
    dispatch(resetCart());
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
        <PopoverGroup className="hidden lg:flex lg:gap-x-12 lg:ml-auto">
          <Link
            to="/"
            className="font-poppins text-[16px] font-semibold mr-[45px] text-gray-900 hover:text-[#B88E2F] transition duration-300"
          >
            {t("home")}
          </Link>
          <Popover className="relative">
            <PopoverButton className="flex items-center gap-x-1 text-sm/6 font-semibold text-gray-900">
              <Link
                className="font-poppins text-[16px] font-semibold mr-[45px] hover:text-[#B88E2F]"
                to={"/Product"}
              >
                {t("product")}
              </Link>
            </PopoverButton>
          </Popover>

          <Link
            to={"/about"}
            className="font-poppins text-[16px] font-semibold mr-[45px] text-gray-900 hover:text-[#B88E2F]"
          >
            {t("about")}
          </Link>

          <Link
            to={"/contact"}
            className="font-poppins text-[16px] font-semibold mr-[45px] text-gray-900 hover:text-[#B88E2F]"
          >
            {t("contact")}
          </Link>
        </PopoverGroup>

        {/* Icons (Hidden in Mobile View) */}
        <div className="hidden lg:flex lg:flex-1 lg:justify-end space-x-4 ml-10">
          {token ? (
            <Popover className="relative">
              <PopoverButton className="flex items-center text-sm font-semibold text-gray-900">
                <span className="mr-2">{user?.username}</span>
                <UserIcon className="h-7 w-7 block" />
              </PopoverButton>

              {/* Dropdown menu for user */}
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
              <UserIcon className="h-7 w-7 mr-11" />
            </Link>
          )}
          <div className="text-gray-900 hover:text-[#B88E2F] flex items-center justify-center">
            <MagnifyingGlassIcon className="h-7 w-7 mr-11" />
          </div>
          <Link
            to={"/Cart"}
            className="relative flex items-center text-sm/6 font-semibold text-gray-900 hover:text-[#B88E2F]"
          >
            <ShoppingCartIcon className="h-7 w-7 mr-11" />
            {quantity > 0 && (
              <span className="absolute top-[-8px] right-[25px] w-5 h-5 text-sm text-white bg-red-500 rounded-full flex items-center justify-center">
                {quantity}
              </span>
            )}
          </Link>
        </div>

        {/* Language Switcher */}
        <div className="flex">
          <LanguageSwitcher />
        </div>

        {/* Mobile Menu Button */}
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

      {/* Mobile Menu Dialog */}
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
                  <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                    <Link
                      to="/"
                      className="font-poppins text-[16px] font-medium hover:text-[#B88E2F]"
                    >
                      {t("home")}
                    </Link>
                  </DisclosureButton>
                </Disclosure>

                <Disclosure>
                  <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                    <Link
                      to="/Product"
                      className="font-poppins text-[16px] font-medium hover:text-[#B88E2F]"
                    >
                      {t("product")}
                    </Link>
                  </DisclosureButton>
                </Disclosure>

                {/* Hiển thị giỏ hàng nếu người dùng đã đăng nhập */}
                {user ? (
                  <Disclosure>
                    <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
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
                  <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                    <Link
                      to="/Contact"
                      className="font-poppins text-[16px] font-medium hover:text-[#B88E2F]"
                    >
                      {t("contact")}
                    </Link>
                  </DisclosureButton>
                </Disclosure>

                <Disclosure>
                  <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                    <Link
                      to="/About"
                      className="font-poppins text-[16px] font-medium hover:text-[#B88E2F]"
                    >
                      {t("about")}
                    </Link>
                  </DisclosureButton>
                </Disclosure>
              </div>

              {/* Phần tên người dùng và nút đăng xuất đặt ở dưới */}
              {user ? (
                <div className="mt-auto py-6">
                  <Disclosure>
                    <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                      <span className="font-poppins text-[16px]">
                        {user.username}
                      </span>
                    </DisclosureButton>
                  </Disclosure>
                  <Disclosure>
                    <DisclosureButton
                      className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50"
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
