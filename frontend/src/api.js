// Usa o mesmo endereço da tela (localhost ou 127.0.0.1), senão o navegador não envia o cookie
const API = `http://${window.location.hostname}:5049`;

// Chama a API. Se ela recusar, lança um erro com a mensagem dela e o status (ex.: 401).
async function chamar(rota, opcoes) {
  let resposta;
  try {
    // "include" faz o navegador guardar e enviar o cookie do login
    resposta = await fetch(API + rota, { ...opcoes, credentials: 'include' });
  } catch {
    throw new Error('Não foi possível falar com o servidor. Tente de novo em instantes.');
  }

  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    const erro = new Error(corpo.erro ?? 'Algo deu errado. Tente de novo.');
    erro.status = resposta.status;
    throw erro;
  }
  return corpo;
}

const enviar = (rota, dados) => chamar(rota, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(dados),
});

export const criarConta = (dados) => enviar('/api/cadastro', dados);
export const entrar = (dados) => enviar('/api/login', dados);
export const cadastrarCarro = (dados) => enviar('/api/carros', dados);
export const buscarMeuCarro = () => chamar('/api/meu-carro');
export const sair = () => chamar('/api/logout', { method: 'POST' });
