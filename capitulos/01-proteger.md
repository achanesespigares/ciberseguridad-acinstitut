---
title: "Qué proteges, y de quién"
subtitle: ¿Por dónde empiezo?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En casa tienes una puerta con cerradura, y el trastero, con un candado de nada. El jarrón de la entrada no lo guardas en ningún sitio.

Nadie te lo ha explicado. Has mirado **qué vale cada cosa y qué pasaría si falta**.

## La pregunta

En internet hacemos lo contrario. Ponemos la misma clave a todo, o nos agobiamos con todo por igual.

Tienes una tarde libre para arreglar tus cuentas. ¿Por cuál empiezas?

## La idea

A un dato le pueden pasar tres cosas malas:

| Qué pasa | Un ejemplo | Se llama |
|---|---|---|
| Alguien lo **lee** | Tus mensajes, en manos de otro | Confidencialidad |
| Alguien lo **cambia** | Un 4 que ahora es un 9 | Integridad |
| **No está** cuando hace falta | Las fotos de un móvil que se ha roto | Disponibilidad |

Proteger algo es decidir **cuál de las tres te preocupa**, y de quién.

## Construcción

### 1 · Cuál de las tres

No todo se protege igual. A la carta de un bar no le importa que la lean.

:::{tip} Predice
En cada caso, ¿cuál de las tres te quitaría el sueño?
:::

```{anywidget} ../widgets/elige.mjs
{"titulo":"¿Que lo lean, que lo cambien o que falte?","etiqueta":"1 · Las tres","idea":"Elige la que más daño haría en cada caso.",
"casos":[
{"texto":"Las fotos de cuando tus hijos eran pequeños.","opciones":["Que las lean","Que las cambien","Que falten"],"bien":2,"porque":"No hay otras. Si se pierden, se acabó. Lo que necesitan son **copias**: el capítulo 5."},
{"texto":"El horario de un instituto, colgado en su web.","opciones":["Que lo lean","Que lo cambien","Que falte"],"bien":1,"porque":"Está puesto para que lo lea todo el mundo. Lo malo sería que alguien cambiara la hora de un examen."},
{"texto":"El informe de tu médico.","opciones":["Que lo lean","Que lo cambien","Que falte"],"bien":0,"porque":"Lo primero que asusta es que lo lea quien no debe. Pero piénsalo: que alguien cambie una alergia también da miedo. **Hay cosas que necesitan dos.**"},
{"texto":"La web donde vendes entradas, el día del concierto.","opciones":["Que la lean","Que la cambien","Que falte"],"bien":2,"porque":"Si ese día no funciona, no vendes. Una web también se protege para que **siga en pie**."},
{"texto":"La clave de tu correo.","opciones":["Que la lean","Que la cambien","Que falte"],"bien":0,"porque":"Con ella se entra. Y detrás del correo van otras cosas, como verás ahora."}]}
```

### 2 · Unas cuentas abren otras

Aquí está la respuesta a la pregunta de la tarde libre. Tus cuentas no están sueltas: **unas sirven para abrir otras**.

Si olvidas la clave de una tienda, te mandan un enlace al correo. Así que quien tiene tu correo tiene la tienda.

:::{tip} Predice
Antes de pulsar: ¿qué cuenta crees que arrastra más? ¿Y cuál no arrastra ninguna?
:::

```{anywidget} ../widgets/mapa.mjs
{"titulo":"Si cae esta, ¿qué cae detrás?","etiqueta":"2 · El mapa","idea":"Pulsa una casilla. Las flechas van de lo que abre a lo que se abre."}
```

Prueba el correo con el segundo cerrojo y sin él. **Es el arreglo que más cunde de todo el libro**, y se hace en un rato.

Fíjate también en el móvil: el segundo cerrojo del correo no le afecta, porque la sesión ya está abierta. Lo que protege al móvil es **su bloqueo**.

El gestor arrastra casi todo. ¿Es mala idea tenerlo, entonces? No. Es una caja fuerte: merece tu mejor clave y su propio segundo cerrojo. Tener todas las claves iguales es tener la caja abierta.

### 3 · De quién

No hay que defenderse de todo el mundo. Casi siempre es una de estas personas:

| Quién | Qué busca | Qué lo para |
|---|---|---|
| Nadie en concreto: un programa que prueba claves robadas | Lo que caiga | Claves distintas y segundo cerrojo |
| Quien manda mil mensajes falsos | Que pique uno | Saber leerlos: capítulo 4 |
| Alguien que encuentra tu móvil | Venderlo, o mirar | El bloqueo |
| Alguien que te conoce | Leer lo tuyo | El bloqueo, y no compartir claves |
| La mala suerte: un golpe, un café, un despiste | Nada | Copias: capítulo 5 |

Mira la última fila. **No todo lo malo lo hace alguien.** Muchos datos se pierden sin que nadie quiera.

Lo que **no** sale en la tabla es un genio que va a por ti. Si eres periodista, llevas un cargo público o alguien te acosa, tu lista es otra. En ese caso, busca ayuda de verdad: el 017 es un buen principio.

### 4 · Tu plan, en cuatro preguntas

1. ¿Qué tengo que me dolería perder, o que otro lo viera?
2. ¿Quién podría quererlo?
3. ¿Qué abre lo demás?
4. ¿Qué me cuesta poco y tapa mucho?

La cuarta es la importante. Con esto, la tarde libre queda así:

| Orden | Qué | Cuánto se tarda |
|---|---|---|
| 1 | Bloqueo del móvil | Un minuto |
| 2 | Clave nueva y segundo cerrojo en el **correo** | Diez minutos |
| 3 | Un gestor, y segundo cerrojo en él | Media hora |
| 4 | Una copia de las fotos | La tarde, casi toda sin mirar |
| 5 | Las demás cuentas, según entres en ellas | Sin prisa |

Los tiempos son a ojo.

::::{div}
:class: afondo
### 5 · El mapa es un grafo

Las casillas son **nodos** y las flechas son **aristas** con dirección. «¿Qué cae detrás?» se contesta visitando los vecinos, después los vecinos de esos, y así hasta que no hay nuevos. Es un **recorrido en anchura**. Cada oleada que cuenta el dibujo es un nivel.

Poner un segundo cerrojo es **quitar flechas**. Conviene quitarlas donde salen muchas, y por eso el correo va antes que la tienda.

Las empresas hacen esto mismo con sus servidores. A la lista de preguntas del apartado 4 la llaman ***threat model***, «modelo de amenazas».
::::

## Conexiones

- «¿Qué me cuesta poco y tapa mucho?» es buscar el 20 % que resuelve el 80 %.
- Preguntar «¿y qué quiere decir que alguien tenga mi correo?» es sacar **consecuencias**, como en una demostración. Aquí las consecuencias son flechas.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"git","ruta":"/capitulos/rama","texto":"Otro dibujo de nombres y flechas."},
{"libro":"python","ruta":"/capitulos/diccionarios","texto":"Con un diccionario se guarda un mapa como este."}
]}
```

## La grieta

El correo ya es lo primero de la lista. Le vas a poner una clave nueva, de las buenas.

¿Y cómo se sabe si una clave es buena?

## Ejercicios

1. **Las tres.** Di cuál de las tres cosas malas ha pasado: a) una web enseña por error los teléfonos de sus clientes; b) la nube se cae y no puedes abrir un documento; c) alguien cambia el número de cuenta de una factura.

2. **Sin mirar el dibujo.** Si alguien entra en tu cuenta de una tienda, y ahí usas una clave que no repites, ¿qué más cae?

3. **La cuenta vieja.** Tienes un correo de hace diez años que ya no usas, pero es el de recuperación del que usas ahora. ¿Dónde lo pondrías en el mapa?

4. **Tu mapa.** Dibuja el tuyo en un papel: cinco cuentas y sus flechas. ¿De cuál salen más? No escribas ninguna clave.

5. **El vecino.** «Yo no tengo nada que esconder, no me hace falta nada de esto». ¿Qué le contestas, con las tres cosas de la tabla?

::::{div}
:class: afondo
6. **Quitar flechas.** En el dibujo, ¿cuántas cuentas caen con el gestor si pones el segundo cerrojo en el correo? ¿Por qué cae casi lo mismo?
::::

## Solucionario

1. a) Se han **leído**. b) **No está**. c) Se ha **cambiado**.

2. Ninguna. De la tienda no sale ninguna flecha, y la clave no sirve en otro sitio. Verán lo que hayas comprado y tus direcciones, que no es poco, pero no pasa de ahí.

3. **Por encima** del correo, con una flecha hacia él. Quien entre en el viejo puede recuperar la clave del nuevo. O le pones una clave buena y un segundo cerrojo, o dejas de usarlo como recuperación.

4. Depende del tuyo. Casi siempre salen más del correo, del gestor o del móvil. Si te ha salido una cuenta que no esperabas, ya sabes por cuál empezar.

5. Que esconder es solo la primera de las tres. También están que te cambien algo y que te falte. Aunque no tenga secretos, querrá que nadie toque sus facturas y que sus fotos sigan ahí.

::::{div}
:class: afondo
6. Cinco en vez de seis: el gestor y otras cuatro. El correo se salva, pero el gestor tiene flecha **directa** a las demás. Por eso el segundo cerrojo más importante es el del propio gestor.
::::
