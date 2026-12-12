import { useEffect } from "react";

import { Routes, Route } from "react-router-dom";

import { useSelector } from "react-redux";

import Header from "./components/Header";

import Shop from "./pages/Shop";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Checkout from "./pages/Checkout";
import Confirmation from "./pages/Confirmation";
import Orders from "./pages/orders";

import ProtectedRoute from "./components/ProtectedRoute";

export default function App() {

  const dark = useSelector(
    (state) => state.preferences.darkMode
  );

  useEffect(() => {

    document.documentElement.dataset.theme =
      dark ? "dark" : "light";

  }, [dark]);

  return (

    <div className="app">

      <Header />

      <Routes>

        <Route path="/" element={<Shop />} />

        <Route
          path="/product/:id"
          element={<ProductDetails />}
        />

        <Route path="/cart" element={<Cart />} />

        <Route path="/login" element={<Login />} />

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>
              <Checkout />
            </ProtectedRoute>
          }
        />

        <Route
          path="/confirmation"
          element={
            <ProtectedRoute>
              <Confirmation />
            </ProtectedRoute>
          }
        />

        <Route path="/orders" element={<Orders />} />

      </Routes>

      <footer>
        ❄ IceCart — Everyday finds, made easy.
      </footer>

    </div>
  );
}