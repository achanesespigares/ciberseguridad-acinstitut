---
title: "El segundo cerrojo y las passkeys"
subtitle: ¿Y si ya saben mi contraseña?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Para sacar dinero de un cajero hacen falta dos cosas: la tarjeta y el PIN.

Si te ven teclear el PIN, no pueden hacer nada sin la tarjeta. Si te roban la tarjeta, les falta el PIN. **Tendrían que quitarte las dos.**

## La pregunta

En el [capítulo 2](02-contrasena.md) te quedaste con una clave que nadie adivina. Y terminaba mal: la escribías tú, en una web que no era tu banco.

¿Qué cerradura aguanta aunque tú te equivoques?

## La idea

| | Qué es | Ejemplo |
|---|---|---|
| Algo que **sabes** | Se puede copiar sin que te enteres | Una contraseña |
| Algo que **tienes** | Te lo tienen que quitar | El móvil, una llave USB |
| Algo que **eres** | Lo llevas puesto | La huella, la cara |

Dos cerrojos sirven si son de **clases distintas**. Dos contraseñas son dos cosas que se copian igual.

Y hay una tercera manera, más nueva: una llave que **solo funciona en su puerta**. Eso es una *passkey*.

## Construcción

### 1 · El número que cambia

Seguro que has visto una app que enseña seis cifras y las cambia cada medio minuto. ¿Cómo sabe la web cuáles son, si el móvil puede estar sin conexión?

:::{tip} Predice
¿Se los manda la web al móvil, el móvil a la web, o ninguno?
:::

```{anywidget} ../widgets/codigo.mjs
{"titulo":"Seis cifras, sin hablar con nadie","etiqueta":"1 · El código","idea":"Los dos tienen el mismo secreto y miran el reloj."}
```

El secreto se lo pasaron **una sola vez**: era aquel cuadrado de puntos, el código QR, que leíste con la cámara el primer día. Por eso ese QR no se le enseña a nadie.

### 2 · Una web falsa en medio

Ahora, la prueba de fuego. Ana recibe un mensaje, pulsa el enlace y acaba en `banco-avisos.example`. Es idéntica a la de su banco. Detrás hay alguien que copia al momento todo lo que ella escribe.

:::{tip} Predice
Hay cuatro cerraduras. ¿Con cuáles entra? Dilo antes de pulsar «Paso».
:::

```{anywidget} ../widgets/puente.mjs
{"titulo":"¿Entra o no entra?","etiqueta":"2 · En medio","idea":"Elige la cerradura de Ana y avanza. En rojo, la web falsa."}
```

Con el código, Ana ha hecho todo «bien»: lo ha mirado y lo ha escrito. Pero **un código se puede contar**, y lo que se puede contar se puede copiar.

Con la passkey no hay nada que contar. El navegador guarda cada llave **junto a la dirección de su web**. Está en otra dirección, así que no la encuentra. No depende de que Ana esté atenta.

:::{warning} Entonces, ¿los códigos no sirven?
Sí que sirven. Paran a quien ha robado tu clave de otra web y la prueba en la tuya, que es muy corriente. No paran a quien te engaña en directo. **Cualquier segundo cerrojo es muchísimo mejor que ninguno.**
:::

### 3 · Cuál pongo

| Cerrojo | Si te roban la clave | Si te engañan en directo |
|---|---|---|
| Ninguno | Entran | Entran |
| Código por SMS | Casi siempre los para | Entran |
| Código de una app | Los para | Entran |
| **Passkey**, o una llave USB de seguridad | No hay clave que robar | **Los para** |

El SMS es el más flojo de los que hay: depende de tu línea de teléfono, y una línea se puede pasar a otra tarjeta SIM con un engaño. Si es el único que te ofrecen, ponlo.

El NIST lo dice así de claro: los códigos [no resisten el *phishing*](https://pages.nist.gov/800-63-4/sp800-63b/authenticators), y el teléfono es un método restringido, que obliga a ofrecer otro. Comprobado el 24 de diciembre de 2026.

### 4 · Una passkey, por dentro

Al crearla, tu móvil fabrica **dos llaves** que hacen pareja. Una se la da a la web. La otra se la queda, y la web no la ve nunca.

Para entrar:

1. La web te manda un **reto**: un número que no ha usado antes.
2. Pones la huella, la cara o el PIN. Eso no sale del móvil: solo lo desbloquea.
3. El móvil **firma** el reto, junto con la dirección de la web que está viendo.
4. La web comprueba la firma con la llave que tiene.

Si roban la base de datos de la web, se llevan la mitad que solo sirve para comprobar. Con ella no se entra en ningún sitio.

Cómo puede ser que una llave cierre y otra compruebe es la historia de los capítulos 9 y 10.

### 5 · ¿Y si pierdo el móvil?

Es la pregunta buena, y hay que contestarla **antes**:

- **Guarda los códigos de recuperación.** Te los dan al activar el segundo cerrojo. Imprímelos y mételos con los papeles importantes.
- **Pon dos cosas, no una.** El móvil y el ordenador, o el móvil y una llave USB.
- **Las passkeys suelen viajar.** Muchos móviles y gestores las copian, cifradas, a tus otros aparatos. Entonces lo que hay que proteger bien es la cuenta que las guarda.

::::{div}
:class: afondo
### 6 · Lo que se firma

Esto es lo que ha firmado el navegador de Ana en su banco de verdad, en nuestra prueba:

```text
{"reto": "dc71f0cc93a8", "web": "banco.example"}
```

La firma va aparte, y son 64 bytes que solo su llave puede hacer.

¿Y si obligamos al navegador a firmar en la web falsa? Lo hemos probado. La firma es buena, pero dentro pone `banco-avisos.example`, y el banco contesta: «la firma dice otra web». **La dirección va dentro de lo que se firma.** Quien está en medio no puede cambiarla sin romper la firma.

El estándar se llama **WebAuthn**. El de verdad firma más cosas, como un contador, y las ordena de otra manera. La idea es esta.

### 7 · La cuenta de las seis cifras

El código es $\text{HMAC}(\text{secreto}, \lfloor t/30 \rfloor)$, con $t$ en segundos desde 1970, y de lo que sale se toman seis cifras. Es la norma RFC 6238. El dibujo del apartado 1 hace esa cuenta de verdad.

Son un millón de números posibles, y parecen pocos. Funciona porque caducan enseguida y porque la web solo deja fallar unas cuantas veces.
::::

## Conexiones

- El código sale de una **función** de dos variables, el secreto y la hora. Si los dos evalúan la misma función en el mismo punto, obtienen lo mismo sin hablarse.
- La parte entera de $t/30$ es una **escalera**: vale lo mismo durante treinta segundos y luego salta.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"c","ruta":"/capitulos/hash","texto":"La pieza que mezcla el secreto con la hora."},
{"libro":"typescript","ruta":"/capitulos/frontera","texto":"No fiarse de lo que llega de fuera."}
]}
```

## La grieta

Hay webs que no tienen passkeys, y hay engaños que no van de claves. «Mamá, he perdido el móvil, hazme un Bizum a este número».

Ahí no hay cerradura que valga. ¿Cómo se lee un mensaje así?

## Ejercicios

1. **¿Dos cerrojos?** Una web te pide la contraseña y, después, el nombre de tu primera mascota. ¿Son dos cerrojos?

2. **La llamada.** Te llaman de «tu banco»: «Le acaba de llegar un código. Léamelo, que es para anular un cargo». ¿Qué está pasando?

3. **El reloj.** Viajas a otro país y cambias la hora del móvil a mano, mal. Los códigos de la app dejan de funcionar. ¿Por qué? ¿Y si el móvil cambia solo de zona horaria?

4. **La huella.** «No uso passkeys porque no quiero que la web tenga mi huella». ¿Tiene razón?

5. **Por orden.** Solo tienes ganas de poner el segundo cerrojo en dos sitios. ¿Cuáles? Mira el mapa del [capítulo 1](01-proteger.md).

::::{div}
:class: afondo
6. **A ciegas.** Una web deja fallar cinco códigos antes de bloquear. ¿Qué probabilidad tiene de acertar quien prueba al azar?
::::

## Solucionario

1. No. Son dos cosas que **sabes**, y las dos se copian igual. La segunda, además, a lo mejor está en tus redes.

2. Alguien ya tiene tu clave y está entrando **ahora mismo**. Le falta el código, y te lo pide a ti. Cuelga y cambia la clave. Un banco no pide nunca ese código por teléfono: el mensaje suele decirlo.

3. La cuenta usa la hora, y con otra hora sale otro número. Con la zona horaria no pasa nada: cambia el reloj que ves, pero los segundos desde 1970 son los mismos en todo el mundo.

4. No. La huella se queda en el móvil y solo sirve para desbloquear la llave. A la web le llega una firma.

5. El **correo** y el **gestor**. De ellos salen casi todas las flechas.

::::{div}
:class: afondo
6. Cinco entre un millón: $5/10^6 = 0{,}0005\,\%$. Una de cada 200.000 veces.
::::
