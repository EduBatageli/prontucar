// Moldura comum das telas de acesso: ilustração de um lado, formulário do outro.
export function LayoutAcesso({ titulo, apoio, frase, corDaFrase = '#0F1E2E', cena, children }) {
  return (
    <div className="tela">
      <title>{`${titulo} | Prontucar`}</title>
      <section className="painel">
        {cena}
        <p className="frase" style={{ color: corDaFrase }}>{frase}</p>
      </section>
      <main className="lado">
        <div className="caixa">
          <div className="logo">prontucar<span className="ponto">.</span></div>
          <div>
            <h1 className="titulo">{titulo}</h1>
            <p className="apoio">{apoio}</p>
          </div>
          {children}
        </div>
      </main>
    </div>
  );
}
