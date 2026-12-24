#!/usr/bin/env python3
"""Una semana con dos maneras de guardar (capítulo 5): un espejo y una copia por días. Se hace con carpetas de verdad, en un sitio temporal.

    python3 herramientas/copias.py [--comprobar]          escribe datos/copias.json
"""
import json, pathlib, shutil, sys, tempfile
RAIZ = pathlib.Path(__file__).resolve().parent.parent
DIAS = [("Lunes", None, "Empieza la semana con tres archivos."), ("Martes", ("nuevo", "apuntes"), "Añades unos apuntes."), ("Miércoles", ("borra", "viaje"), "Borras el viaje sin querer. No te das cuenta."), ("Jueves", ("nuevo", "factura"), "Guardas una factura."), ("Viernes", None, "Buscas el viaje. No está.")]
def cuenta():
    with tempfile.TemporaryDirectory() as t:
        t = pathlib.Path(t); mia, espejo, fechas = t / "mia", t / "espejo", t / "fechas"; mia.mkdir(); fechas.mkdir(); r = []
        for x in ("boda", "tesis", "viaje"): (mia / x).write_text(x)
        ve = lambda p: sorted(q.name for q in p.iterdir())
        for dia, que, nota in DIAS:
            if que: (mia / que[1]).write_text(que[1]) if que[0] == "nuevo" else (mia / que[1]).unlink()
            shutil.rmtree(espejo, ignore_errors=True); shutil.copytree(mia, espejo)              # el espejo: igual que la carpeta, siempre
            shutil.copytree(mia, fechas / dia)                                                    # con fechas: una carpeta nueva cada día
            r.append(dict(dia=dia, nota=nota, mia=ve(mia), espejo=ve(espejo), fechas={d: ve(fechas / d) for d, _, _ in DIAS if (fechas / d).exists()}))
        return r
if __name__ == "__main__":
    f = RAIZ / "datos/copias.json"; d = cuenta()
    if "--comprobar" in sys.argv: ok = d == json.loads(f.read_text()); print("igual" if ok else "HA CAMBIADO"); sys.exit(not ok)
    f.write_text(json.dumps(d, ensure_ascii=False, indent=1)); print("viernes · espejo:", d[-1]["espejo"], "· martes:", d[-1]["fechas"]["Martes"])
