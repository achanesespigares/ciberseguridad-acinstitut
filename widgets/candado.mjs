// candado.mjs · Un candado que cierra cualquiera y abre uno (RSA) (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// La cuenta es la de verdad, con primos de juguete.
const ESTILOS = `
.ca{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ca *{ box-sizing:border-box; } .ca p{ margin:0; }
.ca-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ca-tit{ font:700 18px/1.2 var(--titulo); } .ca-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ca-idea{ color:var(--sub); max-width:72ch; } .ca code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ca-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ca-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .ca-b:hover{ background:var(--suave); } .ca button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ca-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ca-b.prim:hover{ background:var(--oscuro); } .ca-b:disabled{ opacity:.35; cursor:default; } .ca-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ca-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.ca-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .ca-narr{ min-height:7.8em; } }
.ca:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .ca:fullscreen .ca-tit{ font-size:26px; }
.ca-ps{ display:grid; gap:8px; } .ca-p{ border:1.6px solid var(--tinta); border-radius:7px; padding:9px 12px; line-height:1.45; display:grid; grid-template-columns:4.2em minmax(0,1fr); gap:10px; align-items:start; } .ca-p > b{ font:600 14px/1.5 var(--titulo); color:var(--acento); } .ca-p code{ background:none; padding:0; font-size:14px; } .ca-p.pub{ background:var(--suave); border-color:var(--acento); } .ca-p.ok{ background:var(--verdes); border-color:var(--verde); } .ca-p.ok > b{ color:var(--verde); } .ca-n{ font:600 14px var(--titulo); display:flex; gap:10px; align-items:center; flex-wrap:wrap; } .ca-n input{ accent-color:var(--acento); width:min(240px,60cqw); height:28px; margin:0; } .ca-n b{ font:600 18px var(--mono); color:var(--acento); min-width:2.2em; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), pot = (g, e, p) => { let r = 1n, b = BigInt(g), n = BigInt(e), m = BigInt(p); for (; n; n >>= 1n) { if (n & 1n) r = r * b % m; b = b * b % m; } return Number(r); };
const mcd = (a, b) => b ? mcd(b, a % b) : a, num = n => String(n).replace(/\B(?=(\d{3})+$)/g, ".");
export function llaves(p, q) { const f = (p - 1) * (q - 1); let e = 3; while (mcd(e, f) !== 1) e += 2; let d = 1; while (d * e % f !== 1) d++; return { n: p * q, f, e, d }; }
export { pot }; export const PRIMOS = [[11, 17], [23, 41], [61, 53]];
function render({ model, el }) {
  const T = model.get("titulo"), S = MEMO.get(T) || { i: 0, m: 42 }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ca"><div class="ca-cab"><span class="ca-tit"></span><span class="ca-etq"></span></div><p class="ca-idea"></p><div class="ca-fila">' + PRIMOS.map(x => '<button type="button" class="ca-b">' + x.join(" y ") + '</button>').join("") + '</div><label class="ca-n">El mensaje de Ana <input type="range" min="2" max="180" step="1"><b></b></label><div class="ca-ps" aria-live="polite"></div></div>';
  const q = s => el.querySelector(s), r = q("input"); q(".ca-tit").textContent = T; q(".ca-etq").textContent = model.get("etiqueta") || ""; q(".ca-idea").innerHTML = md(model.get("idea") || "");
  function pinta() {
    const [p, z] = PRIMOS[S.i], L = llaves(p, z), c = pot(S.m, L.e, L.n), v = pot(c, L.d, L.n), fila = (k, b, t) => '<div class="ca-p ' + k + '"><b>' + b + "</b><span>" + md(t) + "</span></div>";
    el.querySelectorAll(".ca-b").forEach((b, i) => b.setAttribute("aria-pressed", i === S.i)); r.value = S.m; q(".ca-n b").textContent = S.m;
    q(".ca-ps").innerHTML = fila("", "Blas", "Multiplica sus dos primos: `" + p + " × " + z + " = " + num(L.n) + "`. Con ellos calcula su llave, **" + L.d + "**, y se la queda.") + fila("pub", "A la vista", "El candado abierto: **" + num(L.n) + "** y **" + L.e + "**. Lo puede usar cualquiera.") + fila("", "Ana", "Cierra: `" + S.m + "^" + L.e + "`, y se queda con el resto al dividir entre " + num(L.n) + ".") + fila("pub", "A la vista", "Pasa el **" + num(c) + "**" + (c === S.m ? ". Casualidad: es el mismo número. Con primos tan pequeños pasa a veces." : ".")) + fila("ok", "Blas", "Abre: `" + num(c) + "^" + L.d + "`, y el resto al dividir entre " + num(L.n) + ". Sale **" + v + "**.");
  }
  el.querySelectorAll(".ca-b").forEach((b, i) => b.onclick = () => { S.i = i; pinta(); }); r.oninput = () => { S.m = +r.value; pinta(); }; pinta();
}
export default { render };
