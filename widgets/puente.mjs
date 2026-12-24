// puente.mjs · Una web falsa en medio, contra cuatro cerrojos (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Enseña lo que pasó en datos/cerrojos.json (herramientas/cerrojos.py).
const ESTILOS = `
.pu{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.pu *{ box-sizing:border-box; } .pu p{ margin:0; }
.pu-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .pu-tit{ font:700 18px/1.2 var(--titulo); } .pu-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.pu-idea{ color:var(--sub); max-width:72ch; } .pu code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.pu-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.pu-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .pu-b:hover{ background:var(--suave); } .pu button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.pu-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .pu-b.prim:hover{ background:var(--oscuro); } .pu-b:disabled{ opacity:.35; cursor:default; } .pu-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .pu-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.pu-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .pu-narr{ min-height:7.8em; } }
.pu:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .pu:fullscreen .pu-tit{ font-size:26px; }
.pu-esc{ border:2px solid var(--tinta); } .pu-cols{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); } .pu-cols > *{ font:600 14px/1.25 var(--titulo); padding:9px 8px; text-align:center; background:var(--tinta); color:#fff; overflow-wrap:anywhere; } .pu-cols small{ display:block; font:400 11.5px/1.3 var(--mono); opacity:.9; margin-top:3px; } .pu-cols .fa{ background:var(--acento); }
@container (max-width:560px){ .pu-cols > *{ padding:9px 3px; } .pu-cols small{ font-size:11px; } } .pu-ps{ position:relative; padding:8px 0; display:grid; gap:6px; min-height:var(--h); align-content:start; background:linear-gradient(var(--fila),var(--fila)) 16.67% 0/2px 100% no-repeat,linear-gradient(var(--fila),var(--fila)) 50% 0/2px 100% no-repeat,linear-gradient(var(--fila),var(--fila)) 83.33% 0/2px 100% no-repeat; }
.pu-p{ margin:0 8px; background:#fff; border:1.6px solid var(--tinta); border-radius:7px; padding:7px 10px; font-size:14px; line-height:1.35; position:relative; } .pu-p b{ font:600 13px var(--titulo); } .pu-p code{ background:none; display:block; font-size:12.5px; padding:0; margin-top:3px; color:var(--acento); } .pu-p i{ font-style:normal; font-weight:700; color:var(--acento); }
.pu-p.a01{ width:calc(66.6% - 16px); } .pu-p.a12{ width:calc(66.6% - 16px); margin-left:calc(33.3% + 8px); } .pu-p.a02{ width:auto; background:var(--suave); } .pu-p.a00{ width:calc(66.6% - 16px); border-color:var(--verde); border-width:2.5px; background:var(--verdes); } .pu-p.a00 code{ color:var(--verde); background:none; }
.pu-fin{ font:700 17px/1.35 var(--titulo); padding:12px; min-height:3.2em; } .pu-fin.si{ background:var(--acento); color:#fff; } .pu-fin.no{ background:var(--verde); color:#fff; } .pu-fin.na{ background:var(--fondo); font-weight:400; font-family:var(--texto); font-size:15px; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), ORDEN = ["clave", "sms", "app", "passkey"];
const FIN = { clave: "Ha entrado. La clave era buenísima, pero se la ha dado Ana.", sms: "Ha entrado. El código era de verdad, y Ana lo ha escrito en la web equivocada.", app: "Ha entrado. Treinta segundos dan de sobra para copiar seis cifras.", passkey: "No entra. Ana no ha tenido que darse cuenta de nada: su navegador no tiene llave para esa dirección." };
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { c: 0, k: 0 }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="pu"><div class="pu-cab"><span class="pu-tit"></span><span class="pu-etq"></span></div><p class="pu-idea"></p><div class="pu-fila pu-cs">' + ORDEN.map(x => '<button type="button" class="pu-b">' + esc(D[x].nombre) + '</button>').join("") + '</div><div class="pu-fila"><button type="button" class="pu-b pu-atras" aria-label="Paso anterior">◀</button><button type="button" class="pu-b prim pu-sigue">Paso ▶</button><span class="pu-cuenta"></span></div><div class="pu-esc"><div class="pu-cols"><span>Ana<small>su navegador</small></span><span class="fa">Web falsa<small>banco-avisos<wbr>.example</small></span><span>El banco<small>banco.example</small></span></div><div class="pu-ps" aria-live="polite"></div><p class="pu-fin"></p></div></div>';
  const q = s => el.querySelector(s); q(".pu-tit").textContent = C.titulo; q(".pu-etq").textContent = C.etiqueta || ""; q(".pu-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const n = ORDEN[S.c], c = D[n], P = c.pasos, fin = S.k === P.length;
    el.querySelectorAll(".pu-cs button").forEach((b, i) => b.setAttribute("aria-pressed", i === S.c));
    q(".pu-ps").style.setProperty("--h", el.clientWidth < 560 ? "520px" : "380px");
    q(".pu-ps").innerHTML = P.slice(0, S.k).map(p => { const a = Math.min(p.de, p.a), b = Math.max(p.de, p.a), f = p.a === p.de ? "" : p.a > p.de ? " <i aria-hidden=true>→</i>" : "", g = p.a < p.de ? "<i aria-hidden=true>←</i> " : ""; return '<div class="pu-p a' + a + b + '">' + g + esc(p.texto) + f + (p.dato ? "<code>" + esc(p.dato) + "</code>" : "") + "</div>"; }).join("");
    q(".pu-fin").className = "pu-fin " + (fin ? (c.entra ? "si" : "no") : "na"); q(".pu-fin").textContent = fin ? FIN[n] : S.k ? "¿Entrará?" : "Ana ha pulsado el enlace de un mensaje. Cree que está en su banco.";
    q(".pu-cuenta").textContent = S.k + " de " + P.length; q(".pu-atras").disabled = !S.k; q(".pu-sigue").disabled = fin;
  }
  el.querySelectorAll(".pu-cs button").forEach((b, i) => b.onclick = () => { S.c = i; S.k = 0; pinta(); });
  q(".pu-sigue").onclick = () => { S.k++; pinta(); }; q(".pu-atras").onclick = () => { S.k--; pinta(); }; pinta(); requestAnimationFrame(pinta);
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/cerrojos.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
