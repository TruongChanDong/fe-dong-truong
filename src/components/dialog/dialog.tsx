import React from "react";
import { Dialog, DialogPanel, Transition } from "@headlessui/react";
import { XMarkIcon, TrashIcon } from "@heroicons/react/24/outline";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../redux/store";
import { toggleLike } from "../../redux/slice/productSlice";
import { Product } from "../../types/product";
import { toast } from "react-toastify";
import { t } from "i18next";
import { Link } from "react-router-dom";

interface DialogPopupProps {
  open: boolean;
  onClose: () => void;
  title: string;
  buttonText: string;
}

const DialogPopup: React.FC<DialogPopupProps> = ({
  open,
  onClose,
  title,
  buttonText,
}) => {
  const dispatch = useDispatch();
  const likedProducts = useSelector(
    (state: RootState) => state.product.likedProducts
  );

  const handleRemoveProduct = (product: Product) => {
    dispatch(toggleLike(product));
    toast.success(t("delete_product_success"));
  };

  return (
    <Transition show={open} as={React.Fragment}>
      <Dialog as="div" onClose={onClose}>
        <div className="fixed inset-0 bg-black/30 z-40" />
        <Transition.Child
          as={React.Fragment}
          enter="transition ease-out duration-300"
          enterFrom="opacity-0 transform translate-x-full"
          enterTo="opacity-100 transform translate-x-0"
          leave="transition ease-in duration-200"
          leaveFrom="opacity-100 transform translate-x-0"
          leaveTo="opacity-0 transform translate-x-full"
        >
          <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-md sm:ring-1 sm:ring-gray-900/10">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-poppins font-bold text-xl">{title}</h2>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-2 text-gray-700 hover:bg-gray-100"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {likedProducts.length === 0 ? (
                <p className="text-gray-500 text-center py-4">
                  {t("no_favorite_items")}
                </p>
              ) : (
                likedProducts.map((product: Product) => (
                  <div
                    key={product.id}
                    className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg"
                  >
                    <Link
                      to={`/product/${product.id}`}
                      className="flex-shrink-0"
                      onClick={onClose}
                    >
                      <img
                        src={product.images[0]}
                        alt={product.title}
                        className="w-20 h-20 object-contain rounded-md"
                      />
                    </Link>
                    <div className="flex-1">
                      <Link to={`/product/${product.id}`} onClick={onClose}>
                        <h3 className="font-medium text-gray-900 text-[12px] truncate">
                          {product.title}
                        </h3>
                      </Link>
                      <p className="text-gray-600">${product.price}</p>
                    </div>
                    <button
                      onClick={() => handleRemoveProduct(product)}
                      className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <TrashIcon className="h-5 w-5" />
                    </button>
                  </div>
                ))
              )}
            </div>

            <div className="mt-6">
              <button
                onClick={onClose}
                className="w-full py-2 px-4 bg-yellow-600 text-white rounded-md hover:bg-yellow-700 transition-colors"
              >
                {buttonText}
              </button>
            </div>
          </DialogPanel>
        </Transition.Child>
      </Dialog>
    </Transition>
  );
};

export default DialogPopup;
