import { API_BASE_URL } from "./apiConfig";
import { axiosJWT } from "./userApi";

export const getCartItems = async (userId: number) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("User is not authenticated.");
    }

    const response = await axiosJWT.get(`${API_BASE_URL}?userId=${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    console.log("data", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching cart items", error);
    throw error;
  }
};

export const addToCart = async (
  userId: number,
  productId: string,
  quantity: number
) => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      throw new Error("User is not authenticated.");
    }
    const response = await axiosJWT.post(
      `${API_BASE_URL}/cart/add`,
      { userId, productId, quantity },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log("Product added to cart", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching cart item", error);
    throw error;
  }
};

export const updateCartItem = async (
  userId: number,
  productId: number,
  quantity: number
) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("User is not authenticated.");
    }

    const response = await axiosJWT.put(
      `${API_BASE_URL}/cart/update`,
      { userId, productId, quantity },
      {
        headers: {
          Authorization: `Bearer ${token}`, // Xác thực bằng token
        },
      }
    );

    console.log("Cart updated", response.data);
    return response.data;
  } catch (error) {
    console.error("Error updating cart item", error);
    throw error;
  }
};

// 4. Xóa sản phẩm khỏi giỏ hàng
export const removeFromCart = async (userId: number, productId: number) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("User is not authenticated.");
    }

    const response = await axiosJWT.delete(`${API_BASE_URL}/cart/remove`, {
      data: { userId, productId },
      headers: {
        Authorization: `Bearer ${token}`, // Xác thực bằng token
      },
    });

    console.log("Product removed from cart", response.data);
    return response.data;
  } catch (error) {
    console.error("Error removing product from cart", error);
    throw error;
  }
};

// 5. Xóa tất cả sản phẩm khỏi giỏ hàng
export const clearCart = async (userId: number) => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      throw new Error("User is not authenticated.");
    }

    const response = await axiosJWT.delete(`${API_BASE_URL}/cart/clear`, {
      data: { userId },
      headers: {
        Authorization: `Bearer ${token}`, // Xác thực bằng token
      },
    });

    console.log("Cart cleared", response.data);
    return response.data;
  } catch (error) {
    console.error("Error clearing cart", error);
    throw error;
  }
};
