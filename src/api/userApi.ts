import axios from "axios";
import { API_BASE_URL } from "./apiConfig";

export const axiosJWT = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

interface LoginResponse {
  id: number;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: string;
  image: string;
  accessToken: string;
  token: string;
  role: string;
}

axiosJWT.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 Unauthorized errors
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        // Try to refresh the token
        const refreshToken = localStorage.getItem("refresh_token");
        if (!refreshToken) {
          throw new Error("No refresh token available");
        }

        const response = await axios.post(`${API_BASE_URL}/refresh`, {
          refreshToken,
        });
        const { accessToken } = response.data;

        // Update localStorage and axios headers
        localStorage.setItem("access_token", accessToken);
        axiosJWT.defaults.headers.common[
          "Authorization"
        ] = `Bearer ${accessToken}`;

        // Retry the original request
        return axiosJWT(originalRequest);
      } catch (refreshError) {
        // If refresh fails, clear auth state
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

export const refreshToken = async () => {
  try {
    const response = await axios.post(`${API_BASE_URL}/auth/refresh`, {
      token: localStorage.getItem("refresh_token"),
    });
    const { access_token } = response.data;

    localStorage.setItem("access_token", access_token);
    return { access_token };
  } catch (error) {
    console.error("Error refreshing token:", error);
    throw error;
  }
};

export const loginUser = async (credentials: {
  username: string;
  password: string;
}): Promise<LoginResponse> => {
  try {
    const response = await axios.post<LoginResponse>(
      `${API_BASE_URL}/auth/login`,
      credentials
    );
    const token = response.data.accessToken;
    console.log("TOken", token);
    localStorage.setItem("authToken", token);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(error.response?.data?.message || "Login failed");
    }
    throw new Error("An unexpected error occurred during login");
  }
};

export const getUserRole = async (
  userId: number,
  token: string
): Promise<string> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/users/${userId}`, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    return response.data.id <= 5 ? "admin" : "user";
  } catch (error) {
    console.error("Failed to get user role:", error);
    return "user";
  }
};

export default LoginResponse;
