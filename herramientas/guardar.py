#!/usr/bin/env python3
"""Cuatro maneras de guardar las claves de una web, y qué consigue quien se lleva el archivo (capítulo 7). Escribe datos/guardadas.json.

    python3 herramientas/guardar.py [--comprobar]

Las personas y las claves son inventadas. La lista del ladrón son claves muy corrientes y palabras de datos/palabras.json con una cifra detrás.
Los tiempos dependen del ordenador, y por eso --comprobar no los mira.
"""
import hashlib, json, pathlib, sys, time
RAIZ = pathlib.Path(__file__).resolve().parent.parent
GENTE = [("ana", "futbol"), ("blas", "123456"), ("carla", "futbol"), ("dani", "abuelo7"), ("eva", "trofeo relevo regalo cancha yeso estela celda"), ("felix", "vK7#mRw2pQz9")]
CORRIENTES = ["123456", "123456789", "contrasena", "qwerty", "hola", "111111", "futbol", "barcelona", "teamo", "abc123"]
N, R, P = 2 ** 17, 8, 1                                                                      # scrypt, como pide OWASP
def lista():
    w = json.loads((RAIZ / "datos/palabras.json").read_text())["palabras"]; return CORRIENTES + w + [x + str(i) for x in w for i in range(10)]
def huella(t, sal=b""): return hashlib.sha256(sal + t.encode()).hexdigest()
def lenta(t, sal): return hashlib.scrypt(t.encode(), salt=sal, n=N, r=R, p=P, maxmem=2 ** 28, dklen=32).hex()
def cuenta():
    L = lista(); sal = {u: hashlib.sha256(b"sal de " + u.encode()).digest()[:16] for u, _ in GENTE}   # en una web de verdad, al azar: os.urandom(16)
    tabla = {huella(x): x for x in L}; r = {"lista": len(L), "scrypt": {"n": N, "r": R, "p": P, "MiB": 128 * N * R // 2 ** 20}, "gente": []}
    for u, c in GENTE:
        h, hs, hl = huella(c), huella(c, sal[u]), lenta(c, sal[u]); k = next((i + 1 for i, x in enumerate(L) if huella(x, sal[u]) == hs), None)
        assert (tabla.get(h) == c) == bool(k) and (not k or lenta(L[k - 1], sal[u]) == hl)
        r["gente"].append({"quien": u, "clave": c, "huella": h, "sal": sal[u].hex(), "con_sal": hs, "lenta": hl, "cae": k})
    r["pruebas"] = {"huella": len(L), "sal": sum(g["cae"] or len(L) for g in r["gente"])}
    return r
def mide():
    t = time.perf_counter(); 
    for i in range(300_000): hashlib.sha256(b"0123456789abcdef" + b"futbol").digest()
    rapida = (time.perf_counter() - t) / 300_000; v = []
    for i in range(7): t = time.perf_counter(); lenta("futbol", b"0" * 16); v.append(time.perf_counter() - t)
    return {"rapida_s": rapida, "lenta_s": sorted(v)[3]}
if __name__ == "__main__":
    d = cuenta(); f = RAIZ / "datos/guardadas.json"
    if "--comprobar" in sys.argv: v = json.loads(f.read_text()); v.pop("tiempos"); print("igual" if v == d else "DISTINTO")
    else: d["tiempos"] = mide(); f.write_text(json.dumps(d, ensure_ascii=False) + "\n"); print({k: v for k, v in d.items() if k != "gente"}, [(g["quien"], g["cae"]) for g in d["gente"]])
