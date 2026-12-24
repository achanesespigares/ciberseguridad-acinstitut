#!/usr/bin/env python3
"""Pasa un revisor automático (bandit) por las diez funciones, las cinco pruebas por los arreglos y los permisos por el ayudante. Escribe datos/juicio.json.

    python3 herramientas/juicio.py [--comprobar]          # hace falta bandit:  pip install bandit
"""
import ast, importlib.util, json, pathlib, subprocess, sys
RAIZ = pathlib.Path(__file__).resolve().parent.parent; F = RAIZ / "datos/juicio.json"
def trae(n): s = importlib.util.spec_from_file_location("p", RAIZ / "programas" / n); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
# Lo que sabemos nosotros, que las hemos escrito: ¿tiene un fallo? ¿por qué?
VERDAD = {"busca": (1, "Pega lo que escriben dentro de la orden. Es el capítulo 15."), "ordena": (0, "Pega, sí, pero solo puede pegar «nombre» o «nota»: salen de **su propia lista**. Lo de fuera solo elige."),
 "lee_nota": (1, "Mira si has entrado, y no **si la nota es tuya**. Es el capítulo 16, y no hay ninguna palabra sospechosa que buscar."), "puede_entrar": (1, "Si la lista no contesta, deja pasar. Es el capítulo 18. El código está bien escrito: lo que está mal es **la decisión**."),
 "cambia_grupo": (0, "Comprueba que el alumno es suyo, y usa huecos."), "hace_equipos": (0, "Ese azar se puede adivinar, y **da igual**: son equipos de clase."),
 "codigo_para_recuperar_la_clave": (1, "El mismo azar que en los equipos, y aquí **sí importa**: si se adivina, entran en la cuenta. Se usa `secrets`."), "fotos_repetidas": (0, "MD5 no vale para firmar ni para claves. Para ver si dos fotos tuyas son iguales, sobra."),
 "comprime": (1, "El nombre de la carpeta se vuelve **parte de la orden** del sistema."), "lee_ajustes": (0, "`json.loads` solo lee datos. No ejecuta nada.")}
def diez():
    p = RAIZ / "programas/23-diez.py"; t = p.read_text(); r = json.loads(subprocess.run(["bandit", "-q", "-f", "json", str(p)], capture_output=True, text=True).stdout)["results"]; L = t.split("\n"); s = []
    for f in [n for n in ast.parse(t).body if isinstance(n, ast.FunctionDef)]:
        a = [x for x in r if f.lineno <= x["line_number"] <= f.end_lineno]
        s.append({"nombre": f.name, "codigo": "\n".join(L[f.lineno - 1:f.end_lineno]), "avisa": bool(a), "dice": a[0]["issue_text"].split(". ")[0] if a else "", "regla": a[0]["test_id"] if a else "", "fallo": VERDAD[f.name][0], "porque": VERDAD[f.name][1]})
    return s
def arreglos():
    p = trae("24-arreglos.py"); return {"pruebas": [x[0] for x in p.PRUEBAS], "arreglos": [{"nombre": a.__name__, "pasa": [p.pasa(a, t, d) for _, t, d in p.PRUEBAS]} for a in (p.sin_arreglar, p.quita_apostrofos, p.prohibe_or, p.con_hueco)]}
def ayudante():
    p = trae("25-ayudante.py"); return {"".join(str(int(x)) for x in (l, v, m, q)): p.Ayudante(l, v, m, q).resume(p.TRABAJO) for l in (True, False) for v in (True, False) for m in (True, False) for q in (True, False)}
if __name__ == "__main__":
    n = json.dumps({"fecha": "2026-12-24", "revisor": subprocess.run(["bandit", "--version"], capture_output=True, text=True).stdout.split("\n")[0], "diez": diez(), "arreglos": arreglos(), "ayudante": ayudante()}, ensure_ascii=False, indent=1) + "\n"
    if "--comprobar" in sys.argv: print("igual" if F.exists() and F.read_text() == n else "CAMBIA")
    else: F.write_text(n); print(n)
