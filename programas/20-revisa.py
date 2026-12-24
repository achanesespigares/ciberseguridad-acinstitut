"""Capítulo 20 · Revisa tu propia web. Lee la portada y lo que enlaza, y cuenta lo que se enseña sin querer.

    python3 20-revisa.py https://mi-web.example          # hace falta Pillow:  pip install pillow

Solo mira, como un visitante: no escribe, no prueba claves y no pasa de treinta archivos. Úsalo con una web TUYA.
"""
import io, re, sys, urllib.error, urllib.request
from html.parser import HTMLParser
from urllib.parse import urljoin, urlparse

CARTELES = {"Content-Security-Policy": "de dónde se pueden cargar piezas", "X-Content-Type-Options": "que no se adivine el tipo de un archivo", "Referrer-Policy": "qué se cuenta a la web siguiente"}

def pide(url):
    p = urllib.request.Request(url, headers={"User-Agent": "revisa-mi-web"})
    try:
        with urllib.request.urlopen(p, timeout=15) as r: return r.status, r.headers, r.read(5_000_000)
    except urllib.error.HTTPError as e: return e.code, e.headers, b""

class Pagina(HTMLParser):
    def __init__(self):
        super().__init__(); self.enlaces, self.piezas, self.comentarios, self.ocultos, self._tapa = [], [], [], [], None
    def handle_comment(self, t): self.comentarios.append(t.strip())
    def handle_starttag(self, e, a):
        a = dict(a)
        if e in ("script", "img", "iframe", "link") and (a.get("src") or a.get("href")): self.piezas.append(a.get("src") or a.get("href"))
        if e == "a" and a.get("href"): self.enlaces.append(a["href"])
        if "display:none" in (a.get("style") or "").replace(" ", ""): self._tapa = e
    def handle_endtag(self, e):
        if e == self._tapa: self._tapa = None
    def handle_data(self, t):
        if self._tapa and t.strip(): self.ocultos.append(t.strip())

def donde(foto):
    """Las coordenadas que lleva dentro una foto, si las lleva."""
    from PIL import Image
    g = Image.open(io.BytesIO(foto)).getexif().get_ifd(0x8825)
    if 2 not in g or 4 not in g: return None
    n = lambda v, s, malo: round((float(v[0]) + float(v[1]) / 60 + float(v[2]) / 3600) * (-1 if s == malo else 1), 4)
    return n(g[2], g.get(1), "S"), n(g[4], g.get(3), "W")

def revisa(base):
    _, cab, cuerpo = pide(base); p = Pagina(); p.feed(cuerpo.decode("utf-8", "replace")); R = []
    casa, ve = urlparse(base).netloc, lambda que, dice: R.append({"que": que, "dice": dice}) if {"que": que, "dice": dice} not in R else None
    for t in p.comentarios:
        if re.search(r"\w{3}", t): ve("comentario", t)                                    # los que tienen alguna palabra
    for t in p.ocultos: ve("oculto", t)
    todo = list(dict.fromkeys(urljoin(base, x) for x in p.piezas + p.enlaces))
    for u in dict.fromkeys(urljoin(base, x) for x in p.piezas):
        if urlparse(u).netloc != casa: ve("de fuera", urlparse(u).netloc)
    mias = [u for u in todo if urlparse(u).netloc == casa][:30]
    for u in mias:
        cod, _, b = pide(u); nombre = urlparse(u).path
        if b[:2] == b"\xff\xd8" and (x := donde(b)): ve("foto", f"{nombre}: {x[0]}, {x[1]}")
        if b[:4] == b"%PDF":
            for k in (b"Title", b"Author"):
                if m := re.search(rb"/" + k + rb"\s*\(([^)]*)\)", b): ve("documento", f"{nombre}: {k.decode()} = {m[1].decode('latin-1')}")
    for c in dict.fromkeys(u.rsplit("/", 1)[0] + "/" for u in mias):                     # ¿se puede ver la carpeta entera?
        if c.rstrip("/") == base.rstrip("/"): continue
        cod, _, b = pide(c); q = Pagina(); q.feed(b.decode("utf-8", "replace"))
        for x in q.enlaces if cod == 200 else []:
            if (v := urljoin(c, x)).startswith(c) and v != c and "?" not in v and "#" not in v and v not in todo: ve("olvidado", urlparse(v).path)
    for k, v in CARTELES.items():
        if k not in cab: ve("cartel", f"{k}: {v}")
    if re.search(r"\d", cab.get("Server", "")): ve("servidor", cab["Server"])
    return R

if __name__ == "__main__":
    for r in revisa(sys.argv[1]): print(f"{r['que']:11}{r['dice']}")
