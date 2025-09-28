import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// 🧭 Componentes comunes (no se modifican)
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";

// 📄 Páginas (todas ahora desde /pages/)
import Home from "./pages/Home.jsx";
import Register from "./pages/Register.jsx";
import Login from "./pages/Login.jsx";
import Cart from "./pages/Cart.jsx";
import Pizza from "./pages/Pizza.jsx";
import Profile from "./pages/Profile.jsx";
import NotFound from "./pages/NotFound.jsx";

const App = () => {
  return (
    <BrowserRouter>
      <div>
        {/* 🔝 Navbar siempre visible */}
        <Navbar />

        {/* 📍 Rutas principales */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/pizza/p001" element={<Pizza />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/404" element={<NotFound />} />
          {/* Ruta comodín: redirige a 404 */}
          <Route path="*" element={<Navigate to="/404" replace />} />
        </Routes>

        {/* 🔚 Footer siempre visible */}
        <Footer />
      </div>
    </BrowserRouter>
  );
};

export default App;
