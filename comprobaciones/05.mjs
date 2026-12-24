// Lo que afirma el capítulo 5 sobre las copias, y sus cuentas.   node comprobaciones/05.mjs
import { QUEDA } from "../widgets/copias.mjs";
const no = on => Object.entries(QUEDA).filter(([, v]) => !v.some(x => on.includes(x))).map(([k]) => k), di = (t, on) => console.log(t + ":", no(on).join(" / ") || "aguanta los cinco");
di("ordenador y nube", ["orde", "nube"]); di("  + disco que desenchufas", ["orde", "nube", "suelto"]); di("  + disco siempre enchufado", ["orde", "nube", "fijo"]); di("  + disco en otra casa", ["orde", "nube", "fuera"]);
di("ej. 2: ordenador, enchufado y otro que se desenchufa", ["orde", "fijo", "suelto"]); di("ej. 4: solo disco en otra casa", ["orde", "fuera"]);
console.log("500 GB a 100 Mb/s:", (500e9 * 8 / 100e6 / 3600).toFixed(1), "h · p²:", (.05 ** 2).toFixed(4), "· p³:", (.05 ** 3).toFixed(6), "= 1 de", Math.round(1 / .05 ** 3), "· robo / los dos:", .01 / .0025);
