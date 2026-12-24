---
title: "El candado del navegador"
subtitle: ¿Qué promete, y qué no?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En el [capítulo 11](11-abrir.md) mandabas postales. Ahora las metes en un **sobre cerrado**.

El cartero ya no lee lo que pone dentro. Pero sigue viendo la dirección, el tamaño del sobre y el día que lo mandas.

Y otra cosa: un sobre cerrado no dice nada de **quién vive** en esa dirección.

## La pregunta

«Tiene el candado, así que es segura». Lo has oído mil veces.

¿Es verdad?

## La idea

El candado, la **s** de `https`, promete tres cosas. Y hay una que no promete, aunque lo parezca.

| | |
|---|---|
| ✓ Nadie del camino **lee** lo que pasa | Cifrar: capítulo 8 |
| ✓ Nadie del camino lo **cambia** | El sello: capítulo 8 |
| ✓ Hablas con **la dirección que pone arriba** | Firmar: capítulo 10 |
| ✕ Que esa dirección sea de **gente honrada** | Nada lo promete |

## Construcción

### 1 · Lo que se lee en el cable

La misma página, pedida dos veces. Hemos apuntado cada byte que pasó.

:::{tip} Predice
Con candado, ¿qué crees que se sigue leyendo? Elige: la web, la página, lo que buscas, tu pulsera, la respuesta.
:::

```{anywidget} ../widgets/cable.mjs
{"titulo":"Con s y sin s","etiqueta":"1 · El cable","idea":"Lo que ve quien está en medio. Los puntos son bytes que no son letras."}
```

La **s** tapa casi todo. Queda el nombre de la web, y se ve cuánto ocupa cada mensaje y a qué hora pasa. A veces eso ya dice mucho.

### 2 · ¿Y quién me dice que es la tienda?

Cerrar el sobre no sirve de nada si se lo das al impostor. Por eso la web tiene que enseñar un **papel**: un certificado.

Es la solución a la grieta del [capítulo 10](10-firmar.md). El papel dice «esta llave pública es de `tienda.example`», y lo firma alguien. Y a ese, otro. Hasta llegar a uno que **tu navegador ya conocía** el día que lo instalaste.

:::{tip} Predice
De estos seis casos, tu navegador solo abre uno. En los otros cinco, ¿cuál es un descuido y cuál huele mal?
:::

```{anywidget} ../widgets/cadena.mjs
{"titulo":"Enséñame los papeles","etiqueta":"2 · La cadena","idea":"Son certificados de verdad, hechos para el libro. En letra pequeña, lo que contestó el programa."}
```

### 3 · Lo que el candado no dice

Un ladrón registra `bancoluna-seguridad.example`. Es suya, así que puede pedir un certificado, y se lo dan: **es verdad** que esa dirección es suya. Tendrá su candado, igual que las demás.

El candado dice «estás hablando con `bancoluna-seguridad.example`, y nadie os oye». Es cierto. Hablas en privado **con el ladrón**.

Por eso lo del [capítulo 4](04-mensaje.md) sigue haciendo falta: primero lee la dirección. Después, el candado garantiza que es **esa**.

### 4 · Qué hacer cuando avisa

- **Dice que no es seguro y es un banco, una tienda o tu correo:** no sigas. Ni aunque tengas prisa.
- **Es la página de tu propio router o tu impresora:** es normal. No tienen quien les firme el papel.
- **Es una web pequeña y pone que ha caducado:** seguramente es un despiste. Vuelve otro día, y no escribas nada en ella.
- **Pasa en todas las webs a la vez:** mira la **fecha** de tu ordenador. Si está mal, todos los papeles parecen caducados.

Los navegadores se han puesto serios con esto. Desde [octubre de 2026](https://blog.google/security/chrome-now-warns-before-insecure-http-connections/), Chrome pregunta antes de abrir una web pública sin la **s**. Comprobado el 24 de diciembre de 2026.

::::{div}
:class: afondo
### 5 · El saludo, con todo lo de la parte II

En cuatro mensajes, la web y el navegador hacen esto:

| Qué | Con qué | Capítulo |
|---|---|---|
| Ponerse de acuerdo en una llave | Diffie y Hellman | 9 |
| Probar que la web es quien dice | Una firma y sus certificados | 10 |
| Comprobar que nadie ha tocado el saludo | Una huella con llave | 6 |
| Todo lo demás | AES, u otro parecido, con sello | 8 |

La versión que salió en nuestra prueba es **TLS 1.3**. Se tiran las llaves al acabar: quien guarde hoy los bytes y robe mañana la llave de la web, no podrá abrirlos.

El primer mensaje ocupa 1.521 bytes, y la mayor parte es un candado de los nuevos, de los pensados para los ordenadores cuánticos, junto a uno de los de siempre.

### 6 · Tapar también el nombre

El nombre va a la vista porque una misma máquina guarda muchas webs, y tiene que saber de cuál enseñar el papel **antes** de cerrar nada.

En marzo de 2026 se publicó la norma que lo tapa, [ECH](https://www.rfc-editor.org/info/rfc9849). Tiene que ponerla la web, y muchas aún no la tienen. Y sirve de poco si el listín se pregunta sin cerrar.

### 7 · Papeles que duran menos

Si roban la llave de una web, su certificado sigue valiendo hasta que caduca. Así que se están [acortando](https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/):

| Emitidos desde | Duran como mucho |
|---|---|
| Antes del 15 de marzo de 2026 | 398 días |
| 15 de marzo de 2026 | 200 días |
| 15 de marzo de 2027 | 100 días |
| 15 de marzo de 2029 | 47 días |

Si llevas una web, renovarlo a mano se ha acabado: que se renueve solo.
::::

## Conexiones

- La cadena es una **demostración**. La raíz es el axioma: no se prueba, se acepta. Cada firma es un paso. Si falla uno, no hay conclusión.
- «Si es mi banco, tiene candado» es verdad. **«Si tiene candado, es mi banco» no se sigue.** Es el mismo error del capítulo 4.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"lean","ruta":"/capitulos/implicacion","texto":"Por qué una flecha no se puede dar la vuelta."},
{"libro":"lean","ruta":"/capitulos/nucleo","texto":"En qué se confía cuando se confía en una demostración."}
]}
```

## La grieta

El sobre va cerrado. Pero lo echas en un buzón que ha puesto alguien: la wifi del aeropuerto, la del hotel, la de tu casa.

¿Qué sabe de ti el dueño del buzón? ¿Y si pones una VPN?

## Ejercicios

1. **¿Verdadero o falso?** a) Con `https`, mi operador no sabe qué web visito. b) Con `https`, mi operador no sabe qué producto miro. c) Una web falsa no puede tener candado.

2. **El aviso.** Entras en tu banco desde un hotel y el navegador dice que el papel lo firma un desconocido. Ayer, en casa, no pasaba. ¿Qué haces?

3. **El cable.** En el dibujo sin **s**, ¿qué dato permitiría entrar en la cuenta de Ana sin saber su clave?

4. **La fecha.** Cambias la pila de un ordenador viejo y se pone en el año 2001. Ninguna web funciona. ¿Qué motivo dará?

5. **La raíz.** Un programa te pide instalar «un certificado raíz» para poder usarlo. ¿Qué le estás dando?

::::{div}
:class: afondo
6. **El tamaño.** Una web de salud tiene una página para cada enfermedad, y todas ocupan distinto. Vas por `https`. ¿Qué podría averiguar alguien que mire el cable con paciencia?
::::

## Solucionario

1. a) Falso: el nombre se ve casi siempre. b) Verdadero: la página va cerrada. c) Falso, y es el más importante de los tres.

2. **Salir.** Puede que alguien de esa red esté en medio. Usa los datos del móvil. No es un descuido del banco, porque ayer funcionaba.

3. `sesion=ana-7731`, la pulsera.

4. Que el certificado **aún no vale**, o que ha caducado. Se arregla poniendo bien la fecha.

5. El poder de firmar el papel de **cualquier** web, y que tu navegador se lo crea. Podría ponerse en medio de todo lo que haces. En el ordenador del trabajo a veces lo pone la empresa, justo para eso. En el tuyo, no lo hagas.

::::{div}
:class: afondo
6. Visita él todas las páginas, apunta cuánto ocupa cada una y compara con lo que ve pasar. Puede acertar cuál has leído sin abrir ni un sobre. Para evitarlo, algunas webs rellenan los mensajes hasta que miden lo mismo.
::::
