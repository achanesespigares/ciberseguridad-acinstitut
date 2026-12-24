// dados.mjs · Una frase elegida con dados (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Cuatro dados eligen una palabra de datos/palabras.json (6^4 = 1.296). Los dados salen de crypto.getRandomValues. Nada sale del navegador ni se guarda.
const ESTILOS = `
.da{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.da *{ box-sizing:border-box; } .da p{ margin:0; }
.da-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .da-tit{ font:700 18px/1.2 var(--titulo); } .da-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.da-idea{ color:var(--sub); max-width:72ch; } .da code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.da-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.da-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .da-b:hover{ background:var(--suave); } .da button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.da-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .da-b.prim:hover{ background:var(--oscuro); } .da-b:disabled{ opacity:.35; cursor:default; } .da-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .da-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.da-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .da-narr{ min-height:7.8em; } }
.da:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .da:fullscreen .da-tit{ font-size:26px; }
.da-mesa{ display:grid; grid-template-columns:auto minmax(0,1fr); gap:10px 18px; align-items:center; border:2px solid var(--tinta); padding:14px; } @container (max-width:480px){ .da-mesa{ grid-template-columns:minmax(0,1fr); } }
.da-ds{ display:flex; gap:8px; } .da-ds svg{ width:46px; height:46px; } .da-ds rect{ fill:#fff; stroke:var(--tinta); stroke-width:3; } .da-ds circle{ fill:var(--acento); }
.da-sale{ font:600 22px/1.2 var(--mono); min-height:1.2em; } .da-sale small{ display:block; font:400 14px var(--texto); color:var(--banda); }
.da-fr{ display:grid; grid-template-columns:repeat(auto-fill,minmax(104px,1fr)); gap:8px; list-style:none; margin:0; padding:0; } .da-fr li{ margin:0; border:1.5px dashed var(--filete); border-radius:7px; min-height:44px; display:grid; place-items:center; font:600 14.5px var(--mono); color:var(--banda); } .da-fr .ya{ border:2px solid var(--acento); color:var(--tinta); background:var(--suave); }
.da-cu{ font:600 15px/1.5 var(--titulo); min-height:3em; } .da-cu b{ color:var(--acento); }
.da-via{ position:relative; height:20px; background:var(--fondo); margin-top:30px; } .da-lleno{ position:absolute; inset:0 auto 0 0; background:var(--verde); transition:width .6s; } .da-ref{ position:absolute; top:-6px; bottom:-6px; width:3px; background:var(--tinta); } .da-ref span{ position:absolute; bottom:100%; left:50%; transform:translateX(-50%); white-space:nowrap; font:600 12.5px/1.6 var(--titulo); }
@media (prefers-reduced-motion:reduce){ .da *{ transition:none !important; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(); let LISTA = null; const TOPE = 8;
const PUNTOS = { 1: [4], 2: [0, 8], 3: [0, 4, 8], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const cara = n => '<svg viewBox="0 0 60 60" aria-hidden="true"><rect x="2" y="2" width="56" height="56" rx="11"/>' + (PUNTOS[n] || []).map(p => '<circle cx="' + (15 + p % 3 * 15) + '" cy="' + (15 + Math.floor(p / 3) * 15) + '" r="5.2"/>').join("") + "</svg>";
// Un dado justo con el azar bueno del navegador. Los valores que sobran (252 a 255) se tiran otra vez, para que las seis caras salgan igual
const dado = () => { const b = new Uint8Array(1); do crypto.getRandomValues(b); while (b[0] >= 252); return b[0] % 6 + 1; };
const DE = [[10n ** 18n, "trillón", "trillones"], [10n ** 12n, "billón", "billones"], [10n ** 6n, "millón", "millones"]];
const es = (x, d = 0) => x.toLocaleString("es-ES", { maximumFractionDigits: d, useGrouping: "always" });
function num(n) { for (const [v, a, b] of DE) if (n >= v) { const x = Number(n * 10n / v) / 10, t = es(x, x < 10 ? 1 : 0); return t + " " + (t === "1" ? a : b); } return es(Number(n)); }

function monta(C, el) {
  const S = MEMO.get(C.titulo) || { ps: [], d: [0, 0, 0, 0] }; MEMO.set(C.titulo, S);
  const REF = 95n ** 8n, ancho = n => Math.log10(Number(n)) / 25 * 100;
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="da"><div class="da-cab"><span class="da-tit"></span><span class="da-etq"></span></div><p class="da-idea"></p><div class="da-fila"><button type="button" class="da-b prim da-tira">Tirar los dados</button><button type="button" class="da-b da-cero">Empezar de nuevo</button><span class="da-cuenta"></span></div>' +
    '<div class="da-mesa"><div class="da-ds"></div><div class="da-sale" aria-live="polite"></div></div><ol class="da-fr"></ol><div><p class="da-cu"></p><div class="da-via"><div class="da-lleno"></div><div class="da-ref" style="left:' + ancho(REF) + '%"><span>8 signos al azar</span></div></div></div></div>';
  const q = s => el.querySelector(s); q(".da-tit").textContent = C.titulo || ""; q(".da-etq").textContent = C.etiqueta || ""; q(".da-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const n = S.ps.length, t = 1296n ** BigInt(n);
    q(".da-ds").innerHTML = S.d.map(cara).join(""); q(".da-sale").innerHTML = n ? esc(S.ps[n - 1]) + "<small>los dados dicen " + S.d.join(" ") + "</small>" : "<small>Cuatro dados eligen una palabra de una lista de 1.296.</small>";
    q(".da-fr").innerHTML = Array.from({ length: TOPE }, (_, i) => '<li class="' + (i < n ? "ya" : "") + '">' + (i < n ? esc(S.ps[i]) : i + 1) + "</li>").join("");
    q(".da-cu").innerHTML = n ? "1.296" + (n > 1 ? " × 1.296".repeat(Math.min(n, 3) - 1) + (n > 3 ? " × …" : "") + " = <b>" + num(t) + "</b> de frases posibles, todas igual de fáciles de salir. " + (t > REF ? "**Ya ganas** a ocho signos al azar." : "").replace(/\*\*(.+?)\*\*/, "<b>$1</b>") : ": tantas como palabras hay en la lista. Una sola se adivina enseguida.") : "Cada palabra multiplica por 1.296 las frases posibles.";
    if (n && t < 1000000n && n > 1) q(".da-cu").innerHTML = q(".da-cu").innerHTML.replace(" de frases", " frases"); 
    q(".da-lleno").style.width = (n ? ancho(t) : 0) + "%"; q(".da-cuenta").textContent = n + (n === 1 ? " palabra" : " palabras"); q(".da-tira").disabled = n === TOPE; q(".da-cero").disabled = n === 0;
  }
  q(".da-tira").onclick = () => { S.d = [dado(), dado(), dado(), dado()]; S.ps.push(LISTA[S.d.reduce((a, x) => a * 6 + x - 1, 0)]); pinta(); };
  q(".da-cero").onclick = () => { S.ps = []; S.d = [0, 0, 0, 0]; pinta(); };
  pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/palabras.json";
  if (LISTA) return monta(C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { LISTA = D.palabras; monta(C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
