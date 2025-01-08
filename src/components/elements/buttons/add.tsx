import { useTranslation } from "react-i18next";
import useProduct from "../../../hooks/custom/useProduct";
import React from "react";
import { AddCartButtonProps } from "../../../types/add";
import { toast } from "react-toastify";
import { useAuth } from "../../../hooks/custom/useAuth";

const AddCartButton: React.FC<AddCartButtonProps> = ({
  product,
  children,
  className = "",
}) => {
  const { t } = useTranslation();
  const { handleAddToCart } = useProduct();
  const { isLoggedIn } = useAuth();

  const onAddToCart = () => {
    if (!isLoggedIn) {
      toast.error(t("please_login"));
      return;
    }
    handleAddToCart(product);
    toast.success(t("add_to_cart_success", { productName: product.title }));
  };
  return (
    <button
      onClick={onAddToCart}
      className={`w-auto h-auto pt-[12px] pb-[12px] pl-[55px] pr-[50px] text-[16px] font-poppins rounded ${className}`}
    >
      {children || t("add_to_cart")}
    </button>
  );
};

export default AddCartButton;

// text-[#b88e2f] font-semibold  hover:bg-[#b88e2f] hover:text-white transition-colors duration-300 bg-white
