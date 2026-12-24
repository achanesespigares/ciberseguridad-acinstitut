#!/usr/bin/env python3
"""Un documento firmado, y cinco maneras de intentar colar otro (capítulo 10). Escribe datos/firmas.json.

    pip install cryptography && python3 herramientas/firmar.py [--comprobar]

Firmas Ed25519 de verdad. Las llaves salen de una frase fija para que el resultado sea siempre el mismo; las tuyas, al azar.
"""
import hashlib, json, pathlib, sys
from cryptography.exceptions import InvalidSignature
from cryptography.hazmat.primitives.asymmetric.ed25519 import Ed25519PrivateKey
RAIZ = pathlib.Path(__file__).resolve().parent.parent
llave = lambda n: Ed25519PrivateKey.from_private_bytes(hashlib.sha256(n.encode()).digest()); h = lambda t: hashlib.sha256(t.encode()).hexdigest()
def cuenta():
    ana, otro = llave("ana"), llave("otro"); D = "Ana presta 100 euros a Blas."; F = ana.sign(D.encode()); r = []
    def caso(nombre, que, doc, huella, firma, quien):
        try: ana.public_key().verify(firma, doc.encode()); ok = True
        except InvalidSignature: ok = False
        r.append({"nombre": nombre, "que": que, "doc": doc, "huella": huella, "huella_ok": huella == h(doc), "firma": firma.hex(), "firma_ok": ok, "quien": quien})
    X = "Ana presta 900 euros a Blas."; Y = "Ana regala su bici a Blas."
    caso("Tal cual", "Nadie ha tocado nada.", D, h(D), F, "la firma de Ana")
    caso("Cambiar una cifra", "Alguien cambia el 1 por un 9, y no toca nada más.", X, h(D), F, "la firma de Ana")
    caso("Cambiar también la huella", "Cambia la cifra y escribe la huella nueva.", X, h(X), F, "la firma de Ana")
    caso("Pegar la firma en otro papel", "Recorta la firma de Ana y la pone en otro documento.", Y, h(Y), F, "la firma de Ana, recortada")
    caso("Firmar con otra llave", "Cambia la cifra y lo firma él, con su propia llave.", X, h(X), otro.sign(X.encode()), "una firma hecha con otra llave")
    return {"publica": ana.public_key().public_bytes_raw().hex(), "casos": r}
if __name__ == "__main__":
    d = cuenta(); f = RAIZ / "datos/firmas.json"
    if "--comprobar" in sys.argv: print("igual" if json.loads(f.read_text()) == d else "DISTINTO")
    else: f.write_text(json.dumps(d, ensure_ascii=False) + "\n"); print([(c["nombre"], c["huella_ok"], c["firma_ok"]) for c in d["casos"]])
