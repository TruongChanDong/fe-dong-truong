import { useNavigate } from "react-router-dom";
import { useAuth } from "./useAuth";
import { useEffect } from "react";

export const useLink = () => {
  const navigate = useNavigate();
  const { isLoggedIn, token } = useAuth();

  const Login = () => {
    useEffect(() => {
      if (token) {
        navigate("/");
      }
    }, []);
  };

  const handleCheckout = () => {
    if (!isLoggedIn) {
      navigate("/Login");
      return;
    }

    navigate("/checkout");
  };

  return {
    navigate,
    handleCheckout,
    Login,
  };
};
