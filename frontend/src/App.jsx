import { BrowserRouter, Navigate, Route, Routes } from 'react-router';
import { CriarConta } from './telas/CriarConta.jsx';
import { Entrar } from './telas/Entrar.jsx';
import { MeuCarro } from './telas/MeuCarro.jsx';
import { NovoCarro } from './telas/NovoCarro.jsx';
import { RecuperarSenha } from './telas/RecuperarSenha.jsx';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/entrar" element={<Entrar />} />
        <Route path="/criar-conta" element={<CriarConta />} />
        <Route path="/recuperar-senha" element={<RecuperarSenha />} />
        <Route path="/meu-carro" element={<MeuCarro />} />
        <Route path="/carros/novo" element={<NovoCarro />} />
        <Route path="*" element={<Navigate to="/meu-carro" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
