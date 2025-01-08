import React from "react";
import { useCounter } from "../../hooks/memo/useCounter";
import { useCart } from "../../hooks/custom/useCart";
import { CartItem } from "../../types/cart";

const Counter = () => {
  const { handleDecrement, handleIncrement } = useCounter();
  const { cartItems } = useCart();

  return (
    <>
      {cartItems.map((item: CartItem) => (
        <div className="grid grid-cols-4 bg-transparent items-center p-4">
          {/* Quantity */}
          <div className="flex items-center justify-center space-x-2">
            <button
              onClick={() => handleDecrement(item)}
              className="text-gray-600 font-semibold px-3 py-1 border rounded"
              disabled={Number(item.quantity) <= 1}
            >
              -
            </button>
            <span className="text-lg font-medium w-8 text-center">
              {Number(item.quantity) || 1}
            </span>
            <button
              onClick={() => handleIncrement(item)}
              className="text-gray-600 font-semibold px-3 py-1 border rounded"
            >
              +
            </button>
          </div>
        </div>
      ))}
    </>
  );
};

export default Counter;
