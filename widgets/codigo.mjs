// codigo.mjs · El código de seis cifras que cambia cada 30 segundos (libro de Ciberseguridad · AC Institut · anywidget para MyST / Jupyter Book 2)
// La cuenta es la de verdad (RFC 6238), con un secreto inventado. No se conecta a nada.
const ESTILOS = `
.cd{ --acento:#7A1F36; --suave:#F6F0EE; --oscuro:#5A1628; --verde:#0b6b62; --verdes:#DFF1EE; --banda:#6B6B6B; --filete:#9A9A9A; --fila:#D4D4D4; --fondo:#F4F4F4; --sub:#333; --tinta:#111;
  --titulo:"Montserrat","Helvetica Neue",Arial,sans-serif; --texto:"Arimo","Liberation Sans",Arial,sans-serif; --mono:"IBM Plex Mono",ui-monospace,Menlo,monospace;
  font:400 15px/1.55 var(--texto); color:var(--tinta); background:#fff; display:flex; flex-direction:column; gap:14px; padding:16px; border:1px solid var(--fila); border-radius:10px; margin:1.25rem 0; container-type:inline-size; }
.cd *{ box-sizing:border-box; } .cd p{ margin:0; }
.cd-cab{ display:flex; justify-content:space-between; align-items:baseline; gap:10px; flex-wrap:wrap; } .cd-tit{ font:700 18px/1.2 var(--titulo); } .cd-etq{ font:600 12px/1 var(--titulo); color:var(--acento); border:1.5px solid var(--acento); border-radius:6px; padding:5px 8px; }
.cd-idea{ color:var(--sub); max-width:72ch; } .cd code{ font:500 13.5px var(--mono); background:#fff; padding:0 3px; border-radius:3px; overflow-wrap:anywhere; }
.cd-fila{ display:flex; gap:8px; align-items:center; flex-wrap:wrap; }
.cd-b{ font:600 14px/1 var(--titulo); color:var(--tinta); background:#fff; border:1px solid var(--tinta); border-radius:999px; padding:0 15px; min-height:40px; cursor:pointer; } .cd-b:hover{ background:var(--suave); } .cd button:focus-visible{ outline:3px solid var(--acento); outline-offset:2px; }
.cd-b.prim{ background:var(--acento); border-color:var(--acento); color:#fff; } .cd-b.prim:hover{ background:var(--oscuro); } .cd-b:disabled{ opacity:.35; cursor:default; } .cd-b[aria-pressed=true]{ background:var(--tinta); color:#fff; } .cd-cuenta{ font:600 13px var(--titulo); color:var(--banda); }
.cd-narr{ padding:10px 12px; background:var(--suave); min-height:4.6em; } @container (max-width:560px){ .cd-narr{ min-height:7.8em; } }
.cd:fullscreen{ overflow:auto; margin:0; border-radius:0; font-size:20px; padding:24px 32px; } .cd:fullscreen .cd-tit{ font-size:26px; }
.cd-dos{ display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:12px; } .cd-c{ border:2px solid var(--tinta); } .cd-c h6{ margin:0; background:var(--tinta); color:#fff; font:600 14px/1.3 var(--titulo); padding:8px 12px; } .cd-c div{ padding:12px; display:grid; gap:6px; font-size:14px; }
.cd-n{ font:600 clamp(24px,8cqw,38px)/1.1 var(--mono); color:var(--acento); letter-spacing:.04em; } .cd-c code{ background:none; padding:0; }
.cd-t{ height:12px; background:var(--fondo); } .cd-t i{ display:block; height:100%; background:var(--acento); }
`;
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const md = t => String(t).split("`").map((s, i) => i % 2 ? "<code>" + esc(s).replace(/\*/g, "&#42;") + "</code>" : esc(s)).join("").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
const SECRETO = "KRXXE5DJNRWGCIDDN5XCAY3F";                    // inventado, para este dibujo (es «Tortilla con ce», en base32)
const deBase32 = s => { let b = ""; for (const c of s) b += "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567".indexOf(c).toString(2).padStart(5, "0"); return new Uint8Array(b.match(/.{8}/g).map(x => parseInt(x, 2))); };
export async function totp(clave, t, cifras = 6) {             // RFC 6238, con la criptografía del navegador
  const m = new DataView(new ArrayBuffer(8)); m.setBigUint64(0, BigInt(Math.floor(t / 30)));
  const k = await crypto.subtle.importKey("raw", clave, { name: "HMAC", hash: "SHA-1" }, false, ["sign"]), h = new Uint8Array(await crypto.subtle.sign("HMAC", k, m.buffer)), o = h[19] & 15;
  return String((new DataView(h.buffer).getUint32(o) & 0x7fffffff) % 10 ** cifras).padStart(cifras, "0");
}
const HORA = t => new Date(t * 1000).toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit", second: "2-digit" });
function render({ model, el }) {
  el.innerHTML = "<style>" + ESTILOS + '</style><div class="cd"><div class="cd-cab"><span class="cd-tit"></span><span class="cd-etq"></span></div><p class="cd-idea"></p><div class="cd-fila"><button type="button" class="cd-b prim cd-mas">Adelantar 30 segundos ▶</button><button type="button" class="cd-b cd-des">Retrasar el móvil 5 minutos</button></div><p class="cd-narr" aria-live="polite"></p><div class="cd-dos">' + ["Tu móvil, sin conexión", "La web"].map(t => '<section class="cd-c"><h6>' + t + '</h6><div><span>Hora: <code class="h"></code></span><span>Secreto: <code>KRXX…CAY3F</code></span><span class="cd-n"></span></div></section>').join("") + '</div><div><p class="cd-q"></p><div class="cd-t"><i></i></div></div></div>';
  const q = s => el.querySelector(s), C = [...el.querySelectorAll(".cd-c")], K = deBase32(SECRETO); let salto = 0, atraso = 0, visto = "";
  q(".cd-tit").textContent = model.get("titulo") || ""; q(".cd-etq").textContent = model.get("etiqueta") || ""; q(".cd-idea").innerHTML = md(model.get("idea") || "");
  async function tic() {
    if (!el.isConnected && visto) return clearInterval(reloj);
    const t = Math.floor(Date.now() / 1000) + salto, ts = [t - atraso, t];
    try { const cs = await Promise.all(ts.map(x => totp(K, x))); C.forEach((c, i) => { c.querySelector(".h").textContent = HORA(ts[i]); c.querySelector(".cd-n").textContent = cs[i].slice(0, 3) + " " + cs[i].slice(3); });
      const n = cs[0] === cs[1] ? "Los dos números son **iguales**, y nadie se los ha mandado a nadie. Cada uno ha hecho la misma cuenta, con el mismo secreto y la misma hora." : "Ya **no coinciden**. El secreto es el mismo, pero el móvil tiene mal la hora. Por eso falla un código que parece bueno."; if (n !== visto) { visto = n; q(".cd-narr").innerHTML = md(n); }
    } catch (e) { visto = "x"; q(".cd-narr").textContent = "Este navegador no deja hacer la cuenta aquí."; }
    const r = 30 - t % 30; q(".cd-q").textContent = "Cambia dentro de " + r + (r === 1 ? " segundo" : " segundos"); q(".cd-t i").style.width = r / 30 * 100 + "%"; q(".cd-des").setAttribute("aria-pressed", atraso > 0);
  }
  q(".cd-mas").onclick = () => { salto += 30; tic(); }; q(".cd-des").onclick = () => { atraso = atraso ? 0 : 300; tic(); };
  const reloj = setInterval(tic, 1000); tic(); return () => clearInterval(reloj);
}
export default { render };
