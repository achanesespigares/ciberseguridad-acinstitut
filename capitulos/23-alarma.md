---
title: "¿Fallo o falsa alarma?"
subtitle: ¿Le creo?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} ↻ Este capítulo caduca
Lo que tiene fecha está revisado el **24 de diciembre de 2026**.
:::

## Punto de partida

El detector de humo de la cocina pita con el humo… y con las tostadas.

Si pita cada mañana, un día alguien le quita la pila. Y ese detector, que no se había equivocado **nunca** con un incendio, deja de servir.

## La pregunta

Un revisor te da una lista de avisos. Si los crees todos, pierdes una semana. Si no crees ninguno, se te pasa el bueno.

¿Cómo se decide?

## La idea

Un aviso puede salir de cuatro maneras:

| | Hay un fallo | No lo hay |
|---|---|---|
| **Avisa** | Acierta | Falsa alarma |
| **Calla** | Se le escapa | Hace bien |

Todo el mundo se queja de la segunda casilla. La peligrosa es la **tercera**: es la única que no ves.

## Construcción

### 1 · Diez funciones

Hemos escrito diez funciones cortas de un instituto inventado. Cinco tienen un fallo y cinco no. Y se las hemos dado a `bandit`, un revisor automático.

:::{tip} Predice
De los cinco fallos, ¿cuántos encontrará? ¿Y cuántas falsas alarmas dará?
:::

```{anywidget} ../widgets/avisos.mjs
{"titulo":"Tú y el revisor","etiqueta":"1 · Los avisos","idea":"Lee cada función y decide. Después verás quién tenía razón."}
```

Acierta tres, se le escapan dos y da tres falsas alarmas. **Una moneda al aire**, si miras solo los avisos: tres de seis.

Fíjate en las que se le escapan: la 3 y la 4. Están bien escritas. Lo que está mal es lo que **deciden**.

Y mira la 6 y la 7. Es la misma línea, el mismo aviso y la respuesta contraria. Depende de **para qué** se usa.

### 2 · Cuarenta y cinco de golpe

curl es un programa que está en miles de millones de aparatos. En noviembre de 2026, un servicio con IA lo revisó y mandó un correo a su autor: 45 fallos de seguridad.

:::{tip} Predice
Los miraron uno a uno. ¿Cuántos eran de verdad fallos de seguridad?
:::

```{anywidget} ../widgets/cuarenta.mjs
{"titulo":"Un correo de noviembre","etiqueta":"2 · curl","idea":"Cada cuadro es un aviso. Primero, lo que ponía. Después, lo que decidieron los autores."}
```

Lo cuenta [su autor, Daniel Stenberg](https://daniel.haxx.se/blog/2026/11/18/curl-on-oss-scanner/). Su resumen es justo: buenos informes, muy largos, y demasiadas ganas de llamarlo **seguridad**.

El servicio es de Anthropic, la empresa que hace Claude. Lo decimos porque este libro se ha hecho con Claude.

### 3 · Cuatro preguntas

Para cada aviso, por este orden. En cuanto una sea «no», paras:

1. **¿Existe?** Abre la línea. A veces ni está.
2. **¿Llega?** ¿Puede alguien de fuera meter ahí su texto, o ese dato lo pones siempre tú?
3. **¿Pasa?** Pídele el ejemplo exacto y **pruébalo en tu ordenador**.
4. **¿Importa?** Si pasa, ¿qué se lleva quien lo haga?

La tercera es la que manda. Un fallo que nadie sabe provocar es una **sospecha**. Se apunta, y se sigue con el siguiente.

:::{tip} No le preguntes si está segura
«¿Estás segura?» no comprueba nada. Puede cambiar de opinión solo porque has dudado. Pide un ejemplo que puedas ejecutar tú.
:::

### 4 · Por qué hay tantas

Aquí hay una trampa de números, y es muy bonita.

Un revisor buenísimo caza **9 de cada 10** fallos. Y solo se equivoca con 1 de cada 10 funciones sanas. Lo pones a leer mil.

:::{tip} Predice
Si solo 1 de cada 100 funciones tiene un fallo, ¿qué parte de sus avisos será de verdad?
:::

```{anywidget} ../widgets/cedazo.mjs
{"titulo":"Mil funciones","etiqueta":"4 · El cedazo","idea":"Cada cuadro es una función. El revisor caza siempre 9 de cada 10 fallos. Cambia lo demás."}
```

Ocho de cada cien. No porque sea malo, sino porque **las sanas son muchísimas más**. Un poco de error sobre 990 es más que un gran acierto sobre 10.

Por eso conviene apuntarle a lo sospechoso y no a todo: donde entra texto de fuera, donde hay permisos, donde hay dinero. Ahí los fallos no son 1 de cada 100.

::::{div}
:class: afondo
### 5 · La cuenta

Si $p$ es la parte de funciones con fallo, $c$ la parte que caza y $f$ la de falsas alarmas entre las sanas, la probabilidad de que un aviso sea de verdad es

$$P(\text{fallo} \mid \text{aviso}) = \frac{c\,p}{c\,p + f\,(1-p)}.$$

Con $p = 0{,}01$, $c = 0{,}9$ y $f = 0{,}1$: $\dfrac{0{,}009}{0{,}009 + 0{,}099} \approx 0{,}083$.

Es el **teorema de Bayes**, el mismo que se usa con las pruebas médicas. Prueba a bajar $f$ de 0,1 a 0,02 y a subir $c$ de 0,9 a 1. ¿Cuál mejora más?
::::

## Conexiones

- En la tabla del apartado 4 están las dos preguntas que más se confunden: «si hay fallo, ¿avisa?» (90 %) y «si avisa, ¿hay fallo?» (8 %). Son **condicionadas al revés**.
- Un ejemplo que falla demuestra el fallo. Que tú no encuentres el ejemplo no demuestra que no lo haya.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"julia","ruta":"/capitulos/probabilidad","texto":"Simular miles de casos para no fiarse de la intuición."},
{"libro":"ia","ruta":"/capitulos/memorizar","texto":"Suena bien y sabe son dos cosas distintas."}
]}
```

## La grieta

Has probado el aviso y **pasa**. Es un fallo de verdad.

La IA, muy amable, te ofrece ya el arreglo. Lo copias, lo pegas y el truco deja de funcionar. ¿Está arreglado?

## Ejercicios

1. **Las cuatro casillas.** Una alarma de coche: di un ejemplo de cada casilla.

2. **La misma línea.** En las funciones 6 y 7, ¿qué tendría que saber el revisor para no equivocarse?

3. **¿En qué pregunta paras?** a) El aviso habla de la línea 210 y el archivo tiene 180. b) Un texto se pega en una orden, pero siempre es «nombre» o «nota». c) Pasa, y lo único que se ve es la hora del servidor.

4. **Al revés.** El aviso número 45 de curl proponía un arreglo que **creaba** el fallo. ¿Con cuál de las cuatro preguntas lo pillas?

5. **La pila.** Un equipo recibe 100 avisos al día y 3 son buenos. ¿Qué acabará pasando? ¿Qué cambiarías?

::::{div}
:class: afondo
6. **¿Qué mejora más?** Contesta con números la pregunta del apartado 5, con $p = 0{,}01$.
::::

## Solucionario

1. Pita y están robando: acierta. Pita por un camión: falsa alarma. No pita y se lo llevan: se le escapa. No pita y no pasa nada: hace bien.

2. Para qué es el azar. En un sorteo de equipos no importa que se adivine. En un código para recuperar la clave, es todo lo que importa.

3. a) En la primera: no existe. b) En la segunda: no llega. c) En la cuarta: pasa y casi no importa. Se arregla un día tranquilo.

4. Con la tercera. Al probar su ejemplo en el código **de ahora**, no pasa nada. Y al probarlo en el suyo, sí.

5. Que nadie los mirará, y los tres buenos se perderán con los otros. Se puede apuntar a menos sitios, apagar las reglas que nunca aciertan ahí, o pedir que cada aviso traiga su ejemplo.

::::{div}
:class: afondo
6. Bajar $f$ a 0,02: $\frac{0{,}009}{0{,}009 + 0{,}0198} \approx 0{,}31$. Subir $c$ a 1: $\frac{0{,}01}{0{,}01 + 0{,}099} \approx 0{,}09$. Equivocarse menos con las sanas mejora mucho más que cazarlos todos.
::::
