// Transforma os valores puros da API em texto: 84320 → "84.320", "2027-01-15" → "15/01"
const UM_ANO = 365 * 24 * 60 * 60 * 1000;

// Sem o horário, o JavaScript leria a data em UTC e poderia mostrar o dia anterior
const lerData = (texto) => new Date(`${texto}T00:00`);

export const numero = (valor) => valor.toLocaleString('pt-BR');
export const decimal = (valor, casas) =>
  valor.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
export const reais = (valor) => `R$ ${decimal(valor, 2)}`;

export const diaEMes = (texto) =>
  lerData(texto).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
export const dataCompleta = (texto) => lerData(texto).toLocaleDateString('pt-BR');

// "8 de abril" ou, se faltar mais de um ano, "março de 2028"
export function dataAproximada(texto) {
  const data = lerData(texto);
  return data - Date.now() > UM_ANO
    ? data.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' })
    : data.toLocaleDateString('pt-BR', { day: 'numeric', month: 'long' });
}

export function nomeDoMes(mes) {
  const nome = new Date(2000, mes - 1).toLocaleDateString('pt-BR', { month: 'long' });
  return nome[0].toUpperCase() + nome.slice(1);
}
