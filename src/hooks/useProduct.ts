/* eslint-disable @typescript-eslint/no-unused-vars */
import { toast } from "react-toastify";
import { addToCart } from "../redux/slice/cartSlice";
import { useAuth } from "./useAuth";
import { useLink } from "./useLink";
import { useTranslation } from "react-i18next";
import { AddCartButtonProps } from "../types/button";
import { CartProduct } from "../types/cart";
import { fetchProducts } from "../api/productApi";
import { useEffect, useState } from "react";
import { Product } from "../types/product";
import { useSelector } from "react-redux";
import { incrementLike, toggleLike } from "../redux/slice/productSlice";
import { RootState } from "../redux/store";

export const useProduct = ({ product }: AddCartButtonProps) => {
  const [likedProducts, setLikedProducts] = useState<string[]>([]);
  const [likeStatus, setLikeStatus] = useState<{ [key: string]: boolean }>({});
  const likeCount = useSelector((state: RootState) => state.product.likeCount);

  const { dispatch, isLoggedIn } = useAuth();
  const { navigate } = useLink();
  const { t } = useTranslation();

  const handleLikeProduct = (productId: string) => {
    setLikedProducts((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      } else {
        return [...prev, productId];
      }
    });

    if (!likedProducts.includes(productId)) {
      dispatch(incrementLike(productId));
    }
    dispatch(toggleLike(productId));
  };

  const handleAddToCart = () => {
    if (!product) {
      console.error("Product is missing or invalid.");
      return;
    }
    if (!isLoggedIn) {
      navigate("/Login");
      return;
    }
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

    dispatch(addToCart(cartProduct));
  };

  const onAddToCart = () => {
    if (!isLoggedIn) {
      toast.error(t("please_login"));
      return;
    }

    if (product) {
      handleAddToCart();
      toast.success(t("add_to_cart_success", { productName: product.title }));
    } else {
      toast.error(t("no_product_found"));
    }
  };

  const handleClick = () => {
    if (product && product.id) {
      navigate(`/product/${product.id}`);
    }
  };

  return {
    handleAddToCart,
    onAddToCart,
    handleClick,
    handleLikeProduct,
    likeStatus,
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
