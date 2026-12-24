#!/usr/bin/env python3
"""Cuatro cerrojos contra una web falsa que está en medio (capítulo 3): qué pasa en cada uno. Escribe datos/cerrojos.json.

    pip install cryptography && python3 herramientas/cerrojos.py [--comprobar]

Es una función que llama a otra: no hay red, ni páginas, ni cuentas de nadie. La firma y el código de la app son de verdad.
"""
import hashlib, hmac, json, pathlib, struct, sys
from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
RAIZ = pathlib.Path(__file__).resolve().parent.parent
BUENA, FALSA = "banco.example", "banco-avisos.example"
CLAVE = "trofeo relevo regalo cancha yeso estela celda"; SECRETO = b"secreto-de-ana-20bytes"; AHORA = 1_798_140_000

def totp(secreto, t, cifras=6):                                   # RFC 6238: la hora, en trozos de 30 segundos, mezclada con el secreto
    h = hmac.new(secreto, struct.pack(">Q", t // 30), hashlib.sha1).digest(); o = h[-1] & 15
    return str((int.from_bytes(h[o:o + 4], "big") & 0x7FFFFFFF) % 10 ** cifras).zfill(cifras)

class Navegador:
    """Guarda cada passkey con la dirección de su web, y firma siempre la dirección que está viendo."""
    def __init__(s): s.llaves = {}
    def crea(s, web): k = Ed25519PrivateKey.from_private_bytes(hashlib.sha256(web.encode()).digest()); s.llaves[web] = k; return k.public_key()
    def busca(s, web): return s.llaves.get(web)
    @staticmethod
    def firma(k, web, reto): d = json.dumps({"reto": reto, "web": web}).encode(); return d, k.sign(d)

class Banco:
    def __init__(s, publica): s.publica = publica; s.sms = "483920"; s.reto = hashlib.sha256(b"reto").hexdigest()[:12]
    def clave(s, x): return hmac.compare_digest(x, CLAVE)
    def codigo_sms(s, x): return x == s.sms
    def codigo_app(s, x): return x == totp(SECRETO, AHORA)
    def passkey(s, datos, firma):
        try: s.publica.verify(firma, datos)
        except InvalidSignature: return "la firma no es de Ana"
        d = json.loads(datos); return "entra" if (d["reto"], d["web"]) == (s.reto, BUENA) else "la firma dice otra web: " + d["web"]

def cuenta():
    nav = Navegador(); banco = Banco(nav.crea(BUENA)); app = totp(SECRETO, AHORA); r = {}
    P = lambda de, a, t, dato="": dict(de=de, a=a, texto=t, dato=dato)                       # 0 Ana · 1 la web falsa · 2 el banco
    ok = banco.clave(CLAVE)
    r["clave"] = dict(nombre="Solo la contraseña", entra=ok, pasos=[P(0, 1, "Ana escribe su clave", CLAVE), P(1, 2, "La web falsa la copia y la usa", CLAVE), P(2, 1, "El banco le abre" if ok else "No")])
    ok = banco.clave(CLAVE) and banco.codigo_sms(banco.sms)
    r["sms"] = dict(nombre="Código por SMS", entra=ok, pasos=[P(0, 1, "Ana escribe su clave", CLAVE), P(1, 2, "La web falsa la usa", CLAVE), P(2, 0, "El banco manda un SMS a Ana", banco.sms), P(0, 1, "Ana escribe el código", banco.sms), P(1, 2, "La web falsa lo copia enseguida", banco.sms), P(2, 1, "El banco le abre" if ok else "No")])
    ok = banco.clave(CLAVE) and banco.codigo_app(app)
    r["app"] = dict(nombre="Código de una app", entra=ok, pasos=[P(0, 1, "Ana escribe su clave", CLAVE), P(1, 2, "La web falsa la usa", CLAVE), P(0, 1, "Ana mira la app y escribe el código", app), P(1, 2, "La web falsa lo copia antes de 30 segundos", app), P(2, 1, "El banco le abre" if ok else "No")])
    k = nav.busca(FALSA); datos, firma = nav.firma(nav.busca(BUENA), FALSA, banco.reto); fuerza = banco.passkey(datos, firma)
    r["passkey"] = dict(nombre="Passkey", entra=k is not None or fuerza == "entra", pasos=[P(1, 2, "La web falsa pide entrar como Ana"), P(2, 1, "El banco manda un reto para firmar", banco.reto), P(1, 0, "La web falsa se lo pasa a Ana", banco.reto), P(0, 0, "El navegador busca una passkey de esa web", FALSA + ": no hay ninguna" if k is None else "la hay")])
    datos2, firma2 = nav.firma(nav.busca(BUENA), BUENA, banco.reto)
    r["firma"] = dict(buena=json.loads(datos2), firma=firma2.hex(), resultado=banco.passkey(datos2, firma2), forzada=json.loads(datos), resultado_forzada=fuerza)
    return r

if __name__ == "__main__":
    f = RAIZ / "datos/cerrojos.json"; d = cuenta()
    if "--comprobar" in sys.argv: ok = d == json.loads(f.read_text()); print("igual" if ok else "HA CAMBIADO"); sys.exit(not ok)
    f.write_text(json.dumps(d, ensure_ascii=False, indent=1)); print({k: v.get("entra") for k, v in d.items()}, d["firma"]["resultado"], "|", d["firma"]["resultado_forzada"])
