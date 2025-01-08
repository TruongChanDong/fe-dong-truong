/* eslint-disable @typescript-eslint/no-unused-vars */
import React from "react";
import { Link } from "react-router-dom";
import cn from "../../../utils/cn";
import { useTranslation } from "react-i18next";
import { ButtonProps } from "../../../types/button";

const Button: React.FC<ButtonProps> = ({
  className,
  children,
  to,
  productId,
  onClick,
  ...props
}) => {
  const { t } = useTranslation();
  const baseClasses =
    "border text-center rounded font-poppins transition-all border-[1px] duration-300";
  const classes = cn(baseClasses, className);

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {t(`${children}`)}
      </Link>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...props}>
      {t(`${children}`)}
    </button>
  );
};

export default Button;
