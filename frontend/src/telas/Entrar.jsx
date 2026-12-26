import { Link, useLocation, useNavigate } from 'react-router';
import { entrar } from '../api.js';
import { Campo } from '../componentes/Campo.jsx';
import { CenaEntrar } from '../componentes/Cenas.jsx';
import { Formulario } from '../componentes/Formulario.jsx';
import { LayoutAcesso } from '../componentes/LayoutAcesso.jsx';
import { salvarToken } from '../sessao.js';
import { useFormulario } from '../useFormulario.js';

export function Entrar() {
  const navegar = useNavigate();
  const { state } = useLocation(); // o que a tela anterior mandou, se mandou algo
  const formulario = useFormulario(async (dados) => {
    const { token } = await entrar(dados);
    salvarToken(token);
    navegar('/meu-carro');
  }, state?.aviso);

  return (
    <LayoutAcesso
      titulo="Entrar"
      apoio="Seu carro está esperando na garagem."
      frase="Bom te ver por&nbsp;aqui"
      corDaFrase="#F6FAF8"
      cena={<CenaEntrar />}
    >
      <Formulario formulario={formulario} textoDoBotao="Entrar">
        <Campo
          nome="email"
          rotulo="E-mail"
          tipo="email"
          autoComplete="email"
          placeholder="voce@email.com"
          erro="Confira o e-mail, parece incompleto."
          temErro={formulario.erros.email}
        />
        <Campo
          nome="senha"
          rotulo="Senha"
          tipo="password"
          autoComplete="current-password"
          placeholder="Sua senha"
          erro="Digite sua senha."
          temErro={formulario.erros.senha}
        />
      </Formulario>
      <div className="links">
        <Link className="link" to="/recuperar-senha">Esqueci a senha</Link>
        <Link className="link" to="/criar-conta">Criar conta</Link>
      </div>
    </LayoutAcesso>
  );
}
