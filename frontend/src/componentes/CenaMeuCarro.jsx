import { numero } from '../formatos.js';
import { Carro } from './Carros.jsx';

function Arvore({ x, y, escala }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${escala})`}>
      <rect x="-3" y="-26" width="6" height="28" rx="3" fill="#1E5447" />
      <circle cx="0" cy="-44" r="26" fill="#2F7F6B" />
      <circle cx="14" cy="-34" r="16" fill="#3C927C" />
    </g>
  );
}

// Placa da estrada: o próximo cuidado e o km em que ele vence
function Placa({ x, y, destaque }) {
  return (
    <g transform={`translate(${x} ${y})`} textAnchor="middle" fontFamily="Outfit, sans-serif" fill="#0F1E2E">
      <rect x="48" y="58" width="8" height="78" rx="4" fill="#35505F" />
      <rect width="104" height="64" rx="18" fill="#F6FAF8" stroke="#0F1E2E" strokeWidth="4" />
      <text x="52" y="28" fontSize="18" fontWeight="600">{destaque.nome}</text>
      <text x="52" y="49" fontSize="16">{numero(destaque.kmDaProximaVez)}</text>
    </g>
  );
}

function Estrada({ y, largura, altura }) {
  return (
    <>
      <rect y={y} width={largura} height={altura} fill="#0F1E2E" />
      <path d={`M0 ${y + altura * 0.6}H${largura}`} stroke="#E3B95F" strokeWidth="5" strokeLinecap="round" strokeDasharray="34 28" />
    </>
  );
}

// São dois desenhos, um para cada formato de tela. O CSS mostra só um.
// Sem cuidados cadastrados, "destaque" vem null, e a estrada fica sem a placa e o marco de km.
export function CenaMeuCarro({ carro }) {
  const { destaque, carroceria } = carro;

  return (
    <>
      <svg aria-hidden="true" className="cena so-web" viewBox="0 0 1168 490" preserveAspectRatio="xMaxYMax slice">
        <circle cx="940" cy="112" r="50" fill="#F6DD9E" />
        <path d="M0 357C199 282 385 302 561 350S934 247 1168 317V490H0z" fill="#9FD0BB" />
        <path d="M0 402C257 340 479 378 701 388S1040 350 1168 378V490H0z" fill="#74B79E" />
        <Arvore x={330} y={416} escala={0.9} />
        <Arvore x={560} y={416} escala={1.15} />
        <Arvore x={640} y={416} escala={0.8} />
        {destaque && (
          <>
            <path d="M20 416V386a14 14 0 0 1 14-14h62a14 14 0 0 1 14 14V416z" fill="#F6FAF8" />
            <text x="65" y="400" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="17" fontWeight="600" fill="#0F1E2E">
              {numero(destaque.kmDaUltimaVez)}
            </text>
          </>
        )}
        <Estrada y={412} largura={1168} altura={78} />
        {destaque && <Placa x={1038} y={284} destaque={destaque} />}
        <g className="carro">
          <g transform="translate(752 323.6) scale(1.2)"><Carro carroceria={carroceria} /></g>
        </g>
      </svg>

      <svg aria-hidden="true" className="cena so-celular" viewBox="0 0 390 494" preserveAspectRatio="xMaxYMax slice">
        <circle cx="206" cy="314" r="24" fill="#F6DD9E" />
        <path d="M0 375C66 300 129 320 187 368S312 265 390 335V494H0z" fill="#9FD0BB" />
        <path d="M0 420C86 358 160 396 234 406S347 368 390 396V494H0z" fill="#74B79E" />
        <Arvore x={34} y={434} escala={0.85} />
        <Estrada y={430} largura={390} altura={64} />
        {destaque && <Placa x={276} y={302} destaque={destaque} />}
        <g className="carro">
          <g transform="translate(74 365.96) scale(0.92)"><Carro carroceria={carroceria} /></g>
        </g>
      </svg>
    </>
  );
}
