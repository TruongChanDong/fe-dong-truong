import {
  BrowserRouter as Router,
  useRoutes,
  useLocation,
} from "react-router-dom";
import Footer from "./components/footer/footer";
import React from "react";
import { ToastContainer } from "react-toastify";
import Header from "./components/headers/header";
import ScrollToTop from "./components/scroll";
import routes from "./routes/route-config";

function AppRoutes() {
  return useRoutes(routes);
}

function App() {
  return (
    <Router>
      <AppWithHeader />
    </Router>
  );
}

function AppWithHeader() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/Admin");

  return (
    <>
      <ScrollToTop />
      <ToastContainer position="top-right" autoClose={2000} />
      {!isAdminRoute && <Header />} {/* Conditionally render Header */}
      <AppRoutes />
      {!isAdminRoute && <Footer />}
    </>
  );
}

export default App;
