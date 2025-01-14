import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "../../hooks/useAuth";
import { login } from "../../redux/slice/authSlice";
import { getUserRole } from "../../api/userApi";
import { useTranslation } from "react-i18next";
import { LoginInputs } from "../../types/login";
import MeubelHouse from "../../assets/png/MeubelHouse_Logo.png";
import { toast } from "react-toastify";
import { useLink } from "../../hooks/useLink";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginValidationSchema } from "../../utils/validationSchemas";

const LoginForm: React.FC = () => {
  const { t } = useTranslation();
  const { navigate } = useLink();

  const { loading, dispatch } = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInputs>({
    resolver: yupResolver(loginValidationSchema),
  });

  const onSubmit = async (data: LoginInputs) => {
    try {
      const response = await dispatch(login(data)).unwrap();

      const role = await getUserRole(response.id, response.accessToken);

      toast.success(t("login_success"));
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
    <>
      <div className="flex min-h-full flex-col justify-center  lg:px-8">
        <div className="sm:mx-auto sm:w-full sm:max-w-sm mt-16">
          <img
            className="mx-auto h-10 w-auto"
            src={MeubelHouse}
            alt="Company Logo"
          />
          <h2 className="mt-10 text-center text-2xl font-bold text-gray-900">
            {t("login")}
          </h2>
        </div>

        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          {/* {error && <div className="text-sm text-red-500 mb-4">{error}</div>} */}

          <form className="space-y-6 mb-16" onSubmit={handleSubmit(onSubmit)}>
            <div>
              <label
                htmlFor="username"
                className="block text-sm font-medium text-gray-900"
              >
                {t("username")}
              </label>
              <input
                {...register("username")}
                type="text"
                className={`mt-2 block w-full rounded-md px-3 py-1.5 border ${
                  errors.username
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-indigo-600"
                }`}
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
                {...register("password")}
                type="password"
                className={`mt-2 block w-full rounded-md px-3 py-1.5 border ${
                  errors.password
                    ? "border-red-500 focus:border-red-500"
                    : "border-gray-300 focus:border-indigo-600"
                }`}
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
              className="w-full rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white hover:bg-white hover:text-[#B88E2F] hover:border-[#B88E2F] hover:border-2 duration-300"
            >
              {loading ? `${t("signIn")}...` : t("signIn")}{" "}
            </button>
          </form>
        </div>
      </div>
    </>
  );
};

export default LoginForm;
