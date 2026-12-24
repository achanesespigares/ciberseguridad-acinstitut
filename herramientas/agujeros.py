#!/usr/bin/env python3
"""Ejecuta los programas de la parte IV, rotos y arreglados, y apunta lo que hacen. Escribe datos/agujeros.json.

    python3 herramientas/agujeros.py [--comprobar]          # hace falta gcc y pip

Todo con datos inventados y en este ordenador. Las piezas del capítulo 17 se fabrican aquí mismo, y pip no sale a internet.
"""
import base64, hashlib, importlib.util, io, json, logging, pathlib, re, sqlite3, subprocess, sys, tempfile, zipfile
RAIZ = pathlib.Path(__file__).resolve().parent.parent; F = RAIZ / "datos/agujeros.json"
def trae(n): s = importlib.util.spec_from_file_location("p", RAIZ / "programas" / n); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
def frase():
    p = trae("15-frase.py"); r = []
    for t in ("Ana", "Zoe", "D'Angelo", "' OR '1'='1"):
        f = {"texto": t}
        for k, g in (("rota", p.busca_rota), ("bien", p.busca)):
            try: f[k] = g(t)
            except sqlite3.Error as e: f[k] = str(e)
        r.append(f)
    return r
COMENTARIOS = ["Muy buena clase.", "<h1>¡Compra ya!</h1>", "Si x<b y b>c, ¿qué pasa?", "Hola <script>document.body.style.background='#7A1F36';document.body.style.color='#fff';document.body.append(' · Este texto lo ha puesto el comentario.')</script>"]
def comentarios(): p = trae("15-frase.py"); return [{"texto": c, "rota": p.comentario_roto(c), "bien": p.comentario(c)} for c in COMENTARIOS]
def notas():
    p = trae("16-notas.py"); return {k: [[(lambda x: "sí" if isinstance(x, tuple) else x)(f(q, n)) for n in p.NOTAS] for q in ("ana", "luis", "marta", None)] for k, f in (("abierta", p.nota_abierta), ("medias", p.nota_a_medias), ("bien", p.nota))}
def fallos():
    p = trae("18-fallo.py"); p.secrets = type("S", (), {"token_hex": staticmethod(lambda n: "7f3a9c")}); r = []
    for que, viva, q in (("Entra Ana, que tiene permiso", True, "Ana"), ("Entra Luis, que no lo tiene", True, "Luis"), ("Luis, y la lista no contesta", False, "Luis"), ("Alguien sin nombre", True, None)):
        f = {"que": que}
        for k, g in (("mal", p.entra_mal), ("bien", p.entra)):
            s = io.StringIO(); h = logging.StreamHandler(s); h.setFormatter(logging.Formatter("%(levelname)s %(message)s")); L = logging.getLogger(); L.handlers = [h]
            ok, ve = g(p.Lista(viva), q); lin = s.getvalue().strip().split("\n"); f[k] = {"entra": bool(ok), "ve": ve, "apunta": (lin[0] + ("  …  " + lin[-1] if len(lin) > 1 else "")) if lin[0] else ""}
        r.append(f)
    return r
def cajas(t):
    def corre(b, *a): x = subprocess.run([t / b, *a], capture_output=True); return x.stdout.decode("latin1").rstrip("\n"), x.stderr.decode()
    for b, e in (("caja", []), ("vigila", ["-fsanitize=undefined"])): subprocess.run(["gcc", "-O0", *e, "-o", t / b, RAIZ / "programas/19-caja.c"], check=True)
    E = []
    for n in ("Ana", "Natalia", "Catalina", "Valentín"):
        f = {"nombre": n, "letras": len(n), "bytes": len(n.encode())}
        for k in ("mal", "bien"): h, p, ok = corre("caja", "escribe", k, n)[0].split(); f[k] = {"memoria": h, "profe": int(p), "ok": ok == "1"}
        m = re.search(r"runtime error: (.*)", corre("vigila", "escribe", "mal", n)[1]); f["vigilante"] = m[1] if m else ""; E.append(f)
    Lx = []
    for n in (4, 8, 12, 22):
        f = {"pide": n}
        for k in ("mal", "bien"): o, ok = corre("caja", "lee", k, str(n))[0].rsplit("|", 1); f[k] = {"da": o.replace("\0", "·"), "ok": ok == "1"}
        Lx.append(f)
    return {"escribe": E, "lee": Lx}
def rueda(d, version, cuerpo):                                                            # una pieza de Python hecha a mano
    f = d / f"sumafacil-{version}-py3-none-any.whl"; i = f"sumafacil-{version}.dist-info/"; A = {"sumafacil.py": cuerpo, i + "METADATA": f"Metadata-Version: 2.1\nName: sumafacil\nVersion: {version}\n", i + "WHEEL": "Wheel-Version: 1.0\nGenerator: libro\nRoot-Is-Purelib: true\nTag: py3-none-any\n"}
    A[i + "RECORD"] = "".join(f"{n},sha256={base64.urlsafe_b64encode(hashlib.sha256(c.encode()).digest()).decode().rstrip('=')},{len(c.encode())}\n" for n, c in A.items()) + i + "RECORD,,\n"
    with zipfile.ZipFile(f, "w") as z:
        for n, c in A.items(): z.writestr(zipfile.ZipInfo(n), c)
    return hashlib.sha256(f.read_bytes()).hexdigest()
def piezas(t):
    BUENA, OTRA = "def suma(a, b): return a + b\n", "def suma(a, b): return a + b  # y algo más que nadie ha leído\n"; a = t / "a"; a.mkdir(); H = rueda(a, "1.0", BUENA); r = {"huella": H, "casos": {}}
    for caso, piezas_ in (("igual", [("1.0", BUENA)]), ("cambiada", [("1.0", OTRA)]), ("nueva", [("1.0", BUENA), ("1.1", OTRA)])):
        d = t / caso; d.mkdir(); [rueda(d, *p) for p in piezas_]; r["casos"][caso] = {}
        for modo, linea in (("suelta", "sumafacil"), ("version", "sumafacil==1.0"), ("huella", f"sumafacil==1.0 --hash=sha256:{H}")):
            q = t / "req.txt"; q.write_text(linea + "\n"); s = t / f"{caso}-{modo}"
            x = subprocess.run([sys.executable, "-m", "pip", "install", "--quiet", "--disable-pip-version-check", "--no-index", "--find-links", d, "--target", s, "-r", q], capture_output=True, text=True)
            if x.returncode: r["casos"][caso][modo] = {"instala": None, "dice": re.sub(r"\s+", " ", x.stderr).split(". If you")[0].replace("ERROR: ", "")}
            else: r["casos"][caso][modo] = {"instala": "1.1" if (s / "sumafacil-1.1.dist-info").exists() else "1.0", "buena": (s / "sumafacil.py").read_text() == BUENA}
    return r
def cuenta():
    with tempfile.TemporaryDirectory() as t: t = pathlib.Path(t); return {"frase": frase(), "comentarios": comentarios(), "notas": notas(), "fallos": fallos(), "caja": cajas(t), "piezas": piezas(t)}
if __name__ == "__main__":
    d = json.loads(json.dumps(cuenta()))
    if "--comprobar" in sys.argv: v = json.loads(F.read_text()); print("igual" if v == d else ("DISTINTO", [k for k in d if v.get(k) != d[k]]))
    else: F.write_text(json.dumps(d, ensure_ascii=False) + "\n"); print(json.dumps(d, ensure_ascii=False, indent=1))
