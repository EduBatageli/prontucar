// Desenho de cada ícone, em uma grade de 24 x 24. Os de cuidados usam o "tipo" que vem da API.
const DESENHOS = {
  ipva: <path d="M7 3.500h7l4 4v13H7zM14 3.500v4h4M10 12h5M10 16h5" />,
  oleo: <path d="M12 3.500c3.500 4.300 6 7.300 6 10.500a6 6 0 0 1-12 0c0-3.200 2.500-6.200 6-10.500z" />,
  filtro: <path d="M3 9h11a2.500 2.500 0 1 0-2.500-2.500M3 13h15a2.500 2.500 0 1 1-2.500 2.500M3 17h7" />,
  freio: (
    <>
      <circle cx="12" cy="12" r="5.500" />
      <path d="M5 5.500a9.500 9.500 0 0 0 0 13M19 5.500a9.500 9.500 0 0 1 0 13M12 9.500v3.500" />
    </>
  ),
  pneus: (
    <>
      <circle cx="12" cy="12" r="8.500" />
      <circle cx="12" cy="12" r="2.800" />
      <path d="M12 3.500v5.700M4 9.500l5.300 1.700M20 9.500l-5.300 1.700M7 19l3.300-4.700M17 19l-3.300-4.700" />
    </>
  ),
  seta: <path d="M6 9l6 6 6-6" />,
  certo: <path d="M5 12.500l4.500 4.500L19 7.500" />,
};

export function Icone({ nome, tamanho = 24, traco = 1.8, cor = '#0F1E2E' }) {
  return (
    <svg aria-hidden="true" className="icone" width={tamanho} height={tamanho} viewBox="0 0 24 24" fill="none" stroke={cor} strokeWidth={traco} strokeLinecap="round" strokeLinejoin="round">
      {DESENHOS[nome]}
    </svg>
  );
}
