// Desenhos dos carros. São só as formas: quem usa coloca dentro de um <svg>.

function Rodas() {
  return (
    <>
      <circle cx="52" cy="70" r="17" fill="#0A1520"/>
      <circle cx="52" cy="70" r="8.500" fill="#DDE9E3"/>
      <circle cx="52" cy="70" r="3" fill="#0A1520"/>
      <circle cx="168" cy="70" r="17" fill="#0A1520"/>
      <circle cx="168" cy="70" r="8.500" fill="#DDE9E3"/>
      <circle cx="168" cy="70" r="3" fill="#0A1520"/>
    </>
  );
}

export function Hatch() {
  return (
    <>
      <path d="M13 72C8 72 6 67 7 58 8 46 14 42 26 38 38 19 54 8 84 8h26c26 0 40 14 55 30 23 3 41 8 45 20 2 9 0 14-6 14z" fill="#E3B95F"/>
      <path d="M8 58h203c1 9-1 14-7 14H13C8 72 6 67 8 58z" fill="#C89A3D"/>
      <path d="M40 38c9-13 19-20 42-20h5v20z" fill="#17324A"/>
      <path d="M95 18h15c17 0 29 9 39 20H95z" fill="#17324A"/>
      <path d="M104 18h9l-14 20h-4v-7z" fill="#48708A"/>
      <path d="M91 42v26" stroke="#A97F2C" strokeWidth="1.500"/>
      <rect x="98" y="46" width="14" height="4" rx="2" fill="#A97F2C"/>
      <ellipse cx="200" cy="51" rx="8" ry="5" fill="#FFF6DC"/>
      <ellipse cx="12" cy="50" rx="4.500" ry="6" fill="#D9604A"/>
      <Rodas />
    </>
  );
}

export function Picape() {
  return (
    <>
      <path d="M12 72C8 72 6 70 6 66V43a6 6 0 0 1 6-6H88V20c0-8 5-12 13-12h23c14 0 23 6 32 18l8 11c24 3 44 7 48 19 2 10 0 16-6 16z" fill="#DE7F63"/>
      <path d="M6 57h207c1 9-1 15-7 15H12c-4 0-6-2-6-6z" fill="#B95F46"/>
      <path d="M98 37V22c0-3 2-5 5-5h19c10 0 17 5 23 13l5 7z" fill="#17324A"/>
      <path d="M116 17h9l-13 20h-9z" fill="#48708A"/>
      <path d="M88 37v31M14 44H80" stroke="#93452F" strokeWidth="1.500" strokeLinecap="round"/>
      <rect x="97" y="44" width="14" height="4" rx="2" fill="#93452F"/>
      <ellipse cx="202" cy="51" rx="8" ry="5" fill="#FFF6DC"/>
      <rect x="4" y="44" width="6" height="11" rx="3" fill="#F5DFA9"/>
      <Rodas />
    </>
  );
}

// "carroceria" vem da API
export function Carro({ carroceria }) {
  return carroceria === 'picape' ? <Picape /> : <Hatch />;
}

export function MiniCarro({ carroceria, largura }) {
  return (
    <svg aria-hidden="true" className="mini-carro" width={largura} viewBox="0 0 220 96">
      <g transform="translate(0 4)"><Carro carroceria={carroceria} /></g>
    </svg>
  );
}
