// Árbol de Navidad en SVG — las bolas son botones que destapan un deseo cada una

// Pinos de abajo arriba: cada piso tapa un poco al de debajo
const ARBOL_PISOS = [
  { top:160, base:300, hw:105, fill:'#1d5a36' },
  { top: 90, base:210, hw: 80, fill:'#256b40' },
  { top: 40, base:130, hw: 55, fill:'#2f7d4b' },
];

// Guirnaldas: curva cuadrática sobre cada piso y cuántas luces lleva
const ARBOL_GUIRNALDAS = [
  { p0:[118, 92], c:[150,110], p2:[182, 86], n:5 },
  { p0:[102,168], c:[150,194], p2:[196,160], n:6 },
  { p0:[ 80,256], c:[150,290], p2:[214,248], n:7 },
];

// Sitios para las bolas, una por deseo y en el mismo orden que DESEOS (máximo 6)
const ARBOL_BOLAS = [
  { x:126, y:112, color:'#b3312c' },   // rojo arándano
  { x:178, y:118, color:'#d9a441' },   // oro
  { x:104, y:188, color:'#ece6d6' },   // perla
  { x:200, y:184, color:'#b3312c' },
  { x:110, y:286, color:'#d9a441' },
  { x:194, y:288, color:'#ece6d6' },
];

const LUCES = ['#f1cf7a', '#ff7a6e', '#fff3c4', '#7fc4a0'];
const TRAZO_ARBOL = { stroke:'#14201a', strokeOpacity:.35, strokeWidth:1.1, strokeLinejoin:'round' };

const piso = ({ top, base, hw }) =>
  `M 150 ${top} L ${150 - hw} ${base} Q 150 ${base + 16} ${150 + hw} ${base} Z`;

// Capa de nieve sobre la punta de un piso, con el borde de abajo ondulado
function nievePiso({ top, base, hw }){
  const alto = base - top, y1 = top + alto*0.24, dx = hw*0.24;
  return `M 150 ${top} L ${150 - dx} ${y1}
          Q ${150 - dx*0.5} ${y1 + alto*0.09} 150 ${y1 + alto*0.02}
          Q ${150 + dx*0.5} ${y1 + alto*0.09} ${150 + dx} ${y1} Z`;
}

// Punto de la curva cuadrática en t ∈ [0,1]
function enCurva([x0, y0], [cx, cy], [x2, y2], t){
  const u = 1 - t;
  return [u*u*x0 + 2*u*t*cx + t*t*x2, u*u*y0 + 2*u*t*cy + t*t*y2];
}

// Estrella de cinco puntas centrada en (cx, cy)
function estrella(cx, cy, R, r){
  const pts = [];
  for(let i = 0; i < 10; i++){
    const rad = i % 2 ? r : R;
    const a = -Math.PI/2 + i * Math.PI/5;
    pts.push(`${(cx + Math.cos(a)*rad).toFixed(1)},${(cy + Math.sin(a)*rad).toFixed(1)}`);
  }
  return pts.join(' ');
}

function Bola({ b, i, abierta, onAbrir }){
  const teclado = e => {
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); onAbrir(i); }
  };
  return (
    <g className={'bola' + (abierta ? ' abierta' : '')}
       role="button" tabIndex={0}
       aria-label={abierta ? `deseo ${i + 1}, ya descubierto` : `descubrir el deseo ${i + 1}`}
       aria-pressed={abierta}
       onClick={() => onAbrir(i)} onKeyDown={teclado}>
      {abierta && <circle cx={b.x} cy={b.y} r={19} fill={b.color} opacity=".3" className="halo"/>}
      <circle className="anillo" cx={b.x} cy={b.y} r={15} fill="none" stroke="#fdfbf3" strokeWidth="2"/>
      <rect x={b.x - 3.5} y={b.y - 16} width="7" height="6" rx="1" fill="#b98a2c" {...TRAZO_ARBOL}/>
      <circle cx={b.x} cy={b.y} r={11} fill={b.color} {...TRAZO_ARBOL}/>
      <ellipse cx={b.x - 4} cy={b.y - 4} rx="3.2" ry="2" fill="#fff" opacity=".55"/>
      {/* área de toque más grande que la bola, para el dedo */}
      <circle cx={b.x} cy={b.y} r={20} fill="transparent"/>
    </g>
  );
}

function ArbolNavidad({ cantidad = ARBOL_BOLAS.length, abiertas, onAbrir }){
  return (
    <svg viewBox="0 0 300 345" role="group"
         aria-label={`Un árbol de Navidad con ${cantidad} ${cantidad === 1 ? 'bola' : 'bolas'}; cada una esconde un deseo`}
         style={{ width:'min(82vw, 440px)', height:'auto', display:'block', margin:'0 auto', overflow:'visible' }}>

      {/* tronco y regalitos */}
      <rect x="136" y="298" width="28" height="34" fill="#6b4423" {...TRAZO_ARBOL}/>
      <rect x="88"  y="312" width="36" height="26" fill="#b3312c" {...TRAZO_ARBOL}/>
      <rect x="103" y="312" width="6"  height="26" fill="#d9a441"/>
      <rect x="178" y="318" width="42" height="20" fill="#fdfbf3" {...TRAZO_ARBOL}/>
      <rect x="196" y="318" width="6"  height="20" fill="#b3312c"/>

      {/* pisos del pino, con la mitad derecha en sombra */}
      {ARBOL_PISOS.map((p, i) => (
        <g key={i}>
          <path d={piso(p)} fill={p.fill} {...TRAZO_ARBOL}/>
          <path d={`M 150 ${p.top} L 150 ${p.base + 8} Q ${150 + p.hw*0.5} ${p.base + 6} ${150 + p.hw} ${p.base} Z`}
                fill="#000" opacity=".12"/>
          {/* nieve en la punta del piso: la tapa el piso de encima, como debe ser */}
          <path fill="#fdfbf3" opacity=".92" d={nievePiso(p)}/>
        </g>
      ))}

      {/* guirnaldas y luces que titilan */}
      {ARBOL_GUIRNALDAS.map((g, gi) => (
        <g key={gi}>
          <path d={`M ${g.p0} Q ${g.c} ${g.p2}`} fill="none" stroke="#e3b34a" strokeOpacity=".7"
                strokeWidth="1.4" strokeDasharray="1 3" strokeLinecap="round"/>
          {Array.from({ length:g.n }, (_, i) => {
            const [x, y] = enCurva(g.p0, g.c, g.p2, (i + 0.5) / g.n);
            return (
              <circle key={i} className="luz" cx={x} cy={y} r="3.4"
                      fill={LUCES[(i + gi) % LUCES.length]}
                      style={{ animationDelay:`${-((i * 7 + gi * 3) % 10) * 0.17}s` }}/>
            );
          })}
        </g>
      ))}

      {ARBOL_BOLAS.slice(0, cantidad).map((b, i) => (
        <Bola key={i} b={b} i={i} abierta={abiertas.has(i)} onAbrir={onAbrir}/>
      ))}

      {/* estrella en la punta */}
      <circle className="halo-estrella" cx="150" cy="32" r="26" fill="#e3b34a" opacity=".25"/>
      <polygon points={estrella(150, 32, 19, 8)} fill="#e3b34a" stroke="#b98a2c" strokeWidth="1.2" strokeLinejoin="round"/>
    </svg>
  );
}

Object.assign(window, { ArbolNavidad, ARBOL_BOLAS });
