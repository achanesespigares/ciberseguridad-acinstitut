"""Capítulo 18 · Cuando algo falla. Una puerta que pregunta a una lista que a veces no contesta."""
import logging, secrets

class Lista:
    def __init__(self, viva=True):
        self.viva = viva
    def deja(self, quien):
        if not self.viva:
            raise ConnectionError("no contesta la base de datos en 10.0.3.7:5432, usuario 'notas_admin'")
        return quien.lower() in {"ana", "marta"}

def entra_mal(lista, quien):
    try:
        return lista.deja(quien), "Hola" if lista.deja(quien) else "No tienes permiso"
    except Exception as e:
        return True, f"Error: {e}"                       # si falla, que pase: así nadie se queja

def entra(lista, quien):
    try:
        if lista.deja(quien):
            return True, "Hola"
        logging.warning("sin permiso: %r", quien)
        return False, "No tienes permiso"
    except Exception:
        codigo = secrets.token_hex(3)                    # se lo damos a la persona, y buscamos por él
        logging.exception("fallo %s con %r", codigo, quien)
        return False, f"Algo ha fallado. Si se repite, dinos este código: {codigo}"

if __name__ == "__main__":
    for lista, quien in ((Lista(), "Ana"), (Lista(), "Luis"), (Lista(viva=False), "Luis"), (Lista(), None)):
        print(entra_mal(lista, quien), entra(lista, quien), sep="\n", end="\n\n")
