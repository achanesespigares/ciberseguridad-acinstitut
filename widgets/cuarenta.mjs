// cuarenta.mjs · Los 45 avisos que recibió curl en noviembre de 2026 (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Cifras de daniel.haxx.se, 18 de noviembre de 2026. No se conecta a nada.
const ESTILOS = `
.cu{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.cu *{ box-sizing:border-box; } .cu p{ margin:0; }
.cu-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .cu-tit{ font:700 18px/1.2 var(--titulo); } .cu-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.cu-idea{ color:var(--sub); max-width:72ch; } .cu code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.cu-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.cu-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .cu-b:hover{ background:var(--suave); } .cu button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.cu-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .cu-b.prim:hover{ background:var(--oscuro); } .cu-b:disabled{ opacity:.35; cursor:default; } .cu-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .cu-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.cu-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .cu-narr{ min-height:7.8em; } }
.cu:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .cu:fullscreen .cu-tit{ font-size:26px; }
.cu-g{ display:grid; grid-template-columns:repeat(15,minmax(0,1fr)); gap:5px; } .cu-g i{ aspect-ratio:1; border:2px solid var(--tinta); background:#fff; } .cu-g i.a{ background:#F0D9DF; border-color:var(--acento); } .cu-g i.v{ background:var(--acento); border-color:var(--acento); } .cu-g i.b{ background:#C9C2B8; border-color:#6B6B6B; } .cu-g i.n{ background:#fff; border-color:var(--fila); } .cu-g i.x{ background:var(--tinta); border-color:var(--tinta); } @container (max-width:560px){ .cu-g{ grid-template-columns:repeat(9,minmax(0,1fr)); } }
.cu-l{ display:flex; flex-wrap:wrap; gap:6px 16px; font:600 13.5px/1.4 var(--titulo); min-height:2.8em; } .cu-l span::before{ content:""; display:inline-block; width:13px; height:13px; margin-right:7px; vertical-align:-1px; border:2px solid var(--tinta); background:#fff; } .cu-l .a::before{ background:#F0D9DF; border-color:var(--acento); } .cu-l .v::before{ background:var(--acento); border-color:var(--acento); } .cu-l .b::before{ background:#C9C2B8; border-color:#6B6B6B; } .cu-l .n::before{ border-color:var(--fila); } .cu-l .x::before{ background:var(--tinta); } @container (max-width:560px){ .cu-l{ min-height:7.6em; align-content:start; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map();
export const FUE = [["v", 5, "Fallo de seguridad"], ["b", 36, "Error corriente, sin peligro"], ["n", 3, "No era nada"], ["x", 1, "Al revés"]];
function render({ model, el }) {
  const C = { titulo: model.get("titulo") || "", etiqueta: model.get("etiqueta") || "", idea: model.get("idea") || "" }, S = MEMO.get(C.titulo) || { m: 0 }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="cu"><div class="cu-cab"><span class="cu-tit"></span><span class="cu-etq"></span></div><p class="cu-idea"></p><div class="cu-fila"><button type="button" class="cu-b">Lo que decía la IA</button><button type="button" class="cu-b">Lo que eran</button></div><p class="cu-narr" aria-live="polite"></p><div class="cu-g"></div><div class="cu-l"></div></div>';
  const q = s => el.querySelector(s); q(".cu-tit").textContent = C.titulo; q(".cu-etq").textContent = C.etiqueta; q(".cu-idea").innerHTML = md(C.idea);
  function pinta() {
    el.querySelectorAll(".cu-b").forEach((b, i) => b.setAttribute("aria-pressed", i === S.m)); const F = S.m ? FUE : [["a", 45, "«Fallo de seguridad»"]];
    q(".cu-narr").innerHTML = md(S.m ? "**41 de 45** servían para algo: había algo que arreglar. Pero de seguridad eran **5**, y leves. Y uno estaba **al revés**: su arreglo habría creado el fallo del que avisaba." : "Un correo, y dentro **45 fallos de seguridad**. El dueño del programa tiene que mirarlos uno a uno.");
    q(".cu-g").innerHTML = F.map(([c, n]) => ('<i class="' + c + '"></i>').repeat(n)).join(""); q(".cu-l").innerHTML = F.map(([c, n, t]) => '<span class="' + c + '">' + n + " · " + t + "</span>").join("");
  }
  el.querySelectorAll(".cu-b").forEach((b, i) => b.onclick = () => { S.m = i; pinta(); }); pinta();
}
export default { render };
