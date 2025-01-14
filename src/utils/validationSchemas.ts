import * as Yup from "yup";
import { t } from "i18next";

export const loginValidationSchema = Yup.object().shape({
  username: Yup.string()
    .required(t("username_required"))
    .min(3, t("username_min_length", { count: 3 })),
  // .max(20, t("username_max_length", { count: 20 })),
  password: Yup.string()
    .required(t("password_required"))
    .min(6, t("password_min_length", { count: 6 })),
  // .matches(
  //   /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/,
  //   t("password_strength")
  // ),
});

export const billingValidationSchema = Yup.object().shape({
  first_name: Yup.string().required(t("first_name_required")),
  last_name: Yup.string().required(t("last_name_required")),
  company_name: Yup.string(),
  country: Yup.string().required(t("country_required")),
  address: Yup.string().required(t("address_required")),
  city: Yup.string().required(t("city_required")),
  province: Yup.string().required(t("province_required")),
  zip_code: Yup.string()
    .required(t("zip_code_required"))
    .matches(/^[0-9]{5}$/, t("zip_code_invalid")),
  phone: Yup.string()
    .required(t("phone_required"))
    .matches(/^[0-9]+$/, t("phone_invalid")),
  email: Yup.string().required(t("email_required")).email(t("email_invalid")),
  additional_information: Yup.string(),
});
