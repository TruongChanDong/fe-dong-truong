import { toast } from "react-toastify";
import { useTranslation } from "react-i18next"; // Thêm hook useTranslation
import { useAuth } from "./custom/useAuth";
import { AddCartButtonProps } from "../types/button";
import useProduct from "./useProduct";

const useAdd = ({ product }: AddCartButtonProps) => {
  const { t } = useTranslation();
  const { handleAddToCart } = useProduct({ product });
  const { isLoggedIn } = useAuth();

  const onAddToCart = () => {
    if (!isLoggedIn) {
      toast.error(t("please_login"));
      return;
    }
    handleAddToCart();
    toast.success(t("add_to_cart_success", { productName: product.title }));
  };

  return { onAddToCart };
};

export default useAdd;
