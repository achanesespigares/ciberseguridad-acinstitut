// cable.mjs · Lo que se lee en el cable con http y con https (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Bytes de verdad, de datos/red.json (herramientas/red.py).
const ESTILOS = `
.cb{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.cb *{ box-sizing:border-box; } .cb p{ margin:0; }
.cb-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .cb-tit{ font:700 18px/1.2 var(--titulo); } .cb-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.cb-idea{ color:var(--sub); max-width:72ch; } .cb code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.cb-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.cb-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .cb-b:hover{ background:var(--suave); } .cb button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.cb-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .cb-b.prim:hover{ background:var(--oscuro); } .cb-b:disabled{ opacity:.35; cursor:default; } .cb-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .cb-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.cb-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .cb-narr{ min-height:7.8em; } }
.cb:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .cb:fullscreen .cb-tit{ font-size:26px; }
.cb-l{ display:grid; gap:6px; } .cb-m{ border:1.6px solid var(--tinta); border-radius:7px; padding:8px 11px; } .cb-m > b{ font:600 12.5px/1.3 var(--titulo); display:block; margin-bottom:3px; } .cb-m code{ background:none; padding:0; font-size:12.5px; line-height:1.5; color:var(--banda); display:-webkit-box; -webkit-line-clamp:3; -webkit-box-orient:vertical; overflow:hidden; } .cb-m code.todo{ color:var(--tinta); -webkit-line-clamp:8; } .cb-m mark{ background:var(--acento); color:#fff; padding:1px 3px; border-radius:3px; font-weight:600; }
.cb-q{ display:grid; grid-template-columns:repeat(5,minmax(0,1fr)); gap:6px; } .cb-q > div{ border:2px solid var(--verde); background:var(--verdes); padding:8px 6px; text-align:center; font:600 12.5px/1.3 var(--titulo); display:flex; flex-direction:column; justify-content:space-between; gap:5px; } .cb-q > div.ve{ border-color:var(--acento); background:#F3E3E7; } .cb-q strong{ white-space:nowrap; font:700 15px/1.2 var(--titulo); color:var(--verde); } .cb-q .ve strong{ color:var(--acento); } @container (max-width:560px){ .cb-q{ grid-template-columns:repeat(2,minmax(0,1fr)); } .cb-q > div{ flex-direction:row; align-items:center; text-align:left; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), num = n => String(n).replace(/\B(?=(\d{3})+$)/g, "."), Q = [["web", "Qué web"], ["pagina", "Qué página"], ["buscas", "Qué buscas"], ["sesion", "Tu pulsera"], ["contesta", "Qué te contesta"]], BUSCA = /tienda\.example|\/regalos|anillo|ana-7731|45 euros/gi;
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { m: "http" }; MEMO.set(C.titulo, S); const DICE = { http: "Dos mensajes, y **se lee todo**. Quien tenga la pulsera de Ana puede hacerse pasar por ella sin saber su clave.", https: "Seis mensajes: cuatro para saludarse y dos con la página. Solo se lee **el nombre de la web**, en el primero. También se ve cuánto ocupa cada uno." };
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="cb"><div class="cb-cab"><span class="cb-tit"></span><span class="cb-etq"></span></div><p class="cb-idea"></p><div class="cb-fila"><button type="button" class="cb-b" data-m="http">http:// sin candado</button><button type="button" class="cb-b" data-m="https">https:// con candado</button></div><p class="cb-narr" aria-live="polite"></p><div class="cb-q"></div><div class="cb-l"></div></div>';
  const q = s => el.querySelector(s); q(".cb-tit").textContent = C.titulo; q(".cb-etq").textContent = C.etiqueta || ""; q(".cb-idea").innerHTML = md(C.idea || "");
  function pinta() {
    const M = D.cable[S.m]; el.querySelectorAll(".cb-b").forEach(b => b.setAttribute("aria-pressed", b.dataset.m === S.m)); q(".cb-narr").innerHTML = md(DICE[S.m]);
    q(".cb-q").innerHTML = Q.map(([k, t]) => '<div class="' + (M.se_ve[k] ? "ve" : "") + '">' + t + "<strong>" + (M.se_ve[k] ? "Se ve" : "No") + "</strong></div>").join("");
    q(".cb-l").innerHTML = M.envios.map(e => '<div class="cb-m"><b>' + (e.de ? "La web → tú" : "Tú → la web") + " · " + num(e.bytes) + ' bytes</b><code class="' + (S.m === "http" ? "todo" : "") + '">' + esc(S.m === "http" ? e.visto : (i => i < 0 ? e.visto.slice(0, 200) : "…" + e.visto.slice(i - 40, i + 160))(e.visto.indexOf("tienda.example"))).replace(BUSCA, "<mark>$&</mark>") + "</code></div>").join("");
  }
  el.querySelectorAll(".cb-b").forEach(b => b.onclick = () => { S.m = b.dataset.m; pinta(); }); pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/red.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
