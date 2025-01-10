import React from "react";
import { useCart } from "../../../hooks/useCart";
import { CounterProps } from "../../../types/counter";

const Counter = ({ productId, quantity }: CounterProps) => {
  const { handleDecrement, handleIncrement } = useCart();

  return (
    <>
      <div className="bg-transparent items-center p-4">
        {/* Quantity */}
        <div className="flex items-center justify-center">
          <button
            onClick={() => handleDecrement(productId)}
            className="text-gray-600 font-semibold px-3 py-1 border rounded"
            disabled={Number(quantity) <= 1}
          >
            -
          </button>
          <span className="text-lg font-medium w-8 text-center">
            {Number(quantity) || 1}
          </span>
          <button
            onClick={() => handleIncrement(productId)}
            className="text-gray-600 font-semibold px-3 py-1 border rounded"
          >
            +
          </button>
        </div>
      </div>
    </>
  );
};

export default Counter;
