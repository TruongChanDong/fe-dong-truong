import { BrowserRouter as Router, useRoutes } from "react-router-dom";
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
      <ScrollToTop />
      <ToastContainer position="top-right" autoClose={2000} />
      <Header />
      <AppRoutes />
      <Footer />
    </Router>
  );
}

export default App;
