import React, { createContext, useContext, useState, useEffect } from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  // Inicializa os estados carregando direto do localStorage
  // Se não existir nada, usa o valor padrão (0 ou [])
  const [xp, setXp] = useState(() => {
    const data = JSON.parse(localStorage.getItem("userData"));
    return data?.xp || 0;
  });

  const [moedas, setMoedas] = useState(() => {
    const data = JSON.parse(localStorage.getItem("userData"));
    return data?.moedas || 0;
  });

  const [missoesConcluidas, setMissoesConcluidas] = useState(() => {
    const data = JSON.parse(localStorage.getItem("userData"));
    return data?.missoesConcluidas || [];
  });

  const [ultimaTrilha, setUltimaTrilha] = useState(() => {
    const data = JSON.parse(localStorage.getItem("userData"));
    return data?.ultimaTrilha || null;
  });
  useEffect(() => {
    localStorage.setItem(
      "userData",
      JSON.stringify({ xp, moedas, missoesConcluidas, ultimaTrilha })
    );
  }, [xp, moedas, missoesConcluidas, ultimaTrilha]);

  function concluirMissao(id, recompensaXp = 10, recompensaMoedas = 5) {
    if (missoesConcluidas.includes(id)) return;

    setMissoesConcluidas((prev) => [...prev, id]);
    setXp((prev) => prev + recompensaXp);
    setMoedas((prev) => prev + recompensaMoedas);
  }

  function resetarUsuario() {
    setXp(0);
    setMoedas(0);
    setMissoesConcluidas([]);
    setUltimaTrilha(null);
    localStorage.removeItem("userData");
  }

  const nivel = Math.floor(xp / 100) + 1;

  return (
    <UserContext.Provider
      value={{
        xp,
        moedas,
        nivel,
        missoesConcluidas,
        concluirMissao,
        resetarUsuario,
        ultimaTrilha,
        setUltimaTrilha,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

// HOOK que estava faltando
export function useUser() {
  return useContext(UserContext);
}
