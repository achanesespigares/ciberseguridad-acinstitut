# Mirar y ver · Ciberseguridad · cómo piensa un candado

[![DOI](https://zenodo.org/badge/github/1510546547.svg)](https://doi.org/10.5281/zenodo.25641637)

Libro de Ciberseguridad de la colección «Mirar y ver» (AC Institut): Jupyter Book 2 (motor MyST), dos rutas (base y «A fondo»). Publicado en <https://ciberseguridad.antonychanes.com>. Seis partes y 26 capítulos. La parte VI (22 a 26) caduca: lleva su fecha y se revisa cada mes. Es un libro para defenderse: los programas solo trabajan con datos inventados del propio libro, y ninguno se conecta a nada.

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
widgets/frase.mjs         un nombre dentro de una orden, pegado o en su hueco
widgets/comentario.mjs    un comentario en una página, pegado o traducido (en un marco aparte y sin permisos)
widgets/notas.mjs         quién puede leer qué nota, con tres programas
widgets/arbol.mjs         las piezas que llegan al instalar una
widgets/pieza.mjs         tres listas de piezas y tres días distintos
widgets/fallo.mjs         dos puertas, cuando algo falla
widgets/caja.mjs          un nombre que no cabe en su caja
widgets/eco.mjs           pedir más bytes de los que has mandado
programas/                los programas de la parte IV, rotos y arreglados, con datos inventados
herramientas/agujeros.py  ejecuta esos programas y apunta lo que pasa (datos/agujeros.json; con --comprobar, solo compara)
herramientas/arbol.py     lista de piezas que instala jupyterlab un día concreto (datos/arbol.json)
widgets/asoma.mjs         lo que se ve en una web, y lo que llega además
widgets/remite.mjs        quién puede escribir en tu nombre: SPF, DKIM y DMARC
widgets/plazo.mjs         las 72 horas, con el centro abierto y cerrado
widgets/plan.mjs          un plan de ocho líneas contra seis días malos
programas/20-revisa.py    lee una web propia y cuenta lo que enseña sin querer (solo mira; hace falta Pillow)
herramientas/propia.py    monta una web inventada en este ordenador, con descuidos y sin ellos, y la revisa (datos/propia.json)
widgets/carta.mjs         una carta que se monta por trozos (los trozos van en el capítulo)
widgets/avisos.mjs        diez funciones, un revisor automático y tú
widgets/cuarenta.mjs      los 45 avisos que recibió curl en noviembre de 2026
widgets/cedazo.mjs        mil funciones: cuántos avisos son de verdad
widgets/parches.mjs       cuatro arreglos y cinco pruebas
widgets/ayudante.mjs      un ayudante que pica siempre, y lo que le dejas hacer
herramientas/juicio.py    ejecuta lo de la parte VI: bandit, las pruebas y el ayudante (datos/juicio.json; hace falta bandit)
herramientas/{choques,guardar,cifrar,publico,firmar}.py   las pruebas de los capítulos 6 a 10; cada una escribe su archivo en datos/
herramientas/cerrojos.py  los cuatro cerrojos, con firma y código de verdad, sin red (datos/cerrojos.json)
herramientas/copias.py    la semana, con carpetas de verdad (datos/copias.json)
herramientas/cola.py      cuenta los puestos y mide los ritmos (datos/cola.json); con --comprobar, solo mira si algo ha cambiado
datos/palabras.json       1.296 palabras corrientes, para cuatro dados
comprobaciones/           lo que afirman el texto y los solucionarios, comprobado
```

Para contar los puestos se usan las listas de [zxcvbn](https://pypi.org/project/zxcvbn/) (MIT) y las frecuencias de [wordfreq](https://pypi.org/project/wordfreq/). Aquí solo se guardan los recuentos, no las listas.

## Cómo citarlo

Chanes Espigares, A. (2026). *Mirar y ver · Ciberseguridad · cómo piensa un candado* (versión 0.1.0). AC Institut. <https://doi.org/10.5281/zenodo.25641638>

Ese DOI lleva siempre a la 0.1.0. Para recomendar el libro en general, usa <https://doi.org/10.5281/zenodo.25641637>, que lleva a la última versión.

## Licencia

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es). © Antonio Chanes Espigares · AC Institut.
