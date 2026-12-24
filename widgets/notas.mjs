// notas.mjs · Quién puede leer qué nota, con tres programas (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Lo que pasó al ejecutar los programas del libro: datos/agujeros.json (herramientas/agujeros.py).
const ESTILOS = `
.nt{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.nt *{ box-sizing:border-box; } .nt p{ margin:0; }
.nt-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .nt-tit{ font:700 18px/1.2 var(--titulo); } .nt-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.nt-idea{ color:var(--sub); max-width:72ch; } .nt code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.nt-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.nt-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .nt-b:hover{ background:var(--suave); } .nt button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.nt-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .nt-b.prim:hover{ background:var(--oscuro); } .nt-b:disabled{ opacity:.35; cursor:default; } .nt-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .nt-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.nt-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .nt-narr{ min-height:7.8em; } }
.nt:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .nt:fullscreen .nt-tit{ font-size:26px; }
.nt table{ border-collapse:collapse; width:100%; table-layout:fixed; margin:0; font-size:14px; } .nt th, .nt td{ border:1px solid var(--fila); padding:10px 6px; text-align:center; line-height:1.3; } .nt thead th{ background:var(--tinta); color:#fff; font:600 13px/1.3 var(--titulo); } .nt th:first-child{ text-align:left; width:31%; padding-left:10px; } .nt th small{ display:block; font:400 12px/1.3 var(--texto); opacity:.85; } .nt tbody th{ font:600 14px/1.3 var(--titulo); } .nt td{ font:600 13.5px/1.3 var(--titulo); height:58px; } .nt td.ok{ background:var(--verdes); color:var(--verde); } .nt td.mal{ background:var(--acento); color:#fff; } .nt td.no{ background:#fff; color:var(--banda); font-weight:500; } @container (max-width:560px){ .nt th, .nt td{ padding:8px 3px; } .nt td{ font-size:12px; height:66px; } .nt thead th{ font-size:12px; } .nt th:first-child{ padding-left:6px; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), MODOS = [["abierta", "No mira nada"], ["medias", "Mira si has entrado"], ["bien", "Mira de quién es"]], GENTE = [["Ana", "alumna de 2.º A"], ["Luis", "alumno de 2.º A"], ["Marta", "profe de 2.º A"], ["Un desconocido", "no ha entrado"]], NOTAS = [["La 1", "de Ana, 2.º A"], ["La 2", "de Luis, 2.º A"], ["La 3", "de Eva, 2.º B"]];
export const DEBE = [[1, 0, 0], [0, 1, 0], [1, 1, 0], [0, 0, 0]];
const DICE = ["Cualquiera que escriba el número de una nota **la lee**. Hasta quien no ha entrado.", "Ya no entra la gente de fuera. Pero **Luis lee la nota de Ana**: ha entrado, sí, y nadie le pregunta si esa es la suya. Es el fallo más corriente, porque al probarlo tú, funciona.", "Ahora la pregunta es completa: **quién eres y si esto te toca**. Marta ve las de su grupo, y la de Eva no."];
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { m: 0 }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="nt"><div class="nt-cab"><span class="nt-tit"></span><span class="nt-etq"></span></div><p class="nt-idea"></p><div class="nt-fila">' + MODOS.map(m => '<button type="button" class="nt-b">' + m[1] + "</button>").join("") + '</div><p class="nt-narr" aria-live="polite"></p><table></table></div>';
  const q = s => el.querySelector(s); q(".nt-tit").textContent = C.titulo; q(".nt-etq").textContent = C.etiqueta || ""; q(".nt-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const M = D.notas[MODOS[S.m][0]]; el.querySelectorAll(".nt-b").forEach((b, i) => b.setAttribute("aria-pressed", i === S.m)); q(".nt-narr").innerHTML = md(DICE[S.m]);
    q("table").innerHTML = "<thead><tr><th>Pide…</th>" + NOTAS.map(n => "<th>" + n[0] + "<small>" + n[1] + "</small></th>").join("") + "</tr></thead><tbody>" + GENTE.map((g, i) => "<tr><th>" + g[0] + "<small>" + g[1] + "</small></th>" + M[i].map((v, j) => '<td class="' + (v === "sí" ? (DEBE[i][j] ? "ok" : "mal") : "no") + '">' + (v === "sí" ? (DEBE[i][j] ? "✓ La lee" : "✕ La lee, y no debe") : "«" + v + "»") + "</td>").join("") + "</tr>").join("") + "</tbody>";
  }
  el.querySelectorAll(".nt-b").forEach((b, i) => b.onclick = () => { S.m = i; pinta(); }); pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/agujeros.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
