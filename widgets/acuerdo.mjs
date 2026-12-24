// acuerdo.mjs · Dos personas acuerdan un número a la vista de todos (Diffie-Hellman) (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// La cuenta es la de verdad, con números pequeños.
const ESTILOS = `
.ac{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ac *{ box-sizing:border-box; } .ac p{ margin:0; }
.ac-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ac-tit{ font:700 18px/1.2 var(--titulo); } .ac-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ac-idea{ color:var(--sub); max-width:72ch; } .ac code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ac-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ac-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .ac-b:hover{ background:var(--suave); } .ac button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ac-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ac-b.prim:hover{ background:var(--oscuro); } .ac-b:disabled{ opacity:.35; cursor:default; } .ac-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ac-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.ac-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .ac-narr{ min-height:7.8em; } }
.ac:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .ac:fullscreen .ac-tit{ font-size:26px; }
.ac-s{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px 20px; } .ac-s label{ font:600 13.5px/1.3 var(--titulo); display:grid; gap:4px; } .ac-s input{ width:100%; accent-color:var(--acento); height:28px; margin:0; }
.ac-c{ display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.1fr) minmax(0,1fr); grid-template-rows:repeat(4,auto); grid-auto-flow:column; border:2px solid var(--tinta); } .ac-c > div{ display:contents; } .ac-c h6{ margin:0; background:var(--tinta); color:#fff; font:600 14px/1.3 var(--titulo); padding:8px; text-align:center; } .ac-c .md h6{ background:var(--acento); } .ac-c .md p{ background:var(--suave); }
.ac-c p{ padding:8px 9px; font-size:14px; line-height:1.4; min-height:6.1em; border-top:1px solid var(--fila); overflow-wrap:anywhere; } .ac-c p b{ font:600 19px/1.3 var(--mono); display:block; } .ac-c p.sec b{ color:var(--acento); } .ac-c p.fin{ background:var(--verdes); } .ac-c p.fin b{ color:var(--verde); } .ac-c .md p.fin{ background:var(--suave); } .ac-c .md p.fin b{ color:var(--tinta); } @container (max-width:560px){ .ac-c p{ font-size:12.5px; padding:7px 6px; min-height:8em; } .ac-c p b{ font-size:15.5px; } .ac-c h6{ font-size:12.5px; padding:7px 3px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), num = n => String(n).replace(/\B(?=(\d{3})+$)/g, "."), P = [[23, 5], [1019, 2], [1000003, 2], [90000049, 0]];
export function pot(g, e, p) { let r = 1n, b = BigInt(g), n = BigInt(e), m = BigInt(p); for (; n; n >>= 1n) { if (n & 1n) r = r * b % m; b = b * b % m; } return Number(r); }
export function generador(p) { const f = []; let n = p - 1; for (let d = 2; d * d <= n; d++) if (n % d === 0) { f.push(d); while (n % d === 0) n /= d; } if (n > 1) f.push(n); for (let g = 2; ; g++) if (f.every(q => pot(g, (p - 1) / q, p) !== 1)) return g; }
export function espia(g, A, p) { let x = 1; for (let e = 1; ; e++) { x = x * g % p; if (x === A) return e; } }
P.forEach(x => x[1] = x[1] || generador(x[0]));
function render({ model, el }) {
  const T = model.get("titulo"), S = MEMO.get(T) || { p: 0, a: .3, b: .7, e: null }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ac"><div class="ac-cab"><span class="ac-tit"></span><span class="ac-etq"></span></div><p class="ac-idea"></p><div class="ac-fila">' + P.map(x => '<button type="button" class="ac-b ac-p">' + num(x[0]) + "</button>").join("") + '</div><div class="ac-s"><label><span></span><input type="range" min="0" max="1" step="any"></label><label><span></span><input type="range" min="0" max="1" step="any"></label></div><div class="ac-c"><div><h6>Ana</h6><p class="sec"></p><p></p><p class="fin"></p></div><div class="md"><h6>A la vista</h6><p></p><p></p><p class="fin"></p></div><div><h6>Blas</h6><p class="sec"></p><p></p><p class="fin"></p></div></div><div class="ac-fila"><button type="button" class="ac-b prim ac-esp">Que pruebe quien escucha ▶</button></div><p class="ac-narr" aria-live="polite"></p></div>';
  const q = s => el.querySelector(s), c = el.querySelectorAll(".ac-c p"), ri = el.querySelectorAll("input"), et = el.querySelectorAll(".ac-s span"); q(".ac-tit").textContent = T; q(".ac-etq").textContent = model.get("etiqueta") || ""; q(".ac-idea").innerHTML = md(model.get("idea") || "");
  const sec = t => 2 + Math.round(t * (P[S.p][0] - 4));
  function pinta() {
    const [p, g] = P[S.p], a = sec(S.a), b = sec(S.b), A = pot(g, a, p), B = pot(g, b, p), K = pot(B, a, p), pon = (i, t, v) => c[i].innerHTML = t + "<b>" + num(v) + "</b>";
    el.querySelectorAll(".ac-p").forEach((x, i) => x.setAttribute("aria-pressed", i === S.p)); ri[0].value = S.a; ri[1].value = S.b; et[0].textContent = "Secreto de Ana: " + num(a); et[1].textContent = "Secreto de Blas: " + num(b);
    pon(0, "Su secreto, a", a); pon(1, "Calcula gᵃ y lo manda", A); pon(2, "Calcula Bᵃ", K); c[3].innerHTML = "Lo que acuerdan<b>p = " + num(p) + "</b><b>g = " + g + "</b>"; c[4].innerHTML = "Lo que pasa<b>A = " + num(A) + "</b><b>B = " + num(B) + "</b>"; c[5].innerHTML = "¿El número de los dos?<b>" + (S.e === null ? "?" : num(pot(B, S.e, p))) + "</b>"; pon(6, "Su secreto, b", b); pon(7, "Calcula gᵇ y lo manda", B); pon(8, "Calcula Aᵇ", pot(A, b, p));
    q(".ac-narr").innerHTML = md(S.e === null ? "Los dos llegan al **" + num(K) + "**, y ese número no ha viajado. Quien escucha tiene lo del centro, y le falta un secreto." : "Prueba g, g², g³… hasta que sale A. Ha tardado **" + num(S.e) + "** " + (S.e === 1 ? "intento" : "intentos") + (S.ms > 15 ? ", y tu ordenador, " + (S.ms / 1000).toFixed(2).replace(".", ",") + " segundos" : "") + ". " + (S.p < 3 ? "Con números así de pequeños, lo consigue." : "Y este número tiene 8 cifras. Los de verdad tienen más de 600."));
  }
  el.querySelectorAll(".ac-p").forEach((x, i) => x.onclick = () => { S.p = i; S.e = null; pinta(); }); ri[0].oninput = () => { S.a = +ri[0].value; S.e = null; pinta(); }; ri[1].oninput = () => { S.b = +ri[1].value; S.e = null; pinta(); };
  q(".ac-esp").onclick = () => { const [p, g] = P[S.p], t = performance.now(); S.e = espia(g, pot(g, sec(S.a), p), p); S.ms = performance.now() - t; pinta(); }; pinta();
}
export default { render };
