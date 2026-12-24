// De quién es cada dirección del capítulo 4, según el navegador (URL).   node comprobaciones/04.mjs
import { readFileSync } from "node:fs"; import { parte } from "../widgets/direccion.mjs";
const t = readFileSync(new URL("../capitulos/04-mensaje.md", import.meta.url), "utf8"), j = JSON.parse(t.split("```{anywidget} ../widgets/direccion.mjs\n")[1].split("\n```")[0]);
for (const c of j.casos) { const d = parte(c.url).duenyo, bien = c.es === d || (c.es.startsWith("Otra") && d !== "bancoluna.example"); console.log(bien ? "bien" : "MAL", d, "←", c.url, c.opciones.includes(c.es) ? "" : "FALTA LA BUENA"); }
console.log("ejercicio 1:", parte("https://hacienda.example.devolucion-2026.example/formulario").duenyo, "· letra rusa:", new URL("https://b\u0430ncoluna.example").hostname);
for (const f of ["01-proteger", "04-mensaje"]) for (const b of readFileSync(new URL(`../capitulos/${f}.md`, import.meta.url), "utf8").split("```{anywidget} ../widgets/elige.mjs\n").slice(1)) { const d = JSON.parse(b.split("\n```")[0]); console.log(f, d.casos.length, "casos ·", d.casos.every(c => c.opciones[c.bien]) ? "bien" : "MAL"); }
