import { useNavigate } from "react-router-dom";
import { useAuth } from "./custom/useAuth";

export const useLink = () => {
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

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
  };
};
