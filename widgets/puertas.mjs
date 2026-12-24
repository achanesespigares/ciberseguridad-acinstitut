// puertas.mjs · Cuatro puertas de un ordenador (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Respuestas de verdad, de datos/red.json (herramientas/red.py --puertas).
const ESTILOS = `
.pt{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.pt *{ box-sizing:border-box; } .pt p{ margin:0; }
.pt-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .pt-tit{ font:700 18px/1.2 var(--titulo); } .pt-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.pt-idea{ color:var(--sub); max-width:72ch; } .pt code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.pt-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.pt-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .pt-b:hover{ background:var(--suave); } .pt button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.pt-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .pt-b.prim:hover{ background:var(--oscuro); } .pt-b:disabled{ opacity:.35; cursor:default; } .pt-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .pt-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.pt-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .pt-narr{ min-height:7.8em; } }
.pt:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .pt:fullscreen .pt-tit{ font-size:26px; }
.pt-l{ display:grid; grid-template-columns:repeat(4,minmax(0,1fr)); gap:10px; } @container (max-width:560px){ .pt-l{ grid-template-columns:repeat(2,minmax(0,1fr)); } } .pt-c{ border:2px solid var(--tinta); border-radius:8px; padding:10px; display:grid; gap:6px; justify-items:center; text-align:center; align-content:start; line-height:1.3; font-size:13.5px; } .pt-c svg{ width:74px; height:92px; } .pt-c b{ font:600 18px/1.2 var(--mono); } .pt-c strong{ font:700 15px/1.25 var(--titulo); } .pt-c p{ min-height:4em; } .pt-c.abierta{ border-color:var(--acento); background:#F3E3E7; } .pt-c.abierta strong{ color:var(--acento); } .pt-c.yo.abierta{ border-color:var(--tinta); background:#fff; } .pt-c.yo.abierta strong{ color:var(--tinta); } .pt-c.cerrada strong, .pt-c.silencio strong{ color:var(--verde); }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), QUE = { 8000: ["Una prueba tuya", "Escucha solo en `127.0.0.1`"], 8080: ["Una carpeta compartida", "Escucha en todas partes"], 5900: ["Tu pantalla, a distancia", "En todas partes, pero tapada por el cortafuegos"], 3000: ["Nadie", "No hay ningún programa"] };
const DICE = { abierta: "Abierta", cerrada: "«Aquí no hay nadie»", silencio: "Silencio" };
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { q: null }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="pt"><div class="pt-cab"><span class="pt-tit"></span><span class="pt-etq"></span></div><p class="pt-idea"></p><div class="pt-fila"><button type="button" class="pt-b" data-q="yo">Llamas tú, desde dentro</button><button type="button" class="pt-b" data-q="vecino">Llama otro de tu red</button></div><p class="pt-narr" aria-live="polite"></p><div class="pt-l"></div></div>';
  const q = s => el.querySelector(s); q(".pt-tit").textContent = C.titulo; q(".pt-etq").textContent = C.etiqueta || ""; q(".pt-idea").innerHTML = md(C.idea || "");
  const puerta = e => '<svg viewBox="0 0 74 92" aria-hidden="true"><rect x="8" y="4" width="58" height="86" fill="' + (e === "abierta" ? "#111" : "#fff") + '" stroke="#111" stroke-width="3"/>' + (e === "abierta" ? '<path d="M8 4 L34 14 V84 L8 90 Z" fill="#fff" stroke="#111" stroke-width="3" stroke-linejoin="round"/><circle cx="28" cy="50" r="2.6" fill="#111"/>' : '<circle cx="57" cy="49" r="3.4" fill="#111"/>' + (e === "silencio" ? '<path d="M8 24H66M8 42H50M8 62H66M8 78H66M27 4V24M48 4V24M18 24V42M38 24V42M27 62V78M48 62V78M27 42V62" stroke="#0b6b62" stroke-width="2.4" fill="none"/>' : e === "cerrada" ? '<path d="M24 34 L44 54 M44 34 L24 54" stroke="#0b6b62" stroke-width="4" stroke-linecap="round"/>' : '<text x="35" y="54" text-anchor="middle" font-size="26" font-weight="700" font-family="Montserrat,Arial" fill="#6B6B6B">?</text>')) + "</svg>";
  function pinta() {
    el.querySelectorAll(".pt-b").forEach(b => b.setAttribute("aria-pressed", b.dataset.q === S.q));
    q(".pt-narr").innerHTML = md(!S.q ? "Cuatro puertas de un mismo ordenador. ¿Cuáles se abrirán?" : S.q === "yo" ? "Desde dentro se abren **las tres** que tienen programa. La otra contesta que ahí no hay nadie." : "Desde fuera solo se abre **una**. La 8000 no atiende a los de fuera, y en la 5900 el cortafuegos ni contesta: quien llama se queda esperando.");
    q(".pt-l").innerHTML = D.puertas.map(p => { const e = S.q ? p[S.q] : ""; return '<div class="pt-c ' + e + " " + (S.q || "") + '">' + puerta(e) + "<b>" + p.puerta + "</b><p><b style=\"font:600 13.5px/1.3 var(--titulo)\">" + QUE[p.puerta][0] + "</b><br>" + md(QUE[p.puerta][1]) + "</p><strong>" + (e ? DICE[e] : "¿…?") + "</strong></div>"; }).join("");
  }
  el.querySelectorAll(".pt-b").forEach(b => b.onclick = () => { S.q = b.dataset.q; pinta(); }); pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/red.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
