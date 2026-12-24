#!/usr/bin/env python3
"""¿Cuántos archivos hasta que dos huellas recortadas coinciden? (capítulo 6). Escribe datos/choques.json.

    python3 herramientas/choques.py [--comprobar]

Se recorta la huella SHA-256 a pocos bits y se cuentan archivos hasta la primera repetición. Se repite 200 veces y se da la mediana.
"""
import hashlib, json, math, pathlib, statistics, sys
RAIZ = pathlib.Path(__file__).resolve().parent.parent
def hasta(bits, serie):
    vistos, n = set(), 0
    while True:
        n += 1; h = int.from_bytes(hashlib.sha256(f"{serie}/archivo {n}".encode()).digest()[:8], "big") >> (64 - bits)
        if h in vistos: return n
        vistos.add(h)
def cuenta():
    return {"veces": 200, "filas": [{"bits": b, "posibles": 2 ** b, "mediana": round(statistics.median(hasta(b, s) for s in range(200))), "teoria": round(math.sqrt(2 * math.log(2) * 2 ** b))} for b in (8, 12, 16, 20, 24, 28)]}
if __name__ == "__main__":
    d = cuenta(); f = RAIZ / "datos/choques.json"
    if "--comprobar" in sys.argv: print("igual" if json.loads(f.read_text()) == d else "DISTINTO")
    else: f.write_text(json.dumps(d, ensure_ascii=False) + "\n"); print(d)
