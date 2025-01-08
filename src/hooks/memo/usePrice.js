import { useMemo } from "react";
const usePrice = ({ cartItems }) => {
    const subtotal = useMemo(() => {
        return cartItems.reduce((total, item) => total + item.price * item.quantity, 0);
    }, [cartItems]);
    const totalPrice = useMemo(() => {
        return subtotal + 10;
    }, [subtotal]);
    return { subtotal, totalPrice };
};
export default usePrice;
