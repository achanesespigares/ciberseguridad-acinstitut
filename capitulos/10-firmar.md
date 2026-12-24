---
title: "Firmar"
subtitle: ¿Quién ha escrito esto, y nadie lo ha tocado?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Firmas un papel a mano. Tu firma es siempre la misma, y eso tiene un problema: alguien puede recortarla y pegarla en **otro papel**.

Imagina una firma que cambiase con cada documento. La de este contrato solo valdría para este contrato, letra por letra.

## La pregunta

En el [capítulo 6](06-huella.md) una huella decía si un archivo había cambiado. Pero quien cambia el archivo también puede cambiar la huella.

¿Cómo se hace una huella que **solo pueda haber hecho una persona**?

## La idea

Son otra vez dos llaves que hacen pareja, como las del [capítulo 9](09-candado.md), pero usadas al revés:

| | Quién la tiene | Para qué |
|---|---|---|
| Llave **privada** | Solo Ana | **Firmar** |
| Llave **pública** | Todo el mundo | **Comprobar** la firma |

| | Cifrar | Firmar |
|---|---|---|
| ¿Qué consigue? | Que nadie lo **lea** | Que nadie lo **cambie** sin que se note, y saber **de quién** es |
| ¿Se puede leer? | No | Sí, lo lee cualquiera |

Firmar no esconde nada. Es para lo contrario: que todos lo vean y todos puedan comprobarlo.

## Construcción

### 1 · Cinco intentos

Ana ha firmado un documento. Alguien quiere que diga otra cosa.

:::{tip} Predice
Son un documento bueno y cuatro trampas. ¿Cuántas pilla quien solo mira la huella? ¿Y quien mira la firma?
:::

```{anywidget} ../widgets/firma.mjs
{"titulo":"¿Lo ha firmado Ana?","etiqueta":"1 · La firma","idea":"Son firmas de verdad. En rojo, lo que se ha cambiado."}
```

La huella la hace cualquiera, y por eso solo te protege de los **despistes**. La firma te protege también de **las personas**.

### 2 · Dónde la usas sin verla

- **Al actualizar el móvil.** Antes de instalar, comprueba la firma del fabricante. Si no cuadra, no instala.
- **Al entrar con una passkey.** Es una firma: la del [capítulo 3](03-cerrojo.md).
- **Al abrir una web con candado.** Lo verás en el capítulo 12.
- **Al firmar un PDF** con el DNI electrónico o con un certificado.

### 3 · Firmar un PDF

Hay tres cosas que se llaman igual y no se parecen en nada:

| Qué has hecho | Qué prueba |
|---|---|
| Pegar **una foto** de tu firma | Muy poco. Se copia y se pega |
| Pulsar «Acepto» en una web de firmas | Depende de lo que guarde esa web |
| Firmar con un **certificado** | Que se hizo con tu llave, y que no ha cambiado nada desde entonces |

En España puedes conseguir un certificado de la FNMT, y tu DNI ya lleva uno dentro. En Europa, la firma electrónica **cualificada** [vale como la manuscrita](https://www.boe.es/buscar/act.php?id=BOE-A-2020-14046). No todas lo son: depende del certificado y también del aparato que guarda la llave.

Para saber si un PDF firmado está bien, **no te fíes del dibujo de la firma**. Ábrelo en un programa que la compruebe, o súbelo a [VALIDe](https://valide.redsara.es), que es del Gobierno. Si tiene datos delicados, piensa antes si quieres subirlo.

:::{warning} Tu certificado es tu firma
Quien tenga el archivo de tu certificado y su contraseña puede firmar por ti. Trátalo como el DNI: no lo mandes por correo, no lo dejes en un ordenador compartido, y haz una copia como las del [capítulo 5](05-copias.md).
:::

### 4 · ¿Cuál necesito?

Con esto se cierra la parte II. Tienes cuatro herramientas, y el error más corriente es usar una por otra.

:::{tip} Predice
Contesta sin volver atrás.
:::

```{anywidget} ../widgets/elige.mjs
{"titulo":"¿Qué herramienta es?","etiqueta":"2 · Las cuatro","idea":"Huella, huella lenta con sal, cifrar o firmar.",
"casos":[
{"texto":"Una biblioteca guarda las claves de sus socios.","opciones":["Huella","Huella lenta con sal","Cifrar","Firmar"],"bien":1,"porque":"No necesita leerlas, solo compararlas. Y tiene que costar mucho probar."},
{"texto":"Mandas a la gestora las nóminas de tu empresa.","opciones":["Huella","Huella lenta con sal","Cifrar","Firmar"],"bien":2,"porque":"Lo que importa es que no las lea nadie más, y que ella sí pueda."},
{"texto":"Publicas un programa, y quieres que la gente sepa que es el tuyo.","opciones":["Huella","Huella lenta con sal","Cifrar","Firmar"],"bien":3,"porque":"No hay nada que esconder. Hay que probar **de quién** es. Con una huella sola, quien cambie el programa cambia también la huella."},
{"texto":"Has copiado 2.000 fotos a otro disco, y quieres saber si han llegado enteras.","opciones":["Huella","Huella lenta con sal","Cifrar","Firmar"],"bien":0,"porque":"Aquí no hay nadie haciendo trampas: solo cables y discos. La huella rápida va perfecta."},
{"texto":"El contrato del piso, que tiene que firmar tu casero desde otra ciudad.","opciones":["Huella","Huella lenta con sal","Cifrar","Firmar"],"bien":3,"porque":"Hay que saber quién lo firmó, y que no se ha cambiado después. Si además no quieres que lo lea nadie por el camino, se **firma y se cifra**: son dos cosas."}]}
```

::::{div}
:class: afondo
### 5 · Por dentro

No se firma el documento entero. Se le saca la **huella** y se firma eso. Así un contrato de cien páginas y una frase cuestan casi lo mismo.

De ahí que un choque de huellas sea tan grave. Si alguien fabrica dos contratos con la misma huella y tú firmas el bueno, tu firma **vale también para el malo**. Con SHA-1 se ha hecho.

Con el RSA del capítulo 9, firmar es usar la llave de abrir: $f = h^d \bmod n$. Y comprobar es usar el candado: $f^e \bmod n$ tiene que dar $h$. Las de nuestro dibujo son **Ed25519**, que va con curvas en lugar de primos, y ocupan 64 bytes.

### 6 · Lo que una firma no dice

- **Cuándo** se firmó. La hora la pone el ordenador de quien firma. Para probarla hace falta que un tercero ponga un **sello de tiempo**.
- **Que lo haya leído.** Eso no lo arregla la criptografía.
- **Que la llave sea de quien dice.** Es la grieta de este capítulo.
::::

## Conexiones

- Firmar y comprobar son dos funciones: una la puede calcular uno solo, y la otra, todos. Es la misma asimetría del candado, dada la vuelta.
- «Si la firma cuadra, lo hizo esa llave» no es lo mismo que «lo hizo Ana». Entre las dos frases falta un paso: que la llave sea suya, y que no se la hayan quitado.

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"git","ruta":"/capitulos/commit","texto":"Un commit dice quién lo hizo, pero eso lo escribe cualquiera. Firmado, ya no."},
{"libro":"lean","ruta":"/capitulos/rsa","texto":"El teorema que hace que la comprobación cuadre siempre."}
]}
```

## La grieta

La firma cuadra con la llave pública de Ana. Estupendo.

¿Y quién te ha dicho que **esa** es la llave de Ana? Si te la dio el tramposo, cuadrará su firma.

Para resolver eso hay que salir de casa. Empieza la parte III: qué pasa cuando abres una web.

## Ejercicios

1. **¿Cuál uso?** Quieres mandar un mensaje a Blas, que nadie más lo lea y que él sepa que es tuyo. ¿Qué llave de quién usas para cada cosa?

2. **La foto.** Un cliente te devuelve un presupuesto en PDF con una foto de su firma. ¿Qué sabes seguro?

3. **La coma.** Firmas un contrato con tu certificado. Después ves una errata, la corriges y lo guardas. ¿Qué verá quien lo compruebe?

4. **El secreto.** «Firmo mis correos, así que nadie puede leerlos». ¿Es verdad?

5. **El certificado perdido.** Pierdes un USB con tu certificado. Tenía contraseña. ¿Qué haces?

::::{div}
:class: afondo
6. **A mano.** Blas tiene el candado (55, 3) y la llave 27. La huella de un mensaje, muy recortada, es 9. ¿Cómo la firma? ¿Cómo lo compruebas tú?
::::

## Solucionario

1. Lo **cierras** con la llave pública de **Blas**, y lo **firmas** con **tu** llave privada. Él lo abre con su privada y comprueba tu firma con tu pública.

2. Que te ha llegado un PDF. La foto pudo pegarla cualquiera, y el precio pudo cambiarse después. Si es importante, pide una firma con certificado, o que te lo confirme por otro camino.

3. Que el documento **ha cambiado** después de firmarse. Da igual que fuera una coma. Hay que volver a firmarlo.

4. No. Firmar no esconde. Los puede leer quien los vea pasar, y además sabrá que son suyos.

5. **Revocarlo**: avisar a quien lo emitió para que deje de valer, y pedir otro. La contraseña te da tiempo, pero no lo dejes. Es como perder el DNI.

::::{div}
:class: afondo
6. $f = 9^{27} \bmod 55 = 4$. Tú haces $4^3 = 64$, y el resto entre 55 es **9**. Cuadra con la huella.
::::
