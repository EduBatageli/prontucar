// Guarda o token no navegador, para o login continuar valendo depois de um F5.
const CHAVE = 'prontucar.token';

export const lerToken = () => localStorage.getItem(CHAVE);
export const salvarToken = (token) => localStorage.setItem(CHAVE, token);
export const apagarToken = () => localStorage.removeItem(CHAVE);
