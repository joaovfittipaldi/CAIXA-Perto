import { useNavigate } from "react-router-dom";
import { useUser } from "../context/UserContext";

export default function Perfil() {

  const navigate = useNavigate();

  const { pontos, xp, nivel, resetarUsuario } = useUser();

  return (
    <div style={{ padding: 24 }}>
      <h1>Perfil</h1>

      <p>Nível: {nivel}</p>
      <p>XP: {xp}</p>
      <p>Pontos: {pontos}</p>

      <button
        onClick={() => {
          if (window.confirm("Deseja resetar o usuário?")) {
            resetarUsuario();
          }
        }}
        style={{ marginTop: 20 }}
      >
        Resetar usuário
      </button>

      <br /><br />

      <button onClick={() => navigate("/")}>
        Voltar
      </button>
    </div>
  );
}