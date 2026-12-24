#!/usr/bin/env python3
"""Lo que afirman el texto y el solucionario del capítulo 2.   python3 comprobaciones/02.py > comprobaciones/02.txt"""
import json, math, pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent; sys.path.insert(0, str(R / "herramientas"))
import cola
D = json.loads((R / "datos/cola.json").read_text()); P = {c["clave"]: int(c["puesto"]) for c in D["claves"]}; frase = D["claves"][4]["clave"]; r = D["ritmo"]
v, l = r["rapida"] * r["nucleos"], r["lenta"] * r["nucleos"]; dia, anyo = 86400, 31557600
print("maleta: 1000 s =", round(1000 / 60, 1), "min")
# la fórmula del orden, contra la lista entera de variantes de una palabra
vs = []
for may in (0, 1):
    for n in (0, 1):
        t = "tortilla".translate(cola.LETRAS) if n else "tortilla"; t = t[0].upper() + t[1:] if may else t
        for c in [""] + [str(x).zfill(k) for k in range(1, 5) for x in range(10 ** k)]:
            for s in [""] + list(cola.SIGNOS): vs.append(t + c + s)
print("variantes:", len(vs), "distintas:", len(set(vs)), "· la fórmula acierta:", all(cola.orden_retoque(vs[i], "tortilla") == i for i in range(0, len(vs), 37)) and cola.orden_retoque("T0rt1ll42026!", "tortilla") == vs.index("T0rt1ll42026!"))
print("tramo 1:", D["tramos"][0], "· orden:", sorted(P, key=P.get) == [c["clave"] for c in D["claves"]], "· signos/disfraz:", round(P["x7$kQ2pm"] / P["T0rt1ll42026!"]), "· largo del disfraz:", len("T0rt1ll42026!"))
print("deprisa/despacio:", round(r["rapida"] / r["lenta"]))
print("en un año aguantan · web:", sum(p > r["limite"] for p in P.values()), "· deprisa:", sum(p > v * anyo for p in P.values()), "· despacio:", sum(p > l * anyo for p in P.values()))
print("x7$kQ2pm · deprisa:", round(P["x7$kQ2pm"] / v / dia, 1), "días · despacio:", round(P["x7$kQ2pm"] / l / anyo), "años · frase, deprisa:", round(P[frase] / v / anyo), "años")
print("palabras para ganar a 8 signos:", next(n for n in range(1, 20) if 1296 ** n > 95 ** 8), "· a 10:", next(n for n in range(1, 20) if 1296 ** n > 95 ** 10), f"· 95^10={95**10:.3g} 1296^6={1296**6:.3g} 1296^7={1296**7:.3g}")
b = lambda n: round(math.log2(n), 1)
print("bits:", b(1000), b(95 ** 8), b(26 ** 15), b(1296 ** 7), "· una palabra:", b(1296), "· 13 al azar:", b(95 ** 13), "· el disfraz:", b(P["T0rt1ll42026!"]))
from wordfreq import top_n_list
w = top_n_list("es", 100_000); i = w.index("barcelona") + 1
print("Barcelona1992!: puesto", D["tramos"][0] + (i - 1) * (cola.POR_PALABRA - 1) + cola.orden_retoque("Barcelona1992!", "barcelona"), "· kw7mzq4t, de media:", f"{36**8/2:.2g}")
print("cuatro ruedas:", round(10000 / 3600, 2), "h · fechas:", round(366 / 60, 1), "min · letras para 72,4 bits:", math.ceil(math.log2(1296 ** 7) / math.log2(26)), round(math.log2(1296 ** 7) / math.log2(26), 1))
L = json.loads((R / "datos/palabras.json").read_text())["palabras"]; print("lista:", len(L), len(set(L)), "· todas en la lista:", all(x in L for x in frase.split()))
