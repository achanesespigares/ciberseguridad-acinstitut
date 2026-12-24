---
title: "Las piezas de otros"
subtitle: ¿De quién me fío al instalar algo?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Haces una tarta. La harina la has comprado, y no has visto el molino. Los huevos vienen de una granja que no conoces.

No pasa nada: hay etiquetas, lotes y fechas. Si un lote sale malo, se sabe **cuál**, y se retira.

## La pregunta

Escribes `pip install` y un nombre, y en diez segundos tienes algo que habrías tardado meses en hacer.

¿Qué ha entrado en tu ordenador? ¿Quién lo ha escrito?

## La idea

| La duda | Con la harina | Con una pieza |
|---|---|---|
| ¿Es **la marca** que quería? | Leer la etiqueta | Leer el nombre, letra a letra |
| ¿Es **el lote** que probé? | Número de lote | Versión fijada |
| ¿Lo ha **tocado** alguien? | Precinto | Huella |
| ¿Ha salido **malo**? | Aviso de retirada | Una lista de fallos conocidos |

## Construcción

### 1 · Pides una

:::{tip} Predice
Vamos a instalar **una** pieza, `jupyterlab`. ¿Cuántas llegarán: 1, 10, 50 o más?
:::

```{anywidget} ../widgets/arbol.mjs
{"titulo":"Pido una","etiqueta":"1 · El árbol","idea":"Lo que instalaba el 24 de diciembre de 2026. Otro día saldrá algo distinto."}
```

No es malo. Es gente que ha resuelto un problema y lo comparte, y casi todo lo que usas está hecho así.

Pero hay que saberlo: **confías en todas, y no solo en la que has pedido**. Un programa instalado puede leer tus archivos igual que tú.

### 2 · Tres listas, tres días

Las piezas de un proyecto se apuntan en una lista. Hay tres maneras de hacerlo.

Hemos fabricado una pieza, `sumafacil`, y hemos probado las tres listas en tres días distintos: uno normal, uno en que alguien la ha cambiado y uno en que ha salido una versión nueva.

:::{tip} Predice
¿Cuál de las tres listas aguanta los tres días?
:::

```{anywidget} ../widgets/pieza.mjs
{"titulo":"Lo que llega","etiqueta":"2 · La lista","idea":"Cada casilla es una instalación de verdad, sin salir a internet."}
```

La huella se la pones a **todas**, a las que pides y a las que vienen detrás. A mano no se hace: hay herramientas que escriben la lista entera. A esa lista se la llama *lockfile*.

### 3 · Esperar tres días

En la primavera de 2026 alguien publicó versiones falsas de una pieza muy usada, LiteLLM. Se retiraron a las **dos horas y media**. En ese rato se habían descargado [más de 119.000 veces](https://blog.pypi.org/posts/2026-04-02-incident-report-litellm-telnyx-supply-chain-attack/).

Quien esperó un día no se enteró de nada.

Así que ahora las herramientas saben esperar. Le dices que no te dé nada publicado hace menos de tres días:

| Herramienta | Cómo |
|---|---|
| **pip**, desde la 26.1 | `pip config set global.uploaded-prior-to P3D` |
| **npm**, desde la 11.10 | `npm config set min-release-age=3` |

Tiene una excepción. Si sale una versión que **arregla** un fallo grave, esa no la esperes.

### 4 · El nombre, letra a letra

- **Se parece.** `reqeusts` por `requests`. Es lo de `bancoIuna` del [capítulo 4](04-mensaje.md), con piezas.
- **Se lo ha inventado una IA.** Te escribe `import` y un nombre que suena bien y no existe. Alguien puede haberlo registrado, esperando justo eso. **Antes de instalar una pieza que no conoces, búscala.** Mira quién la hace, desde cuándo y cuánta gente la usa.
- **La que no necesitas.** Para tres líneas de código, escribe las tres líneas.

### 5 · Y las que ya tienes

Una pieza que era buena hace un año puede tener hoy un fallo conocido. Hay programas que comparan tu lista con la de fallos:

| Lengua | Comando |
|---|---|
| Python | `pip-audit` |
| JavaScript | `npm audit` |

En GitHub lo hace solo **Dependabot**, y te propone el cambio. No aceptes a ciegas: mira que las pruebas pasen.

::::{div}
:class: afondo
### 6 · Lo que una huella no arregla

La huella dice que es **la misma** que probaste. No dice que sea buena. Si la primera ya venía mal, la fijas mal.

Para lo otro hacen falta más cosas: que alguien la mire, que se sepa **quién** la publicó y desde qué código, con una firma como la del [capítulo 10](10-firmar.md). PyPI y npm ya enseñan ese dato en muchas piezas.

### 7 · Las claves, fuera de la caja

Hay otra manera de que una pieza te haga daño: que lea **las claves** que tienes por ahí. Muchos de estos ataques buscan justo eso.

- No escribas claves en el código, ni en un archivo que se suba al repositorio. Git **no olvida**: aunque la borres, sigue en la historia.
- Si se te ha subido una, borrarla no basta. **Cámbiala**, y luego limpia.
- Dale a cada programa una clave que solo sirva para lo suyo, y que caduque.
::::

## Conexiones

- «Necesita» es una relación **transitiva**: si A necesita B, y B necesita C, A necesita C. La confianza va por el mismo camino, te guste o no.
- Con 89 piezas, aunque cada una sea de fiar con probabilidad $0{,}999$, que lo sean todas es $0{,}999^{89} \approx 0{,}91$. Los números pequeños, multiplicados, dejan de serlo.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/modulos","texto":"Qué hace import, por dentro."},
{"libro":"julia","ruta":"/capitulos/entornos-paquetes","texto":"Una lengua que escribe la lista completa ella sola."},
{"libro":"sage","ruta":"/capitulos/grafos","texto":"El árbol de piezas es un grafo."}
]}
```

## La grieta

Tu código está bien, los permisos están bien y las piezas están fijadas.

Un martes a las tres de la mañana, la base de datos **no contesta**. Ese caso no lo habías pensado. ¿Qué hace tu puerta?

## Ejercicios

1. **¿Qué arregla?** Di si lo arregla la versión fijada, la huella, esperar unos días o `pip-audit`: a) hoy ha salido una versión falsa; b) la pieza que usas hace un año tiene un fallo nuevo; c) alguien ha cambiado el archivo sin cambiar el número.

2. **La lista floja.** En un proyecto pone `sumafacil>=1.0`. ¿A cuál de las tres filas del dibujo se parece?

3. **El consejo.** Una IA te propone `pip install ordena-notas-facil`. ¿Qué haces antes?

4. **La clave subida.** Subes a GitHub un archivo con la clave de un servicio. Te das cuenta a los cinco minutos y lo borras. ¿Ya está?

5. **Tres líneas.** Una pieza pone la primera letra en mayúscula. ¿La instalas?

::::{div}
:class: afondo
6. **La cuenta.** Con la probabilidad $0{,}999$ de antes, ¿con cuántas piezas baja del 50 % la de que todas sean de fiar?
::::

## Solucionario

1. a) Esperar unos días, y también la versión fijada. b) `pip-audit`, y después actualizar. c) La huella.

2. A la primera. «Desde la 1.0» incluye la que salga mañana.

3. Buscarla: si existe, quién la hace, desde cuándo y cuánta gente la usa. Si es de ayer y no la conoce nadie, fuera. Y pensar si de verdad la necesitas.

4. No. Sigue en la **historia** del repositorio, y hay programas que miran GitHub sin parar buscando claves. Lo primero es **cambiarla** en el servicio.

5. No. `texto.capitalize()` ya viene con Python.

::::{div}
:class: afondo
6. $0{,}999^n = 0{,}5$, así que $n = \ln 0{,}5 / \ln 0{,}999 \approx 693$. En proyectos de JavaScript no es raro pasar de ahí. El $0{,}999$ es inventado: lo que importa es cómo baja.
::::
