
import React, { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";

import AOS from "aos";
import "aos/dist/aos.css";

import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import Home from "./Home/Home";
import About from "./About/About";
import Products from "./Product/Product";
import Gallery from "./Gallery/Gallery";
import { CartProvider } from "./Cart/CartContext";
import Cart from "./Cart/Cart";
function AnimatedRoutes() {
  const location = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 900,
      once: true,
      offset: 100,
      easing: "ease-out-cubic",
      mirror: false,
    });
  }, []);

  useEffect(() => {
    AOS.refreshHard();
  }, [location.pathname]);

  return (
    <>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/cart" element={<Cart />} />

      </Routes>

      <Footer />
    </>
  );
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;