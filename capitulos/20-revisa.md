---
title: "Revisa tu propia web"
subtitle: ¿Qué enseña mi página sin querer?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Haces una foto del salón para vender el sofá. El sofá sale perfecto.

Al fondo se ve la llave colgada, el calendario con las vacaciones y una carta con tu dirección. **Tú mirabas el sofá.** Quien reciba la foto puede mirar lo demás.

## La pregunta

Tu página se ve bien. La has mirado cien veces.

Pero el navegador solo te enseña una parte de lo que ha recibido. ¿Qué hay en el resto?

## La idea

| Lo que miras tú | Lo que recibe cualquiera |
|---|---|
| La página pintada | El texto entero, con sus notas |
| La foto | La foto, y a veces dónde se hizo |
| El documento | El documento, su autor y su título antiguo |
| Los enlaces | La carpeta donde están |

La regla es corta: **lo que no quieres que se lea, no lo envíes**. Taparlo no sirve.

:::{warning} Solo la tuya
Este capítulo es para una web **tuya**, o con permiso por escrito de quien manda en ella. Mirar una página es normal. Ponerse a buscar en la de otro, no.
:::

## Construcción

### 1 · Un taller con descuidos

Hemos montado la web de un taller de robótica inventado, en nuestro ordenador. Y hemos dejado dentro los descuidos de siempre.

:::{tip} Predice
Hay seis sitios donde mirar. ¿En cuántos crees que aparecerá algo?
:::

```{anywidget} ../widgets/asoma.mjs
{"titulo":"El taller de robótica","etiqueta":"1 · Lo que llega","idea":"La página, y lo que encontró en ella el programa del apartado 3."}
```

Cambia a «Después». La página **se ve igual**. Por eso nadie se entera de que hay algo que arreglar: hay que ir a buscarlo.

### 2 · A mano, en diez minutos

No hace falta ningún programa para empezar:

1. **Ver código fuente.** Botón derecho en la página. Busca con Ctrl + F: `<!--`, `display:none`, `clave`, `pendiente`.
2. **Una foto tuya.** Descárgala de la web y mira sus propiedades. ¿Sale una ubicación?
3. **Un PDF.** Ábrelo y mira «Propiedades». ¿Qué título tiene? ¿Qué autor?
4. **Una carpeta.** Si un documento está en `/documentos/programa.pdf`, borra el final y deja `/documentos/`. ¿Sale una lista?
5. **Búscate.** Escribe en un buscador `site:tu-web.example`. ¿Hay alguna página que creías borrada?

El quinto es el que da más sorpresas.

:::{tip} Las fotos, antes de subirlas
Muchas redes quitan la ubicación al publicar. **Tu web, no tiene por qué.** En el móvil puedes quitarla al compartir la foto, o apagar la ubicación de la cámara.
:::

### 3 · Con un programa

Lo mismo, pero sin cansarse. Este programa lee la portada y lo que enlaza, y hace la lista. Así encuentra lo tapado:

```python
def handle_starttag(self, e, a):
    a = dict(a)
    if e in ("script", "img", "iframe", "link") and (a.get("src") or a.get("href")): self.piezas.append(a.get("src") or a.get("href"))
    if e == "a" and a.get("href"): self.enlaces.append(a["href"])
    if "display:none" in (a.get("style") or "").replace(" ", ""): self._tapa = e
```

Está entero en [el repositorio del libro](https://github.com/achanesespigares/ciberseguridad-acinstitut/blob/main/programas/20-revisa.py). Se usa así:

```text
python3 20-revisa.py https://mi-web.example
```

Solo **mira**, como un visitante. No escribe nada, no prueba claves y no abre más de treinta archivos.

Y se equivoca. La primera vez que lo probamos dio por «olvidadas» doce páginas que no lo estaban. Una lista así no es una sentencia: es por dónde empezar a mirar.

### 4 · Los carteles del servidor

Junto a la página, el servidor manda unas instrucciones para el navegador. No se ven. Las tres que faltaban en el taller:

| Instrucción | Qué le dice al navegador |
|---|---|
| `Content-Security-Policy` | «Carga piezas solo de estos sitios» |
| `X-Content-Type-Options: nosniff` | «No adivines qué es cada archivo» |
| `Referrer-Policy` | «Al salir, no cuentes de qué página venías» |

La primera es la más útil y la más delicada: si te olvidas de un sitio, **esa pieza deja de cargar**. Es una red para cuando falla lo del [capítulo 15](15-inyeccion.md), y no lo sustituye.

Mozilla tiene un examen gratuito que las repasa y te pone nota: el [Observatory](https://developer.mozilla.org/en-US/observatory). Si tu web es una página quieta, sin formularios, una nota baja no es ninguna alarma. Es una lista de mejoras.

### 5 · Tu nombre en un correo

Si tienes un dominio, también se pueden mandar correos **con él**. Y cualquiera puede escribir tu dirección en el «De», como en el sobre de una carta.

Hay tres cosas que puedes publicar para que se note:

| | Qué es | En una carta sería |
|---|---|---|
| **SPF** | La lista de servidores que mandan tus correos | «Mis cartas salen de esta oficina» |
| **DKIM** | Una firma en cada correo, como la del [capítulo 10](10-firmar.md) | Tu sello |
| **DMARC** | Qué hacer si no cuadra ni lo uno ni lo otro | «Si no lleva mi sello, sospecha» |

:::{tip} Predice
Tienes solo la lista, y pides que se aparte lo que no cuadre. ¿Se queda fuera alguno de los tuyos?
:::

```{anywidget} ../widgets/remite.mjs
{"titulo":"Tres correos con tu nombre","etiqueta":"5 · El remite","idea":"Enciende y apaga cada cosa. Mira qué le pasa a cada correo."}
```

El orden es **lista, firma y, al final, la norma**. Al revés, apartas tus propios correos.

Se pone en el sitio donde compraste el dominio. Si no lo has hecho nunca, pídeselo a quien te lleve el correo, con estas tres siglas. Tardará menos que explicártelo.

::::{div}
:class: afondo
### 6 · Poco a poco

DMARC tiene norma nueva desde mayo de 2026, el [RFC 9989](https://www.rfc-editor.org/rfc/rfc9989.html). Tres niveles:

| Valor | Significa |
|---|---|
| `p=none` | No hagas nada, solo cuéntamelo |
| `p=quarantine` | Apártalo |
| `p=reject` | Recházalo |

El documento aconseja a quien quiera llegar al último **un mes** en el primero y otro tanto en el segundo, mirando los informes. Y si tu gente escribe en listas de correo, recomienda **no llegar** a `reject`: se perderían correos buenos. Para un centro, `quarantine` es un buen sitio donde quedarse.

### 7 · Los nombres que quedan

Cada certificado que pides de los del [capítulo 12](12-https.md) queda apuntado en un registro público. Se puede buscar por dominio en [crt.sh](https://crt.sh). Ahí salen `pruebas.tu-web.example` y `intranet-vieja.tu-web.example`, de hace años.

El nombre no se puede borrar. Lo que sí puedes hacer es comprobar que ya no lleva **a ningún sitio**. Si apunta a un servicio que dejaste de pagar, quita esa línea: otro podría contratarlo y salir con tu nombre.
::::

## Conexiones

- La página que ves es una **proyección**: de todo lo que llega, el navegador te enseña una sombra. Dos páginas distintas pueden dar la misma sombra, y eso es justo lo que pasa entre «Antes» y «Después».
- Una lista de comprobación gana a la memoria. No porque seas despistado: porque el día que falla es el día que tienes prisa.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"typescript","ruta":"/capitulos/pagina","texto":"De qué está hecha una página."},
{"libro":"python","ruta":"/capitulos/ficheros","texto":"Leer un archivo entero, y no solo lo que se ve."}
]}
```

## La grieta

Tu web ya no cuenta nada de más. La has revisado tú, y ahora está bien.

Pero en un centro hay veinte personas, tres ordenadores compartidos y una carpeta con notas. Y un lunes a las ocho y diez, alguien dice: «**Oye, esto está raro**». ¿Quién hace qué?

## Ejercicios

1. **Tu revisión.** Haz los cinco pasos del apartado 2 en una web tuya. Apunta lo que encuentres, lo arregles o no.

2. **Tapado.** Un compañero esconde las soluciones de un examen con `display:none` y dice que las enseñará el viernes. ¿Qué le propones?

3. **El nombre del archivo.** Un centro cuelga `circular-3.pdf` y nadie enlaza `circular-4.pdf`, que saldrá mañana. ¿Está escondida?

4. **La foto del grupo.** Vas a publicar una foto de una excursión. Di dos cosas que mirar **dentro** de la foto y una que mirar **en** la foto.

5. **El orden.** En el dibujo de los correos, enciende solo «Apártalo». ¿Qué les pasa a los tuyos? ¿Por qué?

::::{div}
:class: afondo
6. **Falsa alarma.** El programa busca `display:none`. Escribe un caso en que avise y **no** haya ningún problema, y otro en que haya algo escondido y **no** lo vea.
::::

## Solucionario

1. Depende de la tuya. Lo más corriente es un PDF con un título de otro año.

2. Que las suba **el viernes**. Mientras estén en la página, ya están publicadas.

3. No. Cualquiera prueba con el 4. Es el número fácil de adivinar del [capítulo 16](16-permisos.md). Se sube cuando se pueda leer.

4. Dentro: la ubicación y la fecha. En la foto: quién sale, y si tienes permiso para publicarlo. También vale un cartel con nombres, o una pantalla encendida al fondo.

5. Van a sospechosos, los dos. Has pedido apartar lo que no se pueda comprobar, y no hay lista ni firma con que comprobarlo.

::::{div}
:class: afondo
6. Avisa sin motivo con un menú que se abre al pulsar: está tapado, y no es ningún secreto. No ve lo que se tapa **desde un archivo de estilos**, ni un texto blanco sobre fondo blanco. Los dos tipos de error, juntos, son el capítulo 23.
::::
