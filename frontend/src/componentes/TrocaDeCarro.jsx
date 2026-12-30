import { useEffect, useRef, useState } from 'react';
import { numero } from '../formatos.js';
import { MiniCarro } from './Carros.jsx';
import { Icone } from './Icone.jsx';

export function TrocaDeCarro({ carros, atual, aoEscolher }) {
  const [aberta, setAberta] = useState(false);
  const area = useRef(null);
  const botao = useRef(null);

  // Com a lista aberta, fecha ao clicar fora ou apertar Esc
  useEffect(() => {
    if (!aberta) return;

    const aoClicar = (evento) => {
      if (!area.current.contains(evento.target)) setAberta(false);
    };
    const aoTeclar = (evento) => {
      if (evento.key === 'Escape') fechar();
    };
    document.addEventListener('click', aoClicar);
    document.addEventListener('keydown', aoTeclar);
    return () => {
      document.removeEventListener('click', aoClicar);
      document.removeEventListener('keydown', aoTeclar);
    };
  }, [aberta]);

  // Devolve o foco ao botão, para quem navega pelo teclado
  function fechar() {
    setAberta(false);
    botao.current.focus();
  }

  return (
    <div className="troca" ref={area}>
      <button
        type="button"
        ref={botao}
        className="carro-atual"
        aria-label={`Trocar de carro. Atual: ${atual.nome}`}
        aria-expanded={aberta}
        onClick={() => setAberta(!aberta)}
      >
        <MiniCarro carroceria={atual.carroceria} largura={46} />
        {atual.nome}
        <Icone nome="seta" tamanho={18} traco={2.6} />
      </button>
      <span className="km-atual">{numero(atual.kmAtual)} km</span>

      {aberta && (
        <div className="lista-carros">
          {carros.map((carro) => (
            <button
              key={carro.id}
              type="button"
              className="opcao-carro"
              aria-pressed={carro.id === atual.id}
              onClick={() => { aoEscolher(carro.id); fechar(); }}
            >
              <MiniCarro carroceria={carro.carroceria} largura={64} />
              <span className="opcao-texto">
                <strong>{carro.nome}</strong>
                <span>
                  {carro.destaque
                    ? `${carro.destaque.nome} em ${numero(carro.destaque.faltamKm)} km`
                    : `${numero(carro.kmAtual)} km`}
                </span>
              </span>
              {carro.id === atual.id && <Icone nome="certo" tamanho={22} traco={3} cor="#2F7F6B" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
