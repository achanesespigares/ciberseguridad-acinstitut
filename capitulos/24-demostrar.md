---
title: "Arreglar y demostrarlo"
subtitle: ¿Cómo sé que ya no pasa?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} ↻ Este capítulo caduca
Las herramientas cambian. El método de este capítulo, no tanto. Revisado el **24 de diciembre de 2026**.
:::

## Punto de partida

Gotea un grifo. Le das un golpe y deja de gotear.

¿Está arreglado? Para saberlo hay que hacer tres cosas: abrirlo y cerrarlo unas cuantas veces, ver que **sigue saliendo agua**, y mirar los otros grifos, que son del mismo año.

## La pregunta

La IA te da un arreglo de una línea. Lo pones, repites el truco y ya no funciona.

¿Qué has demostrado? Que **ese truco** ya no funciona. ¿Y los demás? ¿Y D'Angelo?

## La idea

| Paso | Qué demuestra |
|---|---|
| **1.** Una prueba que **falla** | Que el fallo existe, y que tu prueba lo ve |
| **2.** El arreglo | |
| **3.** La misma prueba, y ahora **pasa** | Que ya no pasa eso |
| **4.** Las de siempre siguen pasando | Que no has roto nada |
| **5.** Buscar a sus hermanos | Que no está en otro sitio |

El orden importa. Si escribes la prueba después del arreglo, nunca la has visto fallar. Y una prueba que no has visto fallar **quizá no mira nada**.

## Construcción

### 1 · Cuatro arreglos

Volvemos a la lista de notas del [capítulo 15](15-inyeccion.md). El fallo es que el nombre se pega dentro de la orden.

Hay tres arreglos que se le ocurren a cualquiera, y a una IA con prisa también.

:::{tip} Predice
Las cinco pruebas las pasa solo uno. ¿Cuál? ¿Quién se queda fuera en los otros?
:::

```{anywidget} ../widgets/parches.mjs
{"titulo":"El mismo fallo, cuatro arreglos","etiqueta":"1 · Las pruebas","idea":"Cada fila es una prueba, ejecutada de verdad con cada arreglo."}
```

Los dos del medio **paran el truco del libro**. Si solo pruebas el truco, los das por buenos. Los delatan Victoria y D'Angelo, dos personas normales.

### 2 · La prueba, primero

Una prueba es una frase que el ordenador puede comprobar:

```python
PRUEBAS = [("Ana sale", "Ana", ["Ana"]), ("Victoria sale", "Victoria", ["Victoria"]), ("D'Angelo sale", "D'Angelo", ["D'Angelo"]),
           ("El truco del capítulo 15 no saca a nadie", "' OR '1'='1", []), ("Un truco parecido, tampoco", "x' UNION SELECT nombre FROM notas --", [])]
```

Hay de dos clases, y hacen falta las dos:

- **Lo que tiene que pasar:** Ana, Victoria y D'Angelo salen.
- **Lo que no tiene que pasar:** los trucos no sacan a nadie.

Se quedan en el proyecto **para siempre**. Si dentro de un año alguien deshace el arreglo sin querer, salta la prueba.

### 3 · Pedírselo bien

Con una IA, el encargo del arreglo también se escribe:

```{anywidget} ../widgets/carta.mjs
{"titulo":"Arréglalo, y demuéstralo","etiqueta":"3 · El encargo","idea":"Pulsa cada trozo. Uno sobra.","inicio":"«Arréglalo» es un encargo de una palabra. Mira qué se le puede añadir.","fin":"Con esto, lo que te devuelve **se puede comprobar**. Y si no pasa las pruebas, lo sabréis los dos.",
"trozos":[
{"b":"El fallo","t":"En la función busca, lo que escribe la gente se pega dentro de la orden.","porque":"Un fallo cada vez. Si le das seis, te devolverá un cambio enorme que no hay quien revise."},
{"b":"Primero, la prueba","t":"Antes de tocar nada, escribe una prueba que falle por ese motivo. Ejecútala y enséñame que falla.","porque":"Así ves el fallo con tus ojos, y sabes que la prueba **mira donde toca**."},
{"b":"El arreglo, pequeño","t":"Después, arréglalo con el cambio más pequeño que puedas. No cambies nada más.","porque":"Lo pequeño se lee entero. Un cambio de cuarenta líneas se aprueba sin leer."},
{"b":"La causa, no el ejemplo","t":"No bloquees palabras ni símbolos. Arregla por qué se puede.","porque":"Es lo que separa «prohibir la palabra *or*» de «dejar un hueco»."},
{"b":"Que no se rompa nada","t":"Pasa todas las pruebas que ya había. Añade una con un nombre con apóstrofo.","porque":"El arreglo que deja fuera a D'Angelo no es un arreglo."},
{"b":"Los hermanos","t":"Busca en el resto del proyecto otros sitios donde pase lo mismo. No los arregles: dime cuáles son.","porque":"Quien lo escribió así una vez, lo escribió así más veces. Primero la lista, y después decides tú."},
{"b":"Si falla, cambia la prueba","mal":true,"t":"Si alguna prueba no pasa, ajústala para que pase.","porque":"**Fuera.** Es arreglar el termómetro. Mira siempre si en el cambio hay pruebas **borradas o ablandadas**: a veces lo hace sin que se lo pidas."}]}
```

### 4 · Leerlo tú

Antes de aceptar el cambio, mira cuatro cosas. Se tarda dos minutos:

1. **¿Qué archivos toca?** Si toca uno que no esperabas, pregunta.
2. **¿Ha cambiado alguna prueba?** Las nuevas, bien. Las viejas, ¿por qué?
3. **¿Ha añadido una pieza nueva?** Es el [capítulo 17](17-piezas.md): ¿existe? ¿quién la hace?
4. **¿Lo sabrías explicar?** Si no, pide que te lo explique. Si sigue sin quedar claro, no lo aceptes. **Quien firma eres tú.**

Con Git, todo esto se ve de un vistazo, y se puede deshacer.

::::{div}
:class: afondo
### 5 · Lo que demuestra una prueba

Cinco pruebas que pasan dicen que esos **cinco** textos van bien. Hay infinitos.

Entonces, ¿por qué nos fiamos del hueco? Porque hay un **motivo** que vale para todos: la orden se cierra antes de que llegue el texto. Las pruebas no lo demuestran. Vigilan que nadie lo quite.

Entre una cosa y otra hay un término medio: que el ordenador invente miles de textos raros y compruebe una regla general. Por ejemplo: «para **cualquier** texto, si no es un nombre de la lista, no sale nadie». Eso encuentra casos que a ti no se te ocurren.
::::

## Conexiones

- Un contraejemplo tumba una regla. Mil ejemplos a favor no la demuestran. Por eso el arreglo se apoya en un motivo, y las pruebas lo acompañan.
- Prohibir una palabra es definir lo malo **por lista**. Dejar un hueco es definir lo bueno **por construcción**. Las listas de lo malo nunca se acaban.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"typescript","ruta":"/capitulos/pruebas","texto":"Pruebas que se ejecutan solas con cada cambio."},
{"libro":"python","ruta":"/capitulos/probar-y-depurar","texto":"Escribir la primera prueba, paso a paso."},
{"libro":"git","ruta":"/capitulos/commit","texto":"Un cambio pequeño, con su porqué, y que se puede deshacer."}
]}
```

## La grieta

Ya la usas para revisar, y compruebas lo que dice.

Pero para revisar, la IA **lee**. Lee tu código, tus documentos, tus correos. ¿Y si uno de esos textos no es para ti, sino **para ella**?

## Ejercicios

1. **¿Qué falta?** «He puesto el arreglo, he probado el truco y ya no va. Lo subo». Di qué dos pasos se ha saltado.

2. **La prueba que no mira.** Alguien escribe una prueba y pasa a la primera, antes del arreglo. ¿Qué puede significar?

3. **¿Ejemplo o causa?** Di si cada arreglo tapa el ejemplo o quita la causa: a) limitar el nombre a 20 letras; b) esconder el botón de borrar a los alumnos; c) comprobar en el servidor de quién es la nota.

4. **Las tuyas.** Para el programa de notas del capítulo 16, escribe dos pruebas de lo que tiene que pasar y dos de lo que no.

5. **Cuarenta líneas.** El arreglo que te da cambia cuarenta líneas en seis archivos. ¿Qué haces?

## Solucionario

1. Ver si lo de siempre sigue funcionando, y buscar el mismo fallo en otros sitios. Y tampoco ha dejado la prueba escrita.

2. Que el fallo no existe, o que la prueba **no lo está mirando**. En los dos casos, para y averígualo antes de arreglar nada.

3. a) El ejemplo: hay trucos más cortos, y nombres más largos. b) El ejemplo, y ni eso: el botón no era la puerta. c) La causa.

4. Pasa: Ana ve la 1, y Marta ve la 2. No pasa: Luis no ve la 1, y Marta no ve la 3.

5. Pedir que lo parta. Primero, solo lo que quita la causa. Lo demás, si hace falta, otro día y con su propio motivo.
