// Página de Navidad 2026 — árbol con un deseo en cada bola, álbum de fotos y un regalo

// ✎ Textos editables: un deseo por bola del árbol, en orden.
//   El árbol tiene sitio para 6 bolas: si pones menos, salen menos bolas;
//   si pones más, solo se usan los 6 primeros.
const DESEOS = [
  'que 2027 te trate igual de bonito que tú tratas a los demás',
  'que apagues la alarma a la primera, aunque sea una vez jajaja',
  'muchas risas de esas que duelen la barriga',
  'que todo lo que estás construyendo salga adelante',
  'viajes, comida rica y cero intoxicaciones xD',
  'que la próxima Navidad la pasemos juntos',
];

// ✎ La tarjeta que sale del regalo
const TARJETA_NAVIDAD = {
  fecha:    '24 de diciembre de 2026',
  saludo:   'Josy:',
  parrafos: [
    'Feliz Navidad. Este año tocaba una paginita más, así que aquí está jajaja.',
    'Gracias por aguantarme un año entero más, que no es poco. Que 2027 venga con todo lo bonito que te mereces.',
  ],
  despedida: 'Te quiero mucho.',
  firma:     '— Renzo, tu hermano el pesado',
};

// ✎ Fotos de Navidad 2026: pega la URL en `src` y escribe el pie en `caption`.
//   Mientras `src` esté vacío, la polaroid sale en blanco esperando su foto.
const FOTOS_NAVIDAD = [
  { src:'', caption:'', rot:-4, tapeRot:-6, tape:XMAS.rojo      },
  { src:'', caption:'', rot: 3, tapeRot: 5, tape:XMAS.pinoClaro },
  { src:'', caption:'', rot:-2, tapeRot: 3, tape:XMAS.oro       },
  { src:'', caption:'', rot: 4, tapeRot:-4, tape:XMAS.rojo      },
];

// Papel y cinta de cada deseo, alternando rojo · crema · verde
const PAPELES_DESEO = [
  { bg:XMAS.papelRojo,  cinta:XMAS.pinoClaro },
  { bg:SCRAP.paperLight, cinta:XMAS.rojo     },
  { bg:XMAS.papelVerde, cinta:XMAS.rojo      },
];

const NUMEROS = ['ningún', 'un', 'dos', 'tres', 'cuatro', 'cinco', 'seis'];

const FUENTE_NAVIDAD = '"Mountains of Christmas","Caveat",cursive';

// Nieve fija sobre toda la pantalla: cae sin parar mientras se baja por la página.
// No captura clics, y cada copo lleva una sombra suave para verse también sobre el papel claro.
function Nieve(){
  const mobile = useIsMobile(700);
  const [copos] = React.useState(() => Array.from({ length:90 }, (_, i) => ({
    id:     i,
    x:      Math.random() * 100,
    forma:  i % 6 === 0,                       // uno de cada seis es un copo dibujado
    size:   i % 6 === 0 ? 11 + Math.random() * 7 : 3 + Math.random() * 4,
    dur:    8 + Math.random() * 9,
    delay:  -Math.random() * 17,               // negativo: ya hay nieve cayendo al entrar
    deriva: (Math.random() - 0.5) * 80,
    op:     0.5 + Math.random() * 0.45,
  })));
  // en móvil, menos copos: misma sensación con menos trabajo para el teléfono
  const visibles = mobile ? copos.filter((_, i) => i % 2 === 0) : copos;

  return (
    <div aria-hidden="true" className="nieve">
      {visibles.map(c => {
        const estilo = {
          left:`${c.x}%`, opacity:c.op,
          animationDuration:`${c.dur}s`, animationDelay:`${c.delay}s`, '--deriva':`${c.deriva}px`,
        };
        return c.forma
          ? <span key={c.id} className="copo copo-forma" style={estilo}><CopoNieve size={c.size} color="#fff"/></span>
          : <span key={c.id} className="copo" style={{ ...estilo, width:c.size, height:c.size }}/>;
      })}
    </div>
  );
}

// Cabecera de sección navideña: misma estructura que <SectionHeader>, título en letra de Navidad
function CabeceraNavidad({ eyebrow, title, subtitle, claro = false }){
  const tinta = claro ? XMAS.nieve : XMAS.pino;
  return (
    <div style={{ textAlign:'center', maxWidth:720, margin:'0 auto 44px', padding:'0 8px' }}>
      <div style={{ display:'inline-flex', alignItems:'center', gap:10, marginBottom:10 }}>
        <CopoNieve size={14} color={claro ? XMAS.oroClaro : XMAS.rojo}/>
        <span style={{ font:'500 13px "Caveat"', letterSpacing:'.3em', textTransform:'uppercase', color: claro ? XMAS.oroClaro : XMAS.rojo }}>
          {eyebrow}
        </span>
        <CopoNieve size={14} color={claro ? XMAS.oroClaro : XMAS.rojo}/>
      </div>
      <h2 style={{ margin:0, font:`700 clamp(40px,7vw,72px)/1.05 ${FUENTE_NAVIDAD}`, color:tinta }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{ margin:'12px 0 0', font:'italic 400 clamp(15px,2vw,17px)/1.5 "Fraunces"', color: claro ? 'rgba(253,251,243,.85)' : SCRAP.inkSoft }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

// Post-it de un deseo: tapado hasta que se toca su bola
function Deseo({ i, texto, abierto, color }){
  const papel = PAPELES_DESEO[i % PAPELES_DESEO.length];

  if(!abierto) return (
    <div style={{
      minHeight:112, padding:'16px 18px', display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center', gap:8, textAlign:'center',
      border:'1.5px dashed rgba(241,207,122,.35)', borderRadius:2,
      color:'rgba(253,251,243,.55)', font:'500 17px "Caveat"',
    }}>
      <span style={{ width:14, height:14, borderRadius:'50%', background:color, boxShadow:`0 0 8px ${color}` }}/>
      deseo nº {String(i + 1).padStart(2, '0')} · toca su bola
    </div>
  );

  return (
    <div className="deseo-in" style={{
      position:'relative', minHeight:112, padding:'20px 18px 18px',
      background:papel.bg, color:SCRAP.ink, textAlign:'left',
      boxShadow:'0 6px 18px rgba(0,0,0,.3)',
      '--rot':`${[-1.4, 1.1, -.6, 1.3, -1, .7][i % 6]}deg`, transform:'rotate(var(--rot))',
    }}>
      <Tape left="30px" top="-9px" w={54} rot={i % 2 ? 6 : -8} color={cintaBaston(papel.cinta)}/>
      {i % 3 === 0 && <Acebo size={34} rot={18} style={{ position:'absolute', right:-8, top:-14 }}/>}
      <div style={{ font:'600 12px "Caveat"', letterSpacing:'.25em', textTransform:'uppercase', color:XMAS.rojo, marginBottom:4 }}>
        deseo nº {String(i + 1).padStart(2, '0')}
      </div>
      <div style={{ font:'500 22px/1.2 "Caveat"' }}>{texto}</div>
    </div>
  );
}

// Polaroid con su hueco vacío, mismo marco que <Polaroid>
function PolaroidVacia({ w, h, rot, tapeRot, tape }){
  return (
    <div style={{
      position:'relative', width:w, padding:'10px 10px 38px',
      background:SCRAP.paperLight, transform:`rotate(${rot}deg)`,
      boxShadow:'0 6px 18px rgba(60,40,20,.18), 0 1px 2px rgba(60,40,20,.1)',
    }}>
      <Tape rot={tapeRot} color={cintaBaston(tape)}/>
      <div style={{
        height:h, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:6,
        textAlign:'center', background:'#ece4cf', border:`1.5px dashed ${XMAS.pino}40`,
        font:'500 17px/1.15 "Caveat"', color:XMAS.pino + 'aa',
      }}>
        <CopoNieve size={26} color={XMAS.pino} opacity={.35}/>
        aquí va<br/>una foto
      </div>
    </div>
  );
}

function FotosNavidad(){
  const pequeno = useIsMobile(380);
  const mobile  = useIsMobile(700);
  // en móvil caben dos por fila: el ancho sale del espacio libre, no de un número fijo
  const w = pequeno ? 128 : mobile ? 150 : 210;
  const h = pequeno ? 136 : mobile ? 160 : 220;
  return (
    // fondo liso (sin el degradado de .paper) para que empalme con el montón de nieve
    <section className="grain" style={{ position:'relative', padding:'80px 6vw 80px', overflow:'hidden', background:SCRAP.paper }}>
      {/* adornos sueltos por el papel; en móvil, pegados a las esquinas para no pisar el título */}
      <Acebo size={mobile ? 40 : 64} rot={-20} style={{ position:'absolute', left:mobile ? 6 : '4%', top:mobile ? 44 : 40, opacity:.9 }}/>
      <Acebo size={mobile ? 38 : 52} rot={25}  style={{ position:'absolute', right:mobile ? 6 : '5%', bottom:mobile ? 14 : 50, opacity:.9 }}/>
      {!mobile && <>
        <CopoNieve size={34} color={XMAS.pino} opacity={.18} rot={10} style={{ position:'absolute', right:'10%', top:70 }}/>
        <CopoNieve size={26} color={XMAS.rojo} opacity={.2}  style={{ position:'absolute', left:'9%', bottom:80 }}/>
      </>}

      <div style={{ position:'relative', maxWidth:1000, margin:'0 auto' }}>
        <CabeceraNavidad
          eyebrow="álbum · navidad 2026"
          title="nuestras fotos"
          subtitle="Las de estas fiestas, para que se queden aquí guardadas."
        />
        <div style={{
          display:'flex', flexWrap:'wrap', justifyContent:'center',
          gap: mobile ? '28px 12px' : '40px 34px',
        }}>
          {FOTOS_NAVIDAD.map((f, i) => f.src
            ? <Polaroid key={i} seed={`navidad-${i}`} src={f.src} caption={f.caption}
                w={w} h={h} rot={f.rot} tapeRot={f.tapeRot} tapeColor={cintaBaston(f.tape)}/>
            : <PolaroidVacia key={i} w={w} h={h} rot={f.rot} tapeRot={f.tapeRot} tape={f.tape}/>
          )}
        </div>
      </div>
    </section>
  );
}

// Caja de regalo pulsable: verde con lazo dorado, sobre el papel de regalo rojo
function Regalo({ onAbrir }){
  return (
    <button className="regalo" onClick={onAbrir} aria-label="abrir el regalo" style={{
      background:'none', border:0, padding:0, cursor:'pointer',
      display:'inline-flex', flexDirection:'column', alignItems:'center', gap:16,
    }}>
      <svg width="170" height="160" viewBox="0 0 170 160" aria-hidden="true" style={{ overflow:'visible' }}>
        <ellipse cx="85" cy="150" rx="70" ry="7" fill="#000" opacity=".18"/>
        <rect x="22" y="64" width="126" height="84" fill={XMAS.pino} stroke={XMAS.pinoOsc}/>
        <rect x="22" y="64" width="63"  height="84" fill="#000" opacity=".1"/>
        {/* lunares del papel */}
        {[[38,84],[62,118],[118,80],[132,124],[44,136],[106,134]].map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="3" fill={XMAS.nieve} opacity=".35"/>
        ))}
        <rect x="14" y="46" width="142" height="24" fill={XMAS.pinoClaro} stroke={XMAS.pinoOsc}/>
        <rect x="76" y="46" width="18" height="102" fill={XMAS.oro}/>
        <path d="M 85 46 C 62 18, 34 26, 44 42 C 52 52, 74 50, 85 46 Z" fill={XMAS.oro} stroke="#a77a26"/>
        <path d="M 85 46 C 108 18, 136 26, 126 42 C 118 52, 96 50, 85 46 Z" fill={XMAS.oro} stroke="#a77a26"/>
        <circle cx="85" cy="45" r="7" fill={XMAS.oroClaro} stroke="#a77a26"/>
        <rect x="120" y="58" width="30" height="20" rx="2" fill={XMAS.nieve} transform="rotate(14 135 68)"/>
        <text x="135" y="72" textAnchor="middle" transform="rotate(14 135 68)"
              style={{ font:'600 11px "Caveat"', fill:XMAS.rojo }}>Josy</text>
      </svg>
      <span style={{
        background:XMAS.nieve, color:XMAS.rojoOsc, padding:'11px 22px', borderRadius:2,
        font:'600 19px "Caveat"', letterSpacing:'.05em', transform:'rotate(-1deg)',
        boxShadow:`3px 3px 0 ${XMAS.pinoOsc}`,
      }}>
        abrir regalo →
      </span>
    </button>
  );
}

function TarjetaNavidad(){
  const t = TARJETA_NAVIDAD;
  return (
    <div className="tarjeta-in" style={{
      position:'relative', maxWidth:620, margin:'0 auto', padding:'40px clamp(22px,5vw,52px) 52px',
      background:SCRAP.paperLight, color:SCRAP.ink, textAlign:'left',
      boxShadow:'0 24px 60px rgba(0,0,0,.35), 0 3px 10px rgba(0,0,0,.15)',
      backgroundImage:'repeating-linear-gradient(180deg, transparent 0, transparent 31px, rgba(47,107,69,.2) 31px, rgba(47,107,69,.2) 32px)',
    }}>
      <Tape left="50%" top="-12px" w={110} rot={-3} color={cintaBaston(XMAS.rojo)}/>
      <Acebo size={54} rot={-14} style={{ position:'absolute', left:-18, top:-20 }}/>
      {/* interlineado de 32px = el rayado del papel, para que el texto caiga en las líneas */}
      <div style={{ font:'500 14px/32px "Caveat"', color:SCRAP.inkSoft }}>{t.fecha}</div>
      <div style={{ font:'400 22px/32px "Caveat"' }}>
        <p style={{ margin:0 }}>{t.saludo}</p>
        {t.parrafos.map((p, i) => <p key={i} style={{ margin:0 }}>{p}</p>)}
        <p style={{ margin:'32px 0 0', font:'400 22px/32px "Homemade Apple",cursive', color:XMAS.rojo }}>{t.despedida}</p>
        <p style={{ margin:0, font:'500 18px/32px "Caveat"', color:SCRAP.inkSoft }}>{t.firma}</p>
      </div>
      <CopoNieve size={34} color={XMAS.pino} opacity={.5} rot={12}
        style={{ position:'absolute', right:24, bottom:22 }}/>
    </div>
  );
}

function Navidad({ onBack }){
  const [abiertas, setAbiertas] = React.useState(() => new Set());
  const [regalo,   setRegalo]   = React.useState(false);
  const [confeti,  setConfeti]  = React.useState(false);
  const mobile = useIsMobile(700);

  const abrir = i => setAbiertas(prev => prev.has(i) ? prev : new Set(prev).add(i));
  // tantos deseos como bolas caben en el árbol, ni uno más
  const deseos = DESEOS.slice(0, ARBOL_BOLAS.length);
  const todas  = deseos.length > 0 && abiertas.size === deseos.length;

  const abrirRegalo = () => { setRegalo(true); setConfeti(true); };

  return (
    <>
      {/* ---------- noche nevada con el árbol ---------- */}
      <section style={{
        position:'relative', overflow:'hidden', padding:'96px 6vw 120px', textAlign:'center',
        background:`radial-gradient(ellipse at 50% 0%, #24503a 0%, ${XMAS.pino} 45%, ${XMAS.pinoOsc} 100%)`,
        color:XMAS.nieve,
      }}>
        <GuirnaldaLuces tramos={mobile ? 2 : 4} porTramo={mobile ? 5 : 5}/>
        <Acebo size={mobile ? 48 : 70} rot={-25} style={{ position:'absolute', left:'3%', top:mobile ? 52 : 60 }}/>
        <Acebo size={mobile ? 48 : 70} rot={25}  style={{ position:'absolute', right:'3%', top:mobile ? 52 : 60, transform:'scaleX(-1) rotate(25deg)' }}/>
        {!mobile && <>
          <CopoNieve size={46} opacity={.16} rot={8}  style={{ position:'absolute', left:'12%', top:'38%' }}/>
          <CopoNieve size={34} opacity={.14} rot={-6} style={{ position:'absolute', right:'14%', top:'30%' }}/>
          <CopoNieve size={58} opacity={.1}  rot={20} style={{ position:'absolute', right:'9%', top:'62%' }}/>
          <CopoNieve size={30} opacity={.14}          style={{ position:'absolute', left:'8%', top:'70%' }}/>
        </>}

        <div style={{ position:'relative', maxWidth:880, margin:'0 auto' }}>
          <div style={{ font:'600 14px "Caveat"', letterSpacing:'.3em', textTransform:'uppercase', color:XMAS.oroClaro, marginBottom:6 }}>
            ✦ navidad · 2026 ✦
          </div>
          <h1 style={{ margin:0, font:`700 clamp(52px,10vw,112px)/1 ${FUENTE_NAVIDAD}`, color:XMAS.nieve,
                       textShadow:'0 3px 0 rgba(0,0,0,.18)' }}>
            Feliz Navidad,
          </h1>
          <div style={{ font:'400 clamp(40px,7vw,80px)/1.35 "Homemade Apple",cursive', color:XMAS.oroClaro, marginTop:-4 }}>
            Josy
          </div>
          <p style={{
            margin:'26px auto 34px', maxWidth:460, textWrap:'balance',
            font:'italic 300 clamp(15px,2.2vw,18px)/1.55 "Fraunces"', color:'rgba(253,251,243,.82)',
          }}>
            este año el árbol esconde {NUMEROS[deseos.length]} {deseos.length === 1 ? 'deseo' : 'deseos'} para ti.
            {deseos.length === 1 ? ' toca la bola para descubrirlo.' : ' toca las bolas para descubrirlos.'}
          </p>

          <ArbolNavidad cantidad={deseos.length} abiertas={abiertas} onAbrir={abrir}/>

          <div aria-live="polite" style={{ marginTop:26, font:'600 21px "Caveat"', color: todas ? XMAS.oroClaro : 'rgba(253,251,243,.78)' }}>
            {todas
              ? '¡los encontraste todos! baja, que hay un regalo ↓'
              : `${abiertas.size} de ${deseos.length} ${deseos.length === 1 ? 'deseo descubierto' : 'deseos descubiertos'}`}
          </div>

          <div style={{
            marginTop:34, display:'grid', gap:'24px 24px',
            gridTemplateColumns:'repeat(auto-fit, minmax(min(220px, 100%), 1fr))',
          }}>
            {deseos.map((d, i) => (
              <Deseo key={i} i={i} texto={d} abierto={abiertas.has(i)} color={ARBOL_BOLAS[i].color}/>
            ))}
          </div>
        </div>

        <BancoNieve color={SCRAP.paper}/>
      </section>

      {/* ---------- álbum ---------- */}
      <FotosNavidad/>

      {/* ---------- regalo, sobre papel de regalo ---------- */}
      <section className="papel-regalo" style={{ position:'relative', padding:'90px 6vw 110px', textAlign:'center' }}>
        <div aria-hidden="true" style={{ position:'absolute', left:0, right:0, top:0, height:12, background:RAYAS_BASTON }}/>
        <div style={{ position:'relative', maxWidth:880, margin:'0 auto' }}>
          <CabeceraNavidad claro
            eyebrow="por último · un regalo"
            title="debajo del árbol"
            subtitle="Ábrelo, que no muerde."
          />
          {regalo ? <TarjetaNavidad/> : <Regalo onAbrir={abrirRegalo}/>}
        </div>
      </section>

      <footer style={{
        position:'relative', padding:'40px 6vw 84px', textAlign:'center', background:XMAS.pinoOsc,
        font:'500 21px "Caveat"', color:'rgba(253,251,243,.85)',
      }}>
        <div aria-hidden="true" style={{ position:'absolute', left:0, right:0, top:0, height:12, background:RAYAS_BASTON }}/>
        <div style={{ font:`700 28px ${FUENTE_NAVIDAD}`, color:XMAS.oroClaro, marginBottom:4 }}>Felices fiestas</div>
        hecha por Renzo para Joselyn · Navidad 2026 {'<3'}
      </footer>

      <Nieve/>
      <Volver onBack={onBack}/>
      <Confetti active={confeti} onDone={() => setConfeti(false)}/>
    </>
  );
}

Object.assign(window, { Navidad });
