import { Link, useNavigate } from 'react-router';
import { cadastrarCarro } from '../api.js';
import { Campo } from '../componentes/Campo.jsx';
import { CenaCriarConta } from '../componentes/Cenas.jsx';
import { Formulario } from '../componentes/Formulario.jsx';
import { LayoutAcesso } from '../componentes/LayoutAcesso.jsx';
import { useFormulario } from '../useFormulario.js';

export function NovoCarro() {
  const navegar = useNavigate();
  const anoMaximo = new Date().getFullYear() + 1; // as montadoras vendem o modelo do ano seguinte

  const formulario = useFormulario(async (dados) => {
    try {
      // O formulário entrega tudo como texto, e a API espera números no ano e no km
      await cadastrarCarro({ ...dados, ano: Number(dados.ano), kmAtual: Number(dados.kmAtual) });
      navegar('/meu-carro');
    } catch (falha) {
      if (falha.status !== 401) throw falha; // o useFormulario mostra a mensagem
      navegar('/entrar', { replace: true });
    }
  });

  return (
    <LayoutAcesso
      titulo="Cadastrar carro"
      apoio="Conta pra gente qual é o seu carro."
      frase="Tem carro novo na&nbsp;garagem"
      cena={<CenaCriarConta />}
    >
      <Formulario formulario={formulario} textoDoBotao="Cadastrar carro">
        <Campo
          nome="marca"
          rotulo="Marca"
          autoComplete="off"
          placeholder="Honda"
          erro="Digite a marca do carro."
          temErro={formulario.erros.marca}
        />
        <Campo
          nome="modelo"
          rotulo="Modelo"
          autoComplete="off"
          placeholder="Fit"
          erro="Digite o modelo do carro."
          temErro={formulario.erros.modelo}
        />
        <Campo
          nome="finalPlaca"
          rotulo="Final da placa"
          autoComplete="off"
          autoCapitalize="characters"
          placeholder="3143 ou 3I43"
          maxLength={4}
          pattern="[0-9][A-Za-z0-9][0-9]{2}"
          erro="Use os 4 últimos caracteres, como 3143 ou 3I43."
          temErro={formulario.erros.finalPlaca}
        />
        <Campo
          nome="ano"
          rotulo="Ano"
          tipo="number"
          inputMode="numeric"
          placeholder="2015"
          min={1950}
          max={anoMaximo}
          erro={`Use um ano entre 1950 e ${anoMaximo}.`}
          temErro={formulario.erros.ano}
        />
        <Campo
          nome="kmAtual"
          rotulo="Km atual"
          tipo="number"
          inputMode="numeric"
          placeholder="84320"
          min={0}
          max={9999999}
          erro="Digite o km do painel, só com números."
          temErro={formulario.erros.kmAtual}
        />
      </Formulario>
      <div className="links">
        <Link className="link" to="/meu-carro">Voltar</Link>
      </div>
    </LayoutAcesso>
  );
}
