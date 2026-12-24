// fuga.mjs · Roban una clave: ¿cuántas webs se abren? (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Una historia dibujada, con claves inventadas. No se conecta a nada.
const ESTILOS = `
.fu{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.fu *{ box-sizing:border-box; } .fu p{ margin:0; }
.fu-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .fu-tit{ font:700 18px/1.2 var(--titulo); } .fu-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.fu-idea{ color:var(--sub); max-width:72ch; } .fu code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.fu-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.fu-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .fu-b:hover{ background:var(--suave); } .fu button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.fu-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .fu-b.prim:hover{ background:var(--oscuro); } .fu-b:disabled{ opacity:.35; cursor:default; } .fu-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .fu-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.fu-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .fu-narr{ min-height:7.8em; } }
.fu:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .fu:fullscreen .fu-tit{ font-size:26px; }
.fu-s{ display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:10px; list-style:none; margin:0; padding:0; } @container (max-width:620px){ .fu-s{ grid-template-columns:minmax(0,1fr); gap:8px; } }
.fu-s li{ margin:0; border:2px solid var(--verde); border-radius:9px; padding:12px; background:#fff; transition:background .4s,border-color .4s; display:flex; flex-direction:column; gap:4px; } .fu-s strong{ font:700 15px/1.2 var(--titulo); } .fu-s .cl{ font:500 13px/1.45 var(--mono); overflow-wrap:anywhere; min-height:3em; } .fu-s em{ font:600 13px/1.3 var(--titulo); color:var(--verde); margin-top:auto; }
@container (max-width:620px){ .fu-s li{ display:grid; grid-template-columns:5.5em minmax(0,1fr) auto; align-items:center; gap:8px; } .fu-s .cl{ min-height:0; } .fu-s em{ margin:0; } }
.fu-s .cae{ border-color:var(--acento); background:#F3E3E7; } .fu-s .cae em{ color:var(--acento); } .fu-s .rob{ border-color:var(--acento); background:var(--acento); color:#fff; } .fu-s .rob em{ color:#fff; }
@media (prefers-reduced-motion:reduce){ .fu *{ transition:none !important; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), SITIOS = ["Foro", "Correo", "Banco", "Tienda", "Vídeos"];
// Las tres maneras de repartir claves. `prueba`: lo que escribe quien ha robado la del foro
const CASOS = [
  { n: "La misma en todas", c: () => "x7$kQ2pm", p: "La prueba, tal cual, en las otras cuatro webs.", cae: true, f: "**Han entrado en las cinco.** La clave era buena: ocho signos al azar. Ha dado igual, porque ya la sabían." },
  { n: "Con un truco", c: s => "x7$kQ2pm-" + s.toLowerCase().normalize("NFD").replace(/[^a-z]/g, ""), p: "Lee `x7$kQ2pm-foro` y cambia el final en cada web.", cae: true, f: "**Han entrado en las cinco.** El truco se ve en cuanto se lee una sola clave." },
  { n: "Una distinta en cada una", c: s => ({ Foro: "R4#tm9Lz", Correo: "p.Vw8c!K", Banco: "7hQ%yd2N", Tienda: "Bx3-fjU6", "Vídeos": "gT5&kz1W" })[s], p: "Prueba la del foro en las otras cuatro.", cae: false, f: "**Solo han perdido el foro.** Cambias esa, y ya está. Nadie recuerda cinco claves así: las recuerda un gestor." }];
function render({ model, el }) {
  const T = model.get("titulo") || "", S = MEMO.get(T) || { c: 0, k: 0 }; MEMO.set(T, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="fu"><div class="fu-cab"><span class="fu-tit"></span><span class="fu-etq"></span></div><p class="fu-idea"></p><div class="fu-fila fu-cs">' + CASOS.map(x => '<button type="button" class="fu-b">' + x.n + "</button>").join("") + '</div><div class="fu-fila"><button type="button" class="fu-b fu-atras" aria-label="Paso anterior">◀</button><button type="button" class="fu-b prim fu-sigue">Paso ▶</button><span class="fu-cuenta"></span></div><p class="fu-narr" aria-live="polite"></p><ul class="fu-s"></ul></div>';
  const q = s => el.querySelector(s); q(".fu-tit").textContent = T; q(".fu-etq").textContent = model.get("etiqueta") || ""; q(".fu-idea").innerHTML = md(model.get("idea") || "");
  function pinta() {
    const x = CASOS[S.c];
    el.querySelectorAll(".fu-cs button").forEach((b, i) => b.setAttribute("aria-pressed", i === S.c));
    q(".fu-narr").innerHTML = md(["Una persona, cinco webs. Todo en orden.", "Entran en el foro, que guardaba mal las claves, y se llevan la suya. " + x.p, x.f][S.k]);
    q(".fu-s").innerHTML = SITIOS.map((s, i) => { const r = i === 0 && S.k > 0, c = i > 0 && S.k > 1 && x.cae; return '<li class="' + (r ? "rob" : c ? "cae" : "") + '"><strong>' + s + '</strong><span class="cl">' + esc(x.c(s)) + "</span><em>" + (r ? "Robada" : c ? "Abierta" : "Cerrada") + "</em></li>"; }).join("");
    q(".fu-cuenta").textContent = S.k + " de 2"; q(".fu-atras").disabled = !S.k; q(".fu-sigue").disabled = S.k === 2;
  }
  el.querySelectorAll(".fu-cs button").forEach((b, i) => b.onclick = () => { S.c = i; S.k = 0; pinta(); });
  q(".fu-sigue").onclick = () => { S.k++; pinta(); }; q(".fu-atras").onclick = () => { S.k--; pinta(); }; pinta();
}
export default { render };
