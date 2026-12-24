---
title: "Guardar claves sin saberlas"
subtitle: ¿Qué roban cuando roban una web?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

En la portería de un edificio hay un cuaderno con las claves de todos los vecinos. El portero la mira, la compara y te abre.

Funciona. Hasta que alguien **se lleva el cuaderno**.

## La pregunta

Una web tiene que saber si la clave que escribes es la tuya. ¿Puede saberlo **sin tenerla apuntada**?

## La idea

Sí. Guarda una huella, y cuando entras hace la huella de lo que escribes y compara.

Pero no vale cualquiera. Mira cómo ha ido mejorando:

| Qué guarda | Qué arregla | Qué queda mal |
|---|---|---|
| La clave **tal cual** | Nada | Quien se lo lleva, las lee |
| Su **huella** | Ya no se leen | Claves iguales, huellas iguales |
| Huella con **sal** | Cada una sale distinta | Se prueba muy deprisa |
| Con sal, y **lenta** | Probar cuesta mucho | Las claves malas siguen siendo malas |

## Construcción

### 1 · Se llevan el archivo

Seis personas inventadas, con sus claves inventadas. El ladrón tiene el archivo y una lista de 14.266 claves corrientes.

:::{tip} Predice
Ve de izquierda a derecha. En cada manera, antes de pulsar el botón rojo, di cuántas de las seis caerán.
:::

```{anywidget} ../widgets/fichero.mjs
{"titulo":"El archivo de las claves","etiqueta":"1 · El archivo","idea":"Elige cómo guarda la web las claves. Después, deja que el ladrón pruebe."}
```

Fíjate en qué cae siempre y qué no cae nunca. **Eva** tiene una frase de siete palabras, y **Félix**, una clave de su gestor. Ellos dos están a salvo con las tres últimas maneras.

Y en la primera no se salva nadie, por buena que sea su clave.

### 2 · La sal

La sal es un trozo al azar, distinto para cada persona. Se junta con la clave antes de hacer la huella.

**No es secreta.** Está ahí al lado, en el mismo archivo. No sirve para esconder, sino para que cada clave haya que atacarla **por separado**. Sin sal, el ladrón hace su lista una vez y le vale para todo el mundo, y para todas las webs.

### 3 · Lenta, a propósito

Casi siempre queremos que un programa vaya deprisa. Aquí, no.

Una huella corriente se hace en menos de una millonésima de segundo. La lenta tardó **un cuarto de segundo** en nuestra prueba. Tú entras una vez y no lo notas. El ladrón tiene que esperar en cada intento:

| Una lista de 10 millones, contra las seis | Tarda |
|---|---|
| Con huella rápida y sal | 15 segundos |
| Con la lenta | 179 días |

Las cuentas son con el mismo ordenador, uno solo. Un ladrón con muchos irá más deprisa en las dos, pero la diferencia sigue ahí. Además, la lenta gasta 128 MiB de memoria cada vez, y eso sale caro si quieres hacer miles a la vez.

### 4 · Cómo se nota desde fuera

Tú no ves cómo guarda una web tu clave. Pero hay pistas:

- Has pulsado «He olvidado mi clave» y **te la mandan escrita**. Mala señal: la saben. Lo correcto es un enlace para poner otra.
- **No te deja poner más de 12 letras.** Una huella mide siempre lo mismo, así que no hay motivo.
- Te la pide alguien por teléfono «para comprobarla». Nadie que la guarde bien puede comprobarla así.

Si ves una de estas, usa ahí una clave que no tengas en ningún otro sitio. Que ya era la idea.

::::{div}
:class: afondo
### 5 · Con nombre y apellidos

Si programas una web, **no escribas esto tú**. Usa una biblioteca, y una de estas funciones. Lo que [pide OWASP](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html), comprobado el 24 de diciembre de 2026:

| Función | Mínimo |
|---|---|
| **Argon2id**, la preferida | 19 MiB de memoria, 2 vueltas, 1 hilo |
| **scrypt**, si no hay Argon2id | $N = 2^{17}$, $r = 8$, $p = 1$: la del dibujo |
| **bcrypt**, en sistemas antiguos | coste 10 o más, y ojo, solo mira 72 bytes |

En Python, con lo que trae de serie:

```python
import hashlib, hmac, os

def guarda(clave):
    sal = os.urandom(16)
    return sal, hashlib.scrypt(clave.encode(), salt=sal, n=2**17, r=8, p=1, maxmem=2**28)

def es_ella(clave, sal, huella):
    otra = hashlib.scrypt(clave.encode(), salt=sal, n=2**17, r=8, p=1, maxmem=2**28)
    return hmac.compare_digest(otra, huella)
```

La última línea compara sin prisas: tarda lo mismo si falla la primera letra que si falla la última. Con un `==` normal, el tiempo podría dar una pista.

### 6 · La pimienta

Algunas webs añaden, además de la sal, un secreto que **no** está en el archivo. Se guarda en otro sitio. Lo llaman *pepper*, pimienta. Si solo se llevan el archivo, no pueden ni empezar a probar.
::::

## Conexiones

- Entrar es una pregunta de sí o no: ¿$h(x) = h(\text{clave})$? Se puede contestar **sin conocer** la clave.
- La lentitud es un factor: multiplica por un millón el tiempo de cada intento. Una frase con una palabra más multiplica por 1.296 el número de intentos. **Se suman las dos defensas**, y una es tuya.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"c","ruta":"/capitulos/rendimiento","texto":"Lo contrario: hacer que una cuenta vaya lo más deprisa posible."},
{"libro":"python","ruta":"/capitulos/diccionarios","texto":"La lista del ladrón sin sal es un diccionario: de huella a clave."}
]}
```

## La grieta

Una huella no tiene vuelta atrás, y por eso va bien para las claves. Pero un mensaje **sí** lo quieres volver a leer. Y tus fotos de la nube, también.

Hace falta otra cosa: cerrar, y poder abrir.

## Ejercicios

1. **El correo.** Pulsas «He olvidado mi clave» y te llega: «Su clave es *Verano2024*». ¿Qué sabes de esa web?

2. **La sal a la vista.** «Si la sal está al lado de la huella, el ladrón también la tiene. No sirve de nada». ¿Qué le contestas?

3. **La misma clave.** Ana y Carla usan `futbol`. Con sal, ¿se nota en el archivo? ¿Caen las dos?

4. **Eva.** La web de Eva guarda las claves tal cual y se las llevan. Su clave tenía siete palabras sorteadas. ¿De qué le ha servido? ¿Qué debería cambiar?

5. **Demasiado lenta.** Un programador pone una función que tarda 10 segundos. «Así es más segura». ¿Qué problema trae?

::::{div}
:class: afondo
6. **La cuenta.** Con la función lenta a 0,26 segundos por intento, ¿cuánto se tarda en probar las 14.266 claves de la lista contra **una** persona? ¿Y cuánto se tarda en probar todas las frases de 4 palabras de una lista de 1.296?
::::

## Solucionario

1. Que **la sabe**. Si guardara una huella, no podría escribírtela. Cambia esa clave en todos los sitios donde la uses.

2. Que no está para esconderse. Está para que la lista haya que rehacerla con cada persona, y para que dos claves iguales no se parezcan.

3. No se nota: las huellas son distintas. Pero caen las dos, porque `futbol` está en la lista. La sal no arregla una clave mala.

4. En esa web, de nada: se lee. Le ha servido en **las demás**, si no la repite. Tiene que cambiarla en esa, y ya está.

5. Que nadie quiere esperar 10 segundos para entrar. Y que es fácil tumbar la web: basta con intentar entrar muchas veces a la vez. OWASP aconseja que baje de un segundo.

::::{div}
:class: afondo
6. $14.266 \cdot 0{,}26 \approx 3.700$ segundos: una hora. Las frases son $1296^4 \approx 2{,}8 \cdot 10^{12}$, y a 0,26 segundos salen unos **23.000 años**. La función es la misma. Lo que cambia es la clave.
::::
