
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home/Home";
import About from "./About/About";
//import Products from "./Products/Products";

import Header from "./Header/Header";

// Add this only after creating your Footer component:
// import Footer from "./Footer/Footer";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        {/* <Route path="/products" element={<Products />} /> */}
      </Routes>

      {/* Add <Footer /> after creating the Footer component */}
    </BrowserRouter>
  );
}

export default App;
