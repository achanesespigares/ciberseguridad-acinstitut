// carta.mjs · Una carta que se monta por trozos, y lo que pasa si falta uno (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Directiva: {"titulo","etiqueta","idea","inicio","fin","trozos":[{"b","t","porque","mal"}]}. No se conecta a nada.
const ESTILOS = `
.ct{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.ct *{ box-sizing:border-box; } .ct p{ margin:0; }
.ct-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .ct-tit{ font:700 18px/1.2 var(--titulo); } .ct-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.ct-idea{ color:var(--sub); max-width:72ch; } .ct code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.ct-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.ct-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .ct-b:hover{ background:var(--suave); } .ct button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.ct-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .ct-b.prim:hover{ background:var(--oscuro); } .ct-b:disabled{ opacity:.35; cursor:default; } .ct-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .ct-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.ct-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .ct-narr{ min-height:7.8em; } }
.ct:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .ct:fullscreen .ct-tit{ font-size:26px; }
.ct-p{ display:flex; flex-wrap:wrap; gap:8px; } .ct-h{ border:2px solid var(--tinta); padding:14px 16px; display:grid; gap:9px; align-content:start; line-height:1.5; font-size:15px; } .ct-h p.no{ color:var(--filete); border-left:3px solid var(--fila); padding-left:10px; } .ct-h p.si{ border-left:3px solid var(--verde); padding-left:10px; } .ct-h p.mal{ border-left:3px solid var(--acento); padding-left:10px; background:#F3E3E7; } .ct-h p{ min-height:3em; } @container (max-width:560px){ .ct-h p{ min-height:4.5em; } .ct .ct-narr{ min-height:9.4em; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map();
function render({ model, el }) {
  const C = { titulo: model.get("titulo") || "", etiqueta: model.get("etiqueta") || "", idea: model.get("idea") || "", inicio: model.get("inicio") || "", fin: model.get("fin") || "" }, Z = model.get("trozos") || [], S = MEMO.get(C.titulo) || { p: Z.map(() => 0), u: null }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="ct"><div class="ct-cab"><span class="ct-tit"></span><span class="ct-etq"></span></div><p class="ct-idea"></p><div class="ct-p">' + Z.map((z, i) => '<button type="button" class="ct-b" data-i="' + i + '">' + esc(z.b) + '</button>').join("") + '</div><p class="ct-narr" aria-live="polite"></p><div class="ct-h"></div></div>';
  const q = s => el.querySelector(s); q(".ct-tit").textContent = C.titulo; q(".ct-etq").textContent = C.etiqueta; q(".ct-idea").innerHTML = md(C.idea);
  function pinta() {
    const mal = Z.some((z, i) => z.mal && S.p[i]), todo = Z.every((z, i) => z.mal ? !S.p[i] : S.p[i]);
    el.querySelectorAll("[data-i]").forEach(b => b.setAttribute("aria-pressed", !!S.p[b.dataset.i]));
    q(".ct-narr").innerHTML = md(todo ? C.fin : S.u === null ? C.inicio : Z[S.u].porque + (mal && !(Z[S.u].mal && S.p[S.u]) ? " **Y sigue habiendo algo que sobra.**" : ""));
    q(".ct-h").innerHTML = Z.map((z, i) => S.p[i] ? '<p class="' + (z.mal ? "mal" : "si") + '">' + md(z.t) + "</p>" : z.mal ? "" : '<p class="no">' + esc(z.b) + ": falta</p>").join("");
  }
  el.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const i = +b.dataset.i; S.p[i] = S.p[i] ? 0 : 1; S.u = i; pinta(); }); pinta();
}
export default { render };
