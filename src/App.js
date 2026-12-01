import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./Home/Home";
import About from "./About/About";
import Products from "./Product/Product";
import Header from "./Header/Header";
import Footer from "./Footer/Footer";
import Gallery from "./Gallery/Gallery";


function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/products" element={<Products />} />
        <Route path="/gallery" element={<Gallery /> } />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;