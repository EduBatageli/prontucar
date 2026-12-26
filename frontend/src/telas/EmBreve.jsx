import { Link } from 'react-router';
import { CenaCriarConta } from '../componentes/Cenas.jsx';
import { LayoutAcesso } from '../componentes/LayoutAcesso.jsx';

const novidades = [
  { nome: 'Quilometragem', descricao: 'Anote quanto o carro rodou e acompanhe a evolução.' },
  { nome: 'Gastos', descricao: 'Veja para onde vai o dinheiro do carro.' },
  { nome: 'Manutenções', descricao: 'Guarde o histórico do que já foi feito.' },
  { nome: 'Revisões', descricao: 'Saiba quando a próxima está chegando.' },
];

// TODO: exigir o token quando ele existir (Parte 3 do plano-login.md).
// Por enquanto, a tela só tem texto e abre mesmo sem login.
export function EmBreve() {
  return (
    <LayoutAcesso
      titulo="Você entrou!"
      apoio="Em breve, mais atualizações. O Prontucar vai reunir tudo sobre o seu carro em um só lugar:"
      frase="Tem novidade vindo na estrada"
      cena={<CenaCriarConta />}
    >
      <ul className="novidades">
        {novidades.map(({ nome, descricao }) => (
          <li key={nome}>
            <strong>{nome}</strong>
            <span>{descricao}</span>
          </li>
        ))}
      </ul>
      <div className="links">
        <Link className="link" to="/entrar">Voltar para entrar</Link>
      </div>
    </LayoutAcesso>
  );
}
