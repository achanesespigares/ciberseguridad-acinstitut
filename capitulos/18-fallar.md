---
title: "Cuando algo falla"
subtitle: ¿Qué cuenta mi programa al romperse?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Se va la luz en un edificio. ¿Qué hacen las puertas eléctricas?

La de la **salida de emergencia** se abre: nadie puede quedarse dentro. La de la **caja fuerte** se queda cerrada.

Alguien lo decidió antes. No hay una respuesta buena para todas, pero sí una mala: **no haberlo pensado**.

## La pregunta

Tu programa pregunta a una lista si Luis puede entrar. Y la lista no contesta.

No ha dicho que sí. Tampoco que no. ¿Qué haces con Luis?

## La idea

| | Si algo falla… | Para |
|---|---|---|
| **Falla abierto** | Deja pasar | Salidas de emergencia |
| **Falla cerrado** | No deja pasar | Casi todo lo que hay en este libro |

Y al fallar, un programa habla con dos personas distintas. Hay que decirle a cada una **lo suyo**:

| A quien lo usa | A quien lo cuida |
|---|---|
| Que ha fallado, y qué puede hacer | Todo lo que haga falta para arreglarlo |

## Construcción

### 1 · Dos puertas

Esta se escribe muchas más veces de lo que parece:

```python
def entra_mal(lista, quien):
    try:
        return lista.deja(quien), "Hola" if lista.deja(quien) else "No tienes permiso"
    except Exception as e:
        return True, f"Error: {e}"
```

El `return True` lo puso alguien con buena intención, un día que la lista se cayó y no podía entrar nadie.

:::{tip} Predice
De los cuatro casos, ¿en cuáles se nota la diferencia entre las dos puertas?
:::

```{anywidget} ../widgets/fallo.mjs
{"titulo":"Dos puertas","etiqueta":"1 · El fallo","idea":"Primero, la de antes. Después, la arreglada."}
```

En un día normal **son iguales**. Todas las pruebas que hiciste salían bien, porque ese día no se cayó nada.

La buena:

```python
def entra(lista, quien):
    try:
        if lista.deja(quien):
            return True, "Hola"
        logging.warning("sin permiso: %r", quien)
        return False, "No tienes permiso"
    except Exception:
        codigo = secrets.token_hex(3)
        logging.exception("fallo %s con %r", codigo, quien)
        return False, f"Algo ha fallado. Si se repite, dinos este código: {codigo}"
```

El único camino que devuelve `True` es que la lista **diga que sí**.

### 2 · Lo que se te escapa al romperte

En el tercer caso, la puerta mala le enseña a Luis esto:

`no contesta la base de datos en 10.0.3.7:5432, usuario 'notas_admin'`

A ti te ayudaría mucho. A Luis le acabas de dar la dirección de la base de datos, su [puerta](14-puertas.md) y el nombre de un usuario.

El **código** lo resuelve. Luis te dice «me ha salido 7f3a9c», tú buscas 7f3a9c en lo apuntado, y tienes el fallo entero. Los dos contentos, y nadie ha visto lo que no debía.

Si alguna vez has visto en una web una página llena de rutas y líneas de código, alguien la publicó con el **modo de pruebas** puesto.

### 3 · Apuntar

Lo apuntado se llama *log*. Sirve si se puede contestar a tres preguntas: **qué pasó, cuándo y con quién**.

| Apunta | No apuntes nunca |
|---|---|
| Entradas, y sobre todo las fallidas | Claves, ni las equivocadas |
| Cambios de permisos y de claves | La pulsera de la sesión |
| Cosas borradas y cosas exportadas | Números de tarjeta, datos de salud |
| Los fallos, con su código | «Por si acaso», todo |

¿Por qué ni las claves equivocadas? Porque casi siempre son la buena con una letra mal.

Y alguien tiene que **mirarlo**. Un aviso que salta con doscientos intentos seguidos vale más que un archivo enorme que no abre nadie.

En la lista de OWASP de 2025, estas dos cosas tienen [sitio propio](https://top10.owasp.org/2025/): la novena es no apuntar ni avisar, y la décima, tratar mal lo que se sale de lo normal.

::::{div}
:class: afondo
### 4 · Probar lo que no pasa nunca

El fallo del `return True` no lo encuentra ninguna prueba con la lista encendida. Hay que **apagarla a propósito**:

```python
assert entra(Lista(viva=False), "Luis")[0] is False
assert entra(Lista(viva=False), "Ana")[0] is False
assert entra(Lista(), None)[0] is False
```

La segunda duele: Ana tenía permiso y se queda fuera. Es el precio de fallar cerrado, y por eso la lista tiene que caerse poco.

### 5 · Atrapar solo lo que entiendes

`except Exception` atrapa **todo**, también los errores que no sabes que tienes. Aquí está bien, porque es la última puerta y lo que hace es cerrar.

Dentro del programa, atrapa el que esperas: `except ConnectionError`. Y nunca `except: pass`. Es quitarle la pila al detector de humo.

### 6 · Quedarse a medias

Un traslado son dos pasos: quitar de un sitio y poner en otro. Si se rompe en medio, el dato no está en ninguno. Las bases de datos tienen **transacciones**: o se hacen los dos, o ninguno. Es otra forma de fallar cerrado.
::::

## Conexiones

- La lista puede contestar tres cosas: sí, no y **nada**. Tratar «nada» como «sí» es el error. Con tres valores, dos casos no son todos los casos.
- Una prueba que pasa dice que no ha fallado **ahí**. No que no falle.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"python","ruta":"/capitulos/excepciones","texto":"try y except, desde el principio."},
{"libro":"typescript","ruta":"/capitulos/faltar","texto":"El valor que falta, y un compilador que te obliga a pensarlo."}
]}
```

## La grieta

En Python, si te sales de una lista, el programa se para y te lo dice.

Hay lenguas que no dicen nada: **siguen escribiendo en la casilla de al lado**. Y tu sistema, tu navegador y tu router están hechos, en buena parte, con ellas.

## Ejercicios

1. **¿Abierto o cerrado?** Si se cae el sistema: a) la barrera de un parking con coches dentro; b) la sala de los medicamentos de un hospital; c) el filtro que decide si un correo es falso.

2. **El mensaje.** Al equivocarte de clave, una web dice: «La clave de ana@correo.example no es correcta». Con otro correo dice: «Ese usuario no existe». ¿Qué le está contando a cualquiera?

3. **¿Se apunta?** a) «Luis ha intentado entrar tres veces». b) «Luis ha escrito `futbo1`». c) «Marta ha descargado las notas de 2.º A».

4. **Con buena intención.** Un compañero pone `except: pass` «para que no salgan errores a los alumnos». ¿Qué le propones?

5. **El código.** ¿Por qué el código del fallo se sortea, y no es 1, 2, 3…?

::::{div}
:class: afondo
6. **Dos llamadas.** Mira `entra_mal`: pregunta a la lista **dos veces** en la misma línea. ¿Qué puede pasar si algo cambia entre una y otra?
::::

## Solucionario

1. a) Abierto: que salgan. Quizá cobrando después. b) Cerrado, y con una llave de verdad para urgencias. c) Depende. Si cierra, pierdes correos buenos; si abre, entran falsos. Lo sensato es una tercera salida: dejarlo aparte y avisar.

2. **Quién tiene cuenta** y quién no. Con eso ya se puede preparar un mensaje falso a medida. Mejor el mismo texto en los dos casos: «El correo o la clave no son correctos».

3. a) Sí. b) No, nunca. Es su clave con una letra mal. c) Sí: es justo lo que querrás saber si un día aparecen por ahí.

4. Un mensaje amable con un código, y el error entero en el log. Los alumnos no ven nada raro, y vosotros os enteráis.

5. Con 1, 2, 3 cualquiera sabría cuántos fallos tienes. Y si pudiera pedir información por ese código, probaría los demás. Es el capítulo 16.

::::{div}
:class: afondo
6. Que conteste sí la primera y no la segunda, o al revés: entra y le dice que no tiene permiso. Se pregunta **una vez**, se guarda la respuesta y se usa esa. Es un fallo clásico: comprobar una cosa y usar otra.
::::
