// El código de la app, contra los ejemplos de la norma (RFC 6238, apéndice B, SHA-1).   node comprobaciones/03.mjs
import { totp } from "../widgets/codigo.mjs";
const k = new TextEncoder().encode("12345678901234567890");
for (const [t, bien] of [[59, "94287082"], [1111111109, "07081804"], [1234567890, "89005924"], [2000000000, "69279037"], [20000000000, "65353130"]]) console.log(t, await totp(k, t, 8), await totp(k, t, 8) === bien ? "bien" : "MAL");
