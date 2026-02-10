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

  if (!trilha) return <h2>Trilha não encontrada</h2>;

  const totalMissoes = trilha.missoes.length;
  const missoesFeitas = trilha.missoes.filter((m) =>
    missoesConcluidas.includes(m.id)
  ).length;

  const progresso = Math.round((missoesFeitas / totalMissoes) * 100);

  // Quando o usuário conclui a missão
  function concluir(missaoId) {
    concluirMissao(missaoId);
    setUltimaTrilha(id); // garante que a trilha atual seja a última usada
  }

 
  if (ultimaTrilha !== id) setUltimaTrilha(id);

  return (
    <div style={{ padding: 20 }}>
      <button onClick={() => navigate(-1)}>Voltar</button>

      <h1>{trilha.titulo}</h1>
      <p>{trilha.descricao}</p>

      {/* Barra de progresso */}
      <div
        style={{
          height: 20,
          background: "#eee",
          borderRadius: 10,
          overflow: "hidden",
          marginBottom: 20,
          marginTop: 10,
        }}
      >
        <div
          style={{
            width: `${progresso}%`,
            background: "#4caf50",
            height: "100%",
          }}
        />
      </div>

      <p>
        Progresso: {missoesFeitas}/{totalMissoes}
      </p>

      {trilha.missoes.map((missao) => {
        const concluida = missoesConcluidas.includes(missao.id);

        return (
          <div
            key={missao.id}
            style={{
              marginBottom: 20,
              border: "1px solid #ccc",
              padding: 15,
              borderRadius: 10,
            }}
          >
            <h3>{missao.titulo}</h3>
            <p>{missao.descricao}</p>

            <button
              disabled={concluida}
              onClick={() => concluir(missao.id)}
            >
              {concluida ? "Concluída" : "Concluir missão"}
            </button>
          </div>
        );
      })}
    </div>
  );
}
