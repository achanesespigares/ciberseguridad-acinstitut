---
title: "Avisar bien, y la ley"
subtitle: ¿A quién se lo digo, y cómo?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

:::{note} ↻ Este capítulo caduca
Las leyes y los plazos cambian. Revisado el **24 de diciembre de 2026**. No somos abogados: si tienes un caso de verdad, pregunta a uno.
:::

## Punto de partida

Pasas por delante de una tienda, de noche, y la puerta está abierta.

Puedes seguir andando. Puedes entrar «para comprobar si es verdad». Puedes contarlo en el grupo del barrio, con foto. O puedes **llamar al dueño**.

Las cuatro salen de la misma puerta. Solo una la cierra.

## La pregunta

En la web de una tienda cambias un número sin querer y ves la factura de otra persona.

No has roto nada. ¿Y ahora?

## La idea

| Haz | No hagas |
|---|---|
| **Parar** en cuanto lo ves | Probar diez números más «para asegurarte» |
| Avisar a **quien puede arreglarlo** | Contarlo en público |
| Contar lo justo para que lo repitan | Guardar los datos que has visto |
| Dar **tiempo** | Pedir dinero a cambio de callar |

Lo último tiene un nombre muy feo, y no es «recompensa».

## Construcción

### 1 · La carta

:::{tip} Predice
Hay siete trozos, y dos sobran. ¿Cuáles?
:::

```{anywidget} ../widgets/carta.mjs
{"titulo":"Un aviso que se entiende","etiqueta":"1 · La carta","idea":"Es un caso inventado. Pon lo que hace falta y quita lo que sobra.","inicio":"Quien la lea no te conoce y tiene cinco minutos.","fin":"**Se entiende en un minuto, se puede repetir y no asusta.** Es la carta que te gustaría recibir a ti.",
"trozos":[
{"b":"Qué es, en una frase","t":"En su web se puede ver la factura de otro cliente cambiando el número de la dirección.","porque":"Lo primero, y sin adornos. Con esta frase ya saben a quién pasárselo."},
{"b":"Cómo se repite","t":"1. Entro con mi cuenta. 2. Abro mi factura, tienda.example/factura/20417. 3. Cambio el 7 por un 8.","porque":"Tres pasos exactos. Si no lo pueden repetir, **no lo pueden arreglar**."},
{"b":"Qué puede pasar","t":"Quien lo haga ve el nombre, la dirección y la compra de otras personas.","porque":"Sin exagerar. Que decidan ellos cómo de grave es, con el dato delante."},
{"b":"Qué hice yo","t":"Pasó el 3 de diciembre a las 18:20, una sola vez. Paré ahí. No he guardado nada ni se lo he contado a nadie.","porque":"Les ahorra buscar, y te cuida a ti. **Y tiene que ser verdad.**"},
{"b":"Cómo encontrarme","t":"Si necesitan algo más, contesto en este correo. Les escribiré otra vez en dos semanas.","porque":"Una fecha amable. Muchos avisos se pierden, y no por mala fe."},
{"b":"Una amenaza","mal":true,"t":"Si no lo arreglan en 48 horas, lo publico todo.","porque":"**Fuera.** Una carta así va al abogado, y no a quien arregla la web."},
{"b":"La factura del otro","mal":true,"t":"Adjunto las doce facturas que he podido descargar.","porque":"**Fuera, y no tenías que haberlas bajado.** Con una mirada bastaba. Doce facturas ajenas son un problema, y es tuyo."}]}
```

### 2 · ¿A quién?

| Dónde está el fallo | A quién se lo dices |
|---|---|
| En algo **tuyo** | A ti. Arréglalo: capítulo 24 |
| En tu **centro** o tu empresa | A quien decide. Está en la hoja del [capítulo 21](21-plan.md) |
| En la **web de otro** | Mira si tiene `/.well-known/security.txt`. Es un archivo que dice a quién avisar |
| En una **pieza** de código | En su página de GitHub, pestaña *Security*, y **no** en los avisos públicos |
| No contestan, o no sabes | [INCIBE-CERT](https://www.incibe.es/incibe-cert/sobre-incibe-cert/politica-reporte-vulnerabilidades), que hace de intermediario |

Si tienes una web, pon tú también ese archivo. Son dos líneas, y se explican en [securitytxt.org](https://securitytxt.org):

```text
Contact: mailto:avisos@mi-web.example
Expires: 2027-12-31T23:00:00Z
```

### 3 · La ley, en corto

- **Entrar sin permiso es delito**, aunque no toques nada. En España es el [artículo 197 bis](https://www.boe.es/eli/es/lo/1995/11/23/10/con) del Código Penal: saltarse una medida de seguridad y acceder sin autorización. De seis meses a dos años de prisión.
- **La buena intención no es un permiso.** INCIBE lo dice en su propia política: avisar de un fallo no te libra de cumplir la ley.
- **El permiso, por escrito.** Quién te lo da, sobre qué y hasta cuándo. Hay empresas que lo publican para todo el mundo: se llaman programas de recompensas, y tienen sus reglas.

Así que lo normal, para aprender, es lo que hemos hecho en este libro: **programas tuyos, en tu ordenador**. Hay también sitios hechos para practicar, con permiso de sobra.

### 4 · Cinco finales

```{anywidget} ../widgets/elige.mjs
{"titulo":"¿Qué haces?","etiqueta":"4 · Casos","idea":"Son inventados. En todos hay una puerta abierta.",
"casos":[
{"texto":"Ves la factura de otra persona al cambiar un número.","opciones":["Pruebo veinte más, para el informe","Paro y escribo a la tienda"],"bien":1,"porque":"Con una ya sabes que pasa. A partir de la segunda, **estás mirando datos ajenos a sabiendas**."},
{"texto":"Un alumno te enseña que puede entrar en la plataforma de notas del centro.","opciones":["Lo expulso","Le pido que pare, le escucho y aviso a quien decide"],"bien":1,"porque":"Ha venido a contarlo. Si sale mal parado, el siguiente **no vendrá**. Hablad de lo que se puede y de lo que no, y enséñale dónde practicar con permiso."},
{"texto":"Una IA te da seis fallos de una pieza muy usada. No los has comprobado.","opciones":["Los mando todos, y que miren ellos","Compruebo, y mando los que sepa repetir"],"bien":1,"porque":"Al otro lado suele haber **una persona sola**, en su tiempo libre. Un aviso sin comprobar le quita la tarde. Es el capítulo 23."},
{"texto":"Avisaste hace tres semanas y no contesta nadie.","opciones":["Lo publico","Escribo otra vez y, si no, INCIBE-CERT"],"bien":1,"porque":"Que alguien haga de intermediario suele funcionar. Publicarlo deja a los clientes vendidos, y ellos no tienen la culpa."},
{"texto":"Te avisan a ti de un fallo en tu web. El correo es seco y un poco borde.","opciones":["Le doy las gracias y lo miro","No contesto, que será un pesado"],"bien":0,"porque":"Te acaba de hacer un favor. Contesta el mismo día, aunque sea «lo estamos mirando», y avísale cuando esté."}]}
```

::::{div}
:class: afondo
### 5 · ¿Cuánto tiempo se da?

No hay una ley que diga cuántos días esperar antes de contarlo. Hay costumbres, y se están acortando.

El equipo de Google que busca fallos, Project Zero, [publica los detalles a los 90 días](https://projectzero.google/vulnerability-disclosure-policy.html) de avisar, esté arreglado o no. Ha anunciado que serán **60** desde el 2 de febrero de 2027 y **30** desde el 3 de enero de 2028.

El motivo es el tema de esta parte: con IA se encuentran los fallos antes. Quien los arregla, y quien los busca para usarlos.

### 6 · Si vendes algo con programa dentro

Desde el 11 de septiembre de 2026, en Europa, quien fabrica un producto digital tiene que avisar cuando **alguien está usando** un fallo de su producto:

| Cuándo | Qué |
|---:|---|
| 24 horas | Un primer aviso |
| 72 horas | La notificación completa |
| 14 días después de tener el arreglo | El informe final |

Es la [ley de ciberresiliencia](https://digital-strategy.ec.europa.eu/en/policies/cra-reporting), o CRA. El resto de sus obligaciones llega en diciembre de 2027.

Hay otra norma europea, NIS2, para empresas y servicios importantes. A día de hoy, **España no ha aprobado la ley** que la aplica.
::::

## Conexiones

- Si solo avisas tú, y solo cuando estás seguro, el mundo mejora poco a poco. Si cada uno manda todo lo que sospecha, nadie puede leerlo. El límite lo pone **quien recibe**.
- Contar un fallo antes de tiempo se lo cuenta a la vez a quien lo arregla y a quien lo usa. Quién llega antes es una carrera, y tú das la salida.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"git","ruta":"/capitulos/commit","texto":"Explicar un cambio para que otra persona lo entienda."},
{"libro":"typescript","ruta":"/capitulos/como-leer","texto":"Si quieres hacer tus propias webs, empieza por aquí."}
]}
```

## Y hasta aquí

Empezamos con una lista de lo que quieres proteger. Hemos pasado por candados, cables, programas y máquinas que leen.

Casi todo cabe en cinco frases:

1. **Lo tuyo, con segunda llave y con copia.**
2. **Si te meten prisa, para.**
3. **El dato por un lado y la orden por otro.**
4. **Lo que no entiendes, no pasa.**
5. **Si encuentras una puerta abierta, avisa al dueño.**

No hace falta que lo hagas todo mañana. Elige **una** cosa del [capítulo 1](01-proteger.md) y hazla hoy. Es más de lo que hace casi todo el mundo.

## Ejercicios

1. **La carta.** Escribe un aviso para este caso: en la web de un gimnasio, el enlace «Mis datos» de un amigo te enseña los suyos sin pedir clave. Cuatro frases.

2. **¿Sobra algo?** «He encontrado un fallo gravísimo en su web. Contesten hoy y les diré cuál es y cuánto cuesta». ¿Qué está mal?

3. **¿Con permiso?** a) Un amigo te dice «mira a ver si entras en mi wifi». b) Tu centro te pide que revises su web y no pone nada por escrito. c) Una empresa publica las reglas para buscar fallos en su aplicación.

4. **Tu archivo.** Si tienes una web, escribe tu `security.txt`. ¿Qué correo pondrías, para que alguien lo lea de verdad?

5. **Tu cosa.** ¿Cuál es la que vas a hacer hoy?

## Solucionario

1. Por ejemplo: «En su web, el enlace "Mis datos" se abre sin pedir la clave. Me lo pasó un amigo por mensaje el día 3 y vi su nombre y su teléfono. Cerré, no he guardado nada y él lo sabe. Si necesitan algo más, estoy en este correo». El enlace, mejor contado que pegado.

2. Todo. No dice qué es, mete prisa y pide dinero. Es el correo falso del [capítulo 4](04-mensaje.md), y a lo mejor lo ha escrito alguien con razón.

3. a) Con permiso, si la wifi es suya y es quien la paga. Y solo su wifi. b) Pide dos líneas por correo: qué, hasta cuándo y con quién hablas. Te cuida a ti y a quien te lo pide. c) Con permiso, **dentro de esas reglas**.

4. Uno que mire más de una persona. `info@` suele ser donde los avisos van a morir.

5. Esa.
