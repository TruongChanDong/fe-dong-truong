/* eslint-disable @typescript-eslint/no-unused-vars */
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../redux/store";
import { resetCart, updateQuantity } from "../redux/slice/cartSlice";
import { useEffect, useMemo, useState } from "react";
import { useLink } from "./useLink";
import { useAuth } from "./useAuth";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";
import usePrice from "./usePrice";
import { Product } from "../types/product";
import { getCartItems } from "../api/cartApi";
import { useForm } from "react-hook-form";

export const useCart = () => {
  const { t } = useTranslation();
  const { navigate } = useLink();
  const cartItems = useSelector((state: RootState) => state.cart.items);
  const dispatch = useDispatch();

  const vatAmount = 10;

  const { totalPrice } = usePrice({ cartItems });

  const { isLoggedIn } = useAuth();

  const [isCheckedOut, setIsCheckedOut] = useState(false);

  const finalTotalPrice =
    isCheckedOut || cartItems.length === 0 ? 0 : totalPrice + vatAmount;

  const shouldShowVAT = cartItems.length > 0;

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
    if (!isLoggedIn) {
      navigate("/Login");
      return;
    }
    toast.success(t("order_success"));
    setIsCheckedOut(true);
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
    finalTotalPrice,
    shouldShowVAT,
  };
};
