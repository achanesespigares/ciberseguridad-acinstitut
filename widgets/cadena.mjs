// cadena.mjs · Seis papeles de una web, y lo que dice el navegador (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Los motivos salen de datos/red.json (herramientas/red.py).
const ESTILOS = `
.cn{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.cn *{ box-sizing:border-box; } .cn p{ margin:0; }
.cn-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .cn-tit{ font:700 18px/1.2 var(--titulo); } .cn-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.cn-idea{ color:var(--sub); max-width:72ch; } .cn code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.cn-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.cn-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .cn-b:hover{ background:var(--suave); } .cn button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.cn-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .cn-b.prim:hover{ background:var(--oscuro); } .cn-b:disabled{ opacity:.35; cursor:default; } .cn-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .cn-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.cn-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .cn-narr{ min-height:7.8em; } }
.cn:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .cn:fullscreen .cn-tit{ font-size:26px; }
.cn-l{ display:grid; grid-template-columns:minmax(0,1fr) 26px minmax(0,1fr) 26px minmax(0,1fr); align-items:stretch; } .cn-l > i{ font:700 20px var(--titulo); font-style:normal; display:grid; place-items:center; color:var(--verde); } .cn-l > i.mal{ color:var(--acento); } .cn-c{ border:2px solid var(--tinta); border-radius:8px; padding:11px 12px; display:grid; gap:7px; align-content:start; line-height:1.35; font-size:14px; } .cn-c b{ font:600 14.5px/1.3 var(--titulo); overflow-wrap:anywhere; } .cn-c small{ font:600 11.5px/1.2 var(--titulo); color:var(--banda); display:block; } .cn-c.mal{ border-color:var(--acento); background:#F3E3E7; } .cn-c.no{ border-style:dashed; border-color:var(--filete); color:var(--banda); } .cn-c em{ font-style:normal; color:var(--acento); font-weight:700; }
@container (max-width:560px){ .cn-l{ grid-template-columns:minmax(0,1fr); } .cn-l > i{ height:28px; transform:rotate(90deg); } .cn-c{ padding:9px 12px; } }
.cn-v{ padding:12px; background:var(--verde); color:#fff; font:700 17px/1.35 var(--titulo); min-height:4.6em; } .cn-v.mal{ background:var(--acento); } .cn-v code{ display:block; background:none; color:#fff; font-size:12.5px; font-weight:400; margin-top:5px; padding:0; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), R = "Raíz de Ejemplo", I = "Intermedia de Ejemplo", W = "tienda.example", NADIE = "Raíz que nadie conoce";
const CASOS = [["bien", "Todo bien", [W, I, "dentro de 90 días"], null, "Se abre la web", "La web enseña su papel. Lo firma una intermedia, y a ella, una raíz que tu navegador **ya conocía** antes de empezar."], ["caducado", "Caducado", [W, I, "*ayer*"], "w", "No se abre", "Los papeles son buenos, pero **se han pasado de fecha**. Casi siempre es un despiste de quien lleva la web. Aun así, espera a que lo arreglen."], ["otro", "Es de otra web", ["*otra.example*", I, "dentro de 90 días"], "w", "No se abre", "El papel es auténtico, pero **de otro sitio**. Es como enseñar el DNI de tu primo."], ["desconocida", "Lo firma un desconocido", [W, "*" + NADIE + "*", "dentro de 90 días"], "r", "No se abre", "Pone el nombre correcto. El problema es **quién lo dice**: alguien que tu navegador no conoce."], ["solo", "Se lo firma él mismo", [W, "*" + W + "*", "dentro de 90 días"], "r", "No se abre", "«Soy yo, y lo digo yo». Lo verás en la página de tu router o de una impresora. En la web de un banco, **ni se te ocurra seguir**."], ["tocado", "Alguien cambia una letra", ["tiend*a*.example", I, "dentro de 90 días"], "f", "No se abre", "Tenía un papel bueno de `tiendo.example` y le ha cambiado la o por una a. La **firma ya no cuadra**: es el capítulo 10."]];
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { k: 0 }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="cn"><div class="cn-cab"><span class="cn-tit"></span><span class="cn-etq"></span></div><p class="cn-idea"></p><div class="cn-fila">' + CASOS.map(c => '<button type="button" class="cn-b">' + c[1] + "</button>").join("") + '</div><p class="cn-narr" aria-live="polite"></p><div class="cn-l"></div><p class="cn-v"></p></div>';
  const q = s => el.querySelector(s), em = t => esc(t).replace(/\*(.+?)\*/g, "<em>$1</em>"); q(".cn-tit").textContent = C.titulo; q(".cn-etq").textContent = C.etiqueta || ""; q(".cn-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const [id, , [n, f, v], mal, ver, dice] = CASOS[S.k], sin = id === "desconocida" || id === "solo", tarj = (c, t, b, l) => '<div class="cn-c ' + c + '"><small>' + t + "</small><b>" + b + "</b>" + l.map(([x, y]) => "<span><small>" + x + "</small>" + y + "</span>").join("") + "</div>";
    el.querySelectorAll(".cn-b").forEach((b, i) => b.setAttribute("aria-pressed", i === S.k)); q(".cn-narr").innerHTML = md(dice);
    q(".cn-l").innerHTML = tarj(sin ? "no" : "", "La raíz, en tu navegador", R, [["", sin ? "No ha firmado nada de esto" : "La trae puesta. No la manda la web"]]) + '<i class="' + (sin ? "mal" : "") + '" aria-hidden="true">' + (sin ? "✕" : "→") + "</i>" + (sin ? tarj("no", "La intermedia", "No hay", [["", "Nadie conocido responde por ella"]]) : tarj("", "La intermedia", I, [["La firma", R]])) + '<i class="' + (sin || mal === "f" ? "mal" : "") + '" aria-hidden="true">' + (sin || mal === "f" ? "✕" : "→") + "</i>" + tarj(mal ? "mal" : "", "El papel de la web", em(n), [["Lo firma", em(f)], ["Vale hasta", em(v)]]);
    q(".cn-v").className = "cn-v" + (mal ? " mal" : ""); q(".cn-v").innerHTML = (mal ? "✕ " : "✓ ") + ver + (mal ? "<code>" + esc(D.cadenas[id]) + "</code>" : "<code>Los tres eslabones cuadran, y el nombre es el que habías escrito.</code>");
  }
  el.querySelectorAll(".cn-b").forEach((b, i) => b.onclick = () => { S.k = i; pinta(); }); pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/red.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
