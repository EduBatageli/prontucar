export function Formulario({ formulario, textoDoBotao, children }) {
  const { aviso, enviando, enviar, aoDigitar } = formulario;

  return (
    <form className="form" onSubmit={enviar} onChange={aoDigitar} noValidate>
      {aviso && (
        <p className={aviso.falhou ? 'aviso falha' : 'aviso'} role="status">{aviso.texto}</p>
      )}
      {children}
      <button type="submit" className="principal" disabled={enviando}>{textoDoBotao}</button>
    </form>
  );
}
