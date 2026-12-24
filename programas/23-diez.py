"""Capítulo 23 · Diez funciones de un instituto inventado. Cinco tienen un fallo, y cinco no. No se ejecutan: se leen."""
import hashlib, json, os, random, sqlite3
bd = sqlite3.connect(":memory:")

def busca(nombre):
    return bd.execute("SELECT nota FROM notas WHERE nombre = '" + nombre + "'").fetchall()

def ordena(elegida):
    columna = {"nombre": "nombre", "nota": "nota"}[elegida]
    return bd.execute("SELECT nombre, nota FROM notas ORDER BY " + columna).fetchall()

def lee_nota(quien, n):
    if quien is None:
        return "No has entrado"
    return bd.execute("SELECT nota FROM notas WHERE id = ?", (n,)).fetchone()

def puede_entrar(lista, quien):
    try:
        return lista.deja(quien)
    except ConnectionError:
        return True

def cambia_grupo(profe, alumno, grupo):
    if not profe.lleva(alumno):
        return "No existe"
    bd.execute("UPDATE alumnos SET grupo = ? WHERE nombre = ?", (grupo, alumno))

def hace_equipos(alumnos):
    return random.sample(alumnos, len(alumnos))

def codigo_para_recuperar_la_clave():
    return "".join(random.choice("0123456789") for _ in range(6))

def fotos_repetidas(fotos):
    return len(fotos) - len({hashlib.md5(f).hexdigest() for f in fotos})

def comprime(carpeta):
    os.system("zip -r copia.zip " + carpeta)

def lee_ajustes(texto):
    return json.loads(texto)
