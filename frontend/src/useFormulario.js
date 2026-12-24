import { useState } from 'react';

const campoValido = (campo) => campo.checkValidity() && campo.value.trim() !== '';

// Cuida do que todo formulário precisa: validar, enviar e mostrar o resultado.
// "aoEnviar" recebe os dados digitados e devolve a mensagem de sucesso.
export function useFormulario(aoEnviar) {
  const [erros, setErros] = useState({}); // ex.: { email: true }
  const [aviso, setAviso] = useState(null); // ex.: { texto: '...', falhou: true }
  const [enviando, setEnviando] = useState(false);

  async function enviar(evento) {
    evento.preventDefault();
    const formulario = evento.currentTarget;
    setAviso(null);

    const invalidos = [...formulario.querySelectorAll('input')].filter((campo) => !campoValido(campo));
    setErros(Object.fromEntries(invalidos.map((campo) => [campo.name, true])));
    if (invalidos.length > 0) {
      invalidos[0].focus();
      return;
    }

    setEnviando(true);
    try {
      // Junta os campos pelo atributo "name": { nome, email, senha }
      const dados = Object.fromEntries(new FormData(formulario));
      const texto = await aoEnviar(dados);
      formulario.reset();
      setAviso({ texto });
    } catch (erro) {
      setAviso({ texto: erro.message, falhou: true });
    } finally {
      setEnviando(false);
    }
  }

  // Só revalida enquanto digita se o campo já estava com erro
  function aoDigitar({ target: campo }) {
    if (erros[campo.name]) {
      setErros({ ...erros, [campo.name]: !campoValido(campo) });
    }
  }

  return { erros, aviso, enviando, enviar, aoDigitar };
}
