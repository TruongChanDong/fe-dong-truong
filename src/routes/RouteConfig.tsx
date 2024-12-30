import { RouteObject } from "react-router-dom";
import Home from "../pages/Home";
import LoginForm from "../components/LoginForm";
import Product from "../pages/Product";
import ProductDetail from "../pages/ProductDetail";
import Cart from "../pages/Cart";
import DashBoard from "../components/admin/Dashboard";
import NotFound from "../pages/NotFound";
import PrivateRoute from "../routes/PrivateRoute";
import Checkout from "../components/Checkout";

const routes: RouteObject[] = [
  { path: "/", element: <Home /> },
  { path: "/login", element: <LoginForm /> },
  { path: "/product", element: <Product /> },
  { path: "/checkout", element: <Checkout /> },
  { path: "/product/:id", element: <ProductDetail /> },
  { path: "/cart", element: <Cart /> },
  { path: "/404", element: <NotFound /> },
  {
    path: "/admin",
    element: (
      <PrivateRoute>
        <DashBoard />
      </PrivateRoute>
    ),
  },
  { path: "*", element: <NotFound /> },
];

export default routes;
