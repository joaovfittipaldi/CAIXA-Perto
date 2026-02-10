import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";
import { trilhasData } from "../data/trilhasData";

export default function Home() {
  const navigate = useNavigate();
  const { nivel, xp, moedas, ultimaTrilha, missoesConcluidas } = useUser();

  const progressoNivel = xp % 100;

  const trilhaAtual = trilhasData.find((t) => t.id === Number(ultimaTrilha));

  let progressoTrilha = null;
  if (trilhaAtual) {
    const total = trilhaAtual.missoes.length;
    const concluidas = trilhaAtual.missoes.filter((m) =>
      missoesConcluidas.includes(m.id)
    ).length;
    progressoTrilha = `${concluidas}/${total}`;
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Caixa+Perto</h1>

      <div
        style={{
          border: "1px solid #ccc",
          padding: 20,
          marginBottom: 20,
          borderRadius: 8,
        }}
      >
        <h2>Nível {nivel}</h2>

        <div
          style={{
            height: 20,
            background: "#eee",
            borderRadius: 10,
            overflow: "hidden",
            marginBottom: 10,
          }}
        >
          <div
            style={{
              width: `${progressoNivel}%`,
              background: "#4caf50",
              height: "100%",
            }}
          />
        </div>

        <p>{xp} XP</p>
        <p>Pontos disponíveis: {moedas}</p>
      </div>

      {trilhaAtual && (
        <div
          style={{
            border: "1px solid #1976d2",
            padding: 20,
            marginBottom: 20,
            borderRadius: 8,
          }}
        >
          <h3>Trilha em andamento</h3>
          <p>{trilhaAtual.titulo}</p>
          <p>Progresso: {progressoTrilha}</p>

          <button onClick={() => navigate(`/trilha/${trilhaAtual.id}`)}>
            Continuar trilha
          </button>
        </div>
      )}

      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <button onClick={() => navigate("/trilhas")}>Trilhas</button>
        <button onClick={() => navigate("/recompensas")}>Recompensas</button>
        <button onClick={() => navigate("/perfil")}>Perfil</button>
      </div>
    </div>
  );
}
