/* eslint-disable @typescript-eslint/no-explicit-any */
import { API_BASE_URL } from "./apiConfig";

export const fetchProducts = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/products`);
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error("Error fetching products:", error.message);
    throw error;
  }
};

export const fetchProduct = async (id: string) => {
  try {
    const response = await fetch(`${API_BASE_URL}/products/${id}`);
    if (!response.ok) {
      throw new Error("Failed to fetch product");
    }
    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error("Error fetching product:", error.message);
    throw new Error(error.message || "Failed to fetch product");
  }
};
