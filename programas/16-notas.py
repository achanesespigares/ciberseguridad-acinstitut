"""Capítulo 16 · Quién puede pedir esto. Un instituto inventado, sin red ni base de datos."""
PERSONAS = {"ana": ("alumna", "2A"), "luis": ("alumno", "2A"), "marta": ("profe", "2A")}
NOTAS = {1: ("ana", "2A", 8.5), 2: ("luis", "2A", 6), 3: ("eva", "2B", 9.5)}

def nota_abierta(quien, n):                              # no mira nada
    return NOTAS[n]

def nota_a_medias(quien, n):                             # mira que hayas entrado, pero no de quién es la nota
    if quien not in PERSONAS:
        return "No has entrado"
    return NOTAS[n]

def nota(quien, n):                                      # mira quién eres y qué puedes ver
    if quien not in PERSONAS:
        return "No has entrado"
    papel, grupo = PERSONAS[quien]
    if n in NOTAS:
        de, su_grupo, _ = NOTAS[n]
        if quien == de or (papel == "profe" and grupo == su_grupo):
            return NOTAS[n]
    return "No existe"                                   # lo mismo si no existe que si no es tuya

if __name__ == "__main__":
    for f in (nota_abierta, nota_a_medias, nota):
        for quien in ("ana", "luis", "marta", None):
            print(f"{f.__name__:14}", f"{quien!s:6}", [f(quien, n) for n in NOTAS])
