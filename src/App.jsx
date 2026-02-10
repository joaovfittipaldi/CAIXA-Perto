import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider } from "./context/UserContext";

import Home from "./components/Home";
import Trilhas from "./components/Trilhas";
import TrilhaDetalhe from "./components/TrilhaDetalhe";
import Recompensas from "./components/Recompensas";
import Perfil from "./components/Perfil";

export default function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/trilhas" element={<Trilhas />} />
          <Route path="/trilha/:id" element={<TrilhaDetalhe />} />
          <Route path="/recompensas" element={<Recompensas />} />
          <Route path="/perfil" element={<Perfil />} />
        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}
