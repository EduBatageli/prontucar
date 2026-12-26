import { decimal, nomeDoMes, reais } from '../formatos.js';

export function GastosDoMes({ gastos }) {
  const total = decimal(gastos.total, 2);

  return (
    <section className="gastos">
      <h2>{nomeDoMes(gastos.mes)}<span className="so-web"> até aqui</span></h2>
      {/* Cada número fica em uma caixinha, como no painel do carro */}
      <div className="hodometro" role="img" aria-label={`${total} reais`}>
        <span className="cifrao">R$</span>
        {[...total].map((letra, posicao) => (
          <span key={posicao} className={/\d/.test(letra) ? 'digito' : 'pontuacao'}>{letra}</span>
        ))}
      </div>
      <div className="medias">
        <span>{reais(gastos.porKm)} por km</span>
        <span>{decimal(gastos.kmPorLitro, 1)} km/l</span>
      </div>
    </section>
  );
}
