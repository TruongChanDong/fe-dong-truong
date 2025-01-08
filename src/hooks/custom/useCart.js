import { useSelector } from "react-redux";
import { useAuth } from "./useAuth";
import { resetCart } from "../../redux/slice/cartSlice";
import { useMemo } from "react";
export const useCart = () => {
    const { dispatch } = useAuth();
    const cartItems = useSelector((state) => state.cart.items);
    const resetCartAction = () => {
        dispatch(resetCart());
    };
    const quantity = useMemo(() => cartItems.length, [cartItems]);
    return { cartItems, resetCartAction, quantity };
};
