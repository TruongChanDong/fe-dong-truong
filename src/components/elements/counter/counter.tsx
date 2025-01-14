import React, { useState, useEffect } from "react";
import { useCart } from "../../../hooks/useCart";
import { CounterProps } from "../../../types/counter";

const Counter = ({ productId, initialValue = 1, onChange }: CounterProps) => {
  const { cartItems } = useCart();
  const [quantity, setQuantity] = useState(initialValue);

  useEffect(() => {
    if (productId) {
      const cartItem = cartItems.find((item) => item.id === productId);
      if (cartItem) {
        setQuantity(cartItem.quantity);
      }
    }
  }, [cartItems, productId]);

  const handleIncrement = () => {
    const newValue = quantity + 1;
    setQuantity(newValue);
    onChange?.(newValue);
  };

  const handleDecrement = () => {
    if (quantity > 1) {
      const newValue = quantity - 1;
      setQuantity(newValue);
      onChange?.(newValue);
    }
  };

  return (
    <div className="bg-transparent items-center p-4">
      <div className="flex items-center justify-center">
        <button
          onClick={handleDecrement}
          className="text-gray-600 font-semibold px-3 py-1 border rounded"
          disabled={quantity <= 1}
        >
          -
        </button>
        <span className="text-lg font-medium w-8 text-center">{quantity}</span>
        <button
          onClick={handleIncrement}
          className="text-gray-600 font-semibold px-3 py-1 border rounded"
        >
          +
        </button>
      </div>
    </div>
  );
};

export default Counter;
