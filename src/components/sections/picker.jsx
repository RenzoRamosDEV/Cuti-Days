// Pantalla de elección — post-its para escoger destino después del login

// Margarita en miniatura — el doodle 'flower' a este tamaño se lee como una cruz
function MiniFlor({ size = 30 }){
  return (
    <svg width={size} height={size} viewBox="-20 -20 40 40" aria-hidden="true">
      {Array.from({ length:8 }, (_, i) => (
        <ellipse key={i} cx="0" cy="-11" rx="4" ry="7.5"
                 fill="#e3b34a" stroke="#b98a2c" strokeWidth=".8"
                 transform={`rotate(${i * 45})`}/>
      ))}
      <circle r="5" fill="#8a5f26"/>
    </svg>
  );
}

// Arbolito en miniatura para el post-it de Navidad
function MiniArbol({ size = 30 }){
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
      <polygon points="15,4 22,14 8,14" fill="#3f7a4a"/>
      <polygon points="15,9 25,23 5,23" fill="#2f5d3a"/>
      <rect x="13" y="23" width="4" height="5" fill="#6b4423"/>
      <circle cx="12" cy="18" r="1.6" fill="#c54a3a"/>
      <circle cx="18" cy="15" r="1.6" fill="#e3b34a"/>
      <circle cx="15" cy="3.5" r="2.2" fill="#e3b34a"/>
    </svg>
  );
}

// Fuegos artificiales en miniatura para el post-it de Año Nuevo
function MiniFuegos({ size = 30 }){
  const rayos = (cx, cy, r, n, color) => Array.from({ length:n }, (_, i) => {
    const a = i * 2 * Math.PI / n;
    return <path key={i} d={`M ${cx + Math.cos(a)*r*0.35} ${cy + Math.sin(a)*r*0.35} L ${cx + Math.cos(a)*r} ${cy + Math.sin(a)*r}`}
                 stroke={color} strokeWidth="1.6" strokeLinecap="round"/>;
  });
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-hidden="true">
      {rayos(12, 12, 10, 10, '#e3b34a')}
      {rayos(23, 20, 6, 8, '#c54a3a')}
      <circle cx="12" cy="12" r="1.6" fill="#e3b34a"/>
      <circle cx="23" cy="20" r="1.2" fill="#c54a3a"/>
      <circle cx="6" cy="25" r="1" fill="#4a6fa5"/>
    </svg>
  );
}

// Un post-it pulsable: papel de color, washi tape y un doodle arriba
function PostIt({ bg, rot, tapeColor, tapeRot, doodle, doodleColor, eyebrow, nota, title, subtitle, onClick, bloqueado = false, aviso = <>página en<br/>mantenimiento :)</> }){
  const [hover, setLift] = React.useState(false);
  const lift = hover && !bloqueado;   // bloqueado: ni se levanta ni se puede abrir

  return (
    <button
      onClick={bloqueado ? undefined : onClick}
      disabled={bloqueado}
      aria-disabled={bloqueado}
      title={bloqueado ? 'todavía no se puede abrir' : undefined}
      onMouseEnter={() => setLift(true)}
      onMouseLeave={() => setLift(false)}
      onFocus={() => setLift(true)}
      onBlur={() => setLift(false)}
      style={{
        position:'relative', width:250, minHeight:250, padding:'34px 24px 28px',
        display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:6,
        background: bloqueado ? '#e6e3dd' : bg, border:0, borderRadius:2,
        cursor: bloqueado ? 'not-allowed' : 'pointer', textAlign:'center', color:'inherit',
        transform:`rotate(${lift ? 0 : rot}deg) translateY(${lift ? -10 : 0}px)`,
        boxShadow: lift
          ? '0 18px 38px rgba(60,40,20,.26), 0 2px 4px rgba(60,40,20,.12)'
          : '0 6px 18px rgba(60,40,20,.18), 0 1px 2px rgba(60,40,20,.1)',
        transition:'transform .22s ease, box-shadow .22s ease',
      }}>
      <Tape left="50%" top="-9px" w={86} rot={tapeRot} color={bloqueado ? 'rgba(140,140,140,.4)' : tapeColor}/>

      {/* contenido en gris mientras está bloqueado (el mini post-it de aviso queda fuera del filtro) */}
      <div style={{
        display:'flex', flexDirection:'column', alignItems:'center', gap:6,
        filter: bloqueado ? 'grayscale(1)' : 'none', opacity: bloqueado ? .5 : 1,
      }}>
      <div style={{ marginBottom:4, lineHeight:0 }}>
        {doodle === 'flor'  ? <MiniFlor/>
         : doodle === 'arbol' ? <MiniArbol/>
         : doodle === 'fuegos' ? <MiniFuegos/>
         : <Doodle type={doodle} size={30} color={doodleColor}/>}
      </div>

      <div style={{ font:'500 12px "Caveat"', letterSpacing:'.28em', textTransform:'uppercase', color:SCRAP.red }}>
        {eyebrow}
      </div>
      {/* nota corta bajo el mes y el año, opcional */}
      {nota && (
        <div style={{ font:'500 16px/1 "Caveat"', color:SCRAP.inkSoft, marginTop:-2 }}>
          {nota}
        </div>
      )}
      <div style={{ font:'600 30px/1.05 "Caveat"', color:SCRAP.ink }}>
        {title}
      </div>
      <div style={{ font:'italic 400 14px/1.45 "Fraunces"', color:SCRAP.inkSoft, maxWidth:180 }}>
        {subtitle}
      </div>
      </div>

      {bloqueado && (
        <div style={{
          position:'absolute', right:-18, top:22, width:118, padding:'14px 10px 10px',
          background:'#ffe27a', transform:'rotate(7deg)',
          boxShadow:'0 4px 10px rgba(60,40,20,.25)',
          display:'flex', flexDirection:'column', alignItems:'center', gap:4,
        }}>
          <Tape left="50%" top="-7px" w={44} rot={-6} color="rgba(197,74,58,.5)"/>
          <svg width="26" height="24" viewBox="0 0 26 24" aria-hidden="true">
            <path d="M13 2 L24.5 22 H1.5 Z" fill="#f2b233" stroke="#7a4a0c" strokeWidth="1.6" strokeLinejoin="round"/>
            <path d="M13 9 V15" stroke="#3a2410" strokeWidth="2.4" strokeLinecap="round"/>
            <circle cx="13" cy="18.6" r="1.4" fill="#3a2410"/>
          </svg>
          <div style={{ font:'600 17px/1.05 "Caveat"', color:SCRAP.ink }}>
            {aviso}
          </div>
        </div>
      )}
    </button>
  );
}

function Picker({ onPick }){
  const mobile = useIsMobile(700);

  return (
    <div className="paper grain" style={{
      position:'relative', minHeight:'100vh', display:'flex', flexDirection:'column',
      alignItems:'center', justifyContent:'center', gap:mobile ? 44 : 56,
      padding:'56px 6vw', background:SCRAP.paper,
    }}>
      <div style={{ textAlign:'center' }}>
        <div style={{ font:'500 13px "Caveat"', letterSpacing:'.3em', textTransform:'uppercase', color:SCRAP.red, marginBottom:6 }}>
          hola Joselyn
        </div>
        <h1 style={{ margin:0, font:'italic 300 clamp(38px,7vw,60px) "Fraunces"', color:SCRAP.ink }}>
          ¿qué abrimos hoy?
        </h1>
      </div>

      <div style={{
        display:'flex', flexDirection: mobile ? 'column' : 'row', flexWrap:'wrap',
        justifyContent:'center', gap: mobile ? 40 : '48px 40px', alignItems:'center',
      }}>
        <PostIt
          bg={SCRAP.paperLight} rot={-2} tapeColor="rgba(197,74,58,.45)" tapeRot={-4}
          doodle="heart" doodleColor={SCRAP.red}
          eyebrow="mayo · 2026"
          nota="tu cumpleaños"
          title={<>19 años<br/>contigo</>}
          subtitle="recuerdos, vídeo y la carta"
          onClick={() => onPick('cumple')}
          bloqueado   // ✎ quitar cuando esté lista
        />
        <PostIt
          bg="#f7de8c" rot={2} tapeColor="rgba(93,122,79,.42)" tapeRot={5}
          doodle="flor"
          eyebrow="septiembre · 2026"
          nota="para ti"
          title={<>Tus flores<br/>amarillas</>}
          subtitle="amor, alegría y sueños"
          onClick={() => onPick('flores')}
        />
        <PostIt
          bg="#dbe8d6" rot={-1.5} tapeColor={cintaBaston()} tapeRot={-3}
          doodle="arbol"
          eyebrow="diciembre · 2026"
          title={<>Navidad<br/>2026</>}
          subtitle="una foto, dos vídeos y un regalo"
          onClick={() => onPick('navidad')}
        />
        <PostIt
          bg="#dde4f0" rot={2.5} tapeColor="rgba(74,111,165,.4)" tapeRot={4}
          doodle="fuegos"
          eyebrow="31 dic · 2026"
          title={<>Feliz Año<br/>Nuevo</>}
          subtitle="2026 – 2027"
          bloqueado   // ✎ quitar cuando exista la página
          aviso={<>próximamente<br/>:)</>}
        />
      </div>
    </div>
  );
}

// Vuelta a la pantalla de elección — fija abajo a la izquierda para no chocar
// con la cabecera del hero ni perderse al hacer scroll
function Volver({ onBack }){
  const [hover, setHover] = React.useState(false);

  return (
    <button
      onClick={onBack}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position:'fixed', left:20, bottom:20, zIndex:80,
        background: hover ? SCRAP.ink : SCRAP.paperLight,
        color: hover ? SCRAP.paper : SCRAP.inkSoft,
        border:`1.5px solid ${SCRAP.inkSoft}44`, borderRadius:2,
        padding:'8px 14px', cursor:'pointer',
        font:'500 17px "Caveat"', letterSpacing:'.04em',
        boxShadow:'0 4px 12px rgba(60,40,20,.14)',
        transition:'background .2s, color .2s',
      }}>
      ← volver
    </button>
  );
}

Object.assign(window, { Picker, Volver });
