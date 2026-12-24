const API = 'http://localhost:5049';

// Envia os dados em JSON. Se a API recusar, lança um erro com a mensagem dela.
async function enviar(rota, dados) {
  let resposta;
  try {
    resposta = await fetch(API + rota, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dados),
    });
  } catch {
    throw new Error('Não foi possível falar com o servidor. Tente de novo em instantes.');
  }

  const corpo = await resposta.json().catch(() => ({}));
  if (!resposta.ok) {
    throw new Error(corpo.erro ?? 'Algo deu errado. Tente de novo.');
  }
  return corpo;
}

export const criarConta = (dados) => enviar('/api/cadastro', dados);
export const entrar = (dados) => enviar('/api/login', dados);
