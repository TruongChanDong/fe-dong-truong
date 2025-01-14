import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { TrashIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";
import { RootState } from "../../redux/store";
import { Product } from "../../types/product";
import { toggleLike } from "../../redux/slice/productSlice";
import { toast } from "react-toastify";
import { useTranslation } from "react-i18next";

const FavoriteItems = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const likedProducts = useSelector(
    (state: RootState) => state.product.likedProducts
  );

  const handleRemoveProduct = (product: Product) => {
    dispatch(toggleLike(product));
    toast.success(t("delete_product_success"));
  };

  return (
    <div className="max-w-7xl font-poppins mx-auto p-6">
      <h2 className="text-center text-[20px] font-semibold">
        {t("favorite-items")}
      </h2>
      {likedProducts.length > 0 ? (
        likedProducts.map((product) => (
          <div
            key={product.id}
            className="flex items-center justify-between border-b py-4 hover:bg-gray-50 transition-all duration-200"
          >
            <div className="flex items-center gap-4">
              <img
                src={product.images[0]}
                alt={product.title}
                className="h-12 w-12 object-cover rounded-lg shadow-md"
              />
              <div>
                <h4 className="text-[12px] font-semibold text-gray-900">
                  {product.title}
                </h4>
                <p className="text-gray-600 text-[10px]">${product.price}</p>
              </div>
            </div>
            <div className="flex items-center gap-6">
              {/* Trash Icon - With Hover Effect */}
              {/* View Product Link */}
              <Link
                to={`/product/${product.id}`}
                className="text-[13px] font-medium transition-all duration-300"
              >
                {t("viewDetails")}
              </Link>
              <button
                onClick={() => handleRemoveProduct(product)}
                className="text-red-500 hover:text-red-700 transition-all duration-300"
                aria-label="Remove from favorites"
              >
                <TrashIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))
      ) : (
        <div className="text-center py-20">
          <h3 className="text-[16px] font-normal text-gray-300 mb-4">
            {t("no_favorite_items")}
          </h3>
        </div>
      )}
    </div>
  );
};

export default FavoriteItems;
