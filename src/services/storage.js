const KEY = "caixa_perto_user";

export function carregarUsuario() {
  const data = localStorage.getItem(KEY);
  if (!data) {
    return {
      xp: 0,
      moedas: 0,
      nivel: 1,
      missoesConcluidas: {},
      ultimaTrilha: null
    };
  }
  return JSON.parse(data);
}

export function salvarUsuario(usuario) {
  localStorage.setItem(KEY, JSON.stringify(usuario));
}

export function resetarUsuario() {
  localStorage.removeItem(KEY);
}
