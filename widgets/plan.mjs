// plan.mjs · Un plan de ocho líneas contra seis días malos (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Qué necesita cada día es un criterio nuestro. No se conecta a nada.
const ESTILOS = `
.pl{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.pl *{ box-sizing:border-box; } .pl p{ margin:0; }
.pl-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .pl-tit{ font:700 18px/1.2 var(--titulo); } .pl-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.pl-idea{ color:var(--sub); max-width:72ch; } .pl code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.pl-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.pl-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .pl-b:hover{ background:var(--suave); } .pl button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.pl-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .pl-b.prim:hover{ background:var(--oscuro); } .pl-b:disabled{ opacity:.35; cursor:default; } .pl-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .pl-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.pl-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .pl-narr{ min-height:7.8em; } }
.pl:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .pl:fullscreen .pl-tit{ font-size:26px; }
.pl-d{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:14px; align-items:start; } @container (max-width:600px){ .pl-d{ grid-template-columns:minmax(0,1fr); } } .pl-d h6{ margin:0 0 8px; font:600 14px/1.3 var(--titulo); } .pl-l{ display:grid; gap:6px; }
.pl-l button{ display:grid; grid-template-columns:24px minmax(0,1fr); gap:9px; align-items:center; text-align:left; border:1.5px solid var(--tinta); background:#fff; padding:7px 10px; min-height:46px; cursor:pointer; font:400 14px/1.3 var(--texto); color:var(--tinta); } .pl-l button:hover{ background:var(--suave); } .pl-l button::before{ content:""; width:22px; height:22px; border:2px solid var(--tinta); border-radius:4px; } .pl-l button[aria-pressed=true]{ background:var(--verdes); border-color:var(--verde); } .pl-l button[aria-pressed=true]::before{ content:"✓"; background:var(--verde); border-color:var(--verde); color:#fff; font:700 15px/18px var(--titulo); text-align:center; }
.pl-s{ border:2px solid var(--acento); background:#F3E3E7; padding:8px 11px; min-height:66px; font:400 13.5px/1.35 var(--texto); } .pl-s b{ display:block; font:600 14px/1.35 var(--titulo); } .pl-s.ok{ border-color:var(--verde); background:var(--verdes); } @container (max-width:600px){ .pl-s{ min-height:66px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map();
export const LINEAS = [["quien", "Quién decide, con su teléfono y en papel", "a quién llamar"], ["datos", "Lista de qué datos tenemos y dónde están", "qué datos había"], ["copia", "Una copia desenchufada, y probada", "una copia que se abra"], ["llave", "Segunda llave en todas las cuentas", "la segunda llave"], ["cifrado", "Portátiles y lápices, cifrados", "el cifrado"], ["avisar", "Cómo avisar a las familias sin el correo del centro", "otro camino para avisar"], ["papel", "Cómo dar clase un día sin ordenadores", "cómo dar clase sin ordenadores"], ["dos", "Dos personas con cada llave importante", "una segunda persona"]];
export const DIAS = [["Se pierde un portátil", ["cifrado", "datos", "quien"]], ["Entran en la cuenta de una profe", ["llave", "quien", "avisar"]], ["Un programa cifra los archivos", ["copia", "papel", "quien"]], ["Las notas, a quien no era", ["quien", "datos"]], ["Un día sin internet", ["papel"]], ["Se va quien lo llevaba todo", ["dos"]]];
export const cubre = p => DIAS.filter(d => d[1].every(k => p.includes(k))).length;
function render({ model, el }) {
  const C = { titulo: model.get("titulo") || "", etiqueta: model.get("etiqueta") || "", idea: model.get("idea") || "" }, S = MEMO.get(C.titulo) || { p: [] }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="pl"><div class="pl-cab"><span class="pl-tit"></span><span class="pl-etq"></span></div><p class="pl-idea"></p><p class="pl-narr" aria-live="polite"></p><div class="pl-d"><div><h6>Lo que hay en el plan</h6><div class="pl-l">' + LINEAS.map(l => '<button type="button" data-k="' + l[0] + '"><span>' + l[1] + '</span></button>').join("") + '</div></div><div><h6>Los días malos</h6><div class="pl-l pl-r"></div></div></div><div class="pl-fila"><button type="button" class="pl-b pl-cero">Quitar todo</button></div></div>';
  const q = s => el.querySelector(s); q(".pl-tit").textContent = C.titulo; q(".pl-etq").textContent = C.etiqueta; q(".pl-idea").innerHTML = md(C.idea);
  function pinta() {
    const n = S.p.length, c = cubre(S.p); el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", S.p.includes(b.dataset.k)));
    q(".pl-narr").innerHTML = md(!n ? "Sin plan, ningún día malo está resuelto. Marca líneas y mira qué cubren." : n === LINEAS.length ? "Ocho líneas y seis días resueltos. **Cabe en una hoja.**" : "Con **" + n + "** " + (n === 1 ? "línea" : "líneas") + ", " + (c ? "**" + c + "** " + (c === 1 ? "día resuelto" : "días resueltos") + " de seis." : "todavía ningún día resuelto del todo."));
    q(".pl-r").innerHTML = DIAS.map(d => { const f = d[1].filter(k => !S.p.includes(k)); return '<div class="pl-s' + (f.length ? "" : " ok") + '"><b>' + (f.length ? "✕ " : "✓ ") + d[0] + "</b>" + (f.length ? "Falta " + f.map(k => LINEAS.find(l => l[0] === k)[2]).join(", ").replace(/, ([^,]*)$/, " y $1") + "." : "Sabemos qué hacer.") + "</div>"; }).join("");
  }
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const k = b.dataset.k; S.p = S.p.includes(k) ? S.p.filter(x => x !== k) : [...S.p, k]; pinta(); }); q(".pl-cero").onclick = () => { S.p = []; pinta(); }; pinta();
}
export default { render };
