import { useDispatch, useSelector } from "react-redux";
import {
  CartItem,
  removeFromCart,
  updateQuantity,
} from "../redux/slice/cartSlice";
import { Link, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useAuth } from "../hooks/useAuth";

const ProductCart = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const { isLoggedIn } = useAuth();
  const navigate = useNavigate();

  const cartItems = useSelector(
    (state: { cart: { items: CartItem[] } }) => state.cart.items
  );

  const totalPrice = cartItems.reduce(
    (total: number, item: CartItem): number => {
      return total + Number(item.price) * Number(item.quantity);
    },
    0
  );

  const handleRemove = (id: number) => {
    dispatch(removeFromCart(id));
  };

  const handleCheckout = () => {
    if (!isLoggedIn) {
      navigate("/Login");
      return;
    }
    navigate("/Checkout");
  };

  const handleIncrement = (item: CartItem) => {
    const currentQuantity = Number(item.quantity) || 1;
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: currentQuantity + 1,
      })
    );
  };

  const handleDecrement = (item: CartItem) => {
    const currentQuantity = Number(item.quantity) || 1;
    if (currentQuantity > 1) {
      dispatch(
        updateQuantity({
          id: item.id,
          quantity: currentQuantity - 1,
        })
      );
    }
  };

  return (
    <div className="bg-gray-50 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-gray-900">{t("cart")}</h2>

        <div className="mt-8">
          <div className="flex flex-col space-y-8">
            {cartItems.map((item: CartItem) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white p-6 rounded-lg shadow-md"
              >
                <div className="flex items-center space-x-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div>
                    <h3 className="text-lg font-medium text-gray-900">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {t("price")}: ${Number(item.price).toFixed(2)}
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleRemove(item.id)}
                    className="text-indigo-600 hover:text-indigo-500"
                  >
                    {t("remove")}
                  </button>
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
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 bg-white p-6 rounded-lg shadow-md">
          <div className="flex justify-between text-lg font-medium text-gray-900">
            <span>{t("total_price")}</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="mt-4 flex justify-between gap-4">
            <Link to="/Product" className="flex-1">
              <button className="w-full py-2 px-4 text-white bg-gray-600 hover:bg-gray-500 rounded-md">
                {t("continue_shopping")}
              </button>
            </Link>
            <button
              onClick={handleCheckout}
              className="flex-1 py-2 px-4 text-white bg-indigo-600 hover:bg-indigo-500 rounded-md"
            >
              {t("proceed_to_checkout")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCart;
