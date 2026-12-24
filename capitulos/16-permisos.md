---
title: "Quién puede pedir esto"
subtitle: ¿Puede Luis leer la nota de Ana?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En un hotel, tu tarjeta abre la puerta de la calle. Has demostrado que **eres cliente**.

Subes, y pruebas la tarjeta en la habitación de al lado. Si se abre, el hotel tiene un problema. Comprobó que eras cliente, y se le olvidó comprobar **de qué habitación**.

## La pregunta

En la web del instituto, la nota de Luis está en `/nota/2`. Luis cambia el 2 por un 1 y pulsa Intro.

No hay ningún truco. Ha escrito un número. ¿Qué debería pasar?

## La idea

Son dos preguntas, y se confunden todo el rato:

| Pregunta | Se llama | En el hotel |
|---|---|---|
| ¿**Quién** eres? | Autenticación | Ser cliente |
| ¿**Puedes** hacer esto, con esto? | Autorización | Ser el de la 214 |

La primera se hace una vez, al entrar. La segunda hay que hacerla **cada vez**, para cada cosa.

OWASP publica los diez problemas más importantes de las webs. El [número uno](https://top10.owasp.org/2025/) es olvidarse de la segunda.

## Construcción

### 1 · Tres programas

```python
def nota_abierta(quien, n):
    return NOTAS[n]
```

```python
def nota_a_medias(quien, n):
    if quien not in PERSONAS:
        return "No has entrado"
    return NOTAS[n]
```

:::{tip} Predice
En el segundo programa, ¿cuántas casillas seguirán en rojo?
:::

```{anywidget} ../widgets/notas.mjs
{"titulo":"Cuatro personas y tres notas","etiqueta":"1 · Los permisos","idea":"Cada casilla es una petición, hecha de verdad al programa."}
```

El del medio es el peligroso. **Funciona cuando lo pruebas**: entras con tu usuario, pides tu nota y la ves. Para encontrar el fallo hay que pedir la de otro.

Este es el tercero:

```python
def nota(quien, n):
    if quien not in PERSONAS:
        return "No has entrado"
    papel, grupo = PERSONAS[quien]
    if n in NOTAS:
        de, su_grupo, _ = NOTAS[n]
        if quien == de or (papel == "profe" and grupo == su_grupo):
            return NOTAS[n]
    return "No existe"
```

Míralo por el final. Si ninguna regla dice que sí, sale «No existe». **Lo normal es que no**, y hay que ganarse el sí.

### 2 · Tres arreglos que no arreglan

- **Esconder el botón.** En la página de Luis no sale el enlace a la nota de Ana. Da igual: él escribe la dirección a mano. La página la ve el navegador de Luis, y ahí manda Luis.
- **Un número difícil.** `/nota/8f3a91c0` en vez de `/nota/1`. No se adivina, pero se reenvía, se queda en el historial y sale en una captura. Ayuda, y no basta.
- **Comprobarlo en la página.** Lo mismo que el botón. La única comprobación que vale es la que hace **tu servidor**.

:::{tip} Lo tienes en tus documentos
«Cualquiera con el enlace puede ver» es un número difícil. Mira en tu nube qué documentos tienes así, sobre todo si llevan nombres de alumnos o de clientes.
:::

### 3 · Cómo se prueba

No basta con comprobar que entra quien debe. Hay que comprobar que **no entra quien no debe**:

```python
assert nota("ana", 1) != "No existe"
assert nota("luis", 1) == "No existe"
assert nota("marta", 3) == "No existe"
assert nota(None, 1) == "No has entrado"
```

La primera línea la escribe todo el mundo. Las otras tres son las que encuentran el fallo.

Y haz la tabla del dibujo **antes** de programar: personas a un lado, cosas al otro, y en cada casilla sí o no. Si dudas en una, no la decidas tú. Pregunta a quien le toque.

::::{div}
:class: afondo
### 4 · ¿«No puedes» o «no existe»?

Contestar «no tienes permiso» le dice a Luis que la nota 1 **existe**. En unas notas no importa mucho. En «el expediente disciplinario de Ana», que exista ya es la noticia.

Por eso el programa contesta lo mismo en los dos casos. En la web son los códigos 403 y 404, y a veces conviene usar el segundo en lugar del primero.

### 5 · Que no dependa de acordarse

Si cada función tiene que acordarse de mirar, un día una no mira. Hay dos maneras mejores:

- **Pasar todo por una puerta.** Una sola función decide, y las demás no pueden buscar una nota sin ella.
- **Que la orden ya lleve el dueño.** `SELECT … WHERE id = ? AND de = ?`. Si no es suya, no sale. Algunas bases de datos lo hacen solas, fila a fila.
::::

## Conexiones

- Un permiso es una función de tres cosas: **quién, qué y con qué**. $p(\text{Luis}, \text{leer}, 1) = \text{no}$. El programa a medias solo miraba la primera.
- «Todos los que deben entrar, entran» y «todos los que entran, deben» son dos frases distintas. Hay que probar las dos.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"lean","ruta":"/capitulos/cuantificadores","texto":"«Para todo» y «existe»: con qué se demuestra y con qué se tumba."},
{"libro":"typescript","ruta":"/capitulos/uniones","texto":"Obligar a tratar el caso «no» antes de usar el resultado."}
]}
```

## La grieta

Has escrito cuarenta líneas, y las has mirado una por una.

Pero tu programa empieza con `import`. Detrás de esa palabra hay miles de líneas **que no has leído**, de gente que no conoces.

## Ejercicios

1. **¿Cuál de las dos?** a) Escribes tu clave. b) Una profe intenta cambiar una nota de otro grupo. c) Pones el dedo en el móvil.

2. **La factura.** Una tienda te manda la factura en `tienda.example/factura/20417`. Escribes `20418` y sale la de otra persona. ¿Qué haces?

3. **Una más.** Llega una directora, que puede ver todas las notas. ¿Qué línea cambias? ¿Qué prueba añades?

4. **El botón.** «En la página de alumnos no hay botón de borrar, así que no pueden borrar». ¿Qué le contestas?

5. **Tu tabla.** Piensa en un documento compartido de tu trabajo. Haz la tabla: quién, y si puede leer, escribir y compartir. ¿Hay algún sí que sobre?

::::{div}
:class: afondo
6. **Cambiar de papel.** La página manda al servidor `{"nombre": "Luis", "papel": "alumno"}` y el servidor lo guarda tal cual. ¿Cuál es el fallo?
::::

## Solucionario

1. a) Quién eres. b) Si puedes. c) Quién eres.

2. **Parar ahí.** No pruebes más números. Avisa a la tienda, con lo justo para que lo encuentren. Has visto un dato que no es tuyo: no lo guardes ni lo compartas. El capítulo 26 cuenta cómo avisar bien.

3. En la condición, `or papel == "directora"`. Y dos pruebas: que ella ve la 3, y que **los demás siguen sin verla**.

4. Que el botón no es la puerta. Cualquiera puede pedirle al servidor que borre, sin pasar por la página. Lo tiene que impedir el servidor.

5. Depende del tuyo. Casi siempre sobra alguien que ya no está en el equipo.

::::{div}
:class: afondo
6. Que Luis puede mandar `"papel": "profe"`. El servidor se fía de **lo que dice la página** sobre quién es. El papel tiene que salir de los datos del servidor, y nunca de lo que llega.
::::
