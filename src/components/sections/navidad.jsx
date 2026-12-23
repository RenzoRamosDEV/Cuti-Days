// Página de Navidad 2026 — saludo con polaroid, dos vídeos, una nota y un regalo

// ✎ Los dos vídeos: pon la ruta del fichero en `src` (p. ej. 'src/assets/video-1.mp4'),
//   un título en `titulo` y, si quieres, una imagen de portada en `poster`.
//   Mientras `src` esté vacío, sale el hueco esperando su vídeo.
const VIDEOS_NAVIDAD = [
  { src:'src/assets/navidad-video-1.mp4', poster:'', titulo:'', rot:-1.5, tape:XMAS.rojo      },
  { src:'src/assets/navidad-video-2.mp4', poster:'', titulo:'', rot: 1.5, tape:XMAS.pinoClaro },
];

// ✎ La nota de la sección de encima del regalo: escribe aquí tu mensaje.
//   Cada elemento de `parrafos` es un párrafo.
const NOTA_NAVIDAD = {
  fecha:     '24 de diciembre de 2026',
  saludo:    'Holaaaa Jositaaaaaaa!',
  parrafos: [
    'Feliz Navidad, dejo esta cartita sin mucha vaina xD, solo para recordarte que te quiero mucho, y recordarte que cada Navidad que pasa la veo como un año menos en el cual estaremos separados!! Así que en las próximas Navidades ya podremos pasarlas juntos siempreeeee!',
  ],
  despedida: 'FELIZ NAVIDAD PARA TODOS USTEDES DIJO ARCÁNGEL XD',   // vacío ('') para no poner nada
  firma:     '— Renzo',
};

// ✎ Lo que sale al abrir el regalo: la imagen y el texto de encima
const REGALO_NAVIDAD = {
  imagen: 'src/assets/navidad-regalo.png',
  texto:  'este regalo es para ti',
};

// ✎ Foto de Navidad 2026: la polaroid grande junto al "Feliz Navidad".
//   Pega la URL en `src` y escribe el pie en `caption`.
//   Mientras `src` esté vacío, la polaroid sale en blanco esperando su foto.
const FOTO_NAVIDAD = { src:'src/assets/navidad-2026.jpg', caption:'Feliz Navidad Jositaaaa!', rot:4, tapeRot:-5, tape:XMAS.rojo };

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

// ✎ Canción de fondo de la página
// El volumen va metido en el propio fichero (ya está al 1 %): en iPhone y algunos Android el
// navegador ignora el volumen que pone la página y lo reproduce siempre al máximo, así que
// bajarlo en el fichero es lo único que suena igual en PC y en móvil.
const MUSICA_NAVIDAD = 'src/assets/navidad-musica.m4a?v=4';   // sube el número al cambiar la canción

// Música: suena siempre de fondo desde que se entra. Cuando empieza un vídeo se para,
// y cuando el vídeo acaba vuelve a sonar. Un botón fijo abajo a la derecha la silencia
// si se quiere; el volumen es fijo (va en el fichero). Se para al salir de la página.
function Musica(){
  const audio = React.useRef(null);
  const silenciada = React.useRef(false);   // lo que ha elegido con el botón
  const enVideo    = React.useRef(false);   // hay un vídeo sonando
  const [sonando, setSonando] = React.useState(false);
  const [mute,    setMute]    = React.useState(false);

  const intentar = () => {
    const a = audio.current;
    if(!a || silenciada.current || enVideo.current) return;
    a.play().then(() => setSonando(true)).catch(() => setSonando(false));
  };
  const parar = () => { audio.current?.pause(); setSonando(false); };

  React.useEffect(() => {
    const a = new Audio(MUSICA_NAVIDAD);
    a.loop = true; a.preload = 'auto';   // volumen: el del fichero
    audio.current = a;

    // se entra aquí con un clic, así que normalmente el navegador deja sonar ya;
    // si no, arranca con el primer toque o tecla en la página
    intentar();
    const primerToque = () => { if(a.paused) intentar(); };
    window.addEventListener('pointerdown', primerToque);
    window.addEventListener('keydown', primerToque);

    const alEmpezarVideo = () => { enVideo.current = true;  parar(); };
    const alAcabarVideo  = () => { enVideo.current = false; intentar(); };
    window.addEventListener('navidad:video', alEmpezarVideo);
    window.addEventListener('navidad:video-fin', alAcabarVideo);

    return () => {
      a.pause(); audio.current = null;
      window.removeEventListener('pointerdown', primerToque);
      window.removeEventListener('keydown', primerToque);
      window.removeEventListener('navidad:video', alEmpezarVideo);
      window.removeEventListener('navidad:video-fin', alAcabarVideo);
    };
  }, []);

  const alternar = () => {
    silenciada.current = !silenciada.current;
    setMute(silenciada.current);
    if(silenciada.current) parar(); else intentar();
  };

  return (
    <div style={{
      position:'fixed', right:20, bottom:20, zIndex:80,
      display:'flex', alignItems:'center', padding:'6px',
      background:SCRAP.paperLight, border:`1.5px solid ${SCRAP.inkSoft}44`, borderRadius:2,
      boxShadow:'0 4px 12px rgba(60,40,20,.14)',
    }}
      onPointerDown={e => e.stopPropagation()}>   {/* que el "primer toque" no la arranque justo al tocar los controles */}
      <button onClick={alternar}
        aria-label={mute ? 'poner la música' : 'quitar la música'} aria-pressed={!mute}
        title={mute ? 'poner la música' : 'quitar la música'}
        style={{
          background:'none', border:0, padding:4, cursor:'pointer', color:SCRAP.inkSoft,
          display:'flex', lineHeight:0,
        }}>
        {/* bocina; con la música quitada, encima el círculo de prohibido */}
        <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 9.5 H7.5 L12 5.5 V18.5 L7.5 14.5 H4 Z" fill="currentColor" fillOpacity=".15"/>
          {mute
            ? <>
                <circle cx="12" cy="12" r="10.2" strokeWidth="2"/>
                <path d="M4.8 4.8 L19.2 19.2" strokeWidth="2"/>
              </>
            : <>
                <path d="M15 9.2 C16.2 10.8 16.2 13.2 15 14.8"/>
                <path d="M17.6 6.8 C20.2 9.8 20.2 14.2 17.6 17.2"/>
              </>}
        </svg>
      </button>
    </div>
  );
}

// Muñequitos con gorro de Papá Noel repartidos por los laterales del fondo.
// `lado` izquierda/derecha, `top` en % de la sección, `n` = src/assets/munecos/muneco-NN.png
const MUNECOS_ARBOL = [
  { n: 1, lado:'left',  top:14, size:118, rot:-6 },
  { n: 7, lado:'right', top:17, size:112, rot: 5 },
  { n: 3, lado:'left',  top:30, size:108, rot: 4 },
  { n:10, lado:'right', top:33, size:110, rot:-4 },
  { n: 6, lado:'left',  top:46, size:120, rot:-3 },
  { n: 4, lado:'right', top:49, size:106, rot: 6 },
  { n: 8, lado:'left',  top:62, size:110, rot: 5 },
  { n:13, lado:'right', top:65, size:104, rot:-5 },
  { n:11, lado:'left',  top:79, size:112, rot:-4 },
  { n: 2, lado:'right', top:81, size:108, rot: 4 },
];
const MUNECOS_REGALO = [
  { n: 5, lado:'left',  top:12, size:118, rot:-5 },
  { n: 9, lado:'right', top:16, size:116, rot: 5 },
  { n:12, lado:'left',  top:58, size:112, rot: 4 },
  { n:14, lado:'right', top:62, size:110, rot:-4 },
];

function Munecos({ items }){
  const mobile = useIsMobile(700);

  // en móvil no hay laterales libres: se reparten al azar por todo el fondo.
  // Cada muñeco tiene su franja de altura (para que no se amontonen) y dentro de ella
  // una posición y un giro aleatorios; cambia cada vez que se entra en la página.
  const [azar] = React.useState(() => {
    const orden = items.map((_, i) => i).sort(() => Math.random() - 0.5);
    return items.map((_, i) => {
      const franja = orden[i];
      return {
        top:  (franja + 0.1 + Math.random() * 0.7) / items.length * 94 + 2,   // % de la sección
        left: (franja % 2 ? 50 : 0) + Math.random() * 34,                      // alterna mitades
        rot:  (Math.random() - 0.5) * 30,
        esc:  0.48 + Math.random() * 0.14,
      };
    });
  });

  return (
    <div aria-hidden="true" style={{ position:'absolute', inset:0, pointerEvents:'none', overflow:'hidden' }}>
      {items.map((m, i) => {
        const r = azar[i];
        const pos = mobile
          ? { top:`${r.top}%`, left:`${r.left}%`, width:Math.round(m.size * r.esc), transform:`rotate(${r.rot}deg)` }
          : { top:`${m.top}%`, [m.lado]:'max(1.5vw, calc(50% - 720px))', width:m.size, transform:`rotate(${m.rot}deg)` };
        return (
          <img key={m.n} className="muneco" alt="" loading="lazy" decoding="async"
            src={`src/assets/munecos/muneco-${String(m.n).padStart(2, '0')}.png`}
            style={{
              position:'absolute', height:'auto', ...pos,
              animationDelay:`${-(i * 0.7) % 4}s`,
              filter:'drop-shadow(0 6px 8px rgba(0,0,0,.28))',
            }}/>
        );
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

// Reproductor de vídeo con marco de papel y cinta, como las polaroids.
// Al darle al play la música de fondo se calla (y vuelve al acabar el vídeo), y el otro vídeo se pausa.
function VideoNavidad({ v, ancho }){
  const video = React.useRef(null);
  // hasta el primer play el vídeo va tapado con papel de regalo
  const [destapado, setDestapado] = React.useState(false);
  const destapar = () => { setDestapado(true); video.current?.play().catch(() => {}); };
  const avisar = e => {
    window.dispatchEvent(new Event('navidad:video'));
    // y si el otro vídeo estaba sonando, se pausa
    document.querySelectorAll('video').forEach(otro => { if(otro !== e.currentTarget) otro.pause(); });
  };
  return (
    <figure style={{
      position:'relative', margin:0, width:ancho, maxWidth:'100%', padding:'12px 12px 14px',
      background:SCRAP.paperLight, transform:`rotate(${v.rot}deg)`,
      boxShadow:'0 14px 34px rgba(0,0,0,.35), 0 2px 6px rgba(0,0,0,.15)',
    }}>
      <Tape left="50%" top="-10px" w={84} rot={v.rot * -3} color={cintaBaston(v.tape)}/>
      {v.src
        ? <div style={{ position:'relative' }}>
            <video ref={video} src={v.src} poster={v.poster || undefined} controls={destapado} playsInline preload="metadata" onPlay={avisar}
              onEnded={() => window.dispatchEvent(new Event('navidad:video-fin'))}
              style={{ display:'block', width:'100%', aspectRatio:'16 / 9', background:'#000', objectFit:'contain' }}/>
            {!destapado && (
              <button onClick={destapar} aria-label="ver el vídeo" className="papel-regalo tapa-video" style={{
                position:'absolute', inset:0, border:0, padding:0, cursor:'pointer',
                display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', gap:10,
              }}>
                {/* cinta dorada en cruz, como un regalo */}
                <span aria-hidden="true" style={{ position:'absolute', top:0, bottom:0, left:'50%', width:16, marginLeft:-8, background:XMAS.oro }}/>
                <span aria-hidden="true" style={{ position:'absolute', left:0, right:0, top:'50%', height:16, marginTop:-8, background:XMAS.oro }}/>
                <span className="boton-play" style={{
                  position:'relative', width:72, height:72, borderRadius:'50%',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  background:XMAS.nieve, boxShadow:`0 0 0 5px ${XMAS.oroClaro}, 0 8px 20px rgba(0,0,0,.35)`,
                }}>
                  <svg width="30" height="30" viewBox="0 0 30 30" aria-hidden="true">
                    <path d="M10 6 L25 15 L10 24 Z" fill={XMAS.rojo}/>
                  </svg>
                </span>
                <span style={{
                  position:'relative', background:XMAS.nieve, color:XMAS.rojoOsc, padding:'4px 14px', borderRadius:2,
                  font:'600 19px "Caveat"', transform:'rotate(-2deg)', boxShadow:`2px 2px 0 ${XMAS.rojoOsc}`,
                }}>
                  dale al play
                </span>
              </button>
            )}
          </div>
        : <div style={{
            aspectRatio:'16 / 9', display:'flex', flexDirection:'column',
            alignItems:'center', justifyContent:'center', gap:8,
            background:'#ece4cf', border:`1.5px dashed ${XMAS.pino}40`,
            font:'500 19px/1.15 "Caveat"', color:XMAS.pino + 'aa', textAlign:'center',
          }}>
            <svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true">
              <circle cx="23" cy="23" r="21" fill="none" stroke={XMAS.pino} strokeOpacity=".4" strokeWidth="2"/>
              <path d="M19 15 L32 23 L19 31 Z" fill={XMAS.pino} fillOpacity=".45"/>
            </svg>
            aquí va<br/>un vídeo
          </div>}
      {v.titulo && (
        <figcaption style={{ marginTop:10, textAlign:'center', font:'600 20px "Caveat"', color:SCRAP.ink }}>
          {v.titulo}
        </figcaption>
      )}
    </figure>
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

// La polaroid de FOTO_NAVIDAD: con foto si tiene `src`, si no, vacía
function FotoNavidad({ f, i, w, h, style }){
  return (
    <div style={style}>
      {f.src
        ? <Polaroid seed={`navidad-${i}`} src={f.src} caption={f.caption}
            w={w} h={h} rot={f.rot} tapeRot={f.tapeRot} tapeColor={cintaBaston(f.tape)}/>
        : <PolaroidVacia w={w} h={h} rot={f.rot} tapeRot={f.tapeRot} tape={f.tape}/>}
    </div>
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

// Nota en papel rayado, con cinta y acebo, en su propia sección sobre el papel crema
function NotaNavidad(){
  const t = NOTA_NAVIDAD;
  const mobile = useIsMobile(700);
  return (
    <section className="grain" style={{ position:'relative', overflow:'hidden', padding:'70px 6vw 100px', background:SCRAP.paper }}>
      <Acebo size={mobile ? 40 : 64} rot={-20} style={{ position:'absolute', left:mobile ? 6 : '5%', top:mobile ? 20 : 40, opacity:.9 }}/>
      <Acebo size={mobile ? 38 : 52} rot={25}  style={{ position:'absolute', right:mobile ? 6 : '6%', bottom:mobile ? 20 : 50, opacity:.9 }}/>
      <CabeceraNavidad eyebrow="para ti" title="una notita"/>
      <div style={{
        position:'relative', maxWidth:620, margin:'0 auto', padding:'40px clamp(22px,5vw,52px) 52px',
        background:SCRAP.paperLight, color:SCRAP.ink, textAlign:'left', transform:'rotate(-.6deg)',
        boxShadow:'0 18px 44px rgba(60,40,20,.22), 0 3px 10px rgba(60,40,20,.1)',
        backgroundImage:'repeating-linear-gradient(180deg, transparent 0, transparent 31px, rgba(47,107,69,.2) 31px, rgba(47,107,69,.2) 32px)',
      }}>
        <Tape left="50%" top="-12px" w={110} rot={-3} color={cintaBaston(XMAS.rojo)}/>
        <Acebo size={54} rot={-14} style={{ position:'absolute', left:-18, top:-20 }}/>
        {/* interlineado de 32px = el rayado del papel, para que el texto caiga en las líneas */}
        <div style={{ font:'500 14px/32px "Caveat"', color:SCRAP.inkSoft }}>{t.fecha}</div>
        <div style={{ font:'400 22px/32px "Caveat"' }}>
          <p style={{ margin:0 }}>{t.saludo}</p>
          {t.parrafos.map((p, i) => <p key={i} style={{ margin:0 }}>{p}</p>)}
          {t.despedida && (
            <p style={{ margin:'32px 0 0', font:'700 24px/32px "Caveat"', color:XMAS.rojo }}>{t.despedida}</p>
          )}
          {t.firma && <p style={{ margin: t.despedida ? 0 : '32px 0 0', font:'500 18px/32px "Caveat"', color:SCRAP.inkSoft }}>{t.firma}</p>}
        </div>
        <CopoNieve size={34} color={XMAS.pino} opacity={.5} rot={12} style={{ position:'absolute', right:24, bottom:22 }}/>
      </div>
    </section>
  );
}

// Lo que aparece al abrir el regalo: el texto en letra de Navidad y la imagen sin fondo
function RegaloAbierto(){
  const r = REGALO_NAVIDAD;
  return (
    <div className="tarjeta-in" style={{ display:'flex', flexDirection:'column', alignItems:'center', gap:22 }}>
      <div style={{
        position:'relative', background:XMAS.nieve, color:XMAS.rojoOsc, padding:'12px 28px', borderRadius:2,
        font:`700 clamp(30px,5vw,46px)/1.1 ${FUENTE_NAVIDAD}`, transform:'rotate(-2deg)',
        boxShadow:`4px 4px 0 ${XMAS.pinoOsc}`,
      }}>
        <Tape left="50%" top="-10px" w={80} rot={-4} color={cintaBaston(XMAS.pinoClaro)}/>
        {r.texto}
      </div>
      <img src={r.imagen} alt={r.texto} style={{
        width:'min(460px, 88vw)', height:'auto', display:'block',
        filter:'drop-shadow(0 18px 24px rgba(0,0,0,.35))',
      }}/>
    </div>
  );
}

function Navidad({ onBack }){
  const [regalo,   setRegalo]   = React.useState(false);
  const [confeti,  setConfeti]  = React.useState(false);
  const mobile = useIsMobile(700);
  const estrecho = useIsMobile(900);    // sin sitio para la polaroid al lado del título

  const abrirRegalo = () => { setRegalo(true); setConfeti(true); };

  return (
    <>
      {/* ---------- noche nevada: saludo y vídeos ---------- */}
      <section style={{
        position:'relative', overflow:'hidden', padding:'96px 6vw 120px', textAlign:'center',
        background:`radial-gradient(ellipse at 50% 0%, #24503a 0%, ${XMAS.pino} 45%, ${XMAS.pinoOsc} 100%)`,
        color:XMAS.nieve,
      }}>
        <Cielo cantidad={mobile ? 25 : 50}/>
        <Munecos items={MUNECOS_ARBOL}/>
        <GuirnaldaLuces tramos={mobile ? 2 : 4} porTramo={mobile ? 5 : 5}/>
        <Acebo size={mobile ? 48 : 70} rot={-25} style={{ position:'absolute', left:'3%', top:mobile ? 52 : 60 }}/>
        <Acebo size={mobile ? 48 : 70} rot={25}  style={{ position:'absolute', right:'3%', top:mobile ? 52 : 60, transform:'scaleX(-1) rotate(25deg)' }}/>
        {!mobile && <>
          <CopoNieve size={46} opacity={.16} rot={8}  style={{ position:'absolute', left:'12%', top:'38%' }}/>
          <CopoNieve size={34} opacity={.14} rot={-6} style={{ position:'absolute', right:'14%', top:'30%' }}/>
          <CopoNieve size={58} opacity={.1}  rot={20} style={{ position:'absolute', right:'9%', top:'62%' }}/>
          <CopoNieve size={30} opacity={.14}          style={{ position:'absolute', left:'8%', top:'70%' }}/>
        </>}

        {/* cabecera: el saludo y, a su derecha, una polaroid grande (debajo en pantallas estrechas) */}
        <div style={{
          position:'relative', maxWidth:1100, margin:'0 auto 40px',
          display:'flex', flexDirection: estrecho ? 'column' : 'row',
          alignItems:'center', justifyContent:'center', gap: estrecho ? 34 : 'clamp(40px,5vw,80px)',
        }}>
          <div style={{ flex:'0 1 auto', minWidth:0 }}>
            <div style={{ font:'600 14px "Caveat"', letterSpacing:'.3em', textTransform:'uppercase', color:XMAS.oroClaro, marginBottom:6 }}>
              ✦ navidad · 2026 ✦
            </div>
            <h1 style={{ margin:0, font:`700 clamp(52px,8.5vw,108px)/1 ${FUENTE_NAVIDAD}`, color:XMAS.nieve,
                         textShadow:'0 3px 0 rgba(0,0,0,.18)' }}>
              Feliz Navidad,
            </h1>
            <div style={{ font:`700 clamp(52px,8.5vw,108px)/1.05 ${FUENTE_NAVIDAD}`, color:XMAS.oroClaro,
                          textTransform:'uppercase', letterSpacing:'.04em', textShadow:'0 3px 0 rgba(0,0,0,.18)' }}>
              Josy
            </div>
            <p style={{
              margin:'26px auto 0', maxWidth:460, textWrap:'balance',
              font:'italic 300 clamp(15px,2.2vw,18px)/1.55 "Fraunces"', color:'rgba(253,251,243,.82)',
            }}>
              {/* ✎ */}no tenía mucha cosa que hacer, así que te dejo esta chorrada jajajajaja
            </p>
          </div>
          <FotoNavidad f={FOTO_NAVIDAD} i={0}
            w={mobile ? 240 : 320} h={mobile ? 275 : 375}
            style={{ flexShrink:0, position:'relative', zIndex:1 }}/>
        </div>

        {/* ✎ texto encima de los vídeos */}
        <div style={{
          position:'relative', margin:'10px 0 0', font:`700 clamp(44px,7vw,72px)/1 ${FUENTE_NAVIDAD}`,
          color:XMAS.oroClaro, textShadow:'0 3px 0 rgba(0,0,0,.18)', transform:'rotate(-3deg)',
        }}>
          XD
        </div>

        {/* los dos vídeos, lado a lado (uno encima del otro en móvil) */}
        <div style={{
          position:'relative', maxWidth:1180, margin:'20px auto 0',
          display:'flex', flexWrap:'wrap', justifyContent:'center', alignItems:'flex-start',
          gap: mobile ? 40 : 'clamp(28px,5vw,64px)',
        }}>
          {VIDEOS_NAVIDAD.map((v, i) => <VideoNavidad key={i} v={v} ancho={mobile ? 360 : 520}/>)}
        </div>

        <BancoNieve color={SCRAP.paper}/>
      </section>

      {/* ---------- la nota ---------- */}
      <NotaNavidad/>

      {/* ---------- regalo, sobre papel de regalo ---------- */}
      <section className="papel-regalo" style={{ position:'relative', overflow:'hidden', padding:'90px 6vw 110px', textAlign:'center' }}>
        <Munecos items={MUNECOS_REGALO}/>
        <div aria-hidden="true" style={{ position:'absolute', left:0, right:0, top:0, height:12, background:RAYAS_BASTON }}/>
        <div style={{ position:'relative', maxWidth:880, margin:'0 auto' }}>
          <CabeceraNavidad claro
            eyebrow="por último · un regalo"
            title="debajo del árbol"
            subtitle="Ábrelo, que no muerde."
          />
          {regalo ? <RegaloAbierto/> : <Regalo onAbrir={abrirRegalo}/>}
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
      <Musica/>
      <Volver onBack={onBack}/>
      <Confetti active={confeti} onDone={() => setConfeti(false)}/>
    </>
  );
}

Object.assign(window, { Navidad });
