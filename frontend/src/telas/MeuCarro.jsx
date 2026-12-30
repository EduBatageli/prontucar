import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { buscarMeuCarro, sair } from '../api.js';
import { CartaoDeCuidado } from '../componentes/CartaoDeCuidado.jsx';
import { CenaMeuCarro } from '../componentes/CenaMeuCarro.jsx';
import { GastosDoMes } from '../componentes/GastosDoMes.jsx';
import { TrocaDeCarro } from '../componentes/TrocaDeCarro.jsx';
import { dataAproximada } from '../formatos.js';
import './MeuCarro.css';

export function MeuCarro() {
  const navegar = useNavigate();
  const [carros, setCarros] = useState(null); // null = ainda carregando
  const [idEscolhido, setIdEscolhido] = useState(null);
  const [erro, setErro] = useState(null);

  // Busca os carros quando a tela abre. A tela não enxerga o cookie, então é a
  // API que diz se a pessoa está logada: 401 significa que precisa entrar.
  useEffect(() => {
    let saiuDaTela = false;
    buscarMeuCarro()
      .then((resposta) => { if (!saiuDaTela) setCarros(resposta.carros); })
      .catch((falha) => {
        if (saiuDaTela) return;
        if (falha.status === 401) {
          navegar('/entrar', { replace: true });
          return;
        }
        setErro(falha.message);
      });
    return () => { saiuDaTela = true; };
  }, [navegar]);

  async function aoSair() {
    try {
      await sair();
      navegar('/entrar', { replace: true });
    } catch (falha) {
      setErro(falha.message);
    }
  }

  const carro = carros?.find(({ id }) => id === idEscolhido) ?? carros?.[0];

  return (
    <div className="meu-carro">
      <title>Meu carro | Prontucar</title>
      <header className="topo">
        <div className="logo-topo">prontucar<span className="ponto">.</span></div>
        <button type="button" className="sair" onClick={aoSair}>Sair</button>
      </header>

      <main className="conteudo">
        {erro && <p className="aviso falha" role="alert">{erro}</p>}
        {!erro && !carros && <p className="aviso" role="status">Buscando seu carro...</p>}
        {carros?.length === 0 && <p className="aviso">Você ainda não cadastrou nenhum carro.</p>}
        {carro && (
          <>
            <section className="destaque">
              <CenaMeuCarro key={carro.id} carro={carro} />
              <div className="destaque-texto">
                <TrocaDeCarro carros={carros} atual={carro} aoEscolher={setIdEscolhido} />
                <div>
                  <h1>{carro.destaque?.titulo ?? carro.nome}</h1>
                  {carro.destaque && (
                    <p>
                      <span className="so-web">No seu ritmo, isso dá lá</span>
                      <span className="so-celular">Lá</span>
                      {` por ${dataAproximada(carro.destaque.dataPrevista)}.`}
                    </p>
                  )}
                </div>
              </div>
            </section>
            <div className="resumo">
              {carro.proximosCuidados.length > 0 && (
                <ul className="cuidados" aria-label="Próximos cuidados">
                  {carro.proximosCuidados.map((cuidado) => (
                    <CartaoDeCuidado key={cuidado.nome} cuidado={cuidado} />
                  ))}
                </ul>
              )}
              {carro.gastosDoMes && <GastosDoMes gastos={carro.gastosDoMes} />}
            </div>
          </>
        )}
      </main>
    </div>
  );
}
