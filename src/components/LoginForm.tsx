import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate, Link } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../hooks/useAuth";
import { login } from "../redux/slice/authSlice";
import { getUserRole } from "../api/userApi";
import { useTranslation } from "react-i18next";
import LanguageSwitcher from "./LanguageSwitcher";

interface LoginInputs {
  username: string;
  password: string;
}

const LoginForm: React.FC = () => {
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInputs>();

  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { loading, error, token } = useAppSelector((state) => state.auth);

  React.useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  const onSubmit = async (data: LoginInputs) => {
    try {
      const response = await dispatch(login(data)).unwrap();

      const role = await getUserRole(response.id, response.accessToken);

      console.log("role", role);

      if (role === "admin") {
        navigate("/Admin");
      } else {
        navigate("/");
      }
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
      <LanguageSwitcher />
      <div className="sm:mx-auto sm:w-full sm:max-w-sm">
        <img
          className="mx-auto h-10 w-auto"
          src="https://tailwindui.com/plus/img/logos/mark.svg?color=indigo&shade=600"
          alt="Your Company"
        />
        <h2 className="mt-10 text-center text-2xl font-bold text-gray-900">
          {t("login")}
        </h2>
      </div>

      <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
        {error && <div className="text-sm text-red-500 mb-4">{error}</div>}

        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
          <div>
            <label
              htmlFor="username"
              className="block text-sm font-medium text-gray-900"
            >
              {t("username")}
            </label>
            <input
              {...register("username", { required: "Username is required" })}
              type="text"
              className="mt-2 block w-full rounded-md px-3 py-1.5 border border-gray-300 focus:border-indigo-600"
            />
            {errors.username && (
              <span className="text-sm text-red-500">
                {errors.username.message}
              </span>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-900"
            >
              {t("password")}
            </label>
            <input
              {...register("password", { required: "Password is required" })}
              type="password"
              className="mt-2 block w-full rounded-md px-3 py-1.5 border border-gray-300 focus:border-indigo-600"
            />
            {errors.password && (
              <span className="text-sm text-red-500">
                {errors.password.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            {loading ? `${t("signIn")}...` : t("signIn")}{" "}
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          <Link to="/" className="text-indigo-600 hover:text-indigo-500">
            {t("backToHome")}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
