# Mirar y ver · Ciberseguridad · cómo piensa un candado

Libro de Ciberseguridad de la colección «Mirar y ver» (AC Institut): Jupyter Book 2 (motor MyST), dos rutas (base y «A fondo»). Publicado en <https://ciberseguridad.antonychanes.com>. De momento, la parte I (capítulos 1 a 5). Es un libro para defenderse: nada de lo que hay aquí ataca ni prueba claves contra nada.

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
herramientas/cerrojos.py  los cuatro cerrojos, con firma y código de verdad, sin red (datos/cerrojos.json)
herramientas/copias.py    la semana, con carpetas de verdad (datos/copias.json)
herramientas/cola.py      cuenta los puestos y mide los ritmos (datos/cola.json); con --comprobar, solo mira si algo ha cambiado
datos/palabras.json       1.296 palabras corrientes, para cuatro dados
herramientas/vista.py     una vista previa en una sola página
comprobaciones/           lo que afirman el texto y los solucionarios, comprobado
```

Para contar los puestos se usan las listas de [zxcvbn](https://pypi.org/project/zxcvbn/) (MIT) y las frecuencias de [wordfreq](https://pypi.org/project/wordfreq/). Aquí solo se guardan los recuentos, no las listas.

[CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/deed.es). © Antonio Chanes Espigares · AC Institut.
