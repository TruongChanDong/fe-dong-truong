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
import { useCart } from "../../hooks/custom/useCart";
import { toast } from "react-toastify";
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
  return React.createElement(
    "header",
    { className: "bg-white sticky top-0 z-50 w-full" },
    React.createElement(
      "nav",
      {
        "aria-label": "Global",
        className: "flex items-center justify-between p-6 lg:px-8 w-full",
      },
      React.createElement(
        "div",
        { className: "flex items-center gap-2 lg:flex-1" },
        React.createElement(
          Link,
          { to: "/" },
          React.createElement("img", {
            src: meubelHouse,
            alt: "Meubel House Logo",
            className: "h-[32px] w-[50px]",
          })
        ),
        React.createElement(
          "span",
          { className: "font-poppins font-bold text-[34px]" },
          "Furniro"
        )
      ),
      React.createElement(
        PopoverGroup,
        { className: "hidden lg:flex lg:gap-x-12 lg:ml-auto" },
        React.createElement(
          Link,
          {
            to: "/",
            className:
              "font-poppins text-[16px] font-semibold mr-[45px] text-gray-900 hover:text-[#B88E2F] transition duration-300",
          },
          t("home")
        ),
        React.createElement(
          Popover,
          { className: "relative" },
          React.createElement(
            PopoverButton,
            {
              className:
                "flex items-center gap-x-1 text-sm/6 font-semibold text-gray-900",
            },
            React.createElement(
              Link,
              {
                className:
                  "font-poppins text-[16px] font-semibold mr-[45px] hover:text-[#B88E2F]",
                to: "/Product",
              },
              t("product")
            )
          )
        ),
        React.createElement(
          Link,
          {
            to: "/about",
            className:
              "font-poppins text-[16px] font-semibold mr-[45px] text-gray-900 hover:text-[#B88E2F]",
          },
          t("about")
        ),
        React.createElement(
          Link,
          {
            to: "/contact",
            className:
              "font-poppins text-[16px] font-semibold mr-[45px] text-gray-900 hover:text-[#B88E2F]",
          },
          t("contact")
        )
      ),
      React.createElement(
        "div",
        {
          className: "hidden lg:flex lg:flex-1 lg:justify-end space-x-4 ml-10",
        },
        token
          ? React.createElement(
              Popover,
              { className: "relative" },
              React.createElement(
                PopoverButton,
                {
                  className:
                    "flex items-center text-sm font-semibold text-gray-900",
                },
                React.createElement(
                  "span",
                  { className: "mr-2" },
                  user === null || user === void 0 ? void 0 : user.username
                ),
                React.createElement(UserIcon, { className: "h-7 w-7 block" })
              ),
              React.createElement(
                PopoverPanel,
                {
                  className:
                    "absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg p-2",
                },
                React.createElement(
                  "div",
                  { className: "flex flex-col" },
                  React.createElement(
                    "button",
                    {
                      onClick: handleLogout,
                      className:
                        "py-2 px-4 text-gray-900 hover:bg-gray-100 rounded-md flex items-center",
                    },
                    React.createElement(FaSignOutAlt, {
                      className: "h-5 w-5 mr-2",
                    }),
                    t("log_out")
                  )
                )
              )
            )
          : React.createElement(
              Link,
              { to: "/Login", className: "text-gray-900 hover:text-[#B88E2F]" },
              React.createElement(UserIcon, { className: "h-7 w-7 mr-11" })
            ),
        React.createElement(
          "div",
          {
            className:
              "text-gray-900 hover:text-[#B88E2F] flex items-center justify-center",
          },
          React.createElement(MagnifyingGlassIcon, {
            className: "h-7 w-7 mr-11",
          })
        ),
        React.createElement(
          Link,
          {
            to: "/Cart",
            className:
              "relative flex items-center text-sm/6 font-semibold text-gray-900 hover:text-[#B88E2F]",
          },
          React.createElement(ShoppingCartIcon, { className: "h-7 w-7 mr-11" }),
          quantity > 0 &&
            React.createElement(
              "span",
              {
                className:
                  "absolute top-[-8px] right-[25px] w-5 h-5 text-sm text-white bg-red-500 rounded-full flex items-center justify-center",
              },
              quantity
            )
        )
      ),
      React.createElement(
        "div",
        { className: "flex" },
        React.createElement(LanguageSwitcher, null)
      ),
      React.createElement(
        "div",
        { className: "lg:hidden flex items-center gap-4" },
        React.createElement(
          "button",
          {
            type: "button",
            onClick: () => setMobileMenuOpen(true),
            className: "text-gray-900 hover:text-[#B88E2F]",
          },
          React.createElement(Bars3Icon, { className: "h-7 w-7" })
        )
      )
    ),
    React.createElement(
      Dialog,
      {
        open: mobileMenuOpen,
        onClose: () => setMobileMenuOpen(false),
        className: "lg:hidden",
      },
      React.createElement("div", { className: "fixed inset-0 z-10" }),
      React.createElement(
        DialogPanel,
        {
          className:
            "fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10",
        },
        React.createElement(
          "div",
          { className: "flex items-center justify-between" },
          React.createElement(
            "button",
            {
              type: "button",
              onClick: () => setMobileMenuOpen(false),
              className: "-m-2.5 rounded-md p-2.5 text-gray-700",
            },
            React.createElement(
              "span",
              { className: "sr-only" },
              t("close_menu")
            ),
            React.createElement(XMarkIcon, {
              "aria-hidden": "true",
              className: "h-6 w-6",
            })
          )
        ),
        React.createElement(
          "div",
          { className: "mt-6 flow-root" },
          React.createElement(
            "div",
            {
              className:
                "-my-6 divide-y divide-gray-500/10 flex flex-col h-full justify-between",
            },
            React.createElement(
              "div",
              { className: "space-y-2 py-6" },
              React.createElement(
                Disclosure,
                null,
                React.createElement(
                  DisclosureButton,
                  {
                    className:
                      "group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50",
                  },
                  React.createElement(
                    Link,
                    {
                      to: "/",
                      className:
                        "font-poppins text-[16px] font-medium hover:text-[#B88E2F]",
                    },
                    t("home")
                  )
                )
              ),
              React.createElement(
                Disclosure,
                null,
                React.createElement(
                  DisclosureButton,
                  {
                    className:
                      "group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50",
                  },
                  React.createElement(
                    Link,
                    {
                      to: "/Product",
                      className:
                        "font-poppins text-[16px] font-medium hover:text-[#B88E2F]",
                    },
                    t("product")
                  )
                )
              ),
              user
                ? React.createElement(
                    Disclosure,
                    null,
                    React.createElement(
                      DisclosureButton,
                      {
                        className:
                          "group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50",
                      },
                      React.createElement(
                        Link,
                        {
                          to: "/Cart",
                          className:
                            "font-poppins text-[16px] font-medium hover:text-[#B88E2F]",
                        },
                        t("your_cart")
                      )
                    )
                  )
                : null,
              React.createElement(
                Disclosure,
                null,
                React.createElement(
                  DisclosureButton,
                  {
                    className:
                      "group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50",
                  },
                  React.createElement(
                    Link,
                    {
                      to: "/Contact",
                      className:
                        "font-poppins text-[16px] font-medium hover:text-[#B88E2F]",
                    },
                    t("contact")
                  )
                )
              ),
              React.createElement(
                Disclosure,
                null,
                React.createElement(
                  DisclosureButton,
                  {
                    className:
                      "group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50",
                  },
                  React.createElement(
                    Link,
                    {
                      to: "/About",
                      className:
                        "font-poppins text-[16px] font-medium hover:text-[#B88E2F]",
                    },
                    t("about")
                  )
                )
              )
            ),
            user
              ? React.createElement(
                  "div",
                  { className: "mt-auto py-6" },
                  React.createElement(
                    Disclosure,
                    null,
                    React.createElement(
                      DisclosureButton,
                      {
                        className:
                          "group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50",
                      },
                      React.createElement(
                        "span",
                        { className: "font-poppins text-[16px]" },
                        user.username
                      )
                    )
                  ),
                  React.createElement(
                    Disclosure,
                    null,
                    React.createElement(
                      DisclosureButton,
                      {
                        className:
                          "group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50",
                        onClick: handleLogout,
                      },
                      React.createElement(
                        "span",
                        { className: "font-poppins text-[16px]" },
                        t("logout")
                      )
                    )
                  )
                )
              : React.createElement(
                  Disclosure,
                  null,
                  React.createElement(
                    DisclosureButton,
                    {
                      className:
                        "group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50",
                    },
                    React.createElement(
                      Link,
                      {
                        to: "/login",
                        className:
                          "font-poppins text-[16px] font-medium hover:text-[#B88E2F]",
                      },
                      t("login")
                    )
                  )
                )
          )
        )
      )
    )
  );
}
