#!/usr/bin/env python3
"""Abrir una web, vista por dentro (capítulos 11, 12 y 14). Escribe datos/red.json.

    pip install cryptography && python3 herramientas/red.py                 # las tres primeras partes
    sudo unshare -n python3 herramientas/red.py --puertas                   # la cuarta, en una red aparte y vacía (Linux)
    python3 herramientas/red.py --comprobar                                 # repite las tres primeras y mira que se vea lo mismo

Todo ocurre dentro de este ordenador: un listín, una web y un navegador hechos aquí. No sale nada a internet.
tienda.example no existe, y 203.0.113.10 es una dirección reservada para ejemplos.
"""
import datetime as dt, http.server, ipaddress, json, pathlib, socket, ssl, struct, subprocess, sys, tempfile, threading
RAIZ = pathlib.Path(__file__).resolve().parent.parent; F = RAIZ / "datos/red.json"; WEB, IP = "tienda.example", "203.0.113.10"
PIDE = f"GET /regalos?buscar=anillo HTTP/1.1\r\nHost: {WEB}\r\nCookie: sesion=ana-7731\r\nConnection: close\r\n\r\n".encode()
HTML = "<h1>Regalos</h1><p>Anillo de plata, 45 euros</p>"
DA = f"HTTP/1.1 200 OK\r\nContent-Type: text/html; charset=utf-8\r\nContent-Length: {len(HTML)}\r\n\r\n{HTML}".encode()
visto = lambda b: "".join(chr(x) if 32 <= x < 127 else "·" for x in b)

# 1 · El listín (DNS): pregunta y respuesta de verdad, por UDP
def nombre(n): return b"".join(bytes([len(p)]) + p.encode() for p in n.split(".")) + b"\0"
def listin():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); s.bind(("127.0.0.1", 0))
    def atiende():
        q, quien = s.recvfrom(512); s.sendto(q[:2] + struct.pack(">HHHHH", 0x8180, 1, 1, 0, 0) + q[12:] + b"\xc0\x0c" + struct.pack(">HHIH", 1, 1, 300, 4) + ipaddress.ip_address(IP).packed, quien)
    threading.Thread(target=atiende, daemon=True).start(); c = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    q = struct.pack(">HHHHHH", 0x4A11, 0x0100, 1, 0, 0, 0) + nombre(WEB) + struct.pack(">HH", 1, 1); c.sendto(q, s.getsockname()); r = c.recv(512)
    return {"pregunta": visto(q), "bytes_p": len(q), "respuesta": visto(r), "bytes_r": len(r), "direccion": str(ipaddress.ip_address(r[-4:])), "vale_s": struct.unpack(">I", r[-10:-6])[0]}

# 2 · Lo mismo por HTTP y por HTTPS, apuntando cada byte que pasa por el cable
def certs(t):
    from cryptography import x509
    from cryptography.hazmat.primitives import hashes, serialization as S
    from cryptography.hazmat.primitives.asymmetric import ec
    from cryptography.x509.oid import NameOID
    N = lambda n: x509.Name([x509.NameAttribute(NameOID.COMMON_NAME, n)]); hoy = dt.datetime.now(dt.timezone.utc); D = lambda n: dt.timedelta(days=n)
    def hace(quien, k, por, kp, ca, web=None, de=-1, a=90):
        c = x509.CertificateBuilder().subject_name(N(quien)).issuer_name(N(por)).public_key(k.public_key()).serial_number(x509.random_serial_number()).not_valid_before(hoy + D(de)).not_valid_after(hoy + D(a)).add_extension(x509.BasicConstraints(ca, None), True)
        c = c.add_extension(x509.SubjectKeyIdentifier.from_public_key(k.public_key()), False).add_extension(x509.AuthorityKeyIdentifier.from_issuer_public_key(kp.public_key()), False)
        if ca: c = c.add_extension(x509.KeyUsage(False, False, False, False, False, True, True, False, False), True)
        if web: c = c.add_extension(x509.SubjectAlternativeName([x509.DNSName(web)]), False)
        return c.sign(kp, hashes.SHA256())
    K = lambda: ec.generate_private_key(ec.SECP256R1()); pem = lambda c: c.public_bytes(S.Encoding.PEM); kr, ki, kw, kx, ky = K(), K(), K(), K(), K()
    R, I = "Raíz de Ejemplo", "Intermedia de Ejemplo"; raiz = hace(R, kr, R, kr, True, a=3650); inter = hace(I, ki, R, kr, True, a=1000)
    bueno = hace(WEB, kw, I, ki, False, WEB); caso = {"bien": [bueno, inter], "caducado": [hace(WEB, kw, I, ki, False, WEB, -91, -1), inter], "otro": [hace("otra.example", kw, I, ki, False, "otra.example"), inter], "desconocida": [hace(WEB, kw, "Raíz que nadie conoce", kx, False, WEB)], "solo": [hace(WEB, kw, WEB, kw, False, WEB)]}
    (t / "raiz.pem").write_bytes(pem(raiz)); (t / "llave.pem").write_bytes(kw.private_bytes(S.Encoding.PEM, S.PrivateFormat.PKCS8, S.NoEncryption()))
    for n, l in caso.items(): (t / f"{n}.pem").write_bytes(b"".join(map(pem, l)))
    # alguien consigue un certificado bueno para tiendo.example y le cambia una letra: la firma ya no cuadra
    import base64; der = hace("tiendo.example", kw, I, ki, False, "tiendo.example").public_bytes(S.Encoding.DER).replace(b"tiendo.example", b"tienda.example")
    (t / "tocado.pem").write_bytes(b"-----BEGIN CERTIFICATE-----\n" + base64.encodebytes(der) + b"-----END CERTIFICATE-----\n" + pem(inter))
def apreton(t, caso, nombre_pedido=WEB):
    """Un navegador y una web que hablan por memoria, sin red. Devuelve cada envío, o el motivo por el que el navegador se niega."""
    cs = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER); cs.load_cert_chain(t / f"{caso}.pem", t / "llave.pem"); cc = ssl.create_default_context(cafile=str(t / "raiz.pem"))
    a, b, c, d = (ssl.MemoryBIO() for _ in range(4)); cli = cc.wrap_bio(a, b, server_hostname=nombre_pedido); srv = cs.wrap_bio(c, d, server_side=True); E = []
    def pasa():
        x = b.read()
        if x: c.write(x); E.append((0, x))
        y = d.read()
        if y: a.write(y); E.append((1, y))
    lc = ls = False
    for _ in range(8):
        for quien, listo in (("c", lc), ("s", ls)):
            if listo: continue
            try:
                (cli if quien == "c" else srv).do_handshake()
                if quien == "c": lc = True
                else: ls = True
            except ssl.SSLWantReadError: pass
            except ssl.SSLCertVerificationError as e: return None, e.verify_message
            pasa()
        if lc and ls: break
    n = len(E); cli.write(PIDE); pasa(); assert srv.read(4096) == PIDE; srv.write(DA); pasa(); assert cli.read(4096) == DA
    return {"version": cli.version(), "saludo": E[:n], "datos": E[n:]}, None
def cable(t):
    # HTTP, por una conexión de verdad dentro del ordenador
    s = socket.create_server(("127.0.0.1", 0)); got = []
    def web(): k, _ = s.accept(); got.append(k.recv(4096)); k.sendall(DA); k.close()
    h = threading.Thread(target=web); h.start(); c = socket.create_connection(s.getsockname()); c.sendall(PIDE); r = b""
    while x := c.recv(4096): r += x
    h.join(); assert got[0] == PIDE and r == DA; T, _ = apreton(t, "bien")
    BUSCA = {"web": b"tienda.example", "pagina": b"/regalos", "buscas": b"anillo", "sesion": b"ana-7731", "contesta": b"45 euros"}
    def resume(envios): return {"envios": [{"de": d, "bytes": len(b), "visto": visto(b)[:420]} for d, b in envios], "se_ve": {k: any(v in b for _, b in envios) for k, v in BUSCA.items()}}
    H = resume([(0, PIDE), (1, DA)]); S_ = resume(T["saludo"] + T["datos"]); S_["version"] = T["version"]; S_["saludo"] = len(T["saludo"]); return {"http": H, "https": S_}
def cadenas(t): return {n: apreton(t, n)[1] or "bien" for n in ("bien", "caducado", "otro", "desconocida", "solo", "tocado")}

# 4 · Cuatro puertas en una red vacía: abierta para todos, solo para mí, cerrada y tapada por el cortafuegos
def puertas():
    sh = lambda *a: subprocess.run(a, check=True); import fcntl
    s = socket.socket(); 
    def sube(nom, ip): fcntl.ioctl(s, 0x8916, struct.pack("16sH2s4s8s", nom, 2, b"\0\0", socket.inet_aton(ip), b"\0" * 8)); fcntl.ioctl(s, 0x8914, struct.pack("16sH", nom, 0x43))
    sube(b"lo", "127.0.0.1"); sube(b"lo:1", "192.168.1.20"); sh("iptables", "-A", "INPUT", "-d", "192.168.1.20", "-p", "tcp", "--dport", "5900", "-j", "DROP")
    abiertas = [socket.create_server(("127.0.0.1", 8000)), socket.create_server(("0.0.0.0", 8080)), socket.create_server(("0.0.0.0", 5900))]; r = []
    for p in (8000, 8080, 5900, 3000):
        f = {"puerta": p}
        for quien, ip in (("yo", "127.0.0.1"), ("vecino", "192.168.1.20")):
            try: socket.create_connection((ip, p), 1.5).close(); f[quien] = "abierta"
            except ConnectionRefusedError: f[quien] = "cerrada"
            except TimeoutError: f[quien] = "silencio"
        r.append(f)
    return r
def cuenta():
    with tempfile.TemporaryDirectory() as t: t = pathlib.Path(t); certs(t); return {"listin": listin(), "cable": cable(t), "cadenas": cadenas(t), "pide": PIDE.decode(), "da": DA.decode()}
if __name__ == "__main__":
    V = json.loads(F.read_text()) if F.exists() else {}
    if "--puertas" in sys.argv: V["puertas"] = puertas(); F.write_text(json.dumps(V, ensure_ascii=False) + "\n"); print(V["puertas"])
    elif "--comprobar" in sys.argv: d = cuenta(); q = lambda x: (x["listin"], x["cadenas"], [x["cable"][m]["se_ve"] for m in ("http", "https")], x["cable"]["https"]["version"]); print("igual" if q(d) == q(V) else "DISTINTO")
    else: d = cuenta(); d["puertas"] = V.get("puertas"); F.write_text(json.dumps(d, ensure_ascii=False) + "\n"); print(json.dumps({**d, "cable": {m: {"se_ve": d["cable"][m]["se_ve"], "b": [(e["de"], e["bytes"], e["visto"][:150]) for e in d["cable"][m]["envios"]]} for m in ("http", "https")}}, ensure_ascii=False, indent=1))
