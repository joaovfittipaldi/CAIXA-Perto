import { useNavigate } from "react-router-dom";
import { trilhasData } from "../data/trilhasData";


export default function Trilhas() {
const navigate = useNavigate();


return (
<div style={{ padding: 24 }}>
<h1>Trilhas</h1>
{trilhasData.map((t) => (
<div key={t.id} style={{ border: "1px solid #ccc", padding: 16, marginBottom: 12 }}>
<h3>{t.titulo}</h3>
<button onClick={() => navigate(`/trilha/${t.id}`)}>Iniciar</button>
</div>
))}
<button onClick={() => navigate("/")}>Voltar</button>
</div>
);
}