// Los recuentos del capítulo 1, con el mismo recorrido que usa el dibujo.   node comprobaciones/01.mjs
import { caida } from "../widgets/mapa.mjs";
for (const c of [false, true]) for (const o of ["movil", "gestor", "correo", "nube", "tienda", "redes", "banco"]) { const r = caida(o, c); console.log(c ? "con segundo cerrojo" : "sin segundo cerrojo", o, r.olas.flat().length, r.olas.map(x => x.join("+")).join(" > ")); }
