import React, { createContext, useContext, useState, useEffect } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  // --- Estados com Lazy Initialization (Anti-F5) ---
  const [xp, setXp] = useState(() => {
    const data = JSON.parse(localStorage.getItem("userData"));
    return data?.xp || 0;
  });

  const [pontos, setPontos] = useState(() => {
    const data = JSON.parse(localStorage.getItem("userData"));
    return data?.pontos || 0;
  });

  const [missoesConcluidas, setMissoesConcluidas] = useState(() => {
    const data = JSON.parse(localStorage.getItem("userData"));
    return data?.missoesConcluidas || [];
  });

  const [ultimaTrilha, setUltimaTrilha] = useState(() => {
    const data = JSON.parse(localStorage.getItem("userData"));
    return data?.ultimaTrilha || null;
  });

  const [recompensasResgatadas, setRecompensasResgatadas] = useState(() => {
    const data = JSON.parse(localStorage.getItem("userData"));
    return data?.recompensasResgatadas || [];
  });

  const [notificacao, setNotificacao] = useState(null);

  // --- Persistência automática ---
  useEffect(() => {
    localStorage.setItem(
      "userData",
      JSON.stringify({ xp, pontos, missoesConcluidas, ultimaTrilha, recompensasResgatadas })
    );
  }, [xp, pontos, missoesConcluidas, ultimaTrilha, recompensasResgatadas]);

  // --- Funções Auxiliares ---
  function mostrarAviso(mensagem) {
    setNotificacao(mensagem);
    setTimeout(() => setNotificacao(null), 3000);
  }

  function concluirMissao(trilhaId, missaoId, recompensaXp = 30, recompensaPontos = 50) {
    const chaveMissao = `${trilhaId}-${missaoId}`;
    if (missoesConcluidas.includes(chaveMissao)) return;

    const nivelAtual = Math.floor(xp / 100) + 1;
    const novoNivel = Math.floor((xp + recompensaXp) / 100) + 1;

    if (novoNivel > nivelAtual) {
      mostrarAviso(`🎊 PARABÉNS! Você subiu para o Nível ${novoNivel}!`);
    } else {
      mostrarAviso(`+${recompensaPontos} pontos e +${recompensaXp} XP ganhos!`);
    }

    setMissoesConcluidas((prev) => [...prev, chaveMissao]);
    setXp((prev) => prev + recompensaXp);
    setPontos((prev) => prev + recompensaPontos);
  }

  function gastarPontos(recompensa) {
    if (pontos >= recompensa.custo) {
      setPontos((prev) => prev - recompensa.custo);
      setRecompensasResgatadas((prev) => [
        ...prev,
        { ...recompensa, dataResgate: new Date().toLocaleDateString("pt-BR") },
      ]);
      mostrarAviso(`Resgate de "${recompensa.nome}" realizado!`);
      return true;
    }
    return false;
  }

  function resetarUsuario() {
    setXp(0);
    setPontos(0);
    setMissoesConcluidas([]);
    setUltimaTrilha(null);
    setRecompensasResgatadas([]);
    localStorage.removeItem("userData");
    mostrarAviso("Progresso resetado.");
  }

  const nivel = Math.floor(xp / 100) + 1;

  return (
    <UserContext.Provider
      value={{
        xp,
        pontos,
        nivel,
        missoesConcluidas,
        concluirMissao,
        gastarPontos,
        resetarUsuario,
        ultimaTrilha,
        setUltimaTrilha,
        recompensasResgatadas,
        notificacao,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  return useContext(UserContext);
}