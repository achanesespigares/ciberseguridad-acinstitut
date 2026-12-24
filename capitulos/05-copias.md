---
title: "Copias que sobreviven"
subtitle: ¿Y si mañana no puedo abrir nada?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Las llaves de casa las tienes tú. Y seguramente hay otro juego en casa de tu hermana.

No lo guardas en tu cajón. Si te dejas las llaves dentro, el juego del cajón **también está dentro**.

## La pregunta

«Yo tengo todo en la nube, así que estoy tranquilo».

Borras una carpeta sin querer. La nube, que es muy obediente, la borra también. ¿Eso era una copia?

## La idea

| En casa | Con tus archivos |
|---|---|
| Un espejo: hace lo mismo que tú, a la vez | **Sincronizar** |
| Una foto: se queda como estaba ese día | **Hacer una copia** |
| El juego de llaves, en otra casa | Una copia **fuera** |

Una copia sirve si **no le pasa lo mismo que al original**.

## Construcción

### 1 · Un espejo no es una copia

Esta semana la hemos hecho con carpetas de verdad. El miércoles alguien borra el viaje, y no se da cuenta hasta el viernes.

:::{tip} Predice
El viernes, ¿dónde quedará el viaje?
:::

```{anywidget} ../widgets/dias.mjs
{"titulo":"De lunes a viernes","etiqueta":"1 · Espejo o foto","idea":"El espejo se pone igual que tu carpeta cada día. Las copias por días no se tocan. Sigue al **viaje**, en verde."}
```

Sincronizar sirve para tener lo mismo en el móvil y en el ordenador. Es comodísimo. Pero copia **también los errores**.

Muchas nubes guardan lo borrado durante unos días. Mira **cuántos son en la tuya**, y no cuentes con más.

### 2 · Cinco desastres

:::{tip} Predice
Empiezas con el ordenador y la nube. ¿Qué dos desastres no aguantas? ¿Qué **un solo** disco arreglaría los dos?
:::

```{anywidget} ../widgets/copias.mjs
{"titulo":"¿Qué queda después?","etiqueta":"2 · Los desastres","idea":"Pon y quita copias. ✓ queda, ✕ se pierde. «Al final» dice si recuperas tus archivos."}
```

La fila del secuestro es la que más sorprende. Un programa malicioso cifra todo lo que alcanza, y **alcanza lo que está conectado**: el disco enchufado y la carpeta de la nube. El único disco que se salva es el que estaba en un cajón.

### 3 · La regla del 3-2-1

Alguien pensó en esa tabla antes que nosotros, y la resumió en tres números:

- **3** copias de lo importante, contando la que usas.
- En **2** aparatos distintos.
- Con **1** fuera de casa.

Es la que [recomienda INCIBE](https://www.incibe.es/ciudadania/blog/una-copia-de-seguridad-tiempo-puede-evitar-un-desastre). Nosotros le añadimos una cosa: que al menos una esté **desenchufada**.

En una casa normal, eso es el ordenador, la nube y un disco que enchufas los domingos. Con esos tres aguantas los cinco desastres.

### 4 · Una copia que no has probado

Tienes la copia hecha. ¿Se abre?

Una copia que nunca has abierto no es una copia, es una esperanza. **Una vez cada pocos meses, recupera un archivo de verdad.** Uno cualquiera. Si se abre, duermes tranquilo. Si no, te has enterado a tiempo.

Tres cuidados más:

- **Que se haga sola.** La copia que depende de acordarse no se hace.
- **Si sale de casa, cifrada.** Un disco perdido en un taxi se lee como un libro. Windows y macOS saben cifrar discos.
- **La clave del cifrado, a salvo.** En el gestor, y no solo en el ordenador que estás copiando.

### 5 · Si ya ha pasado

Una nota pide dinero y tus archivos no se abren:

1. **Desconecta** el ordenador de la red. Quita el cable o apaga la wifi. No enchufes el disco de las copias.
2. **No pagues.** Es lo que [pide INCIBE](https://www.incibe.es/empresas/te-ayudamos/servicio-antiransomware): nada garantiza que te los devuelvan, y pagar anima a seguir.
3. **Pide ayuda:** el 017 en España. Para algunos casos hay programas que descifran gratis, en [No More Ransom](https://www.nomoreransom.org).
4. **Limpia antes de recuperar.** Si restauras la copia en un ordenador que sigue infectado, se cifra también.

::::{div}
:class: afondo
### 6 · Cuánto pierdes, y cuánto tardas

Son dos preguntas distintas, y las empresas las separan:

- Si copias los domingos y el desastre es un sábado, pierdes **seis días** de trabajo. Lo que estás dispuesto a perder se llama **RPO**.
- Bajar 500 GB de la nube a 100 megabits por segundo son unas **once horas**, si todo va bien. Lo que puedes estar parado se llama **RTO**.

Copiar cada día baja el primero. Tener un disco a mano baja el segundo.

### 7 · Por qué ayudan tanto

Supón que, en un año, un disco falla con probabilidad $p = 0{,}05$. Con dos discos que fallan **cada uno por su cuenta**, perder los dos tiene probabilidad $p^2 = 0{,}0025$. Con tres, $p^3 = 0{,}000125$: una vez cada ocho mil años.

Todo se apoya en «cada uno por su cuenta». Tres discos en el mismo cajón arden a la vez. El 3-2-1 no va de tener muchas copias, sino de que sean **independientes**.

El 5 % es un número redondo para la cuenta, no el de ninguna marca.
::::

## Conexiones

- Multiplicar probabilidades solo vale si los sucesos son **independientes**. La regla del 3-2-1 es una manera de conseguir que lo sean.
- Git guarda una copia de cada momento, no un espejo. Por eso se puede volver atrás.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"git","ruta":"/capitulos/commit","texto":"Una foto de tu carpeta cada vez que guardas."},
{"libro":"julia","ruta":"/capitulos/probabilidad","texto":"Sucesos independientes, a base de repetir."}
]}
```

## La grieta

Has recuperado la copia del martes. Los archivos se abren, y parece que está todo.

Parece. ¿Cómo sabes que nadie ha cambiado **ni una letra**?

## Ejercicios

1. **¿Copia o espejo?** a) Las fotos del móvil salen solas en la tableta. b) Cada noche se guarda una carpeta con la fecha. c) Mandas la tesis a tu correo cada viernes.

2. **El cajón.** Tienes el ordenador, un disco enchufado y otro disco, los dos en la misma mesa. ¿Qué desastre no aguantas?

3. **El domingo.** Enchufas el disco de las copias. Mientras copia, ¿qué riesgo hay? ¿Cómo lo bajas?

4. **Lo mínimo.** Solo quieres gastar en **un** disco, y tienes nube. ¿Dónde lo guardas para aguantar los cinco? Compruébalo en el dibujo.

5. **La prueba.** Escribe en el calendario un día para recuperar un archivo. ¿Cuál vas a probar? ¿Desde qué copia?

::::{div}
:class: afondo
6. **A la baja.** Con $p = 0{,}05$ y dos discos en el mismo cajón, que se pierden juntos con probabilidad $0{,}01$ al año por un robo o un incendio. ¿Qué pesa más, el robo o que fallen los dos a la vez?
::::

## Solucionario

1. a) Espejo. Si la borras en uno, se borra en el otro. b) Copia. c) Copia: cada correo es una foto de ese viernes. No es elegante, pero ha salvado muchas tesis.

2. El **robo o incendio**. Los tres están en la misma mesa. Y si el segundo disco tampoco se desenchufa, el secuestro también se los lleva todos.

3. Que haya algo malo en el ordenador justo entonces, y cifre también el disco. Se baja con dos discos que se turnan, uno cada domingo. Así siempre hay uno en el cajón.

4. Basta con que lo **desenchufes**: el secuestro y el borrado los aguanta el disco, y el robo lo aguanta la nube. Si además lo guardas en otra casa, aguantas los cinco incluso sin nube.

5. El que tú quieras. Lo importante es que lo abras de verdad, y desde la copia que menos miras.

::::{div}
:class: afondo
6. El robo, cuatro veces más. Que fallen los dos por su cuenta es $0{,}05^2 = 0{,}0025$. El robo es $0{,}01$. Por eso el segundo disco no va en el mismo cajón.
::::
