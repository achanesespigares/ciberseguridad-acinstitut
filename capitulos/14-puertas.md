---
title: "Las puertas de tu ordenador"
subtitle: ¿Quién está escuchando?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Capítulo A fondo
Hay comandos y direcciones. Si vas por la ruta base, quédate con «La idea» y con el apartado 4, «Qué hago».
:::

## Punto de partida

Un edificio con 65.535 puertas numeradas. Detrás de casi todas no hay nadie. En unas pocas hay alguien esperando a que llamen.

El cartero trae un paquete para la 443. Se lo da a quien esté detrás de esa puerta, y a nadie más.

## La pregunta

Tu ordenador es ese edificio. **¿Quién hay detrás de tus puertas?** ¿Los has puesto tú?

## La idea

La dirección dice a qué **ordenador** va un mensaje. La puerta dice a qué **programa**. En inglés, *port*.

| Quien llama se encuentra con… | Quiere decir |
|---|---|
| **Le abren** | Hay un programa que atiende |
| **«Aquí no hay nadie»** | La puerta existe, pero no hay programa |
| **Silencio** | Un cortafuegos ha tirado el mensaje sin contestar |

Una puerta abierta **no es un fallo**. Una web tiene que tener la suya. El fallo es tener una abierta sin saberlo, o que atienda a quien no debe.

## Construcción

### 1 · Llama tú, y que llame otro

Hemos puesto tres programas en un ordenador y hemos llamado a cuatro puertas: desde dentro, y a la dirección que usarían los demás de la red.

:::{tip} Predice
Lee qué hay detrás de cada una. ¿Cuáles se abrirán para ti? ¿Y para otro de tu red?
:::

```{anywidget} ../widgets/puertas.mjs
{"titulo":"Cuatro puertas","etiqueta":"1 · Las puertas","idea":"Elige quién llama. Las respuestas son de verdad."}
```

La diferencia entre la 8000 y la 8080 es **una línea** del programa: a quién escucha.

| Escucha en… | Le puede llamar |
|---|---|
| `127.0.0.1` | Solo este mismo ordenador |
| `0.0.0.0` | Cualquiera que llegue a él |

Si haces una web de prueba en tu portátil, tiene que ser la primera. Muchos programas ponen la segunda si no te fijas.

### 2 · Mira las tuyas

Esto te dice qué programas de **tu** ordenador están esperando a que llamen:

| Sistema | Comando |
|---|---|
| Windows (PowerShell) | `Get-NetTCPConnection -State Listen` |
| macOS | `lsof -iTCP -sTCP:LISTEN -n -P` |
| Linux | `ss -tlnp` |

Saldrán más de los que esperas, y casi todos serán del sistema. No cierres nada a ciegas. Busca los que escuchan en `0.0.0.0`, `*` o `::`, y pregúntate si sabes qué son.

:::{warning} Solo las tuyas
Estos comandos miran tu propio ordenador. Llamar a las puertas de una máquina que no es tuya, para ver cuáles se abren, es ir por la calle probando picaportes. No lo hagas sin permiso **por escrito**.
:::

### 3 · Lo que ya te protege

- **Tu router.** Desde internet solo se ve el router, y no tu ordenador. Si llega una llamada que nadie ha pedido, no sabe a quién dársela y la tira.
- **El cortafuegos** de tu sistema. Windows y macOS traen uno. En Windows viene encendido; en macOS, míralo.

El router te protege de fuera. El cortafuegos te protege también de los **de dentro**, y por eso importa en la wifi del hotel o del instituto. Cuando Windows pregunta si una red es **pública o privada**, pregunta esto: ¿te fías de los que están contigo? Si dudas, pública.

### 4 · Qué hago

1. **Actualiza.** Un programa con una puerta abierta y un fallo conocido es lo primero que buscan.
2. **Enciende el cortafuegos** y no lo quites «para que funcione» un juego o una impresora.
3. **Desinstala** lo que no uses. Un programa que no está no escucha.
4. **No abras puertas en el router** para verte el ordenador o las cámaras desde la calle. Usa una VPN hacia tu casa, o el servicio del fabricante, con segundo cerrojo.
5. **Cambia la clave** que traen de fábrica las cámaras, los discos de red y las impresoras.

### 5 · Por qué el cortafuegos se calla

Podría contestar «aquí no hay nadie». Callarse tiene una ventaja: quien llama tiene que **esperar** en cada puerta, y no sabe si hay un ordenador o no.

No hace el sistema más seguro por sí solo. Una puerta tapada y una cerrada son igual de imposibles de cruzar. Lo que de verdad protege es que **no haya nadie detrás**.

### 6 · Algunos números

| Puerta | Quién suele estar |
|---:|---|
| 443 | Una web con candado |
| 80 | Una web sin candado |
| 22 | SSH: manejar un ordenador a distancia, bien cerrado |
| 3389 | El escritorio remoto de Windows |
| 5900 | VNC: ver la pantalla a distancia |

Son **costumbres**, no leyes. Un programa puede ponerse en la que quiera. Cambiar la 22 por otra quita ruido, pero no es una cerradura.

## Conexiones

- Una conexión son cuatro números: tu dirección, tu puerta, la suya y su puerta. Con los cuatro, el ordenador sabe a qué pestaña del navegador darle cada respuesta.
- `127.0.0.1` es el ordenador hablando consigo mismo. No sale de casa: ni siquiera necesita red.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"typescript","ruta":"/capitulos/frontera","texto":"Lo que entra por una puerta, primero se comprueba."},
{"libro":"c","ruta":"/capitulos/arrays","texto":"65.535 es el mayor número que cabe en 16 bits. Qué pasa cuando te sales."}
]}
```

## La grieta

Has cerrado todo lo que sobra. Queda **una** puerta abierta, a propósito: la de tu web.

Por ella entra lo que cualquiera quiera escribir. ¿Y si lo que escribe no es un nombre, sino **una orden**?

Con eso empieza la parte IV, y hacen falta programas.

## Ejercicios

1. **¿Cuál es?** Llamas a una puerta y: a) contesta al momento que no hay nadie; b) pasan diez segundos y nada. ¿Qué hay en cada caso?

2. **La prueba.** Haces una web en tu portátil, en `0.0.0.0:8080`, y te vas a trabajar a una cafetería. ¿Quién puede verla? ¿Cómo lo arreglas?

3. **La cámara.** Para ver la cámara de casa desde el trabajo, un tutorial dice: «Abre la puerta 8080 en el router». ¿Qué has hecho?

4. **Pública o privada.** Te conectas a la wifi del instituto y Windows pregunta. ¿Qué eliges? ¿Y en casa?

5. **El truco.** «He cambiado el escritorio remoto de la 3389 a la 40123. Ya no me lo encuentran». ¿Está protegido?

6. **¿Por qué 65.535?** Una puerta se guarda en 16 bits. ¿Cuántas hay, contando la cero?

## Solucionario

1. a) La puerta está **cerrada**: no hay programa, y el ordenador lo dice. b) **Silencio**: hay un cortafuegos en medio, o no hay ordenador.

2. Cualquiera que esté en esa wifi, si el cortafuegos la deja pasar. Se arregla escuchando en `127.0.0.1`.

3. Has puesto tu cámara a la vista de **todo internet**. Hay programas que prueban sin parar todas las direcciones. Si la cámara tiene la clave de fábrica o un fallo, la verá cualquiera.

4. En el instituto, **pública**: no te fías de todos los que están ahí. En casa, privada, si quieres compartir la impresora.

5. No. Tardarán un poco más en encontrarlo, y nada más. Le hace falta una clave buena, segundo cerrojo y no estar abierto a internet.

6. $2^{16} = 65.536$. La 0 no se usa, y quedan 65.535.
