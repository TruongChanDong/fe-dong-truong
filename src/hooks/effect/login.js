import { useEffect } from "react";
import { useAuth } from "../custom/useAuth";
export const Login = () => {
    const { token, navigate } = useAuth();
    useEffect(() => {
        if (token) {
            navigate("/");
        }
    }, [token, navigate]);
};
