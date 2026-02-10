import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { UserProvider, useUser } from "./context/UserContext";

// Componentes das páginas
import Home from "./components/Home";
import Trilhas from "./components/Trilhas";
import TrilhaDetalhe from "./components/TrilhaDetalhe";
import Recompensas from "./components/Recompensas";
import Perfil from "./components/Perfil";

// Componente Interno para exibir o feedback de gamificação
function NotificacaoFlutuante() {
  const { notificacao } = useUser();

  if (!notificacao) return null;

  return (
    <div style={{
      position: "fixed",
      top: "20px",
      left: "50%",
      transform: "translateX(-50%)",
      backgroundColor: "#333",
      color: "#fff",
      padding: "12px 24px",
      borderRadius: "50px",
      boxShadow: "0 4px 15px rgba(0,0,0,0.3)",
      zIndex: 9999,
      fontWeight: "bold",
      fontSize: "0.9rem",
      textAlign: "center",
      border: "2px solid #f39200", // Detalhe em laranja Caixa
      pointerEvents: "none"
    }}>
      {notificacao}
    </div>
  );
}

export default function App() {
  return (
    <UserProvider>
      {/* A notificação fica fora do BrowserRouter para estar disponível globalmente */}
      <NotificacaoFlutuante />
      
      <BrowserRouter>
        <div style={{ minHeight: "100vh", backgroundColor: "#fff" }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/trilhas" element={<Trilhas />} />
            <Route path="/trilha/:id" element={<TrilhaDetalhe />} />
            <Route path="/recompensas" element={<Recompensas />} />
            <Route path="/perfil" element={<Perfil />} />
          </Routes>
        </div>
      </BrowserRouter>
    </UserProvider>
  );
}