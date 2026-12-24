// vecinos.mjs · Quién ve qué, con candado y con VPN (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// No se conecta a nada.
const ESTILOS = `
.ve{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ve *{ box-sizing:border-box; } .ve p{ margin:0; }
.ve-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ve-tit{ font:700 18px/1.2 var(--titulo); } .ve-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ve-idea{ color:var(--sub); max-width:72ch; } .ve code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ve-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ve-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .ve-b:hover{ background:var(--suave); } .ve button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ve-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ve-b.prim:hover{ background:var(--oscuro); } .ve-b:disabled{ opacity:.35; cursor:default; } .ve-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ve-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.ve-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .ve-narr{ min-height:7.8em; } }
.ve:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .ve:fullscreen .ve-tit{ font-size:26px; }
.ve table{ border-collapse:collapse; width:100%; table-layout:fixed; margin:0; font-size:14px; } .ve th, .ve td{ border:1px solid var(--fila); padding:9px 6px; text-align:center; line-height:1.25; } .ve thead th{ background:var(--tinta); color:#fff; font:600 12.5px/1.25 var(--titulo); vertical-align:middle; } .ve th:first-child{ text-align:left; width:30%; padding-left:10px; } .ve tbody th{ font:600 13.5px/1.3 var(--titulo); } .ve td{ font:700 14px var(--titulo); } .ve td.si{ background:#F3E3E7; color:var(--acento); } .ve td.no{ background:var(--verdes); color:var(--verde); } .ve tr.bien td.si{ background:var(--fondo); color:var(--tinta); } .ve tr.na{ opacity:.35; }
@container (max-width:560px){ .ve th, .ve td{ padding:8px 2px; } .ve thead th{ font-size:10.5px; } .ve tbody th{ font-size:12px; } .ve th:first-child{ width:29%; padding-left:6px; } .ve td{ font-size:13px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), QUIEN = ["Alguien en la misma wifi", "El dueño de la wifi", "El operador", "La empresa de la VPN", "La web"];
// Escrita a mano a partir de datos/red.json (qué se lee en el cable) y de quién toca el cable en cada tramo. Wifi abierta, sin clave
export const VE = { http: ["1111", "1111", "1111", null, "1111"], https: ["1001", "1001", "1001", null, "1111"], vpn: ["0001", "0001", "0001", "1001", "1111"], vpnhttp: ["0001", "0001", "0001", "1111", "1111"] };
const DICE = { "00": "Wifi del bar, sin clave, y una web **sin candado**. Lo ve todo el que pasa por ahí.", "10": "Con el candado, ya nadie ve la página ni lo que escribes. Queda **el nombre de la web**. Es lo que haces casi siempre, sin darte cuenta.", "11": "La VPN tapa el nombre a los del bar. Pero ahora lo sabe **la empresa de la VPN**. No ha desaparecido: ha cambiado de manos.", "01": "La VPN protege hasta su puerta. De ahí a la web, el texto va **sin cerrar**. Una VPN no arregla una web sin candado." };
function render({ model, el }) {
  const T = model.get("titulo"), S = MEMO.get(T) || { c: 0, v: 0 }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ve"><div class="ve-cab"><span class="ve-tit"></span><span class="ve-etq"></span></div><p class="ve-idea"></p><div class="ve-fila"><button type="button" class="ve-b">Web con candado</button><button type="button" class="ve-b">Con VPN</button></div><p class="ve-narr" aria-live="polite"></p><table></table></div>';
  const q = s => el.querySelector(s), b = el.querySelectorAll(".ve-b"); q(".ve-tit").textContent = T; q(".ve-etq").textContent = model.get("etiqueta") || ""; q(".ve-idea").innerHTML = md(model.get("idea") || "");
  function pinta() {
    const F = VE[S.v ? (S.c ? "vpn" : "vpnhttp") : S.c ? "https" : "http"]; b[0].setAttribute("aria-pressed", !!S.c); b[1].setAttribute("aria-pressed", !!S.v); q(".ve-narr").innerHTML = md(DICE["" + S.c + S.v]);
    q("table").innerHTML = "<thead><tr><th>¿Quién lo ve?</th><th>Qué web</th><th>Qué página</th><th>Qué escribes</th><th>Cuánto y cuándo</th></tr></thead><tbody>" + QUIEN.map((t, i) => '<tr class="' + (i === 4 ? "bien" : F[i] ? "" : "na") + '"><th>' + t + "</th>" + [0, 1, 2, 3].map(j => !F[i] ? "<td>–</td>" : '<td class="' + (F[i][j] === "1" ? 'si">Sí' : 'no">No') + "</td>").join("") + "</tr>").join("") + "</tbody>";
  }
  b[0].onclick = () => { S.c ^= 1; pinta(); }; b[1].onclick = () => { S.v ^= 1; pinta(); }; pinta();
}
export default { render };
