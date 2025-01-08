import { BrowserRouter as Router, useRoutes } from "react-router-dom";
import routes from "./routes/RouteConfig";
import Footer from "./components/footer";
import React from "react";
import { ToastContainer } from "react-toastify";

function AppRoutes() {
  return useRoutes(routes);
}

function App() {
  return (
    <Router>
      <ToastContainer position="top-right" autoClose={3000} />
      <AppRoutes />
      <Footer />
    </Router>
  );
}

export default App;
