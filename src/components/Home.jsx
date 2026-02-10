import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { trilhasData } from "../data/trilhasData";

export default function Home() {
  const navigate = useNavigate();
  // Alterado: agora pegamos 'pontos' em vez de 'moedas'
  const { nivel, xp, pontos, ultimaTrilha, missoesConcluidas } = useUser();

  const progressoNivel = xp % 100;

  // Encontra a trilha que o usuário estava fazendo
  const trilhaAtual = trilhasData.find((t) => t.id === Number(ultimaTrilha));

  let progressoTexto = "0/0";
  let porcentagemTrilha = 0;

  if (trilhaAtual) {
    const total = trilhaAtual.missoes.length;
    // CORREÇÃO: Usando a chave única trilhaId-missaoId para contar o progresso
    const concluidas = trilhaAtual.missoes.filter((m) =>
      missoesConcluidas.includes(`${trilhaAtual.id}-${m.id}`)
    ).length;
    
    progressoTexto = `${concluidas}/${total}`;
    porcentagemTrilha = (concluidas / total) * 100;
  }

  return (
    <div style={{ padding: 24, maxWidth: 600, margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1 style={{ color: "#005ca9" }}>Caixa+Perto</h1>

      {/* Card de Perfil e XP */}
      <div
        style={{
          border: "1px solid #ccc",
          padding: 20,
          marginBottom: 20,
          borderRadius: 12,
          backgroundColor: "#f8f9fa"
        }}
      >
        <h2 style={{ margin: "0 0 10px 0" }}>Nível {nivel}</h2>

        {/* Barra de Progresso de Nível */}
        <div
          style={{
            height: 12,
            background: "#eee",
            borderRadius: 6,
            overflow: "hidden",
            marginBottom: 10,
          }}
        >
          <div
            style={{
              width: `${progressoNivel}%`,
              background: "#f39200", // Laranja da Caixa
              height: "100%",
              transition: "width 0.5s ease"
            }}
          />
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: "bold" }}>
          <span>{xp} XP</span>
          {/* CORREÇÃO: Agora exibe a variável 'pontos' corretamente */}
          <span style={{ color: "#005ca9" }}>🪙 {pontos} pontos</span>
        </div>
      </div>

      {/* Card de Trilha em Andamento */}
      {trilhaAtual && (
        <div
          style={{
            border: "2px solid #005ca9",
            padding: 20,
            marginBottom: 20,
            borderRadius: 12,
            backgroundColor: "#fff"
          }}
        >
          <h3 style={{ marginTop: 0, color: "#005ca9" }}>Continuar de onde parou</h3>
          <p style={{ fontWeight: "bold", marginBottom: 5 }}>{trilhaAtual.titulo}</p>
          
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.9rem", marginBottom: 5 }}>
            <span>Progresso</span>
            <span>{progressoTexto}</span>
          </div>

          {/* Barra de Progresso da Trilha na Home */}
          <div style={{ height: 8, background: "#eee", borderRadius: 4, overflow: "hidden", marginBottom: 15 }}>
            <div style={{ 
                width: `${porcentagemTrilha}%`, 
                background: "#4caf50", 
                height: "100%",
                transition: "width 0.3s ease"
            }} />
          </div>

          <button 
            onClick={() => navigate(`/trilha/${trilhaAtual.id}`)}
            style={{
                width: "100%",
                padding: "10px",
                backgroundColor: "#005ca9",
                color: "#white",
                border: "none",
                borderRadius: 8,
                cursor: "pointer",
                fontWeight: "bold",
                color: "white"
            }}
          >
            Ir para a missão
          </button>
        </div>
      )}

      {/* Menu Rápido */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
        <button style={btnStyle} onClick={() => navigate("/trilhas")}>Trilhas</button>
        <button style={btnStyle} onClick={() => navigate("/recompensas")}>Loja</button>
        <button style={btnStyle} onClick={() => navigate("/perfil")}>Perfil</button>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "15px 5px",
  borderRadius: 8,
  border: "1px solid #ddd",
  backgroundColor: "#fff",
  cursor: "pointer",
  fontWeight: "bold"
};