import { dataAproximada, dataCompleta, diaEMes, numero, reais } from '../formatos.js';
import { Icone } from './Icone.jsx';

const VOLTA_DO_ANEL = 2 * Math.PI * 28; // comprimento do círculo de raio 28

function Anel({ percentual }) {
  return (
    <svg aria-hidden="true" className="anel" viewBox="0 0 64 64" fill="none" strokeWidth="7">
      <circle cx="32" cy="32" r="28" stroke="#D3E6DC" />
      <circle
        cx="32" cy="32" r="28" stroke="#2F7F6B" strokeLinecap="round"
        strokeDasharray={`${(VOLTA_DO_ANEL * percentual) / 100} ${VOLTA_DO_ANEL}`}
        transform="rotate(-90 32 32)"
      />
    </svg>
  );
}

function explicarPrazo({ valor, faltamKm, data }) {
  if (valor != null) return `${reais(valor)} até ${diaEMes(data)}`;
  if (faltamKm != null) return `lá por ${dataAproximada(data)}`;
  return `até ${dataCompleta(data)}`;
}

export function CartaoDeCuidado({ cuidado }) {
  const { tipo, nome, faltamKm, faltamDias, percentualDoAnel } = cuidado;
  const temAnel = percentualDoAnel != null;

  return (
    <li className={temAnel ? 'cuidado' : 'cuidado sem-anel'}>
      <div className="cuidado-icone">
        {temAnel && <Anel percentual={percentualDoAnel} />}
        <Icone nome={tipo} tamanho={temAnel ? 24 : 32} />
      </div>
      <div className="cuidado-texto">
        <div className="cuidado-nome">{nome}</div>
        <div className="cuidado-falta">
          {faltamKm != null ? `${numero(faltamKm)} km` : `${faltamDias} dias`}
        </div>
        <div className="cuidado-prazo">{explicarPrazo(cuidado)}</div>
      </div>
    </li>
  );
}
