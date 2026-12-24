import { useState } from 'react';

// Os outros atributos do input (placeholder, minLength...) chegam em "resto".
export function Campo({ nome, rotulo, tipo = 'text', erro, temErro = false, ...resto }) {
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const ehSenha = tipo === 'password';

  const input = (
    <input
      className="campo"
      id={nome}
      name={nome}
      type={ehSenha && mostrarSenha ? 'text' : tipo}
      required
      aria-invalid={temErro}
      aria-describedby={temErro ? `${nome}-erro` : undefined}
      {...resto}
    />
  );

  return (
    <div>
      <label className="rotulo" htmlFor={nome}>{rotulo}</label>
      {ehSenha ? (
        <div className="senha">
          {input}
          <button type="button" className="ver" aria-controls={nome} onClick={() => setMostrarSenha(!mostrarSenha)}>
            {mostrarSenha ? 'Ocultar' : 'Mostrar'}
          </button>
        </div>
      ) : input}
      {temErro && <p className="erro" id={`${nome}-erro`}>{erro}</p>}
    </div>
  );
}
