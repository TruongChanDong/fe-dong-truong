import React from "react";
import { Dialog, DialogPanel } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/outline";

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
  return (
    <Dialog open={open} onClose={onClose}>
      <div className="fixed inset-0 z-10" />
      <DialogPanel className="fixed inset-y-0 right-0 z-50 w-full overflow-y-auto bg-white px-6 py-6 sm:max-w-sm sm:ring-1 sm:ring-gray-900/10">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={onClose}
            className="-m-2.5 rounded-md p-2.5 text-gray-700"
          >
            <span className="sr-only">Close menu</span>
            <XMarkIcon aria-hidden="true" className="h-6 w-6" />
          </button>
        </div>
        <div className="mt-6">
          <h2 className="font-poppins font-bold text-xl">{title}</h2>

          {/* Display liked products */}

          {/* Button to close the dialog */}
          <div className="mt-6">
            <button
              onClick={onClose}
              className="py-2 px-4 bg-blue-500 text-white rounded-md hover:bg-blue-600"
            >
              {buttonText}
            </button>
          </div>
        </div>
      </DialogPanel>
    </Dialog>
  );
};

export default DialogPopup;
