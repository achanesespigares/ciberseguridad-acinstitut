---
title: "Wifi, router y VPN"
subtitle: ¿Es peligrosa la wifi del bar?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En un bar, hablas por teléfono con tu hermana. Los de la mesa de al lado oyen lo que dices. No han hecho nada raro: **el aire es de todos**.

La wifi también va por el aire.

## La pregunta

Unos dicen que en la wifi del bar te lo roban todo. Otros, que con el candado del navegador da igual. Y en cada vídeo te venden una VPN.

¿Quién tiene razón?

## La idea

| Pieza | Qué es | De qué te protege |
|---|---|---|
| La clave de la **wifi** | Cierra el trozo que va por el aire | De los vecinos |
| El **candado** de la web | Cierra desde tu navegador hasta la web | De todo el camino |
| Una **VPN** | Un túnel desde tu aparato hasta una empresa | De los primeros tramos |

Son tres cierres **distintos**, y ninguno hace el trabajo de los otros.

## Construcción

### 1 · Quién ve qué

Estás en un bar con wifi abierta, sin clave.

:::{tip} Predice
Empieza sin nada. Después pon solo el candado. ¿Cuántos «Sí» quitará? ¿Y la VPN, si ya tienes el candado?
:::

```{anywidget} ../widgets/vecinos.mjs
{"titulo":"El bar, tú y la web","etiqueta":"1 · Quién ve qué","idea":"Pulsa los dos botones y prueba las cuatro combinaciones."}
```

El candado hace casi todo el trabajo, y ya lo tienes puesto en casi todas las webs. **Una VPN no añade: cambia de manos.** El nombre de las webs deja de saberlo el del bar y pasa a saberlo la empresa de la VPN.

### 2 · Entonces, ¿la wifi del bar?

Hoy el peligro grande no es que te lean. Es que te **engañen**:

- Una red que se llama «WiFi Aeropuerto Gratis» y la ha puesto alguien con una mochila.
- Una página de bienvenida que te pide el correo **y su clave** para conectarte.
- Un aviso de que tu navegador está anticuado, con un botón para descargar algo.

:::{tip} Predice
Cinco situaciones. ¿Qué haces?
:::

```{anywidget} ../widgets/elige.mjs
{"titulo":"Fuera de casa","etiqueta":"2 · Qué haces","idea":"Elige lo que harías.",
"casos":[
{"texto":"En un hotel, la página para conectarte pide tu correo y «tu contraseña habitual».","opciones":["La pongo, que es un hotel serio","No la pongo"],"bien":1,"porque":"Nadie necesita tu clave para darte wifi. Si te piden un correo, vale con uno que no te importe. **Una clave, nunca.**"},
{"texto":"Estás en la wifi de una biblioteca y quieres leer el periódico, que tiene su candado.","opciones":["Adelante","Mejor espero a casa"],"bien":0,"porque":"Sin problema. Como mucho, sabrán qué periódico lees."},
{"texto":"Tienes que hacer una transferencia ahora mismo, y hay wifi en la estación.","opciones":["Con esa wifi","Con los datos del móvil"],"bien":1,"porque":"Con el candado irías bastante bien. Pero los datos no cuestan nada, y te quitas de en medio al dueño de la wifi. INCIBE también aconseja **no hacer gestiones del banco** en una wifi pública."},
{"texto":"En el tren, el navegador avisa: «La conexión no es privada», al entrar en tu correo.","opciones":["Pulso «Continuar»","Me salgo"],"bien":1,"porque":"Ese aviso es lo que te protege. Si lo saltas, el candado ya no vale para nada."},
{"texto":"Tu móvil se conecta solo a «CASA_INVITADOS», y tú estás en otra ciudad.","opciones":["Qué bien, ahorro datos","La olvido y quito la conexión automática"],"bien":1,"porque":"Tu móvil reconoce el **nombre**, y un nombre lo pone cualquiera. Borra las redes que ya no uses."}]}
```

INCIBE es más prudente que nosotros: en una wifi pública, [recomienda](https://www.incibe.es/ciudadania/wifi-publica) usar una VPN y no escribir contraseñas. Es un buen consejo si dudas. Si vas a hacerle caso en una sola cosa, que sea esta: **para lo importante, los datos del móvil**.

### 3 · El router de casa

Es la puerta de todo lo que tienes, y casi nadie lo ha tocado desde que lo pusieron. Media hora, una vez:

1. **Cambia la clave de administrador.** No es la de la wifi: es la de entrar en el propio router. Muchas veces viene en una pegatina.
2. **Actualízalo**, o comprueba que lo hace solo.
3. **Pon WPA3** en la wifi. Si algún aparato no puede, WPA2. Nunca WEP ni «abierta».
4. **Quita el WPS**, el botón de conectar sin clave, si no lo usas.
5. **Pon una red de invitados**, y mete ahí las visitas, la tele, la aspiradora y las bombillas.

Lo último es lo que menos se hace y más cunde. Una bombilla barata puede tener fallos que nadie va a arreglar. Si está en otra red, **desde ella no se llega a tu ordenador**.

INCIBE tiene una [guía con capturas](https://www.incibe.es/ciudadania/blog/wpa3-el-protocolo-de-seguridad-configurar-en-tu-router) para lo de WPA3. Los menús de cada router son distintos.

### 4 · ¿Me compro una VPN?

| Quiero… | ¿VPN? |
|---|---|
| Entrar en la red de mi trabajo desde casa | **Sí.** Para eso se inventaron, y te la da tu empresa |
| Que el dueño de la wifi o mi operador no sepan qué webs abro | Sí, si te fías **más** de la VPN que de ellos |
| Que no me engañen con un mensaje falso | No sirve |
| Que no me entren virus | No sirve |
| Ser anónimo | No. La web te sigue reconociendo por la pulsera y por tu cuenta |

Si eliges una, piensa de qué vive. **Una VPN gratis ve por dónde andas, y de algo tiene que comer.**

::::{div}
:class: afondo
### 5 · Por qué la clave de la wifi importa

Con WPA2 y una clave que sabe todo el mundo, alguien que esté dentro y te vea conectarte puede calcular tu llave. Y si graba el saludo, puede probar claves en su casa, sin límite: es la cola del [capítulo 2](02-contrasena.md). Por eso la de la wifi tiene que ser larga.

**WPA3** arregla las dos cosas. El saludo es un acuerdo como el del [capítulo 9](09-candado.md): verlo no sirve para probar claves en casa, y cada aparato acaba con una llave distinta.

### 6 · Dentro del túnel

Una VPN es una caja dentro de otra. Tu mensaje, que ya va cerrado para la web, se mete entero en otro mensaje, cerrado para la empresa de la VPN. Ella abre la caja de fuera y echa la de dentro al correo.

Por eso la web ve **la dirección de la VPN** y no la tuya. Y por eso, si la web no tiene candado, lo que sale de la VPN va abierto.
::::

## Conexiones

- Cada cierre cubre un **intervalo** del camino. Lo que importa es la unión: que no quede ningún tramo sin cubrir.
- La red de invitados parte el mapa en dos trozos sin flechas entre ellos. Es quitar flechas, como en el [capítulo 1](01-proteger.md).

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"sage","ruta":"/capitulos/grafos","texto":"Trozos de un grafo que no se tocan."},
{"libro":"lean","ruta":"/capitulos/conjuntos","texto":"Uniones, para decir «todo está cubierto» sin dudas."}
]}
```

## La grieta

Tu router está bien puesto. Pero dentro de casa, o en la wifi del instituto, tu ordenador está con otros.

¿Puede uno de ellos **llamar a tu puerta**? ¿Y hay alguien dentro que le abra?

## Ejercicios

1. **Los tres cierres.** Tu wifi de casa tiene una clave buena. Entras en una web **sin** candado. ¿Quién puede leer lo que escribes?

2. **La clave del bar.** Un bar pone WPA2 con la clave escrita en la pared. ¿Es mejor que una wifi abierta?

3. **El anuncio.** «Con nuestra VPN, tus contraseñas están a salvo de los hackers». ¿Qué hay de verdad?

4. **La aspiradora.** Tu aspiradora tiene cámara y se conecta a la wifi. ¿En qué red la pones? ¿Qué más harías?

5. **La clave de la pegatina.** Un vecino pasó una tarde en tu casa y vio la pegatina del router. ¿Qué dos claves tienes que cambiar?

::::{div}
:class: afondo
6. **Cerrar dos veces.** Con candado y VPN, tu mensaje va cerrado dos veces en el primer tramo. ¿Quién puede quitar cada capa?
::::

## Solucionario

1. Los vecinos, no. Tu operador y todos los que vengan después, sí. La clave de la wifi solo cierra **hasta el router**.

2. Algo mejor, pero poco. Quien entra en el bar tiene la misma clave que tú. Lo que te protege ahí es el candado de la web.

3. Casi nada. Si la web tiene candado, tus claves ya iban cerradas. Y si se las das a una web falsa, la VPN las lleva hasta ella, muy bien protegidas.

4. En la de invitados. Además, le cambias la clave que trae, la actualizas y miras si puedes apagar la cámara.

5. La de la **wifi** y la de **administrador** del router. Las dos suelen estar en la pegatina.

::::{div}
:class: afondo
6. La de fuera, la empresa de la VPN. La de dentro, solo la web. Por eso la VPN sabe a qué web vas, pero no qué haces en ella.
::::
