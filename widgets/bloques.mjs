// bloques.mjs · El mismo dibujo cifrado de tres maneras con AES (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// Enseña lo que pasó en datos/cifrado.json (herramientas/cifrar.py).
const ESTILOS = `
.bl{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.bl *{ box-sizing:border-box; } .bl p{ margin:0; }
.bl-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .bl-tit{ font:700 18px/1.2 var(--titulo); } .bl-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.bl-idea{ color:var(--sub); max-width:72ch; } .bl code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.bl-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.bl-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .bl-b:hover{ background:var(--suave); } .bl button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.bl-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .bl-b.prim:hover{ background:var(--oscuro); } .bl-b:disabled{ opacity:.35; cursor:default; } .bl-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .bl-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.bl-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .bl-narr{ min-height:7.8em; } }
.bl:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .bl:fullscreen .bl-tit{ font-size:26px; }
.bl-l{ display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:12px; } @container (max-width:480px){ .bl-l{ gap:7px; } } .bl-p{ margin:0; } .bl-p span{ font:600 13px/1.25 var(--titulo); display:flex; align-items:end; justify-content:center; text-align:center; min-height:calc(2.5em + 6px); padding-bottom:5px; } .bl-p > div{ border:2px solid var(--tinta); aspect-ratio:1; display:grid; place-items:center; overflow:hidden; } .bl-p canvas{ width:100%; height:100%; image-rendering:pixelated; display:block; } .bl-p .no{ background:var(--verde); color:#fff; font:700 clamp(12px,3.6cqw,19px)/1.3 var(--titulo); text-align:center; padding:6px; height:100%; width:100%; display:grid; place-items:center; }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const MEMO = new Map(), DATOS = new Map(), bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)), ORDEN = ["ecb", "ctr", "gcm"], NOM = ["Trozo a trozo", "Con contador", "Con contador y sello"];
const DICE = [["Cada trozo se cifra **por su cuenta**. Los trozos iguales salen iguales, y el candado se sigue viendo.", "Ha llegado con un trozo estropeado, y **nadie avisa**."], ["A cada trozo le toca **un número distinto**, y sale distinto aunque sea igual. Ya no se ve nada.", "Ha cambiado **un solo punto**, a la izquierda de la cerradura, y el programa lo da por bueno. En una foto da igual. En una transferencia, no."], ["Se ve igual que el anterior, pero al final lleva un **sello** de 16 bytes, hecho con la llave.", "El sello no cuadra. El programa **no abre**, y te lo dice."]];
function monta(D, C, el) {
  const S = MEMO.get(C.titulo) || { m: 0, t: false }; MEMO.set(C.titulo, S);
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="bl"><div class="bl-cab"><span class="bl-tit"></span><span class="bl-etq"></span></div><p class="bl-idea"></p><div class="bl-fila">' + NOM.map(x => '<button type="button" class="bl-b bl-m">' + x + "</button>").join("") + '</div><div class="bl-fila"><button type="button" class="bl-b prim bl-toca"></button></div><p class="bl-narr" aria-live="polite"></p><div class="bl-l"></div></div>';
  const q = s => el.querySelector(s), n = D.lado; q(".bl-tit").textContent = C.titulo; q(".bl-etq").textContent = C.etiqueta || ""; q(".bl-idea").innerHTML = md(C.idea || "");
  const caja = t => '<figure class="bl-p"><span>' + t + "</span><div></div></figure>";
  function pon(c, b64) { const k = document.createElement("canvas"); k.width = k.height = n; const x = k.getContext("2d"), im = x.createImageData(n, n); bytes(b64).forEach((v, i) => { im.data[4 * i] = im.data[4 * i + 1] = im.data[4 * i + 2] = v; im.data[4 * i + 3] = 255; }); x.putImageData(im, 0, 0); c.replaceChildren(k); }
  function pinta() {
    const M = D.modos[ORDEN[S.m]]; el.querySelectorAll(".bl-m").forEach((b, i) => b.setAttribute("aria-pressed", i === S.m)); q(".bl-toca").textContent = S.t ? "Dejarlo como estaba" : "Cambiar un byte por el camino ▶"; q(".bl-narr").innerHTML = md(DICE[S.m][S.t ? 1 : 0]);
    q(".bl-l").innerHTML = caja("El dibujo") + caja("Cifrado") + caja(S.t ? "Al abrirlo, tocado" : "Al abrirlo"); const c = el.querySelectorAll(".bl-p > div"); pon(c[0], D.dibujo); pon(c[1], M.cifrado); if (S.t && M.avisa) c[2].innerHTML = '<div class="no">No se abre: lo han tocado</div>'; else pon(c[2], S.t ? M.tocado : D.dibujo);
    c.forEach((x, i) => { x.setAttribute("role", "img"); x.setAttribute("aria-label", ["Un candado", S.m ? "Ruido" : "Ruido en el que se distingue un candado", S.t ? ["El candado con un trozo mal", "El candado con un punto mal", "No se abre"][S.m] : "El mismo candado"][i]); });
  }
  el.querySelectorAll(".bl-m").forEach((b, i) => b.onclick = () => { S.m = i; S.t = false; pinta(); }); q(".bl-toca").onclick = () => { S.t = !S.t; pinta(); }; pinta();
}
function render({ model, el }) {
  const C = Object.fromEntries(["titulo", "etiqueta", "idea"].map(n => [n, model.get(n)])), A = "datos/cifrado.json";
  if (DATOS.has(A)) return monta(DATOS.get(A), C, el);
  el.textContent = "Cargando el visualizador…";
  fetch(new URL("../" + A, import.meta.url)).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(D => { DATOS.set(A, D); monta(D, C, el); }).catch(e => { el.textContent = "No se ha podido cargar el visualizador (" + A + "): " + e.message; });
}
export default { render };
