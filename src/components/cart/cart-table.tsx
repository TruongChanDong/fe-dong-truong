import { t } from "i18next";
import React from "react";
import { CartItem } from "../../types/cart";
import { removeFromCart } from "../../redux/slice/cartSlice";
import { useAuth } from "../../hooks/custom/useAuth";
import { FaTrash } from "react-icons/fa";
import { useCart } from "../../hooks/custom/useCart";
import { useCounter } from "../../hooks/memo/useCounter";

const CartTable = () => {
  const { dispatch } = useAuth();
  const { cartItems } = useCart();
  const { handleIncrement, handleDecrement } = useCounter();

  const handleRemove = (id: number) => {
    dispatch(removeFromCart(id));
  };

  return (
    <div>
      <div className="w-full grid gap-4 px-[100px] pt-0 pb-[72px]">
        {/* Header */}
        <div className="grid grid-cols-4 bg-secondary text-black font-poppins text-[16px] font-semibold text-center py-3 rounded-lg">
          <span>{t("product")}</span>
          <span>{t("price")}</span>
          <span>{t("quantity")}</span>
          <span>{t("total_price")}</span>
        </div>

        {/* Items */}
        {cartItems.map((item: CartItem) => (
          <div
            key={item.id}
            className="grid grid-cols-4 bg-transparent items-center p-4 "
          >
            {/* Product */}
            <div className="flex items-center space-x-4 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-16 h-16 rounded-lg object-cover"
              />
              <h3
                className="text-[16px] font-bold text-gray-900 truncate text-wrap"
                title={item.title}
              >
                {item.title}
              </h3>
            </div>

            {/* Price */}
            <div className="text-center text-[14px] text-gray-800 font-semibold">
              ${Number(item.price).toFixed(2)}
            </div>

            {/* Quantity */}
            <div className="flex items-center justify-center space-x-2">
              <button
                onClick={() => handleDecrement(item)}
                className="text-gray-600 font-semibold px-3 py-1 border rounded sm:p-2"
                disabled={Number(item.quantity) <= 1}
              >
                -
              </button>
              <span className="text-lg font-medium w-8 text-center">
                {Number(item.quantity) || 1}
              </span>
              <button
                onClick={() => handleIncrement(item)}
                className="text-gray-600 font-semibold px-3 py-1 border rounded sm:p-2"
              >
                +
              </button>
            </div>

            {/* Total */}
            <div className="flex justify-center">
              <div className="text-center text-[14px] text-gray-800 font-semibold">
                ${(Number(item.price) * Number(item.quantity)).toFixed(2)}
              </div>
              <button onClick={() => handleRemove(item.id)} className="ml-5">
                <FaTrash />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CartTable;
