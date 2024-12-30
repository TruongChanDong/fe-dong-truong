/* eslint-disable @typescript-eslint/no-explicit-any */
export const fetchProducts = async () => {
  try {
    const response = await fetch("https://api.escuelajs.co/api/v1/products");
    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }
    const data = await response.json();
    return data;
  } catch (error: any) {
    console.error(error.message);
    throw error;
  }
};

export const fetchProduct = async (id: string) => {
  try {
    const response = await fetch(
      `https://api.escuelajs.co/api/v1/products/${id}`
    );
    if (!response.ok) {
      throw new Error("Error fetching product");
    }
    return await response.json();
  } catch (error: any) {
    throw new Error(error.message || "Failed to fetch product");
  }
};
