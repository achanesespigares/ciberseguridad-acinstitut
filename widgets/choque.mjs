// choque.mjs · ¿Cuándo se repite una huella recortada? (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// La tabla sale de datos/choques.json (herramientas/choques.py).
const ESTILOS = `
.ch{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ch *{ box-sizing:border-box; } .ch p{ margin:0; }
.ch-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ch-tit{ font:700 18px/1.2 var(--titulo); } .ch-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ch-idea{ color:var(--sub); max-width:72ch; } .ch code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ch-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ch-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .ch-b:hover{ background:var(--suave); } .ch button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ch-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ch-b.prim:hover{ background:var(--oscuro); } .ch-b:disabled{ opacity:.35; cursor:default; } .ch-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ch-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.ch-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .ch-narr{ min-height:7.8em; } }
.ch:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .ch:fullscreen .ch-tit{ font-size:26px; }
.ch-m{ display:flex; flex-wrap:wrap; gap:4px; align-content:start; border:2px solid var(--tinta); padding:10px; height:190px; overflow:auto; } .ch-m span{ font:500 12.5px/1 var(--mono); padding:5px 6px; background:var(--fondo); border-radius:4px; } .ch-m span.dos{ background:var(--acento); color:#fff; font-weight:600; }
.ch table{ border-collapse:collapse; width:100%; margin:0; font-size:14.5px; } .ch th, .ch td{ border:1px solid var(--fila); padding:7px 9px; text-align:right; line-height:1.3; } .ch thead th{ background:var(--tinta); color:#fff; font:600 12.5px/1.25 var(--titulo); } .ch tbody th{ font:600 14px var(--titulo); text-align:left; } .ch th:first-child{ text-align:left; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
// SHA-256 escrita aquí para que funcione en cualquier página. Se compara con la de Node en comprobaciones/06.mjs
const KS = [], H0 = []; for (let n = 2, c = 0; c < 64; n++) { let p = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) { p = false; break; } if (p) { const f = x => ((x - Math.floor(x)) * 2 ** 32) >>> 0; if (c < 8) H0.push(f(Math.sqrt(n))); KS.push(f(Math.cbrt(n))); c++; } }
export function sha256(t) {
  const m = new TextEncoder().encode(t), l = ((m.length + 9 + 63) >> 6) << 6, b = new Uint8Array(l); b.set(m); b[m.length] = 128; const v = new DataView(b.buffer); v.setUint32(l - 8, Math.floor(m.length / 2 ** 29)); v.setUint32(l - 4, (m.length * 8) >>> 0);
  const h = H0.slice(), w = new Uint32Array(64), r = (x, n) => (x >>> n) | (x << (32 - n));
  for (let o = 0; o < l; o += 64) {
    for (let i = 0; i < 16; i++) w[i] = v.getUint32(o + 4 * i); for (let i = 16; i < 64; i++) { const a = w[i - 15], z = w[i - 2]; w[i] = w[i - 16] + (r(a, 7) ^ r(a, 18) ^ (a >>> 3)) + w[i - 7] + (r(z, 17) ^ r(z, 19) ^ (z >>> 10)); }
    let [a, c, d, e, f, g, i2, j] = h;
    for (let i = 0; i < 64; i++) { const x = (j + (r(f, 6) ^ r(f, 11) ^ r(f, 25)) + ((f & g) ^ (~f & i2)) + KS[i] + w[i]) >>> 0, y = ((r(a, 2) ^ r(a, 13) ^ r(a, 22)) + ((a & c) ^ (a & d) ^ (c & d))) >>> 0; j = i2; i2 = g; g = f; f = (e + x) >>> 0; e = d; d = c; c = a; a = (x + y) >>> 0; }
    [a, c, d, e, f, g, i2, j].forEach((x, i) => h[i] = (h[i] + x) >>> 0);
  }
  return h.map(x => x.toString(16).padStart(8, "0")).join("");
}
const MEMO = new Map(), DATOS = new Map(), num = n => String(n).replace(/\B(?=(\d{3})+$)/g, "."), LARGO = [[2, "2 letras"], [3, "3 letras"], [4, "4 letras"]];
export function primera(letras) { const v = new Map(); for (let n = 1; ; n++) { const h = sha256("archivo " + n).slice(0, letras); if (v.has(h)) return { n, antes: v.get(h), h }; v.set(h, n); } }
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { l: 0, n: 0 }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ch"><div class="ch-cab"><span class="ch-tit"></span><span class="ch-etq"></span></div><p class="ch-idea"></p><div class="ch-fila">' + LARGO.map(x => '<button type="button" class="ch-b ch-l">' + x[1] + "</button>").join("") + '</div><div class="ch-fila"><button type="button" class="ch-b prim ch-mas"></button><button type="button" class="ch-b ch-cero">Empezar de nuevo</button></div><p class="ch-narr" aria-live="polite"></p><div class="ch-m" tabindex="0" aria-label="Huellas recortadas"></div><table><thead><tr><th>Huella de…</th><th>Huellas posibles</th><th>Archivos hasta repetir</th></tr></thead><tbody></tbody></table></div>';
  const q = s => el.querySelector(s); q(".ch-tit").textContent = C.titulo; q(".ch-etq").textContent = C.etiqueta || ""; q(".ch-idea").innerHTML = md(C.idea || "");
  q("tbody").innerHTML = D.filas.filter(f => f.bits % 4 === 0).map(f => "<tr><th>" + f.bits / 4 + " letras</th><td>" + num(f.posibles) + "</td><td>" + num(f.mediana) + "</td></tr>").join("");
  function pinta() {
    const l = LARGO[S.l][0], R = primera(l), paso = [2, 8, 30][S.l], n = Math.min(S.n, R.n), fin = n === R.n;
    el.querySelectorAll(".ch-l").forEach((b, i) => b.setAttribute("aria-pressed", i === S.l)); q(".ch-mas").textContent = "Añadir " + paso + " archivos ▶"; q(".ch-mas").disabled = fin;
    q(".ch-m").innerHTML = Array.from({ length: n }, (_, i) => { const h = sha256("archivo " + (i + 1)).slice(0, l); return "<span" + (fin && h === R.h ? ' class="dos"' : "") + ">" + h + "</span>"; }).join("");
    q(".ch-narr").innerHTML = md(!n ? "Hay **" + num(16 ** l) + "** huellas posibles de " + l + " letras. ¿Cuántos archivos harán falta para que dos coincidan?" : fin ? "¡Repetida! Los archivos " + R.antes + " y " + R.n + " tienen la huella `" + R.h + "`. Han bastado **" + R.n + " archivos**, y había " + num(16 ** l) + " huellas posibles." : n + " archivos, y todas distintas. De momento.");
    const d = q(".ch-m .dos"), m = q(".ch-m"); m.scrollTop = d ? Math.max(0, d.offsetTop - m.offsetTop - 60) : m.scrollHeight;
  }
  el.querySelectorAll(".ch-l").forEach((b, i) => b.onclick = () => { S.l = i; S.n = 0; pinta(); }); q(".ch-mas").onclick = () => { S.n += [2, 8, 30][S.l]; pinta(); }; q(".ch-cero").onclick = () => { S.n = 0; pinta(); }; pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/choques.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
