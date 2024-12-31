import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Dialog,
  DialogPanel,
  // Disclosure,
  DisclosureButton,
  Popover,
  PopoverButton,
  PopoverGroup,
  PopoverPanel,
} from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";
import { useAppDispatch } from "../hooks/useAuth";
import { logout } from "../redux/slice/authSlice";
import { useSelector } from "react-redux";
import { RootState } from "../redux/store";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";
import { resetCart } from "../redux/slice/cartSlice";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);
  const token = useSelector((state: RootState) => state.auth.token);
  const { t } = useTranslation();

  const dispatch = useAppDispatch();

  const handleLogout = () => {
    dispatch(logout());
    dispatch(resetCart());
  };

  return (
    <header className="bg-white sticky top-0 z-50 mb-3">
      <nav
        aria-label="Global"
        className="mx-auto flex max-w-7xl items-center justify-between p-6 lg:px-8"
      >
        <div className="flex lg:flex-1">
          <LanguageSwitcher />
        </div>

        <PopoverGroup className="hidden lg:flex lg:gap-x-12 lg:ml-auto">
          <Link
            to="/"
            className="text-sm font-semibold text-gray-900 hover:text-indigo-600 transition duration-300"
          >
            {t("home")}
          </Link>
          <Popover className="relative">
            <PopoverButton className="flex items-center gap-x-1 text-sm/6 font-semibold text-gray-900">
              <Link to={"/Product"}>{t("product")}</Link>
            </PopoverButton>
            <PopoverPanel
              transition
              className="absolute -left-8 top-full z-10 mt-3 w-screen max-w-md overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-gray-900/5 transition"
            />
          </Popover>
          <Link to={"/Cart"} className="text-sm/6 font-semibold text-gray-900">
            {t("your_cart")}
          </Link>
        </PopoverGroup>

        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
          {token ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm font-semibold text-gray-900">
                {t("hello")}, {user?.username}
              </span>
              <button
                onClick={handleLogout}
                className="text-sm font-semibold text-gray-900"
              >
                {t("log_out")}
              </button>
            </div>
          ) : (
            <Link
              to="/Login"
              className="text-sm font-semibold bg-blue-500 hover:bg-blue-600 focus:ring-4 focus:ring-blue-300 text-white py-2 px-4 rounded-lg transition duration-300 ease-in-out transform hover:scale-105 focus:outline-none"
            >
              {t("log_in")} <span aria-hidden="true">&rarr;</span>
            </Link>
          )}
        </div>
      </nav>

      <Dialog
        open={mobileMenuOpen}
        onClose={setMobileMenuOpen}
        className="lg:hidden"
      >
        <div className="fixed inset-0 z-10" />
        <DialogPanel className="fixed inset-y-0 right-0 z-10 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="-m-2.5 rounded-md p-2.5 text-gray-700"
            >
              <span className="sr-only">{t("close_menu")}</span>
              <XMarkIcon aria-hidden="true" className="size-6" />
            </button>
          </div>
          <div className="mt-6 flow-root">
            <div className="-my-6 divide-y divide-gray-500/10">
              <div className="space-y-2 py-6">
                <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                  <Link to="/">{t("home")}</Link>
                </DisclosureButton>
                <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                  <Link to={"/Product"}>{t("product")}</Link>
                </DisclosureButton>
                <DisclosureButton className="group flex w-full items-center justify-between rounded-lg py-2 pl-3 pr-3.5 text-base/7 font-semibold text-gray-900 hover:bg-gray-50">
                  <Link to={"/Cart"}>{t("your_cart")}</Link>
                </DisclosureButton>
              </div>
            </div>
          </div>
        </DialogPanel>
      </Dialog>
    </header>
  );
}
