// mapa.mjs · Si cae una cuenta, ¿cuáles caen detrás? (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Un dibujo de cuentas corrientes. No se conecta a nada.
const ESTILOS = `
.ma{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ma *{ box-sizing:border-box; } .ma p{ margin:0; }
.ma-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ma-tit{ font:700 18px/1.2 var(--titulo); } .ma-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ma-idea{ color:var(--sub); max-width:72ch; } .ma code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ma-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ma-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .ma-b:hover{ background:var(--suave); } .ma button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ma-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ma-b.prim:hover{ background:var(--oscuro); } .ma-b:disabled{ opacity:.35; cursor:default; } .ma-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ma-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.ma-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .ma-narr{ min-height:7.8em; } }
.ma:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .ma:fullscreen .ma-tit{ font-size:26px; }
.ma-dib{ max-width:600px; width:100%; margin:0 auto; } .ma-dib svg{ display:block; width:100%; height:auto; }
.ma-dib .fl{ stroke:var(--fila); stroke-width:1.6; fill:none; } .ma-dib .fl.on{ stroke:var(--acento); stroke-width:2.6; } .ma-dib .fl.pt{ fill:var(--fila); stroke:none; } .ma-dib .fl.pt.on{ fill:var(--acento); }
.ma-dib g.no{ cursor:pointer; } .ma-dib g.no rect{ fill:#fff; stroke:var(--tinta); stroke-width:1.8; transition:fill .35s; } .ma-dib g.no text{ font:600 13px var(--titulo); text-anchor:middle; fill:var(--tinta); } .ma-dib g.no:not(.ori):not(.cae):hover rect{ fill:var(--suave); } .ma-dib g.no:focus{ outline:none; } .ma-dib g.no:focus-visible rect{ stroke-width:4; stroke:var(--verde); }
.ma-dib g.cae rect{ fill:#F0D9DF; stroke:var(--acento); } .ma-dib g.ori rect{ fill:var(--acento); stroke:var(--acento); } .ma-dib g.ori text{ fill:#fff; } .ma-dib g.par rect{ stroke:var(--verde); stroke-width:3; }
.ma-dib .can{ fill:var(--verde); } .ma-dib .can path{ fill:none; stroke:var(--verde); stroke-width:2; }
@media (prefers-reduced-motion:reduce){ .ma *{ transition:none !important; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map();
const N = { movil: ["Móvil", 70, 36], gestor: ["Gestor", 290, 36], correo: ["Correo", 180, 118], nube: ["Fotos", 48, 220], tienda: ["Tienda", 136, 220], redes: ["Redes", 224, 220], banco: ["Banco", 312, 220] };
// Qué abre qué. El segundo cerrojo del correo para a quien llega con la clave, no a quien tiene el móvil con la sesión abierta
const F = [["movil", "correo", "sesión"], ["movil", "nube", "sesión"], ["movil", "redes", "sesión"], ["gestor", "correo", "clave"], ["gestor", "banco", "clave"], ["gestor", "tienda", "clave"], ["gestor", "redes", "clave"], ["gestor", "nube", "clave"], ["correo", "nube", "olvido"], ["correo", "tienda", "olvido"], ["correo", "redes", "olvido"]];
const DICE = { movil: "Alguien coge tu móvil, y no tiene bloqueo.", gestor: "Alguien consigue la clave de tu gestor de contraseñas.", correo: "Alguien consigue la clave de tu correo.", nube: "Alguien consigue la clave de tus fotos.", tienda: "Alguien consigue la clave de una tienda.", redes: "Alguien consigue la clave de una red social.", banco: "Alguien consigue la clave de tu banco." };
export function caida(o, cerrojo) {                       // en qué orden caen, por oleadas
  if (o === "correo" && cerrojo) return { olas: [], por: [], parado: true };
  const v = new Set([o]), olas = [[o]], por = []; let parado = false;
  for (let i = 0; i < olas.length; i++) { const s = []; for (const a of olas[i]) for (const [x, y, t] of F) if (x === a) { if (y === "correo" && t === "clave" && cerrojo) { parado = true; continue; } if (!v.has(y)) { v.add(y); s.push(y); por.push(x + y); } } if (s.length) olas.push(s); }
  return { olas, por, parado };
}
function render({ model, el }) {
  const T = model.get("titulo") || "", S = MEMO.get(T) || { o: null, c: false }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ma"><div class="ma-cab"><span class="ma-tit"></span><span class="ma-etq"></span></div><p class="ma-idea"></p><div class="ma-fila"><button type="button" class="ma-b ma-cer">Segundo cerrojo en el correo</button><button type="button" class="ma-b ma-cero">Empezar de nuevo</button></div><p class="ma-narr" aria-live="polite"></p><div class="ma-dib"></div></div>';
  const q = s => el.querySelector(s); q(".ma-tit").textContent = T; q(".ma-etq").textContent = model.get("etiqueta") || ""; q(".ma-idea").innerHTML = md(model.get("idea") || "");
  function pinta(foco) {
    const R = S.o ? caida(S.o, S.c) : { olas: [], por: [] }, ola = {}; R.olas.forEach((o, i) => o.forEach(n => ola[n] = i));
    const n = Object.keys(ola).length, camino = R.olas.map(o => o.map(x => N[x][0]).join(", ")).join(" → ");
    q(".ma-narr").innerHTML = !S.o ? "Pulsa una casilla: es lo primero que cae." : esc(DICE[S.o]) + " " + (!n ? "**Se queda en la puerta**: le falta el segundo cerrojo." : n === 1 ? "Cae esa cuenta, y **ninguna más**." : "Caen **" + n + " de 7**: " + camino + "." + (R.parado ? " El correo no: tiene otro cerrojo." : "")).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
    const linea = ([a, b]) => { const [, x, y] = N[a], [, u, v] = N[b], yy = y + 17, vv = v - 19, on = R.por.includes(a + b) ? " on" : "", L = Math.hypot(u - x, vv - yy), dx = (u - x) / L, dy = (vv - yy) / L; return '<path class="fl' + on + '" d="M' + x + " " + yy + "L" + (u - dx * 7) + " " + (vv - dy * 7) + '"/><path class="fl pt' + on + '" d="M' + u + " " + vv + "l" + (-dx * 9 - dy * 4.5) + " " + (-dy * 9 + dx * 4.5) + "l" + dy * 9 + " " + -dx * 9 + 'z"/>'; };
    const orden = [...F].sort((a, b) => R.por.includes(a[0] + a[1]) - R.por.includes(b[0] + b[1]));
    q(".ma-dib").innerHTML = '<svg viewBox="0 0 360 250" role="group" aria-label="Qué cuenta abre qué otra">' + orden.map(linea).join("") + Object.entries(N).map(([k, [t, x, y]]) => '<g class="no ' + (ola[k] === 0 ? "ori" : k in ola ? "cae" : "") + (k === "correo" && S.c ? " par" : "") + '" data-k="' + k + '" tabindex="0" role="button" aria-label="' + t + (k in ola ? ": ha caído" : "") + '"><rect x="' + (x - 39) + '" y="' + (y - 17) + '" width="78" height="34" rx="7"/><text x="' + x + '" y="' + (y + 5) + '">' + t + "</text></g>").join("") + (S.c ? '<g class="can"><rect x="222" y="98" width="15" height="12" rx="2"/><path d="M225.5 98v-4a4 4 0 0 1 8 0v4"/></g>' : "") + "</svg>";
    q(".ma-dib").querySelectorAll(".no").forEach(g => { const f = () => { S.o = g.dataset.k; pinta(true); }; g.onclick = f; g.onkeydown = e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f(); } }; });
    if (foco) q('[data-k="' + S.o + '"]').focus({ preventScroll: true });
    q(".ma-cer").setAttribute("aria-pressed", S.c);
  }
  q(".ma-cer").onclick = () => { S.c = !S.c; pinta(); }; q(".ma-cero").onclick = () => { S.o = null; S.c = false; pinta(); }; pinta();
}
export default { render };
