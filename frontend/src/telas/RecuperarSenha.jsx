import { Link } from 'react-router';
import { Campo } from '../componentes/Campo.jsx';
import { CenaRecuperarSenha } from '../componentes/Cenas.jsx';
import { Formulario } from '../componentes/Formulario.jsx';
import { LayoutAcesso } from '../componentes/LayoutAcesso.jsx';
import { useFormulario } from '../useFormulario.js';

export function RecuperarSenha() {
  // TODO: chamar a API quando ela existir. A resposta deve ser igual com ou sem
  // conta cadastrada, para ninguém descobrir quais e-mails existem no sistema.
  const formulario = useFormulario(async () => {
    throw new Error('A recuperação de senha ainda não está disponível.');
  });

  return (
    <LayoutAcesso
      titulo="Recuperar senha"
      apoio="A gente manda um link para você criar outra."
      frase="Perdeu a chave? Acontece"
      cena={<CenaRecuperarSenha />}
    >
      <Formulario formulario={formulario} textoDoBotao="Enviar link">
        <Campo
          nome="email"
          rotulo="E-mail"
          tipo="email"
          autoComplete="email"
          placeholder="voce@email.com"
          erro="Confira o e-mail, parece incompleto."
          temErro={formulario.erros.email}
        />
      </Formulario>
      <div className="links">
        <Link className="link" to="/entrar">Voltar para entrar</Link>
      </div>
    </LayoutAcesso>
  );
}
