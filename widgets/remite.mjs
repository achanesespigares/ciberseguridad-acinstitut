// remite.mjs · Quién puede escribir en tu nombre: SPF, DKIM y DMARC (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// No se conecta a nada.
const ESTILOS = `
.rm{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.rm *{ box-sizing:border-box; } .rm p{ margin:0; }
.rm-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .rm-tit{ font:700 18px/1.2 var(--titulo); } .rm-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.rm-idea{ color:var(--sub); max-width:72ch; } .rm code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.rm-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.rm-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .rm-b:hover{ background:var(--suave); } .rm button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.rm-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .rm-b.prim:hover{ background:var(--oscuro); } .rm-b:disabled{ opacity:.35; cursor:default; } .rm-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .rm-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.rm-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .rm-narr{ min-height:7.8em; } }
.rm:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .rm:fullscreen .rm-tit{ font-size:26px; }
.rm-g{ display:grid; gap:10px; } .rm-g > div{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; } .rm-g > div > span{ font:600 13px/1.3 var(--titulo); width:12.5em; } @container (max-width:560px){ .rm-g > div > span{ width:100%; } }
.rm-l{ display:grid; gap:8px; } .rm-c{ display:grid; grid-template-columns:minmax(0,1fr) 11em; border:2px solid var(--tinta); } .rm-c > div{ padding:10px 12px; line-height:1.4; } .rm-c b{ font:600 15px/1.35 var(--titulo); display:block; } .rm-c small{ font:400 13px/1.4 var(--texto); color:var(--banda); display:block; } .rm-c > strong{ display:grid; place-content:center; text-align:center; padding:8px; font:700 15px/1.3 var(--titulo); min-height:78px; background:var(--fondo); } .rm-c > strong.ok{ background:var(--verde); color:#fff; } .rm-c > strong.mal{ background:var(--acento); color:#fff; } @container (max-width:560px){ .rm-c{ grid-template-columns:minmax(0,1fr) 7.6em; } .rm-c > strong{ font-size:13.5px; } .rm .rm-narr{ min-height:9.4em; } }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map();
// Cada correo: ¿sale de un servidor de la lista? ¿lleva la firma del dominio y llega entera?
export const CORREOS = [["El tuyo, a una familia", "Sale de tu servidor.", 1, 1, 1], ["El tuyo, reenviado", "La familia lo tiene desviado a otra cuenta: llega desde un servidor que no es el tuyo.", 0, 1, 1], ["Uno que se hace pasar por ti", "Pone tu dirección en «De», y sale de cualquier sitio.", 0, 0, 0]];
export function llega(c, s) { const pasa = (s.lista && c[2]) || (s.firma && c[3]); return pasa ? "entra" : s.norma === "spam" ? "spam" : "duda"; }
function dice(s) {
  const r = CORREOS.map(c => llega(c, s));
  if (s.norma !== "spam") return s.lista || s.firma ? "Has dicho cuáles son los tuyos, pero no **qué hacer con los demás**. El falso puede colarse." : "No has dicho nada. Quien recibe un correo a tu nombre **tiene que adivinar** si es tuyo.";
  return r[0] === "spam" ? "Has pedido apartar lo que no se pueda comprobar, y no has dado con qué comprobarlo. **Tus propios correos van a la carpeta de sospechosos.** El orden importa." : r[1] === "spam" ? "El falso se aparta, y el reenviado también. Al reenviarse cambia de servidor, y la lista ya no sirve. **Falta la firma.**" : "El falso se aparta, y los tuyos llegan, hasta el reenviado: la firma **viaja dentro del correo**.";
}
function render({ model, el }) {
  const C = { titulo: model.get("titulo") || "", etiqueta: model.get("etiqueta") || "", idea: model.get("idea") || "" }, S = MEMO.get(C.titulo) || { lista: 0, firma: 0, norma: "nada" }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="rm"><div class="rm-cab"><span class="rm-tit"></span><span class="rm-etq"></span></div><p class="rm-idea"></p><div class="rm-g"><div><span>Lista de servidores</span><button type="button" class="rm-b" data-k="lista">SPF</button></div><div><span>Firma en cada correo</span><button type="button" class="rm-b" data-k="firma">DKIM</button></div><div><span>Y si no se comprueba…</span><button type="button" class="rm-b" data-n="nada">No digo nada</button><button type="button" class="rm-b" data-n="spam">Apártalo (DMARC)</button></div></div><p class="rm-narr" aria-live="polite"></p><div class="rm-l"></div></div>';
  const q = s => el.querySelector(s); q(".rm-tit").textContent = C.titulo; q(".rm-etq").textContent = C.etiqueta; q(".rm-idea").innerHTML = md(C.idea);
  function pinta() {
    el.querySelectorAll("[data-k]").forEach(b => b.setAttribute("aria-pressed", !!S[b.dataset.k])); el.querySelectorAll("[data-n]").forEach(b => b.setAttribute("aria-pressed", S.norma === b.dataset.n)); q(".rm-narr").innerHTML = md(dice(S));
    q(".rm-l").innerHTML = CORREOS.map(c => { const r = llega(c, S), t = { entra: "Comprobado: entra", spam: "A sospechosos", duda: "Decide quien lo recibe" }[r]; return '<div class="rm-c"><div><b>' + c[0] + "</b><small>" + c[1] + '</small></div><strong class="' + (r === "duda" ? "" : (r === "entra") === !!c[4] ? "ok" : "mal") + '">' + t + "</strong></div>"; }).join("");
  }
  el.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { S[b.dataset.k] = S[b.dataset.k] ? 0 : 1; pinta(); }); el.querySelectorAll("[data-n]").forEach(b => b.onclick = () => { S.norma = b.dataset.n; pinta(); }); pinta();
}
export default { render };
