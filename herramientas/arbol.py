#!/usr/bin/env python3
"""Las piezas que llegan al instalar una sola (capítulo 17). Escribe datos/arbol.json.

    pip install --dry-run --ignore-installed --quiet --report informe.json jupyterlab
    python3 herramientas/arbol.py informe.json FECHA

--dry-run solo pregunta qué instalaría, y no instala nada. La lista cambia con los días: por eso lleva fecha.
"""
import json, pathlib, re, sys
from pip._vendor.packaging.requirements import Requirement
from pip._vendor.packaging.utils import canonicalize_name as C
d = json.load(open(sys.argv[1])); P = {C(i["metadata"]["name"]): i for i in d["install"]}; raiz = C(next(i["metadata"]["name"] for i in d["install"] if i.get("requested"))); extras = {}
def pide(n, ex=("",)):
    r = set()
    for x in P[n]["metadata"].get("requires_dist", []):
        q = Requirement(x)
        if C(q.name) in P and (not q.marker or any(q.marker.evaluate({"extra": e}) for e in ex)): r.add(C(q.name)); extras.setdefault(C(q.name), {""}).update(q.extras)
    return r
nivel, trae = {raiz: 0}, {}; cola = [raiz]
for n in cola:
    for m in sorted(pide(n)):
        if m not in nivel: nivel[m] = nivel[n] + 1; trae[m] = n; cola.append(m)
cambia = True
while cambia:                                                                            # las que solo se piden con un extra
    cambia = False
    for n in list(cola):
        for m in sorted(pide(n, extras.get(n, {""}))):
            if m not in nivel: nivel[m] = nivel[n] + 1; trae[m] = n; cola.append(m); cambia = True
N = [{"n": P[k]["metadata"]["name"], "v": P[k]["metadata"]["version"], "nivel": nivel[k], "por": P[trae[k]]["metadata"]["name"] if k in trae else None} for k in cola]; assert len(N) == len(P), set(P) - set(nivel)
r = {"fecha": sys.argv[2], "pide": P[raiz]["metadata"]["name"], "piezas": N}; pathlib.Path(__file__).resolve().parent.parent.joinpath("datos/arbol.json").write_text(json.dumps(r, ensure_ascii=False) + "\n"); print(len(N), [sum(x["nivel"] == i for x in N) for i in range(9)])
