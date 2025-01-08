/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from "react";
import { fetchProduct } from "../../api/productApi";
import { Product } from "../../types/product";

export const useProductDetails = (productId: string | undefined) => {
  const [productDetail, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!productId) {
      setError("Invalid product ID");
      setLoading(false);
      return;
    }

    const fetchProductData = async () => {
      try {
        const data = await fetchProduct(productId);
        setProduct(data);
      } catch (err: any) {
        setError(err.message || "Failed to fetch product details");
      } finally {
        setLoading(false);
      }
    };

    fetchProductData();
  }, [productId]);

  return { productDetail, loading, error };
};
