import React from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Perfil() {
  const navigate = useNavigate();
  const { pontos, xp, nivel, recompensasResgatadas, resetarUsuario } = useUser();

  return (
    <div style={{ padding: 24, maxWidth: 600, margin: "0 auto", fontFamily: "sans-serif" }}>
      <button onClick={() => navigate("/")} style={{ background: "none", border: "none", color: "#005ca9", cursor: "pointer", fontWeight: "bold", marginBottom: 20 }}>
        ← Voltar
      </button>

      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <div style={{ fontSize: "50px", marginBottom: 10 }}>👤</div>
        <h2 style={{ margin: 0 }}>Meu Perfil</h2>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 15, marginBottom: 30 }}>
        <div style={statCard}>
          <small>Nível</small>
          <div style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#f39200" }}>{nivel}</div>
        </div>
        <div style={statCard}>
          <small>Pontos</small>
          <div style={{ fontSize: "1.5rem", fontWeight: "bold", color: "#005ca9" }}>{pontos}</div>
        </div>
      </div>

      <section style={{ marginBottom: 30 }}>
        <h3 style={{ borderBottom: "2px solid #eee", paddingBottom: 10 }}>🎁 Recompensas Resgatadas</h3>
        {recompensasResgatadas.length === 0 ? (
          <p style={{ textAlign: "center", color: "#999", marginTop: 20 }}>Nenhuma recompensa ainda.</p>
        ) : (
          recompensasResgatadas.map((item, idx) => (
            <div key={idx} style={{ padding: 12, background: "#f0f7ff", borderRadius: 8, marginBottom: 8, display: "flex", justifyContent: "space-between", fontSize: "0.9rem" }}>
              <strong>{item.nome}</strong>
              <span style={{ color: "#666" }}>{item.dataResgate}</span>
            </div>
          ))
        )}
      </section>

      <button
        onClick={() => window.confirm("Resetar tudo?") && resetarUsuario()}
        style={{ width: "100%", padding: 12, color: "red", background: "none", border: "1px solid red", borderRadius: 8, cursor: "pointer" }}
      >
        Limpar Dados do Protótipo
      </button>
    </div>
  );
}

const statCard = {
  background: "#fff",
  border: "1px solid #ddd",
  padding: 15,
  borderRadius: 12,
  textAlign: "center"
};