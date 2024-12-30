import axios from "axios";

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

export const loginUser = async (credentials: {
  username: string;
  password: string;
}): Promise<LoginResponse> => {
  try {
    const response = await axios.post<LoginResponse>(
      "https://dummyjson.com/auth/login",
      credentials
    );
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
    const response = await axios.get(`https://dummyjson.com/users/${userId}`, {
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
