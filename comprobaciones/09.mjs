// Capítulo 9: las cuentas del acuerdo y del candado.   node comprobaciones/09.mjs
import { pot, generador, espia } from "../widgets/acuerdo.mjs"; import { llaves, PRIMOS, pot as p2 } from "../widgets/candado.mjs";
for (const p of [23, 1019, 1000003, 90000049]) { let pr = true; for (let d = 2; d * d <= p; d++) if (p % d === 0) pr = false; console.log(p, pr ? "primo" : "NO ES PRIMO", "generador", generador(p)); }
let mal = 0; for (let a = 1; a < 23; a++) for (let b = 1; b < 23; b++) if (pot(pot(5, b, 23), a, 23) !== pot(pot(5, a, 23), b, 23) || pot(5, espia(5, pot(5, a, 23), 23), 23) !== pot(5, a, 23)) mal++; console.log("acuerdos que fallan:", mal);
for (const [p, q] of PRIMOS) { const L = llaves(p, q); let m = 0; for (let x = 0; x < L.n; x++) if (p2(p2(x, L.e, L.n), L.d, L.n) !== x) m++; console.log(p, q, JSON.stringify(L), "mensajes que no vuelven:", m); }
console.log("ej: g=5, p=23, a=6, b=15 →", pot(5, 6, 23), pot(5, 15, 23), pot(pot(5, 15, 23), 6, 23), "· 5 y 11:", JSON.stringify(llaves(5, 11)), "9 →", p2(9, llaves(5, 11).e, 55), "→", p2(p2(9, llaves(5, 11).e, 55), llaves(5, 11).d, 55));
