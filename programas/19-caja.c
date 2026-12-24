/* Capítulo 19 · Un byte de más. Compila con: gcc -O0 -o caja 19-caja.c
   y con el vigilante:                       gcc -O0 -fsanitize=undefined -o caja 19-caja.c */
#include <stdio.h>
#include <string.h>

struct ficha { char nombre[8]; int profe; };             /* 8 bytes para el nombre, y al lado, el permiso */
struct eco   { char texto[8]; char vecino[16]; };        /* lo que mandas, y al lado, algo que no es tuyo */

void pon_mal(struct ficha *f, const char *t) {
    int i = 0;
    while (t[i] != 0) { f->nombre[i] = t[i]; i++; }      /* nadie pregunta si cabe */
    f->nombre[i] = 0;
}
int pon(struct ficha *f, const char *t) {
    if (strlen(t) >= sizeof f->nombre) return 0;         /* no cabe: se dice, y no se toca nada */
    strcpy(f->nombre, t);
    return 1;
}
void devuelve_mal(const struct eco *e, int n) { fwrite((const char *)e, 1, n, stdout); }
int devuelve(const struct eco *e, int n) {
    if (n < 0 || n > (int)strlen(e->texto)) return 0;    /* pides más de lo que mandaste */
    fwrite(e->texto, 1, n, stdout); return 1;
}
static void bytes(const void *p, int n) { for (int i = 0; i < n; i++) printf("%02x", ((const unsigned char *)p)[i]); }

int main(int c, char **v) {
    if (c == 4 && !strcmp(v[1], "escribe")) {
        struct ficha f = { "", 0 }; int ok = 1;
        if (!strcmp(v[2], "mal")) pon_mal(&f, v[3]); else ok = pon(&f, v[3]);
        bytes(&f, sizeof f); printf(" %d %d\n", f.profe, ok);
    } else if (c == 4 && !strcmp(v[1], "lee")) {
        struct eco e = { "hola", "clave=girasol7" }; int n = 0, ok = 1; sscanf(v[3], "%d", &n); if (n > (int)sizeof e) n = sizeof e;
        if (!strcmp(v[2], "mal")) devuelve_mal(&e, n); else ok = devuelve(&e, n);
        printf("|%d\n", ok);
    }
    return 0;
}
