---
title: "Pedir una revisión"
subtitle: ¿Qué le enseño, y qué le pregunto?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} ↻ Este capítulo caduca
Las herramientas de IA cambian cada mes. Lo que tiene fecha está revisado el **24 de diciembre de 2026**.
:::

## Punto de partida

Llevas el coche al taller y dices: «Míramelo».

Te lo devuelven con las ruedas infladas. Tú querías que mirasen **un ruido al frenar**.

El mecánico no es malo. Es que «míramelo» no es un encargo.

## La pregunta

Tienes un programa y una IA que sabe leerlo. Lo pegas entero y escribes: «¿Es seguro?».

Te contestará algo. ¿Te servirá?

## La idea

| Lo que le das | Lo que puede encontrar |
|---|---|
| Solo el código | Lo que está mal **escrito** |
| El código y **para qué es** | También lo que está mal **pensado** |

En el [capítulo 16](16-permisos.md), Luis leía la nota de Ana. No había ninguna línea rara. Para ver ese fallo hay que saber que **las notas son privadas**, y eso no está en el código. Lo sabes tú.

## Construcción

### 1 · El encargo

:::{tip} Predice
Hay ocho trozos. Dos **no** tendrían que ir. ¿Cuáles crees que serán?
:::

```{anywidget} ../widgets/carta.mjs
{"titulo":"Lo que le escribo","etiqueta":"1 · El encargo","idea":"Pulsa cada trozo para ponerlo o quitarlo.","inicio":"Una hoja en blanco. ¿Por dónde empezarías?","fin":"**Ya es un encargo.** Dice qué es, quién lo usa, qué te preocupa y qué quieres que te devuelva. Y no lleva nada que no debas enseñar.",
"trozos":[
{"b":"Qué es","t":"Es un programa en Python para que los alumnos vean sus notas. Te pego el archivo entero.","porque":"Una frase basta. Y el archivo **entero**: un trozo suelto esconde lo que pasa antes y después."},
{"b":"Quién puede qué","t":"Cada alumno solo puede ver las suyas. Cada profe, las de su grupo. Nadie más.","porque":"La más importante, y la que casi nadie pone. Es la **regla** con la que comparar el código. Sin ella, no puede saber que Luis no debe ver la de Ana."},
{"b":"De qué no me fío","t":"El nombre y el número de la nota los escribe la gente. Lo demás lo ponemos nosotros.","porque":"Le dices por dónde entra lo de fuera. Es el capítulo 15 en una frase."},
{"b":"Qué me preocupa","t":"Me preocupa que alguien vea o cambie una nota que no es suya.","porque":"Ordena la búsqueda. Si no, te contará primero que falta un comentario."},
{"b":"Cómo lo quiero","t":"Para cada fallo dime la línea, qué tendría que escribir alguien para que pase y qué vería. Si no puedes dar un ejemplo, dilo.","porque":"Pides **algo que puedas comprobar**. Es lo que separa un fallo de una opinión, y es el capítulo que viene."},
{"b":"Que pueda decir que no","t":"Si no encuentras nada, dímelo. No hace falta que rellenes.","porque":"Si pides «cinco fallos», te dará cinco. Los haya o no."},
{"b":"La clave del servidor","mal":true,"t":"Y esta es la clave de la base de datos, por si quieres probar: **********","porque":"**Fuera.** Para leer un programa no hace falta ninguna clave. Si ya la has pegado alguna vez, cámbiala."},
{"b":"Las notas de verdad","mal":true,"t":"Te pego también la lista de 2.º A, con nombres y notas.","porque":"**Fuera.** Son datos de menores, y no son tuyos. Con tres nombres inventados encuentra lo mismo."}]}
```

### 2 · Lo que no se pega

:::{tip} Predice
De estos cuatro, ¿cuántos pegarías tal cual?
:::

```{anywidget} ../widgets/elige.mjs
{"titulo":"¿Lo pego?","etiqueta":"2 · Antes de pegar","idea":"Son casos inventados. Piensa de quién es cada cosa.",
"casos":[
{"texto":"Un programa tuyo, hecho en casa, con datos de prueba.","opciones":["Sí","No"],"bien":0,"porque":"Es tuyo y no lleva nada de nadie. Mira solo que no se haya colado una clave."},
{"texto":"El programa de la empresa donde trabajas, que nadie te ha dicho que puedas sacar.","opciones":["Sí, es para mejorarlo","Antes pregunto"],"bien":1,"porque":"No es tuyo. Muchas empresas y centros tienen una herramienta **permitida** y otras que no. La intención es buena, y el permiso hace falta igual."},
{"texto":"Un registro de errores, con correos y direcciones de alumnos.","opciones":["Sí, solo es un registro","Cambio los datos antes"],"bien":1,"porque":"Un registro está lleno de personas. Cambia los nombres y los correos por otros inventados. El error se ve igual."},
{"texto":"Un archivo de ajustes que pone CLAVE= y algo detrás.","opciones":["Borro lo de detrás y lo pego","Lo pego, y ya la cambiaré"],"bien":0,"porque":"Deja el nombre y quita el valor. «Ya la cambiaré» es lo que se dice de casi todas las que siguen puestas."}]}
```

### 3 · Por partes

Un programa largo, de una vez, se revisa por encima. Les pasa a las personas y les pasa a las máquinas.

- **Un tema cada vez.** Hoy, permisos. Mañana, lo que escribe la gente.
- **Una puerta cada vez.** Sigue un dato desde que entra hasta que se guarda.
- **Otra vez, desde cero.** Abre una conversación nueva y repite el encargo. Si solo encuentra lo mismo, buena señal. Si sale algo distinto, la primera no lo había visto todo.

Y pregunta también al revés: «Explícame qué comprueba esta función antes de contestar». Si la explicación **no cuadra** con lo que tú querías, ahí hay algo.

### 4 · Lo que se le escapa

En noviembre de 2026, un equipo midió cuántos fallos **ya conocidos** de una empresa volvían a encontrar tres modelos de IA. Según el modelo y la manera de pedirlo, [entre el 17 % y el 71 %](https://arxiv.org/pdf/2611.31606).

Es una sola empresa y son pocos casos, así que no te quedes con el número. Quédate con **lo que fallaban los tres**: la lógica del negocio. Es decir, *quién puede qué*. Lo que solo sabes tú.

::::{div}
:class: afondo
### 5 · Un revisor que no se cansa

Antes de la IA ya había programas que leen programas. Buscan **formas** conocidas: «aquí se pega un texto en una orden». Son rápidos, gratis y dicen siempre lo mismo.

| | Buscador de formas | IA |
|---|---|---|
| Dos veces lo mismo | Contesta igual | Puede cambiar |
| Entiende para qué sirve | No | Si se lo cuentas |
| Explica | Poco | Mucho, a veces de más |
| Cuándo | En cada cambio, solo | Cuando hay algo que pensar |

No compiten. El primero va puesto siempre, y la segunda, encima. En el capítulo que viene usaremos uno de los primeros, `bandit`, porque su respuesta se puede repetir en tu ordenador.
::::

## Conexiones

- Un encargo es un **enunciado**. Si faltan datos, el problema tiene muchas soluciones, y te darán una cualquiera.
- «Demuestra que es seguro» no se puede contestar leyendo por encima. «Busca un ejemplo en que falle», sí: basta con **uno**.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"ia","ruta":"/capitulos/elegir","texto":"Por qué a la misma pregunta contesta cosas distintas."},
{"libro":"lean","ruta":"/capitulos/cuantificadores","texto":"Un «para todo» se tumba con un solo ejemplo."}
]}
```

## La grieta

Has hecho un buen encargo. Te devuelve seis fallos, bien escritos, con su línea y su explicación.

Suenan todos igual de seguros. **¿Son verdad los seis?**

## Ejercicios

1. **Arregla el encargo.** «Mira si este código tiene bugs». Añade tres frases que lo mejoren. No hace falta saber programar.

2. **La regla.** Piensa en una aplicación que uses en tu centro. Escribe quién puede ver, cambiar y borrar qué. Tres líneas.

3. **Los datos.** Tienes que enseñar una hoja de notas para que te ayuden con una fórmula. ¿Qué haces con los nombres?

4. **Cinco fallos.** ¿Por qué es mala idea pedir «encuentra cinco fallos»?

5. **Lo que fallan todos.** ¿Por qué crees que una IA encuentra antes un texto mal pegado que un permiso que falta?

## Solucionario

1. Por ejemplo: «Es una web para apuntarse a excursiones. Solo el tutor puede ver los teléfonos. Me preocupa que una familia vea los datos de otra». Con eso ya sabe qué comparar.

2. Depende de la tuya. Si has dudado en alguna, no era una regla: era una costumbre.

3. Los cambio por Alumno 1, Alumno 2… La fórmula no necesita saber cómo se llaman.

4. Porque le has dicho cuántos hay. Si hay dos, rellenará con tres. Si hay nueve, parará en cinco.

5. El texto pegado **se ve** en la línea. El permiso que falta no está escrito en ningún sitio: es un hueco, y para ver un hueco hay que saber qué tendría que haber ahí.
