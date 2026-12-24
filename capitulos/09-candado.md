---
title: "Un candado público"
subtitle: ¿Y si no podemos vernos para darnos la llave?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} Capítulo A fondo
Aquí hay cuentas. Si vas por la ruta base, lee hasta «La idea», quédate con eso y pasa al [capítulo 10](10-firmar.md).
:::

## Punto de partida

Blas compra cien candados iguales y los reparte **abiertos** por todo el barrio. La llave es una, y la tiene él.

Si quieres mandarle algo, lo metes en una caja, coges un candado suyo y haces *clic*. A partir de ahí, **ni tú** puedes abrirla. Solo Blas.

## La pregunta

En el [capítulo 8](08-llave.md) hacía falta que los dos tuvierais la misma llave, y no había manera de dársela.

¿Se puede hacer un candado así con números, que se cierre a la vista de todos y no se pueda abrir mirando?

## La idea

Hay cuentas fáciles de hacer y muy difíciles de deshacer. Mezclar dos botes de pintura es un momento. Separarlos, no.

| | Fácil | Difícil |
|---|---|---|
| **Acuerdo** | Elevar un número y quedarse con el resto | Saber a cuánto se elevó |
| **Candado** | Multiplicar dos primos | Saber qué dos primos eran |

Con cualquiera de las dos se consigue lo mismo: que dos personas que no se han visto nunca acaben con una llave que nadie más tiene.

Es lo que hace tu navegador cada vez que abres una web.

## Construcción

### 1 · Un número entre los dos

Ana y Blas hablan a gritos en una plaza. Quieren acabar con un número que **solo sepan ellos**.

Acuerdan en voz alta un primo $p$ y otro número $g$. Cada uno piensa un secreto y no lo dice. Hace $g$ elevado a su secreto, se queda con el resto al dividir entre $p$ y grita **ese** resto.

:::{tip} Predice
Toda la plaza oye $p$, $g$, $A$ y $B$. ¿Pueden llegar al número final? ¿Qué les falta?
:::

```{anywidget} ../widgets/acuerdo.mjs
{"titulo":"A gritos en la plaza","etiqueta":"1 · El acuerdo","idea":"Elige el primo y mueve los dos secretos. Después, deja probar a quien escucha."}
```

Los dos llegan al mismo sitio por caminos distintos:

$$B^a = (g^b)^a = g^{ab} = (g^a)^b = A^b$$

El que escucha tiene $g^a$ y $g^b$. Para llegar a $g^{ab}$ necesita uno de los dos exponentes, y sacarlo es ir probando.

Se llama acuerdo de **Diffie y Hellman**, y se publicó en 1976. El número final se usa como llave para el cifrado del capítulo 8.

### 2 · Un candado y una llave

La otra manera se parece más al candado de Blas. Es **RSA**, de 1977.

:::{tip} Predice
Blas publica dos números. Ana los usa para cerrar. ¿Podría Ana abrir lo que ella misma ha cerrado?
:::

```{anywidget} ../widgets/candado.mjs
{"titulo":"El candado de Blas","etiqueta":"2 · RSA","idea":"Elige sus dos primos y mueve el mensaje, que es un número."}
```

Para calcular la llave de abrir hacen falta **los dos primos**. Blas los tiene, porque los eligió él. Los demás solo ven el producto.

Con $187$ cualquiera los encuentra: $11 \times 17$. Todo el secreto está en que el número sea grande.

### 3 · Cuánto cuesta volver

Hemos multiplicado dos primos y después los hemos buscado probando divisores, uno a uno:

| Cifras del producto | Multiplicar | Encontrar los primos |
|---:|---:|---:|
| 5 | 0,02 µs | 0,002 ms |
| 8 | 0,02 µs | 0,05 ms |
| 10 | 0,02 µs | 0,8 ms |
| 12 | 0,02 µs | 14 ms |
| 15 | 0,02 µs | 0,2 s |
| 17 | 0,02 µs | 3,4 s |

Ir **no cuesta más**. Volver se multiplica por 15 o por 20 cada vez. Son tiempos de nuestra prueba, y un µs es una millonésima de segundo.

Hay métodos mucho mejores que probar divisores. Con ellos, y con muchísimos ordenadores, el [mayor número de esta clase](https://en.wikipedia.org/wiki/RSA_numbers) que se ha partido en público tiene **896 bits**, unas 270 cifras. Fue en septiembre de 2026. El récord llevaba parado en 829 desde 2020.

Los que se usan tienen **2.048 bits o más**. Van sobrados, pero mira cómo se mueve el récord: por eso el tamaño se revisa cada pocos años.

### 4 · Los dos juntos

El candado público es lento y solo sirve para cosas pequeñas. El del capítulo 8 es rapidísimo, pero hay que repartir la llave.

Así que se usan **los dos**: el público, un instante, para ponerse de acuerdo en una llave. Y con esa llave, el rápido, para todo lo demás.

### 5 · Los ordenadores cuánticos

Un ordenador cuántico **grande** desharía las dos cuentas de este capítulo. Hoy no existe ninguno que pueda. Pero alguien puede guardar hoy lo que pasa cerrado, y abrirlo dentro de veinte años.

Por eso ya se está cambiando. En agosto de 2024 el NIST publicó los primeros candados pensados para eso. Y en octubre de 2026 [puso fecha](https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf) a los de antes: desaconsejados después de 2030, y fuera de sus normas después de 2035. Aplicaciones como [Signal](https://signal.org/blog/spqr/) ya usan los dos a la vez.

Tú no tienes que hacer nada, salvo **actualizar**. Al cifrado del capítulo 8 y a las huellas les afecta mucho menos. Comprobado el 24 de diciembre de 2026.

## Conexiones

- Todo pasa en los **restos**: $g^a \bmod p$. Con números normales, para saber el exponente bastaría un logaritmo. Con los restos, los valores saltan sin orden y no hay por dónde agarrarlos.
- Que RSA devuelva el mensaje es un teorema, y se puede demostrar entero. Está en el libro de Lean.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"lean","ruta":"/capitulos/rsa","texto":"La demostración de que el candado siempre se abre."},
{"libro":"sage","ruta":"/capitulos/rsa","texto":"RSA con números grandes de verdad."},
{"libro":"lean","ruta":"/capitulos/congruencias","texto":"Las cuentas con restos, desde el principio."}
]}
```

## La grieta

Ana encuentra en internet un candado con una etiqueta: «Soy de Blas». Lo usa, y funciona.

Pero la etiqueta la ha escrito alguien. ¿Y si el candado **no es de Blas**?

## Ejercicios

1. **A mano.** Con $p = 23$ y $g = 5$, Ana piensa el 6 y Blas el 15. ¿Qué gritan? ¿Qué número comparten?

2. **El candado.** Blas elige 5 y 11. Su candado es 55 y 3, y su llave, 27. Ana manda el 9. ¿Qué pasa por la red? ¿Qué saca Blas?

3. **Abrir lo tuyo.** Ana cierra un mensaje con el candado de Blas y borra el original sin querer. ¿Puede recuperarlo?

4. **Una cifra más.** Mira la tabla. Si con 17 cifras se tarda 3,4 segundos y cada 5 cifras más multiplican por unas 300, ¿cuánto se tardaría con 27, por ese método?

5. **El del medio.** En la plaza, alguien se pone entre Ana y Blas. A Ana le dice que es Blas, y a Blas, que es Ana. ¿Se enteran?

6. **Letra a letra.** Alguien usa el candado de Blas para mandar un texto cerrando **cada letra** por separado. ¿Por qué es mala idea, aunque los primos sean enormes?

## Solucionario

1. Ana grita $5^6 \bmod 23 = 8$. Blas grita $5^{15} \bmod 23 = 19$. Comparten $19^6 \bmod 23 = 8^{15} \bmod 23 = 2$.

2. $9^3 = 729$, y el resto entre 55 es **14**. Blas hace $14^{27} \bmod 55$ y saca el **9**.

3. No. El candado solo sirve para cerrar. Tiene que pedírselo a Blas.

4. $3{,}4 \cdot 300 \cdot 300 \approx 306.000$ segundos: unos tres días y medio. Con métodos mejores es un momento, y por eso se usan 600 cifras y no 27.

5. No. Cada uno acuerda un número **con el del medio**, que lo abre, lo lee y lo vuelve a cerrar. El acuerdo protege de quien escucha, no de quien se hace pasar por otro. Eso lo arregla el capítulo 10.

6. Porque solo hay unas 27 letras. Cualquiera puede cerrar las 27 con el candado, que es público, y comparar. Es lo mismo que la lista del capítulo 7. Los sistemas de verdad mezclan siempre algo al azar.
