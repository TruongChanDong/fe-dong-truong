import React from "react";
import { t } from "i18next";
import { CartItem } from "../../types/cart";
import { removeFromCart } from "../../redux/slice/cartSlice";
import { useAuth } from "../../hooks/useAuth";
import { FaTrash } from "react-icons/fa";
import { useCart } from "../../hooks/useCart";
import { useCounter } from "../../hooks/useCounter";
import usePrice from "../../hooks/usePrice";
import Button from "../elements/buttons/button";
import { Link } from "react-router-dom";

const ProductCart = () => {
  const { dispatch } = useAuth();
  const { cartItems, handleCheckout } = useCart();
  const { subtotal, totalPrice } = usePrice({ cartItems });
  const { handleIncrement, handleDecrement } = useCounter();

  const handleRemove = (id: string) => {
    dispatch(removeFromCart(id));
  };
  return (
    <div className="grid grid-cols-1 md:grid-cols-[65%_35%] px-4 sm:px-6 lg:px-[100px] py-[40px] sm:py-[72px]">
      <div className="w-full">
        <div className="overflow-auto max-h-[500px] border border-gray-200 rounded-lg">
          {/* Header */}
          <div className="grid grid-cols-[3fr_7fr] bg-secondary text-black font-poppins text-[16px] font-semibold py-3 px-6 sticky top-0 z-10">
            <span>{t("product")}</span>
            <div className="flex justify-between items-center">
              <span>{t("price")}</span>
              <span>{t("quantity")}</span>
              <span>{t("total_price")}</span>
            </div>
          </div>

          {/* Items */}
          {cartItems.map((item: CartItem) => (
            <div
              key={item.id}
              className="grid grid-cols-[3fr_7fr] items-center bg-transparent py-4 px-6 border-b"
            >
              {/* Product */}
              <div className="flex items-center space-x-4 overflow-hidden">
                <Link to={`/product/${item.id}`}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-lg object-contain"
                  />
                </Link>
                <Link to={`/product/${item.id}`}>
                  <h3
                    className="text-[10px] font-bold text-gray-900 truncate"
                    title={item.title}
                  >
                    {item.title}
                  </h3>
                </Link>
              </div>

              {/* Price, Quantity, and Total */}
              <div className="flex justify-between items-center">
                {/* Price */}
                <div className="text-[14px] text-gray-800 font-semibold">
                  ${Number(item.price).toFixed(2)}
                </div>

                {/* Quantity */}
                <div className="flex items-center space-x-2">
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

                {/* Total */}
                <div className="text-[14px] text-gray-800 font-semibold">
                  ${(Number(item.price) * Number(item.quantity)).toFixed(2)}
                </div>

                {/* Remove */}
                <button
                  onClick={() => handleRemove(item.id)}
                  className="ml-4 text-gray-600 hover:text-red-600"
                >
                  <FaTrash />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full">
        <div className="bg-secondary w-full h-[390px] font-poppins p-[15px]">
          <h2 className="text-black font-semibold text-[32px] text-center">
            {t("your_cart")}
          </h2>
          <div className="flex flex-col items-center mt-[61px]">
            <div className="flex justify-center w-full gap-36">
              <span className="text-[16px] font-semibold">{t("subtotal")}</span>
              <span className="text-[#9f9f9f] text-[16px] font-normal">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-center w-full gap-36 mt-[31px]">
              <span className="text-[16px] font-semibold">
                {t("total_price")}
              </span>
              <span className="text-[#b88e2f] text-[20px] font-medium">
                ${totalPrice.toFixed(2)}
              </span>
            </div>
          </div>
          <div className="flex justify-center mt-10">
            <Button
              onClick={handleCheckout}
              className="w-auto h-auto pt-[12px] pb-[12px] pl-[55px] pr-[50px] 
          rounded-xl bg-transparent border border-black text-[20px] font-normal ml-5"
            >
              {"proceed_to_checkout"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCart;
