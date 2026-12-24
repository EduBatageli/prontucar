// Ilustrações das telas de acesso. O carro é o mesmo em todas.

function Carro() {
  return (
    <g className="carro">
      <g transform="translate(108 492.9) scale(1.3)">
        <path d="M13 72C8 72 6 67 7 58 8 46 14 42 26 38 38 19 54 8 84 8h26c26 0 40 14 55 30 23 3 41 8 45 20 2 9 0 14-6 14z" fill="#E3B95F" />
        <path d="M8 58h203c1 9-1 14-7 14H13C8 72 6 67 8 58z" fill="#C89A3D" />
        <path d="M40 38c9-13 19-20 42-20h5v20z" fill="#17324A" />
        <path d="M95 18h15c17 0 29 9 39 20H95z" fill="#17324A" />
        <path d="M104 18h9l-14 20h-4v-7z" fill="#48708A" />
        <path d="M91 42v26" stroke="#A97F2C" strokeWidth="1.500" />
        <rect x="98" y="46" width="14" height="4" rx="2" fill="#A97F2C" />
        <ellipse cx="200" cy="51" rx="8" ry="5" fill="#FFF6DC" />
        <ellipse cx="12" cy="50" rx="4.500" ry="6" fill="#D9604A" />
        <circle cx="52" cy="70" r="17" fill="#0A1520" />
        <circle cx="52" cy="70" r="8.500" fill="#DDE9E3" />
        <circle cx="52" cy="70" r="3" fill="#0A1520" />
        <circle cx="168" cy="70" r="17" fill="#0A1520" />
        <circle cx="168" cy="70" r="8.500" fill="#DDE9E3" />
        <circle cx="168" cy="70" r="3" fill="#0A1520" />
      </g>
    </g>
  );
}

export function CenaEntrar() {
  return (
    <svg aria-hidden="true" className="cena" viewBox="0 0 560 700" preserveAspectRatio="xMidYMax slice">
      <rect width="560" height="700" fill="#17304A" />
      <circle className="estrela" cx="60" cy="250" r="2" fill="#F6FAF8" />
      <circle className="estrela" cx="130" cy="340" r="2.5" fill="#F6FAF8" />
      <circle className="estrela" cx="215" cy="300" r="2" fill="#F6FAF8" />
      <circle className="estrela" cx="300" cy="370" r="2" fill="#F6FAF8" />
      <circle className="estrela" cx="505" cy="290" r="2.5" fill="#F6FAF8" />
      <circle className="estrela" cx="380" cy="250" r="2" fill="#F6FAF8" />
      <circle className="estrela" cx="40" cy="410" r="2" fill="#F6FAF8" />
      <circle className="estrela" cx="470" cy="60" r="2" fill="#F6FAF8" />
      <circle className="estrela" cx="530" cy="170" r="2" fill="#F6FAF8" />
      <circle className="astro" cx="420" cy="372" r="42" fill="#F6DD9E" />
      <path d="M0 520C110 440 210 470 290 518S460 430 560 485V700H0z" fill="#1F4A4C" />
      <path d="M0 570C130 516 240 550 340 562S500 524 560 550V700H0z" fill="#1E5447" />
      <g transform="translate(52 594) scale(1)">
        <rect x="-3" y="-26" width="6" height="28" rx="3" fill="#1E5447" />
        <circle cx="0" cy="-44" r="26" fill="#2F7F6B" />
        <circle cx="14" cy="-34" r="16" fill="#3C927C" />
      </g>
      <g transform="translate(500 594) scale(1.2)">
        <rect x="-3" y="-26" width="6" height="28" rx="3" fill="#1E5447" />
        <circle cx="0" cy="-44" r="26" fill="#2F7F6B" />
        <circle cx="14" cy="-34" r="16" fill="#3C927C" />
      </g>
      <rect y="590" width="560" height="110" fill="#0A1520" />
      <path className="farol" d="M392 562L560 520V640L392 572z" fill="#F6DD9E" opacity=".35" />
      <path d="M0 652H560" stroke="#E3B95F" strokeWidth="5" strokeLinecap="round" strokeDasharray="34 28" />
      <Carro />
    </svg>
  );
}

export function CenaCriarConta() {
  return (
    <svg aria-hidden="true" className="cena" viewBox="0 0 560 700" preserveAspectRatio="xMidYMax slice">
      <rect width="560" height="700" fill="#CBE7DA" />
      <circle className="astro" cx="420" cy="372" r="48" fill="#F6DD9E" />
      <path d="M0 520C110 440 210 470 290 518S460 430 560 485V700H0z" fill="#9FD0BB" />
      <path d="M0 570C130 516 240 550 340 562S500 524 560 550V700H0z" fill="#74B79E" />
      <g transform="translate(52 594) scale(1)">
        <rect x="-3" y="-26" width="6" height="28" rx="3" fill="#1E5447" />
        <circle cx="0" cy="-44" r="26" fill="#2F7F6B" />
        <circle cx="14" cy="-34" r="16" fill="#3C927C" />
      </g>
      <g transform="translate(500 594) scale(1.2)">
        <rect x="-3" y="-26" width="6" height="28" rx="3" fill="#1E5447" />
        <circle cx="0" cy="-44" r="26" fill="#2F7F6B" />
        <circle cx="14" cy="-34" r="16" fill="#3C927C" />
      </g>
      <rect y="590" width="560" height="110" fill="#0F1E2E" />
      <path d="M0 652H560" stroke="#E3B95F" strokeWidth="5" strokeLinecap="round" strokeDasharray="34 28" />
      <Carro />
    </svg>
  );
}

export function CenaRecuperarSenha() {
  return (
    <svg aria-hidden="true" className="cena" viewBox="0 0 560 700" preserveAspectRatio="xMidYMax slice">
      <rect width="560" height="700" fill="#F5DFA9" />
      <circle className="astro" cx="300" cy="400" r="56" fill="#FFF6DC" />
      <path d="M0 520C110 440 210 470 290 518S460 430 560 485V700H0z" fill="#E9C579" />
      <path d="M0 570C130 516 240 550 340 562S500 524 560 550V700H0z" fill="#74B79E" />
      <g transform="translate(52 594) scale(1)">
        <rect x="-3" y="-26" width="6" height="28" rx="3" fill="#1E5447" />
        <circle cx="0" cy="-44" r="26" fill="#2F7F6B" />
        <circle cx="14" cy="-34" r="16" fill="#3C927C" />
      </g>
      <rect x="482" y="510" width="8" height="88" rx="4" fill="#35505F" />
      <rect x="446" y="440" width="80" height="80" rx="24" fill="#F6FAF8" stroke="#0F1E2E" strokeWidth="4" />
      <text x="486" y="496" textAnchor="middle" fontFamily="Outfit, sans-serif" fontSize="46" fontWeight="600" fill="#0F1E2E">?</text>
      <rect y="590" width="560" height="110" fill="#0F1E2E" />
      <path d="M0 652H560" stroke="#E3B95F" strokeWidth="5" strokeLinecap="round" strokeDasharray="34 28" />
      <Carro />
    </svg>
  );
}
