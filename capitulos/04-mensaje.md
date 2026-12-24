---
title: "Leer un mensaje falso"
subtitle: ¿De verdad me escribe mi banco?
---

```{anywidget} ../widgets/rutas.mjs
{}
```

## Punto de partida

Llaman a la puerta. Lleva un mono azul y una carpeta: «Vengo a revisar el gas. Es urgente, hay una fuga en el edificio».

¿Miras si el mono está bien planchado? No. **Llamas tú a la compañía**, al número de la factura.

## La pregunta

Te llega esto al móvil: «Su cuenta ha sido bloqueada. Entre en menos de 24 horas para evitar el cargo». Y un enlace.

Antes se decía: mira las faltas de ortografía. Ahora un mensaje falso puede estar **mejor escrito que uno de verdad**.

¿En qué te fijas, entonces?

## La idea

| Lo que **no** te dice nada | Lo que **sí** |
|---|---|
| Que esté bien escrito | **Qué te pide** que hagas |
| El logo y los colores | **Cuánta prisa** te mete |
| El nombre del remitente | **Adónde lleva** el enlace |
| Que sepa tu nombre | |

Y por encima de todo, una costumbre: **no entres por la puerta que te abren. Ve tú por la tuya.**

## Construcción

### 1 · De quién es una dirección

Un enlace es lo único del mensaje que no puede mentir del todo. Hay que saber leerlo, y se lee **al revés**:

1. Busca la **primera barra** después de `https://`.
2. Desde ahí, mira hacia atrás las **dos últimas piezas**.
3. Esa es la dueña. Lo demás lo puede poner como quiera.

:::{tip} Predice
Tu banco es `bancoluna.example`. ¿Cuáles de estas seis son suyas?
:::

```{anywidget} ../widgets/direccion.mjs
{"titulo":"¿De quién es?","etiqueta":"1 · La dirección","idea":"Todas quieren parecer del banco. Elige quién manda de verdad en cada una.",
"casos":[
{"url":"https://www.bancoluna.example/clientes","opciones":["bancoluna.example","www.example","clientes"],"es":"bancoluna.example","porque":"Esta sí es del banco. Lo que va detrás de la barra son páginas suyas."},
{"url":"https://bancoluna.example.avisos-ya.example/entrar","opciones":["bancoluna.example","avisos-ya.example","entrar"],"es":"avisos-ya.example","porque":"El nombre del banco está **delante**, donde cualquiera puede escribir lo que quiera. Es como poner «Casa del alcalde» en tu buzón."},
{"url":"https://avisos-ya.example/bancoluna.example/seguro","opciones":["avisos-ya.example","bancoluna.example","seguro"],"es":"avisos-ya.example","porque":"Aquí el banco va **detrás de la barra**: es el nombre de una carpeta."},
{"url":"https://clientes.bancoluna.example/aviso?id=3312","opciones":["clientes.example","aviso","bancoluna.example"],"es":"bancoluna.example","porque":"Parece rara, pero es del banco: `clientes` va delante de su nombre, y eso solo lo puede poner él."},
{"url":"https://bancoluna-seguridad.example/","opciones":["bancoluna.example","bancoluna-seguridad.example","seguridad.example"],"es":"bancoluna-seguridad.example","porque":"Un guion **no es un punto**. Es otro nombre, entero, y lo registra quien llegue primero."},
{"url":"https://bancoIuna.example/","opciones":["bancoluna.example","Otra, muy parecida","Las dos"],"es":"Otra, muy parecida","porque":"No es una ele: es una **i mayúscula**. Con la letra de muchos móviles son idénticas. Al abrirla, el navegador la escribe en minúsculas, `bancoiuna`, y ahí se nota. Pero ya has entrado."}]}
```

El último caso no lo caza casi nadie mirando. Lo caza tu **gestor de contraseñas**: si entras en una web y no te ofrece la clave, para. Para él, esa web es otra.

En el móvil, deja el dedo apretado sobre el enlace y verás la dirección sin abrirla.

### 2 · Cinco mensajes

:::{tip} Predice
Ojo, que hay de todo. No busques faltas: busca **qué te piden**.
:::

```{anywidget} ../widgets/elige.mjs
{"titulo":"¿Qué haces con este?","etiqueta":"2 · Los mensajes","idea":"Son inventados. Elige lo que harías.",
"casos":[
{"de":"SMS · BancoLuna","texto":"Hemos detectado un acceso no autorizado. Verifique su identidad antes de las 20:00 en bancoluna-seguridad.example","opciones":["Entro y lo miro","Abro la app del banco yo mismo","Contesto preguntando"],"bien":1,"porque":"Miedo, hora límite y enlace: las tres juntas. Puede que aparezca en el mismo hilo que los SMS de verdad, y **eso no prueba nada**. Si pasa algo, lo verás al abrir tú la app."},
{"de":"Correo · Tu instituto","texto":"ola a todos , mañana no ay clase de tarde por la huelga. perdon x las prisas. Marta (secretaria)","opciones":["Es falso: está lleno de faltas","Parece de verdad, y no me pide nada"],"bien":1,"porque":"Está mal escrito, y no pide ni clave, ni dinero, ni que entres en ningún sitio. Si dudas, miras la web del centro. **Escribir mal no es estafar.**"},
{"de":"WhatsApp · Número nuevo","texto":"Hola mamá, se me ha roto el móvil y este es mi número nuevo. ¿Me puedes hacer un pago? Es urgente, luego te cuento.","opciones":["Pago, que es urgente","Le pregunto cómo se llama el perro","Llamo a su número de siempre"],"bien":2,"porque":"**Llama al de siempre.** La pregunta del perro es buena idea, pero la respuesta puede estar en una foto. Si no contesta, espera. Una urgencia de verdad aguanta una llamada."},
{"de":"Correo · Proveedor de siempre","texto":"Buenos días: hemos cambiado de banco. A partir de esta factura, por favor, haga el ingreso en la cuenta que le adjuntamos. Un saludo cordial.","opciones":["Lo apunto y pago","Llamo al teléfono que ya tenía","Respondo a ese correo para confirmar"],"bien":1,"porque":"Educado, sin prisa y sin enlace. Y es de los que más dinero cuestan. Si han entrado en su correo, **te contestarán ellos**. Se confirma por otro camino."},
{"de":"SMS · Reparto","texto":"Su paquete llega hoy entre las 16:00 y las 18:00. No hace falta que haga nada.","opciones":["Borro el mensaje, seguro que es falso","Vale. No pide nada"],"bien":1,"porque":"No hay enlace, ni pago, ni datos. Si no esperas ningún paquete, lo dejas estar. Tampoco hay que vivir asustado."}]}
```

### 3 · Las cuatro alarmas

Casi todos los engaños tocan alguna de estas teclas:

| Tecla | Cómo suena |
|---|---|
| **Prisa** | «Antes de las 20:00» |
| **Miedo** o **premio** | «Su cuenta será bloqueada», «Ha ganado» |
| **Autoridad** | «La policía», «Hacienda», «Tu jefe» |
| **Secreto** | «No se lo comentes a nadie» |

Una sola no quiere decir nada. Tu jefe también tiene prisa a veces. Pero si suena una y además **te piden algo** —una clave, un código, dinero, instalar un programa—, para.

:::{tip} La palabra de la familia
Hoy se puede imitar una voz. Poneos de acuerdo en casa en una palabra que no esté en ningún mensaje ni en las redes. Si alguien llama con una urgencia de dinero, se pregunta la palabra.
:::

### 4 · Ya he picado

Le pasa a gente muy lista. Lo peor es callárselo. Por este orden:

1. **Banco**, si has dado datos de una tarjeta, una clave o un código. Llama al número de la tarjeta, no al del mensaje.
2. **Cambia la clave** que hayas escrito, y todas las que sean iguales. Desde otro aparato, si has instalado algo.
3. **Guarda pruebas:** capturas, el número, la hora.
4. **Pide ayuda.** En España, el **017** de INCIBE es gratis. Y **denuncia** ante la policía.
5. **Avisa** a los tuyos, por si les llega lo mismo de tu parte.

Estos pasos siguen los que [recomienda INCIBE](https://www.incibe.es/ciudadania/blog/que-es-el-phishing). El orden es nuestro: primero, lo que corre prisa.

::::{div}
:class: afondo
### 5 · El remitente también se inventa

En un correo, el nombre que ves lo escribe quien lo manda. En un SMS, durante años, también.

En España eso ha cambiado un poco. Desde el **15 de septiembre de 2026**, los operadores tienen que [bloquear los SMS](https://www.cnmc.es/prensa/circular-2-registro-alias) que lleguen con un nombre que no esté en el registro de la CNMC. Un «BancoLuna» cualquiera ya no debería pasar.

No es el final de los SMS falsos. Pueden venir de un número normal, o con un nombre registrado que no es el de tu banco. Comprobado el 24 de diciembre de 2026.

### 6 · «Las dos últimas piezas», casi siempre

Hay terminaciones que ocupan dos piezas, como `.com.es` o `.co.uk`. En `tienda.com.es`, la dueña es `tienda.com.es`, no `com.es`. Los navegadores llevan una lista de todas, la *Public Suffix List*.

Y hay letras de otros alfabetos que parecen las nuestras. La `а` rusa y la `a` latina se dibujan igual y son dos letras distintas. Por dentro, el navegador escribe esas direcciones de otra manera, empezando por `xn--`. Si ves eso donde no toca, desconfía.
::::

## Conexiones

- Una dirección se lee como una dirección postal: lo importante, el país y la ciudad, va **al final**.
- Que un mensaje cumpla lo que haría uno bueno no prueba que lo sea. «Si es del banco, lleva el logo» es verdad. **«Si lleva el logo, es del banco» no se sigue.**

```{anywidget} ../widgets/hilo.mjs
{"hilos":[
{"libro":"ia","ruta":"/capitulos/elegir","texto":"Por qué una máquina escribe tan bien sin saber de qué habla."},
{"libro":"lean","ruta":"/capitulos/implicacion","texto":"Que A implique B no quiere decir que B implique A."}
]}
```

## La grieta

Un día abres el ordenador y tus archivos no se abren. En su lugar hay una nota: «Si quieres recuperarlos, paga».

No has dado ninguna clave. Pulsaste un adjunto. ¿Qué te salva ahí?

## Ejercicios

1. **¿De quién es?** `https://hacienda.example.devolucion-2026.example/formulario`

2. **Los tres hilos.** Un SMS falso aparece debajo de los tres últimos mensajes de verdad de tu banco. ¿Cómo puede ser? ¿Te fías?

3. **El QR.** En la mesa de un bar hay un código QR para ver la carta. Al abrirlo te pide los datos de la tarjeta «para reservar mesa». ¿Qué haces?

4. **El gestor callado.** Entras en tu banco desde un enlace y tu gestor no te ofrece la clave. «Qué raro, la copio y la pego yo». ¿Buena idea?

5. **Del revés.** Trabajas en una tienda y tienes que avisar a los clientes de un cambio de verdad. Escribe un mensaje que **no** les acostumbre a picar.

::::{div}
:class: afondo
6. **Tres piezas.** ¿Quién es la dueña de `https://www.floristeria.com.es/ramos`?
::::

## Solucionario

1. De `devolucion-2026.example`. La primera barra va detrás de `.example`, y las dos piezas de antes son esas. `hacienda.example` va delante, y ahí se escribe lo que se quiera.

2. El móvil agrupa los SMS **por el nombre del remitente**. Si alguien consigue usar ese nombre, cae en el mismo hilo. No te fías: abres tú la app.

3. Cerrarlo. Una carta no necesita tu tarjeta. Alguien puede haber pegado su QR encima del bueno. Pide la carta en papel, y avisa al bar.

4. Malísima. El gestor mira la dirección letra por letra. Si no te la ofrece, lo más probable es que **esa no sea la web**. Es el mejor aviso que vas a tener.

5. Uno posible: «Desde el lunes abrimos a las 10. No hace falta que hagas nada. Lo tienes también en nuestra web». Sin enlace, sin prisa y sin pedir datos.

::::{div}
:class: afondo
6. `floristeria.com.es`. Con `.com.es` hay que contar tres piezas, porque la terminación ocupa dos.
::::
