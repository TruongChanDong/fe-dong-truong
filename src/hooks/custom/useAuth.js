import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;
export const useAuth = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const user = useSelector((state) => state.auth.user);
    const token = useSelector((state) => state.auth.token);
    const error = useSelector((state) => state.auth.error);
    const loading = useSelector((state) => state.auth.loading);
    const isLoggedIn = !!token;
    return {
        dispatch,
        user,
        loading,
        navigate,
        error,
        token,
        isLoggedIn,
    };
};
