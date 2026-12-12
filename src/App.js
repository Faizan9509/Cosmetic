
import React, { useEffect } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
} from "react-router-dom";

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
import FAQ from "./FAQ/FAQ";
import Contact from "./Contact/Contact";
import ScrollToTop from "./ScrolltoTop";
import Chatbot from "./Chatbot/Chatbot";

// Admin Components
import Login from "./Admin/Login";
import Dashboard from "./Admin/Dashboard";
import AdminProducts from "./Admin/Prod";
import AddProduct from "./Admin/AddProduct";
import EditProduct from "./Admin/EditProduct";
import Enquiries from "./Admin/Enquiries";
import AdminLayout from "./Admin/AdminLayout";

function AnimatedRoutes() {
  const location = useLocation();

  // Check whether the current page is an admin page
  const isAdmin = location.pathname.startsWith("/admin");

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
      {/* Public Website Header */}
      {!isAdmin && <Header />}

      <Routes>
        {/* Public Website Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/contact" element={<Contact />} />

       
{/* Admin Routes */}
          <Route path="/admin/login" element={<Login />} />
          <Route path="/admin" element={<AdminLayout />}>
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="products/add" element={<AddProduct />} />
          <Route path="products/edit/:id" element={<EditProduct />} />
        <Route path="enquiries" element={<Enquiries />} />
    </Route>

      </Routes>

      {/* Public Website Footer */}
      {!isAdmin && <Footer />}

      {/* Hide Chatbot from Admin Pages */}
      {!isAdmin && <Chatbot />}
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
