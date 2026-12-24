#!/usr/bin/env python3
"""El mismo dibujo, cifrado de tres maneras con AES, y un byte cambiado por el camino (capítulo 8). Escribe datos/cifrado.json.

    pip install cryptography && python3 herramientas/cifrar.py [--comprobar]

El dibujo son 96×96 puntos, de un byte. Se cifra en trozos de 4×4 puntos, que son los 16 bytes de un bloque de AES.
La llave y los números de un solo uso están fijos para que salga siempre igual. En la vida real, al azar: os.urandom.
"""
import base64, hashlib, json, pathlib, sys
from cryptography.exceptions import InvalidTag
from cryptography.hazmat.primitives.ciphers import Cipher, algorithms, modes
from cryptography.hazmat.primitives.ciphers.aead import AESGCM
RAIZ = pathlib.Path(__file__).resolve().parent.parent; L = 96; LLAVE = hashlib.sha256(b"llave del capitulo 8").digest()
def dibujo():                                                                                 # un candado de tres tonos
    p = bytearray([238]) * (L * L)
    for y in range(L):
        for x in range(L):
            d = ((x - 47.5) ** 2 + (y - 40) ** 2) ** .5
            if 18 <= d <= 26 and y < 44: p[y * L + x] = 110
            if 20 <= x < 76 and 44 <= y < 84: p[y * L + x] = 40
            if ((x - 47.5) ** 2 + (y - 59) ** 2) ** .5 < 6.2 or (44 <= x < 52 and 59 <= y < 74): p[y * L + x] = 238
    return bytes(p)
ORDEN = [(by + y) * L + bx + x for by in range(0, L, 4) for bx in range(0, L, 4) for y in range(4) for x in range(4)]
def a_bloques(p): return bytes(p[i] for i in ORDEN)
def a_puntos(b):
    p = bytearray(L * L)
    for i, v in zip(ORDEN, b): p[i] = v
    return bytes(p)
def cambia(c, i): b = bytearray(c); b[i] ^= 0x80; return bytes(b)
def cuenta():
    m = a_bloques(dibujo()); b64 = lambda b: base64.b64encode(a_puntos(b)).decode(); sitio = ORDEN.index(60 * L + 30); r = {"lado": L, "dibujo": b64(m), "byte": 60 * L + 30, "modos": {}}
    for n, modo in (("ecb", modes.ECB()), ("ctr", modes.CTR(hashlib.sha256(b"una vez").digest()[:16]))):
        C = Cipher(algorithms.AES(LLAVE), modo); e = C.encryptor(); c = e.update(m) + e.finalize()
        abre = lambda z: (lambda d: d.update(z) + d.finalize())(C.decryptor()); assert abre(c) == m
        r["modos"][n] = {"cifrado": b64(c), "tocado": b64(abre(cambia(c, sitio))), "mal": sum(a != b for a, b in zip(abre(cambia(c, sitio)), m)), "avisa": False}
    g, u = AESGCM(LLAVE), hashlib.sha256(b"una vez").digest()[:12]; c = g.encrypt(u, m, None); assert g.decrypt(u, c, None) == m
    try: g.decrypt(u, cambia(c, sitio), None); avisa = False
    except InvalidTag: avisa = True
    r["modos"]["gcm"] = {"cifrado": b64(c[:-16]), "sello": c[-16:].hex(), "avisa": avisa}
    B = [m[i:i + 16] for i in range(0, len(m), 16)]; r["bloques"] = len(B); r["distintos"] = len(set(B)); return r
if __name__ == "__main__":
    d = cuenta(); f = RAIZ / "datos/cifrado.json"
    if "--comprobar" in sys.argv: print("igual" if json.loads(f.read_text()) == d else "DISTINTO")
    else: f.write_text(json.dumps(d) + "\n"); print(d["bloques"], d["distintos"], {k: (v.get("mal"), v["avisa"]) for k, v in d["modos"].items()})
