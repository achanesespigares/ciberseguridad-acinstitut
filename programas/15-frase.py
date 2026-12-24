"""Capítulo 15 · Un texto que se vuelve orden. Una lista de notas inventada, en memoria."""
import html, sqlite3

bd = sqlite3.connect(":memory:")
bd.executescript("""
CREATE TABLE notas (nombre TEXT, nota REAL);
INSERT INTO notas VALUES ('Ana', 8.5), ('Luis', 6), ('Eva', 9.5), ('D''Angelo', 7);
""")

def busca_rota(nombre):                                  # pega lo que escriben dentro de la orden
    orden = "SELECT nombre, nota FROM notas WHERE nombre = '" + nombre + "'"
    return bd.execute(orden).fetchall()

def busca(nombre):                                       # la orden, con un hueco; el texto va aparte
    orden = "SELECT nombre, nota FROM notas WHERE nombre = ?"
    return bd.execute(orden, (nombre,)).fetchall()

def comentario_roto(texto):
    return "<p>" + texto + "</p>"

def comentario(texto):                                   # < se escribe &lt; y deja de ser una etiqueta
    return "<p>" + html.escape(texto) + "</p>"

if __name__ == "__main__":
    for nombre in ("Ana", "D'Angelo", "' OR '1'='1"):
        for f in (busca_rota, busca):
            try:
                print(f.__name__, repr(nombre), f(nombre))
            except sqlite3.Error as e:
                print(f.__name__, repr(nombre), "ERROR:", e)
