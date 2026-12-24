import { Link, useNavigate } from 'react-router';
import { criarConta } from '../api.js';
import { Campo } from '../componentes/Campo.jsx';
import { CenaCriarConta } from '../componentes/Cenas.jsx';
import { Formulario } from '../componentes/Formulario.jsx';
import { LayoutAcesso } from '../componentes/LayoutAcesso.jsx';
import { useFormulario } from '../useFormulario.js';

export function CriarConta() {
  const navegar = useNavigate();
  const formulario = useFormulario(async (dados) => {
    await criarConta(dados);
    navegar('/entrar', { state: { aviso: 'Conta criada! Agora é só entrar.' } });
  });

  return (
    <LayoutAcesso
      titulo="Criar conta"
      apoio="Leva um minuto. O carro você cadastra depois."
      frase="Bora pôr seu carro na estrada"
      cena={<CenaCriarConta />}
    >
      <Formulario formulario={formulario} textoDoBotao="Criar conta">
        <Campo
          nome="nome"
          rotulo="Como podemos te chamar?"
          autoComplete="given-name"
          placeholder="Seu nome"
          erro="Conta pra gente o seu nome."
          temErro={formulario.erros.nome}
        />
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
          rotulo="Crie uma senha"
          tipo="password"
          autoComplete="new-password"
          placeholder="8 caracteres ou mais"
          minLength={8}
          erro="Use pelo menos 8 caracteres."
          temErro={formulario.erros.senha}
        />
      </Formulario>
      <div className="links">
        <Link className="link" to="/entrar">Já tenho conta</Link>
      </div>
    </LayoutAcesso>
  );
}
