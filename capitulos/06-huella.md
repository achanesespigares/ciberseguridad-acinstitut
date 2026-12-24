---
title: "La huella de un archivo"
subtitle: ¿Cómo sé que nadie lo ha tocado?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Dos personas tienen el mismo libro, de mil páginas. Quieren saber si son **iguales de verdad**, letra por letra, y solo pueden hablar por teléfono.

Leérselo entero es una locura. ¿Y si cada una hiciera una cuenta con todas las letras y se dijeran solo el resultado?

## La pregunta

En el [capítulo 5](05-copias.md) recuperaste la copia del martes. Parece que está todo.

¿Cómo sabes que nadie ha cambiado ni una letra, sin mirarlas una a una?

## La idea

A cada archivo se le puede sacar una **huella**: un número larguísimo que depende de todas sus letras.

| Una huella buena… | Quiere decir |
|---|---|
| Sale siempre **igual** | El mismo archivo da la misma, en cualquier ordenador |
| Es **corta** | Mide lo mismo para una frase que para una película |
| Cambia **entera** | Tocas una letra y sale otra que no se parece |
| No tiene **vuelta atrás** | Con la huella no se rehace el archivo |

En inglés se llama *hash*. La que se usa casi en todas partes es la **SHA-256**.

## Construcción

### 1 · Cambia una letra

La huella son 256 cuadros, blancos o negros. Debajo se escribe con letras y números, para que ocupe menos.

:::{tip} Predice
Vas a cambiar un 1 por un 9. De 256 cuadros, ¿cuántos cambiarán?
:::

```{anywidget} ../widgets/huella.mjs
{"titulo":"Un cambio pequeño","etiqueta":"1 · La huella","idea":"Prueba los botones, o escribe tú. Lo que escribas no sale de esta página, pero no pongas una clave.",
"a":"Pagar 100 euros a Blas.","casos":[["Un 1 por un 9","Pagar 900 euros a Blas."],["Quitar el punto","Pagar 100 euros a Blas"],["No tocar nada","Pagar 100 euros a Blas."],["Un texto largo","En un lugar de la Mancha, de cuyo nombre no quiero acordarme, no ha mucho tiempo que vivía un hidalgo de los de lanza en astillero, adarga antigua, rocín flaco y galgo corredor."]]}
```

No importa si el cambio es grande o pequeño: se mueve **más o menos la mitad**. Mirando dos huellas no se sabe si los textos se parecían.

Y el texto largo tiene una huella igual de larga que el corto.

### 2 · Para qué sirve

- **Comprobar una descarga.** Muchas webs ponen la huella al lado del programa. La sacas en tu ordenador y comparas.
- **Comprobar una copia.** Guardas las huellas de tus archivos, y dentro de un año las vuelves a sacar.
- **Encontrar repetidos.** Dos fotos con la misma huella son la misma foto, aunque se llamen distinto.

Tu ordenador ya sabe hacerlo. Se escribe en la ventana negra de los comandos:

| Sistema | Comando |
|---|---|
| Windows (PowerShell) | `Get-FileHash foto.jpg` |
| macOS | `shasum -a 256 foto.jpg` |
| Linux | `sha256sum foto.jpg` |

### 3 · ¿No se repiten?

Hay más archivos posibles que huellas. Así que **tiene que haber** dos archivos distintos con la misma.

¿Cuánto hay que buscar para encontrarlos? Vamos a recortar la huella y a mirar solo las primeras letras.

:::{tip} Predice
Con 3 letras hay 4.096 huellas posibles. ¿Cuántos archivos harán falta para que dos coincidan? ¿Unos 4.000? ¿La mitad?
:::

```{anywidget} ../widgets/choque.mjs
{"titulo":"Hasta que dos coincidan","etiqueta":"2 · Repetidas","idea":"Cada caja es la huella recortada de un archivo. La tabla dice lo que suele tardar, repetido 200 veces."}
```

Muchos menos de los que parece. Es lo mismo que pasa con los cumpleaños: en una clase de 23 personas, lo más normal es que dos coincidan, y el año tiene 365 días.

Con la huella **entera** harían falta tantos archivos que nadie ha encontrado nunca dos con la misma SHA-256. Se escribe con 64 letras. En la tabla, con 7, ya van miles.

### 4 · Una huella vieja

Las huellas también envejecen. La **MD5** y la **SHA-1** eran las de antes. De las dos se han fabricado archivos distintos con la misma huella.

Para saber si una descarga se ha cortado a medias, aún valen. Para saber si **alguien** la ha cambiado, no. Busca SHA-256.

::::{div}
:class: afondo
### 5 · La cuenta de los cumpleaños

Con $N$ huellas posibles, la probabilidad de que $k$ archivos sean todos distintos es, más o menos, $e^{-k^2/2N}$. Baja del 50 % cuando

$$k \approx 1{,}18\,\sqrt{N}$$

Con $N = 4096$ salen 75. En nuestra prueba, la mediana fue 82.

Con la huella entera, $N = 2^{256}$ y $k \approx 4 \cdot 10^{38}$. Por eso se dice que SHA-256 da **128 bits** contra los choques: la mitad de los que tiene.

### 6 · Buscar uno, o buscar dos

Son dos problemas distintos. Encontrar **dos cualesquiera** que coincidan cuesta $\sqrt{N}$. Encontrar uno que coincida con **el tuyo** cuesta $N$, que es el cuadrado.

A la MD5 y a la SHA-1 se les ha roto lo primero, y lo segundo aún no. Para una firma, que verás en el capítulo 10, basta con lo primero para hacer trampas.
::::

## Conexiones

- La huella es una **función** de infinitos archivos a un número finito de huellas. No puede ser inyectiva. Lo que se pide es que nadie sepa encontrar dos que coincidan.
- Que baste con la raíz cuadrada sale de contar **parejas**: con $k$ archivos hay $k(k-1)/2$.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"c","ruta":"/capitulos/hash","texto":"Una huella corta, para buscar deprisa. Ahí sí hay choques."},
{"libro":"git","ruta":"/capitulos/commit","texto":"El nombre de cada commit es una huella."},
{"libro":"lean","ruta":"/capitulos/inyectivas","texto":"Qué quiere decir, exactamente, que no se repita."}
]}
```

## La grieta

Una web tiene un archivo con las claves de todos. Alguien propone: «No guardemos las claves. Guardemos **sus huellas**, que no tienen vuelta atrás».

Suena perfecto. ¿Lo es?

## Ejercicios

1. **Dos fotos.** Dos fotos se ven idénticas, pero sus huellas son distintas. ¿Alguna está mal?

2. **¿Cuánto mide?** La huella de un mensaje de tres palabras y la de una película de dos horas. ¿Cuál es más larga?

3. **La web cambiada.** Descargas un programa y compruebas su huella con la que pone en la misma web. Coincide. Alguien ha entrado en esa web. ¿De qué te ha servido?

4. **La clase.** ¿Por qué con 23 personas ya es normal que dos cumplan el mismo día? Cuenta las parejas.

5. **Hazlo.** Saca la huella de un archivo tuyo, cámbiale el nombre y vuelve a sacarla. ¿Qué esperas?

::::{div}
:class: afondo
6. **Recortar.** Un sistema guarda solo las 8 primeras letras de la huella, 32 bits. ¿Con cuántos archivos es ya normal que dos choquen?
::::

## Solucionario

1. No tiene por qué. Basta con que una lleve otra fecha guardada dentro, o que se haya vuelto a comprimir. La huella mira **el archivo**, no lo que tú ves.

2. Miden lo mismo: 256 cuadros, o 64 letras.

3. De nada, contra esa persona. Quien puede cambiar el programa puede cambiar también la huella de al lado. Sirve si la huella te llega **por otro camino**. Y la solución buena es la firma: capítulo 10.

4. $23 \cdot 22 / 2 = 253$ parejas. Cada una tiene una posibilidad entre 365 de coincidir. Con 253 oportunidades, lo raro es que no pase.

5. La misma. El nombre no está dentro del archivo.

::::{div}
:class: afondo
6. Con $1{,}18\sqrt{2^{32}} = 1{,}18 \cdot 65.536 \approx 77.000$. Son pocos. Hay discos con más archivos.
::::
