/* eslint-disable @typescript-eslint/no-explicit-any */
import { API_BASE_URL } from "./apiConfig";
import { axiosJWT } from "./userApi";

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

export const addProduct = async (productData: any) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axiosJWT.post(
      `${API_BASE_URL}/products/add`,
      productData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );
    console.log("Add product successs", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Error add product: ", error.message);
  }
};

export const editProduct = async (id: string, updateData: object) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axiosJWT.put(
      `${API_BASE_URL}/products/${id}`,
      updateData,
      {
        headers: {
          Authorization: `Bearer: ${token}`,
        },
      }
    );
    console.log("Edit product successfully", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Error eidt product: ", error.message);
  }
};

export const deleteProduct = async (id: number) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axiosJWT.delete(`${API_BASE_URL}/products/${id}`, {
      headers: {
        Authorization: `Bearer: ${token}`,
      },
    });
    console.log("Delete product successfully", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Error delete product: ", error.message);
  }
};

export const searchProduct = async (query: string) => {
  try {
    const token = localStorage.getItem("token");
    const response = await axiosJWT.get(`${API_BASE_URL}/products/search`, {
      params: { q: query },
      headers: {
        Authorization: `Bearer: ${token}`,
      },
    });
    console.log("Search product successfully", response.data);
    return response.data;
  } catch (error: any) {
    console.error("Error search product: ", error.message);
  }
};
