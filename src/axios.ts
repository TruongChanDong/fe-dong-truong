import * as userApi from "./api/userApi";
import { jwtDecode, JwtPayload } from "jwt-decode";

export interface DecodedToken extends JwtPayload {
  id: string;
  email?: string;
  role?: string;
}

export interface DecodedResult {
  decoded: DecodedToken | null;
  storageData: string | null;
}

export const handleDecoded = (): DecodedResult => {
  const storageData = localStorage.getItem("access_token");
  let decoded: DecodedToken | null = null;

  if (storageData) {
    try {
      decoded = jwtDecode<DecodedToken>(storageData);
    } catch (error) {
      console.error("Error decoding token:", error);
    }
  }
  return { decoded, storageData };
};

userApi.axiosJWT.interceptors.request.use(
  async (config) => {
    const currentTime = new Date();
    const { decoded } = handleDecoded();

    if (decoded && decoded.exp && decoded.exp < currentTime.getTime() / 1000) {
      try {
        const data = await userApi.refreshToken();
        console.log("data", data);
        if (data?.access_token) {
          config.headers["token"] = `Bearer ${data.access_token}`;
        }
      } catch (error) {
        console.error("Error refreshing token:", error);
      }
    }
    return config;
  },
  function (error) {
    return Promise.reject(error);
  }
);
