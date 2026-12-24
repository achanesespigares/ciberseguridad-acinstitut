#!/usr/bin/env python3
"""En qué puesto de la cola está cada contraseña de ejemplo del capítulo 2, y cuántas se prueban por segundo.

    pip install wordfreq zxcvbn && python3 herramientas/cola.py [--comprobar]

No prueba contraseñas contra nada: solo cuenta. La cola tiene tres tramos, del más probable al menos:
  1 · de lista      30.000 contraseñas muy usadas (paquete zxcvbn) y 100.000 palabras del español, por frecuencia (wordfreq)
  2 · con retoques  esas palabras con mayúscula inicial, letras cambiadas por números, de 1 a 4 cifras detrás y un signo al final
  3 · todo lo demás todas las combinaciones de los 95 caracteres del teclado, de las cortas a las largas
"""
import hashlib, json, pathlib, re, subprocess, sys, time
RAIZ = pathlib.Path(__file__).resolve().parent.parent
LETRAS = str.maketrans("aeio", "4310"); SIGNOS = "!.*@#$%&?-"; CIFRAS = 10 + 100 + 1000 + 10000
POR_PALABRA = 2 * 2 * (1 + CIFRAS) * (1 + len(SIGNOS))           # variantes de cada palabra, contando la palabra tal cual

def orden_retoque(clave, palabra):
    """Qué número hace una variante entre las de su palabra (0 es la palabra tal cual)."""
    s = SIGNOS.index(clave[-1]) + 1 if clave[-1] in SIGNOS else 0
    base = clave[:-1] if s else clave
    raiz, cola = base[:len(palabra)], base[len(palabra):]
    may = raiz[0].isupper(); num = raiz.lower() != palabra
    assert raiz == (lambda t: t[0].upper() + t[1:] if may else t)(palabra.translate(LETRAS) if num else palabra), clave
    c = 0 if not cola else sum(10 ** k for k in range(1, len(cola))) + int(cola) + 1
    return ((may * 2 + num) * (1 + CIFRAS) + c) * (1 + len(SIGNOS)) + s

def cuenta():
    from wordfreq import top_n_list
    from zxcvbn.frequency_lists import FREQUENCY_LISTS
    usadas = FREQUENCY_LISTS["passwords"]; palabras = top_n_list("es", 100_000)
    lista = json.loads((RAIZ / "datos/palabras.json").read_text())["palabras"]
    U, W = len(usadas), len(palabras); T1 = U + W; T2 = T1 + W * (POR_PALABRA - 1)
    rango = palabras.index("tortilla") + 1
    azar = lambda n, base=95: sum(base ** k for k in range(1, n)) + base ** n // 2      # al azar: de media, a mitad de las de su tamaño
    frase = ["trofeo", "relevo", "regalo", "cancha", "yeso", "estela", "celda"]; assert all(p in lista for p in frase)      # salió de una tirada con secrets.choice
    retoque = T1 + (rango - 1) * (POR_PALABRA - 1) + orden_retoque("T0rt1ll42026!", "tortilla")
    claves = [
        dict(clave="123456", puesto=usadas.index("123456") + 1, tramo=1),
        dict(clave="tortilla", puesto=U + rango, tramo=1),
        dict(clave="T0rt1ll42026!", puesto=retoque, tramo=2),
        dict(clave="x7$kQ2pm", puesto=T2 + azar(8), tramo=3),
        dict(clave=" ".join(frase), puesto=len(lista) ** len(frase) // 2, tramo=3)]
    return dict(tramos=[T1, T2], usadas=U, palabras=W, variantes=POR_PALABRA, tortilla=rango, claves=[{**c, "puesto": str(c["puesto"])} for c in claves])

def mide():
    s = subprocess.run(["openssl", "speed", "-seconds", "3", "-bytes", "16", "-evp", "sha256"], capture_output=True, text=True).stdout
    rapida = float(re.findall(r"([\d.]+)k\s*$", s.strip())[-1]) * 1000 / 16
    t = []
    for i in range(7):
        a = time.perf_counter(); hashlib.scrypt(b"clave%d" % i, salt=bytes(16), n=2**17, r=8, p=1, maxmem=2**28); t.append(time.perf_counter() - a)
    return dict(rapida=round(rapida), lenta=round(1 / sorted(t)[3], 2), nucleos=1000, limite=100)

if __name__ == "__main__":
    f = RAIZ / "datos/cola.json"; d = cuenta()
    if "--comprobar" in sys.argv:
        v = json.loads(f.read_text()); dif = [k for k in d if d[k] != v[k]]; print("diferencias:", len(dif), dif); sys.exit(bool(dif))
    d["ritmo"] = mide(); f.write_text(json.dumps(d, ensure_ascii=False, indent=1)); print(json.dumps(d, ensure_ascii=False, indent=1))
