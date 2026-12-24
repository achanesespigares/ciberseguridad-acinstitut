---
title: "Una llave para dos"
subtitle: ¿Cómo escribo algo que solo lea quien quiero?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Un diario con candado. Lo cierras con una llavecita y lo abres con la misma.

Si tu hermana tiene una copia de la llave, puede leerlo. Si la llave la tiene cualquiera, el candado es de adorno.

## La pregunta

Quieres mandar una foto por un sitio donde puede mirar mucha gente. ¿Cómo la dejas de manera que todo el mundo la vea pasar y **nadie la vea**?

## La idea

| | Huella (capítulos 6 y 7) | Cifrado |
|---|---|---|
| ¿Tiene vuelta atrás? | No | **Sí, con la llave** |
| ¿Cuánto mide lo que sale? | Siempre lo mismo | Como el original |
| ¿Para qué? | Comprobar | Esconder y volver a leer |

En este capítulo, la llave de cerrar y la de abrir son **la misma**. Se llama cifrado **simétrico**, y es el que hace casi todo el trabajo: tus chats, tu disco, las webs.

## Construcción

### 1 · Sumar una llave

Un dibujo es una rejilla de cuadros. La llave es otra rejilla, sorteada a cara o cruz.

La regla es una sola: **donde la llave tiene negro, el cuadro cambia de color**.

:::{tip} Predice
Si vuelves a usar la misma regla con la misma llave, ¿qué sale? ¿Y si usas la misma llave para dos dibujos?
:::

```{anywidget} ../widgets/mezcla.mjs
{"titulo":"Cerrar y abrir","etiqueta":"1 · La llave","idea":"El + quiere decir: si son iguales, blanco; si son distintos, negro."}
```

Cambiar de color dos veces es no cambiar. Por eso la llave que cierra también abre.

El último botón es la trampa. **El cifrado era bueno; el uso, no.** Casi todos los candados digitales que se rompen, se rompen así.

### 2 · El mismo candado, bien y mal

Una llave tan larga como el mensaje no es práctica. En la vida real se usa **AES**: una llave corta, y con ella se fabrica una mezcla distinta para cada trozo.

AES es muy bueno. Pero hay que saber usarlo. Este dibujo lo hemos cifrado de verdad, con la misma llave y de tres maneras.

:::{tip} Predice
En las tres, el dibujo queda cerrado. ¿En cuál crees que se seguirá viendo algo? Y si alguien cambia un byte por el camino, ¿cuál te avisará?
:::

```{anywidget} ../widgets/bloques.mjs
{"titulo":"Tres maneras de usar AES","etiqueta":"2 · Bien y mal","idea":"Compara el cuadro del centro. Después, cambia un byte y mira el de la derecha."}
```

De aquí salen dos cosas que conviene separar:

- **Que no se lea** no quiere decir **que no se pueda tocar**.
- La manera buena hace las dos: esconde, y avisa.

### 3 · Dónde lo tienes ya

- **Chats.** En WhatsApp o Signal, el mensaje va cerrado desde tu móvil hasta el otro. La empresa lo ve pasar, pero no lo lee. Eso es «de extremo a extremo».
- **El disco del ordenador.** En Windows se llama BitLocker o «cifrado del dispositivo»; en macOS, FileVault. Mira si lo tienes puesto. Si te roban el portátil, es la diferencia entre perder un ordenador y perderlo todo.
- **Un archivo suelto.** Para mandar algo delicado, un archivo comprimido con contraseña, con cifrado AES. La contraseña, **por otro camino**: si va el archivo por correo, dísela por teléfono.

:::{warning} Lo que un chat cerrado no hace
Protege el viaje. No protege la pantalla del otro móvil, ni una captura, ni la copia de seguridad del chat si no está cifrada también. Y se sigue viendo **con quién** hablas y a qué hora.
:::

### 4 · La fuerza no está en el secreto del método

AES está publicado. Cualquiera puede leer cómo funciona, y muchísima gente ha intentado romperlo.

Eso es bueno. Un candado que solo es seguro mientras nadie sepa cómo está hecho dura lo que tarde en saberse. **Lo único secreto tiene que ser la llave.**

Si alguien te vende un cifrado «propio y secreto», no lo quieras.

::::{div}
:class: afondo
### 5 · Con nombre

| En el dibujo | Se llama | ¿Se usa? |
|---|---|---|
| Trozo a trozo | ECB | No |
| Con contador | CTR | Solo como pieza de otro |
| Con contador y sello | **GCM** | **Sí** |

Nuestro dibujo son 576 trozos de 16 bytes, y solo hay 38 distintos. Con ECB salen 38 trozos cifrados distintos, colocados igual que en el original. De ahí la silueta.

CTR y GCM necesitan un número que **no se repita nunca** con la misma llave, el *nonce*. Si se repite, vuelve a pasar lo del apartado 1: los dos mensajes se restan y la llave desaparece.

### 6 · Probar todas las llaves

Una llave de AES tiene 128 bits, como mínimo. Son $2^{128} \approx 3{,}4 \cdot 10^{38}$ llaves. A un billón por segundo, $10^{12}$, harían falta unos $10^{19}$ años. El universo tiene $1{,}4 \cdot 10^{10}$.

Por eso nadie prueba llaves. Se busca **dónde está apuntada**, o se convence a alguien de que la dé.
::::

## Conexiones

- Cambiar dos veces es quedarse igual: la suma del dibujo es su **propia inversa**. $(m + k) + k = m$, porque $k + k = 0$.
- Y la trampa es una resta: $(m_1 + k) + (m_2 + k) = m_1 + m_2$. La llave se va.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"c","ruta":"/capitulos/bits","texto":"La suma del dibujo, por dentro: se llama xor."},
{"libro":"julia","ruta":"/capitulos/matrices","texto":"Un dibujo es una matriz de números."}
]}
```

## La grieta

La misma llave cierra y abre, así que los dos tenéis que tenerla.

Pero acabas de conocer a esa persona, y todo lo que os digáis lo oye alguien. **¿Cómo le das la llave?**

## Ejercicios

1. **¿Huella o cifrado?** a) Una web guarda tu clave. b) Guardas en la nube las notas de tus alumnos. c) Compruebas que un archivo ha llegado entero.

2. **El correo.** Mandas un archivo cifrado por correo, y en el mismo correo pones la contraseña. ¿Qué has protegido?

3. **A mano.** La llave es `1 0 1 1` y el mensaje, `1 1 0 0`. Cierra (iguales, 0; distintos, 1). Después, abre lo que te ha salido.

4. **El portátil.** Te roban el portátil apagado. Tenía clave para entrar, pero el disco no estaba cifrado. ¿Pueden leer tus archivos?

5. **El invento.** «He hecho mi propio cifrado, y no le cuento a nadie cómo va. Así es imposible». ¿Qué falla?

::::{div}
:class: afondo
6. **La llave repetida.** Dos mensajes se han cerrado con la misma llave: `0 1 1 1` y `1 1 0 1`. Alguien sabe que el primero era `1 1 0 0`. Sin conocer la llave, ¿cuál era el segundo?
::::

## Solucionario

1. a) Huella, y de las lentas: la web no necesita leerla. b) Cifrado: las quieres volver a leer. c) Huella.

2. Casi nada. Quien lea el correo tiene las dos cosas. La contraseña va por otro camino.

3. Sale `0 1 1 1`. Al sumarle otra vez `1 0 1 1`, vuelve `1 1 0 0`.

4. Sí. Sacan el disco, lo ponen en otro ordenador y los leen. La clave de entrar es la puerta de la casa. Cifrar el disco es cerrar los cajones.

5. Que nadie lo ha revisado, y él no ve sus propios fallos. Y que en cuanto alguien tenga el programa, puede ver cómo va. Lo único secreto debería ser la llave.

::::{div}
:class: afondo
6. Se suman los dos cerrados: `0111 + 1101 = 1010`. Eso es $m_1 + m_2$. Como $m_1$ era `1100`, sale $m_2 =$ `1010 + 1100 = 0110`. Y la llave ni se ha tocado.
::::
