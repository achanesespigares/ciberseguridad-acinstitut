// viaje.mjs · Abrir una web, paso a paso (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Los mensajes salen de datos/red.json (herramientas/red.py).
const ESTILOS = `
.vi{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.vi *{ box-sizing:border-box; } .vi p{ margin:0; }
.vi-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .vi-tit{ font:700 18px/1.2 var(--titulo); } .vi-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.vi-idea{ color:var(--sub); max-width:72ch; } .vi code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.vi-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.vi-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .vi-b:hover{ background:var(--suave); } .vi button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.vi-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .vi-b.prim:hover{ background:var(--oscuro); } .vi-b:disabled{ opacity:.35; cursor:default; } .vi-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .vi-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.vi-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .vi-narr{ min-height:7.8em; } }
.vi:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .vi:fullscreen .vi-tit{ font-size:26px; }
.vi-esc{ border:2px solid var(--tinta); } .vi-cols{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); } .vi-cols > *{ font:600 14px/1.25 var(--titulo); padding:9px 5px; text-align:center; background:var(--tinta); color:#fff; } .vi-cols small{ display:block; font:400 11.5px/1.3 var(--mono); opacity:.9; margin-top:3px; overflow-wrap:anywhere; }
.vi-ps{ padding:8px 0; display:grid; gap:6px; min-height:var(--h); align-content:start; background:linear-gradient(var(--fila),var(--fila)) 16.67% 0/2px 100% no-repeat,linear-gradient(var(--fila),var(--fila)) 50% 0/2px 100% no-repeat,linear-gradient(var(--fila),var(--fila)) 83.33% 0/2px 100% no-repeat; }
.vi-p{ margin:0 8px; background:#fff; border:1.6px solid var(--filete); border-radius:7px; padding:7px 10px; font-size:14px; line-height:1.35; } .vi-p code{ background:none; display:block; font-size:12px; padding:0; margin-top:3px; color:var(--acento); } .vi-p i{ font-style:normal; font-weight:700; color:var(--acento); } .vi-p.hoy{ border-color:var(--acento); border-width:2px; }
.vi-p.a01{ width:calc(66.6% - 16px); } .vi-p.a02{ width:auto; } .vi-p.a00{ width:auto; background:var(--verdes); border-color:var(--verde); } .vi-p h5{ margin:4px 0 0; font:700 19px/1.3 var(--titulo); }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map();
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { k: 0 }; MEMO.set(C.titulo, S); const L = D.listin, P = [
    [0, 1, "¿Qué número tiene tienda.example?", "", "Tu ordenador no sabe llegar a un nombre, solo a un **número**. Así que primero pregunta al listín. Son " + L.bytes_p + " bytes."],
    [1, 0, "Es el " + L.direccion, "vale " + L.vale_s + " segundos", "Le contesta con el número, y le dice cuánto tiempo puede recordarlo sin volver a preguntar."],
    [0, 2, "¿Estás ahí?", "", "Ahora sí. Llama a ese número. El mensaje va de máquina en máquina hasta llegar."],
    [2, 0, "Aquí estoy", "", "La web contesta. Ya se pueden hablar, en los dos sentidos."],
    [0, 2, "Dame esta página", D.pide.split("\r\n").slice(0, 3).join("  ·  "), "Pide una página concreta. Mira la tercera parte, la **cookie**: es la pulsera que dice a la web que eres Ana, sin pedirte la clave otra vez."],
    [2, 0, "Toma", D.da.split("\r\n\r\n")[1], "La web manda un **texto**. Una página es eso: un texto con instrucciones."],
    [0, 0, "Tu navegador la dibuja", null, "Y tu navegador lo convierte en lo que ves. Si la página lleva fotos, **vuelve a empezar** con cada una."]];
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="vi"><div class="vi-cab"><span class="vi-tit"></span><span class="vi-etq"></span></div><p class="vi-idea"></p><div class="vi-fila"><button type="button" class="vi-b vi-atras" aria-label="Paso anterior">◀</button><button type="button" class="vi-b prim vi-sigue">Paso ▶</button><span class="vi-cuenta"></span></div><p class="vi-narr" aria-live="polite"></p><div class="vi-esc"><div class="vi-cols"><span>Tú<small>tu navegador</small></span><span>El listín<small>DNS</small></span><span>La web<small>tienda<wbr>.example</small></span></div><div class="vi-ps"></div></div></div>';
  const q = s => el.querySelector(s); q(".vi-tit").textContent = C.titulo; q(".vi-etq").textContent = C.etiqueta || ""; q(".vi-idea").innerHTML = md(C.idea || "");
  function pinta() {
    q(".vi-ps").style.setProperty("--h", el.clientWidth < 560 ? "520px" : "430px"); q(".vi-narr").innerHTML = md(S.k ? P[S.k - 1][4] : "Ana escribe `tienda.example/regalos` y pulsa Intro. ¿A quién habla primero su ordenador?");
    q(".vi-ps").innerHTML = P.slice(0, S.k).map(([de, a, t, d], i) => '<div class="vi-p a' + Math.min(de, a) + Math.max(de, a) + (i === S.k - 1 && d !== null ? " hoy" : "") + '">' + (a < de ? "<i aria-hidden=true>←</i> " : "") + esc(t) + (a > de ? " <i aria-hidden=true>→</i>" : "") + (d === null ? "<h5>Regalos</h5>Anillo de plata, 45 euros" : d ? "<code>" + esc(d) + "</code>" : "") + "</div>").join("");
    q(".vi-cuenta").textContent = S.k + " de " + P.length; q(".vi-atras").disabled = !S.k; q(".vi-sigue").disabled = S.k === P.length;
  }
  q(".vi-sigue").onclick = () => { S.k++; pinta(); }; q(".vi-atras").onclick = () => { S.k--; pinta(); }; pinta(); requestAnimationFrame(pinta);
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/red.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
