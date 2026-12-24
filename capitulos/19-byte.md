---
title: "Un byte de más"
subtitle: ¿Por qué importa el tamaño de una caja?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Capítulo A fondo
Aquí hay C y memoria. Si vas por la ruta base, mira el primer dibujo, lee «Qué me toca a mí» y pasa a la parte V.
:::

## Punto de partida

Un formulario de papel, de los de casillas. Pone «Nombre» y hay ocho.

Te llamas Maximiliano. Sigues escribiendo, te sales, y la última letra cae en la casilla de al lado, donde pone «¿Es usted médico?». Quien lo lea verá **algo escrito** ahí.

## La pregunta

En Python, un texto ocupa lo que haga falta. En C, tú dices cuánto sitio hay, y **nadie comprueba** si te sales.

¿Qué hay al lado?

## La idea

| Te sales… | Qué pasa | |
|---|---|---|
| **Escribiendo** | Cambias algo que no es tuyo | Apartado 1 |
| **Leyendo** | Te llevas algo que no es tuyo | Apartado 2 |

El arreglo cabe en una línea: **medir antes**.

## Construcción

### 1 · Un nombre que no cabe

```c
struct ficha { char nombre[8]; int profe; };
```

Ocho bytes para el nombre y, pegado, un número que dice si es profe. Cero es que no.

```c
void pon_mal(struct ficha *f, const char *t) {
    int i = 0;
    while (t[i] != 0) { f->nombre[i] = t[i]; i++; }
    f->nombre[i] = 0;
}
```

:::{tip} Predice
«Catalina» y «Valentín» tienen ocho letras. ¿Alguno de los dos se hará profe?
:::

```{anywidget} ../widgets/caja.mjs
{"titulo":"Ocho casillas","etiqueta":"1 · Escribir","idea":"Cada caja es un byte, y debajo está su número. Es la memoria de verdad, sacada del programa."}
```

Nadie ha atacado nada. Un alumno con **tilde** se ha dado permisos de profe. Con Catalina el fallo también está, y no se nota: es el peor de los dos, porque te vas a casa tranquilo.

Quien ataca hace lo mismo, eligiendo qué letras caen en la caja de al lado.

El arreglo:

```c
int pon(struct ficha *f, const char *t) {
    if (strlen(t) >= sizeof f->nombre) return 0;
    strcpy(f->nombre, t);
    return 1;
}
```

`>=` y no `>`, por el cero del final.

### 2 · Pedir más de lo que has mandado

Un programa te devuelve lo que le mandas, para que sepas que sigue vivo. Le dices el texto **y cuántas letras son**.

:::{tip} Predice
Mandas «hola» y dices que son 22 letras. ¿Qué te devolverá?
:::

```{anywidget} ../widgets/eco.mjs
{"titulo":"Devuélveme esto","etiqueta":"2 · Leer","idea":"Pegada a tu caja está la de otra persona."}
```

En 2014 se descubrió justo esto en **OpenSSL**, la pieza que ponía el candado a buena parte de las webs del mundo. Le llamaron *Heartbleed*. Cualquiera podía pedir trozos de memoria del servidor, y en ellos salían claves y pulseras.

El arreglo fue comprobar que el número cuadraba con lo que había llegado.

### 3 · Que te vigilen

Medir es fácil. Acordarse **siempre**, en un millón de líneas, no. Por eso hay tres ayudas:

**Un vigilante, al compilar.** Con `-fsanitize=undefined`, el mismo programa de Catalina dice esto:

```text
runtime error: index 8 out of bounds for type 'char [8]'
```

**Pruebas con textos raros.** Muy largos, vacíos, con tildes y emojis. Hay programas que los inventan a miles.

**Otra lengua.** En muchas, salirse no se puede: o el programa se para, o no compila. Python, Java y JavaScript son del primer tipo. Rust está pensado para tener la velocidad de C sin este fallo.

### 4 · Qué me toca a mí

Aunque no escribas nunca en C, usas a todas horas cosas hechas con ella: el sistema, el navegador, el lector de PDF, el router.

Tú no puedes medir sus cajas. Puedes **actualizar**. Cuando el móvil dice «se han corregido problemas de seguridad», muchas veces es un `if` como el del apartado 1 que alguien había olvidado.

En la [lista de 2026](https://cwe.mitre.org/top25/archive/2026/2026_cwe_top25.html), usar memoria que ya no es tuya está en el puesto 9, y escribir fuera de la caja, en el 12. Llevan décadas ahí.

## Conexiones

- `nombre[8]` tiene casillas de la 0 a la 7. La 8 **no existe**, pero la cuenta para llegar a ella sale igual: el principio más ocho. En C, un índice es una suma, y una suma no sabe dónde acaba la caja.
- Contar letras y contar bytes son dos funciones distintas. Coinciden en «Natalia» y no en «Valentín».

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"c","ruta":"/capitulos/arrays","texto":"Por qué el índice es una suma."},
{"libro":"c","ruta":"/capitulos/sanitizers","texto":"Los vigilantes, todos."},
{"libro":"c","ruta":"/capitulos/cadenas","texto":"El cero del final."},
{"libro":"mojo","ruta":"/capitulos/prestar","texto":"Otra manera de no perder de vista de quién es cada cosa."}
]}
```

## La grieta

Se acaba la parte IV. Ya sabes de dónde salen los fallos y cómo se arreglan.

¿Y si lo haces con algo **tuyo**? Tu web, tu ordenador, tu clase. Eso es la parte V.

## Ejercicios

1. **¿Cabe?** En `nombre[8]`, di si caben, contando el cero: `Eva`, `Alberto`, `Benjamín`, `Andrés`, `Íñigo`.

2. **Un signo.** Alguien escribe `if (strlen(t) > sizeof f->nombre) return 0;`. ¿Con qué nombre del dibujo se nota la diferencia?

3. **¿Escribir o leer?** a) Un programa enseña, detrás de tu mensaje, un trozo del de otro. b) Un nombre muy largo cambia el precio de un pedido.

4. **En Python.** ¿Qué pasa si `caja = [0] * 8` y haces `caja[8] = 1`? ¿Es mejor o peor que en C?

5. **El orden.** Si en la ficha pones `profe` **antes** que `nombre`, Valentín ya no se hace profe. ¿Está arreglado?

## Solucionario

1. `Eva`, sí. `Alberto`: 7 y el cero, justo. `Benjamín`: 8 letras, 9 bytes, no. `Andrés`: 6 letras, 7 bytes y el cero, justo. `Íñigo`: 5 letras, 7 bytes, porque la Í y la ñ ocupan dos cada una. Justo.

2. Con **Catalina**. Tiene 8 bytes, y 8 no es mayor que 8, así que la deja pasar. El cero cae fuera.

3. a) Leer. b) Escribir.

4. `IndexError`, y el programa se para ahí. Mejor: un fallo que se ve se arregla. Aunque pararse también es un problema si no lo has previsto, y eso era el capítulo 18.

5. No. Ahora se sale hacia **otra cosa**, y no sabes cuál. El fallo sigue. Solo has cambiado de víctima.
