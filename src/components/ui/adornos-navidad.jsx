// Adornos de Navidad con el estilo del álbum: paleta, cintas de bastón de caramelo,
// acebo, copos, guirnalda de luces y montón de nieve

const XMAS = {
  pino:      '#1f4a32',
  pinoOsc:   '#143524',
  pinoClaro: '#2f6b45',
  rojo:      '#b3312c',
  rojoOsc:   '#8e2420',
  oro:       '#d9a441',
  oroClaro:  '#f1cf7a',
  perla:     '#ece6d6',
  nieve:     '#fdfbf3',
  // papeles de los post-its
  papelRojo:  '#f6dcd6',
  papelVerde: '#dbe8d6',
};

// Cinta washi a rayas, como un bastón de caramelo. Va en el `color` de <Tape>.
const cintaBaston = (c = XMAS.rojo) =>
  `repeating-linear-gradient(-45deg, ${c}cc 0 6px, rgba(253,251,243,.9) 6px 12px)`;

// Ramita de acebo: dos hojas y tres bayas
function Acebo({ size = 44, rot = 0, style }){
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true"
         style={{ transform:`rotate(${rot}deg)`, ...style }}>
      <path d="M24 26 C 18 20, 12 22, 6 16 C 9 15, 8 12, 10 10 C 12 13, 15 11, 16 13 C 16 16, 19 15, 20 17 C 19 19, 23 21, 24 26 Z"
            fill={XMAS.pinoClaro} stroke={XMAS.pinoOsc} strokeWidth="1" strokeLinejoin="round"/>
      <path d="M24 26 C 30 20, 36 22, 42 16 C 39 15, 40 12, 38 10 C 36 13, 33 11, 32 13 C 32 16, 29 15, 28 17 C 29 19, 25 21, 24 26 Z"
            fill={XMAS.pino} stroke={XMAS.pinoOsc} strokeWidth="1" strokeLinejoin="round"/>
      <path d="M8 15 C 14 19, 19 22, 24 26 M40 15 C 34 19, 29 22, 24 26" fill="none"
            stroke={XMAS.pinoOsc} strokeOpacity=".5" strokeWidth=".8"/>
      <circle cx="21" cy="27" r="4"   fill={XMAS.rojo}    stroke={XMAS.rojoOsc} strokeWidth=".8"/>
      <circle cx="27" cy="27" r="4"   fill={XMAS.rojo}    stroke={XMAS.rojoOsc} strokeWidth=".8"/>
      <circle cx="24" cy="31.5" r="4" fill={XMAS.rojo}    stroke={XMAS.rojoOsc} strokeWidth=".8"/>
      <circle cx="20" cy="25.8" r="1.1" fill="#fff" opacity=".6"/>
      <circle cx="26" cy="25.8" r="1.1" fill="#fff" opacity=".6"/>
    </svg>
  );
}

// Copo de nieve dibujado: seis brazos con ramitas
function CopoNieve({ size = 28, color = XMAS.nieve, opacity = 1, rot = 0, style }){
  return (
    <svg width={size} height={size} viewBox="-12 -12 24 24" aria-hidden="true"
         style={{ opacity, transform:`rotate(${rot}deg)`, ...style }}>
      {Array.from({ length:6 }, (_, i) => (
        <g key={i} transform={`rotate(${i * 60})`} stroke={color} strokeWidth="1.3" strokeLinecap="round" fill="none">
          <path d="M0 0 V-10"/>
          <path d="M0 -6 L-2.6 -8.4 M0 -6 L2.6 -8.4"/>
        </g>
      ))}
      <circle r="1.4" fill={color}/>
    </svg>
  );
}

// Guirnalda de luces colgada de lado a lado: el cable hace "barrigas" y las
// bombillas se colocan sobre la misma curva
function GuirnaldaLuces({ tramos = 4, porTramo = 4 }){
  const COLORES = [XMAS.rojo, XMAS.oroClaro, '#7fc4a0', '#f4a3a0', XMAS.oro];
  const H = 6, CAIDA = 26;                    // altura del cable y cuánto cuelga
  const bombillas = [];
  for(let j = 0; j < tramos; j++){
    for(let k = 0; k < porTramo; k++){
      const u = (k + 0.5) / porTramo;         // posición dentro del tramo
      bombillas.push({
        x: (j + u) / tramos * 100,
        y: H + 4 * CAIDA * u * (1 - u),       // la parábola de la "barriga"
        c: COLORES[(j * porTramo + k) % COLORES.length],
        r: (u - 0.5) * 50,                    // se inclinan siguiendo el cable
        d: ((j * 3 + k * 7) % 10) * 0.17,
      });
    }
  }
  const cable = Array.from({ length:tramos }, (_, j) =>
    `M ${j * 1000 / tramos} ${H} Q ${(j + 0.5) * 1000 / tramos} ${H + 2 * CAIDA} ${(j + 1) * 1000 / tramos} ${H}`
  ).join(' ');

  return (
    <div aria-hidden="true" style={{ position:'absolute', left:0, right:0, top:0, height:H + CAIDA + 24, pointerEvents:'none' }}>
      <svg width="100%" height={H + CAIDA + 4} viewBox={`0 0 1000 ${H + CAIDA + 4}`} preserveAspectRatio="none"
           style={{ position:'absolute', inset:0, display:'block' }}>
        <path d={cable} fill="none" stroke="#0d1f15" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
      </svg>
      {bombillas.map((b, i) => (
        <span key={i} style={{
          position:'absolute', left:`${b.x}%`, top:b.y, width:0, height:0,
          transform:`rotate(${b.r}deg)`,
        }}>
          <span style={{ position:'absolute', left:-3, top:-1, width:6, height:5, background:'#5a5040', borderRadius:1 }}/>
          <span className="luz" style={{
            position:'absolute', left:-5, top:3, width:10, height:14, borderRadius:'50% 50% 50% 50% / 40% 40% 60% 60%',
            background:b.c, boxShadow:`0 0 10px 2px ${b.c}aa`, animationDelay:`${-b.d}s`,
          }}/>
        </span>
      ))}
    </div>
  );
}

// Montón de nieve ondulado al pie de una sección; `color` es el de la sección siguiente
function BancoNieve({ color = SCRAP.paper, alto = 46 }){
  return (
    <svg aria-hidden="true" viewBox="0 0 1000 60" preserveAspectRatio="none"
         style={{ position:'absolute', left:0, right:0, bottom:-1, width:'100%', height:alto, display:'block' }}>
      <path d="M0 34 C 80 14, 150 40, 240 26 C 330 12, 400 42, 500 28 C 600 14, 660 40, 760 24 C 850 10, 930 36, 1000 22 L 1000 60 L 0 60 Z"
            fill={color}/>
      <path d="M0 34 C 80 14, 150 40, 240 26 C 330 12, 400 42, 500 28 C 600 14, 660 40, 760 24 C 850 10, 930 36, 1000 22"
            fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="2" vectorEffect="non-scaling-stroke"/>
    </svg>
  );
}

// Tira de rayas rojas y blancas para rematar bordes
const RAYAS_BASTON = `repeating-linear-gradient(-45deg, ${XMAS.rojo} 0 10px, ${XMAS.nieve} 10px 20px)`;

// Cielo de noche: estrellitas que titilan y alguna estrella fugaz de vez en cuando
function Cielo({ cantidad = 45 }){
  const [estrellas] = React.useState(() => Array.from({ length:cantidad }, () => ({
    x: Math.random() * 100,
    y: Math.random() * 60,
    s: 1 + Math.random() * 1.8,
    d: -Math.random() * 4,
    t: 2.5 + Math.random() * 3,
  })));
  return (
    <div aria-hidden="true" style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
      {estrellas.map((e, i) => (
        <span key={i} className="estrella-cielo" style={{
          left:`${e.x}%`, top:`${e.y}%`, width:e.s, height:e.s,
          animationDelay:`${e.d}s`, animationDuration:`${e.t}s`,
        }}/>
      ))}
      <span className="fugaz" style={{ left:'78%', top:'10%' }}/>
      <span className="fugaz" style={{ left:'38%', top:'6%', animationDelay:'-6s', animationDuration:'13s' }}/>
    </div>
  );
}

Object.assign(window, { XMAS, cintaBaston, Acebo, CopoNieve, GuirnaldaLuces, BancoNieve, RAYAS_BASTON, Cielo });
