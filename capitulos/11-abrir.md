---
title: "Qué pasa al abrir una web"
subtitle: ¿Por cuántas manos pasa?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Quieres mandar una postal a una tienda y solo sabes cómo se llama. Buscas la dirección en el listín, la escribes y la echas al buzón.

La recoge un cartero, pasa por una oficina, va en un camión, pasa por otra oficina. **Es una postal: cualquiera de ellos puede leerla.**

## La pregunta

Escribes `tienda.example` y en medio segundo tienes la página. Parece que tu ordenador hable con la tienda y ya está.

¿Con quién habla de verdad? ¿Por cuántas manos pasa lo que escribes?

## La idea

| En la calle | En la red | Se llama |
|---|---|---|
| El listín | Cambia un nombre por un número | **DNS** |
| La dirección | El número de cada máquina | **Dirección IP** |
| Las oficinas de correos | Máquinas que pasan el mensaje a la siguiente | **Routers** |
| La postal | Lo que pides y lo que te mandan | **HTTP** |

## Construcción

### 1 · Siete pasos

Lo hemos hecho de verdad, con un listín, una tienda y un navegador dentro del mismo ordenador. Los textos en color son los que pasaron.

:::{tip} Predice
¿A quién habla primero tu ordenador: a la tienda o a otro?
:::

```{anywidget} ../widgets/viaje.mjs
{"titulo":"De un nombre a una página","etiqueta":"1 · El viaje","idea":"Ve paso a paso. Fíjate en quién habla con quién."}
```

Quédate con dos cosas.

**Una página es un texto.** Tu navegador lo pide, lo recibe y lo dibuja. Con las fotos, las letras y los anuncios vuelve a empezar. Una portada corriente son muchas decenas de viajes, y no todos van a la misma casa.

**La cookie es una pulsera.** La web no se acuerda de ti entre un viaje y otro, así que te pone una pulsera y tú la enseñas cada vez. Quien te la copia entra **como tú**, sin saber tu clave.

### 2 · En trozos

Ninguna foto viaja entera. Se corta en trozos, y cada uno va por su cuenta.

:::{tip} Predice
Si uno de los trozos se pierde, ¿quién se da cuenta: el que manda, el que recibe o las máquinas del camino?
:::

```{anywidget} ../widgets/trozos.mjs
{"titulo":"Doce trozos, tres caminos","etiqueta":"2 · Los trozos","idea":"Pulsa «Paso» y mira cómo se completa la foto. Los caminos son inventados."}
```

Así aguanta la red. Si se estropea un camino, los trozos van por otro. Las máquinas de en medio no saben nada de tu foto: solo miran el número de la dirección y pasan el trozo a la siguiente.

Y por eso mismo **pasa por muchas manos**.

### 3 · Quién hay en el camino

Desde el sofá hasta la tienda, más o menos en este orden:

1. Tu **wifi**, y quien esté conectado a ella.
2. Tu **router**.
3. Tu **operador**, el que te cobra internet.
4. Otras redes, a veces de otro país.
5. La **tienda**, o la empresa que le guarda la web.

Y aparte, el **listín**. Suele ser el de tu operador, y sabe todos los nombres que has preguntado.

No hace falta que ninguno sea malo. Basta con que **pueda** mirar. ¿Y qué ve? Eso es el capítulo 12.

:::{tip} Mira el camino de verdad
En la ventana de comandos, `tracert` (Windows) o `traceroute` (macOS y Linux), un espacio y el nombre de una web tuya. Cada línea es una máquina. Donde salen asteriscos, hay una que prefiere no contestar.
:::

::::{div}
:class: afondo
### 4 · Los nombres de los protocolos

Cada tarea la hace una pieza distinta, y cada una se apoya en la de abajo:

| Pieza | Qué promete |
|---|---|
| **IP** | Intentar llevar un trozo a un número. Sin garantías |
| **TCP** | Que llegue todo y en orden. Es quien numera y vuelve a pedir |
| **TLS** | Que no se lea ni se cambie. Es el candado, y es opcional |
| **HTTP** | Pedir y dar páginas |

La web más moderna, HTTP/3, cambia TCP por **QUIC**, que junta en una pieza el orden y el candado.

### 5 · El listín también se puede falsear

La pregunta de nuestro listín fueron 32 bytes, y la respuesta, 48. Iban **sin cerrar y sin firmar**. Quien esté en medio podría contestar antes con otro número.

Hay dos arreglos, y hacen cosas distintas:

- **DNSSEC** firma la respuesta. Se sigue leyendo, pero no se puede cambiar sin que se note.
- **DNS sobre HTTPS** cierra la conversación con el listín. No la lee nadie en el camino, pero el dueño del listín sí.

Y aunque te den un número falso, queda otra defensa: la web tiene que probar quién es. Capítulo 12.
::::

## Conexiones

- La red es un **grafo**: máquinas y cables. Mandar algo es encontrar un camino, y si se quita una arista, otro.
- Numerar los trozos es lo que permite **ordenar** lo que llega desordenado y ver qué falta.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"sage","ruta":"/capitulos/grafos","texto":"Caminos en un grafo, para tocarlos."},
{"libro":"typescript","ruta":"/capitulos/esperar","texto":"Pedir algo a la red y seguir haciendo cosas mientras llega."}
]}
```

## La grieta

Todo lo que has visto pasar en el primer dibujo se podía leer: la página, lo que buscaba Ana y su pulsera.

Hay una letra que lo cambia: la **s** de `https`. ¿Qué tapa, exactamente? ¿Y qué no?

## Ejercicios

1. **El listín roto.** Un día no abre ninguna web, pero una videollamada que ya estaba en marcha sigue. ¿Qué puede haberse roto?

2. **Diez fotos.** Una página tiene un texto y diez fotos, todo en la misma web. ¿Cuántas veces pide algo tu navegador, como poco?

3. **La pulsera.** Usas el ordenador de un hotel para entrar en tu correo y te vas sin cerrar la sesión. No has guardado la clave. ¿Hay peligro?

4. **El desorden.** ¿Qué pasaría en el dibujo si los trozos no llevaran número?

5. **Quién lo sabe.** Buscas «síntomas de…» en una web, desde la wifi de tu trabajo. ¿Quién puede saber, como poco, a qué web has entrado?

::::{div}
:class: afondo
6. **300 segundos.** El listín dijo que la dirección valía 300 segundos. ¿Por qué no dice «para siempre»?
::::

## Solucionario

1. El **listín**. La videollamada ya sabe el número y no necesita preguntar. Es una avería muy corriente: parece que no hay internet, y lo que no hay es nombres.

2. Once: el texto y las diez fotos. Al listín le basta con preguntar una vez, porque recuerda la respuesta un rato.

3. Sí. El navegador sigue teniendo tu **pulsera**. Quien se siente después está dentro. Cierra siempre la sesión: eso hace que la pulsera deje de valer.

4. Que la foto llegaría con las piezas cambiadas de sitio, y nadie notaría que falta una.

5. El dueño de la wifi, es decir, tu empresa. También el operador y el listín. Qué has leído dentro depende de la **s** de `https`.

::::{div}
:class: afondo
6. Porque las webs se mudan. Si cambia de máquina, en cinco minutos todo el mundo pregunta otra vez y recibe el número nuevo. A cambio, hay que preguntar más a menudo.
::::
