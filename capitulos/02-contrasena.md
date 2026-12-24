---
title: "Lo que aguanta una contraseña"
subtitle: ¿Cuánto tardarían en adivinarla?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Tienes una maleta con un candado de tres ruedas. Va del 000 al 999: mil combinaciones.

Alguien con paciencia prueba una por segundo. En diecisiete minutos, como mucho, la abre.

¿Y si has puesto tu cumpleaños? Entonces no empieza por el 000. **Empieza por ahí.**

## La pregunta

Al crear una cuenta, muchas webs te piden lo mismo: una mayúscula, un número y un símbolo.

Así que coges una palabra que te gusta y la disfrazas: `T0rt1ll42026!`. Tiene trece signos, y la web te la marca en verde.

¿De verdad aguanta?

## La idea

| Con el candado | Con una contraseña |
|---|---|
| Hay mil combinaciones | Hay muchísimas más, pero son un número |
| Se empieza por los cumpleaños | Se empieza por **las que usa la gente** |
| Aguanta hasta que llegan a la tuya | Igual: cuenta **en qué puesto de la cola está** |

Una contraseña no aguanta por parecer rara. Aguanta si hay **muchas que probar antes que la tuya**.

## Construcción

### 1 · La cola de quien adivina

Quien quiere adivinar claves no las prueba al azar. Las pone en fila, de la más probable a la menos:

1. **De lista:** contraseñas muy usadas y palabras del diccionario.
2. **Con retoques:** esas palabras con una mayúscula, un 0 en vez de la o, un año detrás y un signo al final.
3. **Todo lo demás:** todas las combinaciones, una por una.

Vamos a colocar cinco claves en esa fila.

:::{tip} Predice
Activa «Predicción». Antes de la cuarta y de la quinta te hará una pregunta.
:::

```{anywidget} ../widgets/cola.mjs
{"titulo":"¿En qué puesto está?","etiqueta":"1 · La cola","idea":"Cuanto más larga la barra, más hay que probar antes de llegar. Los colores del fondo son los tres tramos de la cola.",
"notas":["La cola está vacía. Pulsa «Paso» para colocar la primera.",
"`123456` es la primera de todas. Quien prueba, empieza por aquí.",
"`tortilla` es una palabra corriente. Está entre las 130.000 primeras, y eso para un ordenador no es nada.",
"Aquí está la disfrazada. Ha avanzado mucho, pero sigue en el tramo de los retoques: **ese disfraz lo lleva todo el mundo**, y también está en la cola.",
"Ocho signos **elegidos al azar**. No vienen de ninguna palabra, así que no hay atajo: hay que probarlo casi todo. Es más corta que la tortilla y va casi medio millón de veces más atrás.",
"Siete palabras corrientes, sin mayúsculas ni símbolos. Es la que más aguanta, **y es la única larga que puedes recordar**. Las ha elegido el azar, no una persona."],
"predice":{"4":{"pregunta":"¿Cuál estará más atrás en la cola?","opciones":["T0rt1ll42026!","x7$kQ2pm"],"bien":1},"5":{"pregunta":"Ahora, siete palabras corrientes elegidas al azar. ¿Estarán antes o después que `x7$kQ2pm`?","opciones":["Antes","Después"],"bien":1}}}
```

Mira bien el eje de abajo. No va de uno en uno: **de una marca grande a la siguiente hay un millón de veces más**. Si fuera una regla normal, las tres primeras barras no se verían.

:::{note} ¿Y dónde escribo la mía?
En ningún sitio. Aquí no hay casilla, y es a propósito. No escribas tu contraseña en una web que te dice si es buena: no sabes adónde va.
:::

### 2 · Depende de dónde prueben

El puesto en la cola no cambia. Lo que cambia es **lo deprisa que avanza la cola**.

:::{tip} Predice
Ya está puesto «Un año». Ve cambiando de puerta: ¿cuántas aguantarán en cada una?
:::

```{anywidget} ../widgets/cola.mjs
{"modo":"puertas","titulo":"La misma cola, tres puertas","etiqueta":"2 · Las puertas","idea":"Elige dónde prueba y cuánto tiempo tiene. Las tachadas han caído.",
"notas":["La web cuenta los fallos y cierra. Aquí le dejamos **cien intentos**. Solo cae la primera de la cola.",
"Han entrado en la web y se han llevado su lista de claves. Ahora prueban en casa, sin que nadie cuente los fallos. Esta web las guardaba con SHA-256, que está hecho para ir **deprisa**.",
"La misma lista robada, pero esta web las guardaba con scrypt, que está hecho para ir **despacio**. Cada intento cuesta dos millones de veces más."]}
```

Los ritmos los hemos medido en un ordenador, y hemos puesto **mil núcleos como el suyo**. Quien tenga más máquinas irá más deprisa, pero el orden de la cola no cambia.

Fíjate en `x7$kQ2pm`. En una puerta cae en unos días, y en la otra aguanta miles de años. Es la misma clave. Y tú **no puedes saber cómo la guarda cada web**.

Por eso conviene ir sobrado. Cómo se guardan bien es cosa del capítulo 7.

### 3 · Que elijan los dados

Las personas elegimos mal al azar. Pensamos en nombres, en fechas, en el equipo de siempre. Los dados no.

:::{tip} Predice
Cada palabra sale de una lista de 1.296. ¿Cuántas palabras harán falta para ganar a ocho signos al azar?
:::

```{anywidget} ../widgets/dados.mjs
{"titulo":"Una frase que nadie ha pensado","etiqueta":"3 · Los dados","idea":"Tira los dados y mira cómo crece la barra. Cada palabra nueva no suma: **multiplica**."}
```

La lista no es ningún secreto. Aunque sepan qué lista has usado y cuántas palabras llevas, tienen que probar todas las frases. **La fuerza está en el azar, no en el truco.**

Dos cuidados:

- **No cambies las palabras que no te gusten.** Si eliges tú, ya no es azar.
- Las de aquí son para practicar. Para una de verdad, usa dados de los de mesa o tu gestor de contraseñas.

### 4 · La misma llave en todas partes

Ya tienes una clave buenísima. La usas en cinco webs, y una de ellas guarda mal las claves.

:::{tip} Predice
Roban la del foro. En cada uno de los tres casos, ¿cuántas webs se abren?
:::

```{anywidget} ../widgets/fuga.mjs
{"titulo":"Roban una. ¿Cuántas se abren?","etiqueta":"4 · Repetir","idea":"Elige cómo reparte sus claves y avanza."}
```

Si ya la saben, la cola no sirve de nada: tu clave pasa **al primer puesto**. Repetir una clave buena es peor que tener varias normales.

### 5 · Qué hago yo mañana

| Haz esto | Por qué |
|---|---|
| Usa un **gestor de contraseñas** | Inventa una distinta para cada web y la recuerda por ti |
| Memoriza solo dos o tres frases de **siete palabras** | La del ordenador, la del gestor y la del correo |
| Empieza por **el correo** | Con él se recuperan todas las demás |
| Cámbiala **si hay un robo**, no cada mes | Cambiar por cambiar acaba en `Tortilla1`, `Tortilla2`… |
| Pon el **segundo cerrojo** | Es el capítulo 3 |

El navegador y el móvil ya traen un gestor. Usar ese es muchísimo mejor que no usar ninguno.

No es una manía nuestra. El NIST, el organismo de Estados Unidos que fija estas normas, [pide lo mismo](https://pages.nist.gov/800-63-4/sp800-63b/authenticators) a las webs: al menos **15 signos** si la clave es la única protección, nada de exigir símbolos y nada de caducidades. Comprobado el 24 de diciembre de 2026.

::::{div}
:class: afondo
### 6 · Contarlo en bits

Estos números son incómodos. Hay una medida mejor: **cuántas veces hay que doblar** para llegar. Cada vez es un **bit**.

| Clave al azar | Cuántas hay | Bits |
|---|---|---|
| Tres ruedas | $10^3$ | 10,0 |
| Ocho signos del teclado | $95^8$ | 52,6 |
| Quince letras minúsculas | $26^{15}$ | 70,5 |
| Siete palabras de nuestra lista | $1296^7$ | 72,4 |

Con $N$ claves igual de probables, son $\log_2 N$ bits. Un bit más dobla el trabajo de quien adivina. Una palabra más le añade 10,3 bits: lo multiplica por 1.296.

Y solo vale **si ha elegido el azar**. `T0rt1ll42026!` tiene trece signos. Si fueran al azar, serían 85 bits. Como sale de una palabra disfrazada, se queda en unos 33.

### 7 · Cómo hemos contado

La cola del apartado 1 es nuestra, y está hecha así:

- 30.000 contraseñas muy usadas, y después 100.000 palabras del español ordenadas por frecuencia.
- De cada palabra, 488.884 variantes: con o sin mayúscula inicial, con o sin números en vez de letras, hasta cuatro cifras detrás y un signo al final.
- Después, todas las combinaciones de los 95 signos del teclado, empezando por las cortas.

Las que salen del azar pueden caer pronto o tarde. Las hemos puesto **a mitad de camino**, que es lo que tocaría de media.

A la frase la hemos tratado peor que a ninguna. Suponemos que quien prueba sabe que son siete palabras, y que tiene nuestra lista.

Otra persona haría otra cola, y los puestos cambiarían un poco. El orden entre estas cinco, no.
::::

## Conexiones

- Tres ruedas son $10 \times 10 \times 10$. Ocho signos son $95$ multiplicado por sí mismo ocho veces. Es la misma cuenta: una **potencia**. Alargar la clave sube el exponente, y añadir símbolos solo sube la base.
- El eje de la cola es una **escala logarítmica**, como la de los terremotos.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"ia","ruta":"/capitulos/elegir","texto":"Adivinar lo más probable, contado desde el otro lado."},
{"libro":"julia","ruta":"/capitulos/probabilidad","texto":"Tirar dados miles de veces y contar."},
{"libro":"c","ruta":"/capitulos/hash","texto":"Qué es un hash, hecho a mano."}
]}
```

## La grieta

Tu frase tiene siete palabras, no la repites y nadie la adivinaría en miles de años.

Un día te llega un mensaje del banco, con su logo y sus colores. Te pide que entres. Y la escribes tú.

No la han adivinado: **se la has dado**. ¿Qué te protege entonces?

Dos cosas: una cerradura que [no se deje engañar](03-cerrojo.md), y saber [leer ese mensaje](04-mensaje.md).

## Ejercicios

1. **La maleta.** Un candado tiene cuatro ruedas, y alguien prueba una combinación por segundo. ¿Cuánto tarda, como mucho? ¿Y si sabe que es un día y un mes?

2. **¿Cuál aguanta más?** `Barcelona1992!` o `kw7mzq4t`, sabiendo que la segunda la ha elegido un gestor al azar.

3. **La web exigente.** Una web te obliga a poner entre 8 y 12 signos, con un símbolo, y a cambiar la clave cada mes. ¿Qué tres cosas hace mal?

4. **Lo primero.** Lees en las noticias que han robado las claves de una tienda en la que compras. Usabas la misma en el correo. ¿Qué cambias primero, y por qué?

5. **A dados.** ¿Cuántas palabras de nuestra lista hacen falta para ganar a **diez** signos al azar? Puedes usar la calculadora.

6. **El truco del amigo.** «Yo uso la primera letra de cada palabra de mi canción favorita. Eso no lo adivina nadie». ¿Qué le dices?

::::{div}
:class: afondo
7. **En bits.** ¿Cuántas letras minúsculas al azar aguantan lo mismo que siete palabras de la lista?
::::

## Solucionario

1. Son 10.000 combinaciones: 10.000 segundos, algo menos de tres horas. Si es una fecha, hay 366, y acaba en unos seis minutos. El candado es el mismo. Lo que ha cambiado es la cola.

2. `kw7mzq4t`, y por mucho. La otra es una palabra de lista con una mayúscula, un año y un signo: en nuestra cola está en el puesto 468 millones. La del gestor no tiene atajo. Aunque se sepa que solo lleva minúsculas y números, de media hay que probar 1,4 billones.

3. Pone un tope de 12, cuando lo que más ayuda es que sea larga. Exige un símbolo, y la gente lo resuelve con un `!` al final. Y obliga a cambiarla cada mes, que acaba en `Tortilla1`, `Tortilla2`.

4. El **correo**. Quien entra en tu correo puede pedir «he olvidado mi contraseña» en todas las demás webs. Después la tienda, y después cualquier otra donde la hayas repetido.

5. Siete. Con diez signos hay unos 60 trillones de claves. Con seis palabras hay 4,7 trillones de frases, y no llega. Con siete hay más de 6.000 trillones.

6. Que depende de cuánta gente conozca la canción. Las frases famosas también se ponen en la cola, y sus iniciales también. No es azar: es una elección suya, y otros pueden hacer la misma.

::::{div}
:class: afondo
7. Dieciséis. Cada letra da $\log_2 26 \approx 4{,}7$ bits. Siete palabras son 72,4 bits, y $72{,}4 / 4{,}7 \approx 15{,}4$. Con quince no se llega.
::::
