# Mirar y ver · Ciberseguridad · cómo piensa un candado

Libro de Ciberseguridad de la colección «Mirar y ver» (AC Institut): Jupyter Book 2 (motor MyST), dos rutas (base y «A fondo»). Publicado en <https://ciberseguridad.antonychanes.com>. De momento, las partes I, II y III (capítulos 1 a 14). Es un libro para defenderse: los programas solo trabajan con datos inventados del propio libro, y ninguno se conecta a nada.

```
capitulos/                un fichero por capítulo
widgets/cola.mjs          en qué puesto está cada clave de ejemplo, y qué aguanta según dónde prueben
widgets/dados.mjs         una frase elegida con dados
widgets/fuga.mjs          roban una clave: cuántas webs se abren
widgets/mapa.mjs          si cae una cuenta, cuáles caen detrás
widgets/codigo.mjs        el código de seis cifras de una app (RFC 6238)
widgets/puente.mjs        una web falsa en medio, contra cuatro cerrojos
widgets/direccion.mjs     de quién es una dirección
widgets/elige.mjs         casos cortos para decidir
widgets/dias.mjs          una semana con un espejo y con copias por días
widgets/copias.mjs        qué queda después de cada desastre
widgets/huella.mjs        la huella SHA-256 de dos textos, cuadro a cuadro
widgets/choque.mjs        cuándo se repite una huella recortada
widgets/fichero.mjs       cuatro maneras de guardar claves
widgets/mezcla.mjs        cerrar y abrir un dibujo sumando una llave
widgets/bloques.mjs       el mismo dibujo con AES-ECB, CTR y GCM
widgets/acuerdo.mjs       un número acordado a la vista de todos (Diffie-Hellman)
widgets/candado.mjs       un candado público (RSA) con primos de juguete
widgets/firma.mjs         un documento firmado y cinco intentos (Ed25519)
widgets/viaje.mjs         abrir una web en siete pasos
widgets/trozos.mjs        una foto cortada en trozos que viajan por su cuenta
widgets/cable.mjs         lo que se lee en el cable con http y con https
widgets/cadena.mjs        seis certificados, y lo que dice el navegador
widgets/vecinos.mjs       quién ve qué, con candado y con VPN
widgets/puertas.mjs       cuatro puertas de un ordenador
herramientas/red.py       el listín, la web, los certificados y las puertas, todo dentro del mismo ordenador (datos/red.json)
herramientas/{choques,guardar,cifrar,publico,firmar}.py   las pruebas de los capítulos 6 a 10; cada una escribe su archivo en datos/
herramientas/cerrojos.py  los cuatro cerrojos, con firma y código de verdad, sin red (datos/cerrojos.json)
herramientas/copias.py    la semana, con carpetas de verdad (datos/copias.json)
herramientas/cola.py      cuenta los puestos y mide los ritmos (datos/cola.json); con --comprobar, solo mira si algo ha cambiado
datos/palabras.json       1.296 palabras corrientes, para cuatro dados
comprobaciones/           lo que afirman el texto y los solucionarios, comprobado
```

Para contar los puestos se usan las listas de [zxcvbn](https://pypi.org/project/zxcvbn/) (MIT) y las frecuencias de [wordfreq](https://pypi.org/project/wordfreq/). Aquí solo se guardan los recuentos, no las listas.

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es). © Antonio Chanes Espigares · AC Institut.
