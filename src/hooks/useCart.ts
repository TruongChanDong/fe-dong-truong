import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../redux/store";
import { resetCart, updateQuantity } from "../redux/slice/cartSlice";
import { useMemo } from "react";
import { useLink } from "./useLink";
import { useAuth } from "./custom/useAuth";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

export const useCart = () => {
  const { t } = useTranslation();
  const { navigate } = useLink();
  const { isLoggedIn } = useAuth();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const resetCartAction = () => {
    dispatch(resetCart());
  };

  const quantity = useMemo(() => cartItems.length, [cartItems]);

  const handleIncrement = (productId: string) => {
    const item = cartItems.find((item) => item.id === productId);
    if (item) {
      const currentQuantity = Math.max(Number(item.quantity), 0);
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: currentQuantity + 1,
        })
      );
    }
  };

  const handleDecrement = (productId: string) => {
    const item = cartItems.find((item) => item.id === productId);
    if (item) {
      const currentQuantity = Math.max(Number(item.quantity), 1);
      if (currentQuantity > 1) {
        dispatch(
          updateQuantity({
            id: item.id,
            quantity: currentQuantity - 1,
          })
        );
      }
    }
  };

  const handleOrder = () => {
    toast.success(t("order_success"));
    resetCartAction();
  };

  const handleCheckout = () => {
    if (!isLoggedIn) {
      navigate("/Login");
      return;
    }

    navigate("/checkout");
  };

  return {
    cartItems,
    handleIncrement,
    handleDecrement,
    quantity,
    resetCartAction,
    dispatch,
    handleCheckout,
    handleOrder,
  };
};
