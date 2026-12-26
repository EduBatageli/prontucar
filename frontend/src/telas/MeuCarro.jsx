import { useEffect, useState } from 'react';
import { Navigate, useNavigate } from 'react-router';
import { buscarMeuCarro } from '../api.js';
import { CartaoDeCuidado } from '../componentes/CartaoDeCuidado.jsx';
import { CenaMeuCarro } from '../componentes/CenaMeuCarro.jsx';
import { GastosDoMes } from '../componentes/GastosDoMes.jsx';
import { TrocaDeCarro } from '../componentes/TrocaDeCarro.jsx';
import { dataAproximada } from '../formatos.js';
import { apagarToken, lerToken } from '../sessao.js';
import './MeuCarro.css';

export function MeuCarro() {
  const navegar = useNavigate();
  const [carros, setCarros] = useState(null); // null = ainda carregando
  const [idEscolhido, setIdEscolhido] = useState(null);
  const [erro, setErro] = useState(null);

  // Busca os carros quando a tela abre
  useEffect(() => {
    if (!lerToken()) return;

    let saiuDaTela = false;
    buscarMeuCarro()
      .then((resposta) => { if (!saiuDaTela) setCarros(resposta.carros); })
      .catch((falha) => {
        if (saiuDaTela) return;
        if (falha.status === 401) {
          apagarToken();
          navegar('/entrar', { replace: true, state: { aviso: 'Sua sessão terminou. Entre de novo.' } });
          return;
        }
        setErro(falha.message);
      });
    return () => { saiuDaTela = true; };
  }, [navegar]);

  function sair() {
    apagarToken();
    navegar('/entrar', { replace: true });
  }

  if (!lerToken()) return <Navigate to="/entrar" replace />;

  const carro = carros?.find(({ id }) => id === idEscolhido) ?? carros?.[0];

  return (
    <div className="meu-carro">
      <title>Meu carro | Prontucar</title>
      <header className="topo">
        <div className="logo-topo">prontucar<span className="ponto">.</span></div>
        <button type="button" className="sair" onClick={sair}>Sair</button>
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
                  <h1>{carro.destaque.titulo}</h1>
                  <p>
                    <span className="so-web">No seu ritmo, isso dá lá</span>
                    <span className="so-celular">Lá</span>
                    {` por ${dataAproximada(carro.destaque.dataPrevista)}.`}
                  </p>
                </div>
              </div>
            </section>
            <div className="resumo">
              <ul className="cuidados" aria-label="Próximos cuidados">
                {carro.proximosCuidados.map((cuidado) => (
                  <CartaoDeCuidado key={cuidado.nome} cuidado={cuidado} />
                ))}
              </ul>
              <GastosDoMes gastos={carro.gastosDoMes} />
            </div>
          </>
        )}
      </main>
    </div>
  );
}
