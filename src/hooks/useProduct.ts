/* eslint-disable @typescript-eslint/no-explicit-any */
import { toast } from "react-toastify";
import { addToCart } from "../redux/slice/cartSlice";
import { useAuth } from "./custom/useAuth";
import { useLink } from "./useLink";
import { useTranslation } from "react-i18next";
import { AddCartButtonProps } from "../types/button";
import { CartProduct } from "../types/cart";

const useProduct = ({ product }: AddCartButtonProps) => {
  const { dispatch } = useAuth();
  const { navigate } = useLink();
  const { isLoggedIn } = useAuth();
  const { t } = useTranslation();

  const handleAddToCart = () => {
    if (!product) {
      console.error("Product is missing or invalid.");
      return;
    }
    if (!isLoggedIn) {
      navigate("/Login");
      return;
    }
    const cartProduct: CartProduct = {
      id: product.id,
      title: product.title,
      price: product.price,
      brand: product.brand,
      stock: product.stock,
      rating: product.rating,
      tags: Array.isArray(product.tags) ? product.tags : [product.tags],
      availabilityStatus: product.availabilityStatus,
      shippingInformation: product.shippingInformation,
      reviews: product.reviews,
      image: product.images[0] || "https://via.placeholder.com/150",
    };

    dispatch(addToCart(cartProduct));
  };

  const onAddToCart = () => {
    if (!isLoggedIn) {
      toast.error(t("please_login"));
      return;
    }

    if (product) {
      handleAddToCart();
      toast.success(t("add_to_cart_success", { productName: product.title }));
    } else {
      toast.error(t("no_product_found"));
    }
  };

  const handleClick = () => {
    if (product && product.id) {
      navigate(`/product/${product.id}`);
    }
  };

  return {
    handleAddToCart,
    onAddToCart,
    handleClick,
  };
};

export default useProduct;
