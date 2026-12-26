import { lerToken } from './sessao.js';

const API = 'http://localhost:5049';

// Chama a API. Se ela recusar, lança um erro com a mensagem dela e o status (ex.: 401).
async function chamar(rota, opcoes) {
  let resposta;
  try {
    resposta = await fetch(API + rota, opcoes);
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

// Para rotas que exigem login: envia o token no cabeçalho
const buscar = (rota) => chamar(rota, {
  headers: { Authorization: `Bearer ${lerToken()}` },
});

export const criarConta = (dados) => enviar('/api/cadastro', dados);
export const entrar = (dados) => enviar('/api/login', dados);
export const buscarMeuCarro = () => buscar('/api/meu-carro');
