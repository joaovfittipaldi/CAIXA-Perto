import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

const recompensasMock = [
  { id: 1, nome: "Desconto Mercado R$10", custo: 200 },
  { id: 2, nome: "Cashback Farmácia R$5", custo: 120 },
  { id: 3, nome: "Recarga Celular R$15", custo: 300 },
];

export default function Recompensas() {
  const navigate = useNavigate();
  const { pontos } = useUser();

  return (
    <div style={{ padding: 24 }}>
      <h1>Recompensas</h1>
      <p>Seus pontos: {pontos}</p>

      {recompensasMock.map((r) => (
        <div
          key={r.id}
          style={{ border: "1px solid #ccc", padding: 16, marginBottom: 12 }}
        >
          <h3>{r.nome}</h3>
          <p>Custo: {r.custo} pontos</p>
          <button disabled={pontos < r.custo}>
            Resgatar
          </button>
        </div>
      ))}

      <button onClick={() => navigate("/")}>Voltar</button>
    </div>
  );
}