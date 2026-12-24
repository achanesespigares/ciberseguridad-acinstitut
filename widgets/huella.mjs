// huella.mjs · La huella SHA-256 de dos textos, cuadro a cuadro (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// La cuenta se hace aquí, y el texto no sale de la página. No se conecta a nada.
const ESTILOS = `
.hu{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.hu *{ box-sizing:border-box; } .hu p{ margin:0; }
.hu-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .hu-tit{ font:700 18px/1.2 var(--titulo); } .hu-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.hu-idea{ color:var(--sub); max-width:72ch; } .hu code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.hu-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.hu-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .hu-b:hover{ background:var(--suave); } .hu button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.hu-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .hu-b.prim:hover{ background:var(--oscuro); } .hu-b:disabled{ opacity:.35; cursor:default; } .hu-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .hu-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.hu-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .hu-narr{ min-height:7.8em; } }
.hu:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .hu:fullscreen .hu-tit{ font-size:26px; }
.hu-dos{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; } @container (max-width:480px){ .hu-dos{ gap:8px; } } .hu-c{ border:2px solid var(--tinta); display:flex; flex-direction:column; } .hu-c label{ display:block; background:var(--tinta); color:#fff; font:600 14px/1.3 var(--titulo); padding:8px 11px; }
.hu-c textarea{ font:400 15px/1.45 var(--texto); border:0; border-bottom:1px solid var(--fila); padding:9px 11px; width:100%; resize:none; height:4.9em; color:var(--tinta); background:#fff; display:block; border-radius:0; } .hu-c textarea:focus-visible{ outline:3px solid var(--acento); outline-offset:-3px; }
.hu-g{ display:grid; grid-template-columns:repeat(16,1fr); gap:1px; padding:10px; max-width:270px; width:100%; margin:0 auto; } .hu-g i{ aspect-ratio:1; background:var(--fondo); } .hu-g i.u{ background:var(--tinta); } .hu-g.b i.x{ background:#E9C3CC; } .hu-g.b i.u.x{ background:var(--acento); }
.hu-c p{ font:500 11.5px/1.5 var(--mono); padding:0 11px 10px; overflow-wrap:anywhere; }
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
const MEMO = new Map(), bits = h => [...h].flatMap(c => [8, 4, 2, 1].map(b => (parseInt(c, 16) & b ? 1 : 0)));
export const distintos = (a, b) => { const x = bits(sha256(a)), y = bits(sha256(b)); return x.filter((v, i) => v !== y[i]).length; };
function render({ model, el }) {
  const T = model.get("titulo"), A = model.get("a"), CASOS = model.get("casos"), S = MEMO.get(T) || { a: A, b: CASOS[0][1] }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="hu"><div class="hu-cab"><span class="hu-tit"></span><span class="hu-etq"></span></div><p class="hu-idea"></p><div class="hu-fila">' + CASOS.map(c => '<button type="button" class="hu-b">' + esc(c[0]) + "</button>").join("") + '</div><p class="hu-narr" aria-live="polite"></p><div class="hu-dos">' + ["Un texto", "Otro texto"].map((t, i) => '<div class="hu-c"><label>' + t + '</label><textarea spellcheck="false" maxlength="4000" aria-label="' + t + '"></textarea><div class="hu-g ' + "ab"[i] + '" aria-hidden="true"></div><p></p></div>').join("") + "</div></div>";
  const q = s => el.querySelector(s), t = el.querySelectorAll("textarea"), g = el.querySelectorAll(".hu-g"), h = el.querySelectorAll(".hu-c p"); q(".hu-tit").textContent = T; q(".hu-etq").textContent = model.get("etiqueta") || ""; q(".hu-idea").innerHTML = md(model.get("idea") || "");
  function pinta(pon) {
    if (pon) { t[0].value = S.a; t[1].value = S.b; }
    const H = [sha256(S.a), sha256(S.b)], B = H.map(bits), n = B[0].filter((v, i) => v !== B[1][i]).length;
    g.forEach((x, k) => { x.innerHTML = B[k].map((v, i) => "<i" + (v || v !== B[1 - k][i] ? ' class="' + (v ? "u " : "") + (v !== B[1 - k][i] ? "x" : "") + '"' : "") + "></i>").join(""); h[k].textContent = H[k]; });
    q(".hu-narr").innerHTML = md(n ? "Han cambiado **" + n + " de 256** cuadros, en rojo. Es " + (n >= 112 && n <= 144 ? "más o menos la mitad, como si se hubieran sorteado de nuevo." : "algo lejos de la mitad: también pasa, de vez en cuando.") : "**Ni un cuadro distinto.** El mismo texto da siempre la misma huella, aquí y en cualquier ordenador.");
    el.querySelectorAll(".hu-b").forEach((b, i) => b.setAttribute("aria-pressed", S.a === (CASOS[i][2] || A) && S.b === CASOS[i][1]));
  }
  el.querySelectorAll(".hu-b").forEach((b, i) => b.onclick = () => { S.a = CASOS[i][2] || A; S.b = CASOS[i][1]; pinta(true); }); t[0].oninput = () => { S.a = t[0].value; pinta(); }; t[1].oninput = () => { S.b = t[1].value; pinta(); }; pinta(true);
}
export default { render };
