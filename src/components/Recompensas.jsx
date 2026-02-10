import React from "react";
import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

const recompensasMock = [
  { id: 1, nome: "Desconto Mercado R$10", custo: 200, detalhe: "Válido em redes parceiras" },
  { id: 2, nome: "Cashback Farmácia R$5", custo: 120, detalhe: "Saldo direto no app" },
  { id: 3, nome: "Recarga Celular R$15", custo: 300, detalhe: "Todas as operadoras" },
  { id: 4, nome: "Vale-Gás R$20", custo: 500, detalhe: "Desconto no botijão" },
];

export default function Recompensas() {
  const navigate = useNavigate();
  const { pontos, gastarPontos } = useUser();

  const handleResgate = (recompensa) => {
    if (window.confirm(`Trocar ${recompensa.custo} pontos por ${recompensa.nome}?`)) {
      if (!gastarPontos(recompensa)) {
        alert("Pontos insuficientes!");
      }
    }
  };

  return (
    <div style={{ padding: 24, maxWidth: 600, margin: "0 auto" }}>
      <header style={{ textAlign: "center", marginBottom: 30 }}>
        <h1>Loja</h1>
        <div style={{ background: "#005ca9", color: "#fff", display: "inline-block", padding: "10px 20px", borderRadius: 25, fontWeight: "bold" }}>
          🪙 {pontos} Pontos
        </div>
      </header>

      {recompensasMock.map((r) => (
        <div key={r.id} style={{ border: "1px solid #ddd", padding: 15, borderRadius: 12, marginBottom: 12, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h4 style={{ margin: 0 }}>{r.nome}</h4>
            <small>{r.custo} pontos</small>
          </div>
          <button 
            onClick={() => handleResgate(r)}
            disabled={pontos < r.custo}
            style={{ padding: "8px 16px", borderRadius: 8, border: "none", backgroundColor: pontos >= r.custo ? "#4caf50" : "#ccc", color: "#fff", cursor: "pointer" }}
          >
            Resgatar
          </button>
        </div>
      ))}
      <button onClick={() => navigate("/")} style={{ width: "100%", padding: 12, marginTop: 10 }}>Voltar</button>
    </div>
  );
}