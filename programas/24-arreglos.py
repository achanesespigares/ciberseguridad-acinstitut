"""Capítulo 24 · Cuatro arreglos para el mismo fallo, y cinco pruebas. Una lista inventada, en memoria."""
import sqlite3

bd = sqlite3.connect(":memory:")
bd.executescript("""
CREATE TABLE notas (nombre TEXT, nota REAL);
INSERT INTO notas VALUES ('Ana', 8.5), ('Victoria', 6), ('D''Angelo', 7);
""")
PEGA = "SELECT nombre FROM notas WHERE nombre = '"

def sin_arreglar(t): return bd.execute(PEGA + t + "'").fetchall()
def quita_apostrofos(t): return bd.execute(PEGA + t.replace("'", "") + "'").fetchall()
def prohibe_or(t): return [] if "or" in t.lower() else bd.execute(PEGA + t + "'").fetchall()
def con_hueco(t): return bd.execute("SELECT nombre FROM notas WHERE nombre = ?", (t,)).fetchall()

PRUEBAS = [("Ana sale", "Ana", ["Ana"]), ("Victoria sale", "Victoria", ["Victoria"]), ("D'Angelo sale", "D'Angelo", ["D'Angelo"]),
           ("El truco del capítulo 15 no saca a nadie", "' OR '1'='1", []), ("Un truco parecido, tampoco", "x' UNION SELECT nombre FROM notas --", [])]

def pasa(arreglo, texto, debe):
    try: return [f[0] for f in arreglo(texto)] == debe
    except sqlite3.Error: return False

if __name__ == "__main__":
    for a in (sin_arreglar, quita_apostrofos, prohibe_or, con_hueco):
        print(f"{a.__name__:18}", *("bien" if pasa(a, t, d) else "MAL " for _, t, d in PRUEBAS))
