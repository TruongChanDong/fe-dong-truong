import { RouteObject } from "react-router-dom";
import Home from "../pages/home/index";
import LoginForm from "../components/login-form/login-form";
import Product from "../pages/product/index";
import ProductDetail from "../pages/product-details/index";
import NotFound from "../pages/not-found/index";
import PrivateRoute from "./private-route";
import React from "react";
import CheckOut from "../pages/checkout";
import Contact from "../pages/contact";
import Cart from "../pages/cart";
import Favorite from "../pages/favorite";
import Admin from "../pages/admin";
import Dashboard from "../pages/dashboard";

const routes: RouteObject[] = [
  { path: "/", element: <Home /> },
  { path: "/login", element: <LoginForm /> },
  { path: "/product", element: <Product /> },
  { path: "/checkout", element: <CheckOut /> },
  { path: "/contact", element: <Contact /> },
  { path: "/product/:id", element: <ProductDetail /> },
  { path: "/cart", element: <Cart /> },
  { path: "/favorite", element: <Favorite /> },
  { path: "/404", element: <NotFound /> },
  {
    path: "/admin",
    element: (
      <PrivateRoute>
        <Admin />
      </PrivateRoute>
    ),
    children: [
      { path: "", element: <Dashboard /> },
      { path: "users", element: "User Management" },
      { path: "products", element: "Product Management" },
      { path: "analytics", element: "Analytics Management" },
    ],
  },
  { path: "*", element: <NotFound /> },
];

export default routes;
