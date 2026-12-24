#!/usr/bin/env python3
"""Monta en este ordenador la web de un taller inventado, con descuidos y sin ellos, y le pasa programas/20-revisa.py. Escribe datos/propia.json.

    python3 herramientas/propia.py [--comprobar]          # hace falta Pillow

No sale a internet: el servidor escucha en 127.0.0.1 y las piezas «de fuera» no se piden. Las coordenadas de la foto son de un punto en el mar.
"""
import functools, http.server, importlib.util, json, pathlib, sys, tempfile, threading
from PIL import Image, ImageDraw
RAIZ = pathlib.Path(__file__).resolve().parent.parent; F = RAIZ / "datos/propia.json"
def trae(n): s = importlib.util.spec_from_file_location("p", RAIZ / "programas" / n); m = importlib.util.module_from_spec(s); s.loader.exec_module(m); return m
def foto(gps):
    i = Image.new("RGB", (320, 200), "#dff1ee"); d = ImageDraw.Draw(i); d.rectangle((110, 60, 210, 150), fill="#0b6b62"); d.ellipse((130, 80, 150, 100), fill="white"); d.ellipse((170, 80, 190, 100), fill="white")
    x = Image.Exif()
    if gps: x[0x8825] = {1: "N", 2: (41.0, 21.0, 0.0), 3: "E", 4: (2.0, 18.0, 0.0)}
    return i, x
def pdf(titulo, autor): return f"%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[]/Count 0>>endobj\n3 0 obj<<{f'/Title ({titulo})' if titulo else ''}{f'/Author ({autor})' if autor else ''}>>endobj\ntrailer<</Root 1 0 R/Info 3 0 R>>\n%%EOF".encode("latin-1")
VISIBLE = '<h1>Taller de robótica</h1><img src="fotos/robot.jpg" alt="El robot del taller"><p>Los martes, de 17:00 a 18:30.</p><a href="documentos/programa.pdf">El programa del curso</a>'
ANTES = f'<!doctype html><title>Taller</title><link rel="stylesheet" href="https://letras.example/a.css"><script src="https://contador.example/c.js"></script><!-- La clave de la wifi es la del curso pasado. Cambiarla! -->{VISIBLE}<p style="display:none">Examen del viernes: ejercicios 3 y 7</p>'
DESPUES = f"<!doctype html><title>Taller</title>{VISIBLE}"
def monta(d, mal):
    (d / "fotos").mkdir(parents=True); (d / "documentos").mkdir(); (d / "index.html").write_text(ANTES if mal else DESPUES, encoding="utf-8")
    i, x = foto(mal); i.save(d / "fotos/robot.jpg", exif=x); (d / "documentos/programa.pdf").write_bytes(pdf("borrador 3 NO ENVIAR", "Portátil de Marta") if mal else pdf("Programa del taller", ""))
    if mal: (d / "documentos/notas-2A-viejo.csv").write_text("alumno,nota\nAna,8.5\n")
def sirve(d, mal):
    class M(http.server.SimpleHTTPRequestHandler):
        def version_string(self): return "TallerWeb/2.1" if mal else "web"
        def log_message(self, *a): pass
        def list_directory(self, p): return super().list_directory(p) if mal else self.send_error(404)
        def end_headers(self):
            if not mal:
                for k, v in (("Content-Security-Policy", "default-src 'self'"), ("X-Content-Type-Options", "nosniff"), ("Referrer-Policy", "strict-origin-when-cross-origin")): self.send_header(k, v)
            super().end_headers()
    s = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(M, directory=str(d))); threading.Thread(target=s.serve_forever, daemon=True).start(); return s
def todo():
    r = {}; p = trae("20-revisa.py")
    for k, mal in (("antes", True), ("despues", False)):
        with tempfile.TemporaryDirectory() as t:
            d = pathlib.Path(t) / "web"; monta(d, mal); s = sirve(d, mal); r[k] = p.revisa(f"http://127.0.0.1:{s.server_port}/"); s.shutdown()
    return r
if __name__ == "__main__":
    n = json.dumps(todo(), ensure_ascii=False, indent=1) + "\n"
    if "--comprobar" in sys.argv: print("igual" if F.exists() and F.read_text() == n else "CAMBIA")
    else: F.write_text(n); print(n)
