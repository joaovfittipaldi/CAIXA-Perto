import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { trilhasData } from "../data/trilhasData";
import { useUser } from "../context/UserContext";

export default function TrilhaDetalhe() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    missoesConcluidas,
    concluirMissao,
    ultimaTrilha,
    setUltimaTrilha,
  } = useUser();

  const trilha = trilhasData.find((t) => t.id === parseInt(id));

  // Atualiza a última trilha visitada para a Home saber onde o usuário parou
  useEffect(() => {
    if (trilha && ultimaTrilha !== id) {
      setUltimaTrilha(id);
    }
  }, [id, trilha, ultimaTrilha, setUltimaTrilha]);

  if (!trilha) return <h2 style={{ padding: 20 }}>Trilha não encontrada</h2>;

  // Cálculo de progresso baseado na chave única "trilhaId-missaoId"
  const totalMissoes = trilha.missoes.length;
  const missoesFeitas = trilha.missoes.filter((m) =>
    missoesConcluidas.includes(`${trilha.id}-${m.id}`)
  ).length;

  const progresso = Math.round((missoesFeitas / totalMissoes) * 100);

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <button onClick={() => navigate("/trilhas")} style={{ marginBottom: 20 }}>
        ← Voltar para Trilhas
      </button>

      <header style={{ marginBottom: 30 }}>
        <h1>{trilha.titulo}</h1>
        <p style={{ color: "#666", fontSize: "1.1rem" }}>{trilha.descricao}</p>
      </header>

      {/* Seção de Vídeo/Conteúdo */}
      <div style={{ 
        width: "100%", 
        backgroundColor: "#000", 
        borderRadius: 12, 
        aspectRatio: "16/9", 
        display: "flex", 
        flexDirection: "column",
        alignItems: "center", 
        justifyContent: "center", 
        color: "#fff",
        marginBottom: 30,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
      }}>
        <span style={{ fontSize: "3rem" }}>▶️</span>
        <p>Assistir aula: {trilha.titulo}</p>
        <small style={{ color: "#aaa" }}>(Simulação de player de vídeo)</small>
      </div>

      {/* Barra de Progresso da Trilha */}
      <div style={{ marginBottom: 30 }}>
        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
          <span>Seu progresso nesta trilha:</span>
          <strong>{progresso}%</strong>
        </div>
        <div style={{ height: 12, background: "#eee", borderRadius: 6, overflow: "hidden" }}>
          <div style={{ 
            width: `${progresso}%`, 
            background: "#4caf50", 
            height: "100%", 
            transition: "width 0.3s ease" 
          }} />
        </div>
      </div>

      <h3>Missões Práticas</h3>
      {trilha.missoes.map((missao) => {
        const chaveUnica = `${trilha.id}-${missao.id}`;
        const concluida = missoesConcluidas.includes(chaveUnica);

        return (
          <div
            key={missao.id}
            style={{
              marginBottom: 15,
              border: "1px solid #ddd",
              padding: 20,
              borderRadius: 10,
              backgroundColor: concluida ? "#f9f9f9" : "#fff",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <div style={{ flex: 1, marginRight: 20 }}>
              <h4 style={{ margin: "0 0 5px 0", color: concluida ? "#888" : "#333" }}>
                {missao.titulo}
              </h4>
              <p style={{ margin: 0, fontSize: "0.9rem", color: "#666" }}>{missao.descricao}</p>
            </div>

            <button
              disabled={concluida}
              onClick={() => concluirMissao(trilha.id, missao.id)}
              style={{
                backgroundColor: concluida ? "#e0e0e0" : "#005ca9",
                color: concluida ? "#888" : "#fff",
                border: "none",
                padding: "10px 15px",
                borderRadius: 5,
                cursor: concluida ? "default" : "pointer"
              }}
            >
              {concluida ? "Concluída ✓" : "Concluir (+50 pts)"}
            </button>
          </div>
        );
      })}
    </div>
  );
}