/* eslint-disable @typescript-eslint/no-unused-vars */
import { toast } from "react-toastify";
import { addToCart, updateQuantity } from "../redux/slice/cartSlice";
import { useAuth } from "./useAuth";
import { useLink } from "./useLink";
import { useTranslation } from "react-i18next";
import { AddCartButtonProps } from "../types/button";
import { CartProduct } from "../types/cart";
import { fetchProducts } from "../api/productApi";
import { useEffect, useState } from "react";
import { Product } from "../types/product";
import { useSelector } from "react-redux";
import { incrementLike } from "../redux/slice/productSlice";
import { RootState } from "../redux/store";

export const useProduct = ({ product }: AddCartButtonProps) => {
  const likeCount = useSelector((state: RootState) => state.product.likeCount);
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const { dispatch, isLoggedIn } = useAuth();
  const { navigate } = useLink();
  const { t } = useTranslation();

  const handleLikeProduct = () => {
    if (!product) {
      console.error("Product is null or undefined.");
      return;
    }
    if (!isLoggedIn) {
      navigate("/Login");
      return;
    }

    dispatch(incrementLike(product));
  };

  const handleAddToCart = (quantity = 1) => {
    if (!product) {
      console.error("Product is missing or invalid.");
      return;
    }
    if (!isLoggedIn) {
      navigate("/Login");
      return;
    }

    const existingItem = cartItems.find((item) => item.id === product.id);

    if (existingItem) {
      dispatch(
        updateQuantity({
          id: product.id,
          quantity: quantity,
        })
      );
    } else {
      const cartProduct: CartProduct = {
        id: product.id,
        title: product.title,
        price: product.price,
        brand: product.brand,
        stock: product.stock,
        rating: product.rating,
        tags: Array.isArray(product.tags) ? product.tags : [],
        availabilityStatus: product.availabilityStatus,
        shippingInformation: product.shippingInformation,
        reviews: product.reviews,
        image: product.images[0] || "https://via.placeholder.com/150",
      };

      dispatch(addToCart({ ...cartProduct, quantity }));
    }
  };

  const onAddToCart = (quantity = 1) => {
    if (!isLoggedIn) {
      toast.error(t("please_login"));
      return;
    }

    if (product) {
      handleAddToCart(quantity);
      toast.success(t("add_to_cart_success", { productName: product.title }));
    } else {
      toast.error(t("no_product_found"));
    }
  };

  return {
    handleAddToCart,
    onAddToCart,
    handleLikeProduct,
    likeCount,
  };
};

export function useFetchProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const fetchedProducts = await fetchProducts();
        setProducts(fetchedProducts.products);
        setLoading(false);
      } catch (err) {
        setError("Failed to load products");
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return { products, loading, error };
}
