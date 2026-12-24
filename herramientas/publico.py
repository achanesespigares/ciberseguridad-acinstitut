#!/usr/bin/env python3
"""Multiplicar dos primos es rápido; volver atrás, no (capítulo 9). Escribe datos/publico.json.

    python3 herramientas/publico.py

Se parte cada número probando divisores impares, uno a uno. Hay métodos mucho mejores, pero los conocidos para un ordenador normal siguen creciendo muy deprisa.
Son tiempos: cambian con el ordenador.
"""
import json, pathlib, random, statistics, time
RAIZ = pathlib.Path(__file__).resolve().parent.parent
def primo(n): return n > 1 and all(n % d for d in range(2, int(n ** .5) + 1))
def busca(bits, a):
    while True:
        n = a.getrandbits(bits) | 1 | 3 << (bits - 2)
        if primo(n): return n
def parte(n):
    d = 3
    while n % d: d += 2
    return d, n // d
def main():
    a = random.Random(9); filas = []
    for b in (8, 12, 16, 20, 24, 28):
        p, q = busca(b, a), busca(b, a)
        while p == q: q = busca(b, a)
        t = time.perf_counter(); 
        for _ in range(100_000): n = p * q
        mult = (time.perf_counter() - t) / 100_000; v = []
        for _ in range(3): t = time.perf_counter(); r = parte(n); v.append(time.perf_counter() - t)
        assert set(r) == {p, q}; filas.append({"bits": 2 * b, "p": p, "q": q, "n": n, "multiplicar_s": mult, "partir_s": statistics.median(v)}); print(filas[-1])
    (RAIZ / "datos/publico.json").write_text(json.dumps({"filas": filas}) + "\n")
if __name__ == "__main__": main()
