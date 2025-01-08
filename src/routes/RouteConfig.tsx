import { RouteObject } from "react-router-dom";
import Home from "../pages/home/index";
import LoginForm from "../components/login-form";
import Product from "../pages/product/index";
import ProductDetail from "../pages/product-details/index";
// import DashBoard from "../components/admin/Dashboard";
import NotFound from "../pages/not-found/index";
import PrivateRoute from "../routes/PrivateRoute";
import React from "react";
import CheckOut from "../pages/checkout";
import Contact from "../pages/contact";
import Dashboard from "../pages/admin";
import Cart from "../pages/cart";

const routes: RouteObject[] = [
  { path: "/", element: <Home /> },
  { path: "/login", element: <LoginForm /> },
  { path: "/product", element: <Product /> },
  { path: "/checkout", element: <CheckOut /> },
  { path: "/contact", element: <Contact /> },
  { path: "/product/:id", element: <ProductDetail /> },
  { path: "/cart", element: <Cart /> },
  { path: "/404", element: <NotFound /> },
  {
    path: "/admin",
    element: (
      <PrivateRoute>
        <Dashboard />
      </PrivateRoute>
    ),
    children: [
      { path: "", element: "Welcome to admin dashboard" },
      { path: "users", element: "User Management" },
      { path: "products", element: "Product Management" },
      { path: "analytics", element: "Analytics Management" },
    ],
  },
  { path: "*", element: <NotFound /> },
];

export default routes;
