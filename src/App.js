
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
//import Testimonials from "./Testimonials/Testimonials";
import FAQ from "./FAQ/FAQ";
import Contact from "./Contact/Contact";
import ScrollToTop from "./ScrolltoTop";
import Chatbot from "./Chatbot/Chatbot";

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
        {/* <Route path="/testimonials" element={<Testimonials />} /> */}
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />

          <Chatbot />

    </>
  );
}

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <ScrollToTop />
        <AnimatedRoutes />
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;