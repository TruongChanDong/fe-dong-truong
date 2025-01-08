import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../redux/store";
import { resetCart, updateQuantity } from "../redux/slice/cartSlice";
import { useMemo } from "react";

export const useCart = () => {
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

  return {
    cartItems,
    handleIncrement,
    handleDecrement,
    quantity,
    resetCartAction,
    dispatch,
  };
};
