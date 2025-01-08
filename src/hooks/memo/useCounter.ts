import { useDispatch } from "react-redux";
import { CartItem } from "../../types/cart";
import { updateQuantity } from "../../redux/slice/cartSlice";

export const useCounter = () => {
  const dispatch = useDispatch();

  const handleIncrement = (item: CartItem) => {
    const currentQuantity = Math.max(Number(item.quantity), 0);
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: currentQuantity + 1,
      })
    );
  };

  const handleDecrement = (item: CartItem) => {
    const currentQuantity = Math.max(Number(item.quantity), 1);
    if (currentQuantity > 1) {
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: currentQuantity - 1,
        })
      );
    }
  };

  return { handleIncrement, handleDecrement };
};
