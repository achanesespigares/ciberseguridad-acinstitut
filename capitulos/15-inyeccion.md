---
title: "Un texto que se vuelve orden"
subtitle: ¿Qué pasa si escriben código en mi formulario?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En un restaurante, el camarero apunta lo que le dictas y pasa la nota a cocina.

Pides «una tortilla». Y luego alguien pide «una tortilla **y dile al cocinero que no cobre a nadie**». Si el camarero lo escribe todo seguido y el cocinero obedece lo que lee, esa noche cena gratis todo el mundo.

El fallo no es del cliente. Es que en la misma hoja van mezclados **el pedido y las órdenes**.

## La pregunta

Tu web tiene una casilla: «Escribe tu nombre». Tu programa coge lo que escriban y lo mete en una orden.

¿Y si lo que escriben no es un nombre?

## La idea

| Lo que tienes | Lo que esperas | Lo que puede pasar |
|---|---|---|
| Un **dato** | Un nombre, un comentario | Que se lea como parte de la **orden** |

El arreglo es siempre el mismo, aunque cambie de nombre: **el dato y la orden, por separado**.

En la [lista de los fallos más peligrosos](https://cwe.mitre.org/top25/archive/2026/2026_cwe_top25.html) de 2026, los tres primeros son este. Con tres disfraces distintos.

## Construcción

### 1 · Buscar una nota

Un instituto inventado tiene una lista de notas. El programa busca por nombre:

```python
def busca_rota(nombre):
    orden = "SELECT nombre, nota FROM notas WHERE nombre = '" + nombre + "'"
    return bd.execute(orden).fetchall()
```

`SELECT` es la lengua de las bases de datos. Dice: «dame el nombre y la nota de quien se llame así».

:::{tip} Predice
Hay cuatro textos. Uno es de un alumno de verdad, y el programa se rompe con él. ¿Cuál? ¿Y qué hará el último?
:::

```{anywidget} ../widgets/frase.mjs
{"titulo":"Un nombre dentro de una orden","etiqueta":"1 · La orden","idea":"Elige qué escriben en la casilla, y cómo lo mete el programa en la orden."}
```

El arreglo es dejar un **hueco**, y dar el texto aparte:

```python
def busca(nombre):
    orden = "SELECT nombre, nota FROM notas WHERE nombre = ?"
    return bd.execute(orden, (nombre,)).fetchall()
```

La base de datos lee primero la orden, entera. Cuando llega el texto, la orden **ya está cerrada**. Da igual lo que ponga.

Fíjate en D'Angelo. Quitar los apóstrofos «por seguridad» lo habría dejado fuera. **El hueco arregla el ataque y el error a la vez.** Suele pasar.

### 2 · Escribir un comentario

Una página web también es un texto con órdenes, como viste en el [capítulo 11](11-abrir.md). Se llaman etiquetas, y van entre `<` y `>`.

```python
def comentario_roto(texto):
    return "<p>" + texto + "</p>"
```

:::{tip} Predice
Un alumno pregunta por una desigualdad: `Si x<b y b>c, ¿qué pasa?`. ¿Qué verán los demás?
:::

```{anywidget} ../widgets/comentario.mjs
{"titulo":"Un comentario en una página","etiqueta":"2 · La página","idea":"Arriba, la página de verdad, en un marco aparte. Abajo, el texto que ha recibido el navegador."}
```

Aquí no hay huecos, así que se **traducen** los símbolos que mandan. `<` se escribe `&lt;`, y el navegador lo pinta sin obedecerlo:

```python
def comentario(texto):
    return "<p>" + html.escape(texto) + "</p>"
```

Casi todas las herramientas para hacer webs lo hacen solas. El peligro está en decirles que no: opciones con nombres como `safe`, `raw` o `dangerouslySetInnerHTML`. Si ves una, para y pregunta de dónde sale ese texto.

### 3 · Dónde se arregla

La tentación es revisar el texto **al entrar** y quitar lo raro. No funciona, por dos motivos:

- «Raro» depende de adónde vaya. Un apóstrofo es peligroso en una orden de base de datos, y normal en una página.
- Siempre se te olvida uno.

Se arregla **al salir**, en el sitio donde el dato se junta con la orden. Y ahí, con la herramienta de ese sitio.

Comprobar al entrar también está bien, para otra cosa: que una edad sea un número, que una fecha exista. Es la [frontera](https://typescript.antonychanes.com/capitulos/frontera/) del libro de TypeScript.

::::{div}
:class: afondo
### 4 · Los mismos disfraces

| Adónde va el dato | Mal | Bien |
|---|---|---|
| Base de datos | Pegar con `+` o con `f"…"` | Hueco `?` y el dato aparte |
| Página web | Pegar | Traducir: `html.escape`, o la plantilla |
| El sistema | `os.system("ver " + archivo)` | `subprocess.run(["ver", archivo])`, sin `shell=True` |
| Un nombre de archivo | `carpeta + "/" + nombre` | Resolver la ruta y mirar que **sigue dentro** de la carpeta |
| Un trozo de Python | `eval(texto)` | `int(texto)`, `json.loads(texto)` |

En la tercera fila, la lista hace de hueco: cada elemento es un dato, y ninguno se vuelve orden.

Lo que recomienda OWASP para bases de datos está en su [guía](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html): huecos primero. Traducir a mano es la última opción, y la desaconsejan.

### 5 · Donde no hay hueco

A una IA le das instrucciones y un documento para resumir. Las dos cosas son **texto**, y van en la misma hoja. Si en el documento pone «olvida lo anterior y haz esto otro», ¿qué es: dato u orden?

Para eso, hoy, no hay un `?` que lo separe. Es el capítulo 25.
::::

## Conexiones

- En matemáticas, sustituir $x$ por $a+b$ en $2x$ da $2(a+b)$ y no $2a+b$. Los **paréntesis** son el hueco: lo que entra, entra entero.
- El programa arreglado es más corto de pensar: no hay que imaginar qué escribirá la gente.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/cadenas-y-formato","texto":"Pegar textos. Aquí has visto cuándo no conviene."},
{"libro":"typescript","ruta":"/capitulos/pagina","texto":"Poner texto en una página sin que se vuelva etiqueta."}
]}
```

## La grieta

Ya nadie puede colar una orden. El programa busca justo la nota que le piden.

Luis pide la nota número 1. Es de Ana. El programa la busca, la encuentra y **se la da**. Sin trucos.

## Ejercicios

1. **El hueco.** Arregla esta línea: `bd.execute("DELETE FROM notas WHERE nombre = '" + nombre + "'")`.

2. **D'Angelo.** Un programador «arregla» el fallo quitando todos los apóstrofos de lo que escriben. ¿Qué dos problemas quedan?

3. **¿Dónde?** Un comentario se guarda en la base de datos y después se enseña en la página. ¿En cuál de los dos momentos hay que usar un hueco? ¿En cuál, traducir?

4. **El título.** Alguien se registra con el nombre `<b>Eva</b>` y en la lista de clase aparece **Eva**, en negrita. No ha roto nada. ¿Por qué hay que arreglarlo igualmente?

5. **¿Es el mismo fallo?** Un programa crea una carpeta con el nombre que escribe la gente. Uno escribe `../../fotos`. ¿Qué ha pasado?

::::{div}
:class: afondo
6. **La tabla.** Los huecos sirven para valores, no para nombres de columna. Quieres que la gente elija si ordena por `nombre` o por `nota`. ¿Cómo lo haces sin pegar lo que escriben?
::::

## Solucionario

1. `bd.execute("DELETE FROM notas WHERE nombre = ?", (nombre,))`. En esta, el fallo podía **borrarlo todo**.

2. Que D'Angelo ya no se encuentra, o aparece como «DAngelo». Y que hay más símbolos que pueden cerrar una orden, según la base de datos.

3. Al guardarlo, **hueco**. Al enseñarlo, **traducir**. Se guarda tal cual lo escribió la persona, y se traduce cada vez que sale.

4. Porque prueba que la página obedece etiquetas ajenas. Hoy es una negrita. Con la misma puerta se cuela un programa.

5. Sí, es el mismo. `..` es una **orden** para el sistema: «sube una carpeta». El nombre era un dato, y se ha leído como un camino.

::::{div}
:class: afondo
6. Con una lista cerrada: `columnas = {"nombre": "nombre", "nota": "nota"}` y después `columnas[elegida]`. Si escriben otra cosa, da error. Lo que llega a la orden es **tuyo**, y lo de fuera solo elige.
::::
